import Badge from "../common/Badge";
import EmptyState from "../common/EmptyState";
import { SkeletonRow } from "../common/Skeleton";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { FiInbox } from "react-icons/fi";

const TransactionsTable = ({ transactions, loading, onRowClick }) => {
  if (loading) {
    return (
      <div>
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    );
  }

  if (!transactions || transactions.length === 0) {
    return (
      <EmptyState
        icon={FiInbox}
        title="No transactions found"
        description="Try adjusting your search or filters."
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-border-light dark:border-border-dark">
            <th className="py-3 px-4 font-medium">Transaction ID</th>
            <th className="py-3 px-4 font-medium">Customer</th>
            <th className="py-3 px-4 font-medium">Amount</th>
            <th className="py-3 px-4 font-medium">Merchant</th>
            <th className="py-3 px-4 font-medium">Location</th>
            <th className="py-3 px-4 font-medium">Risk Score</th>
            <th className="py-3 px-4 font-medium">Risk Level</th>
            <th className="py-3 px-4 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => (
            <tr
              key={txn._id}
              onClick={() => onRowClick(txn)}
              className="border-b border-border-light dark:border-border-dark last:border-0 cursor-pointer hover:bg-surface-lighter dark:hover:bg-white/5"
            >
              <td className="py-3 px-4 mono-numeric text-gray-700 dark:text-gray-300 whitespace-nowrap">
                {txn.transactionId}
              </td>
              <td className="py-3 px-4 text-gray-700 dark:text-gray-300">{txn.customerId}</td>
              <td className="py-3 px-4 mono-numeric text-gray-900 dark:text-gray-100 whitespace-nowrap">
                {formatCurrency(txn.amount)}
              </td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{txn.merchant}</td>
              <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{txn.location}</td>
              <td className="py-3 px-4 mono-numeric text-gray-700 dark:text-gray-300">
                {txn.riskScore}/100
              </td>
              <td className="py-3 px-4">
                <Badge label={txn.riskLevel} kind="risk" />
              </td>
              <td className="py-3 px-4 text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {formatDateTime(txn.timestamp)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionsTable;
