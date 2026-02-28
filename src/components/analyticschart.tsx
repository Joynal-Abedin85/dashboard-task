"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";

const data = [
  { day: "S", value: 20, fill: "#D9D9D9" },
  { day: "M", value: 40, fill: "#D9D9D9" },
  { day: "T", value: 35, fill: "#22C55E" },
  { day: "W", value: 50, fill: "#166534" },
  { day: "T", value: 45, fill: "#22C55E" },
  { day: "F", value: 30, fill: "#D9D9D9" },
  { day: "S", value: 25, fill: "#D9D9D9" },
];

export default function AnalyticsChart() {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.06)]">
      <h3 className="font-semibold text-xl text-gray-700 mb-4">Project Analytics</h3>

      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <XAxis dataKey="day" axisLine={false} tickLine={false} />

          <Tooltip cursor={{ fill: "transparent" }} />

          <Bar
            dataKey="value"
            radius={[20, 20, 20, 20]}
            barSize={48}
            fill="#22C55E"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
