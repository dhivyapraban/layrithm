const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    googleId: {
      type: String,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    role: {
      type: String,
      enum: ["manager", "engineer"],
      default: "engineer",
    },

    currentLoad: {
      type: Number,
      default: 0,
    },

    maxCapacity: {
      type: Number,
      default: 40,
    },

    /* NEW: workload visualization helpers */

    workloadStatus: {
      type: String,
      enum: [
        "Balanced",
        "Near Capacity",
        "Overloaded",
      ],
      default: "Balanced",
    },
  },
  {
    timestamps: true,
  }
);

/* AUTO CALCULATE WORKLOAD STATUS */

userSchema.pre(
  "save",
  function (next) {
    const usagePercent =
      (this.currentLoad /
        this.maxCapacity) *
      100;

    if (
      usagePercent >= 100
    ) {
      this.workloadStatus =
        "Overloaded";
    } else if (
      usagePercent >= 75
    ) {
      this.workloadStatus =
        "Near Capacity";
    } else {
      this.workloadStatus =
        "Balanced";
    }

    next();
  }
);

module.exports = mongoose.model(
  "User",
  userSchema
);