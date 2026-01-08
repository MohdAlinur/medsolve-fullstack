// backend/seedDoctors.js
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import doctorModel from './models/doctorModel.js';

// Manually copied doctor data from frontend/src/assets/assets.js
// I've replaced image variables with placeholder URLs.
const doctors = [
    {
        _id: 'doc1',
        name: 'Dr. Richard James',
        image: 'https://placehold.co/400x600/E2E8F0/334155?text=Dr+James',
        speciality: 'General physician',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Dr. James has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.',
        fees: 50,
        address: {
            line1: '17th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc2',
        name: 'Dr. Emily Larson',
        image: 'https://placehold.co/400x600/E2E8F0/334155?text=Dr+Larson',
        speciality: 'Gynecologist',
        degree: 'MBBS',
        experience: '3 Years',
        about: 'Dr. Larson is dedicated to women\'s health, providing expert care in gynecology and obstetrics with a compassionate approach.',
        fees: 60,
        address: {
            line1: '27th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc3',
        name: 'Dr. Jaffery Dahmer',
        image: 'https://placehold.co/400x600/E2E8F0/334155?text=Dr+Dahmer',
        speciality: 'Dermatologist',
        degree: 'MBBS',
        experience: '1 Years',
        about: 'Specializing in skin health, Dr. Dahmer treats a wide range of dermatological conditions with the latest medical advancements.',
        fees: 30,
        address: {
            line1: '37th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc4',
        name: 'Dr. Christopher Lee',
        image: 'https://placehold.co/400x600/E2E8F0/334155?text=Dr+Lee',
        speciality: 'Pediatricians',
        degree: 'MBBS',
        experience: '2 Years',
        about: 'Dr. Lee provides gentle and comprehensive care for infants, children, and adolescents, focusing on their growth and development.',
        fees: 40,
        address: {
            line1: '47th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    },
    {
        _id: 'doc5',
        name: 'Dr. Jennifer Garcia',
        image: 'https://placehold.co/400x600/E2E8F0/334155?text=Dr+Garcia',
        speciality: 'Neurologist',
        degree: 'MBBS',
        experience: '4 Years',
        about: 'Expert in nervous system disorders, Dr. Garcia is committed to diagnosing and treating neurological conditions with precision.',
        fees: 50,
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Ring Road, London'
        }
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        console.log("Database connected for seeding...");

        // Clear existing doctors to avoid duplicates
        await doctorModel.deleteMany({});
        console.log("Cleared existing doctors.");

        const salt = await bcrypt.genSalt(10);
        const defaultPassword = await bcrypt.hash('doc12345', salt); // Default password for all seeded doctors

        const doctorsWithPassword = doctors.map(doc => ({
            ...doc,
            password: defaultPassword, // Add hashed password
            available: true,
            date: Date.now()
        }));

        await doctorModel.insertMany(doctorsWithPassword);
        console.log(`✅ Successfully seeded ${doctors.length} doctors.`);

    } catch (error) {
        console.error("❌ Error seeding database:", error.message);
    } finally {
        mongoose.disconnect();
        console.log("Database disconnected.");
    }
};

seedDB();