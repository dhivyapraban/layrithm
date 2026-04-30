const mongoose = require("mongoose");

const activityLogSchema =
  new mongoose.Schema(
    {
      action: {
        type: String,
        required: true,
      },

      block: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "Block",
      },

      user: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },

      details: {
        type: String,
        required: true,
      },
    },

    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "ActivityLog",
    activityLogSchema
  );