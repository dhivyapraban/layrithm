const Block = require("../models/Block");
const Approval = require("../models/Approval");
const User = require("../models/User");

// MANAGER DASHBOARD
exports.getManagerDashboard = async (
  req,
  res
) => {
  try {
    const totalBlocks =
      await Block.countDocuments();

    const blocks =
      await Block.find();

    // status counts
    const statusCounts = {};

    blocks.forEach((block) => {
      statusCounts[
        block.status
      ] =
        (statusCounts[
          block.status
        ] || 0) + 1;
    });

    // total effort
    const totalEstimatedHours =
      blocks.reduce(
        (sum, block) =>
          sum +
          block.estimatedEffort,
        0
      );

    const totalActualHours =
      blocks.reduce(
        (sum, block) =>
          sum +
          block.actualHours,
        0
      );

    // pending approvals (blocks in Review stage)
    const pendingApprovals =
      await Block.countDocuments(
        {
          status:
            "Review",
        }
      );

    // unassigned blocks
    const unassignedBlocks =
      await Block.countDocuments(
        {
          assignedEngineer:
            null,
        }
      );

    /* ENGINEER WORKLOAD DATA */

    const engineers =
      await User.find({
        role: "engineer",
      }).select(
        "name currentLoad maxCapacity"
      );

    const engineerWorkloads =
      engineers.map(
        (
          engineer
        ) => {
          const utilization =
            Math.min(
              Math.round(
                (engineer.currentLoad /
                  engineer.maxCapacity) *
                  100
              ),
              100
            );

          return {
            _id:
              engineer._id,

            name:
              engineer.name,

            currentLoad:
              engineer.currentLoad,

            maxCapacity:
              engineer.maxCapacity,

            availableCapacity:
              Math.max(
                engineer.maxCapacity -
                  engineer.currentLoad,
                0
              ),

            utilization,

            workloadStatus:
              utilization >= 90
                ? "Overloaded"
                : utilization >= 75
                ? "High Load"
                : "Healthy",
          };
        }
      );

    res.status(200).json({
      totalBlocks,

      statusCounts,

      totalEstimatedHours,

      totalActualHours,

      pendingApprovals,

      unassignedBlocks,

      engineerWorkloads,
    });
  } catch (error) {
    res.status(500).json({
      message:
        error.message,
    });
  }
};

// ENGINEER DASHBOARD
exports.getEngineerDashboard =
  async (
    req,
    res
  ) => {
    try {
      const engineerId =
        req.user._id;

      const assignedBlocks =
        await Block.find({
          assignedEngineer:
            engineerId,
        });

      const totalAssigned =
        assignedBlocks.length;

      const completedBlocks =
        assignedBlocks.filter(
          (b) =>
            b.status ===
            "Completed"
        ).length;

      const inProgressBlocks =
        assignedBlocks.filter(
          (b) =>
            b.status !==
            "Completed"
        ).length;

      const rejectionFeedback =
        assignedBlocks
          .filter(
            (b) =>
              b.rejectionComment
          )
          .map((b) => ({
            blockName:
              b.name,

            comment:
              b.rejectionComment,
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
        message:
          error.message,
      });
    }
  };