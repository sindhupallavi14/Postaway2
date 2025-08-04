import express from "express";
import { PostController } from "./post.controller.js";
import jwtAuth from "../Middlewares/jwtmiddleware.js";
export const postRouter=express.Router();

const postController=new PostController();
postRouter.post("/",jwtAuth,postController.createPost);
postRouter.put("/:postId", jwtAuth, postController.updatePost);
postRouter.get("/all", jwtAuth, postController.getAllPosts);
postRouter.delete("/:postId", jwtAuth, postController.deletePost);
postRouter.get("/user/:userId",jwtAuth,postController.getPostsbyUser);
postRouter.get("/:postId",jwtAuth,postController.getPostbyId);

