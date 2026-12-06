import "express-session";

declare module "express-session" {
  interface SessionData {
    userId?: number;
    siweNonce?: string;
    siweNonceIssuedAt?: number;
  }
}

export {};
