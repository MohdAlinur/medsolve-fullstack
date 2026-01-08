// admin/src/pages/Doctors.jsx
import React, { useState, useEffect, useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";

const Doctors = () => {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all doctors from the database
  const fetchDoctorsList = async () => {
    if (!aToken) return;
    setLoading(true);
    try {
      const response = await axios.get(`${backendUrl}/api/admin/list`, {
        headers: { aToken },
      });
      if (response.data.success) {
        setDoctors(response.data.data);
      } else {
        toast.error("Failed to fetch doctor list");
      }
    } catch (error) {
      toast.error("Error fetching doctors");
    }
    setLoading(false);
  };

  // Remove a doctor
  const removeDoctor = async (doctorId) => {
    if (window.confirm("Are you sure you want to remove this doctor?")) {
      try {
        const response = await axios.post(
          `${backendUrl}/api/admin/remove`,
          { id: doctorId },
          { headers: { aToken } }
        );
        if (response.data.success) {
          toast.success(response.data.message);
          await fetchDoctorsList();
        } else {
          toast.error(response.data.message);
        }
      } catch (error) {
        toast.error("Error removing doctor");
      }
    }
  };

  useEffect(() => {
    fetchDoctorsList();
  }, [aToken]);

  return (
    <div className="max-w-7xl mx-auto text-gray-800">
      <h2 className="text-2xl font-semibold mb-6">All Doctors</h2>

      {loading ? (
        <p>Loading doctors...</p>
      ) : doctors.length === 0 ? (
        <p>No doctors found. Add some!</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-md">
          <table className="min-w-full">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Image</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Speciality</th>
                <th className="py-3 px-4 text-left">Fees</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {doctors.map((doctor) => (
                <tr key={doctor._id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                  </td>
                  <td className="py-3 px-4 font-medium">{doctor.name}</td>
                  <td className="py-3 px-4">{doctor.email}</td>
                  <td className="py-3 px-4">{doctor.speciality}</td>
                  <td className="py-3 px-4">${doctor.fees}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => removeDoctor(doctor._id)}
                      className="text-red-500 hover:text-red-700 transition"
                      title="Remove Doctor"
                    >
                      <FaTrash size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Doctors;
