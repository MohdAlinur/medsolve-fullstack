// backend/routes/appointmentRoute.js
import express from 'express';
import {
  bookAppointment,
  listAppointments,
  updateAppointmentStatus,
  listMyAppointments,
  cancelMyAppointment,
  updateAppointmentStatusByDoctor // <-- FIX: Import new function
} from '../controllers/appointmentController.js';
import authAdmin from '../middlewares/authAdmin.js';
import authPatient from '../middlewares/authPatient.js';
import authDoctor from '../middlewares/authDoctor.js'; // <-- FIX: Import authDoctor

const appointmentRouter = express.Router();

// --- Protected Patient Routes ---
appointmentRouter.post('/book', authPatient, bookAppointment);
appointmentRouter.get('/my-list', authPatient, listMyAppointments);
appointmentRouter.post('/cancel-my-appointment', authPatient, cancelMyAppointment);

// --- Protected Doctor Routes ---
// --- FIX: Add new route for doctors to update status ---
appointmentRouter.post('/update-status-doctor', authDoctor, updateAppointmentStatusByDoctor);

// --- Protected Admin Routes ---
appointmentRouter.get('/list', authAdmin, listAppointments);
appointmentRouter.post('/update-status', authAdmin, updateAppointmentStatus);

export default appointmentRouter;