import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "gucair_admin";
export const MAX_AGE = 60 * 60 * 8; // 8 hours

export const isConfigured = () =>
  (process.env.ADMIN_PASSWORD?.length ?? 0) >= 8 && (process.env.AUTH_SECRET?.length ?? 0) >= 32;

const digest = (value: string) => createHash("sha256").update(value).digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

// Includes the password, so changing it signs out every old session.
const sign = (expires: string) =>
  createHmac("sha256", process.env.AUTH_SECRET!).update(`${expires}.${process.env.ADMIN_PASSWORD}`).digest("hex");

export const checkPassword = (password: string) => isConfigured() && same(password, process.env.ADMIN_PASSWORD!);

export function createToken() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token || !isConfigured()) return false;
  const [expires, signature = ""] = token.split(".");
  return Number(expires) > Date.now() && same(signature, sign(expires));
}
