import Sidebar from './components/Sidebar';
import StatsCard from './components/StatsCard';
import ChartSection from './components/ChartSection';
import TransactionTable from './components/TransactionTable';
function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-6">
        <Sidebar />

        <main className="space-y-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Financial Dashboard</h1>
            <div className="flex gap-2">
              <button className="px-3 py-2 bg-white rounded-lg text-sm">1D</button>
              <button className="px-3 py-2 bg-slate-900 text-white rounded-lg text-sm">1M</button>
              <button className="px-3 py-2 bg-white rounded-lg text-sm">1Y</button>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <StatsCard title="Balance" amount="$63,481" />
            <StatsCard title="Income" amount="$17,843" />
            <StatsCard title="Expense" amount="$14,256" />
            <StatsCard title="Savings" amount="$9,850" />
          </div>

          <div className="grid lg:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-slate-900 to-slate-700 text-white rounded-2xl p-5">
              <p className="text-sm opacity-70">Premium Card</p>
              <div className="mt-8 text-2xl font-bold">**** 2408</div>
              <div className="mt-6 flex justify-between text-sm opacity-80">
                <span>Alex Johnson</span>
                <span>VISA</span>
              </div>
            </div>
            <div className="lg:col-span-2">
              <ChartSection />
            </div>
          </div>
          <TransactionTable />
        </main>
      </div>
    </div>
  );
}
export default App;