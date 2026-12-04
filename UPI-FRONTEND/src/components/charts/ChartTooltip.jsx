// A themed tooltip used across all Recharts charts so styling stays consistent
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg shadow-lg px-3 py-2 text-xs">
      {label && <p className="font-medium text-gray-900 dark:text-gray-100 mb-1">{label}</p>}
      {payload.map((item, index) => (
        <p key={index} style={{ color: item.color || item.fill }} className="font-medium">
          {item.name}: {item.value}
        </p>
      ))}
    </div>
  );
};

export default ChartTooltip;
