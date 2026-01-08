import React from "react";
import { motion } from "framer-motion";
import { HeartPulse, Stethoscope, Users2 } from "lucide-react";

const about = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-white flex flex-col items-center justify-center px-6 py-20"
    >
      {/* Hero Section */}
      <div className="text-center max-w-3xl mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
          About <span className="text-teal-600">MedSolve</span>
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          At <span className="font-semibold text-teal-600">MedSolve</span>, we
          bridge the gap between patients and healthcare professionals. Our goal
          is to simplify medical consultations through a seamless online
          appointment system, ensuring healthcare is just a click away.
        </p>
      </div>

      {/* Stats / Info Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl w-full mb-20">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-teal-50 border border-teal-100 rounded-2xl shadow-sm p-8 text-center"
        >
          <HeartPulse className="mx-auto text-teal-600 mb-3" size={40} />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            24/7 Accessibility
          </h3>
          <p className="text-gray-600 text-sm">
            Book or manage your doctor appointments anytime, from anywhere —
            because care shouldn’t have a schedule.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-teal-50 border border-teal-100 rounded-2xl shadow-sm p-8 text-center"
        >
          <Stethoscope className="mx-auto text-teal-600 mb-3" size={40} />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Verified Doctors
          </h3>
          <p className="text-gray-600 text-sm">
            MedSolve partners with certified and experienced doctors across
            multiple specializations to ensure trustworthy care.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-teal-50 border border-teal-100 rounded-2xl shadow-sm p-8 text-center"
        >
          <Users2 className="mx-auto text-teal-600 mb-3" size={40} />
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            10k+ Happy Patients
          </h3>
          <p className="text-gray-600 text-sm">
            Thousands of patients have already experienced smoother, stress-free
            medical consultations with MedSolve.
          </p>
        </motion.div>
      </div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Our mission at{" "}
          <span className="text-teal-600 font-semibold">MedSolve</span> is to
          revolutionize the healthcare experience through simplicity,
          transparency, and innovation. We empower patients by providing access
          to trusted medical professionals while helping doctors manage their
          appointments efficiently.
        </p>
        <button className="px-6 py-3 rounded-full bg-teal-500 text-white font-medium hover:bg-teal-600 transition">
          Learn More
        </button>
      </motion.div>
    </motion.div>
  );
};

export default about;
