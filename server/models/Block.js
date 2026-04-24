const mongoose = require("mongoose");

const blockSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    estimatedArea: {
      type: Number,
    },

    techNode: {
      type: String,
    },

    complexity: {
      type: String,
      enum: ["Simple", "Medium", "Complex", "Critical"],
      required: true,
    },

    baseHours: {
      type: Number,
      required: true,
    },

    estimatedEffort: {
      type: Number,
    },

    actualHours: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      default: "Not Started",
    },

    assignedEngineer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    rejectionComment: {
      type: String,
      default: "",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Block", blockSchema);