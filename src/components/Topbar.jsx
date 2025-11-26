import React from "react";

export default function Topbar({ role, setRole, setSidebarOpen, sidebarOpen }) {
  return (
    <div className="flex items-center bg-white p-4 shadow-md border-b">
      {/* Hamburger: always visible on desktop */}
      <button
        className="bg-blue-600 text-white p-2 rounded-md mr-4"
        onClick={() => setSidebarOpen(prev => !prev)}
      >
        ☰
      </button>

      {/* Page Title with dynamic margin */}
      <h1
        className={`text-2xl font-bold text-blue-700 transition-all duration-300`}
        style={{ marginLeft: sidebarOpen ? "0px" : "0px" }} // optional fine-tune if needed
      >
        {role === "student" ? "Student Dashboard" : "Instructor Dashboard"}
      </h1>

      {/* Role Dropdown */}
      <div className="ml-auto flex items-center gap-4">
        <select
          value={role}
          onChange={e => setRole(e.target.value)}
          className="border rounded-lg px-3 py-2 shadow-md text-gray-700 font-semibold bg-white"
        >
          <option value="student">👨‍🎓 Student</option>
          <option value="instructor">👩‍🏫 Instructor</option>
        </select>
      </div>
    </div>
  );
}
