import React, { useContext, useState, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { AppContext } from "../context/AppContext";

// Summary Card Component
const SummaryCard = ({ title, value, color }) => {
  // Map colors to actual Tailwind classes
  const colorMap = {
    blue: "from-blue-200 to-blue-50 border-blue-300",
    red: "from-red-200 to-red-50 border-red-300",
    green: "from-green-200 to-green-50 border-green-300",
    purple: "from-purple-200 to-purple-50 border-purple-300",
  };

  const classes = colorMap[color] || "from-gray-200 to-gray-50 border-gray-300";

  return (
    <div
      className={`p-5 rounded-2xl shadow-md backdrop-blur-sm bg-gradient-to-br ${classes} hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300`}
    >
      <h3 className="text-gray-700 font-semibold">{title}</h3>
      <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  );
};

const InstructorDashboard = () => {
  const { submissions, setSubmissions } = useContext(AppContext);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const tableRef = useRef(null);

  // Filter & sort submissions
  let filtered = submissions.filter(
    (sub) =>
      sub.student.toLowerCase().includes(search.toLowerCase()) ||
      sub.assignment.toLowerCase().includes(search.toLowerCase())
  );

  if (sortBy === "score") filtered.sort((a, b) => b.score - a.score);
  if (sortBy === "plagiarism") filtered.sort((a, b) => b.plagiarism - a.plagiarism);
  if (sortBy === "student") filtered.sort((a, b) => a.student.localeCompare(b.student));

  // Stats
  const averageScore =
    filtered.reduce((acc, cur) => acc + (cur.score || 0), 0) / (filtered.length || 1);
  const averagePlagiarism =
    filtered.reduce((acc, cur) => acc + (cur.plagiarism || 0), 0) / (filtered.length || 1);
  const totalSubmissions = filtered.length;
  const maxScore = Math.max(...filtered.map((s) => s.score || 0));

  // Editable handlers
  const handleScoreChange = (id, value) =>
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, score: Number(value) } : sub
      )
    );

  const handlePlagiarismChange = (id, value) =>
    setSubmissions(
      submissions.map((sub) => {
        if (sub.id === id) {
          const newPlag = Number(value);
          const newStatus = newPlag >= 15 ? "Rejected" : sub.status || "Pending";
          return { ...sub, plagiarism: newPlag, status: newStatus };
        }
        return sub;
      })
    );

  const handleFeedbackChange = (id, value) =>
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, feedback: value } : sub
      )
    );

  const handleStatusChange = (id, status) =>
    setSubmissions(
      submissions.map((sub) =>
        sub.id === id ? { ...sub, status } : sub
      )
    );

  // CSV export
  const exportCSV = () => {
    const headers = ["Student", "Assignment", "Score", "Plagiarism", "Feedback", "Status"];
    const rows = filtered.map((sub) => [
      sub.student,
      sub.assignment,
      sub.score,
      sub.plagiarism,
      sub.feedback,
      sub.status || "Pending",
    ]);
    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map((e) => e.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "submissions.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Instructor Dashboard</h1>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard title="Average Score" value={averageScore.toFixed(2)} color="blue" />
        <SummaryCard title="Average Plagiarism" value={averagePlagiarism.toFixed(2)} color="red" />
        <SummaryCard title="Total Submissions" value={totalSubmissions} color="green" />
        <SummaryCard title="Highest Score" value={maxScore} color="purple" />
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <input
          type="text"
          placeholder="Search by student or assignment..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full md:w-1/3 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <select
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 w-full md:w-1/4 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        >
          <option value="">Sort By</option>
          <option value="score">Score</option>
          <option value="plagiarism">Plagiarism</option>
          <option value="student">Student</option>
        </select>
      </div>

      {/* Table */}
      <div ref={tableRef} className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-200 mb-8">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
            <tr>
              <th className="px-4 py-3 border-b text-left">Student</th>
              <th className="px-4 py-3 border-b text-left">Assignment</th>
              <th className="px-4 py-3 border-b text-center">Score</th>
              <th className="px-4 py-3 border-b text-center">Plagiarism %</th>
              <th className="px-4 py-3 border-b text-left">Feedback</th>
              <th className="px-4 py-3 border-b text-center">Status</th>
              <th className="px-4 py-3 border-b text-center">Actions</th>
              <th className="px-4 py-3 border-b text-center">Download</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((sub) => (
              <tr
                key={sub.id}
                className={`transition-all hover:bg-gray-50 ${
                  sub.plagiarism >= 15
                    ? "bg-red-50"
                    : sub.score < 50
                    ? "bg-yellow-50"
                    : "bg-green-50"
                }`}
              >
                <td className="px-4 py-3 border-b">{sub.student}</td>
                <td className="px-4 py-3 border-b">{sub.assignment}</td>
                <td className="px-4 py-3 border-b text-center">
                  <input
                    type="number"
                    value={sub.score || ""}
                    min={0}
                    max={100}
                    onChange={(e) => handleScoreChange(sub.id, e.target.value)}
                    className="border rounded p-1 w-16 text-center shadow-sm focus:ring-2 focus:ring-blue-400"
                  />
                </td>
                <td className="px-4 py-3 border-b text-center">
                  <input
                    type="number"
                    value={sub.plagiarism || ""}
                    min={0}
                    max={100}
                    onChange={(e) => handlePlagiarismChange(sub.id, e.target.value)}
                    className={`border rounded p-1 w-16 text-center shadow-sm focus:ring-2 ${
                      sub.plagiarism >= 20 ? "focus:ring-red-400" : "focus:ring-green-400"
                    }`}
                  />
                </td>
                <td className="px-4 py-3 border-b">
                  <textarea
                    value={sub.feedback || ""}
                    onChange={(e) => handleFeedbackChange(sub.id, e.target.value)}
                    className="border rounded-lg p-2 w-full shadow-sm focus:ring-2 focus:ring-green-400"
                    placeholder="Add feedback..."
                  />
                </td>
                <td className="px-4 py-3 border-b text-center">
                  <span
                    className={`px-2 py-1 rounded-full text-white text-sm ${
                      sub.status === "Rejected"
                        ? "bg-red-500"
                        : sub.status === "Reviewed"
                        ? "bg-green-500"
                        : sub.status === "Flagged"
                        ? "bg-yellow-500"
                        : "bg-gray-400"
                    }`}
                  >
                    {sub.status || "Pending"}
                  </span>
                </td>
                <td className="px-4 py-3 border-b text-center flex gap-2 justify-center">
                  <button
                    className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    onClick={() => handleStatusChange(sub.id, "Reviewed")}
                  >
                    ✅
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    onClick={() => handleStatusChange(sub.id, "Flagged")}
                  >
                    ⚠️
                  </button>
                </td>
                <td className="px-4 py-3 border-b text-center">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 shadow-sm"
                    onClick={() => alert(`Downloading ${sub.assignment}`)}
                  >
                    ⬇️ Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Scores Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart layout="vertical" data={filtered} margin={{ left: 50 }}>
              <XAxis type="number" />
              <YAxis type="category" dataKey="student" />
              <Tooltip />
              <Legend />
              <Bar dataKey="score" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-100">
          <h2 className="text-lg font-semibold mb-3 text-gray-700">Plagiarism Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart layout="vertical" data={filtered} margin={{ left: 50 }}>
              <XAxis type="number" />
              <YAxis type="category" dataKey="student" />
              <Tooltip />
              <Legend />
              <Bar dataKey="plagiarism" radius={[6, 6, 0, 0]}>
                {filtered.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.plagiarism >= 15 ? "#EF4444" : "#10B981"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export CSV */}
      <div className="flex justify-end mt-6">
        <button
          onClick={exportCSV}
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 shadow-md transition-transform transform hover:-translate-y-0.5"
        >
          📤 Export CSV
        </button>
      </div>
    </div>
  );
};

export default InstructorDashboard;
