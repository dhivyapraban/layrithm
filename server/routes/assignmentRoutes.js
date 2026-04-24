const express = require("express");

const {
  assignEngineer,
} = require("../controllers/assignmentController");

const protect = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  authorizeRoles("manager"),
  assignEngineer
);

module.exports = router;