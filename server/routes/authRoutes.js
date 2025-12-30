import express from "express";
import {
  registerUser,
  loginUser,
  logout,
  getMe
} from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/me", authMiddleware, getMe);

export default router;
