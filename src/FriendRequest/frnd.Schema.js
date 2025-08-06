import mongoose from "mongoose";

const FriendSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    friendId:{type:mongoose.Schema.Types.ObjectId, ref:"User", required:true},
    status:{type:String, enum:["pending","accepted","declined"], default:"pending"}
})

const FriendModel=mongoose.model("FriendRequest",FriendSchema);
export default FriendModel;