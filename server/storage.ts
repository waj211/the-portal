import { users, npcPersonas, onboardingSteps, type User, type InsertUser, type NpcPersona, type InsertNpcPersona, type OnboardingStep, type InsertOnboardingStep } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";
import { hashPasswordIfNeeded } from "./passwords";

export interface IStorage {
  // User operations
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, data: Partial<InsertUser>): Promise<User | undefined>;
  
  // NPC Persona operations
  getAllNpcPersonas(): Promise<NpcPersona[]>;
  getActiveNpcPersonas(): Promise<NpcPersona[]>;
  
  // Onboarding operations
  getOnboardingStep(userId: number): Promise<OnboardingStep | undefined>;
  createOnboardingStep(step: InsertOnboardingStep): Promise<OnboardingStep>;
  updateOnboardingStep(userId: number, data: Partial<OnboardingStep>): Promise<OnboardingStep | undefined>;
}

export class DatabaseStorage implements IStorage {
  constructor() {
    this.initializeNpcPersonas();
  }

  private async initializeNpcPersonas() {
    const defaultPersonas = [
      {
        name: "Nova, the Curator",
        icon: "fas fa-user-astronaut",
        message: "Welcome to The Portal! Would you like to learn about our privacy principles or explore the creator tools preview?",
        active: true
      },
      {
        name: "Brick, the Broker",
        icon: "fas fa-chart-line", 
        message: "I can explain the fractional ownership concept and prototype royalty settings. Availability depends on applicable regulations.",
        active: true
      },
      {
        name: "Glint, the Guardian",
        icon: "fas fa-shield-alt",
        message: "I can describe the security-first design and implemented account controls. We do not claim an independent security assessment.",
        active: true
      }
    ];

    for (const persona of defaultPersonas) {
      const existing = await db.select().from(npcPersonas).where(eq(npcPersonas.name, persona.name));
      if (existing.length === 0) {
        await db.insert(npcPersonas).values(persona);
      } else if (existing[0].message !== persona.message) {
        await db
          .update(npcPersonas)
          .set({ message: persona.message })
          .where(eq(npcPersonas.id, existing[0].id));
      }
    }
  }

  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const password = await hashPasswordIfNeeded(insertUser.password);
    return db.transaction(async (transaction) => {
      const [user] = await transaction
        .insert(users)
        .values({ ...insertUser, password })
        .returning();

      await transaction.insert(onboardingSteps).values({
        userId: user.id,
        currentStep: 1,
        stepData: {},
      });

      return user;
    });
  }

  async updateUser(id: number, data: Partial<InsertUser>): Promise<User | undefined> {
    const updateData = { ...data };
    if (typeof updateData.password === "string") {
      updateData.password = await hashPasswordIfNeeded(updateData.password);
    }

    const [user] = await db
      .update(users)
      .set(updateData)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async getAllNpcPersonas(): Promise<NpcPersona[]> {
    return await db.select().from(npcPersonas);
  }

  async getActiveNpcPersonas(): Promise<NpcPersona[]> {
    return await db.select().from(npcPersonas).where(eq(npcPersonas.active, true));
  }

  async getOnboardingStep(userId: number): Promise<OnboardingStep | undefined> {
    const [step] = await db.select().from(onboardingSteps).where(eq(onboardingSteps.userId, userId));
    return step || undefined;
  }

  async createOnboardingStep(insertStep: InsertOnboardingStep): Promise<OnboardingStep> {
    const [step] = await db
      .insert(onboardingSteps)
      .values(insertStep)
      .returning();
    return step;
  }

  async updateOnboardingStep(userId: number, data: Partial<OnboardingStep>): Promise<OnboardingStep | undefined> {
    const [step] = await db
      .update(onboardingSteps)
      .set(data)
      .where(eq(onboardingSteps.userId, userId))
      .returning();
    return step || undefined;
  }
}

export const storage = new DatabaseStorage();
