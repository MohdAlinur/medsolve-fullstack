import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const [filterDoc, setFilterDoc] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const formattedSpeciality = speciality ? speciality.replace(/-/g, " ") : "";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favoriteDoctors")) || [];
    setFavorites(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("favoriteDoctors", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (doctorId) => {
    setFavorites((prev) =>
      prev.includes(doctorId)
        ? prev.filter((id) => id !== doctorId)
        : [...prev, doctorId]
    );
  };

  const applyFilter = () => {
    if (!doctors) return;
    let filtered = doctors;

    if (activeCategory) {
      filtered = filtered.filter(
        (doc) =>
          doc.speciality.toLowerCase().trim() ===
          activeCategory.toLowerCase().trim()
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.speciality.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilterDoc(filtered);
  };

  useEffect(() => {
    if (speciality) {
      setActiveCategory(formattedSpeciality);
    } else {
      setActiveCategory("");
    }
  }, [speciality]);

  useEffect(() => {
    applyFilter();
  }, [activeCategory, searchTerm, doctors]);

  const categories = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist",
  ];

  const handleCategoryClick = (spec) => {
    if (activeCategory.toLowerCase() === spec.toLowerCase()) {
      setActiveCategory("");
      navigate("/doctors");
    } else {
      setActiveCategory(spec);
      navigate(`/doctors/${spec.toLowerCase().replace(/\s+/g, "-")}`);
    }
    setShowFilterDropdown(false);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-start items-center gap-8 md:gap-12 my-16 text-gray-900 md:mx-10 max-w-7xl mx-auto px-4">
      {/* Sidebar */}
      <div className="w-full md:w-1/4 lg:w-1/5 flex flex-col items-center md:items-start">
        <h2 className="text-center md:text-left font-medium text-gray-700 mb-4">
          Browse through the doctors specialist.
        </h2>

        {/* 🔽 Dropdown for small screens */}
        <div className="relative w-full md:hidden mb-6">
          <button
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            className="w-full flex justify-between items-center py-2 px-4 border border-gray-300 rounded-full bg-white shadow-sm hover:bg-gray-50 transition"
          >
            <span className="text-gray-700 text-sm">
              {activeCategory ? activeCategory : "Filter by specialty"}
            </span>
            <ChevronDown
              size={18}
              className={`transition-transform ${
                showFilterDropdown ? "rotate-180" : ""
              }`}
            />
          </button>

          {showFilterDropdown && (
            <div className="absolute z-20 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
              {categories.map((spec) => (
                <button
                  key={spec}
                  onClick={() => handleCategoryClick(spec)}
                  className={`block w-full text-left px-4 py-2 text-sm transition ${
                    activeCategory.toLowerCase() === spec.toLowerCase()
                      ? "bg-teal-100 text-teal-700 font-medium"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 🧩 Regular buttons for md+ screens */}
        <div className="hidden md:flex md:flex-col flex-wrap justify-center gap-3 w-full">
          {categories.map((spec) => (
            <button
              key={spec}
              onClick={() => handleCategoryClick(spec)}
              className={`w-full py-2 px-3 border rounded-lg text-sm transition-all ${
                activeCategory.toLowerCase() === spec.toLowerCase()
                  ? "bg-teal-100 border-teal-400 text-teal-700 font-medium"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>

      {/* Main Section */}
      <div className="flex-1 w-full text-center md:text-left">
        <h1 className="text-3xl font-semibold mb-2 capitalize text-gray-800">
          {activeCategory
            ? `${activeCategory} Experts`
            : "All Available Doctors"}
        </h1>

        {/* 🔍 Search Bar */}
        <div className="flex justify-center md:justify-start mb-6 mt-3">
          <input
            type="text"
            placeholder="Search by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-2/3 md:w-1/2 lg:w-1/3 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
        </div>

        <p className="text-sm text-gray-600 mb-8">
          Showing {filterDoc.length} doctors.
        </p>

        {/* 🧍‍♂️ Doctor Grid with Animation */}
        <AnimatePresence mode="wait">
          {filterDoc.length > 0 ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            >
              {filterDoc.map((item, index) => {
                const isFavorite = favorites.includes(item._id);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="relative rounded-xl overflow-hidden cursor-pointer bg-teal-50/50 hover:shadow-xl transition-all duration-300"
                  >
                    {/* ❤️ Favorite Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item._id);
                      }}
                      className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-sm hover:bg-white transition"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill={isFavorite ? "currentColor" : "none"}
                        className={`${
                          isFavorite ? "text-teal-500" : "text-gray-500"
                        } transition-colors`}
                      >
                        <path
                          d="M5 7.8C5 6.11984 5 5.27976 5.32698 4.63803C5.6146 4.07354 6.07354 3.6146 6.63803 3.32698C7.27976 3 8.11984 3 9.8 3H14.2C15.8802 3 16.7202 3 17.362 3.32698C17.9265 3.6146 18.3854 4.07354 18.673 4.63803C19 5.27976 19 6.11984 19 7.8V21L12 17L5 21V7.8Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    {/* 🖼️ Doctor Image */}
                    <div
                      className="w-full aspect-[3/4] overflow-hidden"
                      onClick={() => navigate(`/appointment/${item._id}`)}
                    >
                      <img
                        className="w-full h-full object-cover"
                        src={item.image}
                        alt={item.name}
                      />
                    </div>

                    <div
                      className="p-4 text-left"
                      onClick={() => navigate(`/appointment/${item._id}`)}
                    >
                      <div className="flex items-center gap-2 text-sm text-teal-600 mb-2">
                        <p className="w-2 h-2 bg-teal-600 rounded-full"></p>
                        <p>Available</p>
                      </div>
                      <p className="font-semibold text-gray-800 text-base">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500">{item.speciality}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            // ✨ Clean Empty State — No Image/Icon
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-20 px-6 rounded-3xl bg-gradient-to-b from-teal-50 to-white shadow-inner text-gray-700"
            >
              <h2 className="text-2xl font-semibold text-teal-700 mb-2">
                No doctors found in this category
              </h2>
              <p className="text-gray-500 mb-4 text-sm text-center max-w-sm">
                Try exploring other specialties or search again to find the
                right expert for your care.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("");
                  setSearchTerm("");
                  navigate("/doctors");
                }}
                className="mt-2 py-2 px-6 rounded-full bg-teal-500 text-white font-medium shadow-md hover:bg-teal-600 transition"
              >
                Show All Doctors
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Doctors;
