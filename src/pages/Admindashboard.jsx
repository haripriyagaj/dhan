// AdminDashboard.jsx
import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ChevronDown, Filter, LogOut } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import AdminUserPanel from "./adminuserpanel";
import AdminVolunteerPanel from "./adminvolunteerpanel";
import Admincompaign from "./Admincompaign";
import AdminAuditLogs from "./AdminAuditLogs";
import AdminSettings from "./AdminSettings";

// Sample chart data
const volunteerChartData = {
  weekly: [
    { name: "Mon", volunteers: 2 },
    { name: "Tue", volunteers: 4 },
    { name: "Wed", volunteers: 3 },
    { name: "Thu", volunteers: 5 },
    { name: "Fri", volunteers: 1 },
    { name: "Sat", volunteers: 3 },
    { name: "Sun", volunteers: 2 },
  ],
  yearly: [
    { name: "Jan", volunteers: 20 },
    { name: "Feb", volunteers: 15 },
    { name: "Mar", volunteers: 25 },
    { name: "Apr", volunteers: 18 },
    { name: "May", volunteers: 30 },
    { name: "Jun", volunteers: 22 },
    { name: "Jul", volunteers: 28 },
    { name: "Aug", volunteers: 26 },
    { name: "Sep", volunteers: 24 },
    { name: "Oct", volunteers: 30 },
    { name: "Nov", volunteers: 35 },
    { name: "Dec", volunteers: 40 },
  ],
};

const donationChartData = {
  weekly: [
    { name: "Mon", donations: 200 },
    { name: "Tue", donations: 400 },
    { name: "Wed", donations: 300 },
    { name: "Thu", donations: 500 },
    { name: "Fri", donations: 100 },
    { name: "Sat", donations: 300 },
    { name: "Sun", donations: 200 },
  ],
  yearly: [
    { name: "Jan", donations: 5000 },
    { name: "Feb", donations: 4500 },
    { name: "Mar", donations: 6000 },
    { name: "Apr", donations: 5200 },
    { name: "May", donations: 7000 },
    { name: "Jun", donations: 6500 },
    { name: "Jul", donations: 7200 },
    { name: "Aug", donations: 6800 },
    { name: "Sep", donations: 6400 },
    { name: "Oct", donations: 7500 },
    { name: "Nov", donations: 8000 },
    { name: "Dec", donations: 8500 },
  ],
};

// Stats Card
const StatsCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 shadow-md rounded-xl flex items-center space-x-4 hover:shadow-lg transition">
    <div className="text-indigo-600 text-3xl">{icon}</div>
    <div>
      <h3 className="text-sm font-medium text-gray-500">{title}</h3>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

