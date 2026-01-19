import {
  MapPin,
  Bookmark,
  Building2,
  DollarSign,
  Clock,
  ExternalLink,
} from "lucide-react";
import { useBookmark } from "../context/BookmarkContext";
import { Link } from "react-router-dom";

const JobCardList = ({ job }) => {
  const { isBookmarked, toggleBookmark } = useBookmark();
  const bookmarked = isBookmarked(job.job_id);

  const formatSalary = () => {
    if (job.job_min_salary && job.job_max_salary) {
      return `£${(job.job_min_salary / 1000).toFixed(0)}k - £${(
        job.job_max_salary / 1000
      ).toFixed(0)}k`;
    }
    return "Salary not specified";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const getJobTypeLabel = (type) => {
    const types = {
      FULLTIME: "Full Time",
      PARTTIME: "Part Time",
      CONTRACT: "Contract",
      INTERN: "Internship",
    };
    return types[type] || type;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700 relative">
      <div className="flex items-start gap-6">
        {/* Company Logo */}
        <div className="flex-shrink-0">
          {job.employer_logo ? (
            <img
              src={job.employer_logo}
              alt={job.employer_name}
              className="w-20 h-20 rounded-lg object-contain bg-gray-50 dark:bg-gray-700 p-2"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ) : (
            <div className="w-20 h-20 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <Building2 className="h-10 w-10 text-primary-600 dark:text-primary-400" />
            </div>
          )}
        </div>

        {/* Job Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                {job.job_title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium mb-2">
                {job.employer_name}
              </p>
            </div>
            {/* Bookmark Button */}
            <button
              onClick={() => toggleBookmark(job.job_id)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex-shrink-0"
              aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
            >
              <Bookmark
                className={`h-5 w-5 ${
                  bookmarked
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              />
            </button>
          </div>

          {/* Job Details */}
          <div className="flex flex-wrap gap-4 mb-3">
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <MapPin className="h-4 w-4" />
              <span>
                {job.job_city && job.job_state
                  ? `${job.job_city}, ${job.job_state}`
                  : job.job_country || "Location not specified"}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <DollarSign className="h-4 w-4" />
              <span>{formatSalary()}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Clock className="h-4 w-4" />
              <span>{formatDate(job.job_posted_at_datetime_utc)}</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
              {getJobTypeLabel(job.job_employment_type)}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-3">
            {job.job_description}
          </p>

          {/* Skills */}
          {job.job_required_skills && job.job_required_skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {job.job_required_skills.slice(0, 5).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
              {job.job_required_skills.length > 5 && (
                <span className="px-2 py-1 text-gray-500 dark:text-gray-400 text-xs font-medium">
                  +{job.job_required_skills.length - 5} more
                </span>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex space-x-3">
            <Link
              to={`/job/${job.job_id}`}
              className="bg-primary-600 hover:bg-primary-700 text-white py-2 px-6 rounded-lg font-medium text-center transition-colors"
            >
              View Details
            </Link>
            {job.job_apply_link && (
              <a
                href={job.job_apply_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg font-medium transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Apply</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCardList;
