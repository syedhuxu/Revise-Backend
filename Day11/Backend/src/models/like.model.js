const mongoose = requrie("mongoose");

const likeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "UserId is required for liking a post"],
    },

    post: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "posts",
      required: [true, "PostId is required for liking a post"],
    },
  },
  {
    timestamps: true,
  },
);

likeSchema.index({ user: 1, post: 1 }, { unique: true });

const likeModel = mongoose.model("likes", likeSchema);

module.exports = likeModel;
