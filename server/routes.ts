import type { Express, Request, RequestHandler, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import type { User } from "@shared/schema";
import { z } from "zod";
import { isBcryptHash, verifyPassword } from "./passwords";

const CRYPTO_CACHE_TTL_MS = 60_000;
const SESSION_COOKIE_NAME = "portal.sid";
const roleSchema = z.enum(["creator", "developer", "investor"]);
const signupSchema = z.object({
  username: z.string().trim().min(1).max(64),
  email: z.string().trim().email().max(254),
  password: z
    .string()
    .min(12)
    .max(72)
    .refine((password) => Buffer.byteLength(password, "utf8") <= 72, {
      message: "Password must be at most 72 bytes.",
    }),
  role: roleSchema,
});
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
});
const onboardingInputSchema = z.object({
  currentStep: z.number().int().min(1).max(4),
  stepData: z.record(z.unknown()).optional(),
});

interface CachedCryptoPrices {
  data: unknown[];
  fetchedAt: string;
  fetchedAtMs: number;
}

let cachedCryptoPrices: CachedCryptoPrices | null = null;
let cryptoPriceFetch: Promise<CachedCryptoPrices> | null = null;

function createRateLimiter(maxRequests: number, windowMs: number): RequestHandler {
  const attempts = new Map<string, { count: number; resetAt: number }>();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    let entry = attempts.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      attempts.set(key, entry);
    }

    entry.count += 1;

    if (attempts.size > 1_000) {
      Array.from(attempts.entries()).forEach(([ip, value]) => {
        if (value.resetAt <= now) attempts.delete(ip);
      });
    }

    if (entry.count > maxRequests) {
      res.setHeader("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
      res.status(429).json({ message: "Too many attempts. Please try again later." });
      return;
    }

    next();
  };
}

function parseUserId(req: Request, res: Response): number | null {
  const rawId = req.params.id;
  if (!/^[1-9]\d*$/.test(rawId)) {
    res.status(400).json({ message: "User id must be a positive integer." });
    return null;
  }

  const userId = Number(rawId);
  if (!Number.isSafeInteger(userId)) {
    res.status(400).json({ message: "User id must be a positive integer." });
    return null;
  }

  return userId;
}

function authorizeOwnUser(req: Request, res: Response, userId: number): boolean {
  if (!req.session.userId) {
    res.status(401).json({ message: "Authentication required." });
    return false;
  }

  if (req.session.userId !== userId) {
    res.status(403).json({ message: "You can only access your own account." });
    return false;
  }

  return true;
}

function toPublicUser(user: User) {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    walletAddress: user.walletAddress,
    role: user.role,
    onboardingCompleted: user.onboardingCompleted ?? false,
    createdAt: user.createdAt,
  };
}

function saveSession(req: Request): Promise<void> {
  return new Promise((resolve, reject) => {
    req.session.save((error) => (error ? reject(error) : resolve()));
  });
}

function regenerateSession(req: Request): Promise<void> {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => (error ? reject(error) : resolve()));
  });
}

