import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import ChartTooltip from "./ChartTooltip";
import EmptyState from "../common/EmptyState";

const FraudByMerchantChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <EmptyState title="No merchant data yet" description="Fraud-by-merchant breakdown will appear once transactions are flagged." />;
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ left: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#8a94a633" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} allowDecimals={false} />
        <YAxis dataKey="merchant" type="category" tick={{ fontSize: 11, fill: "#8a94a6" }} axisLine={false} tickLine={false} width={110} />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: "#8a94a61a" }} />
        <Bar dataKey="count" name="Flagged" fill="#d97706" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default FraudByMerchantChart;
