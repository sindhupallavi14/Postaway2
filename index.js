import express from "express";
import userAuthRouter from "./src/User/user.routes.js";
import { connectUsingMongoose } from "./src/config/mongoose.js";
import { postRouter } from "./src/Posts/post.routes.js";
import jwtAuth from "./src/Middlewares/jwtmiddleware.js";
import commentRouter from "./src/Comments/comment.routes.js";
import likeRouter from "./src/Like/like.routes.js";
import FriendRouter from "./src/FriendRequest/frnd.routes.js";
import OtpRouer from "./src/OTP-password/otp.routes.js";

const server = express();
server.use(express.json());

// api for user
server.use("/api/users", userAuthRouter);
// api for posts
server.use("/api/posts",jwtAuth,postRouter);
// api for comments
server.use("/api/comments",jwtAuth,commentRouter);
// api for like
server.use("/api/likes",jwtAuth,likeRouter);
// api for Friendreq
server.use("/api/friends",jwtAuth,FriendRouter);
// api for OTP
server.use("/api/otp",jwtAuth,OtpRouer);

server.use("/", (req, res) => {
  res.send("welcome at 4900");
});

server.listen(4900, () => {
  console.log("Listening at 4900");
  connectUsingMongoose();
});
