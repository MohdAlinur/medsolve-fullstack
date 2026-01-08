import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    // Main container with padding, background color, and structure
    <div className="md:mx-10 bg-teal-50 pt-16 mt-16 text-gray-800 rounded-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20">
        {/* Main Content Sections */}
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-16 pb-12">
          {/* -------------------- Left Section (Logo & Text) -------------------- */}
          <div className="md:w-1/3 flex flex-col gap-4">
            <img className="w-32" src={assets.logo} alt="Logo" />
            <p className="text-sm text-gray-600">
              Medsolve is dedicated to connecting you with verified healthcare
              professionals, making wellness accessible and hassle-free.
            </p>
          </div>

          {/* -------------------- Center Section (Company Links) -------------------- */}
          <div className="flex flex-col gap-4">
            <p className="font-semibold text-base">COMPANY</p>
            <ul className="flex flex-col gap-2 text-sm text-gray-600">
              <li>
                <Link
                  to="/"
                  className="cursor-pointer hover:text-medsolve-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="cursor-pointer hover:text-medsolve-primary transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="cursor-pointer hover:text-medsolve-primary transition-colors"
                >
                  Contact us
                </Link>
              </li>
              <li className="cursor-pointer hover:text-medsolve-primary transition-colors">
                Privacy policy
              </li>
            </ul>
          </div>

          {/* -------------------- Right Section (Contact Info) -------------------- */}
          <div className="flex flex-col gap-4">
            <p className="font-semibold text-base">GET IN TOUCH</p>
            <ul className="flex flex-col gap-2 text-sm text-gray-600">
              <li className="cursor-default">+1-212-456-7890</li>
              <li className="cursor-default">info@medsolve.com</li>
            </ul>
          </div>
        </div>

        {/* -------------------- Copyright Text -------------------- */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-center text-xs text-gray-500">
            Copyright 2025 &copy; MedSolve - All Right Reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
