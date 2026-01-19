// Production-ready comprehensive job data

export const generateMockJobs = () => {
  const companies = [
    {
      name: "Google",
      logo: "https://logo.clearbit.com/google.com",
      site: "https://careers.google.com",
    },
    {
      name: "Microsoft",
      logo: "https://logo.clearbit.com/microsoft.com",
      site: "https://careers.microsoft.com",
    },
    {
      name: "Amazon",
      logo: "https://logo.clearbit.com/amazon.com",
      site: "https://amazon.jobs",
    },
    {
      name: "Meta",
      logo: "https://logo.clearbit.com/meta.com",
      site: "https://metacareers.com",
    },
    {
      name: "Apple",
      logo: "https://logo.clearbit.com/apple.com",
      site: "https://jobs.apple.com",
    },
    {
      name: "Netflix",
      logo: "https://logo.clearbit.com/netflix.com",
      site: "https://jobs.netflix.com",
    },
    {
      name: "Spotify",
      logo: "https://logo.clearbit.com/spotify.com",
      site: "https://www.spotify.com/careers",
    },
    {
      name: "Uber",
      logo: "https://logo.clearbit.com/uber.com",
      site: "https://www.uber.com/careers",
    },
    {
      name: "Airbnb",
      logo: "https://logo.clearbit.com/airbnb.com",
      site: "https://careers.airbnb.com",
    },
    {
      name: "Tesla",
      logo: "https://logo.clearbit.com/tesla.com",
      site: "https://www.tesla.com/careers",
    },
    {
      name: "Adobe",
      logo: "https://logo.clearbit.com/adobe.com",
      site: "https://adobe.wd5.myworkdayjobs.com/external_experienced",
    },
    {
      name: "Salesforce",
      logo: "https://logo.clearbit.com/salesforce.com",
      site: "https://salesforce.wd1.myworkdayjobs.com/External_Career_Site",
    },
    {
      name: "LinkedIn",
      logo: "https://logo.clearbit.com/linkedin.com",
      site: "https://careers.linkedin.com",
    },
    {
      name: "Twitter",
      logo: "https://logo.clearbit.com/twitter.com",
      site: "https://careers.twitter.com",
    },
    {
      name: "Stripe",
      logo: "https://logo.clearbit.com/stripe.com",
      site: "https://stripe.com/jobs",
    },
    {
      name: "Shopify",
      logo: "https://logo.clearbit.com/shopify.com",
      site: "https://www.shopify.com/careers",
    },
    {
      name: "GitHub",
      logo: "https://logo.clearbit.com/github.com",
      site: "https://github.com/about/careers",
    },
    {
      name: "Slack",
      logo: "https://logo.clearbit.com/slack.com",
      site: "https://slack.com/careers",
    },
    {
      name: "Dropbox",
      logo: "https://logo.clearbit.com/dropbox.com",
      site: "https://jobs.dropbox.com",
    },
    {
      name: "Zoom",
      logo: "https://logo.clearbit.com/zoom.us",
      site: "https://careers.zoom.us",
    },
    {
      name: "Oracle",
      logo: "https://logo.clearbit.com/oracle.com",
      site: "https://www.oracle.com/careers",
    },
    {
      name: "IBM",
      logo: "https://logo.clearbit.com/ibm.com",
      site: "https://www.ibm.com/careers",
    },
    {
      name: "Intel",
      logo: "https://logo.clearbit.com/intel.com",
      site: "https://jobs.intel.com",
    },
    {
      name: "Cisco",
      logo: "https://logo.clearbit.com/cisco.com",
      site: "https://jobs.cisco.com",
    },
    {
      name: "VMware",
      logo: "https://logo.clearbit.com/vmware.com",
      site: "https://careers.vmware.com",
    },
  ];

  const locations = [
    { city: "San Francisco", state: "CA" },
    { city: "Seattle", state: "WA" },
    { city: "New York", state: "NY" },
    { city: "Austin", state: "TX" },
    { city: "Boston", state: "MA" },
    { city: "Chicago", state: "IL" },
    { city: "Los Angeles", state: "CA" },
    { city: "Denver", state: "CO" },
    { city: "Portland", state: "OR" },
    { city: "Atlanta", state: "GA" },
    { city: "Miami", state: "FL" },
    { city: "Dallas", state: "TX" },
    { city: "Phoenix", state: "AZ" },
    { city: "San Diego", state: "CA" },
    { city: "Raleigh", state: "NC" },
  ];

  const jobTitles = [
    {
      title: "Senior Frontend Developer",
      skills: ["React", "JavaScript", "TypeScript", "CSS", "HTML"],
      exp: "Senior",
      workType: "Remote",
    },
    {
      title: "Full Stack Engineer",
      skills: ["Node.js", "React", "PostgreSQL", "AWS", "Docker"],
      exp: "Mid-Level",
      workType: "Hybrid",
    },
    {
      title: "Backend Developer",
      skills: ["Python", "Django", "PostgreSQL", "Redis", "AWS"],
      exp: "Mid-Level",
      workType: "Onsite",
    },
    {
      title: "React Native Developer",
      skills: ["React Native", "JavaScript", "iOS", "Android", "Redux"],
      exp: "Senior",
      workType: "Remote",
    },
    {
      title: "iOS Developer",
      skills: ["Swift", "SwiftUI", "iOS", "Xcode", "Core Data"],
      exp: "Senior",
      workType: "Hybrid",
    },
    {
      title: "DevOps Engineer",
      skills: ["Kubernetes", "Docker", "AWS", "Jenkins", "Terraform"],
      exp: "Senior",
      workType: "Remote",
    },
    {
      title: "Frontend Engineer",
      skills: ["React", "TypeScript", "CSS", "Webpack", "Testing"],
      exp: "Mid-Level",
      workType: "Hybrid",
    },
    {
      title: "Software Engineer",
      skills: ["Java", "Spring", "Microservices", "Kafka", "Redis"],
      exp: "Mid-Level",
      workType: "Onsite",
    },
    {
      title: "UI/UX Engineer",
      skills: ["React", "Figma", "CSS", "JavaScript", "Design Systems"],
      exp: "Mid-Level",
      workType: "Hybrid",
    },
    {
      title: "Cloud Solutions Architect",
      skills: ["AWS", "Azure", "Cloud Architecture", "Terraform", "Kubernetes"],
      exp: "Senior",
      workType: "Remote",
    },
    {
      title: "Data Engineer",
      skills: ["Python", "Spark", "Kafka", "Airflow", "SQL"],
      exp: "Mid-Level",
      workType: "Remote",
    },
    {
      title: "Machine Learning Engineer",
      skills: ["Python", "TensorFlow", "PyTorch", "ML", "AI"],
      exp: "Senior",
      workType: "Hybrid",
    },
    {
      title: "QA Engineer",
      skills: ["Selenium", "Jest", "Cypress", "Testing", "Automation"],
      exp: "Mid-Level",
      workType: "Remote",
    },
    {
      title: "Security Engineer",
      skills: [
        "Security",
        "Penetration Testing",
        "SIEM",
        "Firewall",
        "Compliance",
      ],
      exp: "Senior",
      workType: "Onsite",
    },
    {
      title: "Product Manager",
      skills: [
        "Product Management",
        "Agile",
        "User Research",
        "Analytics",
        "Strategy",
      ],
      exp: "Senior",
      workType: "Hybrid",
    },
    {
      title: "Junior Frontend Developer",
      skills: ["JavaScript", "React", "HTML", "CSS", "Git"],
      exp: "Entry-Level",
      workType: "Hybrid",
    },
    {
      title: "Junior Backend Developer",
      skills: ["Python", "Flask", "MySQL", "Git", "REST APIs"],
      exp: "Entry-Level",
      workType: "Onsite",
    },
    {
      title: "Software Engineering Intern",
      skills: ["Programming", "Git", "Algorithms", "Data Structures"],
      exp: "Internship",
      workType: "Hybrid",
    },
    {
      title: "Data Scientist",
      skills: ["Python", "R", "SQL", "Statistics", "ML"],
      exp: "Mid-Level",
      workType: "Remote",
    },
    {
      title: "Site Reliability Engineer",
      skills: ["Linux", "Python", "Kubernetes", "Monitoring", "Automation"],
      exp: "Senior",
      workType: "Remote",
    },
  ];

  const employmentTypes = [
    "FULLTIME",
    "FULLTIME",
    "FULLTIME",
    "FULLTIME",
    "PARTTIME",
    "CONTRACT",
  ];

  const descriptions = [
    "Join our world-class engineering team to build innovative products that impact millions of users worldwide. We're looking for passionate developers who thrive in a collaborative environment.",
    "We're seeking talented engineers to work on cutting-edge technology solutions. You'll have the opportunity to solve complex problems and work with the latest tools and frameworks.",
    "Be part of a dynamic team that's revolutionizing the industry. We offer exciting challenges, continuous learning opportunities, and a culture that values innovation and creativity.",
    "Help us build the next generation of products. You'll work alongside brilliant minds, contribute to open-source projects, and make a real impact on our platform.",
    "We're looking for skilled professionals to join our growing team. This role offers excellent growth potential, competitive compensation, and the chance to work on meaningful projects.",
  ];

  const jobs = [];
  let jobId = 1;

  // Generate 120 jobs
  for (let i = 0; i < 120; i++) {
    const company = companies[i % companies.length];
    const location = locations[i % locations.length];
    const jobTitle = jobTitles[i % jobTitles.length];
    const employmentType =
      employmentTypes[Math.floor(Math.random() * employmentTypes.length)];

    const experienceMap = {
      "Entry-Level": 0,
      Internship: 0,
      "Mid-Level": 24,
      Senior: 60,
    };

    const salaryRanges = {
      "Entry-Level": [60000, 90000],
      Internship: [40000, 60000],
      "Mid-Level": [90000, 140000],
      Senior: [130000, 200000],
    };

    const [minSalary, maxSalary] = salaryRanges[jobTitle.exp];
    const daysAgo = Math.floor(Math.random() * 45); // Jobs posted within last 45 days

    jobs.push({
      job_id: String(jobId++),
      employer_name: company.name,
      employer_logo: company.logo,
      job_title: jobTitle.title,
      job_city: location.city,
      job_state: location.state,
      job_country: "US",
      job_employment_type: employmentType,
      job_description:
        descriptions[Math.floor(Math.random() * descriptions.length)],
      job_min_salary: minSalary + Math.floor(Math.random() * 10000),
      job_max_salary: maxSalary + Math.floor(Math.random() * 10000),
      job_salary_currency: "USD",
      job_salary_period: "YEAR",
      job_posted_at_datetime_utc: new Date(
        Date.now() - daysAgo * 24 * 60 * 60 * 1000
      ).toISOString(),
      job_apply_link: company.site,
      job_required_experience: {
        required_experience_in_months: experienceMap[jobTitle.exp],
      },
      job_required_skills: jobTitle.skills,
      job_experience_level: jobTitle.exp,
      job_work_type: jobTitle.workType,
      job_benefits: [
        "Health Insurance",
        "401(k)",
        "PTO",
        "Remote Work",
        "Professional Development",
      ],
      is_featured: Math.random() > 0.85, // 15% featured
    });
  }

  return jobs;
};

export const mockJobs = generateMockJobs();
