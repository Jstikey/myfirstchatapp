const { Router } = require("express");
const router = Router();
const {
  registerController,
  loginController,
  logoutController,
} = require("../controllers/authController");

router.post("/register", registerController);

router.post("/login", loginController);

router.post("/logout", logoutController);

module.exports = router;
