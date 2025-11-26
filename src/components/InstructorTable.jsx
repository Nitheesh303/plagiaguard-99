import React, { useState } from "react";
import Header from "../components/Header";

export default function InstructorDashboard() {
  const initialSubmissions = [
    { id: 1, student: "Alice", assignment: "Assignment1.docx", marks: 80, plagiarism: 15 },
    { id: 2, student: "Bob", assignment: "Assignment1.docx", marks: 55, plagiarism: 30 },
  ];

  const [submissions, setSubmissions] = useState(initialSubmissions);

  const handleGradeChange = (id, value) => {
    setSubmissions(submissions.map(sub =>
      sub.id === id ? { ...sub, marks: Number(value) } : sub
    ));
  };

  const handlePlagiarismChange = (id, value) => {
    setSubmissions(submissions.map(sub =>
      sub.id === id ? { ...sub, plagiarism: Number(value) } : sub
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-bold mb-6">Instructor Dashboard</h1>

        <div className="bg-white shadow-md rounded-lg border border-gray-200 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Assignment</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Marks</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Plagiarism %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {submissions.map(sub => (
                <tr key={sub.id}>
                  <td className="px-6 py-4 text-gray-700">{sub.student}</td>
                  <td className="px-6 py-4 text-gray-700">{sub.assignment}</td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      value={sub.marks}
                      min={0}
                      max={100}
                      className="border border-gray-300 rounded px-2 py-1 w-20"
                      onChange={(e) => handleGradeChange(sub.id, e.target.value)}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      value={sub.plagiarism}
                      min={0}
                      max={100}
                      className={`border rounded px-2 py-1 w-20 ${
                        sub.plagiarism > 20 ? "border-red-500" : "border-green-500"
                      }`}
                      onChange={(e) => handlePlagiarismChange(sub.id, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
