import express from 'express';
import { FriendRequestController } from './frnd.controller.js';

const FriendRouter=express.Router();
const friendController=new FriendRequestController();

FriendRouter.get("/get-friends/:userId",friendController.getFriends)
FriendRouter.get("/get-pending-request",friendController.getPendingRequests)
FriendRouter.post("/toggle-friendship/:friendId",friendController.toggleFriendRequest)
FriendRouter.post("/response-to-request/:friendId",friendController.responseToFriendRequest)

export default FriendRouter;