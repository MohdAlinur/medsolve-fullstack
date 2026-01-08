// backend/models/appointmentModel.js
import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  patientEmail: { type: String, required: true },
  patientPhone: { type: String, required: true },
  patientId: { type: String, required: true }, // Added patient ID

  doctorId: { type: String, required: true },
  doctorName: { type: String, required: true },
  speciality: { type: String, required: true },
  doctorImage: { type: String, required: true },
  
  date: { type: String, required: true },
  time: { type: String, required: true },
  fees: { type: Number, required: true }, // Added fees
  paymentMethod: { type: String, required: true },
  paymentStatus: { type: String, default: "Pending" }, // Added for billing
  status: { type: String, default: "Pending" } // Pending, Confirmed, Cancelled, Completed
}, { timestamps: true });

const appointmentModel = mongoose.models.appointment || mongoose.model('appointment', appointmentSchema);

export default appointmentModel;