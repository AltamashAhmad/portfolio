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
      "Oracle Java Foundations",
      "Hands-On SQL",
      "500+ DSA problems solved, 235+ on LeetCode",
    ],
  },
];

export const certifications = [
  {
    title: "Introduction to Agents",
    issuer: "Mercor · Cert # MRC-2026-WFHN4LKK",
    focus: "Agent workflows, tool use, and evaluating agent behaviour",
  },
  {
    title: "Mastering Model Mechanics",
    issuer: "Mercor · Cert # MRC-2026-3B4LVW3W",
    focus: "How language models work and how to evaluate their outputs",
  },
  {
    title: "SOLID Principles & Low-Level Design",
    issuer: "Scaler",
    focus: "Object-oriented architecture, modular design patterns, and maintainable enterprise codebases",
  },
  {
    title: "Oracle Java Foundations",
    issuer: "Oracle",
    focus: "Core Java, data structures, concurrency fundamentals, and JVM memory model",
  },
  {
    title: "Hands-On SQL & Relational Modeling",
    issuer: "Technical Certification",
    focus: "Query optimization, indexing strategies, transactional isolation, and pessimistic locking",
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
