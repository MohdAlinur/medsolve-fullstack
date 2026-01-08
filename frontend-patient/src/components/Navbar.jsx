// frontend-patient/src/components/Navbar.jsx
import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { Bookmark, Menu, X, User, LogOut, Calendar } from "lucide-react"; // Added icons
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = React.useState(false);
  // Get real auth data from context
  const { token, user, logout } = useContext(AppContext);

  const handleLogout = () => {
    logout();
    setShowMenu(false);
  };

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 px-4 relative bg-white">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        className="w-44 cursor-pointer"
        src={assets.logo}
        alt="MedSolve Logo"
      />

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-5 font-medium">
        <NavLink to={"/"} end>
          {({ isActive }) => (
            <li
              className={`py-1 ${
                isActive ? "text-primary" : "text-gray-700 hover:text-primary"
              }`}
            >
              Home
              <hr
                className={`border-none outline-none h-0.5 bg-primary w-3/5 m-auto ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </li>
          )}
        </NavLink>
        <NavLink to={"/doctors"}>
          {({ isActive }) => (
            <li
              className={`py-1 ${
                isActive ? "text-primary" : "text-gray-700 hover:text-primary"
              }`}
            >
              Doctors
              <hr
                className={`border-none outline-none h-0.5 bg-primary w-3/5 m-auto ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </li>
          )}
        </NavLink>
        <NavLink to={"/about"}>
          {({ isActive }) => (
            <li
              className={`py-1 ${
                isActive ? "text-primary" : "text-gray-700 hover:text-primary"
              }`}
            >
              About
              <hr
                className={`border-none outline-none h-0.5 bg-primary w-3/5 m-auto ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </li>
          )}
        </NavLink>
        <NavLink to={"/contact"}>
          {({ isActive }) => (
            <li
              className={`py-1 ${
                isActive ? "text-primary" : "text-gray-700 hover:text-primary"
              }`}
            >
              Contact
              <hr
                className={`border-none outline-none h-0.5 bg-primary w-3/5 m-auto ${
                  isActive ? "block" : "hidden"
                }`}
              />
            </li>
          )}
        </NavLink>
        <NavLink to={"/saved"}>
          {({ isActive }) => (
            <li
              className={`flex items-center gap-1 py-1 transition ${
                isActive ? "text-primary" : "text-gray-700 hover:text-primary"
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Saved</span>
            </li>
          )}
        </NavLink>
      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition"
          onClick={() => setShowMenu(!showMenu)}
          aria-label="Toggle menu"
        >
          {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* User/Auth Section */}
        {token ? (
          // --- FIX: Added 'group' and 'outline-none' ---
          <div
            className="hidden md:flex items-center gap-2 cursor-pointer group relative outline-none"
            tabIndex="0" // Makes the div focusable
          >
            <img
              className="w-8 h-8 rounded-full object-cover"
              // --- FIX: Use user's actual image, fallback to placeholder ---
              src={user?.image || assets.profile_pic}
              alt="Profile"
            />
            {/* Display user's first name */}
            <span className="font-medium text-gray-700">
              {user?.name?.split(" ")[0]}
            </span>
            <img className="w-2.5" src={assets.dropdown_icon} alt="" />
            {/* --- FIX: Added 'group-focus-within:block' to keep menu open --- */}
            <div className="absolute top-full right-0 mt-2 min-w-48 bg-white rounded-md shadow-lg py-2 z-20 hidden group-hover:block group-focus-within:block animate-slideDown">
              <p
                onClick={() => navigate("/my-profile")}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 cursor-pointer"
              >
                <User size={16} /> My Profile
              </p>
              <p
                onClick={() => navigate("/my-appointments")}
                className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-teal-50 cursor-pointer"
              >
                <Calendar size={16} /> My Appointments
              </p>
              <hr className="my-1 border-t border-gray-100" />
              <p
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut size={16} /> Logout
              </p>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block hover:bg-teal-600 transition"
          >
            Login
          </button>
        )}
      </div>

      {/* --- FIX: This is the corrected Mobile Dropdown Menu --- */}
      {showMenu && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-200 shadow-lg z-20 animate-slideDown">
          <ul className="flex flex-col gap-2 p-4 font-medium text-gray-700">
            <NavLink to={"/"} end>
              <li
                className="py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                Home
              </li>
            </NavLink>

            {/* --- START OF FIX --- */}
            <NavLink to={"/doctors"}>
              <li
                className="py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                Doctors
              </li>
            </NavLink>
            <NavLink to={"/about"}>
              <li
                className="py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                About
              </li>
            </NavLink>
            <NavLink to={"/contact"}>
              <li
                className="py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                Contact
              </li>
            </NavLink>
            <NavLink to={"/saved"}>
              <li
                className="flex items-center gap-2 py-2 px-3 rounded hover:bg-teal-50"
                onClick={() => setShowMenu(false)}
              >
                <Bookmark className="w-4 h-4" />
                <span>Saved</span>
              </li>
            </NavLink>
            {/* --- END OF FIX --- */}

            <hr className="border-t border-gray-200 my-2" />

            {token ? (
              <>
                <p
                  onClick={() => {
                    navigate("/my-profile");
                    setShowMenu(false);
                  }}
                  className="flex items-center gap-3 py-2 px-3 hover:bg-teal-50 rounded cursor-pointer"
                >
                  <img
                    className="w-6 h-6 rounded-full object-cover"
                    src={user?.image || assets.profile_pic}
                    alt="Profile"
                  />
                  My Profile
                </p>

                {/* --- START OF FIX --- */}
                <p
                  onClick={() => {
                    navigate("/my-appointments");
                    setShowMenu(false);
                  }}
                  className="flex items-center gap-3 py-2 px-3 hover:bg-teal-50 rounded cursor-pointer"
                >
                  <Calendar size={16} /> My Appointments
                </p>
                <p
                  onClick={handleLogout}
                  className="flex items-center gap-3 py-2 px-3 text-red-600 hover:bg-red-50 rounded cursor-pointer"
                >
                  <LogOut size={16} /> Logout
                </p>
                {/* --- END OF FIX --- */}
              </>
            ) : (
              <button
                onClick={() => {
                  navigate("/login");
                  setShowMenu(false);
                }}
                className="bg-primary text-white w-full py-2 rounded-full mt-2"
              >
                Login / Create Account
              </button>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
