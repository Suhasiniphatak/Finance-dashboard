const transactions = [
  { name: 'Netflix', amount: '$25', status: 'Completed' },
  { name: 'Spotify', amount: '$10', status: 'Pending' },
  { name: 'YouTube', amount: '$15', status: 'Completed' },
];

function TransactionTable() {
  return (
    <div className="bg-white rounded-3xl p-6">
      <h3 className="font-bold text-xl mb-4">Recent Transactions</h3>

      {transactions.map((item) => (
        <div key={item.name} className="flex justify-between py-4 border-b">
          <p>{item.name}</p>
          <div className="flex gap-3 items-center">
            <span className="text-sm">{item.status}</span>
            <p>{item.amount}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default TransactionTable;
