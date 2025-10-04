// src/pages/VolunteerDashboard.jsx
import React, { useState, useEffect } from "react";
import { Plus, Bell, Menu, X } from "lucide-react";
import VolunteerProfile from "./Volunteerprofile";
import VolunteerCampaigns from "./VolunteerCampaigns";
import {LogOut} from "lucide-react";
import {useNavigate} from "react-router-dom";

const VolunteerDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCampaignForm, setShowCampaignForm] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const navigate = useNavigate();

const handleLogout = () => {
  // Clear user session / dashboard data if needed
  localStorage.removeItem("dashboardData");
  localStorage.removeItem("authToken"); // if you store token
  // Redirect to login page
  navigate("/login");
};

  // Dashboard state
  const [dashboard, setDashboard] = useState({
    profile: { name: "Priya Sharma", email: "priya.sharma@email.com" },
    summary: { totalCampaigns: 5, approved: 2, pending: 2, rejected: 1 },
    campaigns: [
      { title: "Tree Plantation", date: "2025-10-10", status: "Pending" },
      { title: "Food Drive", date: "2025-10-15", status: "Approved" },
      { title: "Health Camp", date: "2025-10-20", status: "Rejected", adminReason: "Incomplete details" },
      { title: "Beach Cleanup", date: "2025-11-01", status: "Pending" },
      { title: "Blood Donation", date: "2025-11-10", status: "Approved" },
    ],
    notifications: [],
  });

  // Persist data in localStorage
  useEffect(() => {
    const storedData = localStorage.getItem("dashboardData");
    if (storedData) setDashboard(JSON.parse(storedData));
  }, []);

  useEffect(() => {
    localStorage.setItem("dashboardData", JSON.stringify(dashboard));
  }, [dashboard]);

  // Handle new campaign submission
  const handleNewCampaignSubmit = (data) => {
    const newCampaign = {
      title: data.name,
      date: data.deadline || new Date().toISOString().split("T")[0],
      status: "Pending",
      ...data,
    };
    setDashboard((prev) => {
      const updatedCampaigns = [...prev.campaigns, newCampaign];
      const pending = updatedCampaigns.filter((c) => c.status === "Pending").length;
      const approved = updatedCampaigns.filter((c) => c.status === "Approved").length;
      const rejected = updatedCampaigns.filter((c) => c.status === "Rejected").length;
      return {
        ...prev,
        campaigns: updatedCampaigns,
        summary: { totalCampaigns: updatedCampaigns.length, pending, approved, rejected },
        notifications: [
          ...prev.notifications,
          {
            title: `Campaign "${data.name}" submitted for approval!`,
            time: new Date().toLocaleTimeString(),
          },
        ],
      };
    });
    setShowCampaignForm(false);
    setActiveMenu("Campaigns");
    setFilterStatus("All");
  };

  // Auto-update pending campaigns randomly
  useEffect(() => {
    const timer = setInterval(() => {
      setDashboard((prev) => {
        let updatedNotifications = [...prev.notifications];
        const updatedCampaigns = prev.campaigns.map((c) => {
          if (c.status === "Pending") {
            const newStatus = Math.random() > 0.5 ? "Approved" : "Rejected";
            updatedNotifications.push({
              title: `Your campaign "${c.title}" has been ${newStatus}!`,
              time: new Date().toLocaleTimeString(),
            });
            return { ...c, status: newStatus, adminReason: newStatus === "Rejected" ? "Admin reviewed and rejected" : "" };
          }
          return c;
        });
        const approved = updatedCampaigns.filter((c) => c.status === "Approved").length;
        const rejected = updatedCampaigns.filter((c) => c.status === "Rejected").length;
        const pending = updatedCampaigns.filter((c) => c.status === "Pending").length;
        return { ...prev, campaigns: updatedCampaigns, summary: { totalCampaigns: updatedCampaigns.length, approved, pending, rejected }, notifications: updatedNotifications.slice(-5) };
      });
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  // Summary card filter handler
  const handleSummaryClick = (key) => {
    if (key === "totalCampaigns") setFilterStatus("All");
    else setFilterStatus(key.charAt(0).toUpperCase() + key.slice(1));
    setActiveMenu("Campaigns");
  };

  // Filtered campaigns
  const displayedCampaigns = dashboard.campaigns
    .filter((c) => c.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((c) => (filterStatus === "All" ? true : c.status === filterStatus))
    .sort((a, b) =>
      sortOrder === "asc"
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date)
    );

  const menuItems = ["Dashboard", "Profile", "Campaigns", "Settings"];

  // Render content
  const renderContent = () => {
    switch (activeMenu) {
      case "Dashboard":
        return (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {["totalCampaigns", "approved", "pending", "rejected"].map((key) => (
              <div
                key={key}
                className={`bg-white shadow-xl rounded-2xl p-6 flex flex-col gap-2 border-l-4 cursor-pointer ${
                  key === "approved"
                    ? "border-green-500"
                    : key === "pending"
                    ? "border-yellow-500"
                    : key === "rejected"
                    ? "border-red-500"
                    : "border-gray-500"
                }`}
                onClick={() => handleSummaryClick(key)}
              >
                <p className="font-medium capitalize">{key}</p>
                <h3 className="text-3xl font-bold">{dashboard.summary[key]}</h3>
              </div>
            ))}
          </div>
        );
      case "Profile":
        return <VolunteerProfile profile={dashboard.profile} />;
      case "Campaigns":
        return (
          <>
            <div className="flex justify-end mb-4">
              <button
                onClick={() => setShowCampaignForm(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
              >
                <Plus size={20} /> Create Campaign
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {displayedCampaigns.map((c, idx) => (
                <div
                  key={idx}
                  className="bg-white shadow-xl rounded-2xl p-6 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
                  onClick={() => setSelectedCampaign(c)}
                >
                  <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                  <p className="text-gray-500 mb-4">Date: {c.date}</p>
                  <span
                    className={`px-3 py-1 rounded-full text-white font-medium self-start ${
                      c.status === "Approved"
                        ? "bg-green-600"
                        : c.status === "Rejected"
                        ? "bg-red-600"
                        : "bg-yellow-500"
                    }`}
                  >
                    {c.status}
                  </span>
                  {c.documents && <p className="text-gray-500 mt-2 text-sm">📎 {c.documents.name}</p>}
                  {c.adminReason && c.status === "Rejected" && (
                    <p className="text-red-600 mt-2 text-sm font-medium">Reason: {c.adminReason}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Campaign Form Modal */}
            {/* Campaign Form Modal */}
{showCampaignForm && (
  <>
     <div
      className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40"
      onClick={() => setShowCampaignForm(false)}
    ></div>

    {/* Modal */}
    <div
      className="fixed top-1/2 transform -translate-y-1/2 
                 w-[85%] max-w-[1200px] h-[85vh] bg-white rounded-3xl shadow-2xl z-50 overflow-auto p-6"
      style={{
        left: "calc(16rem + 40px)" // sidebar width + some margin
      }}
    >
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowCampaignForm(false)}
          className="text-gray-600 hover:text-gray-800 transition-colors"
        >
          <X size={28} />
        </button>
      </div>
      {/* Blogger-like editor component */}
      <VolunteerCampaigns
        closePopup={() => setShowCampaignForm(false)}
        onSubmit={handleNewCampaignSubmit}
      />
    </div>
  </>
)}


            {/* Campaign Details Modal */}
            {selectedCampaign && (
              <>
                <div
                  className="fixed inset-0 bg-black bg-opacity-30 z-40"
                  onClick={() => setSelectedCampaign(null)}
                ></div>
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white shadow-2xl rounded-2xl z-50 p-6">
                  <div className="flex justify-between mb-4">
                    <h3 className="text-2xl font-bold">{selectedCampaign.title}</h3>
                    <button onClick={() => setSelectedCampaign(null)}>
                      <X size={24} />
                    </button>
                  </div>
                  <p><strong>Date:</strong> {selectedCampaign.date}</p>
                  <p><strong>Status:</strong> {selectedCampaign.status}</p>
                  {selectedCampaign.adminReason && selectedCampaign.status === "Rejected" && (
                    <p className="text-red-600"><strong>Reason:</strong> {selectedCampaign.adminReason}</p>
                  )}
                  {selectedCampaign.hospital && <p><strong>Hospital:</strong> {selectedCampaign.hospital}</p>}
                  {selectedCampaign.ageOrCondition && <p><strong>Condition / Age:</strong> {selectedCampaign.ageOrCondition}</p>}
                  {selectedCampaign.fundAmount && <p><strong>Fund Needed:</strong> ₹{selectedCampaign.fundAmount}</p>}
                  {selectedCampaign.story && <p><strong>Story:</strong> {selectedCampaign.story}</p>}
                  {selectedCampaign.description && <p><strong>Description:</strong> {selectedCampaign.description}</p>}
                  {selectedCampaign.documents && <p>📎 {selectedCampaign.documents.name}</p>}
                </div>
              </>
            )}
          </>
        );
      case "Settings":
        return <div className="p-6 text-gray-800">Settings Section</div>;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 w-64 bg-white shadow-xl p-6 flex flex-col h-screen z-50 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-green-700">Volunteer</h1>
          <button className="md:hidden text-gray-600" onClick={() => setSidebarOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav className="flex flex-col gap-2 flex-grow">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveMenu(item)}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 font-medium ${
                activeMenu === item
                  ? "bg-green-100 text-green-700 shadow-lg"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
<button
  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 text-red-600 font-medium w-full"
  onClick={handleLogout} // your logout function
>
  <LogOut size={20} /> Logout
</button>

        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-40 md:hidden" onClick={toggleSidebar}></div>}

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 md:ml-64 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-gray-600" onClick={toggleSidebar}>
              <Menu size={24} />
            </button>
            <h2 className="text-3xl font-semibold text-gray-800">{activeMenu}</h2>
          </div>
          <div className="flex items-center gap-4 relative">
            <button onClick={() => setShowNotifications(!showNotifications)} className="relative">
              <Bell className="text-gray-500" />
              {dashboard.notifications.length > 0 && (
                <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                  {dashboard.notifications.length}
                </div>
              )}
            </button>
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center font-bold text-green-700">
              PS
            </div>
          </div>
        </header>

        {renderContent()}

        {/* Notifications */}
        {showNotifications && (
          <div className="fixed top-24 right-6 flex flex-col gap-3 z-50">
            {dashboard.notifications.map((n, i) => (
              <div key={i} className="bg-white shadow-xl rounded-2xl p-3 w-72 border-l-4 border-green-600">
                <p className="font-medium">{n.title}</p>
                <p className="text-sm text-gray-500">{n.time}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default VolunteerDashboard;
