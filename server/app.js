const express = require("express");

const cors = require("cors");

const session =
  require("express-session");

const passport =
  require("passport");

require("dotenv").config();

require("./config/passport");

const authRoutes =
  require("./routes/authRoutes");

const blockRoutes =
  require("./routes/blockRoutes");

const assignmentRoutes =
  require("./routes/assignmentRoutes");

const workflowRoutes =
  require("./routes/workflowRoutes");

const approvalRoutes =
  require("./routes/approvalRoutes");

const dashboardRoutes =
  require("./routes/dashboardRoutes");

const userRoutes =
  require("./routes/userRoutes");

const activityRoutes =
  require("./routes/activityRoutes");

const app = express();

// middleware

app.use(express.json());

app.use(
  cors({
    origin:
      "http://localhost:5173",

    credentials: true,
  })
);

// session middleware

const sessionMiddleware = session({
  secret:
    process.env
      .SESSION_SECRET,

  resave: false,

  saveUninitialized:
    false,
});

app.use(sessionMiddleware);

// passport

app.use(
  passport.initialize()
);

app.use(
  passport.session()
);

// routes

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/blocks",
  blockRoutes
);

app.use(
  "/api/assignments",
  assignmentRoutes
);

app.use(
  "/api/workflow",
  workflowRoutes
);

app.use(
  "/api/approvals",
  approvalRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/users",
  userRoutes
);

// ACTIVITY LOG ROUTES

app.use(
  "/api/activity",
  activityRoutes
);

// test route

app.get("/", (req, res) => {
  res.send(
    "API running..."
  );
});

module.exports = { app, sessionMiddleware };