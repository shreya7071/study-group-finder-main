import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Please make sure MongoDB is running on your system.');
    console.log('You can start MongoDB with: mongod');
    process.exit(1);
  }
};

export default connectDB;

