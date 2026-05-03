const transactions = [
  { name: 'Netflix', amount: '$20', status: 'Completed' },
  { name: 'Spotify', amount: '$10', status: 'Pending' },
  { name: 'YouTube', amount: '$15', status: 'Completed' },
];

function TransactionTable() {
  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="font-semibold mb-4">Recent Transactions</h2>
      {transactions.map((item, index) => (
        <div key={index} className="flex justify-between py-2 border-b">
          <p>{item.name}</p>
          <div className="flex gap-4 items-center">
            <span className={`px-3 py-1 rounded-full text-xs ${item.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {item.status}
            </span>
            <p>{item.amount}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
export default TransactionTable;