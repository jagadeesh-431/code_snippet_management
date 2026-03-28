const mongoose = require("mongoose");
const Snippet = require("../models/Snippet");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Snippet.syncIndexes();
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
