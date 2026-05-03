function StatsCard({ title, amount }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-5 border border-slate-100">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold mt-2">{amount}</h2>
    </div>
  );
}
export default StatsCard;