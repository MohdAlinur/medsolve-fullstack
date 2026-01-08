// backend/server.js
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

// Import ALL routers
import adminRouter from './routes/adminRoute.js';
import doctorRouter from './routes/doctorRoute.js'; // For Doctor Portal
import appointmentRouter from './routes/appointmentRoute.js';
import userRouter from './routes/userRoute.js'; // For Patient Portal
import publicDoctorRouter from './routes/publicDoctorRoute.js'; // For Patients to see doctors

// app config
const app = express();
const port = process.env.PORT || 4000;
connectDB()
connectCloudinary()

// middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use('/api/admin', adminRouter);           // Admin routes (login, add doctor, etc.)
app.use('/api/user', userRouter);             // Patient routes (login, register, profile)
app.use('/api/doctor', doctorRouter);         // Doctor Portal routes (login, profile)
app.use('/api/doctors', publicDoctorRouter);  // Public routes for patients to VIEW doctors
app.use('/api/appointment', appointmentRouter); // Appointment booking routes

app.get('/', (req, res) => {
  res.send('API WORKING GREAT');
});

app.listen(port, () => console.log(`Server Started on port ${port}`));