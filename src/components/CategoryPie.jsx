import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Food", value: 1200 },
  { name: "Transport", value: 800 },
];

const COLORS = ["#7c3aed", "#a78bfa"];

export default function CategoryPie() {
  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-md transition">
      <h2 className="mb-2 font-semibold text-violet-600">
        Spending Breakdown
      </h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80}>
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}