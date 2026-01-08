// frontend-admin/src/components/AdminNavbar.jsx
import React, { useContext } from "react"; // <-- FIX: Import useContext
import { useNavigate } from "react-router-dom";
import { FaSearch, FaBell, FaUserCog } from "react-icons/fa";
import { AdminContext } from "../context/AdminContext"; // <-- FIX: Import AdminContext

const AdminNavbar = () => {
  const navigate = useNavigate();
  // --- FIX: Get adminEmail from context ---
  const { adminEmail } = useContext(AdminContext);

  // --- FIX: Create a dynamic placeholder image ---
  const placeholderLetter = adminEmail ? adminEmail[0].toUpperCase() : "A";
  const placeholderProfilePic = `https://placehold.co/40x40/1ABC9C/FFFFFF?text=${placeholderLetter}`;

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-20">
      <h2 className="text-xl font-semibold text-teal-700">Dashboard</h2>

      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-100 pl-10 pr-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <FaSearch
            className="absolute left-3 top-2.5 text-gray-400"
            size={14}
          />
        </div>

        {/* Notification Icon */}
        <div className="relative">
          <FaBell className="text-teal-600 cursor-pointer" size={20} />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
            3
          </span>
        </div>

        {/* Admin Avatar with Dropdown */}
        {/* --- FIX: Added tabIndex and group-focus-within --- */}
        <div
          className="relative group outline-none"
          tabIndex="0" // Makes the div focusable
        >
          <img
            src={placeholderProfilePic}
            alt="Admin"
            className="w-10 h-10 rounded-full border-2 border-teal-500 object-cover cursor-pointer"
          />
          {/* --- FIX: Added 'group-focus-within:block' to keep menu open --- */}
          <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 hidden group-hover:block group-focus-within:block">
            <button
              // This onClick makes the link work
              onClick={() => navigate("/dashboard/profile")}
              className="flex items-center gap-3 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <FaUserCog />
              My Profile
            </button>
            {/* You can add a Logout button here later */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
