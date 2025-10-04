import React from 'react';
import { useNavigate } from "react-router-dom";
const VolunteerProfile = ({ profile }) => {
  // Default fallback profile if nothing is passed
  const navigate = useNavigate();
  const defaultProfile = {
    fullName: 'Hari Priya',
    displayName: 'Hari Priya',
    email: 'haripriyasa123@gmail.com',
    country: 'India',
    state: 'Tamil Nadu',
    language: 'English',
    timezone: '(GMT +05:30) India Standard Time (Asia/Kolkata)',
    gender: "I'd prefer not to say",
    role: 'Volunteer',
    joinedOn: 'March 2024',
  };

  const data = profile || defaultProfile;

  // Safely generate initials
  const initials = data.fullName
    ? data.fullName
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
    : '?';

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-green-700 text-white py-6 shadow-md">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-6">
          <h1 className="text-2xl font-bold">🌿 Dhanalakshmi Foundation</h1>
          <button className="bg-white text-green-700 font-medium px-4 py-2 rounded hover:bg-gray-200 transition">
            Logout
          </button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-lg p-8 mt-10 shadow-lg">
        <h2 className="text-3xl font-semibold mb-8 border-b pb-4">Volunteer Profile</h2>

        <div className="flex items-center mb-10">
          <div className="w-20 h-20 rounded-full bg-green-600 flex items-center justify-center text-3xl font-bold text-white mr-6 shadow-md">
            {initials}
          </div>
          <div>
            <div className="text-2xl font-bold">{data.fullName}</div>
            <div className="text-gray-600">{data.email}</div>
            <div className="text-green-700 font-medium mt-1">{data.role}</div>
            <div className="text-gray-500 text-sm">Joined {data.joinedOn}</div>
          </div>
          <button className="ml-auto bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 transition">
            Edit Profile
          </button>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="text-gray-500 text-sm">Full Name</div>
            <div className="text-lg">{data.fullName}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Display Name</div>
            <div className="text-lg">{data.displayName}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Gender</div>
            <div className="text-lg">{data.gender}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Country/Region</div>
            <div className="text-lg">{data.country}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">State</div>
            <div className="text-lg">{data.state}</div>
          </div>
          <div>
            <div className="text-gray-500 text-sm">Language</div>
            <div className="text-lg">{data.language}</div>
          </div>
          <div className="md:col-span-2">
            <div className="text-gray-500 text-sm">Time Zone</div>
            <div className="text-lg">{data.timezone}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerProfile;
