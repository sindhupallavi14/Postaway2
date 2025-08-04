import mongoose from "mongoose";

export const postSchema = new mongoose.Schema({
   userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}, 
   imageurl:{type:String,required:true},
   caption:{type:String},
});

export const postModel=mongoose.model("Posts",postSchema)