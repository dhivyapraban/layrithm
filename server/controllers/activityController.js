const ActivityLog =
  require("../models/ActivityLog");

exports.getActivities =
  async (req, res) => {
    try {
      const activities =
        await ActivityLog.find()
          .sort({
            createdAt: -1,
          })
          .limit(15);

      res.status(200).json(
        activities
      );
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };