import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaPhone, FaEnvelope, FaMapMarkerAlt, FaHashtag, FaLock } from "react-icons/fa";
import { motion } from "framer-motion";

const VolunteerLogin = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);

  const [volunteer, setVolunteer] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    location: "",
    pin: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // Validation function
  const validate = () => {
    const errs = {};

    if (isRegister) {
      if (!volunteer.firstName.trim()) errs.firstName = "First name required";
      if (!volunteer.lastName.trim()) errs.lastName = "Last name required";

      if (!/^\d{10}$/.test(volunteer.mobile))
        errs.mobile = "Mobile must be 10 digits";

      if (!/^\d{6}$/.test(volunteer.pin)) errs.pin = "PIN must be 6 digits";

      if (!volunteer.location.trim()) errs.location = "Location required";
    }

    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(volunteer.email))
      errs.email = "Invalid email";

    if (volunteer.password.length < 6)
      errs.password = "Password must be at least 6 characters";

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (isRegister) {
        console.log("Registering Volunteer:", volunteer);
        // Call registration API here
      } else {
        console.log("Logging in Volunteer:", volunteer);
        // Call login API here
      }
      navigate("/volunteer-dashboard");
    }
  };

  const handleChange = (field, value) => {
    setVolunteer({ ...volunteer, [field]: value });
    setErrors({ ...errors, [field]: "" }); // Clear error on change
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-white text-gray-900 pt-24 px-6 lg:px-20 relative overflow-hidden flex items-center justify-center">
      {/* Floating Glow Circles */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-indigo-300 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>

      {/* Glassmorphic Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md bg-white/25 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/30"
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
          {isRegister ? "Volunteer Registration" : "Volunteer Login"}
        </h2>
        <p className="text-center text-gray-800 mb-6 text-sm">
          {isRegister ? "Join us in making a difference ✨" : "Welcome back! Please login"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div className="flex gap-2">
              <div className="relative flex-1">
                <FaUser className="absolute left-3 top-3 text-gray-600" />
                <input
                  type="text"
                  placeholder="First Name"
                  value={volunteer.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                  className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                    errors.firstName ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-purple-300`}
                />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div className="relative flex-1">
                <FaUser className="absolute left-3 top-3 text-gray-600" />
                <input
                  type="text"
                  placeholder="Last Name / Initials"
                  value={volunteer.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                  className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                    errors.lastName ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-purple-300`}
                />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>
          )}

          {isRegister && (
            <div className="relative">
              <FaPhone className="absolute left-3 top-3 text-gray-600" />
              <input
                type="tel"
                placeholder="Mobile"
                value={volunteer.mobile}
                onChange={(e) => handleChange("mobile", e.target.value)}
                className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                  errors.mobile ? "border-red-500" : "border-white/20"
                } focus:ring-2 focus:ring-purple-300`}
              />
              {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
            </div>
          )}

          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-600" />
            <input
              type="email"
              placeholder="Email"
              value={volunteer.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                errors.email ? "border-red-500" : "border-white/20"
              } focus:ring-2 focus:ring-purple-300`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-600" />
            <input
              type="password"
              placeholder="Password"
              value={volunteer.password}
              onChange={(e) => handleChange("password", e.target.value)}
              className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                errors.password ? "border-red-500" : "border-white/20"
              } focus:ring-2 focus:ring-purple-300`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>

          {isRegister && (
            <>
              <div className="relative">
                <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-600" />
                <input
                  type="text"
                  placeholder="Location"
                  value={volunteer.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                  className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                    errors.location ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-purple-300`}
                />
                {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
              </div>

              <div className="relative">
                <FaHashtag className="absolute left-3 top-3 text-gray-600" />
                <input
                  type="text"
                  placeholder="PIN Code"
                  value={volunteer.pin}
                  onChange={(e) => handleChange("pin", e.target.value)}
                  className={`w-full pl-10 pr-3 py-2 rounded-xl bg-white/30 placeholder-gray-600 text-gray-900 border ${
                    errors.pin ? "border-red-500" : "border-white/20"
                  } focus:ring-2 focus:ring-purple-300`}
                />
                {errors.pin && <p className="text-red-500 text-sm mt-1">{errors.pin}</p>}
              </div>
            </>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold shadow-lg hover:shadow-xl transition"
          >
            {isRegister ? "Register" : "Login"}
          </motion.button>
        </form>

        <p className="text-center text-gray-700 mt-4 text-sm">
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            className="text-purple-600 font-semibold cursor-pointer hover:underline"
            onClick={() => {
              setIsRegister(!isRegister);
              setErrors({});
            }}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default VolunteerLogin;
