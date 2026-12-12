export const profileSummary = {
  name: "Altamash Ahmad",
  title: "Full-Stack Software Engineer – API Security & Enterprise GenAI",
  location: "Abu Dhabi, UAE",
  relocation: "Open to Remote Opportunities",
  email: "altamashahmadajaz2@gmail.com",
  phone: "+971-568408658",
  linkedin: "https://www.linkedin.com/in/altamash9648/",
  github: "https://github.com/AltamashAhmad",
  portfolio: "https://altamashportfolio-inky.vercel.app",
  summary:
    "Full-Stack Engineer with 3+ years building production web apps and APIs with Next.js, React, TypeScript, Node.js, PostgreSQL, and Amazon Web Services, with a focus on application security: finding and fixing broken access control, authentication flaws, race conditions, and missing rate limits, proven with OWASP ZAP scans and exploit-driven tests. Built multi-model AI applications, a Slack-native enterprise assistant, and production ERP workflows.",
};

export const education = [
  {
    degree: "B.Tech, Electrical Engineering",
    institution: "Jamia Millia Islamia",
    location: "New Delhi, India",
    year: "2020–2024",
    score: "GPA: 8.71/10",
    highlights: [
      "SOLID Principles (Scaler)",
      "Oracle Java Foundations (LinkedIn Learning)",
      "Hands-On Introduction: SQL (LinkedIn Learning)",
      "500+ DSA problems solved, 235+ on LeetCode",
    ],
  },
];

// Certificates as listed on LinkedIn (Licenses & certifications), plus the two Mercor
// certificates. Links are the "Show credential" targets from LinkedIn.
export const certifications = [
  {
    title: "Legacy JavaScript Algorithms and Data Structures V7",
    issuer: "freeCodeCamp",
    issued: "Oct 2026",
    credentialId: "fcc6e4f7d36-25b1-4db3-a886-d86e685455ac-ljaads",
    url: "https://www.freecodecamp.org/certification/fcc6e4f7d36-25b1-4db3-a886-d86e685455ac/javascript-algorithms-and-data-structures",
    focus: "JavaScript fundamentals, algorithm scripting and data structures",
  },
  {
    title: "Introduction to Agents",
    issuer: "Mercor",
    issued: "2026",
    credentialId: "MRC-2026-WFHN4LKK",
    focus: "Agent workflows, tool use, and evaluating agent behaviour",
  },
  {
    title: "Mastering Model Mechanics",
    issuer: "Mercor",
    issued: "2026",
    credentialId: "MRC-2026-3B4LVW3W",
    focus: "How language models work and how to evaluate their outputs",
  },
  {
    title: "SOLID Principles Every Developer Must Know",
    issuer: "Scaler",
    issued: "May 2025",
    url: "https://drive.google.com/file/d/10JhxLc7O4GrKPIN0KlRhHkbEsC__TVFf/view?usp=sharing",
    focus: "The five SOLID principles for maintainable object-oriented design",
  },
  {
    title: "Oracle Java Foundations",
    issuer: "LinkedIn Learning",
    issued: "Jan 2025",
    url: "https://www.linkedin.com/learning/certificates/eaba3e03f6da077b39e09b1f667c948afbc4a23d50bebe25e7db0d6c2b9e2ed8/",
    focus: "Core Java: data types, control flow, arrays, and classes and objects",
  },
  {
    title: "Hands-On Introduction: SQL",
    issuer: "LinkedIn Learning",
    issued: "Jan 2025",
    url: "https://www.linkedin.com/learning/certificates/5c5e532015f892c0f995919d41f60d6fe120d81a6187379ab1413ecd94930bed/",
    focus: "Writing SQL queries to read, filter, join and summarise data",
  },
  {
    title: "Beginning C++ Programming - From Beginner to Beyond",
    issuer: "Udemy",
    issued: "Jun 2024",
    credentialId: "UC-c314ba19-33bc-4910-8e34-7876bc7636f9",
    url: "https://ude.my/UC-c314ba19-33bc-4910-8e34-7876bc7636f9",
    focus: "C++ and object-oriented programming",
  },
  {
    title: "Web Development Bootcamp",
    issuer: "Udemy",
    issued: "May 2024",
    credentialId: "5f4f1d9b-822d-45db-ab15-4e69af03d1ea",
    url: "https://ude.my/UC-5f4f1d9b-822d-45db-ab15-4e69af03d1ea",
    focus: "Full-stack web development, including jQuery and React",
  },
  {
    title: "Data Structures in C++ Course",
    issuer: "Scaler",
    focus: "Core data structures implemented in C++",
  },
  {
    title: "Master Data Structures and Algorithms using C++",
    issuer: "Coding Blocks",
    issued: "Feb 2023",
    credentialId: "SEP222PND0002",
    focus: "Data structures and algorithms in C++",
  },
  {
    title: "500+ Data Structures & Algorithms",
    issuer: "LeetCode (235+) & Competitive Platforms",
    kind: "practice", // problem-solving record, not a certificate
    focus: "Graph algorithms, dynamic programming, trees, concurrency, and system design trade-offs",
  },
];

