import type { Express, Request, RequestHandler, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import type { User } from "@shared/schema";
import { z } from "zod";
import { isBcryptHash, verifyPassword } from "./passwords";
import { generateNonce, SiweMessage } from "siwe";
import { recoverMessageAddress } from "viem";

const CRYPTO_CACHE_TTL_MS = 60_000;
const SESSION_COOKIE_NAME = "portal.sid";
const TURNSTILE_SITE_KEY = process.env.VITE_TURNSTILE_SITE_KEY?.trim() ?? "";
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY?.trim() ?? "";
const TURNSTILE_ENABLED = Boolean(TURNSTILE_SITE_KEY && TURNSTILE_SECRET_KEY);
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
  captchaToken: z.string().trim().max(2048).optional(),
  website: z.string().trim().max(1000).optional(),
});
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(256),
  captchaToken: z.string().trim().max(2048).optional(),
});
const siweVerifySchema = z.object({
  message: z.string().trim().min(1).max(4096),
  signature: z.string().regex(/^0x[0-9a-fA-F]{130}$/),
});
const contactMessageSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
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

type TurnstileResult = "valid" | "invalid" | "unavailable";

async function verifyTurnstileToken(
  token: string,
  secret: string,
  remoteIp?: string,
): Promise<TurnstileResult> {
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        response: token,
        ...(remoteIp ? { remoteip: remoteIp } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error(`Turnstile verification service returned ${response.status}.`);
      return "unavailable";
    }

    const result: unknown = await response.json();
    if (
      typeof result === "object" &&
      result !== null &&
      "success" in result &&
      result.success === true
    ) {
      return "valid";
    }

    return "invalid";
  } catch (error) {
    console.error("Turnstile verification request failed:", error);
    return "unavailable";
  }
}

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
  const signupRateLimit = TURNSTILE_ENABLED
    ? createRateLimiter(5, 15 * 60 * 1000)
    : createRateLimiter(3, 60 * 60 * 1000);
  const loginRateLimit = createRateLimiter(10, 15 * 60 * 1000);
  const siweRateLimit = createRateLimiter(10, 15 * 60 * 1000);
  const contactRateLimit = createRateLimiter(5, 15 * 60 * 1000);
  const loginFailures = new Map<string, { count: number; resetAt: number }>();
  const loginFailureWindowMs = 15 * 60 * 1000;

  if (!TURNSTILE_ENABLED) {
    console.warn("Turnstile not configured, signup protected by rate limit only");
  }

  // The site key is public and is only used to render the browser widget.
  app.get("/api/captcha/config", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({
      enabled: TURNSTILE_ENABLED,
      siteKey: TURNSTILE_ENABLED ? TURNSTILE_SITE_KEY : null,
    });
  });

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
      if (userData.website) {
        return res.status(400).json({ message: "Invalid signup request." });
      }

      if (TURNSTILE_ENABLED) {
        if (!userData.captchaToken) {
          return res.status(400).json({ message: "Complete the security check before signing up." });
        }

        const verification = await verifyTurnstileToken(
          userData.captchaToken,
          TURNSTILE_SECRET_KEY,
          req.ip,
        );
        if (verification === "invalid") {
          return res.status(400).json({ message: "Security verification failed. Please try again." });
        }
        if (verification === "unavailable") {
          return res.status(503).json({ message: "Security verification is temporarily unavailable." });
        }
      }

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
      const failureKey = req.ip || req.socket.remoteAddress || "unknown";
      const now = Date.now();
      let failureState = loginFailures.get(failureKey);
      if (!failureState || failureState.resetAt <= now) {
        failureState = { count: 0, resetAt: now + loginFailureWindowMs };
        loginFailures.set(failureKey, failureState);
      }
      if (loginFailures.size > 1_000) {
        Array.from(loginFailures.entries()).forEach(([ip, state]) => {
          if (state.resetAt <= now) loginFailures.delete(ip);
        });
      }

      const captchaRequired = TURNSTILE_ENABLED && failureState.count >= 3;
      if (captchaRequired) {
        if (!credentials.captchaToken) {
          return res.status(403).json({
            message: "Complete the security check before signing in.",
            captchaRequired: true,
          });
        }

        const verification = await verifyTurnstileToken(
          credentials.captchaToken,
          TURNSTILE_SECRET_KEY,
          req.ip,
        );
        if (verification === "invalid") {
          return res.status(400).json({
            message: "Security verification failed. Please try again.",
            captchaRequired: true,
          });
        }
        if (verification === "unavailable") {
          return res.status(503).json({
            message: "Security verification is temporarily unavailable.",
            captchaRequired: true,
          });
        }
      }

      const user = await storage.getUserByEmail(credentials.email.toLowerCase());
      const validPassword = await verifyPassword(credentials.password, user?.password);

      if (!user || !validPassword) {
        failureState.count += 1;
        return res.status(401).json({
          message: "Invalid email or password.",
          captchaRequired: TURNSTILE_ENABLED && failureState.count >= 3,
        });
      }

      loginFailures.delete(failureKey);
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

  app.get("/api/auth/siwe/nonce", siweRateLimit, async (req, res) => {
    try {
      req.session.siweNonce = generateNonce();
      req.session.siweNonceIssuedAt = Date.now();
      await saveSession(req);
      res.setHeader("Cache-Control", "no-store");
      return res.json({ nonce: req.session.siweNonce });
    } catch (error) {
      console.error("Failed to create wallet sign-in challenge:", error);
      return res.status(500).json({ message: "Wallet sign-in is temporarily unavailable." });
    }
  });

  app.post("/api/auth/siwe/verify", siweRateLimit, async (req, res) => {
    const credentials = siweVerifySchema.safeParse(req.body);
    if (!credentials.success) {
      return res.status(400).json({ message: "Invalid wallet sign-in request." });
    }

    const nonce = req.session.siweNonce;
    const nonceIssuedAt = req.session.siweNonceIssuedAt;
    const clearChallenge = async () => {
      delete req.session.siweNonce;
      delete req.session.siweNonceIssuedAt;
      await saveSession(req);
    };

    if (
      !nonce ||
      !nonceIssuedAt ||
      Date.now() - nonceIssuedAt > 5 * 60 * 1000 ||
      nonceIssuedAt > Date.now()
    ) {
      await clearChallenge();
      return res.status(400).json({ message: "Wallet sign-in expired. Please try again." });
    }

    let message: SiweMessage;
    try {
      message = new SiweMessage(credentials.data.message);
    } catch {
      await clearChallenge();
      return res.status(400).json({ message: "Invalid wallet sign-in message." });
    }

    const requestHost = req.get("host")?.toLowerCase();
    const requestHostname = req.hostname.toLowerCase();
    const devDomain = process.env.REPLIT_DEV_DOMAIN?.toLowerCase().replace(/:\d+$/, "");
    const allowedHostname =
      requestHostname === "portaldeed.com" ||
      Boolean(devDomain && requestHostname === devDomain);

    if (
      !requestHost ||
      !allowedHostname ||
      message.domain.toLowerCase() !== requestHost ||
      message.version !== "1" ||
      message.nonce !== nonce ||
      message.chainId === undefined ||
      ![1, 8453, 137].includes(message.chainId)
    ) {
      await clearChallenge();
      return res.status(400).json({ message: "Wallet sign-in must use this supported site and network." });
    }
    if (message.scheme && message.scheme !== req.protocol) {
      await clearChallenge();
      return res.status(400).json({ message: "Wallet sign-in scheme did not match this site." });
    }

    let messageOrigin: string;
    try {
      messageOrigin = new URL(message.uri).origin;
    } catch {
      await clearChallenge();
      return res.status(400).json({ message: "Invalid wallet sign-in origin." });
    }

    const expectedOrigin = `${req.protocol}://${requestHost}`;
    if (messageOrigin !== expectedOrigin) {
      await clearChallenge();
      return res.status(400).json({ message: "Wallet sign-in origin did not match this site." });
    }

    const issuedAt = message.issuedAt ? Date.parse(message.issuedAt) : Number.NaN;
    const expirationTime = message.expirationTime
      ? Date.parse(message.expirationTime)
      : Number.NaN;
    const notBefore = message.notBefore ? Date.parse(message.notBefore) : null;
    const now = Date.now();
    if (
      !Number.isFinite(issuedAt) ||
      issuedAt < now - 5 * 60 * 1000 ||
      issuedAt > now + 30_000 ||
      !Number.isFinite(expirationTime) ||
      expirationTime <= now ||
      expirationTime > issuedAt + 5 * 60 * 1000 ||
      (message.notBefore &&
        (notBefore === null || !Number.isFinite(notBefore) || notBefore > now))
    ) {
      await clearChallenge();
      return res.status(400).json({ message: "Wallet sign-in expired. Please try again." });
    }

    let recoveredAddress: string;
    try {
      recoveredAddress = await recoverMessageAddress({
        message: message.prepareMessage(),
        signature: credentials.data.signature as `0x${string}`,
      });
    } catch {
      await clearChallenge();
      return res.status(401).json({ message: "Wallet signature could not be verified." });
    }
    if (recoveredAddress.toLowerCase() !== message.address.toLowerCase()) {
      await clearChallenge();
      return res.status(401).json({ message: "Wallet signature could not be verified." });
    }

    const currentUserId = req.session.userId;
    await clearChallenge();

    try {
      const walletAddress = message.address.toLowerCase();
      const walletOwner = await storage.getUserByWalletAddress(walletAddress);
      const currentUser = currentUserId ? await storage.getUser(currentUserId) : undefined;

      if (currentUserId && !currentUser) {
        return res.status(401).json({ message: "Your session has expired. Please sign in again." });
      }
      if (currentUser && walletOwner && walletOwner.id !== currentUser.id) {
        return res.status(409).json({ message: "This wallet is linked to another account." });
      }
      if (
        currentUser?.walletAddress &&
        currentUser.walletAddress.toLowerCase() !== walletAddress
      ) {
        return res.status(409).json({ message: "This account already has a wallet linked." });
      }

      let user: User | undefined;
      if (currentUser) {
        user = walletOwner ?? await storage.updateUser(currentUser.id, { walletAddress });
      } else {
        user = walletOwner ?? await storage.createUser({
          username: null,
          email: null,
          password: null,
          walletAddress,
          role: null,
          onboardingCompleted: false,
        });
      }

      if (!user) {
        return res.status(500).json({ message: "Unable to finish wallet sign-in." });
      }

      await regenerateSession(req);
      req.session.userId = user.id;
      await saveSession(req);
      return res.json({ user: toPublicUser(user) });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        return res.status(409).json({ message: "This wallet is already linked to an account." });
      }
      console.error("Wallet sign-in failed:", error);
      return res.status(500).json({ message: "Unable to sign in with this wallet right now." });
    }
  });

  app.post("/api/contact", contactRateLimit, async (req, res) => {
    const parsed = contactMessageSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ message: "Please check the contact form and try again." });
    }

    try {
      await storage.createContactMessage(parsed.data);
      return res.status(201).json({ message: "Your message was received." });
    } catch (error) {
      console.error("Failed to save contact message:", error);
      return res.status(500).json({ message: "We could not save your message. Please try again." });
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
