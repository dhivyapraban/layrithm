const express = require("express");

const {
  createBlock,
  getBlocks,
} = require("../controllers/blockController");

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// manager creates block
router.post(
  "/",
  protect,
  authorizeRoles("manager"),
  createBlock
);

// all authenticated users can view
router.get("/", protect, getBlocks);

module.exports = router;