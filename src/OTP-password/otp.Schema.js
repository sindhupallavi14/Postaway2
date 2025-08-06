import mongoose from "mongoose";

const OtpSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
    otp:{type:String,required:true},
    isVerified:{type:Boolean,default:false},
    createdAt:{type:Date,default:Date.now,expires:'5m'} // OTP expires in 10 minutes
})

export const OtpModel=mongoose.model("Otp",OtpSchema);