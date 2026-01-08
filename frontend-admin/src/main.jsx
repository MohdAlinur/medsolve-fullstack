// admin/src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import AdminContextProvider from "./context/AdminContext.jsx";
import { ToastContainer } from "react-toastify"; // Import
import "react-toastify/dist/ReactToastify.css"; // Import css

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AdminContextProvider>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        theme="colored"
      />
      <App />
    </AdminContextProvider>
  </BrowserRouter>
);
