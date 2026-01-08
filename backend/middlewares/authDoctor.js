import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  // We'll look for a header named 'dtoken' (doctor token)
  const { dtoken } = req.headers; 
  if (!dtoken) {
    return res.json({ success: false, message: "Not Authorized. Please Login." });
  }

  try {
    const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);
    req.doctorId = token_decode.id; // Attach doctor ID to request
    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Authorization Error" });
  }
};

export default authDoctor;