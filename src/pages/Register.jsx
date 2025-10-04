// src/pages/Register.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-200 via-blue-100 to-indigo-200 px-4">
      <div className="relative bg-white/80 backdrop-blur-lg shadow-2xl rounded-2xl w-full max-w-md p-8 space-y-6 border border-gray-100">
        
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
        >
          &times;
        </button>

        {/* Heading */}
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-800">Create Account</h2>
          <p className="text-gray-600 mt-2">Join us and start your fundraising journey 🚀</p>
        </div>

        {/* Name */}
        <div className="relative">
          <FaUser className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3 text-gray-400" />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Mobile */}
        <div className="relative">
          <FaPhone className="absolute left-3 top-3 text-gray-400" />
          <input
            type="tel"
            placeholder="Mobile Number"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Sign Up Button */}
        <button className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-2 rounded-lg font-semibold shadow-md hover:opacity-90 transition">
          Register
        </button>

        {/* Already have account */}
        <p className="text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-violet-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
