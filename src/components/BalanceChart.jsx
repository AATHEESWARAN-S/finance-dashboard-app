import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { date: "1 Mar", amount: 5000 },
  { date: "5 Mar", amount: 8000 },
  { date: "10 Mar", amount: 6000 },
  { date: "15 Mar", amount: 12000 },
];

export default function BalanceChart() {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition">
      <h2 className="mb-2 font-semibold">Balance Trend</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" stroke="#4CAF50" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}