async function fetchCryptoPrices(): Promise<CachedCryptoPrices> {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false",
  );

  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("CoinGecko returned an invalid price response.");
  }

  const fetchedAtMs = Date.now();
  return {
    data,
    fetchedAt: new Date(fetchedAtMs).toISOString(),
    fetchedAtMs,
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  const signupRateLimit = createRateLimiter(5, 15 * 60 * 1000);
  const loginRateLimit = createRateLimiter(10, 15 * 60 * 1000);

  // Get top 20 cryptocurrency prices with a shared 60-second server cache.
  app.get("/api/crypto-prices", async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    try {
      if (cachedCryptoPrices && Date.now() - cachedCryptoPrices.fetchedAtMs < CRYPTO_CACHE_TTL_MS) {
        return res.json({
          data: cachedCryptoPrices.data,
          fetchedAt: cachedCryptoPrices.fetchedAt,
        });
      }

      const activeFetch = cryptoPriceFetch ?? (cryptoPriceFetch = fetchCryptoPrices());
      try {
        cachedCryptoPrices = await activeFetch;
      } finally {
        if (cryptoPriceFetch === activeFetch) cryptoPriceFetch = null;
      }

      return res.json({
        data: cachedCryptoPrices.data,
        fetchedAt: cachedCryptoPrices.fetchedAt,
      });
    } catch (error) {
      console.error("Failed to fetch crypto prices:", error);
      return res.status(502).json({ message: "Cryptocurrency prices are unavailable." });
    }
  });

  // Get all active NPC personas
  app.get("/api/npc-personas", async (req, res) => {
    try {
      const personas = await storage.getActiveNpcPersonas();
      res.json(personas);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch NPC personas" });
    }
  });

  // Create an account and immediately establish its authenticated session.
  app.post("/api/users", signupRateLimit, async (req, res) => {
    try {
      const userData = signupSchema.parse(req.body);
      const email = userData.email.toLowerCase();

      const existingUser = await storage.getUserByEmail(email);
      const existingUsername = await storage.getUserByUsername(userData.username);
      if (existingUser || existingUsername) {
        return res.status(409).json({ message: "An account already exists with that email or username." });
      }

      const user = await storage.createUser({
        username: userData.username,
        email,
        password: userData.password,
        role: userData.role,
        onboardingCompleted: false,
      });

      await regenerateSession(req);
      req.session.userId = user.id;
      await saveSession(req);

      return res.status(201).json({ user: toPublicUser(user) });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid user data.", errors: error.errors });
      }
      console.error("Failed to create user:", error);
      return res.status(500).json({ message: "Failed to create user." });
    }
  });

  app.post("/api/auth/login", loginRateLimit, async (req, res) => {
    try {
      const credentials = loginSchema.parse(req.body);
      const user = await storage.getUserByEmail(credentials.email.toLowerCase());
      const validPassword = await verifyPassword(credentials.password, user?.password);

      if (!user || !validPassword) {
        return res.status(401).json({ message: "Invalid email or password." });
      }

      if (user.password && !isBcryptHash(user.password)) {
        await storage.updateUser(user.id, { password: credentials.password });
      }

      await regenerateSession(req);
      req.session.userId = user.id;
      await saveSession(req);

      return res.json({ user: toPublicUser(user) });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid login data.", errors: error.errors });
      }
      console.error("Login failed:", error);
      return res.status(500).json({ message: "Unable to sign in right now." });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    res.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: true,
      sameSite: "lax",
      secure: app.get("env") === "production",
    });

    if (!req.session) {
      return res.json({ message: "Signed out." });
    }

    return req.session.destroy((error) => {
      if (error) {
        console.error("Failed to destroy session:", error);
        return res.status(500).json({ message: "Unable to sign out right now." });
      }
      return res.json({ message: "Signed out." });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const userId = req.session.userId;
      if (!userId) return res.json({ user: null });

      const user = await storage.getUser(userId);
      if (!user) {
        await new Promise<void>((resolve) => req.session.destroy(() => resolve()));
        res.clearCookie(SESSION_COOKIE_NAME, {
          httpOnly: true,
          sameSite: "lax",
          secure: app.get("env") === "production",
        });
        return res.json({ user: null });
      }

      return res.json({ user: toPublicUser(user) });
    } catch (error) {
      console.error("Failed to load current user:", error);
      return res.status(500).json({ message: "Unable to load the current user." });
    }
  });

  // Update the authenticated user's onboarding progress.
  app.post("/api/users/:id/onboarding", async (req, res) => {
    try {
      const userId = parseUserId(req, res);
      if (userId === null || !authorizeOwnUser(req, res, userId)) return;
      const stepData = onboardingInputSchema.parse(req.body);

      const existingStep = await storage.getOnboardingStep(userId);

      let step;
      if (existingStep) {
        step = await storage.updateOnboardingStep(userId, stepData);
      } else {
        step = await storage.createOnboardingStep({ ...stepData, userId });
      }

      return res.json(step);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid onboarding data.", errors: error.errors });
      }
      console.error("Failed to update onboarding:", error);
      return res.status(500).json({ message: "Failed to update onboarding." });
    }
  });

  // Read only the authenticated user's onboarding progress.
  app.get("/api/users/:id/onboarding", async (req, res) => {
    try {
      const userId = parseUserId(req, res);
      if (userId === null || !authorizeOwnUser(req, res, userId)) return;

      const user = await storage.getUser(userId);
      if (!user) return res.status(404).json({ message: "User not found." });

      const step = await storage.getOnboardingStep(userId);
      return res.json(step ?? {
        userId,
        currentStep: 1,
        stepData: {},
        completedAt: null,
      });
    } catch (error) {
      console.error("Failed to fetch onboarding progress:", error);
      return res.status(500).json({ message: "Failed to fetch onboarding progress." });
    }
  });

  // Complete the authenticated user's onboarding using an allowed role only.
  app.patch("/api/users/:id/complete-onboarding", async (req, res) => {
    try {
      const userId = parseUserId(req, res);
      if (userId === null || !authorizeOwnUser(req, res, userId)) return;

      const completion = z.object({ role: roleSchema }).safeParse(req.body);
      if (!completion.success) {
        return res.status(400).json({
          message: "Role must be creator, developer, or investor.",
          errors: completion.error.errors,
        });
      }

      const user = await storage.updateUser(userId, {
        onboardingCompleted: true,
        role: completion.data.role,
      });

      if (!user) {
        return res.status(404).json({ message: "User not found." });
      }

      const step = await storage.getOnboardingStep(userId);
      if (step) {
        await storage.updateOnboardingStep(userId, {
          currentStep: 4,
          completedAt: new Date(),
        });
      }

      return res.json({
        message: "Onboarding completed successfully.",
        user: toPublicUser(user),
      });
    } catch (error) {
      console.error("Failed to complete onboarding:", error);
      return res.status(500).json({ message: "Failed to complete onboarding." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
