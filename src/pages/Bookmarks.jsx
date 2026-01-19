import { useState, useEffect } from "react";
import { useBookmark } from "../context/BookmarkContext";
import JobCard from "../components/JobCard";
import { Bookmark as BookmarkIcon } from "lucide-react";
import { searchJobs } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

const Bookmarks = () => {
  const { bookmarks } = useBookmark();
  const [bookmarkedJobs, setBookmarkedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarkedJobs = async () => {
      setLoading(true);
      try {
        // Fetch all jobs and filter by bookmarked IDs
        const response = await searchJobs("", 1, {});
        const allJobs = response.data;

        // Filter jobs that are bookmarked
        const filtered = allJobs.filter((job) =>
          bookmarks.includes(job.job_id),
        );
        setBookmarkedJobs(filtered);
      } catch {
        // Handle error silently or with toast notification
      } finally {
        setLoading(false);
      }
    };

    if (bookmarks.length > 0) {
      fetchBookmarkedJobs();
    } else {
      setBookmarkedJobs([]);
      setLoading(false);
    }
  }, [bookmarks]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Bookmarked Jobs
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {bookmarks.length} job{bookmarks.length !== 1 ? "s" : ""} saved
          </p>
        </div>

        {bookmarkedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedJobs.map((job) => (
              <JobCard key={job.job_id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookmarkIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No bookmarked jobs yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Start bookmarking jobs to see them here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookmarks;
