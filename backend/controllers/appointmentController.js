// backend/controllers/appointmentController.js
import appointmentModel from '../models/appointmentModel.js';
import doctorModel from '../models/doctorModel.js'; // We need this to get the doctor's fee

// 1. (For Patient) Book a new appointment
const bookAppointment = async (req, res) => {
  try {
    // Find the doctor to get their fee
    const doctor = await doctorModel.findById(req.body.doctorId);
    if (!doctor) {
      return res.json({ success: false, message: "Doctor not found" });
    }

    const newAppointment = new appointmentModel({
      patientName: req.body.patientName,
      patientEmail: req.body.patientEmail,
      patientPhone: req.body.patientPhone,
      patientId: req.userId, // From authPatient middleware
      doctorId: req.body.doctorId,
      doctorName: doctor.name,
      speciality: doctor.speciality,
      doctorImage: doctor.image,
      fees: doctor.fees, // Get fees from doctor profile
      date: req.body.date,
      time: req.body.time,
      paymentMethod: req.body.paymentMethod,
      paymentStatus: req.body.paymentMethod === 'online' ? "Paid" : "Pending", // Set payment status
      status: "Pending"
    });

    await newAppointment.save();
    res.json({ success: true, message: "Appointment booked successfully!" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error booking appointment" });
  }
};

// 2. (For Admin) List all appointments
const listAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching appointments" });
  }
};

// 3. (For Admin) Update appointment status
const updateAppointmentStatus = async (req, res) => {
  try {
    const { id, status, paymentStatus } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;

    if (Object.keys(updateData).length === 0) {
      return res.json({ success: false, message: "No status to update" });
    }

    await appointmentModel.findByIdAndUpdate(id, updateData);
    res.json({ success: true, message: "Status updated successfully" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error updating status" });
  }
};

// 4. (For Patient) Get appointments by ID (from token)
const listMyAppointments = async (req, res) => {
  try {
    // req.userId comes from the authPatient middleware
    const appointments = await appointmentModel.find({ patientId: req.userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching your appointments" });
  }
};

// 5. (For Patient) Cancel their own appointment
const cancelMyAppointment = async (req, res) => {
  try {
    const { id } = req.body; // Appointment ID
    const patientId = req.userId; // Patient ID from auth middleware

    const appointment = await appointmentModel.findById(id);

    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // Security check: Ensure the appointment belongs to the logged-in patient
    if (appointment.patientId.toString() !== patientId) {
      return res.json({ success: false, message: "Not authorized to cancel this appointment" });
    }

    // Logic check: Can't cancel an already completed appointment
    if (appointment.status === "Completed") {
      return res.json({ success: false, message: "Cannot cancel a completed appointment" });
    }

    if (appointment.status === "Cancelled") {
      return res.json({ success: false, message: "Appointment is already cancelled" });
    }

    // Update the status to "Cancelled"
    appointment.status = "Cancelled";
    await appointment.save();

    res.json({ success: true, message: "Appointment cancelled successfully" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error cancelling appointment" });
  }
};

// --- THIS IS THE MISSING FUNCTION ---
// 6. (For Doctor) Update their own appointment status
const updateAppointmentStatusByDoctor = async (req, res) => {
  try {
    const { id, status } = req.body; // Appointment ID and new status
    const doctorId = req.doctorId; // Doctor ID from authDoctor middleware

    const appointment = await appointmentModel.findById(id);

    if (!appointment) {
      return res.json({ success: false, message: "Appointment not found" });
    }

    // Security check: Ensure the appointment belongs to the logged-in doctor
    if (appointment.doctorId.toString() !== doctorId) {
      return res.json({ success: false, message: "Not authorized to update this appointment" });
    }

    // Update the status
    appointment.status = status;
    await appointment.save();

    res.json({ success: true, message: "Status updated successfully" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error updating status" });
  }
};


export {
  bookAppointment,
  listAppointments,
  updateAppointmentStatus,
  listMyAppointments,
  cancelMyAppointment,
  updateAppointmentStatusByDoctor // <-- FIX: Export the new function
};