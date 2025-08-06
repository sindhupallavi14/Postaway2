import FriendModel from "./frnd.Schema.js";

export class FriendRequestRepository {
  async toggleFriendRequest(userId, friendId) {
    try {
      const existingReq = await FriendModel.findOne({
        $or: [
          { userId, friendId },
          { userId: friendId, friendId: userId },
        ],
      });

      if (!existingReq) {
        await FriendModel.create({ userId, friendId, status: "pending" });
        return { message: "Friend request sent" };
      }

      if (existingReq.status == "pending") {
        await existingReq.deleteOne();
        return { message: "freind req cancelled" };
      }

      if (existingReq.status == "accepted") {
        await existingReq.deleteOne();
        return { message: "Unfreind succesfully" };
      }

      return { message: "Already responded" };
    } catch (error) {
      throw new Error("error in toggling frnd req");
    }
  }

  async getFriends(userId) {
    try {
      return FriendModel.find({
        $or: [
          { userId, status: "accepted" },
          { friendId: userId, status: "accepted" },
        ],
      })
        .populate("userId", "_id name email")
        .populate("friendId", "_id name email");
    } catch (error) {
      throw new Error("error in getting user frnds");
    }
  }

  async getPendingReq() {
    try {
      return FriendModel.find({
        $or: [{status: "pending" }],
      }).populate("userId", "_id name email");
    } catch (error) {
      throw new Error("error in getting pending req");
    }
  }

  async responseToReq(userId, friendId, response) {
    try {
      console.log(userId, friendId, response);
      const request = await FriendModel.findOne({
        userId: friendId,
        friendId: userId,
        status: "pending",
      });
      console.log(request);

      if(!request)
      {
         throw new Error("Friend request not found");
      }
      if(["accepted","declined"].includes(response))
      {
        request.status=response;
        await request.save();
        return {message:`friend req is ${response}`}
      }
     return {message:"Invalid response"}
    } catch (error) {
        throw new Error(error);
    }
  }
}
