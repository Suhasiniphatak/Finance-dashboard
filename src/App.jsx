import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatsCards from './components/StatsCard';
import PremiumCard from './components/PremiumCard';
import ChartSection from './components/ChartSection';
import TransactionTable from './components/TransactionTable';

function App() {
  return (
    <div className="min-h-screen bg-slate-200 p-6">
      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <Sidebar />

        <main>
          <Header />
          <StatsCards />

          <div className="grid lg:grid-cols-3 gap-4 my-6">
            <PremiumCard />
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