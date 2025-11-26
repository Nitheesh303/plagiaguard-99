import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const UploadBarChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <BarChart data={data}>
      <XAxis dataKey="week" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="uploads" fill="#3b82f6" />
    </BarChart>
  </ResponsiveContainer>
);

export default UploadBarChart;
