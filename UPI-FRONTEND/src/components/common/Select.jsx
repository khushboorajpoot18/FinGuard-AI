const Select = ({ value, onChange, options, placeholder = "All" }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 py-2.5 rounded-lg text-sm bg-surface-lighter dark:bg-white/5 border border-border-light dark:border-border-dark text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-signal-500/50"
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Select;
