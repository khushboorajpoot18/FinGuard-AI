import Badge from "../common/Badge";
import EmptyState from "../common/EmptyState";
import StatusUpdater from "./StatusUpdater";
import CaseNotes from "./CaseNotes";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { FiZap, FiShield } from "react-icons/fi";

const CaseDetails = ({ fraudCase, onClaim, onResolve, onAddNote, claiming, resolving, addingNote }) => {
  if (!fraudCase) {
    return (
      <EmptyState
        icon={FiShield}
        title="Select a case"
        description="Choose a fraud case from the list to see its details and investigate."
      />
    );
  }

  const txn = fraudCase.transaction;

  return (
    <div className="p-5 space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            Customer {fraudCase.customerId}
          </p>
          <p className="text-xs text-gray-400">{formatDateTime(fraudCase.createdAt)}</p>
        </div>
        <div className="flex gap-2">
          <Badge label={fraudCase.riskLevel} kind="risk" />
          <Badge label={fraudCase.status} kind="status" />
        </div>
      </div>

      {txn && (
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-gray-400">Amount</p>
            <p className="font-medium text-gray-900 dark:text-gray-100 mono-numeric">
              {formatCurrency(txn.amount)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Merchant</p>
            <p className="font-medium text-gray-900 dark:text-gray-100">{txn.merchant}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Location</p>
            <p className="font-medium text-gray-900 dark:text-gray-100">{txn.location}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400">Device</p>
            <p className="font-medium text-gray-900 dark:text-gray-100">{txn.device}</p>
          </div>
        </div>
      )}

      {fraudCase.reasons?.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Flagged Reasons
          </p>
          <ul className="space-y-1.5">
            {fraudCase.reasons.map((reason, i) => (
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

      {fraudCase.aiExplanation && (
        <div className="bg-signal-500/5 border border-signal-500/20 rounded-xl p-4">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-signal-500 mb-1.5">
            <FiZap size={14} /> AI Explanation
          </p>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {fraudCase.aiExplanation}
          </p>
        </div>
      )}

      <StatusUpdater
        fraudCase={fraudCase}
        onClaim={onClaim}
        onResolve={onResolve}
        claiming={claiming}
        resolving={resolving}
      />

      <div className="pt-2 border-t border-border-light dark:border-border-dark">
        <CaseNotes notes={fraudCase.notes} onAddNote={onAddNote} submitting={addingNote} />
      </div>
    </div>
  );
};

export default CaseDetails;
