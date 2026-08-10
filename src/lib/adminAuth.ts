import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE_NAME = "oa_admin_session";
export const ADMIN_SESSION_MAX_AGE = 8 * 60 * 60; // 8 hours, in seconds

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not configured.");
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("base64url");
}

function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

/** Signed `expiry.signature` token — no server-side session storage needed. */
export function createSessionToken(): string {
  const expiresAt = String(Math.floor(Date.now() / 1000) + ADMIN_SESSION_MAX_AGE);
  return `${expiresAt}.${sign(expiresAt)}`;
}

export function isValidSessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const [expiresAt, signature] = token.split(".");
  if (!expiresAt || !signature || !timingSafeEqualStr(signature, sign(expiresAt))) {
    return false;
  }
  return Number(expiresAt) > Math.floor(Date.now() / 1000);
}

export function verifyCredentials(username: string, password: string): boolean {
  const expectedUser = process.env.DEMO_ADMIN_USER || "";
  const expectedPass = process.env.DEMO_ADMIN_PASSWORD || "";
  if (!expectedUser || !expectedPass) return false;
  return timingSafeEqualStr(username, expectedUser) && timingSafeEqualStr(password, expectedPass);
}
