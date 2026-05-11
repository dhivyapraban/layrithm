const Block = require("../models/Block");

const Workflow = require("../models/Workflow");

const ActivityLog = require("../models/ActivityLog");
const UserHistory = require("../models/UserHistory");
const { getIo } = require("../socket");

const allowedTransitions = {
  "Not Started":
    "In Progress",

  "In Progress":
    "DRC",

  DRC: "LVS",

  LVS: "Review",

  Review:
    "Completed",
};

exports.updateWorkflowStatus =
  async (req, res) => {
    try {
      const { blockId } =
        req.params;

      const { newStatus } =
        req.body;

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

      // only assigned engineer

      if (
        !block.assignedEngineer ||
        block.assignedEngineer.toString() !==
        req.user._id.toString()
      ) {
        return res
          .status(403)
          .json({
            message:
              "Only assigned engineer can update workflow",
          });
      }

      const validNextStatus =
        allowedTransitions[
          block.status
        ];

      if (
        validNextStatus !==
        newStatus
      ) {
        return res
          .status(400)
          .json({
            message: `Invalid transition from ${block.status} to ${newStatus}`,
          });
      }

      // store previous status

      const previousStatus =
        block.status;

      // update status

      block.status =
        newStatus;

      await block.save();
      

      // update workflow history

      const workflow =
        await Workflow.findOne(
          {
            blockId,
          }
        );

      workflow.history.push(
        {
          status:
            newStatus,

          updatedBy:
            req.user._id,
        }
      );

      await workflow.save();

      // ACTIVITY LOG

      const activity =
        await ActivityLog.create(
        {
          action:
            "WORKFLOW_UPDATED",

          block:
            block._id,

          user:
            req.user._id,

          details: `${req.user.name} moved ${block.name} from ${previousStatus} to ${newStatus}`,
        }
      );

      // USER HISTORY LOG - Engineer
      try {
        await UserHistory.create({
          user: req.user._id,
          action: "STAGE_UPDATED",
          block: block._id,
          blockName: block.name,
          description: `Updated ${block.name} from ${previousStatus} to ${newStatus}`,
          details: {
            blockId: block._id,
            previousStatus,
            newStatus,
          },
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

      // emit realtime update
      try {
        const io = getIo();
        io.emit("blocksUpdated", block);
      } catch (err) {
        console.warn("Socket emit failed:", err.message);
      }

      res.status(200).json({
        message:
          "Workflow updated",

        block,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };