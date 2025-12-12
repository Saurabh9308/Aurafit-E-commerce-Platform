import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    // Recommended to pass options for Mongoose 6+ but usually not strictly necessary now
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected Successfully.");
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error("Please check your MONGO_URI in .env file");
    process.exit(1);
  }
};

export default connectDB;