// Table Component
const Table = ({ title, columns, data }) => (
  <div className="bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-indigo-50 text-gray-700">
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-4 py-2 border-b border-gray-200 font-medium">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-gray-50 transition border-b border-gray-100">
              {columns.map((col) => (
                <td key={col} className="px-4 py-2 text-gray-700">
                  {row[col.toLowerCase().replace(/\s/g, "")] || "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const Admindashboard = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [filterType, setFilterType] = useState("yearly");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), 0, 1));
  const [endDate, setEndDate] = useState(new Date());

  const sidebarItems = ["Dashboard", "Users", "Volunteers", "Campaigns", "Donations", "Audit Logs", "Settings"];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const stats = [
    { title: "Total Volunteers", value: 26, icon: "👥" },
    { title: "Active Campaigns", value: 12, icon: "🎯" },
    { title: "Total Donors", value: 54, icon: "💝" },
    { title: "Total Donations", value: "$32,400", icon: "💰" },
  ];

  const volunteerColumns = ["Name", "Campaigns", "Status", "Joined Date"];
  const volunteerData = [
    { name: "Aranya", campaigns: 3, status: "Approved", joineddate: "2025-09-01" },
    { name: "Leslie", campaigns: 1, status: "Pending", joineddate: "2025-08-15" },
    { name: "Raj", campaigns: 5, status: "Approved", joineddate: "2025-07-20" },
    { name: "Alex", campaigns: 2, status: "Approved", joineddate: "2025-09-10" },
    { name: "Sam", campaigns: 4, status: "Pending", joineddate: "2025-06-05" },
  ];

  const campaignColumns = ["Title","Creator","Target","Raised","Deadline","Status","Created Date"];
  const campaignData = [
    { title: "Clean Water Drive", creator: "Aranya", target: "$10,000", raised: "$8,500", deadline: "2025-10-15", status: "Active", createddate: "2025-09-10" },
    { title: "School Supplies", creator: "Leslie", target: "$5,000", raised: "$4,200", deadline: "2025-11-01", status: "Pending", createddate: "2025-08-20" },
  ];

  const renderContent = () => {
    switch(currentPage){
      case "dashboard":
        return (
          <>
            <h1 className="text-xl font-semibold text-gray-900 p-6"></h1>
            <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6">
              {stats.map(({ title, value, icon }) => (
                <StatsCard key={title} title={title} value={value} icon={icon} />
              ))}
            </div>
            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 flex-grow overflow-auto">
              <Table title="Volunteer Management" columns={volunteerColumns} data={volunteerData} />
              <Table title="Campaign Management" columns={campaignColumns} data={campaignData} />

              {/* Charts */}
              <div className="bg-white shadow-md rounded-xl p-6">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Volunteer Progress</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={volunteerChartData[filterType]}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="volunteers" fill="#4F46E5" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white shadow-md rounded-xl p-6">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">Donation Progress</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={donationChartData[filterType]}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="donations" fill="#EC4899" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );
      case "users":
        return <AdminUserPanel filterStart={startDate} filterEnd={endDate} />;
      case "volunteers":
        return <AdminVolunteerPanel filterStart={startDate} filterEnd={endDate} />;
      case "campaigns":
        return <Admincompaign filterStart={startDate} filterEnd={endDate} />;
      case "audit logs":
        return <AdminAuditLogs filterStart={startDate} filterEnd={endDate} />;
      case "settings":
        return <AdminSettings filterStart={startDate} filterEnd={endDate} />;
      default:
        return <div className="p-6 text-gray-800">Coming soon...</div>;
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="w-64 fixed top-0 left-0 bottom-0 bg-gradient-to-b from-indigo-700 to-indigo-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-indigo-600">Dhanalakshmi</div>
        <nav className="flex flex-col space-y-2 p-4 flex-grow overflow-auto">
          {sidebarItems.map((item)=>(
            <a key={item} href="#" onClick={(e)=>{e.preventDefault(); setCurrentPage(item.toLowerCase())}} className="px-4 py-2 rounded-lg hover:bg-indigo-600 transition">{item}</a>
          ))}
        </nav>
        <button onClick={handleLogout} className="flex items-center justify-center gap-2 p-3 m-4 bg-red-600 hover:bg-red-700 rounded-lg font-medium">
          <LogOut size={18}/> Logout
        </button>
      </aside>

      <div className="flex-grow flex flex-col ml-64">
        {currentPage === "dashboard" && (
  <header className="flex items-center justify-between bg-white p-4 shadow-md">
    <h1 className="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
    
    <div className="flex items-center space-x-4 relative">
      {/* Circular Filter Button */}
      <div className="relative">
        <button onClick={()=>setDropdownOpen(!dropdownOpen)} className="flex items-center space-x-1 bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition">
  <Filter className="w-4 h-4"/>
  <span className="capitalize">{filterType}</span>
  <ChevronDown className="w-4 h-4"/>
</button>
        {dropdownOpen && (
          <div className="absolute right-0 mt-14 w-40 bg-white shadow-lg rounded-md z-50">
            {["weekly","yearly","monthly","default"].map((type)=>(
              <div
                key={type}
                onClick={()=>{setFilterType(type); setDropdownOpen(false)}}
                className="px-4 py-2 text-gray-700 hover:bg-indigo-50 cursor-pointer capitalize"
              >
                {type}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Profile */}
      <div className="rounded-full bg-indigo-100 w-10 h-10 flex items-center justify-center text-indigo-700 font-bold">
        I
      </div>
    </div>
  </header>
)}

        {renderContent()}
      </div>
    </div>
  );
};

export default Admindashboard;
