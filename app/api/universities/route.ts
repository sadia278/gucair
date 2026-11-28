import { getUniversities } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getUniversities();
  if (!data) return Response.json({ message: "Could not load universities." }, { status: 500 });
  return Response.json(data);
}
