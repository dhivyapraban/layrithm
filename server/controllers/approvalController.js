const Approval = require("../models/Approval");
const Block = require("../models/Block");

exports.reviewBlock = async (req, res) => {
  try {
    const { blockId } = req.params;

    const { action, comment } = req.body;

    const block = await Block.findById(blockId);

    if (!block) {
      return res.status(404).json({
        message: "Block not found",
      });
    }

    let approvalStatus =
      action === "approve"
        ? "approved"
        : "rejected";

    if (action === "approve") {
      block.status = "Completed";
    } else {
      block.status = "In Progress";
      block.rejectionComment = comment;
    }

    await block.save();

    const approval = await Approval.create({
      block: blockId,
      status: approvalStatus,
      comment,
      reviewedBy: req.user._id,
    });

    res.status(200).json({
      message: `Block ${approvalStatus}`,
      approval,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};