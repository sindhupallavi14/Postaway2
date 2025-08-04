import express from "express";
import { AuthController } from "./user.controller.js";
import jwtAuth from "../Middlewares/jwtmiddleware.js";
const userAuthRouter=express.Router();

const authController=new AuthController();

userAuthRouter.post("/signup",authController.signUp);
userAuthRouter.post("/signin",authController.signIn);
userAuthRouter.post("/logout",jwtAuth,authController.logout);
userAuthRouter.post("/logout-all-devices",jwtAuth,authController.logoutAllDevices);

userAuthRouter.get("/get-details",jwtAuth,authController.getDetails);
userAuthRouter.get("/get-all-details", jwtAuth, authController.getAllDetails);
userAuthRouter.put("/update-details", jwtAuth, authController.updateDetails);


export default userAuthRouter;