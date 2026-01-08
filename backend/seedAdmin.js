// seedAdmin.js
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import connectDB from './config/mongodb.js'; // Adjust path if necessary
import adminModel from './models/adminModel.js'; // Adjust path if necessary

// Function to create the initial admin user
const createInitialAdmin = async () => {
    try {
        // Connect to MongoDB
        await connectDB();
        console.log("Database connection successful for seeding.");

        const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        // 1. Check if admin already exists to prevent duplicate entries
        const exists = await adminModel.findOne({ email: ADMIN_EMAIL });
        if (exists) {
            console.log("Admin user already exists. Skipping creation.");
            return;
        }

        // 2. Hash the password using bcrypt
        // This ensures the password saved in the DB matches the login logic's expectations
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);

        // 3. Create the new admin document
        const newAdmin = new adminModel({
            email: ADMIN_EMAIL,
            password: hashedPassword,
        });

        // 4. Save the new admin to the database
        await newAdmin.save();
        console.log(`✅ Success: Initial Admin created with email: ${ADMIN_EMAIL}`);

    } catch (error) {
        console.error("❌ Error creating initial admin:", error.message);
    } finally {
        // Disconnect from MongoDB after the operation is complete
        mongoose.disconnect();
    }
};

createInitialAdmin();