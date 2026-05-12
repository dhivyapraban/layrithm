const User = require("../models/User");
const UserHistory = require("../models/UserHistory");
const Block = require("../models/Block");
const Assignment = require("../models/Assignment");

exports.getEngineers =
  async (req, res) => {
    try {
      const engineers =
        await User.find({
          role: "engineer",
        });

      res.status(200).json(
        engineers
      );
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

// get user history with access control
exports.getUserHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    // Access control: manager can view any user, engineer can view only themselves
    if (
      req.user.role === "engineer" &&
      req.user._id.toString() !== userId
    ) {
      return res.status(403).json({
        message: "You can only view your own history",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    let assignedBlocks = await Block.find({
      assignedEngineer: userId,
    })
      .populate("createdBy", "name email")
      .sort({ updatedAt: -1 });

    // Attach assignedBy info from Assignment records when available
    try {
      const assignments = await Assignment.find({
        engineer: userId,
        block: { $in: assignedBlocks.map((b) => b._id) },
      }).populate("assignedBy", "name email");

      const assignedByMap = {};
      assignments.forEach((a) => {
        if (a.block) assignedByMap[a.block.toString()] = a.assignedBy || null;
      });

      assignedBlocks = assignedBlocks.map((b) => {
        const obj = b.toObject ? b.toObject() : b;
        obj.assignedBy = assignedByMap[b._id.toString()] || null;
        return obj;
      });
    } catch (err) {
      // continue without assignedBy if lookup fails
    }

    // Also include blocks created by this user (useful for manager view)
    const createdBlocks = await Block.find({
      createdBy: userId,
    })
      .populate("createdBy", "name email")
      .sort({ updatedAt: -1 });

    const history = await UserHistory.find({ user: userId })
      .populate("block", "name status complexity")
      .sort({ createdAt: -1 });

    res.status(200).json({
      user,
      assignedBlocks,
      createdBlocks,
      history,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};