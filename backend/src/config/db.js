const mongoose = require("mongoose");

const connectDB = async () => {
  if (mongoose.connection.readyState !== 0) {
    return;
  }

  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/car-dealership"
    );

    console.log(`MongoDB Connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);

    if (process.env.NODE_ENV === "production") {
      throw error;
    }

    process.exit(1);
  }
};

module.exports = connectDB;