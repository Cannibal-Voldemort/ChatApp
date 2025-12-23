const { body } = require("express-validator");

exports.sendMessageValidation = [
  body("receiverId").notEmpty().withMessage("Receiver is required"),

  body("message").notEmpty().withMessage("Message cannot be empty"),
];
