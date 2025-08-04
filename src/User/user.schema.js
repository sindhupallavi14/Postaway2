import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+\@.+\../, "please enter a valid email"],
  },
  password: { type: String, required: true },
  gender:{type:String},
  tokens:[String],
});

export const userModel = mongoose.model("User", userSchema);
