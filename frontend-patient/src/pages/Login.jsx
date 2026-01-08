// frontend-patient/src/pages/Login.jsx
import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Eye, EyeOff } from "lucide-react"; // <-- FIX: Import icons

const Login = () => {
  const navigate = useNavigate();
  const { login, register, token } = useContext(AppContext);

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // <-- FIX: Add state for password visibility

  // If user is already logged in, redirect to home
  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (isLogin) {
      // Login
      await login(formData.email, formData.password);
    } else {
      // Register
      await register(formData.name, formData.email, formData.password);
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] bg-teal-50 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
          {isLogin ? "Login to MedSolve" : "Create Your MedSolve Account"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />

          {/* --- FIX: Password Field with Toggle --- */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"} // Dynamically change type
              name="password"
              placeholder="Password (min 8 chars, 1 upper, 1 num, 1 symbol)"
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400 pr-10"
              required
            />
            <button
              type="button" // Prevent form submission
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {/* --- END FIX --- */}

          <button
            type="submit"
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-medium transition duration-200 disabled:bg-gray-400"
          >
            {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-teal-600 font-medium cursor-pointer ml-1 hover:underline"
          >
            {isLogin ? "Create one" : "Login here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
