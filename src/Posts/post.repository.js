import { postModel } from "./post.Schema.js";

export class PostRepository {
  async createPost(userId, imageurl, caption) {
    try {
      const newPost = new postModel({ userId, imageurl, caption });
      await newPost.save();
      return newPost;
    } catch (error) {
      throw new Error("Post is not created");
    }
  }

  async findByPostId(postId) {
    return await postModel.findById(postId);
  }

  async updatePostbyId(postId, updatedData) {
    return await postModel.findByIdAndUpdate(postId, updatedData, {
      new: true,
    });
  }

  async deletePostById(postId) {
    return await postModel.findByIdAndDelete(postId);
  }

  async findAllPosts(){
    return await postModel.find().populate("userId","name email");
  }

  async findPostsbyUser(userId)
  {
      try {
    return await postModel.find({ userId: userId }); 
  } catch (error) {
    throw new Error("Error finding user posts");
  }
  }
}
