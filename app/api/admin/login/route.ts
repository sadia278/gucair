import { cookies, headers } from "next/headers";
import mongoose from "mongoose";
import { checkPassword, COOKIE, createToken, isConfigured, MAX_AGE } from "@/lib/auth";
import { connectDB } from "@/lib/db";

const WINDOW = 15 * 60 * 1000;
const LIMIT = 5;
const reply = (message: string, status: number) => Response.json({ message }, { status });

export async function POST(request: Request) {
  if (!isConfigured()) return reply("Admin login is not set up. Add ADMIN_PASSWORD and AUTH_SECRET.", 503);
  const body = await request.json().catch(() => null);
  const password = typeof body?.password === "string" ? body.password : "";

  try {
    await connectDB();
    // Slows down password guessing: five wrong attempts per address in 15 minutes.
    const attempts = mongoose.connection.collection("login_attempts");
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "local";
    const recent = await attempts.countDocuments({ ip, at: { $gt: new Date(Date.now() - WINDOW) } });
    if (recent >= LIMIT) return reply("Too many attempts. Try again in 15 minutes.", 429);

    if (!checkPassword(password)) {
      await attempts.insertOne({ ip, at: new Date() });
      return reply("Wrong password.", 401);
    }
    await attempts.deleteMany({ ip });
  } catch (error) {
    console.error(error);
    return reply("Could not sign in. Check the database connection.", 500);
  }

  (await cookies()).set(COOKIE, createToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
  return reply("Signed in.", 200);
}
