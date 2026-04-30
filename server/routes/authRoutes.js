const express = require("express");
const passport = require("passport");

const {
  getCurrentUser,
  logoutUser,
} = require("../controllers/authController");

const router = express.Router();

// google login
router.get(
  "/google",
  passport.authenticate(
    "google",
    {
      scope: [
        "profile",
        "email",
      ],

      prompt: "select_account",
    }
  )
);

// callback
router.get(
  "/callback",

  passport.authenticate("google", {
    failureRedirect: "/login",
  }),

  (req, res) => {
    res.redirect("http://localhost:5173/dashboard");
  }
);

// current user
router.get("/me", getCurrentUser);

// logout
router.get("/logout", logoutUser);

module.exports = router;