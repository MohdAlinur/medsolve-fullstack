// backend/routes/adminRoute.js
import express from 'express';
import {
    addDoctor,
    loginAdmin,
    listDoctors,
    removeDoctor,
    getDoctorById,
    getAdminProfile,
    updateAdminProfile,
    getDashboardStats
} from '../controllers/adminController.js';
import authAdmin from '../middlewares/authAdmin.js';
import upload from '../middlewares/multer.js'; // <-- Import multer

const adminRouter = express.Router();

// --- Public Admin Routes ---
adminRouter.post('/login', loginAdmin);

// --- Protected Admin Routes ---
// Use authAdmin middleware to protect these routes
adminRouter.get('/profile', authAdmin, getAdminProfile);
adminRouter.put('/profile', authAdmin, updateAdminProfile);
adminRouter.get('/stats', authAdmin, getDashboardStats);

// Doctor Management
// This is the FIX: We add "upload.single('image')" to handle the file
adminRouter.post('/add-doctor', authAdmin, upload.single('image'), addDoctor);
adminRouter.get('/list', authAdmin, listDoctors); // This is the admin list
adminRouter.post('/remove', authAdmin, removeDoctor);
adminRouter.get('/:id', authAdmin, getDoctorById); // Admin get-by-id

export default adminRouter;