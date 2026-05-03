import { LayoutDashboard, CreditCard, ArrowLeftRight, Settings } from 'lucide-react';

function Sidebar() {
  return (
    <aside className="bg-slate-900 text-white rounded-2xl p-6">
      <h2 className="text-xl font-bold mb-6">Finance App</h2>
      <div className="mb-8 p-3 bg-white/10 rounded-xl text-sm">
        Alex Johnson<br />
        <span className="text-gray-300">Premium User</span>
      </div>
      <nav className="space-y-3">
        <p className="flex items-center gap-2"><LayoutDashboard size={18}/> Dashboard</p>
        <p className="flex items-center gap-2"><CreditCard size={18}/> Cards</p>
        <p className="flex items-center gap-2"><ArrowLeftRight size={18}/> Transactions</p>
        <p className="flex items-center gap-2"><Settings size={18}/> Settings</p>
      </nav>
    </aside>
  );
}
export default Sidebar;