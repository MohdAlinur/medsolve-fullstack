import React, { useState, useEffect, useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaCalendarAlt,
  FaUser,
  FaClock,
  FaDollarSign,
  FaCheck,
  FaTimes,
} from "react-icons/fa";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { backendUrl, aToken } = useContext(AdminContext);

  const fetchAppointments = async () => {
    if (!aToken) return;
    setLoading(true);
    try {
      const response = await axios.get(`${backendUrl}/api/appointment/list`, {
        headers: { aToken },
      });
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
  }, [aToken]);

  const handleStatusChange = async (id, status, paymentStatus) => {
    let updateData = { id };
    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;

    try {
      const response = await axios.post(
        `${backendUrl}/api/appointment/update-status`,
        updateData,
        { headers: { aToken } }
      );
      if (response.data.success) {
        toast.success(response.data.message);
        fetchAppointments(); // Refresh the list
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Error updating status");
    }
  };

  const statusOptions = ["Pending", "Confirmed", "Completed", "Cancelled"];
  const paymentOptions = ["Pending", "Paid"];

  return (
    <div className="max-w-7xl mx-auto text-gray-800">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
        <FaCalendarAlt /> Manage Appointments
      </h2>
      {loading ? (
        <p>Loading appointments...</p>
      ) : (
        <div className="bg-white shadow-md rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Doctor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fees
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Appt. Status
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
                    <div className="text-sm text-gray-500">
                      {appt.patientEmail}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {appt.doctorName}
                    </div>
                    <div className="text-sm text-gray-500">
                      {appt.speciality}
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
                    <span className="text-sm font-semibold text-gray-900">
                      ${appt.fees}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={appt.paymentStatus}
                      onChange={(e) =>
                        handleStatusChange(appt._id, null, e.target.value)
                      }
                      className={`text-xs p-1 rounded ${
                        appt.paymentStatus === "Paid"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {paymentOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={appt.status}
                      onChange={(e) =>
                        handleStatusChange(appt._id, e.target.value, null)
                      }
                      className={`text-xs p-1 rounded ${
                        appt.status === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : appt.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : appt.status === "Completed"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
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

export default Appointments;
