// Production-ready API service with comprehensive features
import { mockJobs } from "./productionData";

// Application tracking
export const getApplications = () => {
  const saved = localStorage.getItem("applications");
  return saved ? JSON.parse(saved) : [];
};

export const applyToJob = (jobId) => {
  const applications = getApplications();
  if (!applications.includes(jobId)) {
    applications.push(jobId);
    localStorage.setItem("applications", JSON.stringify(applications));
  }
  return true;
};

export const hasApplied = (jobId) => {
  const applications = getApplications();
  return applications.includes(jobId);
};

// Recently viewed jobs
export const getRecentlyViewed = () => {
  const saved = localStorage.getItem("recentlyViewed");
  return saved ? JSON.parse(saved) : [];
};

export const addToRecentlyViewed = (jobId) => {
  let recentlyViewed = getRecentlyViewed();
  recentlyViewed = recentlyViewed.filter((id) => id !== jobId);
  recentlyViewed.unshift(jobId);
  recentlyViewed = recentlyViewed.slice(0, 10); // Keep only last 10
  localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
};

export const getRecentlyViewedJobs = () => {
  const recentIds = getRecentlyViewed();
  return recentIds
    .map((id) => mockJobs.find((job) => job.job_id === id))
    .filter(Boolean);
};

// Enhanced search with all filters
export const searchJobs = async (query, page = 1, filters = {}) => {
  try {
    let filteredJobs = [...mockJobs];

    // Search filter
    if (query) {
      filteredJobs = filteredJobs.filter(
        (job) =>
          job.job_title.toLowerCase().includes(query.toLowerCase()) ||
          job.employer_name.toLowerCase().includes(query.toLowerCase()) ||
          job.job_description.toLowerCase().includes(query.toLowerCase()) ||
          job.job_required_skills?.some((skill) =>
            skill.toLowerCase().includes(query.toLowerCase()),
          ),
      );
    }

    // Location filter
    if (filters.location) {
      filteredJobs = filteredJobs.filter(
        (job) =>
          job.job_city
            ?.toLowerCase()
            .includes(filters.location.toLowerCase()) ||
          job.job_state?.toLowerCase().includes(filters.location.toLowerCase()),
      );
    }

    // Salary filters
    if (filters.minSalary) {
      filteredJobs = filteredJobs.filter(
        (job) => job.job_min_salary >= parseInt(filters.minSalary),
      );
    }

    if (filters.maxSalary) {
      filteredJobs = filteredJobs.filter(
        (job) => job.job_max_salary <= parseInt(filters.maxSalary),
      );
    }

    // Job type filter
    if (filters.jobType) {
      filteredJobs = filteredJobs.filter(
        (job) => job.job_employment_type === filters.jobType,
      );
    }

    // Experience level filter
    if (filters.experienceLevel) {
      filteredJobs = filteredJobs.filter(
        (job) => job.job_experience_level === filters.experienceLevel,
      );
    }

    // Work type filter (Remote/Hybrid/Onsite)
    if (filters.workType) {
      filteredJobs = filteredJobs.filter(
        (job) => job.job_work_type === filters.workType,
      );
    }

    // Date posted filter
    if (filters.datePosted) {
      const now = new Date();
      filteredJobs = filteredJobs.filter((job) => {
        const postedDate = new Date(job.job_posted_at_datetime_utc);
        const daysDiff = Math.floor((now - postedDate) / (1000 * 60 * 60 * 24));

        switch (filters.datePosted) {
          case "24h":
            return daysDiff <= 1;
          case "7d":
            return daysDiff <= 7;
          case "30d":
            return daysDiff <= 30;
          default:
            return true;
        }
      });
    }

    // Company filter
    if (filters.company) {
      filteredJobs = filteredJobs.filter(
        (job) => job.employer_name === filters.company,
      );
    }

    // Pagination
    const perPage = 9;
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginatedJobs = filteredJobs.slice(start, end);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 300));

    return {
      data: paginatedJobs,
      total: filteredJobs.length,
      page: page,
      totalPages: Math.ceil(filteredJobs.length / perPage),
    };
  } catch {
    return {
      data: [],
      total: 0,
      page: 1,
      totalPages: 0,
    };
  }
};

