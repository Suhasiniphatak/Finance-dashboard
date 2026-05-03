function StatsCard() {
  const cards = ["Balance", "Cards", "Spending", "Savings"];

  return (
    <div className="grid md:grid-cols-4 gap-4">
      {cards.map((item) => (
        <div key={item} className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-slate-500">{item}</p>
          <h3 className="text-3xl font-bold mt-3">$63,481</h3>
        </div>
      ))}
    </div>
  );    
}
export default StatsCard;