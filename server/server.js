require("dotenv").config();
const { app, sessionMiddleware } = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB();

// start server with Socket.IO
const http = require("http");
const server = http.createServer(app);

const { init } = require("./socket");

init(server, sessionMiddleware);

// start monthly capacity reset scheduler
try {
  const { scheduleMonthlyReset } = require("./services/capacityService");
  scheduleMonthlyReset();
} catch (err) {
  console.warn("Capacity service failed to start:", err.message);
}

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});