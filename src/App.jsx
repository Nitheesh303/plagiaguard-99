
// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AppProvider from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

// Pages
import Upload from "./components/FileUpload";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Results from "./components/PlagiarismResult";
import Reports from "./components/ReportCard";
import ManageAssignments from "./pages/ManageAssignments";
import InstructorPage from "./components/InstructorPage";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [role, setRole] = useState("student"); // default role

  // Routes per role
  const studentRoutes = [
    { path: "/student-dashboard", label: "Dashboard", icon: "👨‍🎓", element: <StudentDashboard /> },
    { path: "/upload", label: "Upload", icon: "📤", element: <Upload /> },
    { path: "/results", label: "Results", icon: "🔍", element: <Results /> },
    { path: "/reports", label: "Reports", icon: "📋", element: <Reports /> },
  ];

  const instructorRoutes = [

    { path: "/instructor-dashboard", label: "Dashboard", icon: "👩‍🏫", element: <InstructorDashboard /> },
    { path: "/manage-assignments", label: "Manage", icon: "📋", element: <ManageAssignments /> },
  
  ];
  

  const activeRoutes = role === "student" ? studentRoutes : instructorRoutes;

  return (
    <AppProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-50">
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} routes={activeRoutes} />

          <div className="flex-1 flex flex-col">
            <Topbar role={role} setRole={setRole} setSidebarOpen={setSidebarOpen} />

            <main className="p-6">
              <Routes>
                {activeRoutes.map((route) => (
                  <Route key={route.path} path={route.path} element={route.element} />
                ))}
                <Route
                  path="*"
                  element={
                    <Navigate
                      to={role === "student" ? "/student-dashboard" : "/instructor-dashboard"}
                      replace
                    />
                  }
                />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AppProvider>
  );
}
