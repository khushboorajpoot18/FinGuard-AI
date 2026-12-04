import Card from "../common/Card";

const StatCard = ({ label, value, icon: Icon, accentClass = "text-signal-500 bg-signal-500/10" }) => {
  return (
    <Card className="p-5 flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1 mono-numeric">
          {value}
        </p>
      </div>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${accentClass}`}>
        <Icon size={20} />
      </div>
    </Card>
  );
};

export default StatCard;
