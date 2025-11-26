import React from "react";

const VersionHistory = ({ versions = [] }) => {
  if (versions.length === 0) return null;

  const latestVersion = versions[versions.length - 1];
  const previousVersion = versions.length > 1 ? versions[versions.length - 2] : null;

  const getChangeSymbol = () => {
    if (!previousVersion) return "";
    return latestVersion.plagiarism < previousVersion.plagiarism ? "🔽" : "🔼";
  };

  return (
    <div className="mt-4 bg-gray-50 p-4 rounded-xl shadow-inner">
      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        Version History ({versions.length})
      </h3>

      <ul className="space-y-2 max-h-40 overflow-y-auto">
        {versions.map((v, index) => (
          <li
            key={v.id}
            className={`p-3 rounded-lg flex flex-col border-l-4 ${
              v.plagiarism > 30 ? "border-red-400 bg-red-50" : "border-green-400 bg-green-50"
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">
                Version {index + 1} — {v.date}
              </span>
              <span
                className={`font-bold ${
                  v.plagiarism > 30 ? "text-red-600" : "text-green-600"
                }`}
              >
                {v.plagiarism}% {index === versions.length - 1 && getChangeSymbol()}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{v.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VersionHistory;
