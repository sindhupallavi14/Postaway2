import mongoose from "mongoose";

export const LikeSchema=new mongoose.Schema({
    like:{ type: Boolean, default: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    itemId: { type: mongoose.Schema.Types.ObjectId, refPath:"on_model", required: true },
    on_model:{
        type:String,enum:["Post","Comment"]
    }
    
})
export const likeModel=mongoose.model("Likes",LikeSchema);