import { FriendRequestRepository } from "./frnd.repository.js";

const friendRepository=new FriendRequestRepository();

export class FriendRequestController {
async toggleFriendRequest(req, res) {
    try {
      // Logic to toggle friend request
      const friendId=req.params.friendId;
      const userId=req.userId
      const result=await friendRepository.toggleFriendRequest(userId,friendId);

      res.status(200).send({ message: 'Friend request toggled successfully' , result});
    } catch (error) {
      res.status(500).send({ error: 'An error occurred while toggling the friend request' });
    }
  }

  async getFriends(req, res) {
    try {
      // Logic to get friends list
      const userId=req.params.userId;
      const friends=await friendRepository.getFriends(userId);
      res.status(200).send({ message: 'Friends list retrieved successfully',friends });
    } catch (error) {
      res.status(500).send({ error: 'An error occurred while retrieving the friends list' });
    }
  }

  async getPendingRequests(req, res) {
    try {
      // Logic to get pending friend request
      // const userId=req.userId;
      const penReq=await friendRepository.getPendingReq();
      res.status(200).send({ message: 'Pending requests retrieved successfully',penReq });
    } catch (error) {
      res.status(500).send({ error: 'An error occurred while retrieving pending requests' });
    }
  }

  async responseToFriendRequest(req, res) {
    try {
      // Logic to respond to a friend request
       const friendId=req.params.friendId;
      const userId=req.userId;
      const {response}=req.body;
       const result=await friendRepository.responseToReq(userId,friendId,response);
      res.status(200).send({ message: 'Response to friend request sent successfully', result });
    } catch (error) {
      res.status(500).send({ error: 'An error occurred while responding to the friend request', error: error.message });
    }
  }
}