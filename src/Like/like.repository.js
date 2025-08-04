import { likeModel } from "./Like.schema.js"

export class likeRepository{
    async toggleLike(userId,itemId,onmodel)
    {
       try {
        const existingLike = await likeModel.findOne({ userId, itemId: itemId, on_model: onmodel });
        if(existingLike){
            await existingLike.deleteOne();
            return {liked:false};
        }
        else{
           
            const newLike = new likeModel({ userId, itemId: itemId, on_model: onmodel });
            await newLike.save();
             return {liked : true};
        }
       } catch (error) {
         throw new Error("Error in toggling like")
       }
    }
    async getLikes(itemId,onmodel){
       try {
         const likes= await likeModel.find({itemId:itemId,on_model:onmodel}).populate("userId","name email _id");
         return {count : likes.length,users:likes.map(like=>like.userId)}
       } catch (error) {
         throw new Error("Error in getting likes")
       }
    }
}