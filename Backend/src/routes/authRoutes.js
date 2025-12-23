const router = require("express").Router();
const { register, login } = require("../controller/authController");
const {
  registerValidation,
  loginValidation,
} = require("../validations/authValidation");
const validate = require("../middleware/validationMiddleware");

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

module.exports = router;
