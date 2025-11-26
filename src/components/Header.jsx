// src/components/Header.jsx
// src/components/Header.jsx
// src/components/Header.jsx
import React, { useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Header() {
  const location = useLocation();
  const { role, setRole } = useContext(AppContext);

  // Navigation items for both roles
  const navItems = [
    { path: "/", label: "Student Dashboard", icon: "🎓", roles: ["student"] },
    { path: "/instructor", label: "Instructor Dashboard", icon: "👨‍🏫", roles: ["instructor"] },
    { path: "/upload", label: "Upload", icon: "📤", roles: ["student"] },
    { path: "/results", label: "Results", icon: "🔍", roles: ["student"] },
    { path: "/reports", label: "Reports", icon: "📋", roles: ["student", "instructor"] },
  ];

  // Filter links based on current role
  const filteredNav = navItems.filter((item) => item.roles.includes(role));

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">PG</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PlagiaGuard</span>
          </Link>

          {/* Navigation */}
          <nav className="flex space-x-8">
            {filteredNav.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Role Toggle and Profile */}
          <div className="flex items-center space-x-4">
            {/* Role Switch */}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border p-1 rounded"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
            </select>

            {/* User Profile */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-sm">👤</span>
              </div>
              <span className="text-sm text-gray-700">
                {role === "student" ? "Student" : "Instructor"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
