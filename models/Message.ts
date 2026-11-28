import { Schema, model, models, type Model } from "mongoose";
import type { ContactInput } from "@/lib/contact";

const schema = new Schema<ContactInput>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    organization: String,
    topic: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

export default (models.Message as Model<ContactInput>) || model<ContactInput>("Message", schema);
