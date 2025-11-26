import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = ({ open, setOpen, routes }) => {
  const location = useLocation();

  return (
    <>
      {/* Hamburger Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 flex flex-col justify-between w-8 h-6 focus:outline-none group"
      >
        {/* Three lines (animated into X when open) */}
        <span
          className={`block h-1 w-full bg-blue-600 rounded transition-all duration-300 ${
            open ? "rotate-45 translate-y-2.5 bg-white" : ""
          }`}
        ></span>
        <span
          className={`block h-1 w-full bg-blue-600 rounded transition-all duration-300 ${
            open ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`block h-1 w-full bg-blue-600 rounded transition-all duration-300 ${
            open ? "-rotate-45 -translate-y-2.5 bg-white" : ""
          }`}
        ></span>
      </button>

      {/* Overlay (dark background when open) */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-50 h-screen w-64 bg-gradient-to-b from-blue-600 to-indigo-500 text-white shadow-2xl transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-center h-16 border-b border-white/20">
          <h1 className="text-2xl font-bold">PlagiaGuard</h1>
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {routes.map((route) => (
            <Link
              key={route.path}
              to={route.path}
              onClick={() => setOpen(false)}
              className={`group flex items-center px-6 py-3 my-2 rounded-lg transition-all duration-300 transform 
                hover:scale-105 hover:shadow-lg hover:bg-white/20 ${
                  location.pathname === route.path
                    ? "bg-white/30 scale-105 shadow-xl"
                    : ""
                }`}
            >
              {/* Jumping Icon */}
              <span
                className={`mr-3 text-xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:animate-bounce ${
                  location.pathname === route.path
                    ? "text-yellow-300 animate-bounce"
                    : ""
                }`}
              >
                {route.icon}
              </span>
              <span className="font-medium group-hover:text-yellow-200">
                {route.label}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
