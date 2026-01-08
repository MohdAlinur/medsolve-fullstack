// frontend-doctor/src/pages/Profile.jsx
import React, { useState, useContext, useEffect } from "react";
import { DoctorContext } from "../context/DoctorContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  Save,
  Edit,
  User,
  Mail,
  DollarSign,
  Stethoscope,
  GraduationCap,
  BookOpen,
  KeyRound,
  MapPin,
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";

// Helper component
const ProfileField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  isEditing,
  icon: Icon,
  children,
}) => (
  <div className="mb-4">
    <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
      <Icon size={16} className="text-primary" />
      {label}
    </label>
    {isEditing ? (
      children || (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary"
        />
      )
    ) : (
      <p className="text-gray-800 p-2 bg-gray-50 rounded-md min-h-[40px] whitespace-pre-wrap">
        {value}
      </p>
    )}
  </div>
);

const Profile = () => {
  const { doctor, dToken, backendUrl, setDoctor } = useContext(DoctorContext);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null); // For file upload
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    about: "",
    fees: 0,
    experience: "",
    degree: "",
    address: { line1: "", line2: "" },
    available: true,
    password: "",
  });

  useEffect(() => {
    if (doctor) {
      setFormData({
        name: doctor.name || "",
        email: doctor.email || "",
        about: doctor.about || "",
        fees: doctor.fees || 0,
        experience: doctor.experience || "",
        degree: doctor.degree || "",
        address: doctor.address || { line1: "", line2: "" },
        available: doctor.available,
        password: "",
      });
    }
  }, [doctor]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      address: { ...prev.address, [name]: value },
    }));
  };

  const onImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSave = async () => {
    setLoading(true);

    // --- FIX: Use FormData for file upload ---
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
        `${backendUrl}/api/doctor/profile`,
        updateFormData, // Send FormData
        {
          headers: {
            dToken,
            "Content-Type": "multipart/form-data", // Important
          },
        }
      );
      if (response.data.success) {
        toast.success("Profile Updated!");
        setDoctor(response.data.data); // Update context
        setImage(null); // Clear selected image
        setIsEditing(false);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error updating profile");
    }
    setLoading(false);
  };

  if (!doctor) return <p>Loading profile...</p>;

  // --- FIX: Get correct image source for preview ---
  const imagePreview = image
    ? URL.createObjectURL(image)
    : doctor.image || "https://placehold.co/128x128/1abc9c/white?text=D";

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">My Profile</h2>
        <button
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          disabled={loading}
          className={`flex items-center gap-2 py-2 px-5 rounded-lg font-medium transition ${
            isEditing
              ? "bg-primary text-white hover:bg-accent"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          } disabled:bg-gray-400`}
        >
          {isEditing ? (
            <>
              <Save size={18} /> {loading ? "Saving..." : "Save Changes"}
            </>
          ) : (
            <>
              <Edit size={18} /> Edit Profile
            </>
          )}
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* --- FIX: Profile Image Upload Section --- */}
        {isEditing && (
          <div className="flex flex-col items-center mb-6">
            <label htmlFor="image" className="relative cursor-pointer">
              <img
                src={imagePreview}
                alt="Profile Preview"
                className="w-32 h-32 rounded-full object-cover border-4 border-primary"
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ProfileField
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            isEditing={isEditing}
            icon={User}
          />
          <ProfileField
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            isEditing={isEditing}
            icon={Mail}
          />
          <ProfileField
            label="Specialty"
            name="speciality"
            value={doctor.speciality} // Specialty is set by admin
            isEditing={false}
            icon={Stethoscope}
          />
          <ProfileField
            label="Consultation Fee ($)"
            name="fees"
            value={formData.fees}
            onChange={handleChange}
            isEditing={isEditing}
            icon={DollarSign}
            type="number"
          />
          <ProfileField
            label="Degree"
            name="degree"
            value={formData.degree}
            onChange={handleChange}
            isEditing={isEditing}
            icon={GraduationCap}
          />
          <ProfileField
            label="Experience (e.g., 5 Years)"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            isEditing={isEditing}
            icon={BookOpen}
          />
          <ProfileField
            label="Address Line 1"
            name="line1"
            value={formData.address.line1}
            onChange={handleAddressChange}
            isEditing={isEditing}
            icon={MapPin}
          />
          <ProfileField
            label="Address Line 2"
            name="line2"
            value={formData.address.line2}
            onChange={handleAddressChange}
            isEditing={isEditing}
            icon={MapPin}
          />
          <div className="md:col-span-2">
            <ProfileField
              label="About Me"
              name="about"
              value={formData.about}
              onChange={handleChange}
              isEditing={isEditing}
              icon={BookOpen}
              type="textarea"
            >
              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="4"
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary"
              />
            </ProfileField>
          </div>
          <div className="md:col-span-2">
            <ProfileField
              label="New Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              isEditing={isEditing}
              icon={KeyRound}
            >
              {/* --- FIX: Password field with show/hide toggle --- */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Leave blank to keep current password"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary pr-10"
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
          <div className="md:col-span-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
              <CheckCircle size={16} className="text-primary" />
              Availability
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="available"
                checked={formData.available}
                onChange={handleChange}
                className="h-4 w-4 text-primary rounded border-gray-300 focus:ring-primary"
                disabled={!isEditing}
              />
              <span className="text-sm font-medium text-gray-700">
                Available for appointments
              </span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
