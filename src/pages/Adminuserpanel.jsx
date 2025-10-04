// AdminUserPanelPremium.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaUserFriends, FaHeart, FaFilter } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";

// StatsCard component with animation
const StatsCard = ({ title, value, icon }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 10 }}
    transition={{ duration: 0.3 }}
    className="bg-white p-6 shadow-md rounded-xl flex items-center space-x-4 hover:shadow-lg transition"
  >
    <div className="text-indigo-600 text-3xl">{icon}</div>
    <div>
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </motion.div>
);

// Table component with animated rows
const Table = ({ title, columns, data }) => (
  <div className="bg-white p-6 rounded-xl shadow-md mb-6">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-indigo-50 text-gray-700">
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-4 py-2 border-b border-gray-200 font-medium">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {data.map((row, idx) => (
              <motion.tr
                key={row.name} // better unique key
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="hover:bg-gray-50 transition border-b border-gray-100"
              >
                {columns.map((col) => (
                  <td key={col} className="px-4 py-2 text-gray-700">
                    {row[col.toLowerCase().replace(/\s/g, "")]}
                  </td>
                ))}
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  </div>
);

const Adminuserpanel = () => {
  const donorColumns = ["Name", "Total Donated", "Donations Count", "Last Donation", "Status"];

  const donorData = [
    { name: "John Doe", totaldonated: "$500", donationscount: 2, lastdonation: "2025-09-28", status: "Active" },
    { name: "Jane Smith", totaldonated: "$1200", donationscount: 5, lastdonation: "2025-09-25", status: "Active" },
    { name: "Bob Johnson", totaldonated: "$300", donationscount: 1, lastdonation: "2025-08-10", status: "Inactive" },
    { name: "Alice Brown", totaldonated: "$800", donationscount: 3, lastdonation: "2025-09-15", status: "Active" },
    { name: "Charlie Davis", totaldonated: "$1500", donationscount: 4, lastdonation: "2025-07-30", status: "Active" },
    { name: "Eve Wilson", totaldonated: "$200", donationscount: 1, lastdonation: "2025-06-05", status: "Inactive" },
    { name: "Frank Miller", totaldonated: "$1000", donationscount: 3, lastdonation: "2025-09-28", status: "Active" },
  ];

  const [filter, setFilter] = useState("Today");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filteredDonors, setFilteredDonors] = useState(donorData);
  const [pieData, setPieData] = useState([]);
  const [topDonors, setTopDonors] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef();

  // Close filter popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterByDate = (data) => {
    const now = new Date();
    return data.filter((d) => {
      const donationDate = new Date(d.lastdonation);
      if (startDate && endDate) {
        return donationDate >= startDate && donationDate <= endDate;
      }
      if (filter === "Today") {
        return (
          donationDate.getDate() === now.getDate() &&
          donationDate.getMonth() === now.getMonth() &&
          donationDate.getFullYear() === now.getFullYear()
        );
      } else if (filter === "This Month") {
        return donationDate.getMonth() === now.getMonth() && donationDate.getFullYear() === now.getFullYear();
      } else if (filter === "This Year") {
        return donationDate.getFullYear() === now.getFullYear();
      } else {
        return true;
      }
    });
  };

  useEffect(() => {
    const filtered = filterByDate(donorData);
    setFilteredDonors(filtered);

    const active = filtered.filter((d) => d.status === "Active").length;
    const inactive = filtered.filter((d) => d.status === "Inactive").length;
    setPieData([
      { name: "Active", value: active },
      { name: "Inactive", value: inactive },
    ]);

    const top = [...filtered]
      .sort((a, b) => parseFloat(b.totaldonated.slice(1)) - parseFloat(a.totaldonated.slice(1)))
      .slice(0, 5)
      .map((d) => ({
        name: d.name,
        amount: parseFloat(d.totaldonated.slice(1)),
        donationscount: d.donationscount,
        lastdonation: d.lastdonation,
        status: d.status,
        totaldonated: d.totaldonated,
      }));
    setTopDonors(top);
  }, [filter, startDate, endDate]);

  const COLORS = ["#4F46E5", "#F43F5E"];

  return (
    <div className="p-6">
      {/* Header with filter icon */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Details</h1>
        <div className="relative" ref={filterRef}>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <FaFilter />
            Filter
          </button>

          {/* Filter Popup */}
          {filterOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-72 bg-white border border-gray-300 shadow-lg rounded-lg p-4 z-50"
            >
              <label className="block mb-2 font-medium text-gray-700">Preset Filter</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value);
                  setStartDate(null);
                  setEndDate(null);
                }}
              >
                <option value="Today">Today</option>
                <option value="This Month">This Month</option>
                <option value="This Year">This Year</option>
                <option value="All">All Time</option>
              </select>

              <label className="block mb-2 font-medium text-gray-700">Custom Date Range</label>
              <DatePicker
                selected={startDate}
                onChange={(dates) => {
                  const [start, end] = dates;
                  setStartDate(start);
                  setEndDate(end);
                  setFilter(""); // Clear preset filter
                }}
                startDate={startDate}
                endDate={endDate}
                selectsRange
                isClearable
                placeholderText="Select Date Range"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </motion.div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <AnimatePresence>
          <StatsCard title="Total Donors" value={filteredDonors.length} icon={<FaUserFriends />} />
          <StatsCard title="Active Donors" value={filteredDonors.filter(d => d.status === "Active").length} icon={<FaHeart />} />
        </AnimatePresence>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Donor Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
                isAnimationActive={true}
                animationDuration={800}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Top Donors</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topDonors}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#4F46E5" isAnimationActive={true} animationDuration={800} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <Table title="All Donors" columns={donorColumns} data={filteredDonors} />
      <Table title="Top Donors" columns={donorColumns} data={topDonors} />
    </div>
  );
};

export default Adminuserpanel;
