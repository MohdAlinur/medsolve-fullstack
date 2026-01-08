import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";
import { Eye, EyeOff } from "lucide-react"; // <-- Import icons

const Login = () => {
  const navigate = useNavigate();
  const { login, dToken } = useContext(DoctorContext);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // <-- Add state for toggle

  useEffect(() => {
    if (dToken) {
      navigate("/");
    }
  }, [dToken, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(formData.email, formData.password);
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center mt-20">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          Doctor Portal Login
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          {/* --- THIS IS THE MODIFIED SECTION --- */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"} // <-- Toggle type
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary pr-10" // <-- Added pr-10
              required
            />
            <button
              type="button" // <-- Prevent form submission
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {/* --- END OF MODIFIED SECTION --- */}

          <button
            type="submit"
            disabled={loading}
            className="bg-primary hover:bg-accent text-white py-3 rounded-lg font-medium transition duration-200 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
