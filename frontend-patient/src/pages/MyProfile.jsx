// frontend-patient/src/pages/MyProfile.jsx
import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  Save,
  UserCircle,
  Calendar,
  KeyRound,
  Droplet,
  Upload, // --- FIX: Import Upload icon
  Eye, // --- FIX: Import Eye icon
  EyeOff, // --- FIX: Import EyeOff icon
} from "lucide-react";

// Helper component for displaying data fields
const ProfileField = ({
  icon: Icon,
  label,
  name,
  value,
  isEditing,
  type = "text",
  onChange,
  children,
}) => (
  <div className="flex flex-col sm:flex-row items-start sm:items-center py-3 border-b border-gray-200">
    <div className="flex items-center w-full sm:w-1/3 mb-1 sm:mb-0">
      <Icon className="w-5 h-5 text-teal-600 mr-3" />
      <span className="font-semibold text-gray-700">{label}</span>
    </div>
    <div className="w-full sm:w-2/3">
      {isEditing ? (
        children || (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150"
          />
        )
      ) : (
        <p className="text-gray-600 p-2">{value || "Not set"}</p>
      )}
    </div>
  </div>
);

const MyProfile = () => {
  const { user, token, backendUrl, setUser } = useContext(AppContext);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  // --- FIX: Add state for image file and password visibility ---
  const [image, setImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // Initialize formData with user data or defaults
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: { line1: "", line2: "" },
    gender: "Not Selected",
    dob: "",
    password: "", // For changing password
  });

  // Load user data into form
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || { line1: "", line2: "" },
        gender: user.gender || "Not Selected",
        dob: user.dob ? user.dob.split("T")[0] : "", // Format date for input
        password: "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value },
    }));
  };

  // --- FIX: Add handler for image change ---
  const onImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleEditOrSaveClick = async () => {
    if (isEditing) {
      // Save data
      setLoading(true);

      // --- FIX: Use FormData to send file and text ---
      const updateFormData = new FormData();

      // Append all text data
      Object.keys(formData).forEach((key) => {
        if (key === "address") {
          updateFormData.append("address", JSON.stringify(formData.address));
        } else if (key !== "password") {
          updateFormData.append(key, formData[key]);
        }
      });

      // Only append password if it's being changed
      if (formData.password) {
        updateFormData.append("password", formData.password);
      }

      // Append image file if selected
      if (image) {
        updateFormData.append("image", image);
      }

      try {
        const response = await axios.put(
          `${backendUrl}/api/user/profile`,
          updateFormData, // Send FormData
          {
            headers: {
              token,
              "Content-Type": "multipart/form-data", // Important for file uploads
            },
          }
        );
        if (response.data.success) {
          toast.success("Profile updated successfully!");
          setUser(response.data.data); // Update context with new user data
          setImage(null); // Clear the selected image
          setIsEditing(false);
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        toast.error("Error updating profile");
      }
      setLoading(false);
    } else {
      // Enable editing
      setIsEditing(true);
    }
  };

  if (!user) {
    return <div className="text-center py-20">Loading profile...</div>;
  }

  // --- FIX: Get the correct image source for preview ---
  const imagePreview = image
    ? URL.createObjectURL(image)
    : user.image || "https://placehold.co/128x128/1abc9c/white?text=User"; // Use user.image or a placeholder

  return (
    <div className="max-w-4xl mx-auto my-10 px-4">
      {/* Header and Action Button */}
      <div className="flex justify-between items-center mb-8 pb-4 border-b border-teal-300">
        <h1 className="text-3xl font-extrabold text-gray-800 flex items-center gap-3">
          <UserCircle className="w-8 h-8 text-teal-600" />
          My Profile
        </h1>
        <button
          onClick={handleEditOrSaveClick}
          disabled={loading}
          className={`flex items-center gap-2 py-3 px-6 rounded-full font-medium transition duration-200 transform hover:scale-105 shadow-lg disabled:bg-gray-400 ${
            isEditing
              ? "bg-teal-600 hover:bg-teal-700 text-white"
              : "bg-gray-200 hover:bg-gray-300 text-gray-800"
          }`}
        >
          {isEditing ? (
            <>
              <Save className="w-5 h-5" />
              {loading ? "Saving..." : "Save"}
            </>
          ) : (
            <>
              <Edit className="w-5 h-5" />
              Edit Profile
            </>
          )}
        </button>
      </div>

      {/* --- FIX: Profile Image Upload Section --- */}
      {isEditing && (
        <div className="flex flex-col items-center mb-6">
          <label htmlFor="image" className="relative cursor-pointer">
            <img
              src={imagePreview}
              alt="Profile Preview"
              className="w-32 h-32 rounded-full object-cover border-4 border-teal-200"
            />
            <div className="absolute inset-0 w-32 h-32 rounded-full bg-black bg-opacity-50 flex items-center justify-center text-white opacity-0 hover:opacity-100 transition-opacity">
              <Upload className="w-8 h-8" />
            </div>
          </label>
          <input
            type="file"
            id="image"
            accept="image/*"
            onChange={onImageChange}
            className="hidden"
          />
          <p className="text-sm text-gray-500 mt-2">Click image to change</p>
        </div>
      )}

      {/* Profile Card */}
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-2xl border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
          Basic Information
        </h2>
        <ProfileField
          icon={User}
          label="Full Name"
          name="name"
          value={formData.name}
          isEditing={isEditing}
          onChange={handleChange}
        />
        <ProfileField
          icon={Mail}
          label="Email Address"
          name="email"
          value={formData.email}
          isEditing={isEditing}
          onChange={handleChange}
          type="email"
        />
        <ProfileField
          icon={Calendar}
          label="Date of Birth"
          name="dob"
          value={formData.dob}
          isEditing={isEditing}
          onChange={handleChange}
          type="date"
        />
        <ProfileField
          icon={Droplet}
          label="Gender"
          name="gender"
          value={formData.gender}
          isEditing={isEditing}
          onChange={handleChange}
        >
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150"
          >
            <option value="Not Selected">Not Selected</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </ProfileField>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-6 border-b pb-3">
          Contact Details
        </h2>
        <ProfileField
          icon={Phone}
          label="Phone Number"
          name="phone"
          value={formData.phone}
          isEditing={isEditing}
          onChange={handleChange}
          type="tel"
        />
        <ProfileField
          icon={MapPin}
          label="Address Line 1"
          name="line1"
          value={formData.address.line1}
          isEditing={isEditing}
          onChange={handleAddressChange}
        />
        <ProfileField
          icon={MapPin}
          label="Address Line 2"
          name="line2"
          value={formData.address.line2}
          isEditing={isEditing}
          onChange={handleAddressChange}
        />

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-6 border-b pb-3">
          Security
        </h2>
        <ProfileField
          icon={KeyRound}
          label="New Password"
          name="password"
          value={formData.password}
          isEditing={isEditing}
          onChange={handleChange}
          type="password"
        >
          {/* --- FIX: Password field with show/hide toggle --- */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Leave blank to keep current password"
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition duration-150 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </ProfileField>
      </div>
    </div>
  );
};

export default MyProfile;
