import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Define the upload directory
const uploadDir = 'uploads';

// --- FIX: Ensure the 'uploads' directory exists ---
// This code will create the 'uploads' folder in your backend if it doesn't exist
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// --- FIX: Add 'destination' and a 'unique filename' ---
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Tell Multer to save files in the './uploads/' directory
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // Create a unique filename to prevent conflicts
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });
export default upload;