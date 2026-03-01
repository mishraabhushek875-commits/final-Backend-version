import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config()

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("DB Connected");
    })

    await mongoose.connect(`${process.env.MONGODB_URL}`, {
      family: 4
    });
  } catch (error) {
    console.log("mongoDB connection error:", error);
  }
};

export default connectDB;