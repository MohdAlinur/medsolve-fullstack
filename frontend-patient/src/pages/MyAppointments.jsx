// frontend-patient/src/pages/MyAppointments.jsx
import React, { useEffect, useState, useContext, useCallback } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { CalendarDays, Clock, UserCircle, X } from "lucide-react"; // <-- FIX: Import X icon

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { backendUrl, token, user } = useContext(AppContext);

  // --- FIX: Extracted fetch logic into a useCallback ---
  const fetchMyAppointments = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await axios.get(
        `${backendUrl}/api/appointment/my-list`,
        { headers: { token } }
      );
      if (response.data.success) {
        setAppointments(response.data.data);
      } else {
        toast.error(response.data.message);
        setAppointments([]);
      }
    } catch (error) {
      toast.error("Error fetching appointments");
      setAppointments([]);
    }
    setLoading(false);
  }, [token, backendUrl]);

  // Initial fetch on component load
  useEffect(() => {
    window.scrollTo(0, 0);
    fetchMyAppointments();
  }, [fetchMyAppointments]);

  // --- FIX: Add handler for appointment cancellation ---
  const handleCancelAppointment = async (appointmentId) => {
    // Add a confirmation dialog
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/appointment/cancel-my-appointment`,
        { id: appointmentId }, // Send the appointment ID
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        fetchMyAppointments(); // Refresh the list
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("An error occurred while cancelling.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto my-10 px-4 min-h-[60vh]">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 pb-4 border-b border-teal-300">
        <h1 className="text-3xl font-extrabold text-gray-800 flex items-center gap-3">
          <CalendarDays className="w-8 h-8 text-teal-600" />
          My Appointments
        </h1>
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <UserCircle className="w-6 h-6 text-gray-600" />
          <span className="text-gray-700 font-medium">{user?.email}</span>
        </div>
      </div>

      {/* Appointment Cards */}
      {loading ? (
        <p className="text-center text-gray-500 mt-8">
          Loading appointments...
        </p>
      ) : appointments.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appointments.map((appt) => (
            <div
              key={appt._id} // Use appt._id
              className={`p-6 rounded-xl shadow-lg border transition-all duration-300 ${
                appt.status === "Cancelled"
                  ? "bg-gray-100 border-gray-300 opacity-70"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={appt.doctorImage}
                  alt={appt.doctorName}
                  className="w-20 h-20 object-cover rounded-full shadow-md"
                />
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {appt.doctorName}
                  </h2>
                  <p className="text-sm text-gray-500">{appt.speciality}</p>
                </div>
              </div>

              <div className="space-y-2 text-gray-600 mb-4">
                <p className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5 text-teal-600" />
                  <span>{appt.date}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-teal-600" />
                  <span>{appt.time}</span>
                </p>
              </div>

              <div className="flex justify-between items-center border-t pt-3">
                <span
                  className={`font-semibold capitalize px-3 py-1 rounded-full text-sm ${
                    appt.status === "Confirmed"
                      ? "bg-green-100 text-green-700"
                      : appt.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : appt.status === "Completed"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {appt.status}
                </span>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-gray-700">
                    ${appt.fees}
                    <span
                      className={`text-xs ml-1 ${
                        appt.paymentStatus === "Paid"
                          ? "text-green-600"
                          : "text-orange-500"
                      }`}
                    >
                      ({appt.paymentStatus})
                    </span>
                  </span>

                  {/* --- FIX: Add Cancel Button --- */}
                  {(appt.status === "Pending" ||
                    appt.status === "Confirmed") && (
                    <button
                      onClick={() => handleCancelAppointment(appt._id)}
                      className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 font-medium p-1 rounded hover:bg-red-100 transition"
                      title="Cancel Appointment"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-8">
          You don't have any appointments booked.
        </p>
      )}
    </div>
  );
};

export default MyAppointments;
