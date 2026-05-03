function PremiumCard() {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-700 text-white rounded-3xl p-6">
      <p className="text-slate-300">Virtual Card</p>
      <h3 className="text-4xl font-bold mt-12">**** 2408</h3>
      <div className="flex justify-between mt-10 text-slate-300">
        <span>Alex Johnson</span>
        <span>VISA</span>
      </div>
    </div>
  );
}
export default PremiumCard;