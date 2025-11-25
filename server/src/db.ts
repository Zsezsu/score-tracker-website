import mongoose from "mongoose";
import { logger } from "./utils/logger";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/score-tracker";

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info("✅ Connected to MongoDB");
  } catch (err) {
    logger.error("❌ MongoDB connection error:", err);
    process.exit(1);
  }
}