import SearchInput from "../common/SearchInput";
import Select from "../common/Select";
import { RISK_LEVELS } from "../../constants/riskLevels";

const TransactionFilters = ({ search, onSearchChange, riskLevel, onRiskLevelChange }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="flex-1">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          placeholder="Search by customer ID, merchant, or transaction ID..."
        />
      </div>
      <Select
        value={riskLevel}
        onChange={onRiskLevelChange}
        options={RISK_LEVELS}
        placeholder="All risk levels"
      />
    </div>
  );
};

export default TransactionFilters;
