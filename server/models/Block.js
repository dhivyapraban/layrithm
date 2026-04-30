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

    /* NEW DEADLINE FIELD */

    deadline: {
      type: Date,

      default: function () {
        const created =
          new Date();

        const estimatedDays =
          Math.ceil(
            (this.baseHours ||
              24) / 8
          );

        created.setDate(
          created.getDate() +
            estimatedDays
        );

        return created;
      },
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

/* VIRTUAL OVERDUE STATUS */

blockSchema.virtual(
  "isOverdue"
).get(function () {
  return (
    this.deadline &&
    new Date() >
      this.deadline &&
    this.status !==
      "Completed"
  );
});

/* INCLUDE VIRTUALS */

blockSchema.set(
  "toJSON",
  {
    virtuals: true,
  }
);

blockSchema.set(
  "toObject",
  {
    virtuals: true,
  }
);

module.exports =
  mongoose.model(
    "Block",
    blockSchema
  );