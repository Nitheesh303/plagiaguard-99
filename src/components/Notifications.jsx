import React from "react";

const Notifications = ({ alerts }) => (
  <div className="mt-4 space-y-2">
    {alerts.map((alert, index) => (
      <div
        key={index}
        className={`p-3 rounded shadow-md text-white ${
          alert.type === "error" ? "bg-red-500" : "bg-green-500"
        }`}
      >
        {alert.message}
      </div>
    ))}
  </div>
);

export default Notifications;
