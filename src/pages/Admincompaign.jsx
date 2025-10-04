// src/components/AdminCampaign.jsx
import React, { useState } from "react";

// Campaign table with actions for approve/reject/activate/complete
const AdminCampaign = ({ filterStart, filterEnd }) => {
  const initialData = [
    {
      title: "Clean Water Drive",
      creator: "Aranya",
      target: "$10,000",
      raised: "$8,500",
      deadline: "2025-10-15",
      status: "Pending",
      createddate: "2025-09-10",
    },
    {
      title: "School Supplies",
      creator: "Leslie",
      target: "$5,000",
      raised: "$4,200",
      deadline: "2025-11-01",
      status: "Pending",
      createddate: "2025-08-20",
    },
    {
      title: "Health Camp",
      creator: "Raj",
      target: "$15,000",
      raised: "$12,000",
      deadline: "2025-12-01",
      status: "Approved",
      createddate: "2025-07-15",
    },
    {
      title: "Tree Planting",
      creator: "Alex",
      target: "$3,000",
      raised: "$2,500",
      deadline: "2025-10-30",
      status: "Active",
      createddate: "2025-09-05",
    },
    {
      title: "Food Drive",
      creator: "Sam",
      target: "$7,000",
      raised: "$5,800",
      deadline: "2025-11-15",
      status: "Rejected",
      createddate: "2025-06-10",
    },
  ];

  const [campaigns, setCampaigns] = useState(initialData);

  const handleAction = (index, action) => {
    const updated = [...campaigns];
    switch (action) {
      case "approve":
        updated[index].status = "Approved";
        break;
      case "reject":
        updated[index].status = "Rejected";
        break;
      case "activate":
        updated[index].status = "Active";
        break;
      case "complete":
        updated[index].status = "Completed";
        break;
      default:
        break;
    }
    setCampaigns(updated);
  };

  // Filter campaigns by created date
  const filteredCampaigns = campaigns.filter(
    (row) =>
      new Date(row.createddate) >= filterStart &&
      new Date(row.createddate) <= filterEnd
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-md overflow-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Campaign Management</h2>
      <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-indigo-50 text-gray-700">
          <tr>
            <th className="px-4 py-2 border-b">Title</th>
            <th className="px-4 py-2 border-b">Creator</th>
            <th className="px-4 py-2 border-b">Target</th>
            <th className="px-4 py-2 border-b">Raised</th>
            <th className="px-4 py-2 border-b">Deadline</th>
            <th className="px-4 py-2 border-b">Status</th>
            <th className="px-4 py-2 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredCampaigns.map((row, idx) => (
            <tr
              key={idx}
              className="hover:bg-gray-50 transition border-b border-gray-100"
            >
              <td className="px-4 py-2">{row.title}</td>
              <td className="px-4 py-2">{row.creator}</td>
              <td className="px-4 py-2">{row.target}</td>
              <td className="px-4 py-2">{row.raised}</td>
              <td className="px-4 py-2">{row.deadline}</td>
              <td className="px-4 py-2">
                <span
                  className={`px-2 py-1 rounded text-white text-xs ${
                    row.status === "Pending"
                      ? "bg-yellow-400"
                      : row.status === "Approved"
                      ? "bg-blue-500"
                      : row.status === "Active"
                      ? "bg-green-500"
                      : row.status === "Rejected"
                      ? "bg-red-500"
                      : "bg-gray-500"
                  }`}
                >
                  {row.status}
                </span>
              </td>
              <td className="px-4 py-2 space-x-2">
                {row.status === "Pending" && (
                  <>
                    <button
                      onClick={() => handleAction(idx, "approve")}
                      className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleAction(idx, "reject")}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </>
                )}
                {row.status === "Approved" && (
                  <button
                    onClick={() => handleAction(idx, "activate")}
                    className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Activate
                  </button>
                )}
                {row.status === "Active" && (
                  <button
                    onClick={() => handleAction(idx, "complete")}
                    className="px-2 py-1 bg-gray-700 text-white rounded hover:bg-gray-800"
                  >
                    Complete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminCampaign;
