// src/pages/CreateCampaign.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBullhorn, FaMoneyBill, FaImage } from "react-icons/fa";
import { motion } from "framer-motion";

const CreateCompaign = () => {
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState({
    title: "",
    description: "",
    goal: "",
    image: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Campaign:", campaign);
    navigate("/volunteer-dashboard"); // redirect after creation
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-700 via-indigo-800 to-fuchsia-900 p-6 relative overflow-hidden">
      {/* Floating Glow Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>

      {/* Glassmorphic Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-lg bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Create Campaign
        </h2>
        <p className="text-center text-gray-200 mb-6 text-sm">
          Empower change by starting your campaign ✨
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Campaign Title */}
          <div className="relative">
            <FaBullhorn className="absolute left-3 top-3 text-gray-300" />
            <input
              type="text"
              placeholder="Campaign Title"
              value={campaign.title}
              onChange={(e) => setCampaign({ ...campaign, title: e.target.value })}
              required
              className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/20 placeholder-gray-300 text-white border border-white/30 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Description */}
          <textarea
            placeholder="Description"
            value={campaign.description}
            onChange={(e) =>
              setCampaign({ ...campaign, description: e.target.value })
            }
            required
            className="w-full px-3 py-2 rounded-xl bg-white/20 placeholder-gray-300 text-white border border-white/30 focus:ring-2 focus:ring-purple-400 resize-none h-24"
          />

          {/* Goal */}
          <div className="relative">
            <FaMoneyBill className="absolute left-3 top-3 text-gray-300" />
            <input
              type="number"
              placeholder="Goal Amount (₹)"
              value={campaign.goal}
              onChange={(e) => setCampaign({ ...campaign, goal: e.target.value })}
              required
              className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/20 placeholder-gray-300 text-white border border-white/30 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Image Upload */}
          <div className="relative">
            <FaImage className="absolute left-3 top-3 text-gray-300" />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCampaign({ ...campaign, image: e.target.files[0] })}
              className="w-full pl-10 pr-3 py-2 rounded-xl bg-white/20 text-white border border-white/30 focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transition"
          >
            Create Campaign
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateCompaign;
