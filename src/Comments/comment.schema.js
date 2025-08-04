import mongoose from "mongoose";

export const commentSchema=new mongoose.Schema({
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Posts", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    
})
export const commentModel=mongoose.model("Comments",commentSchema);