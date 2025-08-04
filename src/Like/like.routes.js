import express from 'express';
import { LikeController } from './like.controller.js';

const likeRouter=express.Router();
const likeController=new LikeController();
likeRouter.post('/toggle/:id', likeController.toggleLike);
likeRouter.get('/:id', likeController.getLikes);

export default likeRouter;
