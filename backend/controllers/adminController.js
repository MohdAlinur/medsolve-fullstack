import doctorModel from '../models/doctorModel.js';
import adminModel from '../models/adminModel.js';
import appointmentModel from '../models/appointmentModel.js';
import userModel from '../models/userModel.js';
import validator from 'validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import 'dotenv/config';
import fs from 'fs';

// --- Helper Function: Token Generation ---
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// API for adding doctor
const addDoctor = async (req, res) => {
    try {
        // Parse address if it's a string (from FormData)
        let address = req.body.address;
        if (typeof address === 'string') {
            try {
                address = JSON.parse(address);
            } catch (e) {
                if (req.file) fs.unlinkSync(req.file.path);
                return res.json({ success: false, message: "Invalid address format" });
            }
        }

        const { name, email, password, speciality, degree, experience, about, fees } = req.body;
        const imageFile = req.file;

        // 1. INPUT VALIDATION
        if (!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address || !imageFile) {
            if (imageFile) fs.unlinkSync(imageFile.path);
            return res.json({ success: false, message: "All fields are required" });
        }

        // 2. Check if doctor already exists
        const exists = await doctorModel.findOne({ email });
        if (exists) {
            if (imageFile) fs.unlinkSync(imageFile.path);
            return res.json({ success: false, message: "A doctor with this email already exists" });
        }

        // 3. Email format validation
        if (!validator.isEmail(email)) {
            if (imageFile) fs.unlinkSync(imageFile.path);
            return res.json({ success: false, message: "Invalid email format" });
        }

        // 4. Strong password validation
        if (
            !validator.isStrongPassword(password, {
                minLength: 8,
                minLowercase: 1,
                minUppercase: 1,
                minNumbers: 1,
                minSymbols: 1,
            })
        ) {
            if (imageFile) fs.unlinkSync(imageFile.path);
            return res.json({ success: false, message: "Password is not strong enough" });
        }

        // 5. PASSWORD HASHING
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // --- DEBUG LINE 1 ---
        console.log("DEBUG: Step 1 - File received. Uploading to Cloudinary...");

        // 6. IMAGE UPLOAD TO CLOUDINARY
        const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
            resource_type: "image",
        });

        // --- DEBUG LINE 2 ---
        console.log("DEBUG: Step 2 - Cloudinary upload OK. Saving to MongoDB...");

        const imageUrl = imageUpload.secure_url;

        // Clean up the temporary file from multer
        fs.unlinkSync(imageFile.path);

        // 7. CREATE DOCTOR DATA OBJECT
        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees: parseInt(fees),
            address, // Use the parsed address object
            available: true,
            date: Date.now(),
        };

        // 8. SAVE TO DATABASE
        const newDoctor = new doctorModel(doctorData);
        await newDoctor.save();

        // --- DEBUG LINE 3 ---
        console.log("DEBUG: Step 3 - MongoDB save OK. Sending success response.");

        // 9. SUCCESS RESPONSE
        res.json({ success: true, message: "Doctor Added Successfully", doctor_id: newDoctor._id });

    } catch (error) {
        console.error("Error in addDoctor:", error);
        // --- DEBUG LINE 4 (FOR ERRORS) ---
        console.log("DEBUG: AN ERROR OCCURRED", error.message);
        if (req.file) fs.unlinkSync(req.file.path);
        res.json({ success: false, message: "Error processing request: " + error.message });
    }
};

// API for admin login
const loginAdmin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const admin = await adminModel.findOne({ email });
        if (!admin) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const token = createToken(admin._id);
        res.json({ success: true, token, message: "Login successful" });

    } catch (error) {
        console.error("Admin Login Error:", error);
        return res.json({ success: false, message: "Server error during login" });
    }
};

// 1. List all doctors (for admin and public)
const listDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({});
        res.json({ success: true, data: doctors });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching doctors" });
    }
};

// 2. Remove a doctor
const removeDoctor = async (req, res) => {
    try {
        const { id } = req.body;
        const doctor = await doctorModel.findById(id);

        if (!doctor) {
            return res.json({ success: false, message: "Doctor not found" });
        }

        await doctorModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Doctor removed successfully" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error removing doctor" });
    }
};

// 3. Get single doctor by ID
const getDoctorById = async (req, res) => {
    try {
        const doctor = await doctorModel.findById(req.params.id);
        if (!doctor) {
            return res.json({ success: false, message: "Doctor not found" });
        }
        res.json({ success: true, data: doctor });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error fetching doctor details" });
    }
}

// 4. Get Admin Profile
const getAdminProfile = async (req, res) => {
    try {
        const admin = await adminModel.findById(req.adminId);
        if (!admin) {
            return res.json({ success: false, message: "Admin not found" });
        }
        res.json({ success: true, data: { email: admin.email, _id: admin._id } });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Error fetching profile" });
    }
};

// 5. Update Admin Profile
const updateAdminProfile = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email) {
            return res.json({ success: false, message: "Email is required" });
        }

        const admin = await adminModel.findById(req.adminId);
        if (!admin) {
            return res.json({ success: false, message: "Admin not found" });
        }

        admin.email = email;

        if (password) {
            const salt = await bcrypt.genSalt(10);
            admin.password = await bcrypt.hash(password, salt);
        }

        await admin.save();
        res.json({ success: true, message: "Profile updated successfully" });

    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Error updating profile" });
    }
};

// 6. Get Dashboard Stats
const getDashboardStats = async (req, res) => {
    try {
        const doctorCount = await doctorModel.countDocuments();
        const appointmentCount = await appointmentModel.countDocuments();
        const patientCount = await userModel.countDocuments();

        res.json({
            success: true,
            data: {
                doctors: doctorCount,
                appointments: appointmentCount,
                patients: patientCount
            }
        });
    } catch (error) {
        console.error("Error in getDashboardStats:", error);
        res.json({ success: false, message: "Error fetching dashboard stats" });
    }
};


export {
    addDoctor,
    loginAdmin,
    listDoctors,
    removeDoctor,
    getDoctorById,
    getAdminProfile,
    updateAdminProfile,
    getDashboardStats
};