import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

export default function ManageAssignments() {
  const { assignments = [], setAssignments } = useContext(AppContext);
  const navigate = useNavigate();

  const [newName, setNewName] = useState("");
  const [maxPlag, setMaxPlag] = useState(20);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editMaxPlag, setEditMaxPlag] = useState(20);

  // Add new assignment and redirect to InstructorPage
  const handleAdd = () => {
    if (!newName.trim()) return;
    const id = Date.now();
    const newAssignment = {
      id,
      name: newName,
      maxPlagiarism: Number(maxPlag),
      status: "Pending",
    };

    setAssignments([...assignments, newAssignment]);
    setNewName("");
    setMaxPlag(20);

    // Redirect to InstructorPage with assignment data
    navigate(`/instructor`, { state: { assignment: newAssignment } });
  };

  // Delete assignment
  const handleDelete = (id) => {
    setAssignments(assignments.filter((a) => a.id !== id));
  };

  // Edit assignment
  const handleEdit = (assignment) => {
    setEditingId(assignment.id);
    setEditName(assignment.name);
    setEditMaxPlag(assignment.maxPlagiarism || 20);
  };

  const handleSave = (id) => {
    setAssignments(
      assignments.map((a) =>
        a.id === id
          ? { ...a, name: editName, maxPlagiarism: Number(editMaxPlag) }
          : a
      )
    );
    setEditingId(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-700">
        Manage Assignments
      </h1>

      {/* Add Assignment */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New Assignment Name"
          className="border rounded-lg p-2 flex-1 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <input
          type="number"
          value={maxPlag}
          onChange={(e) => setMaxPlag(e.target.value)}
          placeholder="Max Plagiarism %"
          className="border rounded-lg p-2 w-40 shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 shadow-sm transition-transform transform hover:-translate-y-0.5"
        >
          ➕ Add & Upload
        </button>
      </div>

      {/* Assignments Table */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-200">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
            <tr>
              <th className="px-4 py-3 border-b">Assignment</th>
              <th className="px-4 py-3 border-b">Max Plagiarism %</th>
              <th className="px-4 py-3 border-b">Status</th>
              <th className="px-4 py-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment) => (
              <tr
                key={assignment.id}
                className="transition-all hover:bg-gray-50"
              >
                <td className="px-4 py-3 border-b">
                  {editingId === assignment.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border rounded-lg p-1 w-full focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    assignment.name
                  )}
                </td>
                <td className="px-4 py-3 border-b">
                  {editingId === assignment.id ? (
                    <input
                      type="number"
                      value={editMaxPlag}
                      onChange={(e) => setEditMaxPlag(e.target.value)}
                      className="border rounded-lg p-1 w-24 focus:ring-2 focus:ring-blue-400"
                    />
                  ) : (
                    assignment.maxPlagiarism + " %"
                  )}
                </td>
                <td className="px-4 py-3 border-b">
                  <span
                    className={`px-2 py-1 rounded-full text-white text-sm ${
                      assignment.status === "Pending"
                        ? "bg-gray-400"
                        : assignment.status === "Active"
                        ? "bg-green-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {assignment.status}
                  </span>
                </td>
                <td className="px-4 py-3 border-b flex gap-2">
                  {editingId === assignment.id ? (
                    <button
                      onClick={() => handleSave(assignment.id)}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
                    >
                      💾 Save
                    </button>
                  ) : (
                    <button
                      onClick={() => handleEdit(assignment)}
                      className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                    >
                      ✏️ Edit
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(assignment.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
            {assignments.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-gray-400"
                >
                  No assignments yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
