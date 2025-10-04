import React, { useState, useRef } from "react";
import { FaUsers, FaHandsHelping, FaChartLine } from "react-icons/fa";
import BannerImage from "../assets/banner1.jpg";
import MapImage from "../assets/map.jpeg";

const ContributorCard = ({ avatar, name, handle, text, link, time, stats }) => (
  <div className="bg-white rounded-xl shadow-md px-6 py-4 w-full md:w-96">
    <div className="flex items-center mb-2">
      <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-3" />
      <div>
        <span className="font-bold text-lg">{name}</span>
        <span className="ml-2 text-blue-500">✔️</span>
        <div className="text-gray-500 text-sm">{handle}</div>
      </div>
    </div>
    <div className="text-gray-900 mb-2">
      {text}
      <a href={link} className="text-blue-500 underline ml-1">
        {link && link.replace(/^https?:\/\//, "")}
      </a>
    </div>
    <div className="text-gray-600 mb-2 text-sm">
      @Dhanalakshmi Foundation and please help spread the word. Do RT. 🙏🏻
    </div>
    <div className="text-gray-400 text-xs mb-2">{time}</div>
    <div className="flex items-center text-gray-500 text-xs">
      <span className="mr-4">💬 {stats.comments}</span>
      <span className="mr-4">🔁 {stats.retweets}</span>
      <span>❤️ {stats.likes}</span>
      <span className="ml-auto">
        <a href="#" className="text-blue-500">
          Share this Tweet
        </a>
      </span>
    </div>
  </div>
);

// Eminent Contributors Section
const EminentContributors = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (direction === "left") {
      scrollRef.current.scrollBy({ left: -350, behavior: "smooth" });
    } else {
      scrollRef.current.scrollBy({ left: 350, behavior: "smooth" });
    }
  };
  return (
    <section className="py-14 bg-gray-50 min-h-screen flex flex-col items-center">
      <h2 className="text-4xl font-bold text-center mb-2 tracking-tight">
        Eminent Contributors on Dhanlakshmi Foundation
      </h2>
      <div className="h-1 w-16 mb-10 bg-yellow-400 rounded mx-auto"></div>
      <div className="flex flex-row justify-center items-stretch gap-8 flex-wrap" ref={scrollRef}>
        <ContributorCard
          avatar="https://randomuser.me/api/portraits/men/31.jpg"
          name="Abhishek Bachchan"
          handle="@juniorbachchan"
          text="For any of you who would like to help by donating. These guys are doing good work. Follow the link attached to donate."
          link="https://dhanalakshmi.org/fundraiser/SAF"
          time="7:26 PM · Mar 25, 2020"
          stats={{ likes: 735, comments: 86, retweets: 215 }}
        />
        <ContributorCard
          avatar="https://randomuser.me/api/portraits/men/45.jpg"
          name="Sushant Singh Rajput"
          handle="@itsSSR"
          text="May God bless my #Aaron. Please let me know how could I get in touch with him and the family..."
          link="https://dhanalakshmi.org/fundraiser/aaron"
          time="10:32 AM · Nov 16, 2018"
          stats={{ likes: 3200, comments: 46, retweets: 113 }}
        />
        <ContributorCard
          avatar="https://randomuser.me/api/portraits/men/43.jpg"
          name="Rajdeep Sardesai"
          handle="@sardesairajdeep"
          text="Friends, I am supporting a campaign to rebuild a 100 year old school in rural UP. Donate generously. W/ @ketto Details:"
          link="https://dhanalakshmi.org/fundraiser/reb..."
          time="6:59 PM · Feb 6, 2019 from Noida, India"
          stats={{ likes: 3300, comments: 543, retweets: 211 }}
        />
      </div>
      <div className="flex mt-4 justify-between w-full md:w-2/3 relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-purple-900 p-3 rounded-full text-white hover:bg-purple-800 shadow-md"
        >
          ←
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-purple-900 p-3 rounded-full text-white hover:bg-purple-800 shadow-md"
        >
          →
        </button>
      </div>
    </section>
  );
};

