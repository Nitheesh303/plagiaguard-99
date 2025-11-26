import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const PlagiarismLineChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={250}>
    <LineChart data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="plagiarism" stroke="#f59e0b" strokeWidth={2} />
    </LineChart>
  </ResponsiveContainer>
);

export default PlagiarismLineChart;
