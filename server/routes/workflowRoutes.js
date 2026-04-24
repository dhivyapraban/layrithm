const express = require("express");

const {
  updateWorkflowStatus,
} = require("../controllers/workflowController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.put(
  "/:blockId",
  protect,
  updateWorkflowStatus
);

module.exports = router;