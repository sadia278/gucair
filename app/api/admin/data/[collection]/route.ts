import { reply, withSection } from "@/lib/admin-api";
import { checkRecord } from "@/lib/admin-config";

type Context = { params: Promise<{ collection: string }> };

export async function GET(_request: Request, { params }: Context) {
  return withSection((await params).collection, async (collection, section) =>
    Response.json(await collection.find({}).sort(section.sort).limit(500).toArray())
  );
}

export async function POST(request: Request, { params }: Context) {
  return withSection((await params).collection, async (collection, section) => {
    if (!section.editable) return reply("Records cannot be added here.", 405);
    const { data, error } = checkRecord(section, (await request.json().catch(() => null)) ?? {});
    if (!data) return reply(error, 400);
    await collection.insertOne({ ...data });
    return reply("Added.", 201);
  });
}
