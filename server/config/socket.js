const socketIO = require("socket.io");

function initSocket(server) {
  const io = socketIO(server, {
    cors: {
      origin: "*", // In production, replace with your frontend URL
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("joinChannel", (channelId) => {
      socket.join(`channel_${channelId}`);
      console.log(`User ${socket.id} joined channel: ${channelId}`);
    });

    socket.on("sendMessage", (data) => {
      // Broadcast to everyone in the channel (including sender if needed, or use to().emit())
      io.to(`channel_${data.channelId}`).emit("receiveMessage", data);
    });

    socket.on("typing", (data) => {
      socket.to(`channel_${data.channelId}`).emit("userTyping", {
        userId: data.userId,
        userName: data.userName
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });

  return io;
}

module.exports = initSocket;
