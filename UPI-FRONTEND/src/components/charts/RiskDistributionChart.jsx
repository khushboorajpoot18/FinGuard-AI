import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { RISK_COLORS } from "../../constants/riskLevels";
import ChartTooltip from "./ChartTooltip";
import EmptyState from "../common/EmptyState";

const RiskDistributionChart = ({ data }) => {
  const chartData = Object.entries(data || {})
    .map(([level, count]) => ({ name: level, value: count }))
    .filter((item) => item.value > 0);

  if (chartData.length === 0) {
    return <EmptyState title="No transaction data yet" description="Risk distribution will appear here once transactions are analyzed." />;
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={95}
          paddingAngle={3}
        >
          {chartData.map((entry) => (
            <Cell key={entry.name} fill={RISK_COLORS[entry.name]} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend
          verticalAlign="bottom"
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, color: "#8a94a6" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default RiskDistributionChart;