// Main SocialImpactPlan Page
const SocialImpactPlan = () => {
  const [selectedAmount, setSelectedAmount] = useState(300);
  const [customAmount, setCustomAmount] = useState("");
  const [formStep, setFormStep] = useState("details"); // 'details', 'paymentMethod', 'paymentDetails'
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [errors, setErrors] = useState({});

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
    if (e.target.value) {
      setSelectedAmount(Number(e.target.value));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validateDetails = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be 10 digits";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDetailsSubmit = () => {
    if (validateDetails()) {
      setFormStep("paymentMethod");
    }
  };

  const handlePaymentMethodSelect = (method) => {
    setPaymentMethod(method);
    setFormStep("paymentDetails");
  };

  return (
    <div className="w-full">
      {/* Hero Banner Section */}
      <div className="flex flex-col md:flex-row min-h-screen bg-purple-50">
        {/* Left side - banner image */}
        <div className="w-full md:w-1/2 flex items-center justify-center">
          <img
            src={BannerImage}
            alt="Education, Children, and Healthcare"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right side - contribution card or payment form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 md:px-20 bg-white transition-all duration-500 ease-in-out">
          <div className="w-full max-w-md rounded-lg p-8">
            {formStep === "details" && (
              <>
                <h1 className="text-4xl font-bold text-purple-700 mb-4 text-center">
                  Social Impact Plan
                </h1>
                <p className="text-center text-gray-600 mb-6">
                  Join our community of monthly contributors providing urgent medical care to children
                </p>

                {/* Pledge options */}
                <div className="flex justify-center gap-3 mb-4">
                  {[200, 300, 500].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount("");
                      }}
                      className={`py-2 px-4 rounded font-semibold transition ${
                        selectedAmount === amt
                          ? "bg-purple-600 text-white shadow-md"
                          : "border border-gray-300 text-gray-600 bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      ₹{amt}/mo
                    </button>
                  ))}
                </div>

                {/* Other amount input */}
                <input
                  type="number"
                  value={customAmount}
                  onChange={handleCustomChange}
                  className="w-full p-2 rounded border mb-4"
                  placeholder="Other Amount"
                />

                {/* User Details Form */}
                <div className="space-y-4 mb-4">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${errors.name ? "border-red-500" : ""}`}
                      placeholder="Full Name"
                      required
                    />
                    {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${errors.email ? "border-red-500" : ""}`}
                      placeholder="Email Address"
                      required
                    />
                    {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-2 rounded border ${errors.phone ? "border-red-500" : ""}`}
                      placeholder="Phone Number (10 digits)"
                      required
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleDetailsSubmit}
                  className="w-full py-3 rounded bg-purple-700 text-lg text-white font-bold hover:bg-purple-800 transition mb-2"
                  disabled={!selectedAmount}
                >
                  {selectedAmount
                    ? `Pledge ₹${selectedAmount} / Month`
                    : "Select an amount"}
                </button>
              </>
            )}

            {formStep === "paymentMethod" && (
              <div className="animate-fade-in">
                <h1 className="text-4xl font-bold text-purple-700 mb-4 text-center">
                  Select Payment Method
                </h1>
                <p className="text-center text-gray-600 mb-6">
                  Choose how you'd like to pledge ₹{selectedAmount}/month
                </p>
                <div className="space-y-4">
                  <button
                    onClick={() => handlePaymentMethodSelect("creditCard")}
                    className="w-full py-3 rounded bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                  >
                    Credit Card
                  </button>
                  <button
                    onClick={() => handlePaymentMethodSelect("upi")}
                    className="w-full py-3 rounded bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                  >
                    UPI
                  </button>
                  <button
                    onClick={() => handlePaymentMethodSelect("netbanking")}
                    className="w-full py-3 rounded bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition"
                  >
                    Netbanking
                  </button>
                  <button
                    onClick={() => setFormStep("details")}
                    className="w-full py-2 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
                  >
                    Back
                  </button>
                </div>
              </div>
            )}

            {formStep === "paymentDetails" && (
              <div className="animate-fade-in">
                <h1 className="text-4xl font-bold text-purple-700 mb-4 text-center">
                  Complete Your Payment
                </h1>
                <p className="text-center text-gray-600 mb-6">
                  Enter your payment details to pledge ₹{selectedAmount}/month
                </p>
                {paymentMethod === "creditCard" && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Card Number"
                      className="w-full border rounded-md px-3 py-2"
                      required
                    />
                    <div className="flex gap-4">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-1/2 border rounded-md px-3 py-2"
                        required
                      />
                      <input
                        type="password"
                        placeholder="CVV"
                        className="w-1/2 border rounded-md px-3 py-2"
                        required
                      />
                    </div>
                  </div>
                )}
                {paymentMethod === "upi" && (
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="UPI ID (e.g., yourname@upi)"
                      className="w-full border rounded-md px-3 py-2"
                      required
                    />
                  </div>
                )}
                {paymentMethod === "netbanking" && (
                  <div className="space-y-4">
                    <select
                      className="w-full border rounded-md px-3 py-2"
                      required
                    >
                      <option value="">Select Bank</option>
                      <option value="sbi">State Bank of India</option>
                      <option value="hdfc">HDFC Bank</option>
                      <option value="icici">ICICI Bank</option>
                      <option value="axis">Axis Bank</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Account Number"
                      className="w-full border rounded-md px-3 py-2"
                      required
                    />
                    <input
                      type="password"
                      placeholder="Password"
                      className="w-full border rounded-md px-3 py-2"
                      required
                    />
                  </div>
                )}
                <button
                  className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition mt-4"
                >
                  Pay Now
                </button>
                <button
                  onClick={() => setFormStep("paymentMethod")}
                  className="w-full mt-2 bg-gray-300 text-gray-700 py-2 rounded-md hover:bg-gray-400 transition"
                >
                  Back
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Why Join Section */}
      <div className="text-center py-16 bg-purple-100">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">
          Why Join Social Impact Plan?
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          Every 2 minutes, a child dies because they can't afford medical aid.
          With Social Impact Plan, we are on a mission to make healthcare a reality for everyone.
        </p>
      </div>

      {/* Benefits Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto py-10 px-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaHandsHelping className="text-purple-600 text-3xl mb-4 mx-auto" />
          <h3 className="font-bold text-lg mb-2">It’s Affordable</h3>
          <p>No matter what you give, every contribution will make an impact.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaUsers className="text-purple-600 text-3xl mb-4 mx-auto" />
          <h3 className="font-bold text-lg mb-2">It’s a Community</h3>
          <p>Be part of an inspiring group, changing lives every month.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <FaChartLine className="text-purple-600 text-3xl mb-4 mx-auto" />
          <h3 className="font-bold text-lg mb-2">It’s Transparent</h3>
          <p>You’ll receive regular updates on your contributions.</p>
        </div>
      </div>

      {/* Our Impact Section */}
      <div className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-purple-700">
          Our Impact
        </h2>
        <blockquote className="italic text-center text-lg mb-10 text-gray-700">
          “I was powerless against my daughter's cancer & I could not afford
          treatment. When I found out that kind strangers contributed Rs 31 lakh
          for her life-saving transplant, I cried tears of relief. Without them,
          I would have lost Zoya.”
          <br />
          <span className="font-bold">– Shanu (Mother of 5-year-old Zoya)</span>
        </blockquote>
        <div className="text-center mb-10">
          <img
            src={MapImage}
            alt="India contributors map"
            className="mx-auto h-64"
          />
          <p className="mt-4 text-purple-700 font-semibold">
            4,21,908 members contributing monthly
          </p>
        </div>
      </div>

      {/* Eminent Contributors Section */}
      <EminentContributors />
    </div>
  );
};

export default SocialImpactPlan;