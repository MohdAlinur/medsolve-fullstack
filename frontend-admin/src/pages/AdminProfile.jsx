// frontend-admin/src/pages/AdminProfile.jsx
import React, { useState, useEffect, useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUserEdit, FaSave, FaEye, FaEyeSlash } from "react-icons/fa"; // <-- FIX: Import new icons

const AdminProfile = () => {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // --- FIX: Add state for password visibility ---
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Fetch current admin email
  const fetchProfile = async () => {
    if (!aToken) return;
    try {
      const response = await axios.get(`${backendUrl}/api/admin/profile`, {
        headers: { aToken },
      });
      if (response.data.success) {
        setEmail(response.data.data.email);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error fetching profile");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [aToken]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let updateData = { email };

    if (password) {
      if (password !== confirmPassword) {
        toast.error("Passwords do not match");
        setLoading(false);
        return;
      }
      updateData.password = password;
    }

    try {
      const response = await axios.put(
        `${backendUrl}/api/admin/profile`,
        updateData,
        { headers: { aToken } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setPassword("");
        setConfirmPassword("");
        fetchProfile();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error updating profile");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto text-gray-800">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
        <FaUserEdit /> Admin Profile
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-6 bg-white p-6 rounded-lg shadow-md"
      >
        <div className="flex flex-col gap-2">
          <label className="font-medium">Admin Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>
        <hr />
        <p className="text-sm text-gray-500">
          Only fill password fields if you want to change the password.
        </p>

        {/* --- FIX: New Password Field with Toggle --- */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">New Password:</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Leave blank to keep current password"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        {/* --- FIX: Confirm Password Field with Toggle --- */}
        <div className="flex flex-col gap-2">
          <label className="font-medium">Confirm New Password:</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-teal-600 text-white p-3 rounded-lg font-semibold text-lg hover:bg-teal-700 transition disabled:bg-gray-400"
        >
          <FaSave /> {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;
