// Handles MongoDB connection using Mongoose

const mongoose = require("mongoose");
const logger = require("../utils/logger");

async function connectDB() {

  try {

    logger.log("Connecting to MongoDB...");

    // connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // fail fast if DB not reachable
      autoIndex: true
    });

    logger.log("MongoDB connected");

    // useful connection logs for debugging
    mongoose.connection.on("connected", () => {
      logger.log("Mongoose connected");
    });

    mongoose.connection.on("error", (err) => {
      logger.error(`Mongoose error: ${err}`);
    });

    mongoose.connection.on("disconnected", () => {
      logger.log("Mongoose disconnected");
    });

  } catch (err) {

    logger.error(`MongoDB connection failed: ${err.message}`);

    // stop the app if DB connection fails
    process.exit(1);

  }

}

module.exports = connectDB;