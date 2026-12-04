import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import ChartTooltip from "./ChartTooltip";
import EmptyState from "../common/EmptyState";

const FraudTrendChart = ({ data }) => {
  const chartData = (data || []).map((item) => ({
    date: item._id,
    count: item.count,
  }));

  if (chartData.length === 0) {
    return (
      <EmptyState
        title="No flagged transactions yet"
        description="The 7-day fraud trend will show up here once transactions are flagged."
      />
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="fraudTrendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#2f6fed" stopOpacity={0.35} />
            <stop offset="95%" stopColor="#2f6fed" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#8a94a633" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} />
        <Area
          type="monotone"
          dataKey="count"
          name="Flagged"
          stroke="#2f6fed"
          strokeWidth={2}
          fill="url(#fraudTrendGradient)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default FraudTrendChart;
