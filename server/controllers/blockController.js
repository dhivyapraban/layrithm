const Block = require("../models/Block");
const Workflow = require("../models/Workflow");
const ActivityLog = require("../models/ActivityLog");
const UserHistory = require("../models/UserHistory");
const { getIo } = require("../socket");

const calculateEffort = require("../services/effortService");

// create block
exports.createBlock = async (req, res) => {
  try {
    const {
      name,
      type,
      description,
      estimatedArea,
      techNode,
      complexity,
      baseHours,
    } = req.body;

    const estimatedEffort = calculateEffort(
      baseHours,
      complexity
    );

    const block = await Block.create({
      name,
      type,
      description,
      estimatedArea,
      techNode,
      complexity,
      baseHours,
      estimatedEffort,
      createdBy: req.user._id,
    });

    // create workflow entry
    await Workflow.create({
      blockId: block._id,

      history: [
        {
          status: "Not Started",
          updatedBy: req.user._id,
        },
      ],
    });

    // track creation in activity history
    const activity = await ActivityLog.create({
      action: "BLOCK_CREATED",
      block: block._id,
      user: req.user._id,
      details: `${req.user.name} created ${block.name}`,
    });

    // USER HISTORY LOG - Manager
    try {
      await UserHistory.create({
        user: req.user._id,
        action: "BLOCK_CREATED",
        block: block._id,
        blockName: block.name,
        description: `Created new block: ${block.name}`,
        details: {
          blockId: block._id,
          complexity: block.complexity,
          estimatedEffort: block.estimatedEffort,
        },
      });
    } catch (err) {
      console.warn("UserHistory creation failed:", err.message);
    }

    // emit realtime update
    try {
      const io = getIo();
      io.emit("blocksUpdated", block);
      io.emit("activityUpdated", activity);
    } catch (err) {
      // socket may not be initialized in some environments
      console.warn("Socket emit failed:", err.message);
    }

    res.status(201).json(block);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get all blocks
exports.getBlocks = async (req, res) => {
  try {
    const blocks = await Block.find()
      .populate("assignedEngineer", "name email")
      .populate("createdBy", "name");

    res.status(200).json(blocks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get a single block with timeline history
exports.getBlockDetails = async (req, res) => {
  try {
    const { blockId } = req.params;

    const block = await Block.findById(blockId)
      .populate("assignedEngineer", "name email")
      .populate("createdBy", "name email");

    if (!block) {
      return res.status(404).json({
        message: "Block not found",
      });
    }

    const isManager = req.user.role === "manager";
    const isAssignedEngineer =
      block.assignedEngineer &&
      block.assignedEngineer._id.toString() === req.user._id.toString();

    if (!isManager && !isAssignedEngineer) {
      return res.status(403).json({
        message: "Access denied to this block",
      });
    }

    const history = await ActivityLog.find({
      block: block._id,
    })
      .populate("user", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      block,
      history,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};