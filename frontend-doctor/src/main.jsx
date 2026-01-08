import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import DoctorContextProvider from "./context/DoctorContext.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <DoctorContextProvider>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        theme="colored"
      />
      <App />
    </DoctorContextProvider>
  </BrowserRouter>
);
