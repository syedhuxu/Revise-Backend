const followModel = require("../models/follow.model");

const followUserController = async (req, res) => {
  const followerId = req.user.id;
  const followeeId = req.params.userId;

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
      .json({ message: "You are already following this user." });
  }
  const followRecord = await followModel.create({
    follower: followerId,
    followee: followeeId,
  });

  res.status(201).json({
    message: `You are now following: ${req.user.username}`,
    follow: followRecord,
  });
};

module.exports = { followUserController };
