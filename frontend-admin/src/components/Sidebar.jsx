// frontend-admin/src/components/Sidebar.jsx
import React, { useContext } from "react";
import { NavLink, Link } from "react-router-dom"; // <-- FIX: Import Link
import { AdminContext } from "../context/AdminContext";
import {
  FaHome,
  FaUserMd,
  FaCalendarCheck,
  FaPlusCircle,
  FaSignOutAlt,
  FaUserCog,
} from "react-icons/fa";

const Sidebar = () => {
  // Get the real logout function from context
  const {
    isSidebarExpanded,
    setIsSidebarExpanded,
    setAToken,
  } = useContext(AdminContext) || {}; // <-- FIX: Get setAToken for logout

  const handleLogout = () => {
    // --- FIX: Implement the logout logic ---
    if (setAToken) {
      setAToken(""); // Clear the token
    }
  };

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Doctors", icon: <FaUserMd />, path: "/dashboard/doctors" },
    {
      name: "Appointments",
      icon: <FaCalendarCheck />,
      path: "/dashboard/appointments",
    },
    {
      name: "Add Doctor",
      icon: <FaPlusCircle />,
      path: "/dashboard/add-doctor",
    },
    {
      name: "Profile",
      icon: <FaUserCog />,
      path: "/dashboard/profile",
    },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-screen bg-teal-700 text-white flex flex-col transition-all duration-300 ease-in-out z-30
      ${isSidebarExpanded ? "w-64" : "w-20"}`}
      onMouseEnter={() => setIsSidebarExpanded && setIsSidebarExpanded(true)}
      onMouseLeave={() => setIsSidebarExpanded && setIsSidebarExpanded(false)}
    >
      {/* --- FIX: Wrap title in a Link component --- */}
      <Link
        to="/dashboard"
        className="flex items-center justify-center h-16 border-b border-teal-600 hover:bg-teal-600 transition-colors"
      >
        <h1 className="font-bold text-white text-2xl">
          {isSidebarExpanded ? "MedSolve" : "M"}
        </h1>
      </Link>

      <nav className="flex-1 mt-6 space-y-1">
        {menuItems.map(({ name, icon, path }) => (
          <NavLink
            key={name}
            to={path}
            end={path === "/dashboard"}
            className={({ isActive }) =>
              `flex items-center gap-3 mx-2 px-3 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? "bg-white text-teal-700 font-semibold"
                  : "text-white hover:bg-teal-600"
              }`
            }
          >
            <span className="text-xl">{icon}</span>
            {isSidebarExpanded && <span>{name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-teal-600 p-4">
        <button
          onClick={handleLogout} // This will now work
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-white hover:bg-red-600 transition-colors duration-200"
        >
          <FaSignOutAlt className="text-xl" />
          {isSidebarExpanded && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
