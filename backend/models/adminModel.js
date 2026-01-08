// D:\ALL PERSONAL DATA\ALINUR\Coding\Med Solve\backend\models\adminModel.js

import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
    // This defines the structure for your admin user in MongoDB
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
}, { timestamps: true });

const adminModel = mongoose.models.admin || mongoose.model('admin', adminSchema);

export default adminModel;