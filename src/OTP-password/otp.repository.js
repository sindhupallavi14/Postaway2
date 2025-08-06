import { userModel } from "../User/user.schema.js";
import { OtpModel } from "./otp.Schema.js";
import bcrypt from 'bcrypt';


export class OtpRepository {
  async sendOtp(userId) {
    try {
      const user = await userModel.findById(userId);
      console.log(user);
      
      if (!user) {
        throw new Error("User not found");
      }

      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      await OtpModel.deleteMany({ userId });

      await OtpModel.create({ userId, otp });
      console.log(`OTP for user ${user.email}: ${otp}`);

      return otp;
    } catch (error) {
      throw new Error("Error sending OTP");
    }
  }
  async verifyOtp(userId, otp) {
    try {
         const record = await OtpModel.findOne({ userId, otp });
      if (!record) return false;

      record.isVerified = true;
      await record.save();
      return true;
    } catch (error) {
        throw new Error("Error verifying OTP");
    }
  }
  async resetPassword(userId, password) {
    try {
        const otpRecord=await OtpModel.findOne({userId,isVerified:true});
        console.log("otpRecord",otpRecord);
        
        if(!otpRecord) throw new Error("Otp not verified");
        const hashedPassword=await bcrypt.hash(password,10);
        await userModel.findByIdAndUpdate(userId,{password:hashedPassword});
        await OtpModel.deleteMany({userId});
        return true;
    } catch (error) {
      console.log(error);
      
        throw new Error("Error resetting password");
    }
  }
}
