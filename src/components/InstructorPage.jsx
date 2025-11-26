import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const InstructorPage = () => {
  const { submissions, setSubmissions, currentStudent = "Alice" } =
    useContext(AppContext);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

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
        return prev + Math.floor(Math.random() * 12 + 5); // dynamic speed
      });
    }, 200);
  };

  const handleUpload = () => {
    if (!file) return alert("Please select a file to upload!");

    const newSubmission = {
      id: Date.now(),
      assignment: file.name,
      score: 0,
      plagiarism: Math.floor(Math.random() * 40),
      feedback: "Pending review",
      student: currentStudent,
    };

    simulateUpload(() => {
      setSubmissions([...submissions, newSubmission]);
      setFile(null);
      setProgress(0);
      setSubmitted(true);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // Glow effect when progress reaches 100
  const progressGlow = progress === 100 ? "shadow-lg shadow-green-400/50 animate-pulse" : "";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md transform transition-all duration-500 hover:scale-105">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Upload Assignment
        </h1>

        {/* Drag & Drop Area */}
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

        {/* Upload / Submitted Buttons */}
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

        {/* List of Submissions */}
        {submissions.filter(
          (sub) => sub.student.toLowerCase() === currentStudent.toLowerCase()
        ).length > 0 && (
          <div className="mt-8">
            <h2 className="text-xl font-semibold mb-2 text-gray-700">
              Your Submissions
            </h2>
            <ul className="list-disc pl-6 max-h-48 overflow-y-auto space-y-1">
              {submissions
                .filter(
                  (sub) =>
                    sub.student.toLowerCase() === currentStudent.toLowerCase()
                )
                .map((sub) => (
                  <li
                    key={sub.id}
                    className={`p-2 rounded-lg transition hover:bg-blue-50 ${
                      sub.plagiarism > 30 ? "bg-red-50" : "bg-gray-50"
                    }`}
                  >
                    <span className="font-medium">{sub.assignment}</span> —{" "}
                    {sub.feedback || "Pending review"} —{" "}
                    <span
                      className={`${
                        sub.plagiarism > 30
                          ? "text-red-600 font-bold"
                          : "text-gray-700"
                      }`}
                    >
                      Plagiarism: {sub.plagiarism}%
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorPage;
