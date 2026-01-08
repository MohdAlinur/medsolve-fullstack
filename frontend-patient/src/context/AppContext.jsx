// frontend-patient/src/context/AppContext.jsx
import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const backendUrl = "http://localhost:4000";
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Auth State
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Load user data if token exists
  useEffect(() => {
    const loadUserData = async () => {
      if (token) {
        try {
          // Fetch user profile to verify token and get data
          const response = await axios.get(`${backendUrl}/api/user/profile`, {
            headers: { token },
          });
          if (response.data.success) {
            setUser(response.data.data);
          } else {
            // Token is invalid
            logout();
          }
        } catch (error) {
          logout();
        }
      }
    };
    loadUserData();
  }, [token]);

  // Fetch doctors list
  const fetchDoctorsList = async () => {
    setLoading(true);
    try {
      // Use the new public API route
      const response = await axios.get(`${backendUrl}/api/doctors/list`);

      if (response.data.success) {
        setDoctors(response.data.data);
      } else {
        console.error("Failed to fetch public doctor list");
      }
    } catch (error) {
      console.error("Error fetching doctor list:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDoctorsList();
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${backendUrl}/api/user/login`, {
        email,
        password,
      });
      if (response.data.success) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("token", response.data.token);
        toast.success("Login Successful!");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Login failed. Server error.");
    }
  };

  // Register function
  const register = async (name, email, password) => {
    try {
      const response = await axios.post(`${backendUrl}/api/user/register`, {
        name,
        email,
        password,
      });
      if (response.data.success) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("token", response.data.token);
        toast.success("Registration Successful!");
        navigate("/");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error("Registration failed. Server error.");
    }
  };

  // Logout function
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
    toast.info("Logged out.");
    navigate("/");
  };

  const value = {
    doctors,
    loading, // Pass loading state
    backendUrl,
    token,
    setToken,
    user,
    setUser,
    login,
    register,
    logout,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
