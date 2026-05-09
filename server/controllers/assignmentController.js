const Assignment = require("../models/Assignment");

const Block = require("../models/Block");

const User = require("../models/User");

const ActivityLog = require("../models/ActivityLog");
const UserHistory = require("../models/UserHistory");

const { getIo } = require("../socket");

// assign engineer

exports.assignEngineer =
  async (req, res) => {
    try {
      const {
        blockId,
        engineerId,
      } = req.body;

      const engineer =
        await User.findById(
          engineerId
        );

      if (!engineer) {
        return res
          .status(404)
          .json({
            message:
              "Engineer not found",
          });
      }

      // fetch block BEFORE capacity check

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

      // capacity check

      if (
        engineer.currentLoad +
          block.estimatedEffort >
        engineer.maxCapacity
      ) {
        return res
          .status(400)
          .json({
            message:
              "Engineer at full capacity",
          });
      }

      // assign engineer

      block.assignedEngineer =
        engineerId;

      await block.save();

      // update engineer workload

      engineer.currentLoad +=
        block.estimatedEffort;

      await engineer.save();

      // create assignment record

      const assignment =
        await Assignment.create(
          {
            block:
              blockId,

            engineer:
              engineerId,

            assignedBy:
              req.user._id,
          }
        );

      // ACTIVITY LOG

      const activity =
        await ActivityLog.create(
        {
          action:
            "ASSIGN_ENGINEER",

          block:
            block._id,

          user:
            req.user._id,

          details: `${req.user.name} assigned ${block.name} to ${engineer.name}`,
        }
      );

      // USER HISTORY LOG - Manager
      try {
        await UserHistory.create({
          user: req.user._id,
          action: "BLOCK_ASSIGNED",
          block: block._id,
          blockName: block.name,
          description: `Assigned ${block.name} to ${engineer.name}`,
          details: {
            engineerId: engineer._id,
            engineerName: engineer.name,
            blockId: block._id,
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
        
        // emit workload update for this engineer
        try {
          io.emit("workloadUpdated", {
            engineer: {
              _id: engineer._id,
              name: engineer.name,
              currentLoad: engineer.currentLoad,
              maxCapacity: engineer.maxCapacity,
              availableCapacity:
                engineer.maxCapacity - engineer.currentLoad,
            },
          });
        } catch (err2) {
          console.warn("Socket emit failed:", err2.message);
        }
      } catch (err) {
        console.warn("Socket emit failed:", err.message);
      }

      res.status(200).json({
        message:
          "Engineer assigned",

        assignment,
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };