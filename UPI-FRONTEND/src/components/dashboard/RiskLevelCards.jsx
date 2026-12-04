import Card from "../common/Card";
import { RISK_LEVELS, RISK_COLORS } from "../../constants/riskLevels";

const RiskLevelCards = ({ distribution }) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {RISK_LEVELS.map((level) => (
        <Card key={level} className="p-4 border-l-4" style={{ borderLeftColor: RISK_COLORS[level] }}>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{level} risk</p>
          <p className="text-xl font-bold mt-1 mono-numeric" style={{ color: RISK_COLORS[level] }}>
            {distribution?.[level] ?? 0}
          </p>
        </Card>
      ))}
    </div>
  );
};

export default RiskLevelCards;
