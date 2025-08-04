import { userModel } from "./user.schema.js";
import bcrypt from "bcryptjs";
export class AuthRepository {
  async signUp(name, email, password,gender) {
    try {
      const hashpassword = await bcrypt.hash(password, 12);
      const newUser = new userModel({
        name,
        email,
        password: hashpassword,
        gender
      });
      await newUser.save();
      return newUser;
    } catch (error) {
      throw new Error("Something went wrong in database");
    }
  }
  async signIn(email) {
    try {
      const user = await userModel.findOne({ email });
      return user;
    } catch (error) {
      throw new Error("Error finding user");
    }
  }

  async findById(userId) {
    return await userModel.findById(userId);
  }

  async getAllDetails() {
    try {
      return await userModel.find({}, { password: 0, tokens: 0 }); // exclude sensitive fields
    } catch (error) {
      throw new Error("Error fetching all users");
    }
  }
  async updateUserDetails(userId, updatedData) {
    try {
      return await userModel.findByIdAndUpdate(userId, updatedData, {
        new: true,
      });
    } catch (error) {
      throw new Error("Error updating user details");
    }
  }
}
