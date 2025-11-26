import React, { useState } from "react";

const AssignmentTable = ({ assignments, onRequestRevaluation }) => {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full bg-white shadow-md rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2">File Name</th>
            <th className="px-4 py-2">Upload Date</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Plagiarism %</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((a) => (
            <tr key={a.id} className="text-center border-b">
              <td className="px-4 py-2">{a.fileName}</td>
              <td className="px-4 py-2">{a.uploadDate}</td>
              <td className="px-4 py-2">{a.status}</td>
              <td className={`px-4 py-2 ${a.plagiarism > 30 ? "text-red-500" : "text-green-500"}`}>
                {a.plagiarism}%
              </td>
              <td className="px-4 py-2">
                <button
                  className={`px-3 py-1 rounded text-white ${
                    a.revaluationRequested ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500"
                  }`}
                  disabled={a.revaluationRequested}
                  onClick={() => onRequestRevaluation(a.id)}
                >
                  {a.revaluationRequested ? "Requested" : "Request Re-evaluation"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignmentTable;
