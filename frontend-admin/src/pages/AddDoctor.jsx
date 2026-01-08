// admin/src/pages/AddDoctor.jsx
import React, { useState, useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUpload, FaEye, FaEyeSlash } from "react-icons/fa"; // Import new icons

const AddDoctor = () => {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [image, setImage] = useState(null);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    speciality: "General physician",
    degree: "",
    experience: "",
    about: "",
    fees: "",
    address: {
      line1: "",
      line2: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State for password toggle

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    if (name === "line1" || name === "line2") {
      setData((prev) => ({
        ...prev,
        address: { ...prev.address, [name]: value },
      }));
    } else {
      setData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const onImageChangeHandler = (e) => {
    setImage(e.target.files[0]);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!image) {
      toast.error("Please select an image");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    Object.keys(data).forEach((key) => {
      if (key === "address") {
        formData.append("address", JSON.stringify(data.address));
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      const response = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: { aToken },
        }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setData({
          name: "",
          email: "",
          password: "",
          speciality: "General physician",
          degree: "",
          experience: "",
          about: "",
          fees: "",
          address: { line1: "", line2: "" },
        });
        setImage(null);
        e.target.reset(); // Resets the file input
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while adding the doctor.");
    }
    setLoading(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-gray-800">
      <h2 className="text-2xl font-semibold mb-6">Add New Doctor</h2>
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-5 bg-white p-6 rounded-lg shadow-md"
      >
        <div className="flex flex-col gap-2">
          <label className="font-medium">Profile Image:</label>
          <label
            htmlFor="image"
            className="w-48 h-48 border-4 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-teal-500 transition"
          >
            {image ? (
              <img
                src={URL.createObjectURL(image)}
                alt="Upload preview"
                className="w-full h-full object-cover rounded-md"
              />
            ) : (
              <div className="text-center text-gray-500">
                <FaUpload size={40} className="mb-2 mx-auto" />
                <p>Click to Upload</p>
              </div>
            )}
          </label>
          <input
            onChange={onImageChangeHandler}
            type="file"
            id="image"
            accept="image/*"
            hidden
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-medium">Doctor Name:</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={onChangeHandler}
              placeholder="Dr. John Doe"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium">Doctor Email:</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={onChangeHandler}
              placeholder="doctor@example.com"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* --- PASSWORD FIELD WITH TOGGLE --- */}
          <div className="flex flex-col gap-2">
            <label className="font-medium">Password:</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={data.password}
                onChange={onChangeHandler}
                placeholder="Min 8 chars, 1 uppercase, 1 num, 1 symbol"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 pr-10"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
          </div>
          {/* --- END PASSWORD FIELD --- */}

          <div className="flex flex-col gap-2">
            <label className="font-medium">Speciality:</label>
            <select
              name="speciality"
              value={data.speciality}
              onChange={onChangeHandler}
              className="p-3 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="General physician">General physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Pediatricians">Pediatricians</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-medium">Degree:</label>
            <input
              type="text"
              name="degree"
              value={data.degree}
              onChange={onChangeHandler}
              placeholder="MBBS"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium">Experience:</label>
            <input
              type="text"
              name="experience"
              value={data.experience}
              onChange={onChangeHandler}
              placeholder="e.g., 5 Years"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="font-medium">Address Line 1:</label>
            <input
              type="text"
              name="line1"
              value={data.address.line1}
              onChange={onChangeHandler}
              placeholder="123 Main St"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-medium">
              Address Line 2 (City, Country):
            </label>
            <input
              type="text"
              name="line2"
              value={data.address.line2}
              onChange={onChangeHandler}
              placeholder="New York, USA"
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-medium">Consultation Fees ($):</label>
          <input
            type="number"
            name="fees"
            value={data.fees}
            onChange={onChangeHandler}
            placeholder="50"
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-medium">About Doctor:</label>
          <textarea
            name="about"
            value={data.about}
            onChange={onChangeHandler}
            rows="4"
            placeholder="Write a brief bio about the doctor..."
            className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full md:w-1/2 lg:w-1/3 bg-teal-600 text-white p-3 rounded-lg font-semibold text-lg hover:bg-teal-700 transition disabled:bg-gray-400"
        >
          {loading ? "Adding Doctor..." : "Add Doctor"}
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;
