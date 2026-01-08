import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-6xl mx-auto px-6 py-16"
    >
      {/* Header Section */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Contact <span className="text-[#1ABC9C]">MedSolve</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We’re here to help you with your medical inquiries, appointments, or
          any feedback. Get in touch with us — your health is our priority.
        </p>
      </div>

      {/* Contact Info Section */}
      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6 mb-16 text-center">
        {[
          {
            icon: <Phone className="mx-auto text-[#1ABC9C]" size={36} />,
            title: "Call Us",
            text: "+880 1712-345678",
          },
          {
            icon: <Mail className="mx-auto text-[#1ABC9C]" size={36} />,
            title: "Email",
            text: "support@medsolve.com",
          },
          {
            icon: <MapPin className="mx-auto text-[#1ABC9C]" size={36} />,
            title: "Location",
            text: "22 Green Valley Rd, Dhaka, Bangladesh",
          },
          {
            icon: <Clock className="mx-auto text-[#1ABC9C]" size={36} />,
            title: "Working Hours",
            text: "Sun - Sat: 8AM - 10PM",
          },
        ].map((item, index) => (
          <div
            key={index}
            className="p-6 bg-[#E8F9F5] rounded-2xl shadow-sm hover:shadow-md transition h-full flex flex-col justify-center"
          >
            {item.icon}
            <h3 className="text-lg font-semibold mt-3">{item.title}</h3>
            <p className="text-gray-600 mt-1 break-words whitespace-normal leading-relaxed px-2">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Send Us a Message
        </h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Your message has been sent successfully!");
            e.target.reset();
          }}
          className="grid md:grid-cols-2 gap-6"
        >
          <input
            type="text"
            placeholder="Full Name"
            required
            className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] transition"
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] transition"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] transition md:col-span-2"
          />
          <textarea
            rows="5"
            placeholder="Your Message..."
            required
            className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#1ABC9C] transition md:col-span-2 resize-none"
          ></textarea>
          <button
            type="submit"
            className="bg-[#1ABC9C] hover:bg-[#16A085] text-white font-semibold py-3 rounded-xl transition md:col-span-2"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Map Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Find Us On Map
        </h2>
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="MedSolve Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3650.492312837084!2d90.39019247463546!3d23.803858386576196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c71247b20f9b%3A0x622d58da8c3dfb18!2sDhaka%20Medical%20College!5e0!3m2!1sen!2sbd!4v1695209487686!5m2!1sen!2sbd"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
