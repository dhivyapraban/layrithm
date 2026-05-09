const User = require("../models/User");
const UserHistory = require("../models/UserHistory");
const Block = require("../models/Block");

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

    const assignedBlocks = await Block.find({
      assignedEngineer: userId,
    })
      .populate("createdBy", "name email")
      .sort({ updatedAt: -1 });

    const history = await UserHistory.find({ user: userId })
      .populate("block", "name status complexity")
      .sort({ createdAt: -1 });

    res.status(200).json({
      user,
      assignedBlocks,
      history,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};