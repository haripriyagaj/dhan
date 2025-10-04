// src/pages/BrowseFundraiser.jsx
import React, { useState } from "react";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";
import childrenImg from "../assets/poorchildren.jpg";
import { useNavigate } from "react-router-dom";
const categories = [
  "All Categories",
  "Education",
  "Medical",
  "Environment",
  "Children",
  
  "Others",
];


// Sample initial data
const initialFundraisers = [
  {
    id: 1,
    title: "Support Education for Children",
    img: childrenImg,
    raised: 32500,
    goal: 50000,
    endsIn: "10 days",
  },
  {
    id: 2,
    title: "Medical Aid for Kids",
    img: childrenImg,
    raised: 15000,
    goal: 40000,
    endsIn: "15 days",
  },
  {
    id: 3,
    title: "Clean Water Initiative",
    img: childrenImg,
    raised: 20000,
    goal: 50000,
    endsIn: "8 days",
  },
];

const BrowseFundraiser = () => {
  const [fundraisers, setFundraisers] = useState(initialFundraisers);
  const navigate = useNavigate();

  // Simulate loading more data
  const loadMore = () => {
    const moreData = [
      {
        id: fundraisers.length + 1,
        title: "Women Empowerment Program",
        img: childrenImg,
        raised: 12000,
        goal: 30000,
        endsIn: "12 days",
      },
      {
        id: fundraisers.length + 2,
        title: "Animal Rescue Fund",
        img: childrenImg,
        raised: 8000,
        goal: 25000,
        endsIn: "20 days",
      },
      {
        id: fundraisers.length + 3,
        title: "Community Development Project",
        img: childrenImg,
        raised: 22000,
        goal: 40000,
        endsIn: "18 days",
      },
    ];
    setFundraisers([...fundraisers, ...moreData]);
  };

  return (
    <div className="w-full min-h-screen bg-purple-50 text-gray-800 pb-24">

{/* Monthly Giving Hero Section */}
<motion.section
  initial={{ opacity: 0, y: -40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="bg-purple-100 rounded-3xl py-12 px-6 md:px-20 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg"
>
  <div className="flex-1 text-center md:text-left">
    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
      Save a Child Every Month
    </h2>
    <p className="text-gray-700 text-lg mb-6">
      Join <span className="font-bold text-purple-600">4,21,908 monthly contributors</span> 
      with our <span className="font-semibold text-purple-700">Social Impact Plan</span> & start saving needy children every month.
    </p>
    <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-bold shadow-lg transition-all">
      Start Giving Monthly
    </button>
  </div>
  <div className="flex-1 flex justify-center md:justify-end">
    <img
      src={childrenImg} // use the imported image
      alt="Needy Children"
      className="rounded-xl shadow-2xl w-80 md:w-96 object-cover border-4 border-white"
    />
  </div>
</motion.section>
      {/* Top Search & Filter Section */}
      <section className="px-6 md:px-20 py-8 flex flex-col md:flex-row gap-6">
        {/* Left Sidebar - Categories */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/4 bg-white rounded-xl shadow p-6 flex flex-col justify-between"
        >
          <div>
            <h2 className="text-lg font-semibold mb-4">Categories</h2>
            <ul className="space-y-2 text-gray-700">
              {categories.map((cat, i) => (
                <li
                  key={i}
                  className="px-3 py-2 rounded-lg hover:bg-purple-100 cursor-pointer transition"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
          <button className="mt-6 w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition">
            Start a Fundraiser
          </button>
        </motion.div>

        {/* Right Section - Search & Filters + Grid */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Search & Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-wrap items-center gap-3"
          >
            <input
              type="text"
              placeholder="Search for Fundraisers"
              className="flex-1 border border-purple-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-400"
            />
            
            <select className="border rounded-lg px-4 py-2">
              <option>All Categories</option>
              <option>Education</option>
              <option>Medical</option>
              <option>hildrens</option>
              <option>Others</option>

            </select>
            <select className="border rounded-lg px-4 py-2">
              <option>Trending</option>
              <option>Latest</option>
              <option>All Types</option>
              <option>Urgently Funds Required</option>
              <option>Successfully Funded</option>

            </select>
            <select className="border rounded-lg px-4 py-2">
              <option>All Locations</option>
              <option>TamilNadu</option>
              <option>Mumbai</option>
              <option>Bengaluru</option>
              <option>Chennai</option>
              <option>Delhi</option>
              <option>Others</option>
            </select>
            <span className="text-sm text-purple-600 cursor-pointer ml-auto hover:underline">
              Reset Filters
            </span>
          </motion.div>

          {/* Fundraiser Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fundraisers.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition"
              >
                <img
                  src={item.img}
                  alt="Fundraiser"
                  className="rounded-lg mb-3 w-full h-40 object-cover"
                />
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">
                  Campaign ends in {item.endsIn}
                </p>
                <div className="w-full bg-gray-200 h-2 rounded mb-2">
                  <div
                    className="bg-purple-400 h-2 rounded"
                    style={{ width: `${(item.raised / item.goal) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm font-medium mb-3">
                  ₹{item.raised.toLocaleString()} raised of ₹{item.goal.toLocaleString()}
                </p>
                <button
  onClick={() => navigate("/contribute")}
  className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
>
  Contribute
</button>
              </motion.div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={loadMore}
              className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Load More
            </button>
          </div>
        </div>
      </section>

      {/* Small Info Boxes */}
      <section className="px-6 md:px-20 py-12 grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-purple-100 rounded-xl p-6 shadow"
        >
          <h3 className="text-lg font-semibold mb-3">Saving 12 more!</h3>
          <p className="text-gray-700 mb-4">
            Contribute monthly and save more children.
          </p>
           <button
        onClick={() => navigate("/social-impact-plan")}
        className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
      >
        Start Monthly Giving
      </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-xl p-6 shadow"
        >
          <h3 className="text-lg font-semibold mb-3">
            Confused about starting a fundraiser?
          </h3>
          <p className="text-gray-700 mb-4">We’re here to help you get started.</p>
          <button className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition">
            Talk to Us
          </button>
        </motion.div>
      </section>

      {/* Sticky Footer CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-purple-50 border-t border-purple-200 py-4 px-6 flex justify-between items-center shadow-lg">
        <p className="text-gray-700 font-medium">
          Start Monthly Contributions To Save Lives
        </p>
        <button
        onClick={() => navigate("/social-impact-plan")}
        className="bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition"
      >
        Start Monthly Giving
      </button>

      </div>
      {/* FAQs & WhatsApp CTA Section */}
<motion.section
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  className="px-6 md:px-20 py-8 bg-purple-100 rounded-xl my-12 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg"
>
  <p className="text-gray-700 text-center md:text-left text-lg font-medium">
    Have a question? Check out our{" "}
    <a href="/faqs" className="text-purple-600 hover:underline font-semibold">
      FAQs
    </a>{" "}
    page or chat on WhatsApp now.
  </p>
  <a
    href="https://wa.me/919999999999" // replace with your WhatsApp number
    target="_blank"
    rel="noopener noreferrer"
    className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg flex items-center gap-2 font-semibold transition"
  >
    <FaWhatsapp /> Chat on WhatsApp
  </a>
</motion.section>

    </div>
  );
};

export default BrowseFundraiser;
