// --REQUIREMENTS--
const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const likeModel = require("../models/like.model");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

const createPostController = async (req, res) => {
  const file = await imagekit.files.upload({
    file: await toFile(Buffer.from(req.file.buffer), "file"),
    fileName: "Test",
    folder: "Insta-Revised-2026",
  });

  const post = await postModel.create({
    caption: req.body.caption,
    imgUrl: file.url,
    user: req.user.id,
  });

  res.status(201).json({
    message: "Post Created...",
    post,
  });
};

const getPostController = async (req, res) => {
  const userId = req.user.id;

  const posts = await postModel.find({
    user: userId,
  });

  res.status(200).json({
    message: "Posts fetched Successfully",
    posts,
  });
};

const getPostDetailsController = async (req, res) => {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }

  const isValidUser = post.user.toString() === userId;

  if (!isValidUser) {
    return res.status(403).json({
      message: "Forbidden content",
    });
  }

  return res.status(200).json({
    message: "Post fetched successfully",
    post,
  });
};

const likePostController = async (req, res) => {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }

  const isAlreadyLiked = await likeModel.findOne({
    user: userId,
    post: postId,
  });

  if (isAlreadyLiked) {
    return res.status(400).json({
      message: "Post Already Liked",
    });
  }

  const like = await likeModel.create({
    user: userId,
    post: postId,
  });

  res.status(200).json({
    message: "Post Liked Successfully",
    like,
  });
};

const unLikePostController = async (req, res) => {
  const userId = req.user.id;
  const postId = req.params.postId;

  const post = await postModel.findById(postId);

  if (!post) {
    return res.status(404).json({
      message: "Post Not Found",
    });
  }

  const isLiked = await likeModel.findOne({
    user: userId,
    post: postId,
  });

  if (!isLiked) {
    return res.status(400).json({
      message: "You have not liked this post",
    });
  }

  const like = await likeModel.findByIdAndDelete({
    user: userId,
    post: postId,
  });

  res.status(200).json({
    message: "Post UnLiked Successfully",
    like,
  });
};

const getFeedController = async (req, res) => {
  const user = req.user;
  const posts = await Promise.all(
    (await postModel.find().sort({ _id: -1 }).populate("user").lean()).map(
      async (post) => {
        const isLiked = await likeModel.findOne({
          user: user.id,
          post: post._id,
        });
        post.isLiked = !!isLiked;

        return post;
      },
    ),
  );

  res.status(200).json({
    message: "Posts Fetched Successfully",
    posts,
  });
};

module.exports = {
  createPostController,
  getPostController,
  getPostDetailsController,
  likePostController,
  unLikePostController,
  getFeedController,
};
