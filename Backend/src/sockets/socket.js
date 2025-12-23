const User = require("../schema/userSchema");
const Message = require("../schema/messageSchema");

module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    socket.on("join", async (userId) => {
      socket.userId = userId;
      socket.join(userId);
      await User.findByIdAndUpdate(userId, { isOnline: true });
      io.emit("user-status", {
        userId,
        isOnline: true,
      });
    });

    socket.on("join-room", ({ senderId, receiverId }) => {
      const roomId = [senderId, receiverId].sort().join("-");
      socket.join(roomId);
    });

    socket.on("send-message", async ({ senderId, receiverId, message }) => {
      const msg = await Message.create({
        sender: senderId,
        receiver: receiverId,
        message,
      });
      const roomId = [senderId, receiverId].sort().join("-");
      io.to(roomId).emit("receive-message", msg);
    });

    socket.on("typing", ({ to, from }) => {
      socket.to(to).emit("typing", from);
    });

    socket.on("stop-typing", ({ to }) => {
      socket.to(to).emit("stop-typing");
    });

    socket.on("disconnect", async () => {
      if (!socket.userId) return;
      await User.findByIdAndUpdate(socket.userId, { isOnline: false });
      io.emit("user-status", {
        userId: socket.userId,
        isOnline: false,
      });

      console.log("Socket disconnected:", socket.id);
    });
  });
};
