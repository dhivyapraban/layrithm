const Approval = require("../models/Approval");

const Block = require("../models/Block");

const ActivityLog = require("../models/ActivityLog");
const UserHistory = require("../models/UserHistory");

const { getIo } = require("../socket");

exports.reviewBlock =
  async (req, res) => {
    try {
      const { blockId } =
        req.params;

      const {
        action,
        comment,
      } = req.body;

      const block =
        await Block.findById(
          blockId
        );

      if (!block) {
        return res
          .status(404)
          .json({
            message:
              "Block not found",
          });
      }

      let approvalStatus =
        action ===
        "approve"
          ? "approved"
          : "rejected";

      if (
        action ===
        "approve"
      ) {
        block.status =
          "Completed";

        block.rejectionComment =
          "";
      } else {
        block.status =
          "In Progress";

        block.rejectionComment =
          comment;
      }

      await block.save();

      const approval =
        await Approval.create(
          {
            block:
              blockId,

            status:
              approvalStatus,

            comment,

            reviewedBy:
              req.user._id,
          }
        );

      // ACTIVITY LOG - APPROVED

      if (
        action ===
        "approve"
      ) {
        const activity =
          await ActivityLog.create(
          {
            action:
              "BLOCK_APPROVED",

            block:
              block._id,

            user:
              req.user._id,

            details: `${req.user.name} approved ${block.name}`,
          }
        );

        // USER HISTORY LOG
        try {
          await UserHistory.create({
            user: req.user._id,
            action: "BLOCK_APPROVED",
            block: block._id,
            blockName: block.name,
            description: `Approved ${block.name}`,
            details: { blockId: block._id },
          });
        } catch (err) {
          console.warn("UserHistory creation failed:", err.message);
        }

        try {
          const io = getIo();
          io.emit("activityUpdated", activity);
        } catch (err) {
          console.warn("Socket emit failed:", err.message);
        }
      }

      // ACTIVITY LOG - REJECTED

      if (
        action ===
        "reject"
      ) {
        const activity =
          await ActivityLog.create(
          {
            action:
              "BLOCK_REJECTED",

            block:
              block._id,

            user:
              req.user._id,

            details: `${req.user.name} rejected ${block.name}. Comment: ${comment}`,
          }
        );

        // USER HISTORY LOG
        try {
          await UserHistory.create({
            user: req.user._id,
            action: "BLOCK_REJECTED",
            block: block._id,
            blockName: block.name,
            description: `Rejected ${block.name}. Reason: ${comment}`,
            details: { blockId: block._id, reason: comment },
          });
        } catch (err) {
          console.warn("UserHistory creation failed:", err.message);
        }

        try {
          const io = getIo();
          io.emit("activityUpdated", activity);
        } catch (err) {
          console.warn("Socket emit failed:", err.message);
        }
      }

      // emit realtime update for block state
      try {
        const io = getIo();
        io.emit("blocksUpdated", block);
      } catch (err) {
        console.warn("Socket emit failed:", err.message);
      }

      res.status(200).json({
        message: `Block ${approvalStatus}`,

        approval,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };