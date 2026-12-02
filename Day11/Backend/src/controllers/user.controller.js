const followModel = require("../models/follow.model");

const followUserController = async (req, res) => {
  const followerId = req.user.id;
  const followeeId = req.params.userId;
  console.log(req.user.username);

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
