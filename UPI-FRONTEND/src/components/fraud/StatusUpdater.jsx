import { useState } from "react";
import Button from "../common/Button";
import { RESOLUTIONS } from "../../constants/riskLevels";

const StatusUpdater = ({ fraudCase, onClaim, onResolve, claiming, resolving }) => {
  const [resolution, setResolution] = useState("");

  const handleResolve = () => {
    if (!resolution) return;
    onResolve(resolution);
  };

  if (fraudCase.status === "Resolved") {
    return (
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
          Case resolved: {fraudCase.resolution}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {!fraudCase.assignedTo && (
        <Button onClick={onClaim} loading={claiming} className="w-full">
          Claim this case
        </Button>
      )}

      {fraudCase.assignedTo && (
        <div className="flex gap-2">
          <select
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            className="flex-1 px-3 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
          >
            <option value="">Select resolution...</option>
            {RESOLUTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <Button onClick={handleResolve} loading={resolving} disabled={!resolution} variant="danger">
            Resolve
          </Button>
        </div>
      )}
    </div>
  );
};

export default StatusUpdater;
