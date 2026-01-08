import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AdminContext } from "../context/AdminContext";

const ProtectedRoute = ({ children }) => {
  const { aToken } = useContext(AdminContext);
  const token = aToken || localStorage.getItem("aToken");

  // If no token, send back to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
