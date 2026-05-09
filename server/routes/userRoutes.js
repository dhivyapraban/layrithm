const express = require("express");

const {
  getEngineers,
  getUserHistory,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const router =
  express.Router();

router.get(
  "/engineers",
  protect,
  getEngineers
);

router.get(
  "/:userId/history",
  protect,
  getUserHistory
);

module.exports =
  router;