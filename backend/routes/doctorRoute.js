// backend/routes/doctorRoute.js
// This file is for the DOCTOR PORTAL (protected)
import express from 'express';
import {
    loginDoctor,
    getDoctorProfile,
    updateDoctorProfile,
    getDoctorAppointments
} from '../controllers/doctorController.js';
import authDoctor from '../middlewares/authDoctor.js';
import upload from '../middlewares/multer.js'; // <-- FIX: Import multer

const doctorRouter = express.Router();

// Doctor login
doctorRouter.post('/login', loginDoctor);

// Protected routes (a doctor must be logged in)
doctorRouter.get('/profile', authDoctor, getDoctorProfile);

// --- FIX: Add upload.single('image') to handle the file upload ---
doctorRouter.put('/profile', authDoctor, upload.single('image'), updateDoctorProfile);

doctorRouter.get('/appointments', authDoctor, getDoctorAppointments);

export default doctorRouter;