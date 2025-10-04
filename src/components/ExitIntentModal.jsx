// src/components/ExitIntentModal.jsx
import React from "react";
import { FaArrowLeft } from "react-icons/fa";

const ExitIntentModal = ({ open, onHelp, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed z-50 inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-8 relative">
        {/* Left arrow to close */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-2xl text-gray-500 hover:text-gray-700"
          aria-label="Back"
        >
          <FaArrowLeft />
        </button>

        {/* Emoji */}
        <div className="mb-6 text-center">
          <span style={{ fontSize: 64 }}>🙏❤️</span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-xl mb-2 text-center">Please don't go yet!</h3>

        {/* Description */}
        <p className="text-gray-600 mb-6 text-center">
          Just ₹300 can give Monisha Ajgaokar a shot at surviving this life-threatening disease and your contribution can make this possible.
        </p>

        {/* Buttons */}
        <button
          className="w-full py-3 mb-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-lg shadow hover:from-purple-600 hover:to-pink-600 transition"
          onClick={onHelp}
        >
          Yes, I will help
        </button>
        <div
          className="text-gray-500 text-center text-sm cursor-pointer hover:underline"
          onClick={onClose}
        >
          Sorry, not today
        </div>
      </div>
    </div>
  );
};

export default ExitIntentModal;
