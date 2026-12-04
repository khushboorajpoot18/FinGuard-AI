import Modal from "../common/Modal";
import Badge from "../common/Badge";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { FiZap, FiAlertTriangle } from "react-icons/fi";

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between py-2 border-b border-border-light dark:border-border-dark last:border-0">
    <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</span>
  </div>
);

const TransactionDetailsModal = ({ transaction, isOpen, onClose }) => {
  if (!transaction) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={transaction.transactionId}>
      <div className="flex items-center justify-between mb-4">
        <Badge label={transaction.riskLevel} kind="risk" />
        <span className="text-sm font-semibold mono-numeric text-gray-700 dark:text-gray-300">
          Risk score: {transaction.riskScore}/100
        </span>
      </div>

      <div className="mb-4">
        <DetailRow label="Customer ID" value={transaction.customerId} />
        <DetailRow label="Amount" value={formatCurrency(transaction.amount)} />
        <DetailRow label="Merchant" value={transaction.merchant} />
        <DetailRow label="Location" value={transaction.location} />
        <DetailRow label="Device" value={transaction.device} />
        <DetailRow label="Timestamp" value={formatDateTime(transaction.timestamp)} />
        <DetailRow label="Status" value={transaction.status} />
      </div>

      {transaction.fraudReasons?.length > 0 && (
        <div className="mb-4">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
            <FiAlertTriangle size={14} className="text-orange-500" /> Flagged Reasons
          </p>
          <ul className="space-y-1.5">
            {transaction.fraudReasons.map((reason, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 dark:text-gray-400 pl-3 border-l-2 border-orange-500/40"
              >
                {reason}
              </li>
            ))}
          </ul>
        </div>
      )}

      {transaction.aiExplanation && (
        <div className="bg-signal-500/5 border border-signal-500/20 rounded-xl p-4">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-signal-500 mb-1.5">
            <FiZap size={14} /> AI Explanation
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {transaction.aiExplanation}
          </p>
        </div>
      )}
    </Modal>
  );
};

export default TransactionDetailsModal;
