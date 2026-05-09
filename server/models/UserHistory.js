const mongoose = require("mongoose");

const userHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    action: {
      type: String,
      required: true,
      enum: [
        "BLOCK_ASSIGNED",
        "BLOCK_REJECTED",
        "BLOCK_APPROVED",
        "STAGE_UPDATED",
        "BLOCK_CREATED",
        "PROGRESS_UPDATED",
        "COMMENT_ADDED",
      ],
    },

    block: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Block",
    },

    blockName: {
      type: String,
    },

    description: {
      type: String,
      required: true,
    },

    details: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
);

userHistorySchema.index({ user: 1, createdAt: -1 });
userHistorySchema.index({ action: 1 });

module.exports = mongoose.model(
  "UserHistory",
  userHistorySchema
);
