import mongoose from "mongoose";
import { findSection, type Section } from "./admin-config";
import { isAdmin } from "./auth";
import { connectDB } from "./db";

export const reply = (message: string, status: number) => Response.json({ message }, { status });

type Collection = ReturnType<typeof mongoose.connection.collection>;

// Every data request passes through here: sign-in first, then a known collection.
export async function withSection(name: string, run: (collection: Collection, section: Section) => Promise<Response>) {
  if (!(await isAdmin())) return reply("Please sign in again.", 401);
  const section = findSection(name);
  if (!section) return reply("Unknown section.", 404);
  try {
    await connectDB();
    return await run(mongoose.connection.collection(name), section);
  } catch (error) {
    console.error(error);
    return reply("The database request failed.", 500);
  }
}
