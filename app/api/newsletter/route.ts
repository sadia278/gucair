import { connectDB } from "@/lib/db";
import Subscriber from "@/models/Subscriber";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }

  try {
    await connectDB();
    await Subscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    return Response.json({ message: "You are subscribed." });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Subscription failed. Please try again later." }, { status: 500 });
  }
}
