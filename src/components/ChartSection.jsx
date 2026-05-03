import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', value: 3000 },
  { month: 'Feb', value: 4500 },
  { month: 'Mar', value: 3800 },
  { month: 'Apr', value: 5000 },
];

export function ChartSection() {
  return (
    <div className="bg-white rounded-2xl p-5 h-80">
      <h2 className="font-semibold mb-4">Budget Overview</h2>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
export default ChartSection;