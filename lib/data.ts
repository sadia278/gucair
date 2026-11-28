import mongoose from "mongoose";
import { connectDB } from "./db";
import type { ConferenceEvent, NewsItem, Resource, University } from "./types";

// Returns null when the database cannot be reached, so pages can explain the problem.
async function list<T>(collection: string, sort: Record<string, 1 | -1>): Promise<T[] | null> {
  try {
    await connectDB();
    const rows = await mongoose.connection.collection(collection).find({}, { projection: { _id: 0 } }).sort(sort).toArray();
    return rows as unknown as T[];
  } catch (error) {
    console.error(error);
    return null;
  }
}

export const getUniversities = () => list<University>("universities", { name: 1 });
export const getResources = () => list<Resource>("resources", { title: 1 });
export const getEvents = () => list<ConferenceEvent>("events", { startDate: 1 });
export const getNews = () => list<NewsItem>("news", { date: -1 });
