// AdminAuditLogs.jsx
import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Filter } from "lucide-react"; // Using filter icon

const Table = ({ title, columns, data }) => (
  <div className="bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-lg font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-indigo-50 text-gray-700">
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className="px-4 py-2 border-b border-gray-200 font-medium"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr
              key={idx}
              className="hover:bg-gray-50 transition border-b border-gray-100"
            >
              {columns.map((col) => (
                <td key={col} className="px-4 py-2 text-gray-700">
                  {row[col.toLowerCase().replace(/\s/g, '')]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AdminAuditLogs = () => {
  const [filterType, setFilterType] = useState("monthly");
  const [startDate, setStartDate] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
  );
  const [endDate, setEndDate] = useState(new Date());

  useEffect(() => {
    if (filterType === "custom") return;
    const today = new Date();
    let newStartDate;
    switch (filterType) {
      case "today":
        newStartDate = new Date(today);
        break;
      case "weekly":
        newStartDate = new Date(today);
        newStartDate.setDate(today.getDate() - 7);
        break;
      case "monthly":
        newStartDate = new Date(today.getFullYear(), today.getMonth(), 1);
        break;
      case "yearly":
        newStartDate = new Date(today.getFullYear(), 0, 1);
        break;
      default:
        newStartDate = new Date(today.getFullYear(), today.getMonth(), 1);
    }
    setStartDate(newStartDate);
    setEndDate(today);
  }, [filterType]);

  const auditColumns = ["User", "Action", "Module", "Status", "Timestamp"];
  const auditData = [
    { user: "Admin1", action: "Approved Donation", module: "Donations", status: "Success", timestamp: "2025-09-28 10:15" },
    { user: "Volunteer1", action: "Created Campaign", module: "Campaigns", status: "Success", timestamp: "2025-09-27 14:20" },
    { user: "Admin2", action: "Deleted User", module: "Users", status: "Success", timestamp: "2025-09-26 11:05" },
  ];

  const filteredData = auditData.filter(
    (row) =>
      new Date(row.timestamp) >= startDate && new Date(row.timestamp) <= endDate
  );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <select
            className="p-2 border rounded"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="today">Today</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
            <option value="custom">Custom</option>
          </select>
          {filterType === "custom" && (
            <div className="flex space-x-2">
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                selectsStart
                startDate={startDate}
                endDate={endDate}
                className="p-2 border rounded"
                placeholderText="Start Date"
              />
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                selectsEnd
                startDate={startDate}
                endDate={endDate}
                minDate={startDate}
                className="p-2 border rounded"
                placeholderText="End Date"
              />
            </div>
          )}
        </div>
      </div>

      <Table title="System Audit Logs" columns={auditColumns} data={filteredData} />
    </div>
  );
};

export default AdminAuditLogs;
