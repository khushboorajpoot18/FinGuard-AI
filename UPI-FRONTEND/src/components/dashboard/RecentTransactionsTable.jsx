import { useNavigate } from "react-router-dom";
import Badge from "../common/Badge";
import EmptyState from "../common/EmptyState";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { FiInbox } from "react-icons/fi";

const RecentTransactionsTable = ({ transactions }) => {
  const navigate = useNavigate();

  if (!transactions || transactions.length === 0) {
    return (
      <EmptyState
        icon={FiInbox}
        title="No transactions yet"
        description="Once transactions are submitted to the API, they'll show up here."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-border-light dark:border-border-dark">
            <th className="py-2.5 pr-4 font-medium">Transaction ID</th>
            <th className="py-2.5 pr-4 font-medium">Customer</th>
            <th className="py-2.5 pr-4 font-medium">Amount</th>
            <th className="py-2.5 pr-4 font-medium">Merchant</th>
            <th className="py-2.5 pr-4 font-medium">Risk</th>
            <th className="py-2.5 pr-4 font-medium">Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr
              key={txn._id}
              onClick={() => navigate(`/transactions/${txn._id}`)}
              className="border-b border-border-light dark:border-border-dark last:border-0 cursor-pointer hover:bg-surface-lighter dark:hover:bg-white/5"
            >
              <td className="py-2.5 pr-4 mono-numeric text-gray-700 dark:text-gray-300">
                {txn.transactionId}
              </td>
              <td className="py-2.5 pr-4 text-gray-700 dark:text-gray-300">{txn.customerId}</td>
              <td className="py-2.5 pr-4 mono-numeric text-gray-900 dark:text-gray-100">
                {formatCurrency(txn.amount)}
              </td>
              <td className="py-2.5 pr-4 text-gray-600 dark:text-gray-400">{txn.merchant}</td>
              <td className="py-2.5 pr-4">
                <Badge label={txn.riskLevel} kind="risk" />
              </td>
              <td className="py-2.5 pr-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {formatDateTime(txn.timestamp)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentTransactionsTable;
