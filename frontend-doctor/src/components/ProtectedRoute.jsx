import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { DoctorContext } from "../context/DoctorContext";

const ProtectedRoute = ({ children }) => {
  const { dToken } = useContext(DoctorContext);

  if (!dToken) {
    // If no dToken, send to doctor login page
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
