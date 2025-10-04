// src/components/Search.jsx
import React, { useState } from "react";

const Searchpage = ({ isOpen, onClose }) => {
  const [showFundraisers, setShowFundraisers] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      {/* Top horizontal search bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
        <div className="flex items-center gap-3 flex-1 bg-gray-100 rounded-md px-4 py-2 cursor-text">
          <span className="text-gray-500">🔍</span>
          <input
            type="text"
            placeholder="Search by Fundraisers..."
            className="w-full bg-transparent outline-none text-gray-700"
          />
        </div>
        <button
          onClick={onClose}
          className="ml-4 text-gray-500 hover:text-black font-bold text-xl"
        >
          ✖
        </button>
      </div>

      {/* Clickable statement in single line */}
      <div className="px-6 py-3">
        <span
          onClick={() => setShowFundraisers(!showFundraisers)}
          className="text-violet-600 font-semibold cursor-pointer hover:underline"
        >
          Click here
        </span>{" "}
        <span className="text-gray-500">
          View fundraisers supported on Dhanlakshmi Foundation
        </span>
      </div>

      {/* Optional: Display content below when clicked */}
      {showFundraisers && (
        <div className="px-6 pb-6">
          <p className="text-gray-600">
            {/* Add your list of fundraisers or content here */}
            Here are the fundraisers supported on Dhanlakshmi Foundation...
          </p>
        </div>
      )}
    </div>
  );
};

export default Searchpage;
