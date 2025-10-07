// components/ui/GrowthChart.jsx
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from "recharts";

export default function LineChartComponent({ data, title }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md w-full mt-3 ">
      <h6 className="text-lg font-semibold mb-3">{title}</h6>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          {/* Customers line */}
          <Line type="monotone" dataKey="customers" stroke="#4F46E5" strokeWidth={3} dot={{ r: 4 }} />
          {/* Providers line */}
          <Line type="monotone" dataKey="providers" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
