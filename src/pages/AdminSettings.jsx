// AdminSettings.jsx
import React, { useState } from "react";

const AdminSettings = () => {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@example.com",
    password: "",
  });

  const [notifications, setNotifications] = useState({
    donation: true,
    campaign: false,
  });

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

      {/* Profile Section */}
      <div className="bg-white p-6 shadow-md rounded-xl mb-6">
        <h2 className="text-lg font-semibold mb-4">Profile</h2>
        <div className="flex flex-col space-y-4">
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            placeholder="Name"
            className="p-2 border rounded"
          />
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            placeholder="Email"
            className="p-2 border rounded"
          />
          <input
            type="password"
            name="password"
            value={profile.password}
            onChange={handleProfileChange}
            placeholder="New Password"
            className="p-2 border rounded"
          />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
            Save Profile
          </button>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white p-6 shadow-md rounded-xl">
        <h2 className="text-lg font-semibold mb-4">Notifications</h2>
        <div className="flex flex-col space-y-3">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={notifications.donation}
              onChange={() =>
                setNotifications({ ...notifications, donation: !notifications.donation })
              }
              className="w-4 h-4"
            />
            <span>Donation Notifications</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={notifications.campaign}
              onChange={() =>
                setNotifications({ ...notifications, campaign: !notifications.campaign })
              }
              className="w-4 h-4"
            />
            <span>Campaign Notifications</span>
          </label>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
