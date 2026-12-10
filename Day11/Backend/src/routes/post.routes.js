// --REQUIREMENTS--
const express = require("express");
const postController = require("../controllers/post.controller");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const authMiddleware = require("../middleware/auth.middleware");

const postRouter = express.Router();

// --CREATE-POST API--
postRouter.post(
  "/",
  upload.single("image"),
  authMiddleware,
  postController.createPostController,
);

// --GET-POST API--
postRouter.get("/", authMiddleware, postController.getPostController);

// --POST-DETAILS API--
postRouter.get(
  "/details/:postId",
  authMiddleware,
  postController.getPostDetailsController,
);

// --LIKE-POST API--
postRouter.post(
  "/like/:postId",
  authMiddleware,
  postController.likePostController,
);

// --UNLIKE-POST API--
postRouter.post(
  "/unlike/:postId",
  authMiddleware,
  postController.unLikePostController,
);

// --FEED-API--
postRouter.get("/feed", authMiddleware, postController.getFeedController);
module.exports = postRouter;
