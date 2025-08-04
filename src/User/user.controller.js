import { AuthRepository } from "./user.repository.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const authReposiory = new AuthRepository();
export class AuthController {
  // signup , signin , logout, logoutAllDevices - user authentication
  // signup - create a new user
  async signUp(req, res, next) {
    try {
      const { name, email, password ,gender} = req.body;
      if (!name || !email || !password) {
        return res.status(400).send("All fields are required.");
      }
      const newUser = await authReposiory.signUp(name, email, password,gender);
      res.status(201).send("User created successfully");
    } catch (error) {
      return res.status(400).send("Something went wrong");
    }
  }
  // signin - authenticate user and return token
  async signIn(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).send("Email and password are required");
      }

      const user = await authReposiory.signIn(email);
      if (!user) {
        res.status(400).send("Invalid credentials");
      } else {
        const result = await bcrypt.compare(password, user.password);
        if (result) {
          const token = jwt.sign(
            {
              userId: user._id,
              email: user.email,
            },
            "F1nHMpZumRNjSwzezSk2jA7R9zvU4tg7",
            {
              expiresIn: "4h",
            }
          );
          user.tokens.push(token);
          await user.save();
          return res.status(200).send(token);
        } else {
          return res.status(400).send("Invalid credentials");
        }
      }
    } catch (error) {
      console.log(error);

      return res.status(400).send("Something went wrong");
    }
  }
  // logout - remove token from user
  async logout(req, res) {
    try {
      const token = req.headers["authorization"];
      const user = await authReposiory.findById(req.userId);

      user.tokens = user.tokens.filter((t) => t !== token);
      await user.save();
      console.log("Saved tokens:", user.tokens);
      return res.status(200).send("Logged out from current device");
    } catch (err) {
      return res.status(500).send("Error during logout");
    }
  }
  // logoutAllDevices - remove all tokens from user
  async logoutAllDevices(req, res) {
    try {
      const user = await authReposiory.findById(req.userId);
      user.tokens = [];
      await user.save();
      return res.status(200).send("Logged out from all devices");
    } catch (err) {
      return res.status(500).send("Error during logout all");
    }
  }

  // user-Profiles
  // get user Details
  async getDetails(req, res) {
    try {
      const user = await authReposiory.findById(req.userId);
      return res
        .status(200)
        .json({
          message: "user details",
          user: { id: user._id, email: user.email, name: user.name,posts:user.posts },
        });
    } catch (error) {
      return res.status(500).send("Error in getting user details");
    }
  }

  // get all users
  async getAllDetails(req, res) {
    try {
      const users = await authReposiory.getAllDetails();
      return res.status(200).json({ message: "all user details", users });
    } catch (error) {
      return res.status(500).send("Error in getting all user details");
    }
  }

  // update user details
  async updateDetails(req, res) {
    try {
      const { name, email, gender } = req.body;
      const updatedData = {};
      if (name) updatedData.name = name;
      if (email) updatedData.email = email;
      if (gender) updatedData.gender = gender;

      const updatedUser = await authReposiory.updateUserDetails(
        req.userId,
        updatedData
      );
      return res
        .status(200)
        .json({ message: "User updated successfully", user: {id:updatedUser._id,name:updatedUser.name,email:updatedUser.email,gender:updatedUser.gender} });
    } catch (error) {
      return res.status(500).send("Error in updating user details");
    }
  }
}
