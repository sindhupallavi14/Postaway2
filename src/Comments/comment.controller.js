import { CommentRepository } from "./comment.repository.js";

const commentRepository = new CommentRepository();
export class CommentController {
  async createComment(req, res) {
    try {
      const { content } = req.body;
      const userId = req.userId;
      const postId = req.params.postId;
      const newcmnt =await commentRepository.createComment(userId, postId, content);
      
      res.status(201).send("Comment added succesfully");
    } catch (error) {
      res.status(400).send("Error in posting comment");
    }
  }
  async getComments(req, res) {
    try {
      const postId=req.params.postId;
      const comments=await commentRepository.getComments(postId);
      console.log(comments);
      
      res.status(200).json({comments})
    } catch (error) {
      throw new Error("Error in getting comment");
    }
  }
 async updateComment(req, res) {
  try {
    const commentId = req.params.commentId;
    const { content } = req.body;
    const userId = req.userId; // current logged-in user

    const existingComment = await commentRepository.getCommentById(commentId);

    if (!existingComment) {
      return res.status(404).send("Comment not found");
    }

    if (existingComment.userId.toString() !== userId) {
      return res.status(403).send("You are not authorized to update this comment");
    }

    const updatedData = {};
    if (content) updatedData.content = content;

    const updatedComment = await commentRepository.updateComment(commentId, updatedData);
    res.status(200).json({ updatedComment });
  } catch (error) {
    res.status(500).send("Error in updating comment");
  }
}

 async deleteComment(req, res) {
  try {
    const commentId = req.params.commentId;
    const userId = req.userId;

    const existingComment = await commentRepository.getCommentById(commentId);

    if (!existingComment) {
      return res.status(404).send("Comment not found");
    }

    if (existingComment.userId.toString() !== userId) {
      return res.status(403).send("You are not authorized to delete this comment");
    }

    await commentRepository.deleteComment(commentId);
    res.status(200).send("Comment deleted successfully");
  } catch (error) {
    res.status(500).send("Error in deleting comment");
  }
}

}
