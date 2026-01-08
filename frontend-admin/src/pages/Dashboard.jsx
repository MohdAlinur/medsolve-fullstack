// admin/src/pages/Dashboard.jsx
import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import AdminNavbar from "../components/AdminNavbar";
import Doctors from "./Doctors";
import Appointments from "./Appointments";
import AddDoctor from "./AddDoctor";
import Overview from "./Overview";
import AdminProfile from "./AdminProfile";
import { AdminContext } from "../context/AdminContext";

const Dashboard = () => {
  const { isSidebarExpanded } = useContext(AdminContext) || {};

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      {/* Main content area */}
      <div
        className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out
          ${
            isSidebarExpanded
              ? "ml-64 w-[calc(100%-16rem)]" // Full width minus expanded sidebar
              : "ml-20 w-[calc(100%-5rem)]" // Full width minus collapsed sidebar
          }
        `}
      >
        <AdminNavbar />
        {/* Scrollable main content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">
          <Routes>
            <Route index element={<Overview />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="add-doctor" element={<AddDoctor />} />
            <Route path="profile" element={<AdminProfile />} />
            {/* Fallback route for any unknown /dashboard/ paths */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
