const express = require("express");

const {
  getEngineers,
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

const router =
  express.Router();

router.get(
  "/engineers",
  protect,
  getEngineers
);

module.exports =
  router;