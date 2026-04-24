const Block = require("../models/Block");
const Approval = require("../models/Approval");

// MANAGER DASHBOARD
exports.getManagerDashboard = async (
  req,
  res
) => {
  try {
    const totalBlocks = await Block.countDocuments();

    const blocks = await Block.find();

    // status counts
    const statusCounts = {};

    blocks.forEach((block) => {
      statusCounts[block.status] =
        (statusCounts[block.status] || 0) + 1;
    });

    // total effort
    const totalEstimatedHours = blocks.reduce(
      (sum, block) =>
        sum + block.estimatedEffort,
      0
    );

    const totalActualHours = blocks.reduce(
      (sum, block) => sum + block.actualHours,
      0
    );

    // pending approvals
    const pendingApprovals =
      await Approval.countDocuments({
        status: "pending",
      });

    // unassigned blocks
    const unassignedBlocks =
      await Block.countDocuments({
        assignedEngineer: null,
      });

    res.status(200).json({
      totalBlocks,

      statusCounts,

      totalEstimatedHours,

      totalActualHours,

      pendingApprovals,

      unassignedBlocks,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ENGINEER DASHBOARD
exports.getEngineerDashboard = async (
  req,
  res
) => {
  try {
    const engineerId = req.user._id;

    const assignedBlocks = await Block.find({
      assignedEngineer: engineerId,
    });

    const totalAssigned =
      assignedBlocks.length;

    const completedBlocks =
      assignedBlocks.filter(
        (b) => b.status === "Completed"
      ).length;

    const inProgressBlocks =
      assignedBlocks.filter(
        (b) => b.status !== "Completed"
      ).length;

    const rejectionFeedback =
      assignedBlocks
        .filter((b) => b.rejectionComment)
        .map((b) => ({
          blockName: b.name,
          comment: b.rejectionComment,
        }));

    res.status(200).json({
      totalAssigned,

      completedBlocks,

      inProgressBlocks,

      assignedBlocks,

      rejectionFeedback,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};