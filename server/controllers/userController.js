const User = require("../models/User");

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