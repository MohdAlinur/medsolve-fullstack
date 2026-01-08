// backend/controllers/doctorController.js
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary"; // <-- FIX: Import cloudinary
import fs from "fs"; // <-- FIX: Import fs

// Helper to create a token
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// 1. Login Doctor
const loginDoctor = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.json({ success: false, message: "Please enter all fields" });
    }

    // --- FIX: Get the full doctor object to send on login ---
    const doctor = await doctorModel.findOne({ email });
    if (!doctor) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    const token = createToken(doctor._id);

    // Create a safe object to return (without password)
    const doctorData = doctor.toObject();
    delete doctorData.password;

    // Send back a 'dToken' (doctor token) and the full doctor object
    res.json({ success: true, token, doctor: doctorData });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Server error during login" });
  }
};


// 2. Get Doctor Profile (for the doctor themselves)
const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await doctorModel.findById(req.doctorId).select("-password");
    if (!doctor) {
      return res.json({ success: false, message: "Doctor not found" });
    }
    res.json({ success: true, data: doctor });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching profile" });
  }
};

// 3. Update Doctor Profile (by the doctor themselves)
const updateDoctorProfile = async (req, res) => {
  try {
    const { name, email, about, fees, experience, degree, available } = req.body;
    const doctor = await doctorModel.findById(req.doctorId);
    const imageFile = req.file; // <-- FIX: Get image file

    if (!doctor) {
      if (imageFile) fs.unlinkSync(imageFile.path); // Clean up file
      return res.json({ success: false, message: "Doctor not found" });
    }

    // --- FIX: Handle image upload ---
    if (imageFile) {
      try {
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
          resource_type: "image",
        });
        doctor.image = imageUpload.secure_url; // Update image URL
        fs.unlinkSync(imageFile.path); // Clean up temp file
      } catch (uploadError) {
        console.error("Cloudinary Error:", uploadError);
        if (fs.existsSync(imageFile.path)) {
          fs.unlinkSync(imageFile.path); // Clean up file on error
        }
        return res.json({ success: false, message: "Error uploading image" });
      }
    }

    // --- FIX: Parse address from FormData (it comes as a string) ---
    let address = req.body.address;
    if (typeof address === 'string') {
      try {
        address = JSON.parse(address);
      } catch (e) {
        return res.json({ success: false, message: "Invalid address format" });
      }
    }

    // Update other fields
    doctor.name = name || doctor.name;
    doctor.email = email || doctor.email;
    doctor.about = about || doctor.about;
    doctor.fees = fees || doctor.fees;
    doctor.experience = experience || doctor.experience;
    doctor.degree = degree || doctor.degree;
    if (address) {
      doctor.address = address;
    }

    // Handle 'available' checkbox (comes as a string 'true' or 'false')
    if (available !== undefined) {
      doctor.available = String(available) === 'true';
    }

    // If password is provided, update it
    if (req.body.password && !validator.isStrongPassword(req.body.password)) {
      return res.json({ success: false, message: "New password is not strong enough" });
    } else if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      doctor.password = await bcrypt.hash(req.body.password, salt);
    }

    // --- THIS IS THE FIX ---
    // Changed `user.save()` to `doctor.save()`
    const updatedDoctor = await doctor.save();
    const safeDoctor = updatedDoctor.toObject();
    delete safeDoctor.password;

    res.json({ success: true, message: "Profile updated successfully", data: safeDoctor });

  } catch (error) {
    console.error("Error updating profile:", error);
    if (req.file && fs.existsSync(req.file.path)) { // Failsafe file cleanup
      fs.unlinkSync(req.file.path);
    }
    res.json({ success: false, message: "Error updating profile" });
  }
};

// 4. Get Doctor's Appointments
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({ doctorId: req.doctorId }).sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching appointments" });
  }
};

export { loginDoctor, getDoctorProfile, updateDoctorProfile, getDoctorAppointments };