const { Server } = require("socket.io");
const socketIoSession = require("express-socket.io-session");

let io;

function init(server, sessionMiddleware) {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  // attach session to socket
  io.use(socketIoSession(sessionMiddleware));

  io.on("connection", (socket) => {
    const user = socket.handshake.session.passport?.user;

    // disconnect if not authenticated
    if (!user) {
      socket.disconnect(true);
      return;
    }

    console.log("Socket connected - User:", user);

    socket.on("disconnect", () => {
      console.log("Socket disconnected - User:", user);
    });
  });
  
}
function getIo() {
  if (!io) {
    throw new Error("Socket.io not initialized");
  }

  return io;
}

module.exports = { init, getIo };
