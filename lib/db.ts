import mongoose from "mongoose";

let connection: Promise<typeof mongoose> | null = null;

export function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  connection ??= mongoose.connect(uri).catch((error) => {
    connection = null;
    throw error;
  });
  return connection;
}
