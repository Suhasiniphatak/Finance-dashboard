import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jun", value: 3000 },
  { month: "Jul", value: 4500 },
  { month: "Aug", value: 2800 },
  { month: "Sep", value: 5200 },
];

function ChartSection() {
  return (
    <div className="bg-white rounded-3xl p-6 h-[300px]">
      <h3 className="font-bold text-xl mb-4">Budget Overview</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ChartSection;