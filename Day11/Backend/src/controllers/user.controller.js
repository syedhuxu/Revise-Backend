const followModel = require("../models/follow.model");

const followUserController = async (req, res) => {
  const id = req.user.id;
  const { userId } = req.params;
};

module.exports = { followUserController };
