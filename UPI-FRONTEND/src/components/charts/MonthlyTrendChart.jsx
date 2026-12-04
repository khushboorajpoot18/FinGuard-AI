import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartTooltip from "./ChartTooltip";
import EmptyState from "../common/EmptyState";

const MonthlyTrendChart = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <EmptyState
        title="Not enough data yet"
        description="Monthly fraud trends will appear once transactions build up history."
      />
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8a94a633" vertical={false} />
        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "#8a94a61a" }} />
        <Bar dataKey="count" name="Flagged transactions" fill="#2f6fed" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlyTrendChart;
