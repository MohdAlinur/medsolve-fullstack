import jwt from "jsonwebtoken";

const authPatient = async (req, res, next) => {
  // We'll look for a header named 'token' for patients
  const { token } = req.headers;
  if (!token) {
    return res.json({ success: false, message: "Not Authorized. Please Login." });
  }

  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = token_decode.id; // Attach patient's user ID to request
    next();
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Authorization Error" });
  }
};

export default authPatient;