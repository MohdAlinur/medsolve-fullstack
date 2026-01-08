// This file is for PUBLIC viewing (e.g., patient frontend)
import express from 'express';
// We re-use the list/get functions from adminController
import { listDoctors, getDoctorById } from '../controllers/adminController.js';

const publicDoctorRouter = express.Router();

// PUBLIC: Get all doctors for the patient frontend
publicDoctorRouter.get('/list', listDoctors);

// PUBLIC: Get a single doctor's details for the patient appointment page
publicDoctorRouter.get('/:id', getDoctorById);

export default publicDoctorRouter;