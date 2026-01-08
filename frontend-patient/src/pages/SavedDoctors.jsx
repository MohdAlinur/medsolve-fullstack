import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BookmarkCheck } from "lucide-react";
import { AppContext } from "../context/AppContext";
import { motion, AnimatePresence } from "framer-motion";

const SavedDoctors = () => {
  const { doctors } = useContext(AppContext);
  const [favorites, setFavorites] = useState([]);
  const [savedDoctors, setSavedDoctors] = useState([]);
  const navigate = useNavigate();

  // ✅ Load saved favorites
  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem("favoriteDoctors")) || [];
    setFavorites(savedIds);
  }, []);

  // ✅ Match IDs with actual doctor objects
  useEffect(() => {
    if (doctors && favorites.length > 0) {
      const matched = doctors.filter((doc) => favorites.includes(doc._id));
      setSavedDoctors(matched);
    } else {
      setSavedDoctors([]);
    }
  }, [doctors, favorites]);

  // ✅ Remove doctor from favorites
  const removeFavorite = (doctorId) => {
    const updated = favorites.filter((id) => id !== doctorId);
    setFavorites(updated);
    localStorage.setItem("favoriteDoctors", JSON.stringify(updated));
  };

  return (
    <div className="flex flex-col md:flex-row md:items-start items-center gap-8 md:gap-12 my-16 text-gray-900 md:mx-10 max-w-7xl mx-auto px-4">
      {/* Sidebar Placeholder for alignment */}
      <div className="hidden md:block w-full md:w-1/4 lg:w-1/5"></div>

      {/* Main Section */}
      <div className="flex-1 w-full text-center md:text-left">
        <h1 className="text-3xl font-semibold mb-2 capitalize">
          Saved Doctors
        </h1>
        <p className="text-sm text-gray-600 mb-8">
          You have saved {savedDoctors.length} doctors.
        </p>

        <AnimatePresence mode="wait">
          {savedDoctors.length > 0 ? (
            <motion.div
              key="saved-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full"
            >
              {savedDoctors.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="relative rounded-xl overflow-hidden cursor-pointer bg-green-50/50 hover:shadow-xl transition-all duration-300"
                >
                  {/* 🔖 Indigo Bookmark Tag */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFavorite(item._id);
                    }}
                    className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-sm hover:bg-white transition"
                  >
                    <BookmarkCheck
                      size={20}
                      className="text-accent fill-accent"
                    />
                  </button>

                  <img
                    className="w-full h-48 object-cover"
                    src={item.image}
                    alt={item.name}
                    onClick={() => navigate(`/appointment/${item._id}`)}
                  />

                  <div
                    className="p-4 text-left"
                    onClick={() => navigate(`/appointment/${item._id}`)}
                  >
                    <div className="flex items-center gap-2 text-sm text-green-600 mb-2">
                      <p className="w-2 h-2 bg-green-600 rounded-full"></p>
                      <p>Available</p>
                    </div>
                    <p className="font-semibold text-gray-800 text-base">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">{item.speciality}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            // 🧠 Empty State
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-20 text-gray-700"
            >
              <div className="w-24 h-24 text-teal-400 mb-6">
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 7.8C5 6.11984 5 5.27976 5.32698 4.63803C5.6146 4.07354 6.07354 3.6146 6.63803 3.32698C7.27976 3 8.11984 3 9.8 3H14.2C15.8802 3 16.7202 3 17.362 3.32698C17.9265 3.6146 18.3854 4.07354 18.673 4.63803C19 5.27976 19 6.11984 19 7.8V21L12 17L5 21V7.8Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2 className="text-2xl font-medium mb-2">
                You haven’t saved any doctors yet.
              </h2>
              <button
                onClick={() => navigate("/doctors")}
                className="mt-3 py-2 px-6 rounded-full bg-teal-100 text-teal-800 hover:bg-teal-200 transition-colors"
              >
                Browse Doctors
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SavedDoctors;
