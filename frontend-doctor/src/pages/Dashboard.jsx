// frontend-doctor/src/pages/Dashboard.jsx
import React, { useState, useEffect, useContext } from "react";
import { DoctorContext } from "../context/DoctorContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaClock, FaUser } from "react-icons/fa";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { backendUrl, dToken } = useContext(DoctorContext);

  const fetchAppointments = async () => {
    if (!dToken) return;
    setLoading(true);
    try {
      const response = await axios.get(
        `${backendUrl}/api/doctor/appointments`,
        {
          headers: { dToken },
        }
      );
      if (response.data.success) {
        setAppointments(response.data.data);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error fetching appointments");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAppointments();
  }, [dToken]);

  const handleStatusChange = async (id, status) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/appointment/update-status-doctor`,
        { id, status },
        { headers: { dToken } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        setAppointments((prev) =>
          prev.map((appt) => (appt._id === id ? { ...appt, status } : appt))
        );
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error updating status");
    }
  };

  const statusOptions = ["Pending", "Confirmed", "Completed", "Cancelled"];

  // --- START OF FIX: Helper function for dropdown colors ---
  const getStatusClasses = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700 border-green-300 focus:ring-green-500";
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300 focus:ring-yellow-500";
      case "Completed":
        return "bg-blue-100 text-blue-700 border-blue-300 focus:ring-blue-500";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-300 focus:ring-red-500";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300 focus:ring-gray-500";
    }
  };

  // SVG for custom dropdown arrow
  const customArrow = `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`;
  // --- END OF FIX ---

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Appointments</h2>
      {loading ? (
        <p>Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p className="text-center text-gray-500 mt-8">
          You have no upcoming appointments.
        </p>
      ) : (
        <div>
          {/* 1. Mobile Card View */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {appointments.map((appt) => (
              <div
                key={appt._id}
                className="bg-white rounded-lg shadow-md p-4 border border-gray-200"
              >
                {/* Patient Info */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Patient
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    {appt.patientName}
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <FaUser size={12} /> {appt.patientPhone}
                  </p>
                </div>

                {/* Date & Time */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Date & Time
                  </p>
                  <p className="text-sm text-gray-900 flex items-center gap-1">
                    <FaCalendarAlt size={12} /> {appt.date}
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <FaClock size={12} /> {appt.time}
                  </p>
                </div>

                {/* Payment */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Payment
                  </p>
                  <span
                    className={`text-sm px-2 py-0.5 rounded-full ${
                      appt.paymentStatus === "Paid"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {appt.paymentStatus}
                  </span>
                </div>

                {/* Status */}
                <div>
                  <p className="text-xs font-medium text-gray-500 uppercase">
                    Status
                  </p>
                  {/* --- START OF FIX: Styled Mobile Select --- */}
                  <select
                    value={appt.status}
                    onChange={(e) =>
                      handleStatusChange(appt._id, e.target.value)
                    }
                    className={`w-full text-sm font-medium p-2.5 rounded-lg border appearance-none focus:outline-none focus:ring-2
                      ${getStatusClasses(appt.status)}
                    `}
                    style={{
                      backgroundImage: customArrow,
                      backgroundPosition: "right 0.5rem center",
                      backgroundRepeat: "no-repeat",
                      backgroundSize: "1.5em 1.5em",
                      paddingRight: "2.5rem",
                    }}
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {/* --- END OF FIX --- */}
                </div>
              </div>
            ))}
          </div>

          {/* 2. Desktop Table View */}
          <div className="hidden md:block bg-white shadow-md rounded-lg overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Patient
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Payment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {appointments.map((appt) => (
                  <tr key={appt._id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {appt.patientName}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <FaUser size={12} /> {appt.patientPhone}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900 flex items-center gap-1">
                        <FaCalendarAlt size={12} /> {appt.date}
                      </div>
                      <div className="text-sm text-gray-500 flex items-center gap-1">
                        <FaClock size={12} /> {appt.time}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`text-sm px-2 py-0.5 rounded-full ${
                          appt.paymentStatus === "Paid"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {appt.paymentStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {/* --- START OF FIX: Styled Desktop Select --- */}
                      <select
                        value={appt.status}
                        onChange={(e) =>
                          handleStatusChange(appt._id, e.target.value)
                        }
                        className={`text-sm font-medium p-2 rounded-lg border appearance-none focus:outline-none focus:ring-2
                          ${getStatusClasses(appt.status)}
                        `}
                        style={{
                          backgroundImage: customArrow,
                          backgroundPosition: "right 0.5rem center",
                          backgroundRepeat: "no-repeat",
                          backgroundSize: "1.5em 1.5em",
                          paddingRight: "2.5rem",
                        }}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                      {/* --- END OF FIX --- */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
