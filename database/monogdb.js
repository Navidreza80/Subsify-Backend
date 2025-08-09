import mongoose from "mongoose";
import { DATABASE_URI, NODE_ENV } from "../config/env.js";

if (!DATABASE_URI) {
  throw new Error("DATABASE_URI is not defined");
}

const connectDB = async () => {
  try {
    await mongoose.connect(DATABASE_URI);
    console.log(`MongoDB connected: ${NODE_ENV}`);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

export default connectDB;
