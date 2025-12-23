const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { sendMessage, getMessages } = require("../controller/messageController");
const { sendMessageValidation } = require("../validations/messageValidation");
const validate = require("../middleware/validationMiddleware");

router.post("/", auth, sendMessageValidation, validate, sendMessage);
router.get("/:id", auth, getMessages);

module.exports = router;
