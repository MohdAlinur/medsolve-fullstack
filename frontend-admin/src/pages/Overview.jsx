// admin/src/pages/Overview.jsx
import React, { useContext, useState, useEffect } from "react";
import { AdminContext } from "../context/AdminContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FaUserDoctor, FaCalendarCheck } from "react-icons/fa6";
import { FaUsers } from "react-icons/fa";

const Overview = () => {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [stats, setStats] = useState({
    doctors: 0,
    appointments: 0,
    patients: 0,
  });
  const [recentDoctors, setRecentDoctors] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      if (!aToken) return;
      setLoadingStats(true);
      try {
        const response = await axios.get(`${backendUrl}/api/admin/stats`, {
          headers: { aToken },
        });
        if (response.data.success) {
          setStats(response.data.data);
        } else {
          toast.error("Failed to fetch stats");
        }
      } catch (error) {
        toast.error("Error fetching stats");
      }
      setLoadingStats(false);
    };

    const fetchRecentDoctors = async () => {
      if (!aToken) return;
      setLoadingDoctors(true);
      try {
        const response = await axios.get(`${backendUrl}/api/admin/list`, {
          headers: { aToken },
        });
        if (response.data.success) {
          setRecentDoctors(response.data.data.slice(-6).reverse());
        } else {
          console.error("Failed to fetch recent doctors");
        }
      } catch (error) {
        console.error("Error fetching recent doctors", error);
      }
      setLoadingDoctors(false);
    };

    fetchStats();
    fetchRecentDoctors();
  }, [backendUrl, aToken]);

  const statsCards = [
    {
      title: "Total Doctors",
      value: stats.doctors,
      icon: <FaUserDoctor size={32} className="text-teal-600" />,
    },
    {
      title: "Total Appointments",
      value: stats.appointments,
      icon: <FaCalendarCheck size={32} className="text-teal-600" />,
    },
    {
      title: "Total Patients",
      value: stats.patients,
      icon: <FaUsers size={32} className="text-teal-600" />,
    },
  ];

  return (
    // This container ensures content doesn't stretch too wide
    <div className="max-w-7xl mx-auto">
      <h2 className="text-2xl font-semibold text-teal-700 mb-6">
        Welcome back, Admin!
      </h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {statsCards.map((stat) => (
          <div
            key={stat.title}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex items-center justify-between"
          >
            <div>
              <h3 className="text-gray-500 mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-teal-600">
                {loadingStats ? "..." : stat.value}
              </p>
            </div>
            {stat.icon}
          </div>
        ))}
      </div>

      {/* Doctors List */}
      <section>
        <h3 className="text-xl font-semibold text-teal-700 mb-4">
          Recently Added Doctors
        </h3>
        {loadingDoctors ? (
          <p className="text-gray-500">Loading recent doctors...</p>
        ) : recentDoctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentDoctors.map((doc) => (
              <div
                key={doc._id}
                className="bg-white rounded-xl shadow hover:shadow-md p-5 flex flex-col items-center transition"
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-24 h-24 rounded-full mb-4 border-4 border-teal-100 object-cover"
                />
                <h4 className="text-lg font-semibold text-teal-700">
                  {doc.name}
                </h4>
                <p className="text-sm text-gray-500">{doc.speciality}</p>
                <p className="text-sm text-gray-400 mt-1">{doc.experience}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No doctors have been added yet.</p>
        )}
      </section>
    </div>
  );
};

export default Overview;
