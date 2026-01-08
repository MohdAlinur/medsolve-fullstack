// frontend/src/pages/Appointments.jsx
import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  CalendarDays,
  Clock,
  MapPin,
  GraduationCap,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Appointments = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [loading, setLoading] = useState(false);

  // Get user and token from context
  const { backendUrl, user, token } = useContext(AppContext);

  const [patientDetails, setPatientDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Pre-fill form with user data from context
  useEffect(() => {
    if (user) {
      setPatientDetails({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchDoctor = async () => {
      if (backendUrl && doctorId) {
        try {
          // Fetch from the public doctor route
          const response = await axios.get(
            `${backendUrl}/api/doctors/${doctorId}`
          );
          if (response.data.success) {
            setDoctor(response.data.data);
          } else {
            console.error(response.data.message);
            toast.error("Doctor not found");
            navigate("/doctors");
          }
        } catch (error) {
          console.error("Error fetching doctor:", error);
        }
      }
    };
    fetchDoctor();
  }, [backendUrl, doctorId, navigate]);

  const generateTimes = () => {
    const times = [];
    const start = new Date();
    start.setHours(8, 0, 0, 0);
    const end = new Date();
    end.setHours(22, 0, 0, 0);
    while (start <= end) {
      times.push(new Date(start));
      start.setMinutes(start.getMinutes() + 30);
    }
    return times;
  };
  const availableTimes = generateTimes();

  const handlePatientChange = (e) => {
    setPatientDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const date = selectedDate ? selectedDate.toLocaleDateString() : "";
    const time = selectedTime
      ? selectedTime.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";

    const appointmentData = {
      patientName: patientDetails.name,
      patientEmail: patientDetails.email,
      patientPhone: patientDetails.phone,
      doctorId: doctor._id,
      date,
      time,
      paymentMethod,
    };

    try {
      // Send token in header
      const response = await axios.post(
        `${backendUrl}/api/appointment/book`,
        appointmentData,
        { headers: { token } } // <-- This is the important auth part
      );
      if (response.data.success) {
        toast.success(response.data.message);
        setTimeout(() => {
          navigate("/my-appointments");
        }, 1500);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Booking failed. Please try again.");
    }
    setLoading(false);
  };

  if (!doctor) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-gray-700">
        <h2 className="text-xl font-semibold mb-3">Loading Doctor...</h2>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto my-16 p-6 md:p-8 bg-white rounded-2xl shadow-lg"
    >
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-semibold text-gray-800">
          Book Appointment
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full md:w-64 h-64 rounded-2xl object-cover shadow-md"
        />
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-1">
              {doctor.name}
            </h2>
            <p className="text-teal-600 font-medium mb-3">
              {doctor.speciality}
            </p>
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <GraduationCap size={18} /> <span>{doctor.degree}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <Clock size={18} /> <span>{doctor.experience} Experience</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <MapPin size={18} />
              <span>
                {doctor.address &&
                  `${doctor.address.line1}, ${doctor.address.line2}`}
              </span>
            </div>
          </div>
          <p className="mt-6 text-gray-600 leading-relaxed">{doctor.about}</p>
          <div className="mt-6">
            <p className="text-lg font-semibold text-gray-800">
              Consultation Fee:{" "}
              <span className="text-teal-600">${doctor.fees}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 border-t pt-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Book Your Slot
        </h3>
        <form onSubmit={handleBookingSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={patientDetails.name}
              onChange={handlePatientChange}
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={patientDetails.email}
              onChange={handlePatientChange}
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={patientDetails.phone}
              onChange={handlePatientChange}
              className="p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              required
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 flex-wrap">
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select date"
              minDate={new Date()}
              className="border border-teal-400 bg-teal-50 rounded-xl px-4 py-2 w-full sm:w-auto text-gray-800 focus:ring-2 focus:ring-teal-500 transition"
              calendarClassName="!bg-white !border-teal-200 !rounded-xl !shadow-lg"
              dayClassName={() => "!text-gray-800 hover:!bg-teal-100"}
              required
            />
            <DatePicker
              selected={selectedTime}
              onChange={(time) => setSelectedTime(time)}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={30}
              includeTimes={availableTimes}
              timeCaption="Time"
              dateFormat="h:mm aa"
              placeholderText="Select time"
              className="border border-teal-400 bg-teal-50 rounded-xl px-4 py-2 w-full sm:w-auto text-gray-800 focus:ring-2 focus:ring-teal-500 transition"
              calendarClassName="!bg-white !border-teal-200 !rounded-xl !shadow-lg"
              required
            />
            <div className="flex items-center gap-3 bg-teal-50 border border-teal-200 rounded-full p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  paymentMethod === "cash"
                    ? "bg-teal-500 text-white shadow-md"
                    : "bg-white text-teal-600 hover:bg-teal-100"
                }`}
              >
                Pay at Clinic
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  paymentMethod === "online"
                    ? "bg-teal-500 text-white shadow-md"
                    : "bg-white text-teal-600 hover:bg-teal-100"
                }`}
              >
                Pay Online
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || paymentMethod === "online"} // Disable if "Pay Online" is selected
            className="w-full md:w-1/2 bg-teal-500 text-white px-6 py-3 rounded-xl hover:bg-teal-600 transition shadow-md font-semibold disabled:bg-gray-400"
          >
            {loading
              ? "Booking..."
              : paymentMethod === "online"
              ? "Proceed to Pay (Disabled)"
              : "Book Now"}
          </button>
        </form>

        {paymentMethod === "online" && (
          <div className="mt-6 p-4 border border-teal-200 rounded-xl bg-teal-50 text-gray-700">
            <h4 className="font-semibold text-teal-700 mb-2">
              💳 Online Payment
            </h4>
            <p>
              Payment gateway integration is not yet available. Please select
              "Pay at Clinic" to complete your booking.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Appointments;
