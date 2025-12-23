const Message = require("../schema/messageSchema");

exports.sendMessage = async (req, res) => {
  const msg = await Message.create({
    sender: req.user.id,
    receiver: req.body.receiverId,
    message: req.body.message,
  });
  res.json(msg);
};

exports.getMessages = async (req, res) => {
  const msgs = await Message.find({
    $or: [
      { sender: req.user.id, receiver: req.params.id },
      { sender: req.params.id, receiver: req.user.id },
    ],
  }).sort({ createdAt: 1 });

  res.json(msgs);
};

