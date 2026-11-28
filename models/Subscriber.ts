import { Schema, model, models, type Model } from "mongoose";

type Subscriber = { email: string };

const schema = new Schema<Subscriber>(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  { timestamps: true }
);

export default (models.Subscriber as Model<Subscriber>) || model<Subscriber>("Subscriber", schema);
