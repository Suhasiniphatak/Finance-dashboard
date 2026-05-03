import { Search, Bell } from 'lucide-react';

function Header() {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-4xl font-bold">Your Financial Dashboard</h1>
        <p className="text-slate-500 mt-1">Welcome back!</p>
      </div>

      <div className="flex gap-3">
        <Search className="cursor-pointer" />
        <Bell className="cursor-pointer" />
      </div>
    </div>
  );
}
export default Header;