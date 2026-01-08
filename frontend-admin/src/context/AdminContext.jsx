// frontend-admin/src/context/AdminContext.jsx
import React, { createContext, useState, useEffect } from "react";
import axios from "axios"; // Import axios

export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {
  // Token state
  const [aToken, setAToken] = useState(localStorage.getItem("aToken") || "");

  // --- FIX: Add state to hold admin's email ---
  const [adminEmail, setAdminEmail] = useState("");

  // Sidebar expansion state
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

  // Backend URL
  const backendUrl = "http://localhost:4000";

  // --- FIX: Update useEffect to fetch profile ---
  useEffect(() => {
    const fetchAdminProfile = async (token) => {
      try {
        const response = await axios.get(`${backendUrl}/api/admin/profile`, {
          headers: { aToken: token },
        });
        if (response.data.success) {
          setAdminEmail(response.data.data.email);
        } else {
          // Handle bad token
          localStorage.removeItem("aToken");
          setAToken("");
        }
      } catch (error) {
        console.error("Failed to fetch admin profile", error);
        localStorage.removeItem("aToken");
        setAToken("");
      }
    };

    if (aToken) {
      localStorage.setItem("aToken", aToken);
      fetchAdminProfile(aToken); // Fetch profile when token is available
    } else {
      localStorage.removeItem("aToken");
      setAdminEmail(""); // Clear email if no token
    }
  }, [aToken]);

  return (
    <AdminContext.Provider
      value={{
        aToken,
        setAToken,
        backendUrl,
        isSidebarExpanded,
        setIsSidebarExpanded,
        adminEmail, // --- FIX: Pass email to context
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
