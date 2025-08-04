import jwt from "jsonwebtoken";
import { userModel } from "../User/user.schema.js";

const jwtAuth = async (req, res, next) => {
  const rawToken = req.headers["authorization"];
  const token = rawToken && rawToken.trim();

  if (!token) return res.status(401).send("Unauthorized - No token provided");

  try {
    const payload = jwt.verify(token, "F1nHMpZumRNjSwzezSk2jA7R9zvU4tg7");
    const user = await userModel.findById(payload.userId);

    if (!user) {
      return res.status(401).send("Unauthorized - User not found");
    }

    if (!user.tokens.includes(token)) {
      console.log("Token not in DB tokens:", token);
      console.log("User.tokens from DB:", user.tokens);
      return res.status(401).send("Unauthorized - Token not stored");
    }

    req.userId = payload.userId;
    next();
  } catch (err) {
    console.log("JWT verification failed:", err.message);
    return res.status(401).send("Unauthorized - Invalid or expired token");
  }
};

export default jwtAuth;

