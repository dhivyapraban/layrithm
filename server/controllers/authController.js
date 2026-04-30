exports.getCurrentUser = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "Not authenticated",
      });
    }

    res.status(200).json(req.user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.logoutUser = (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {

      res.clearCookie("connect.sid");

      res.redirect(
        "http://localhost:5173"
      );
    });
  });
};