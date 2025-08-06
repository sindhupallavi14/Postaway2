import { OtpRepository } from "./otp.repository.js";

const otpRepository=new OtpRepository();
export class OtpController{
 async sendOtp(req,res){
   try {
     const {userId}=req.body;
     const otp=await otpRepository.sendOtp(userId);
     res.status(200).send("Otp sent to user")
   } catch (error) {
     res.status(500).send("Error in otp sending")
   }
 }
 async verifyOtp(req,res){
     try {
     const {userId,otp}=req.body;
     const isValid=await otpRepository.verifyOtp(userId,otp);
     if(!isValid) return res.send("No valid")
     res.status(200).send("Otp verified")
   } catch (error) {
     res.status(500).send("Error in otp verifying")
   }
 }
 async resetPassword(req,res){
 try {
     const {userId,password}=req.body;
     const resetPassword=await otpRepository.resetPassword(userId,password);
     
     res.status(200).send("Reset Password successfully")
   } catch (error) {
    console.log(error);
    
     res.status(500).send(error)
   }
 }
}