import { useNavigate } from "react-router-dom";
import { FiZap } from "react-icons/fi";
import Badge from "../common/Badge";
import EmptyState from "../common/EmptyState";

// Shows the most recent AI-explained High/Critical transactions as alert cards
const AIFraudAlerts = ({ transactions }) => {
  const navigate = useNavigate();
  const alerts = (transactions || []).filter((t) => t.aiExplanation).slice(0, 4);

  if (alerts.length === 0) {
    return (
      <EmptyState
        icon={FiZap}
        title="No AI alerts yet"
        description="When a transaction is flagged Medium risk or above, the AI's explanation will appear here."
      />
    );
  }

  return (
    <div className="space-y-3">
      {alerts.map((txn) => (
        <div
          key={txn._id}
          onClick={() => navigate(`/transactions/${txn._id}`)}
          className="p-3.5 rounded-xl border border-border-light dark:border-border-dark hover:bg-surface-lighter dark:hover:bg-white/5 cursor-pointer"
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-signal-500">
              <FiZap size={13} /> AI Explanation
            </span>
            <Badge label={txn.riskLevel} kind="risk" />
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2">
            {txn.aiExplanation}
          </p>
          <p className="text-xs text-gray-400 mt-1.5">
            {txn.transactionId} · {txn.customerId}
          </p>
        </div>
      ))}
    </div>
  );
};

export default AIFraudAlerts;
