import { useNavigate } from "react-router-dom";
import { RISK_LEVELS, RISK_BG_CLASSES } from "../../constants/riskLevels";

// Lets an analyst jump straight into the Transactions page pre-filtered by risk level
const QuickFilters = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap gap-2">
      {RISK_LEVELS.map((level) => (
        <button
          key={level}
          onClick={() => navigate(`/transactions?riskLevel=${level}`)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-transform hover:scale-105 ${RISK_BG_CLASSES[level]}`}
        >
          {level} risk
        </button>
      ))}
      <button
        onClick={() => navigate("/fraud-cases?status=Open")}
        className="px-3 py-1.5 rounded-full text-xs font-semibold border border-signal-500/30 bg-signal-500/10 text-signal-500 transition-transform hover:scale-105"
      >
        Open cases
      </button>
    </div>
  );
};

export default QuickFilters;
