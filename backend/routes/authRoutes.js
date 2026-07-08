const express = require("express");
const router = express.Router();
const authController = require("../controller/authController");

router.post("/register", authController.register);

router.post("/login", authController.login);
router.get("/users", authController.getUsers);
router.get("/profile/:id", authController.getProfile);
router.put("/profile/:id", authController.updateProfile);
module.exports = router;