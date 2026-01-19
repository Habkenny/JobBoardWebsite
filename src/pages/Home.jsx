import { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import JobCard from "../components/JobCard";
import JobCardList from "../components/JobCardList";
import JobCardSkeleton from "../components/JobCardSkeleton";
import Pagination from "../components/Pagination";
import SortDropdown from "../components/SortDropdown";
import ViewToggle from "../components/ViewToggle";
import FilterChips from "../components/FilterChips";
import { searchJobs } from "../services/api";
import { Briefcase } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [filters, setFilters] = useState({
    location: "",
    minSalary: "",
    maxSalary: "",
    jobType: "",
    experienceLevel: "",
    workType: "",
    datePosted: "",
  });

  // Initialize state from URL query params
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const pageParam = parseInt(searchParams.get("page") || "1", 10);
    const loc = searchParams.get("loc") || "";
    const min = searchParams.get("min") || "";
    const max = searchParams.get("max") || "";
    const type = searchParams.get("type") || "";
    const exp = searchParams.get("exp") || "";
    const work = searchParams.get("work") || "";
    const date = searchParams.get("date") || "";

    setSearchQuery(q);
    setCurrentPage(Number.isNaN(pageParam) ? 1 : pageParam);
    setFilters({
      location: loc,
      minSalary: min,
      maxSalary: max,
      jobType: type,
      experienceLevel: exp,
      workType: work,
      datePosted: date,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [debouncedQuery, setDebouncedQuery] = useState("");
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["jobs", debouncedQuery, filters, currentPage],
    queryFn: () => searchJobs(debouncedQuery, currentPage, filters),
  });

  // Sort jobs based on selected sort option
  const sortedJobs = useMemo(() => {
    if (!data?.data) return [];

    const jobsCopy = [...data.data];

    switch (sortBy) {
      case "newest":
        return jobsCopy.sort(
          (a, b) =>
            new Date(b.job_posted_at_datetime_utc) -
            new Date(a.job_posted_at_datetime_utc)
        );
      case "oldest":
        return jobsCopy.sort(
          (a, b) =>
            new Date(a.job_posted_at_datetime_utc) -
            new Date(b.job_posted_at_datetime_utc)
        );
      case "salary-high":
        return jobsCopy.sort(
          (a, b) => (b.job_max_salary || 0) - (a.job_max_salary || 0)
        );
      case "salary-low":
        return jobsCopy.sort(
          (a, b) => (a.job_min_salary || 0) - (b.job_min_salary || 0)
        );
      case "company-asc":
        return jobsCopy.sort((a, b) =>
          a.employer_name.localeCompare(b.employer_name)
        );
      case "company-desc":
        return jobsCopy.sort((a, b) =>
          b.employer_name.localeCompare(a.employer_name)
        );
      default:
        return jobsCopy;
    }
  }, [data?.data, sortBy]);

  // Toast on load error
  useEffect(() => {
    if (isError) {
      toast.error("Failed to load jobs. Please try again.");
    }
  }, [isError]);

  // Sync state to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (filters.location) params.set("loc", filters.location);
    if (filters.minSalary) params.set("min", filters.minSalary);
    if (filters.maxSalary) params.set("max", filters.maxSalary);
    if (filters.jobType) params.set("type", filters.jobType);
    if (filters.experienceLevel) params.set("exp", filters.experienceLevel);
    if (filters.workType) params.set("work", filters.workType);
    if (filters.datePosted) params.set("date", filters.datePosted);
    if (currentPage && currentPage !== 1)
      params.set("page", String(currentPage));
    setSearchParams(params);
  }, [debouncedQuery, filters, currentPage, setSearchParams]);

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      location: "",
      minSalary: "",
      maxSalary: "",
      jobType: "",
      experienceLevel: "",
      workType: "",
      datePosted: "",
    });
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handleRemoveFilter = (filterKey) => {
    setFilters((prev) => ({ ...prev, [filterKey]: "" }));
    setCurrentPage(1);
  };

  const handleRemoveSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 dark:from-primary-700 dark:to-primary-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Find Your Dream Job
            </h1>
            <p className="text-xl text-primary-100">
              Discover thousands of opportunities from top companies
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <SearchBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSearch={handleSearch}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <Filters
                filters={filters}
                setFilters={setFilters}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <JobCardSkeleton key={index} />
                ))}
              </div>
            ) : sortedJobs.length > 0 ? (
              <>
                {/* Sort and View Controls */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Showing {sortedJobs.length} jobs on page {data?.page} of{" "}
                    {data?.totalPages}
                  </p>
                  <div className="flex items-center gap-4">
                    <SortDropdown sortBy={sortBy} onSortChange={setSortBy} />
                    <ViewToggle
                      viewMode={viewMode}
                      onViewChange={setViewMode}
                    />
                  </div>
                </div>

                {/* Filter Chips */}
                <FilterChips
                  filters={filters}
                  searchQuery={debouncedQuery}
                  onRemoveFilter={handleRemoveFilter}
                  onRemoveSearch={handleRemoveSearch}
                />

                {/* Jobs Grid or List */}
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {sortedJobs.map((job) => (
                      <JobCard key={job.job_id} job={job} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {sortedJobs.map((job) => (
                      <JobCardList key={job.job_id} job={job} />
                    ))}
                  </div>
                )}

                {(data?.totalPages || 1) > 1 && (
                  <Pagination
                    currentPage={data?.page || 1}
                    totalPages={data?.totalPages || 1}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  No jobs found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Try adjusting your search or filters
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
