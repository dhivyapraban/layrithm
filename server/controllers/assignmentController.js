const Assignment = require("../models/Assignment");
const Block = require("../models/Block");
const User = require("../models/User");

// assign engineer
exports.assignEngineer = async (req, res) => {
  try {
    const { blockId, engineerId } = req.body;

    const engineer = await User.findById(engineerId);

    if (!engineer) {
      return res.status(404).json({
        message: "Engineer not found",
      });
    }

    // capacity check
    if (
      engineer.currentLoad >= engineer.maxCapacity
    ) {
      return res.status(400).json({
        message: "Engineer at full capacity",
      });
    }

    const block = await Block.findById(blockId);

    if (!block) {
      return res.status(404).json({
        message: "Block not found",
      });
    }

    block.assignedEngineer = engineerId;

    await block.save();

    engineer.currentLoad += block.estimatedEffort;

    await engineer.save();

    const assignment = await Assignment.create({
      block: blockId,
      engineer: engineerId,
      assignedBy: req.user._id,
    });

    res.status(200).json({
      message: "Engineer assigned",
      assignment,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};