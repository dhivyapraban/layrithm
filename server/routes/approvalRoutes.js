const express = require("express");

const {
  reviewBlock,
} = require("../controllers/approvalController");

const protect = require("../middleware/authMiddleware");

const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

router.post(
  "/:blockId",
  protect,
  authorizeRoles("manager"),
  reviewBlock
);

module.exports = router;