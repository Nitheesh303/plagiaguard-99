import React from "react";
import { Link } from "react-router-dom";
import { UserCircleIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-2xl">PlagiaGuard</h1>
      <ul className="flex gap-6 items-center">
        <li><Link to="/" className="hover:underline">Student</Link></li>
        <li><Link to="/instructor" className="hover:underline">Instructor</Link></li>
        <li><UserCircleIcon className="w-8 h-8"/></li>
      </ul>
    </nav>
  );
}
