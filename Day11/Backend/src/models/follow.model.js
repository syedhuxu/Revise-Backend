const mongoose = require("mongoose");

const followSchema = new mongoose.Schema(
  {
    follower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "follower is required"],
    },
    followee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: [true, "followee is required"],
    },
    status: {
      type: String,
      default: "pending",
      enum: {
        values: ["pending", "accepted", "rejected"],
        message: "Status must be either pending, accepted or rejected",
      },
    },
  },
  {
    timestamps: true,
  },
);
//--Prevents Duplicate followers and followings
followSchema.index({ follower: 1, followee: 1 }, { unique: true });

const followModel = mongoose.model("Follow", followSchema);

module.exports = followModel;
