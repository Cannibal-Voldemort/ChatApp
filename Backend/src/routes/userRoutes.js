const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getUsers } = require("../controller/userController");

router.get("/", auth, getUsers);
module.exports = router;
