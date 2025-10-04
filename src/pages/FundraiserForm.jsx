import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { MdLanguage } from "react-icons/md";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css"; // default styles

const FundraiserForm = () => {
  const [phone, setPhone] = useState("");

  return (
    <div className="flex justify-center items-center py-12 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md space-y-6">
        {/* Language Selector */}
        <div className="flex justify-end">
          <div className="flex items-center space-x-2 border rounded-md px-3 py-2">
            <MdLanguage className="text-gray-600" />
            <select className="outline-none">
              <option>English</option>
              <option>தமிழ்</option>
              <option>తెలుగు</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Start Your Fundraiser
        </h2>

        {/* Fundraiser Type Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Fundraiser For
          </label>
          <select className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-violet-400">
            <option>Medical Treatment</option>
            <option>NGO / Charity</option>
            <option>Other Cause</option>
          </select>
        </div>

        {/* Name */}
        <div className="relative">
          <FaUser className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Full Name"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-400"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-400"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3 text-gray-400" />
          <input
            type="password"
            placeholder="Create Password"
            className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-violet-400"
          />
        </div>

        {/* Mobile Number with Worldwide Support */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Mobile Number
          </label>
          <PhoneInput
            country={"in"} // default country
            value={phone}
            onChange={(phone) => setPhone(phone)}
            enableSearch={true} // allows searching country
            inputClass="!w-full !py-2 !pl-12 !border !rounded-lg focus:!ring-2 focus:!ring-violet-400"
            buttonClass="!border !rounded-l-lg"
          />
        </div>

        {/* Already have account */}
        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-violet-600 font-semibold">
            Login
          </Link>
        </p>

        {/* Next Button */}
        <button className="w-full bg-violet-600 text-white py-2 rounded-lg hover:bg-violet-700 transition">
          Next
        </button>

        {/* NGO Apply */}
        <p className="text-sm text-center text-gray-500">
          Are you an NGO?{" "}
          <a href="#apply" className="text-violet-600 font-semibold">
            Apply here
          </a>
        </p>
      </div>
    </div>
  );
};

export default FundraiserForm;
