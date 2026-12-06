import bcrypt from "bcryptjs";

const BCRYPT_COST = 12;
const BCRYPT_HASH_PATTERN = /^\$2[aby]\$\d{2}\$/;

export function isBcryptHash(value: string): boolean {
  return BCRYPT_HASH_PATTERN.test(value);
}

export async function hashPasswordIfNeeded(
  password: string | null | undefined,
): Promise<string | null | undefined> {
  if (password == null || isBcryptHash(password)) {
    return password;
  }

  return bcrypt.hash(password, BCRYPT_COST);
}

export async function verifyPassword(
  password: string,
  storedPassword: string | null | undefined,
): Promise<boolean> {
  if (!storedPassword) {
    return false;
  }

  if (isBcryptHash(storedPassword)) {
    return bcrypt.compare(password, storedPassword);
  }

  // Existing accounts created before password hashing are upgraded after a
  // successful sign-in; newly stored passwords are always bcrypt hashes.
  return storedPassword === password;
}
