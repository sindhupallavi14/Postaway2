import express from 'express';
import { OtpController } from './otp.controller.js';

const OtpRouer=express.Router();
const otpController=new OtpController();

OtpRouer.post("/send",otpController.sendOtp);
OtpRouer.post("/verify",otpController.verifyOtp);
OtpRouer.post("/reset-password",otpController.resetPassword);

export default OtpRouer;