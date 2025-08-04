import { PostRepository } from "./post.repository.js";

const postRepository = new PostRepository();
export class PostController {
  async createPost(req, res) {
    try {
      const { imageurl, caption } = req.body;
      const userId = req.userId;
      const newPost = await postRepository.createPost(
        userId,
        imageurl,
        caption
      );
      return res.status(201).send("Post created");
    } catch (error) {
      return res.status(400).send("Error in post creation");
    }
  }

  async deletePost(req, res) {
    try {
      const postId = req.params.postId;
      const post = await postRepository.findByPostId(postId);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      const deletePost = await postRepository.deletePostById(postId);
      return res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
      return res.status(400).json({ error: "Error deleting post" });
    }
  }

  async updatePost(req, res) {
    try {
      const { imageurl, caption } = req.body;
      const postId = req.params.postId;
      let updatedData = {};
      if (imageurl) updatedData.imageurl = imageurl;
      if (caption) updatedData.caption = caption;
      const post = await postRepository.findByPostId(postId);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }

      const updatedPost = await postRepository.updatePostbyId(
        postId,
        updatedData
      );
      return res
        .status(200)
        .json({ message: "Post updated", post: updatedPost });
    } catch (error) {
      return res.status(400).json({ error: "Error updating post" });
    }
  }

  async getPostbyId(req, res) {
    try {
      const postId = req.params.postId;
      const post = await postRepository.findByPostId(postId);
      console.log(postId);

      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      return res.status(200).json({ post: post });
    } catch (error) {
      return res.status(400).json({ error: "Error getting post" });
    }
  }

  async getAllPosts(req, res) {
    try {
      const posts = await postRepository.findAllPosts();
      return res.status(200).json({ posts });
    } catch (error) {
      return res.status(400).json({ error: "Error fetching posts" });
    }
  }

  async getPostsbyUser(req, res) {
    try {
      const userId = req.params.userId;
      const posts = await postRepository.findPostsbyUser(userId);
      return res.status(200).json({ posts });
    } catch (error) {
      return res.status(400).json({ error: "Error fetching posts" });
    }
  }
}
