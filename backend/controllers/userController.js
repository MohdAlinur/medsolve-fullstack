// backend/controllers/userController.js
import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary"; // <-- FIX: Import cloudinary
import fs from "fs"; // <-- FIX: Import fs

// Helper to create a token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// 1. Login User (Patient)
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.json({ success: false, message: "Please enter all fields" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(user._id);
    // --- FIX: Send full user data on login, including image ---
    const userData = {
      name: user.name,
      email: user.email,
      image: user.image,
      phone: user.phone,
      address: user.address,
      gender: user.gender,
      dob: user.dob,
    };
    res.json({ success: true, token, user: userData });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Server error during login" });
  }
};

// 2. Register User (Patient)
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Check if user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "User with this email already exists" });
    }

    // Validate email
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: "Please enter a valid email" });
    }

    // Validate password
    if (!validator.isStrongPassword(password)) {
      return res.json({ success: false, message: "Password is not strong enough" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
    });

    const user = await newUser.save();
    const token = createToken(user._id);

    // --- FIX: Send full user data on register ---
    const userData = {
      name: user.name,
      email: user.email,
      image: user.image, // Will be the default image
    };
    res.json({ success: true, token, user: userData });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error registering user" });
  }
};

// 3. Get User (Patient) Profile
const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching profile" });
  }
};

// 4. Update User (Patient) Profile
const updateUserProfile = async (req, res) => {
  try {
    const { name, email, phone, gender, dob } = req.body;
    const user = await userModel.findById(req.userId);
    const imageFile = req.file; // <-- FIX: Get image file

    if (!user) {
      if (imageFile) fs.unlinkSync(imageFile.path); // Clean up file
      return res.json({ success: false, message: "User not found" });
    }

    // --- FIX: Handle image upload ---
    if (imageFile) {
      try {
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
          resource_type: "image",
        });
        user.image = imageUpload.secure_url; // Update image URL
        fs.unlinkSync(imageFile.path); // Clean up temp file
      } catch (uploadError) {
        console.error("Cloudinary Error:", uploadError);
        fs.unlinkSync(imageFile.path); // Clean up file on error
        return res.json({ success: false, message: "Error uploading image" });
      }
    }

    // --- FIX: Parse address from FormData ---
    let address = req.body.address;
    if (typeof address === 'string') {
      try {
        address = JSON.parse(address);
      } catch (e) {
        return res.json({ success: false, message: "Invalid address format" });
      }
    }

    // Update other fields
    user.name = name || user.name;
    user.email = email || user.email;
    user.phone = phone || user.phone;
    user.address = address || user.address;
    user.gender = gender || user.gender;
    user.dob = dob || user.dob;

    // If password is provided, update it
    if (req.body.password && !validator.isStrongPassword(req.body.password)) {
      return res.json({ success: false, message: "New password is not strong enough" });
    } else if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    const safeUser = updatedUser.toObject();
    delete safeUser.password;

    res.json({ success: true, message: "Profile updated successfully", data: safeUser });

  } catch (error) {
    console.error("Error updating profile:", error);
    if (req.file) fs.unlinkSync(req.file.path); // Failsafe file cleanup
    res.json({ success: false, message: "Error updating profile" });
  }
};

export { loginUser, registerUser, getUserProfile, updateUserProfile };