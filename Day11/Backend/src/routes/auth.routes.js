// --REQUIREMENTS--
const express = require("express");
const identifyUser = require("../middleware/auth.middleware");
const authController = require("../controllers/auth.controller");

const authRouter = express.Router();

// --REGISTER API--
authRouter.post("/register", authController.registerController);

// --LOGIN API--
authRouter.post("/login", authController.loginController);

// --GETME API--
authRouter.get("/me", identifyUser, authController.getMeController);

module.exports = authRouter;
