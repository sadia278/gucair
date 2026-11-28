import { checkContact } from "@/lib/contact";
import { connectDB } from "@/lib/db";
import Message from "@/models/Message";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  // "website" is a hidden field that only automated spam tools fill in.
  if (body?.website) return Response.json({ message: "Message not accepted." }, { status: 400 });

  const { data, errors, valid } = checkContact(body ?? {});
  if (!valid) return Response.json({ message: "Check the highlighted fields.", errors }, { status: 400 });

  try {
    await connectDB();
    await Message.create(data);
    return Response.json({ message: "Your message has been sent." }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "Your message could not be sent. Please try again later." }, { status: 500 });
  }
}
