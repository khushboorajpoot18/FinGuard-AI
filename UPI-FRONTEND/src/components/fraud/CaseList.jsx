import Badge from "../common/Badge";
import EmptyState from "../common/EmptyState";
import { SkeletonRow } from "../common/Skeleton";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { FiShield } from "react-icons/fi";

const CaseList = ({ cases, loading, selectedId, onSelect }) => {
  if (loading) {
    return (
      <div>
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    );
  }

  if (!cases || cases.length === 0) {
    return (
      <EmptyState
        icon={FiShield}
        title="No fraud cases found"
        description="High and Critical risk transactions automatically create cases here."
      />
    );
  }

  return (
    <div className="divide-y divide-border-light dark:divide-border-dark">
      {cases.map((fraudCase) => (
        <button
          key={fraudCase._id}
          onClick={() => onSelect(fraudCase)}
          className={`w-full text-left p-4 transition-colors ${
            selectedId === fraudCase._id
              ? "bg-signal-500/10"
              : "hover:bg-surface-lighter dark:hover:bg-white/5"
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
              {fraudCase.customerId}
            </span>
            <Badge label={fraudCase.riskLevel} kind="risk" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
            {fraudCase.transaction ? formatCurrency(fraudCase.transaction.amount) : ""} ·{" "}
            {formatDateTime(fraudCase.createdAt)}
          </p>
          <div className="flex items-center justify-between">
            <Badge label={fraudCase.status} kind="status" />
            <span className="text-xs mono-numeric text-gray-500 dark:text-gray-400">
              Score {fraudCase.riskScore}/100
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default CaseList;
