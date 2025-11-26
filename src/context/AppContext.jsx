

// src/context/AppContext.jsx
import React, { createContext, useState } from "react";

// Create the context
export const AppContext = createContext();

// Sample submissions for multiple students
const sampleSubmissions = [
  { 
    id: 1,
    student: "Nitheesh",
    assignment: "COA",
    score: 92,
    plagiarism: 5,
    feedback: "Great work! Keep it up.",
    version: 1,
    uploadedAt: "2025-10-20 10:30 AM"
  },
  { 
    id: 2,
    student: "Srinivas",
    assignment: "OOPD",
    score: 78,
    plagiarism: 15,
    feedback: "Good attempt, check experiment 3.",
    version: 1,
    uploadedAt: "2025-10-19 11:00 AM"
  },
  { 
    id: 3,
    student: "Akhil",
    assignment: "CS",
    score: 65,
    plagiarism: 25,
    feedback: "Plagiarism is high, rewrite sections 2-3.",
    version: 1,
    uploadedAt: "2025-10-18 09:45 AM"
  },
  { 
    id: 4,
    student: "Praneeth",
    assignment: "EOD",
    score: 88,
    plagiarism: 10,
    feedback: "Well-written essay.",
    version: 1,
    uploadedAt: "2025-10-21 02:20 PM"
  },
  { 
    id: 5,
    student: "Harini",
    assignment: "COA",
    score: 55,
    plagiarism: 30,
    feedback: "Needs improvement.",
    version: 1,
    uploadedAt: "2025-10-22 01:15 PM"
  },
  { 
    id: 6,
    student: "Sukanya",
    assignment: "EOD",
    score: 82,
    plagiarism: 8,
    feedback: "Good calculations.",
    version: 1,
    uploadedAt: "2025-10-20 03:30 PM"
  }
];

export default function AppProvider({ children }) {
  const [submissions, setSubmissions] = useState(sampleSubmissions);
  const [currentStudent, setCurrentStudent] = useState("Nitheesh"); // default student

  return (
    <AppContext.Provider
      value={{ submissions, setSubmissions, currentStudent, setCurrentStudent }}
    >
      {children}
    </AppContext.Provider>
  );
}
