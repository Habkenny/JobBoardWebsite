import { Grid3x3, List } from "lucide-react";

const ViewToggle = ({ viewMode, onViewChange }) => {
  return (
    <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
      <button
        onClick={() => onViewChange("grid")}
        className={`p-2 rounded transition-colors ${
          viewMode === "grid"
            ? "bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
        aria-label="Grid view"
      >
        <Grid3x3 className="h-5 w-5" />
      </button>
      <button
        onClick={() => onViewChange("list")}
        className={`p-2 rounded transition-colors ${
          viewMode === "list"
            ? "bg-white dark:bg-gray-700 text-primary-600 dark:text-primary-400 shadow"
            : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`}
        aria-label="List view"
      >
        <List className="h-5 w-5" />
      </button>
    </div>
  );
};

export default ViewToggle;
