import mongoose from "mongoose";

const url = "mongodb://localhost:27017/authdb";
export const connectUsingMongoose = async () => {
  try {
    await mongoose.connect(url);
    console.log("Mongoose connected");
  } catch (error) {
    console.log(error);
  }
};