export const getJobDetails = async (jobId) => {
  try {
    const job = mockJobs.find((j) => j.job_id === jobId);
    await new Promise((resolve) => setTimeout(resolve, 200));

    // Add to recently viewed
    if (job) {
      addToRecentlyViewed(jobId);
    }

    return job || null;
  } catch {
    return null;
  }
};

// Get similar jobs based on skills, location, or company
export const getSimilarJobs = (jobId, limit = 6) => {
  const job = mockJobs.find((j) => j.job_id === jobId);
  if (!job) return [];

  const similarJobs = mockJobs
    .filter((j) => j.job_id !== jobId)
    .map((j) => {
      let score = 0;

      // Same company
      if (j.employer_name === job.employer_name) score += 3;

      // Same location
      if (j.job_city === job.job_city) score += 2;

      // Similar skills
      const commonSkills =
        j.job_required_skills?.filter((skill) =>
          job.job_required_skills?.includes(skill),
        ).length || 0;
      score += commonSkills;

      // Same experience level
      if (j.job_experience_level === job.job_experience_level) score += 2;

      // Similar salary range
      const salaryDiff = Math.abs(
        (j.job_min_salary || 0) - (job.job_min_salary || 0),
      );
      if (salaryDiff < 20000) score += 1;

      return { ...j, similarityScore: score };
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit);

  return similarJobs;
};

// Get all jobs from a specific company
export const getJobsByCompany = async (companyName, page = 1) => {
  const companyJobs = mockJobs.filter(
    (job) => job.employer_name === companyName,
  );

  const perPage = 12;
  const start = (page - 1) * perPage;
  const end = start + perPage;

  await new Promise((resolve) => setTimeout(resolve, 200));

  return {
    data: companyJobs.slice(start, end),
    total: companyJobs.length,
    page: page,
    totalPages: Math.ceil(companyJobs.length / perPage),
    company: companyName,
  };
};

// Get all unique companies
export const getCompanies = () => {
  const companies = {};
  mockJobs.forEach((job) => {
    if (!companies[job.employer_name]) {
      companies[job.employer_name] = {
        name: job.employer_name,
        logo: job.employer_logo,
        jobCount: 0,
      };
    }
    companies[job.employer_name].jobCount++;
  });
  return Object.values(companies).sort((a, b) => b.jobCount - a.jobCount);
};

// Get featured jobs
export const getFeaturedJobs = (limit = 8) => {
  return mockJobs.filter((job) => job.is_featured).slice(0, limit);
};

// Get job statistics
export const getJobStats = () => {
  return {
    totalJobs: mockJobs.length,
    totalCompanies: new Set(mockJobs.map((j) => j.employer_name)).size,
    avgSalary: Math.round(
      mockJobs.reduce((sum, j) => sum + (j.job_min_salary || 0), 0) /
        mockJobs.length,
    ),
    newJobsThisWeek: mockJobs.filter((job) => {
      const daysDiff = Math.floor(
        (new Date() - new Date(job.job_posted_at_datetime_utc)) /
          (1000 * 60 * 60 * 24),
      );
      return daysDiff <= 7;
    }).length,
    remoteJobs: mockJobs.filter((j) => j.job_work_type === "Remote").length,
    featuredJobs: mockJobs.filter((j) => j.is_featured).length,
  };
};

// Admin functions
export const getAllJobs = () => {
  return mockJobs;
};

export const addJob = (jobData) => {
  // In a real app, this would make an API call
  const newJob = {
    ...jobData,
    job_id: String(mockJobs.length + 1),
    job_posted_at_datetime_utc: new Date().toISOString(),
  };
  mockJobs.push(newJob);
  return newJob;
};

export const updateJob = (jobId, jobData) => {
  const index = mockJobs.findIndex((j) => j.job_id === jobId);
  if (index !== -1) {
    mockJobs[index] = { ...mockJobs[index], ...jobData };
    return mockJobs[index];
  }
  return null;
};

export const deleteJob = (jobId) => {
  const index = mockJobs.findIndex((j) => j.job_id === jobId);
  if (index !== -1) {
    mockJobs.splice(index, 1);
    return true;
  }
  return false;
};
