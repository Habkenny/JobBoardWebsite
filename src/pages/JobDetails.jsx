import { useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getJobDetails } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";
import { useQuery } from "@tanstack/react-query";
import { useBookmark } from "../context/BookmarkContext";
import {
  MapPin,
  Building2,
  DollarSign,
  Clock,
  Bookmark,
  ExternalLink,
  ArrowLeft,
  Briefcase,
  Calendar,
} from "lucide-react";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  // Derive state from React Query instead of duplicating into local state
  const { isBookmarked, toggleBookmark } = useBookmark();

  const { data, isLoading } = useQuery({
    queryKey: ["job", id],
    queryFn: () => getJobDetails(id),
  });

  const job = useMemo(() => data || null, [data]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Job not found
          </h2>
          <Link
            to="/"
            className="text-primary-600 dark:text-primary-400 hover:underline"
          >
            Back to jobs
          </Link>
        </div>
      </div>
    );
  }

  const bookmarked = isBookmarked(job.job_id);

  const formatSalary = () => {
    if (job.job_min_salary && job.job_max_salary) {
      return `£${(job.job_min_salary / 1000).toFixed(0)}k - £${(
        job.job_max_salary / 1000
      ).toFixed(0)}k per year`;
    }
    return "Salary not specified";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-6 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to jobs</span>
        </button>

        {/* Job Header */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start space-x-6">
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
                <div className="w-20 h-20 rounded-lg bg-primary-100 dark:bg-primary-900 flex items-center justify-center flex-shrink-0">
                  <Building2 className="h-10 w-10 text-primary-600 dark:text-primary-400" />
                </div>
              )}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {job.job_title}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                  {job.employer_name}
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300">
                    {getJobTypeLabel(job.job_employment_type)}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => toggleBookmark(job.job_id)}
              className="p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Bookmark
                className={`h-6 w-6 ${
                  bookmarked
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              />
            </button>
          </div>

          {/* Job Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <MapPin className="h-5 w-5 flex-shrink-0" />
              <span>
                {job.job_city && job.job_state
                  ? `${job.job_city}, ${job.job_state}, ${job.job_country}`
                  : job.job_country || "Location not specified"}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <DollarSign className="h-5 w-5 flex-shrink-0" />
              <span>{formatSalary()}</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
              <Calendar className="h-5 w-5 flex-shrink-0" />
              <span>Posted: {formatDate(job.job_posted_at_datetime_utc)}</span>
            </div>
            {job.job_required_experience?.required_experience_in_months && (
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <Briefcase className="h-5 w-5 flex-shrink-0" />
                <span>
                  {Math.floor(
                    job.job_required_experience.required_experience_in_months /
                      12,
                  )}{" "}
                  years experience
                </span>
              </div>
            )}
          </div>

          {/* Apply Button */}
          {job.job_apply_link && (
            <a
              href={job.job_apply_link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors w-full md:w-auto"
            >
              <span>Apply for this position</span>
              <ExternalLink className="h-5 w-5" />
            </a>
          )}
        </div>

        {/* Job Description */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Job Description
          </h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {job.job_description}
            </p>
          </div>
        </div>

        {/* Required Skills */}
        {job.job_required_skills && job.job_required_skills.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Required Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {job.job_required_skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
