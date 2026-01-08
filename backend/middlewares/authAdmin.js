import jwt from "jsonwebtoken";

const authAdmin = async (req, res, next) => {
    // We'll look for a header named 'atoken' for admins
    const { atoken } = req.headers;

    if (!atoken) {
        return res.json({ success: false, message: "Not Authorized. Please Login Again." });
    }

    try {
        // This line throws an error if the token is invalid or expired
        const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);
        req.adminId = token_decode.id; // Attach admin's user ID to request
        next(); // Send the request to the next function (the controller)
    } catch (error) {

        // --- THIS IS THE FIX ---
        // This block now logs the error and sends a response to the frontend.

        console.error("Auth Admin Error:", error.message);
        res.json({ success: false, message: "Authorization Error. Your session may be expired. Please login again." });
    }
};

export default authAdmin;