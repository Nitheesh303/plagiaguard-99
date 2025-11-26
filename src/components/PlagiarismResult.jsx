import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function PlagiarismResult() {
  const { submissions = [], currentStudent = "Alice" } = useContext(AppContext);
  const studentSubs = submissions.filter(
    (sub) => sub?.student?.toLowerCase() === currentStudent.toLowerCase()
  );

  const navigate = useNavigate();

  const getPlagiarismColor = (p) => {
    if (p > 20) return "red";
    if (p > 10) return "yellow";
    return "green";
  };

  const downloadReport = () => alert("Download report feature coming soon!");

  const goToReport = (assignmentId) => {
    navigate("/reports", { state: { assignmentId } });
  };

  if (studentSubs.length === 0) {
    return (
      <div className="p-6 text-gray-700">
        <h1 className="text-2xl font-bold mb-4">No Submissions Yet</h1>
        <Link to="/upload" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          📤 Upload Assignment
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <Link
          to="/student"
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition"
        >
          ← Back to Dashboard
        </Link>

        <div className="flex gap-3">
          <Link
            to="/upload"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <span>📤</span>
            <span>New Upload</span>
          </Link>
          <button
            onClick={downloadReport}
            className="inline-flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            <span>📥</span>
            <span>Download Report</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Submissions List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-4 py-3 border-b border-gray-200">
              <h2 className="font-medium text-gray-900">Your Submissions</h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-[500px] overflow-y-auto">
              {studentSubs.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => goToReport(sub.id)}
                  className={`w-full text-left px-4 py-4 hover:bg-gray-50 transition-colors`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-gray-900 text-sm">{sub.assignment}</h3>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        getPlagiarismColor(sub.plagiarism) === "red"
                          ? "bg-red-100 text-red-800"
                          : getPlagiarismColor(sub.plagiarism) === "yellow"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {sub.plagiarism}% plagiarism
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{sub.score != null ? `${sub.score}% Score` : "Pending"}</span>
                    <span className="text-xs italic text-gray-400">{sub.date || "N/A"}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Optional: Detailed result preview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-gray-600">Click a submission to view the full report</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
