import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const UploadPage = () => {
  const { submissions, setSubmissions, currentStudent, setCurrentStudent } =
    useContext(AppContext);

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [submittedMap, setSubmittedMap] = useState({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [modalMsg, setModalMsg] = useState(null);

  const navigate = useNavigate();

  const students = ["Nitheesh", "Srinivas", "Akhil", "Praneeth", "Harini", "Sukanya"];

  const simulateUpload = (callback) => {
    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          callback();
        }
        return Math.min(prev + Math.floor(Math.random() * 12 + 5), 100);
      });
    }, 200);
  };

  const generateAutoScore = () => {
    const score = Math.floor(Math.random() * 51) + 50; // Score between 50–100
    let feedback = "";

    if (score >= 85) feedback = "Excellent work!";
    else if (score >= 70) feedback = "Good job, keep it up!";
    else if (score >= 50) feedback = "Needs improvement.";
    else feedback = "Work needs major revisions.";

    return { score, feedback };
  };

  const handleUpload = () => {
    if (!file) return setModalMsg("Please select a file to upload!");

    const now = new Date().toLocaleString();
    const plagiarism = Math.floor(Math.random() * 40);
    const { score, feedback: autoFeedback } = generateAutoScore();

    const existingVersions = submissions.filter(
      (s) =>
        s.student.toLowerCase() === currentStudent.toLowerCase() &&
        s.assignment === file.name
    );

    if (existingVersions.length > 0) {
      const lastVersion = existingVersions[existingVersions.length - 1];
      setModalMsg(
        `⚠️ Same submission detected!\n\nFile: ${file.name}\nPreviously uploaded by ${lastVersion.student} on ${lastVersion.uploadedAt}.\nThis will be saved as a new version (v${
          existingVersions.length + 1
        }).`
      );
    }

    const previousPlagiarism =
      existingVersions.length > 0
        ? existingVersions[existingVersions.length - 1].plagiarism
        : null;

    const newSubmission = {
      id: Date.now(),
      assignment: file.name,
      score,
      plagiarism,
      feedback: autoFeedback,
      student: currentStudent,
      version: existingVersions.length + 1,
      uploadedAt: now,
      plagiarismDiff:
        previousPlagiarism !== null ? plagiarism - previousPlagiarism : null,
    };

    simulateUpload(() => {
      setSubmissions([...submissions, newSubmission]);
      setFile(null);
      setProgress(0);
      setSubmittedMap({ ...submittedMap, [currentStudent]: true });
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const progressGlow =
    progress === 100 ? "shadow-lg shadow-green-400/50 animate-pulse" : "";

  const submitted = submittedMap[currentStudent] || false;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center p-4">
      {/* Student Dropdown */}
      <div className="w-full max-w-md flex justify-end mb-4 relative">
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="bg-white border border-gray-300 rounded-xl shadow-sm px-4 py-2 flex justify-between items-center w-48 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <span>{currentStudent}</span>
            <svg
              className={`w-5 h-5 transition-transform duration-300 ${
                dropdownOpen ? "rotate-180" : "rotate-0"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          {dropdownOpen && (
            <ul className="absolute right-0 mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto w-48 z-10">
              {students.map((s) => (
                <li
                  key={s}
                  onClick={() => {
                    setCurrentStudent(s);
                    setDropdownOpen(false);
                  }}
                  className="cursor-pointer px-4 py-2 hover:bg-blue-100 flex justify-between items-center"
                >
                  <span>{s}</span>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {submissions.filter((sub) => sub.student === s).length}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Upload Card */}
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md transform transition-all duration-500 hover:scale-105">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Upload Assignment
        </h1>

        {/* Drag & Drop */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-blue-300 rounded-xl p-8 mb-4 text-center cursor-pointer hover:bg-blue-50 transition relative"
        >
          {file ? (
            <p className="text-gray-700 font-semibold">{file.name}</p>
          ) : (
            <p className="text-gray-400 text-lg">
              Drag & drop your file here <br /> or click to select
            </p>
          )}
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer"
          />
        </div>

        {/* Upload Buttons */}
        {!submitted ? (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className={`w-full py-3 rounded-xl text-white font-bold text-lg transition ${
              uploading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
            }`}
          >
            {uploading ? "Uploading..." : "Upload"}
          </button>
        ) : (
          <div className="flex flex-col gap-3 mt-2">
            <button
              className="w-full py-3 rounded-xl bg-green-500 text-white font-bold text-lg animate-pulse"
              disabled
            >
              Submitted!
            </button>
            <button
              onClick={() => navigate("/results")}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold text-lg hover:from-blue-600 hover:to-blue-700"
            >
              View Results
            </button>
          </div>
        )}

        {/* Back Button */}
        <button
          onClick={() => navigate("/studentdashboard")}
          className="w-full py-3 mt-4 rounded-xl bg-gray-400 text-white font-bold text-lg hover:bg-gray-500 transition"
        >
          Back to Dashboard
        </button>

        {/* Circular Progress */}
        {uploading && (
          <div className="flex justify-center mt-6">
            <div className="relative w-24 h-24">
              <svg className="w-24 h-24">
                <circle
                  className="text-blue-200"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="44"
                  cx="48"
                  cy="48"
                />
                <circle
                  className={`text-blue-500 transition-all duration-200 ${progressGlow}`}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 44}
                  strokeDashoffset={2 * Math.PI * 44 * (1 - progress / 100)}
                  stroke="currentColor"
                  fill="transparent"
                  r="44"
                  cx="48"
                  cy="48"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-blue-700">
                {progress}%
              </div>
            </div>
          </div>
        )}

        {/* Submissions List */}
        {submissions.filter(
          (sub) => sub.student.toLowerCase() === currentStudent.toLowerCase()
        ).length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              Your Submissions
            </h2>
            <ul className="list-disc pl-6 max-h-60 overflow-y-auto space-y-2">
              {submissions
                .filter(
                  (sub) =>
                    sub.student.toLowerCase() === currentStudent.toLowerCase()
                )
                .sort((a, b) => b.uploadedAt?.localeCompare(a.uploadedAt))
                .map((sub) => (
                  <li
                    key={sub.id}
                    className={`p-2 rounded-lg transition hover:bg-blue-50 ${
                      sub.plagiarism > 30 ? "bg-red-50" : "bg-gray-50"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {sub.assignment} (v{sub.version})
                      </span>
                      <span className="text-sm text-gray-500">
                        Uploaded at: {sub.uploadedAt}
                      </span>
                      <span
                        className={`font-semibold ${
                          sub.score >= 85
                            ? "text-green-600"
                            : sub.score >= 70
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        Auto Grade: {sub.score}/100
                      </span>
                      <span className="text-sm italic text-gray-600">
                        "{sub.feedback}"
                      </span>
                      <span
                        className={`${
                          sub.plagiarism > 30
                            ? "text-red-600 font-bold"
                            : "text-gray-700"
                        }`}
                      >
                        Plagiarism: {sub.plagiarism}%
                      </span>
                      {sub.plagiarismDiff !== null && (
                        <span
                          className={`text-sm ${
                            sub.plagiarismDiff < 0
                              ? "text-green-600"
                              : sub.plagiarismDiff > 0
                              ? "text-red-600"
                              : "text-gray-500"
                          }`}
                        >
                          {sub.plagiarismDiff > 0
                            ? `↑ ${sub.plagiarismDiff}% higher than previous`
                            : sub.plagiarismDiff < 0
                            ? `↓ ${Math.abs(sub.plagiarismDiff)}% lower than previous`
                            : "No change from previous"}
                        </span>
                      )}
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>

      {/* Custom Modal */}
      {modalMsg && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm text-center">
            <p className="whitespace-pre-line text-gray-700">{modalMsg}</p>
            <button
              onClick={() => setModalMsg(null)}
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadPage;
