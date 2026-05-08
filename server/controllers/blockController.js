const Block = require("../models/Block");
const Workflow = require("../models/Workflow");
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

    // emit realtime update
    try {
      const io = getIo();
      io.emit("blocksUpdated", block);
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