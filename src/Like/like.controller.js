import { likeRepository } from "./like.repository.js";

const likerepository=new likeRepository();
export class LikeController {
    async toggleLike(req, res) {
        try {
            const userId=req.userId;
            const itemId=req.params.id;
            const {onmodel}=req.body;
            const result=await likerepository.toggleLike(userId,itemId,onmodel);
            res.status(200).send(result);
        } catch (error) {
             res.status(500).json({ success: false, message: error.message });
        }
    }

    async getLikes(req,res){
        try {
             const itemId=req.params.id;
             const {onmodel}=req.query;
            const result=await likerepository.getLikes(itemId,onmodel);
            res.status(200).send(result);
        } catch (error) {
             res.status(500).json({ success: false, message: error.message });
        }
    }
}