export const experience = [
  {
    id: "zylo",
    role: "Full Stack Software Developer",
    company: "Zylo (formerly Kimbo)",
    location: "Abu Dhabi, UAE",
    workMode: "On-site · Abu Dhabi, UAE",
    domain: "fullstack",
    liveUrl: "https://zylosmart.com",
    startDate: new Date(2025, 8, 1), // Sep 2025
    endDate: null, // Present
    summary:
      "Leading storefront architecture on zylosmart.com and co-architecting the multi-domain customer & operations ERP powering scheduling, payments, and partner fulfillment.",
    metrics: [
      { value: "15+ Pages", label: "Across 10 smart-home categories" },
      { value: "15-Min Lock", label: "Zero booking race conditions" },
      { value: "8-State Flow", label: "Immutable order audit history" },
    ],
    points: [
      "Architected and shipped zylosmart.com from concept to production using Next.js, TypeScript, Tailwind CSS, and Framer Motion; delivered 15+ responsive pages across 10 product categories with DNS, SSL, CDN, and CI/CD",
      "Co-architected a customer and operations ERP using NestJS, PostgreSQL, and Prisma across Resource, Catalog, Scheduling, Orders, and Audit domains",
      "Built high-concurrency scheduling with pessimistic locking and 15-minute reservations, eliminating booking race conditions; implemented an 8-state order workflow with immutable audit history",
      "Integrated Aldar partner APIs and Stripe payment events with idempotent processing, retries, and financial price snapshots for reliable production workflows",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "NestJS",
      "PostgreSQL",
      "Prisma ORM",
      "Stripe",
      "Aldar APIs",
      "CI/CD",
    ],
  },
  {
    id: "ekai",
    role: "Full Stack Software Developer",
    company: "Ekai",
    location: "Remote",
    workMode: "Remote",
    domain: "genai",
    liveUrl: null,
    startDate: new Date(2024, 5, 1), // Jun 2024
    endDate: new Date(2025, 7, 1), // Aug 2025
    summary:
      "Built a Slack-native enterprise AI assistant integrating OpenAI, interactive Block Kit workflows, and Google Workspace document ingestion with strict user and team privacy isolation.",
    metrics: [
      { value: "Slack-Native", label: "Interactive Block Kit workflows" },
      { value: "Multi-Tenant", label: "User & team privacy isolation" },
      { value: "AWS CI/CD", label: "Automated GitHub Actions delivery" },
    ],
    points: [
      "Built a Slack-native enterprise AI assistant integrating OpenAI for contextual conversations, document training, and user/team privacy isolation",
      "Developed interactive Slack Block Kit workflows for file uploads and actions; rendered structured AI output including code, links, callouts, and file references",
      "Integrated Google Drive/Calendar APIs, OAuth/JWT authentication, encrypted storage, and GitHub Actions deployment to Amazon Web Services",
    ],
    technologies: [
      "Node.js",
      "OpenAI",
      "Slack Block Kit",
      "Google Drive & Calendar APIs",
      "OAuth 2.0",
      "JWT",
      "Amazon Web Services",
      "GitHub Actions",
    ],
  },
  {
    id: "quvor",
    role: "Software Developer Intern",
    company: "Quvor",
    location: "Remote, European product team",
    workMode: "Remote · European Product Team",
    domain: "frontend",
    liveUrl: "https://shoppingeventvip.be/en",
    startDate: new Date(2023, 6, 1), // Jul 2023
    endDate: new Date(2024, 2, 1), // Mar 2024
    summary:
      "Engineered high-performance European luxury e-commerce experiences for ShoppingEventVIP with React, Mantine UI, Directus CMS, multilingual routing, and Redis caching.",
    metrics: [
      { value: "-60% Load", label: "Page-load time reduction" },
      { value: "-40% Latency", label: "API latency via Redis caching" },
      { value: "10,000+ Users", label: "Concurrent user scalability" },
    ],
    points: [
      "Built polished React/Mantine commerce experiences and 40+ reusable components for ShoppingEventVIP, reducing page-load time by 60%",
      "Shipped Directus-powered landing pages and multilingual EN/FR/NL routing; added Redis caching that cut API latency by 40% at 10,000+ concurrent users",
    ],
    technologies: [
      "React",
      "Mantine UI",
      "Directus CMS",
      "Redis",
      "Multilingual i18n (EN/FR/NL)",
      "Performance Optimization",
    ],
  },
];
