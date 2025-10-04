// src/pages/ContributePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ExitIntentModal from "../components/ExitIntentModal";
import { FaArrowRight } from "react-icons/fa";

const suggestedAmounts = [1000, 2500, 4000];
const tipOptions = [
  { percent: 0, label: "0% (INR 0)" },
  { percent: 10, label: "10% (INR 250)" },
  { percent: 18, label: "18% (INR 450)" },
  { percent: 25, label: "25% (INR 625)" },
];

const ContributePage = () => {
  const navigate = useNavigate(); // for redirecting to payment page
  const [amount, setAmount] = useState(2500);
  const [customAmount, setCustomAmount] = useState("");
  const [showCustom, setShowCustom] = useState(false);
  const [tipPercent, setTipPercent] = useState(18);
  const [donorName, setDonorName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [showExitModal, setShowExitModal] = useState(false);

  const tipValue = Math.round((amount * tipPercent) / 100);
  const total = amount + tipValue;

  const handleAmountClick = (amt) => {
    setAmount(amt);
    setShowCustom(false);
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    setAmount(Number(e.target.value) || 0);
  };

  useEffect(() => {
    const blockPopstate = (e) => {
      setShowExitModal(true);
      window.history.pushState(null, null, window.location.pathname);
    };
    window.addEventListener("popstate", blockPopstate);
    return () => window.removeEventListener("popstate", blockPopstate);
  }, []);

  const handleHelp = () => setShowExitModal(false);
  const handleClose = () => {
    setShowExitModal(false);
    window.history.back();
  };

  const handleProceed = () => {
    // Validate all fields
    if (!donorName.trim()) return alert("Please enter your Name");
    if (!email.trim()) return alert("Please enter your Email");
    if (!mobile.trim()) return alert("Please enter your Mobile Number");
    if (!amount || amount <= 0) return alert("Please enter a valid Amount");

    // Proceed to payment page
    navigate("/payment", {
      state: {
        donorName,
        email,
        mobile,
        amount,
        tipPercent,
        total,
        anonymous,
      },
    });
  };

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-4 relative">
      
      {/* Top-right Arrow */}
      <button
        className="absolute top-4 left-4 text-purple-600 hover:text-purple-800 text-2xl"
        onClick={() => setShowExitModal(true)}
        aria-label="Exit"
      >
        <FaArrowRight />
      </button>

      {/* Contribution Box */}
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col gap-5">
        <h2 className="text-2xl font-semibold text-purple-600 text-center">
          Choose a contribution amount
        </h2>
        <p className="text-center text-gray-600 text-sm">
          Most contributors contribute approx{" "}
          <span className="text-purple-500 font-semibold">₹2500</span>
        </p>

        {/* Suggested Amount Buttons */}
        <div className="flex flex-wrap justify-center gap-3">
          {suggestedAmounts.map((amt) => (
            <button
              key={amt}
              className={`px-5 py-2 rounded-full font-medium border transition-all ${
                amount === amt && !showCustom
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                  : "bg-white border-gray-300 text-gray-700 hover:border-purple-400"
              }`}
              onClick={() => handleAmountClick(amt)}
            >
              ₹{amt}
            </button>
          ))}
          {/* Custom Amount Button */}
          <button
            className={`px-5 py-2 rounded-full font-medium border ${
              showCustom
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                : "bg-white border-gray-300 text-gray-700 hover:border-purple-400"
            }`}
            onClick={() => setShowCustom(true)}
          >
            Other Amount
          </button>
        </div>

        {/* Custom Amount Input */}
        {showCustom && (
          <input
            type="number"
            min="1"
            max="9999999"
            className="w-full border border-purple-200 rounded-lg px-4 py-2 text-center focus:ring-2 focus:ring-purple-400 outline-none"
            placeholder="Enter custom amount (₹)"
            value={customAmount}
            onChange={handleCustomChange}
          />
        )}

        {/* Tip & Total */}
        <div className="rounded-xl bg-purple-50 p-4">
          <p className="text-sm text-gray-700 mb-2">
            <span className="font-semibold">Dhanalakshmi Foundation</span> is charging{" "}
            <span className="font-bold text-purple-700">0% platform fee*</span>
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-2 mb-2">
            <span className="text-sm font-medium">Support us by adding a tip of:</span>
            <select
              className="border rounded-lg px-3 py-1 text-purple-700 font-semibold bg-white focus:ring-2 focus:ring-purple-400"
              value={tipPercent}
              onChange={(e) => setTipPercent(Number(e.target.value))}
            >
              {tipOptions.map((tip) => (
                <option key={tip.percent} value={tip.percent}>
                  {tip.label}
                </option>
              ))}
            </select>
          </div>
          <p className="font-semibold text-gray-700">
            Total Amount: <span className="text-purple-600">INR {total}</span>
          </p>
        </div>

        {/* Donor Form */}
        <form className="flex flex-col gap-3">
          <input
            type="text"
            className="w-full border-b border-purple-200 outline-none py-2 focus:ring-1 focus:ring-purple-400"
            placeholder="Your Name *"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
          />
          <label className="flex items-center gap-2 text-gray-600 text-xs">
            <input type="checkbox" checked={anonymous} onChange={() => setAnonymous(!anonymous)} />
            Make my contribution anonymous
          </label>
          <input
            type="email"
            className="w-full border-b border-purple-200 outline-none py-2 focus:ring-1 focus:ring-purple-400"
            placeholder="Your Email *"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <span className="text-lg">🇮🇳</span>
            <input
              type="tel"
              className="w-full border-b border-purple-200 outline-none py-2 focus:ring-1 focus:ring-purple-400"
              placeholder="Your Mobile Number *"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
          <span className="text-xs text-gray-500">All payment updates will be sent on this number.</span>
        </form>

        {/* Proceed Button */}
        <button
          onClick={handleProceed}
          className="w-full py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold shadow hover:from-purple-600 hover:to-pink-600 transition"
        >
          Proceed To Contribute ₹ {total}
        </button>
      </div>

      {/* Exit Intent Modal */}
      <ExitIntentModal open={showExitModal} onHelp={handleHelp} onClose={handleClose} />
    </div>
  );
};

export default ContributePage;
