import { LayoutDashboard, CreditCard, ArrowLeftRight, Settings } from 'lucide-react';

function Sidebar() {
  const nav = [
    [LayoutDashboard, 'Dashboard'],
    [CreditCard, 'Cards'],
    [ArrowLeftRight, 'Transactions'],
    [Settings, 'Settings'],
  ];

  return (
    <aside className="bg-[#07122f] text-white rounded-3xl p-6 min-h-[95vh]">
      <h2 className="text-2xl font-bold mb-8">Finance App</h2>

      <div className="bg-white/10 rounded-2xl p-4 mb-8">
        <p className="font-semibold">Alex Johnson</p>
        <p className="text-sm text-slate-300">Premium User</p>
      </div>

      <div className="space-y-3">
        {nav.map(([Icon, label]) => (
          <div key={label} className="flex gap-3 items-center px-4 py-3 rounded-xl hover:bg-white/10 cursor-pointer">
            <Icon size={20} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
}
export default Sidebar;