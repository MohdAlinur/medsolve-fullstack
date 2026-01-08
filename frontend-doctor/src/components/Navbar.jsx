// frontend-doctor/src/components/Navbar.jsx
import React, { useContext, useState } from "react"; // --- FIX: Import useState ---
import { Link, useNavigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";
import { LayoutDashboard, User, LogOut, Menu, X } from "lucide-react"; // --- FIX: Import Menu/X ---

const Navbar = () => {
  const navigate = useNavigate();
  const { doctor, logout } = useContext(DoctorContext);
  const [showMenu, setShowMenu] = useState(false); // --- FIX: Add state for mobile menu ---

  const handleLogout = () => {
    logout();
    setShowMenu(false); // --- FIX: Close menu on logout ---
    navigate("/login");
  };

  const profilePic =
    doctor?.image || "https://placehold.co/40x40/1ABC9C/FFFFFF?text=D";
  const doctorName = doctor?.name || "Doctor";
  const doctorSpecialty = doctor?.speciality || "Portal";

  return (
    // --- FIX: Add 'relative' for menu positioning ---
    <header className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-10">
      <Link
        to="/"
        className="text-2xl font-bold text-primary whitespace-nowrap"
      >
        MedSolve {/* --- FIX: Hide 'Doctor Portal' span on small screens --- */}
        <span className="text-gray-600 font-medium hidden sm:inline">
          Doctor Portal
        </span>
      </Link>

      {/* --- FIX: Hide desktop nav on small screens --- */}
      <nav className="hidden md:flex items-center gap-6">
        <Link
          to="/"
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition"
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>
        <Link
          to="/profile"
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition"
        >
          <User size={20} />
          <span>Profile</span>
        </Link>
      </nav>

      {/* --- FIX: Hide desktop user info on small screens --- */}
      <div className="hidden md:flex items-center gap-4">
        <div className="flex items-center gap-3">
          <img
            src={profilePic}
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover border-2 border-primary"
          />
          <div className="text-sm">
            <p className="font-semibold text-gray-800">{doctorName}</p>
            <p className="text-gray-500">{doctorSpecialty}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="text-gray-500 hover:text-red-600 transition"
          title="Logout"
        >
          <LogOut size={22} />
        </button>
      </div>

      {/* --- START OF FIX: Mobile Menu Button --- */}
      <div className="flex md:hidden items-center">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* --- END OF FIX: Mobile Menu Button --- */}

      {/* --- START OF FIX: Mobile Dropdown Menu --- */}
      {showMenu && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-lg z-20 animate-slideDown">
          <ul className="flex flex-col gap-2 p-4 font-medium text-gray-700">
            {/* Profile Info */}
            <li className="flex items-center gap-3 py-2 px-3 mb-2 border-b pb-4">
              <img
                src={profilePic}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-primary"
              />
              <div className="text-sm">
                <p className="font-semibold text-gray-800">{doctorName}</p>
                <p className="text-gray-500">{doctorSpecialty}</p>
              </div>
            </li>

            {/* Nav Links */}
            <Link to="/">
              <li
                className="flex items-center gap-3 py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                <LayoutDashboard size={20} />
                <span>Dashboard</span>
              </li>
            </Link>
            <Link to="/profile">
              <li
                className="flex items-center gap-3 py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                <User size={20} />
                <span>Profile</span>
              </li>
            </Link>

            <hr className="border-t border-gray-200 my-2" />

            {/* Logout Button */}
            <li
              onClick={handleLogout}
              className="flex items-center gap-3 py-2 px-3 text-red-600 hover:bg-red-50 rounded cursor-pointer"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </li>
          </ul>
        </div>
      )}
      {/* --- END OF FIX: Mobile Dropdown Menu --- */}
    </header>
  );
};

export default Navbar;
