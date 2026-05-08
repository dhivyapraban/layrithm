require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB();

// start server with Socket.IO
const http = require("http");
const server = http.createServer(app);

const { init } = require("./socket");

init(server);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});