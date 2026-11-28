// Copies data/seed.json into MongoDB. Safe to run again: matching records are replaced.
import { readFileSync } from "node:fs";
import mongoose from "mongoose";

const data = JSON.parse(readFileSync(new URL("../data/seed.json", import.meta.url), "utf8"));
const keys = { universities: "name", resources: "title", events: "title", news: "title" };

if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env.local");

try {
  await mongoose.connect(process.env.MONGODB_URI);
  for (const [name, key] of Object.entries(keys)) {
    const operations = data[name].map((item) => ({
      replaceOne: { filter: { [key]: item[key] }, replacement: item, upsert: true },
    }));
    await mongoose.connection.collection(name).bulkWrite(operations);
    console.log(`${name}: ${data[name].length} records saved`);
  }
} finally {
  await mongoose.disconnect();
}
