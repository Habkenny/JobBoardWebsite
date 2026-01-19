import { ArrowUpDown } from "lucide-react";

const SortDropdown = ({ sortBy, onSortChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
        <ArrowUpDown className="h-4 w-4" />
        <span>Sort by:</span>
      </label>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="salary-high">Highest Salary</option>
        <option value="salary-low">Lowest Salary</option>
        <option value="company-asc">Company A-Z</option>
        <option value="company-desc">Company Z-A</option>
      </select>
    </div>
  );
};

export default SortDropdown;
