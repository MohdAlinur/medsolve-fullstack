// frontend-doctor/src/context/DoctorContext.jsx
import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
  const backendUrl = "http://localhost:4000";
  const [dToken, setDToken] = useState(localStorage.getItem("dToken"));
  const [doctor, setDoctor] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDoctorData = async () => {
      if (dToken) {
        try {
          const response = await axios.get(`${backendUrl}/api/doctor/profile`, {
            headers: { dToken },
          });
          if (response.data.success) {
            setDoctor(response.data.data);
          } else {
            logout();
          }
        } catch (error) {
          logout();
        }
      }
    };

    // --- FIX: Only load if doctor isn't already in state ---
    // This prevents overwriting profile updates with old data
    if (dToken && !doctor) {
      loadDoctorData();
    }
  }, [dToken, doctor]); // Add doctor as dependency

  const login = async (email, password) => {
    try {
      const response = await axios.post(`${backendUrl}/api/doctor/login`, {
        email,
        password,
      });
      if (response.data.success) {
        setDToken(response.data.token);
        // --- FIX: Store the *full* doctor object from the response ---
        setDoctor(response.data.doctor);
        localStorage.setItem("dToken", response.data.token);
        toast.success("Login Successful!");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Login failed. Server error.");
    }
  };

  const logout = () => {
    setDToken(null);
    setDoctor(null);
    localStorage.removeItem("dToken");
    toast.info("Logged out.");
    navigate("/login");
  };

  const contextValue = {
    backendUrl,
    dToken,
    setDToken,
    doctor,
    setDoctor, // <-- FIX: Expose setDoctor
    login,
    logout,
  };

  return (
    <DoctorContext.Provider value={contextValue}>
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
