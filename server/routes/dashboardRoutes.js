const express = require("express");

const {
  getManagerDashboard,
  getEngineerDashboard,
} = require("../controllers/dashboardController");

const protect = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// manager dashboard
router.get(
  "/manager",
  protect,
  authorizeRoles("manager"),
  getManagerDashboard
);

// engineer dashboard
router.get(
  "/engineer",
  protect,
  authorizeRoles(
    "engineer",
    "manager"
  ),
  getEngineerDashboard
);

module.exports = router;