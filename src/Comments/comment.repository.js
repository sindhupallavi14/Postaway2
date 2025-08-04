import { postModel } from "../Posts/post.Schema.js";
import { commentModel } from "./comment.schema.js";

export class CommentRepository {
  async createComment(userId, postId, content) {
    // Logic to create a comment in the database
    try {
      const newCmnt = new commentModel({ userId, postId, content });

      await newCmnt.save();
      return newCmnt;
    } catch (error) {
      throw new Error("Error in creating comment");
    }
  }

  async getComments(postId) {
    // Logic to retrieve comments from the database
    try {
      return await commentModel.find({ postId }).populate("userId", "email");
    } catch (error) {
      throw new Error("Error in getting comment");
    }
  }

  async updateComment(commentId, updatedData) {
    // Logic to update a comment in the database
    try {
      return await commentModel.findByIdAndUpdate(commentId, updatedData, {
        new: true,
      });
    } catch (error) {
      throw new Error("Error in updating comment");
    }
  }

  async deleteComment(commentId) {
    // Logic to delete a comment from the database
    try {
      return await commentModel.findByIdAndDelete(commentId);
    } catch (error) {
      throw new Error("Error in deleting comment");
    }
  }
  async getCommentById(commentId) {
    try {
      return await commentModel.findById(commentId);
    } catch (error) {
      throw new Error("Error fetching comment");
    }
  }
}
