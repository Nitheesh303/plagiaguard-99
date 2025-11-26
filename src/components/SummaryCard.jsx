import React from "react";

const SummaryCard = ({ title, value, color }) => {
  return (
    <div className={`p-4 rounded-xl shadow-md bg-white border-l-4 border-${color}-500`}>
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default SummaryCard;
