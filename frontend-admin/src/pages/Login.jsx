// admin/src/pages/Login.jsx
import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify"; // Import toast

const Login = () => {
  const navigate = useNavigate();
  // Use the backendUrl from context, which correctly reads from .env
  const { backendUrl, setAToken } = useContext(AdminContext);
  const [email, setEmail] = useState("admin@medsolve.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  const onLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${backendUrl}/api/admin/login`, {
        email,
        password,
      });

      if (response.data.success) {
        setAToken(response.data.token);
        toast.success("Login Successful!"); // Use toast
        navigate("/dashboard");
      } else {
        toast.error(response.data.message); // Use toast
      }
    } catch (error) {
      toast.error("Server error during login. Please try again."); // Use toast
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-teal-50 px-4">
      <div className="w-full max-w-sm bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-semibold text-center text-teal-600 mb-8">
          Admin Login
        </h2>
        <form onSubmit={onLogin} className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal-400"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-medium transition duration-200 disabled:bg-gray-400"
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
