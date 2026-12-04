import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiZap, FiAlertTriangle } from "react-icons/fi";
import { getTransactionById } from "../api/transactionApi";
import useToast from "../hooks/useToast";
import Card from "../components/common/Card";
import Badge from "../components/common/Badge";
import Skeleton from "../components/common/Skeleton";
import { formatCurrency, formatDateTime } from "../utils/formatters";

const DetailRow = ({ label, value }) => (
  <div className="flex justify-between py-2.5 border-b border-border-light dark:border-border-dark last:border-0">
    <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}</span>
  </div>
);

const TransactionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTransaction = async () => {
      setLoading(true);
      try {
        const data = await getTransactionById(id);
        setTransaction(data);
      } catch (error) {
        showToast("Transaction not found", "error");
        navigate("/transactions");
      } finally {
        setLoading(false);
      }
    };

    loadTransaction();
  }, [id, navigate, showToast]);

  if (loading) {
    return (
      <div className="space-y-3 max-w-2xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (!transaction) return null;

  return (
    <div className="max-w-2xl space-y-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
      >
        <FiArrowLeft size={15} /> Back
      </button>

      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-400">Transaction ID</p>
            <p className="text-base font-bold mono-numeric text-gray-900 dark:text-gray-100">
              {transaction.transactionId}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <Badge label={transaction.riskLevel} kind="risk" />
            <span className="text-xs mono-numeric text-gray-500 dark:text-gray-400">
              Score: {transaction.riskScore}/100
            </span>
          </div>
        </div>

        <DetailRow label="Customer ID" value={transaction.customerId} />
        <DetailRow label="Amount" value={formatCurrency(transaction.amount)} />
        <DetailRow label="Merchant" value={transaction.merchant} />
        <DetailRow label="Location" value={transaction.location} />
        <DetailRow label="Device" value={transaction.device} />
        <DetailRow label="Timestamp" value={formatDateTime(transaction.timestamp)} />
        <DetailRow label="Status" value={transaction.status} />
      </Card>

      {transaction.fraudReasons?.length > 0 && (
        <Card className="p-5">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
            <FiAlertTriangle size={14} className="text-orange-500" /> Flagged Reasons
          </p>
          <ul className="space-y-2">
            {transaction.fraudReasons.map((reason, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 dark:text-gray-400 pl-3 border-l-2 border-orange-500/40"
              >
                {reason}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {transaction.aiExplanation && (
        <Card className="p-5 bg-signal-500/5 border-signal-500/20">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-signal-500 mb-2">
            <FiZap size={14} /> AI Explanation
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {transaction.aiExplanation}
          </p>
        </Card>
      )}
    </div>
  );
};

export default TransactionDetailsPage;
