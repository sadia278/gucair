import mongoose from "mongoose";
import { reply, withSection } from "@/lib/admin-api";
import { checkRecord } from "@/lib/admin-config";

type Context = { params: Promise<{ collection: string; id: string }> };
const toId = (id: string) => (/^[a-f\d]{24}$/i.test(id) ? new mongoose.Types.ObjectId(id) : null);

export async function PUT(request: Request, { params }: Context) {
  const { collection: name, id } = await params;
  return withSection(name, async (collection, section) => {
    if (!section.editable) return reply("These records cannot be edited.", 405);
    const _id = toId(id);
    if (!_id) return reply("Record not found.", 404);
    const { data, error } = checkRecord(section, (await request.json().catch(() => null)) ?? {});
    if (!data) return reply(error, 400);
    const result = await collection.updateOne({ _id }, { $set: data });
    return result.matchedCount ? reply("Saved.", 200) : reply("Record not found.", 404);
  });
}

export async function DELETE(_request: Request, { params }: Context) {
  const { collection: name, id } = await params;
  return withSection(name, async (collection) => {
    const _id = toId(id);
    const result = _id && (await collection.deleteOne({ _id }));
    return result && result.deletedCount ? reply("Deleted.", 200) : reply("Record not found.", 404);
  });
}
