// --REQUIREMENTS--
const express = require("express");
const userRouter = express.Router();
const userController = require("../controllers/user.controller");
const identifyUserMiddleware = require("../middleware/auth.middleware");

userRouter.post(
  "/follow/:userId",
  identifyUserMiddleware,
  userController.followUserController,
);

userRouter.post(
  "/unfollow/:userId",
  identifyUserMiddleware,
  userController.unfollowUserController,
);

module.exports = userRouter;
