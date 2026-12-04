import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Cell } from "recharts";
import ChartTooltip from "./ChartTooltip";
import EmptyState from "../common/EmptyState";

// Colors roughly matching the risk level each score bucket falls into
const BUCKET_COLORS = ["#16a34a", "#84cc16", "#d97706", "#ea580c", "#dc2626"];

const RiskScoreHistogram = ({ data }) => {
  if (!data || data.every((b) => b.count === 0)) {
    return <EmptyState title="No transactions yet" description="The risk score distribution will appear once transactions are analyzed." />;
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8a94a633" vertical={false} />
        <XAxis dataKey="range" tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "#8a94a61a" }} />
        <Bar dataKey="count" name="Transactions" radius={[6, 6, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={entry.range} fill={BUCKET_COLORS[index % BUCKET_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RiskScoreHistogram;
