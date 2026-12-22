import express from "express";

import {
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/authController.js";

const router = express.Router();

// Register API

router.post("/register", registerUser);

// Login API

router.post("/login", loginUser);

router.post("/logout", logoutUser);

export default router;
