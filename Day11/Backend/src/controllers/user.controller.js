// --REQUIREMENTS--
const followModel = require("../models/follow.model");
const userModel = require("../models/user.model");

const followUserController = async (req, res) => {
  const followerId = req.user.id;
  const followeeId = req.params.userId;

  const followee = await userModel.findById(followeeId);

  if (!followee) {
    return res.status(404).json({ message: "User not found." });
  }

  if (followeeId === followerId) {
    return res.status(400).json({ message: "You cannot follow yourself." });
  }

  const isAlreadyFollowing = await followModel.findOne({
    follower: followerId,
    followee: followeeId,
  });

  if (isAlreadyFollowing) {
    return res
      .status(400)
      .json({ message: `You are already following ${followee.username}.` });
  }
  const followRecord = await followModel.create({
    follower: followerId,
    followee: followeeId,
  });

  res.status(201).json({
    message: `You are now following: ${followee.username}`,
    follow: followRecord,
  });
};

const unfollowUserController = async (req, res) => {
  const followerId = req.user.id;
  const followeeId = req.params.userId;
  const followee = await userModel.findById(followeeId);

  const isUserFollowing = await followModel.findOne({
    follower: followerId,
    followee: followeeId,
  });

  if (!isUserFollowing) {
    return res.status(200).json({
      message: `You are not following ${followee.username}.`,
    });
  }
  await followModel.findByIdAndDelete(isUserFollowing._id);
  res.status(200).json({
    message: `You have unfollowed ${followee.username}.`,
  });
};

module.exports = { followUserController, unfollowUserController };
