import { RISK_BG_CLASSES, CASE_STATUS_CLASSES } from "../../constants/riskLevels";

// Generic pill badge. Pass `kind="risk"` for risk levels or `kind="status"` for case statuses,
// otherwise it just renders a neutral badge with the given className.
const Badge = ({ label, kind, className = "" }) => {
  let colorClasses = "bg-gray-500/10 text-gray-500 border-gray-500/30";

  if (kind === "risk" && RISK_BG_CLASSES[label]) {
    colorClasses = RISK_BG_CLASSES[label];
  } else if (kind === "status" && CASE_STATUS_CLASSES[label]) {
    colorClasses = CASE_STATUS_CLASSES[label];
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${colorClasses} ${className}`}
    >
      {label}
    </span>
  );
};

export default Badge;
