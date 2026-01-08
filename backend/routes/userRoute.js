// backend/routes/userRoute.js
import express from "express";
import {
  loginUser,
  registerUser,
  getUserProfile,
  updateUserProfile,
} from "../controllers/userController.js";
import authPatient from "../middlewares/authPatient.js";
import upload from "../middlewares/multer.js"; // <-- FIX: Import multer

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

// Protected routes (a patient must be logged in)
userRouter.get("/profile", authPatient, getUserProfile);

// --- FIX: Add upload.single('image') to handle the file upload ---
userRouter.put("/profile", authPatient, upload.single("image"), updateUserProfile);

export default userRouter;