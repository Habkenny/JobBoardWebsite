import {
  MapPin,
  DollarSign,
  Briefcase,
  X,
  GraduationCap,
  Home,
  Calendar,
} from "lucide-react";

const Filters = ({ filters, setFilters, onApply, onReset }) => {
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filters
        </h3>
        <button
          onClick={onReset}
          className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 flex items-center space-x-1"
        >
          <X className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Location Filter */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <MapPin className="h-4 w-4" />
          <span>Location</span>
        </label>
        <input
          type="text"
          placeholder="e.g., San Francisco"
          value={filters.location || ""}
          onChange={(e) => handleChange("location", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Work Type Filter */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Home className="h-4 w-4" />
          <span>Work Type</span>
        </label>
        <select
          value={filters.workType || ""}
          onChange={(e) => handleChange("workType", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Types</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>
      </div>

      {/* Experience Level Filter */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <GraduationCap className="h-4 w-4" />
          <span>Experience Level</span>
        </label>
        <select
          value={filters.experienceLevel || ""}
          onChange={(e) => handleChange("experienceLevel", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Levels</option>
          <option value="Internship">Internship</option>
          <option value="Entry-Level">Entry Level</option>
          <option value="Mid-Level">Mid Level</option>
          <option value="Senior">Senior</option>
        </select>
      </div>

      {/* Date Posted Filter */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Calendar className="h-4 w-4" />
          <span>Date Posted</span>
        </label>
        <select
          value={filters.datePosted || ""}
          onChange={(e) => handleChange("datePosted", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">Any Time</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
        </select>
      </div>

      {/* Salary Range */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <DollarSign className="h-4 w-4" />
          <span>Minimum Salary</span>
        </label>
        <select
          value={filters.minSalary || ""}
          onChange={(e) => handleChange("minSalary", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">Any</option>
          <option value="40000">$40,000+</option>
          <option value="60000">$60,000+</option>
          <option value="80000">$80,000+</option>
          <option value="100000">$100,000+</option>
          <option value="125000">$125,000+</option>
          <option value="150000">$150,000+</option>
        </select>
      </div>

      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <DollarSign className="h-4 w-4" />
          <span>Maximum Salary</span>
        </label>
        <select
          value={filters.maxSalary || ""}
          onChange={(e) => handleChange("maxSalary", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">Any</option>
          <option value="80000">$80,000</option>
          <option value="120000">$120,000</option>
          <option value="150000">$150,000</option>
          <option value="200000">$200,000</option>
          <option value="250000">$250,000+</option>
        </select>
      </div>

      {/* Job Type */}
      <div>
        <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Briefcase className="h-4 w-4" />
          <span>Job Type</span>
        </label>
        <select
          value={filters.jobType || ""}
          onChange={(e) => handleChange("jobType", e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        >
          <option value="">All Types</option>
          <option value="FULLTIME">Full Time</option>
          <option value="PARTTIME">Part Time</option>
          <option value="CONTRACT">Contract</option>
          <option value="INTERN">Internship</option>
        </select>
      </div>

      <button
        onClick={onApply}
        className="w-full bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-lg font-medium transition-colors"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default Filters;
