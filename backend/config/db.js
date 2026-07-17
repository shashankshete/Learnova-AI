const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/learnova');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MANDATORY WARNING: MongoDB connection failed: ${error.message}`);
    console.error("Please run MongoDB local service or check your backend/.env MONGODB_URI!");
    // Do not call process.exit(1) so that the Express server stays running for local guest flows
  }
};

module.exports = connectDB;
