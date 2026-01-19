import { X } from "lucide-react";

const FilterChips = ({
  filters,
  onRemoveFilter,
  searchQuery,
  onRemoveSearch,
}) => {
  const hasActiveFilters =
    searchQuery ||
    filters.location ||
    filters.minSalary ||
    filters.maxSalary ||
    filters.jobType ||
    filters.experienceLevel ||
    filters.workType ||
    filters.datePosted;

  if (!hasActiveFilters) return null;

  const jobTypeLabels = {
    FULLTIME: "Full Time",
    PARTTIME: "Part Time",
    CONTRACT: "Contract",
    INTERN: "Internship",
  };

  const dateLabels = {
    "24h": "Last 24 Hours",
    "7d": "Last 7 Days",
    "30d": "Last 30 Days",
  };

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {searchQuery && (
        <div className="flex items-center space-x-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>Search: {searchQuery}</span>
          <button
            onClick={onRemoveSearch}
            className="hover:bg-primary-200 dark:hover:bg-primary-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.location && (
        <div className="flex items-center space-x-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>Location: {filters.location}</span>
          <button
            onClick={() => onRemoveFilter("location")}
            className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.workType && (
        <div className="flex items-center space-x-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>{filters.workType}</span>
          <button
            onClick={() => onRemoveFilter("workType")}
            className="hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.experienceLevel && (
        <div className="flex items-center space-x-1 bg-orange-100 dark:bg-orange-900 text-orange-700 dark:text-orange-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>{filters.experienceLevel}</span>
          <button
            onClick={() => onRemoveFilter("experienceLevel")}
            className="hover:bg-orange-200 dark:hover:bg-orange-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.datePosted && (
        <div className="flex items-center space-x-1 bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>{dateLabels[filters.datePosted]}</span>
          <button
            onClick={() => onRemoveFilter("datePosted")}
            className="hover:bg-pink-200 dark:hover:bg-pink-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.minSalary && (
        <div className="flex items-center space-x-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>Min: ${parseInt(filters.minSalary).toLocaleString()}</span>
          <button
            onClick={() => onRemoveFilter("minSalary")}
            className="hover:bg-green-200 dark:hover:bg-green-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.maxSalary && (
        <div className="flex items-center space-x-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>Max: ${parseInt(filters.maxSalary).toLocaleString()}</span>
          <button
            onClick={() => onRemoveFilter("maxSalary")}
            className="hover:bg-green-200 dark:hover:bg-green-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}

      {filters.jobType && (
        <div className="flex items-center space-x-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-sm font-medium">
          <span>{jobTypeLabels[filters.jobType] || filters.jobType}</span>
          <button
            onClick={() => onRemoveFilter("jobType")}
            className="hover:bg-purple-200 dark:hover:bg-purple-800 rounded-full p-0.5"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterChips;
