// AdminVolunteerPanelPremium.jsx
import React, { useState, useEffect, useRef } from "react";
import { FaUserFriends, FaCheckCircle, FaFilter } from "react-icons/fa";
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

// StatsCard component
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

// Table component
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
                key={row.name}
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

const Adminvolunteerpanel = () => {
  const volunteerColumns = ["Name", "Campaigns", "Total Raised", "Total Withdrawn", "Status", "Joined Date"];
  const volunteerData = [
    { name: "Aranya", campaigns: 3, totalraised: 10000, totalwithdrawn: 8000, status: "Approved", joineddate: "2025-09-01" },
    { name: "Leslie", campaigns: 1, totalraised: 5000, totalwithdrawn: 4000, status: "Pending", joineddate: "2025-08-15" },
    { name: "Raj", campaigns: 5, totalraised: 15000, totalwithdrawn: 12000, status: "Approved", joineddate: "2025-07-20" },
    { name: "Alex", campaigns: 2, totalraised: 3000, totalwithdrawn: 2500, status: "Approved", joineddate: "2025-09-10" },
    { name: "Sam", campaigns: 4, totalraised: 7000, totalwithdrawn: 5800, status: "Pending", joineddate: "2025-06-05" },
    { name: "Taylor", campaigns: 6, totalraised: 20000, totalwithdrawn: 18000, status: "Approved", joineddate: "2025-05-15" },
    { name: "Jordan", campaigns: 3, totalraised: 9000, totalwithdrawn: 7500, status: "Approved", joineddate: "2025-09-25" },
  ];

  const [filter, setFilter] = useState("Today");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [filteredVolunteers, setFilteredVolunteers] = useState(volunteerData);
  const [pieData, setPieData] = useState([]);
  const [topVolunteers, setTopVolunteers] = useState([]);
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef();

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
      const joinedDate = new Date(d.joineddate);
      if (startDate && endDate) {
        return joinedDate >= startDate && joinedDate <= endDate;
      }
      if (filter === "Today") {
        return (
          joinedDate.getDate() === now.getDate() &&
          joinedDate.getMonth() === now.getMonth() &&
          joinedDate.getFullYear() === now.getFullYear()
        );
      } else if (filter === "This Month") {
        return joinedDate.getMonth() === now.getMonth() && joinedDate.getFullYear() === now.getFullYear();
      } else if (filter === "This Year") {
        return joinedDate.getFullYear() === now.getFullYear();
      } else {
        return true;
      }
    });
  };

  useEffect(() => {
    const filtered = filterByDate(volunteerData);
    setFilteredVolunteers(filtered);

    const approved = filtered.filter((v) => v.status === "Approved").length;
    const pending = filtered.filter((v) => v.status === "Pending").length;
    setPieData([
      { name: "Approved", value: approved },
      { name: "Pending", value: pending },
    ]);

    const top = [...filtered]
      .sort((a, b) => b.totalraised - a.totalraised)
      .slice(0, 5);
    setTopVolunteers(top);
  }, [filter, startDate, endDate]);

  const COLORS = ["#4F46E5", "#F43F5E"];

  return (
    <div className="p-6">
      {/* Header with filter */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Volunteer Details</h1>
        <div className="relative" ref={filterRef}>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            onClick={() => setFilterOpen(!filterOpen)}
          >
            <FaFilter /> Filter
          </button>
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
                  setFilter(""); // clear preset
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <StatsCard title="Total Volunteers" value={filteredVolunteers.length} icon={<FaUserFriends />} />
        <StatsCard title="Approved Volunteers" value={filteredVolunteers.filter(v => v.status === "Approved").length} icon={<FaCheckCircle />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Volunteer Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Top Volunteers</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={topVolunteers}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalraised" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <Table title="All Volunteers" columns={volunteerColumns} data={filteredVolunteers} />
      <Table title="Top Volunteers" columns={volunteerColumns} data={topVolunteers} />
    </div>
  );
};

export default Adminvolunteerpanel;
