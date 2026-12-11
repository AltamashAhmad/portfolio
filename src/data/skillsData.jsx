import {
  FaReact,
  FaNodeJs,
  FaServer,
  FaGithub,
  FaDocker,
  FaAws,
  FaJs,
  FaLock,
  FaRobot,
  FaBrain,
  FaProjectDiagram,
  FaTachometerAlt,
  FaShieldAlt,
  FaBug,
  FaUserSecret,
} from "react-icons/fa";
import {
  SiMongodb,
  SiRedis,
  SiTailwindcss,
  SiExpress,
  SiTypescript,
  SiMantine,
  SiSwagger,
  SiNestjs,
  SiPostgresql,
  SiFirebase,
  SiPrisma,
  SiJest,
  SiFramer,
  SiPostman,
  SiGithubactions,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";

export const categories = [
  {
    id: "all",
    name: "All Domains",
    description: "Complete full-stack, GenAI, backend, security, and cloud engineering stack",
  },
  {
    id: "frontend",
    name: "Frontend Architecture",
    description:
      "Next.js 14/16, React 18/19, TypeScript, Tailwind CSS, Framer Motion, Mantine UI, responsive UI, performance optimization",
  },
  {
    id: "genai",
    name: "Enterprise GenAI",
    description:
      "Interactive AI applications, agent-style workflows, OpenAI, Groq/Llama, Gemini, OpenRouter, streaming responses, prompt orchestration, evaluation scorecards",
  },
  {
    id: "backend",
    name: "Backend & Data",
    description:
      "Node.js, Express 5, NestJS, REST APIs, authentication/authorization, PostgreSQL, Prisma ORM, Redis, MongoDB, Firebase",
  },
  {
    id: "security",
    name: "Application Security",
    description:
      "OWASP API Top 10, OWASP ZAP, broken access control, JWT/OAuth 2.0 hardening, race conditions, rate limiting, prompt-injection defenses",
  },
  {
    id: "cloud",
    name: "Cloud & Quality",
    description:
      "Amazon Web Services, CDN, DNS/SSL, GitHub Actions, CI/CD, Docker, Jest, Supertest, Postman, Swagger, Git/GitHub, security and performance testing",
  },
];

export const coreSkillNames = [
  "Next.js 14/16",
  "React 18/19",
  "TypeScript",
  "Tailwind CSS",
  "Multi-Model AI Orchestration",
  "OpenAI / Gemini / Llama",
  "Node.js & Express 5",
  "NestJS",
  "PostgreSQL & Prisma",
  "Redis",
  "OWASP API Security Top 10",
  "Amazon Web Services",
  "CI/CD & GitHub Actions",
];

export const skillsData = [
  // Frontend
  {
    name: "Next.js 14/16",
    category: "frontend",
    context: "zylosmart.com · 15+ production pages across 10 categories",
    icon: <TbBrandNextjs className="text-zinc-900 dark:text-white" />,
  },
  {
    name: "React 18/19",
    category: "frontend",
    context: "One Point Interview AI · Quvor ShoppingEventVIP",
    icon: <FaReact className="text-sky-500" />,
  },
  {
    name: "TypeScript",
    category: "frontend",
    context: "Zylo Storefront & ERP · Property Listing Platform",
    icon: <SiTypescript className="text-blue-600" />,
  },
  {
    name: "JavaScript (ES2024)",
    category: "frontend",
    context: "Full-stack web applications & real-time dashboards",
    icon: <FaJs className="text-amber-500" />,
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    context: "zylosmart.com · One Point Interview AI · Design Systems",
    icon: <SiTailwindcss className="text-cyan-500" />,
  },
  {
    name: "Framer Motion",
    category: "frontend",
    context: "zylosmart.com interactive product animations",
    icon: <SiFramer className="text-zinc-800 dark:text-zinc-200" />,
  },
  {
    name: "Mantine UI",
    category: "frontend",
    context: "Quvor · 40+ reusable components for ShoppingEventVIP",
    icon: <SiMantine className="text-blue-500" />,
  },
  {
    name: "Performance Optimization",
    category: "frontend",
    context: "60% page-load reduction at Quvor · Core Web Vitals",
    icon: <FaTachometerAlt className="text-emerald-600" />,
  },

  // GenAI
  {
    name: "OpenAI / Gemini / Llama",
    category: "genai",
    context: "Groq/Llama, Gemini & OpenRouter multi-provider fallback",
    icon: <FaBrain className="text-emerald-600 dark:text-emerald-400" />,
  },
  {
    name: "Multi-Model AI Orchestration",
    category: "genai",
    context: "Provider fallback, timeouts & prompt-injection defenses",
    icon: <FaRobot className="text-blue-600" />,
  },
  {
    name: "Agent-Style Workflows & Scorecards",
    category: "genai",
    context: "8,177+ DSA/System Design/LLD problems & evaluation rubrics",
    icon: <FaProjectDiagram className="text-indigo-600" />,
  },
  {
    name: "Streaming Responses & Slack Block Kit",
    category: "genai",
    context: "Real-time SSE token streams · Ekai Slack assistant",
    icon: <FaServer className="text-sky-600" />,
  },

  // Backend / Data
  {
    name: "Node.js & Express 5",
    category: "backend",
    context: "One Point Interview AI · Ekai · Rate Limiter",
    icon: <FaNodeJs className="text-green-600" />,
  },
  {
    name: "NestJS",
    category: "backend",
    context: "Zylo ERP · Resource, Catalog, Scheduling, Orders & Audit",
    icon: <SiNestjs className="text-rose-600" />,
  },
  {
    name: "PostgreSQL & Prisma",
    category: "backend",
    context: "Pessimistic locking, 15-min reservations & 8-state orders",
    icon: <SiPostgresql className="text-blue-700" />,
  },
  {
    name: "Prisma ORM",
    category: "backend",
    context: "Type-safe schema migrations & transactional ERP workflows",
    icon: <SiPrisma className="text-slate-800 dark:text-slate-200" />,
  },
  {
    name: "Redis",
    category: "backend",
    context: "40% API latency cut at 10k+ users · 60% faster search",
    icon: <SiRedis className="text-red-600" />,
  },
  {
    name: "MongoDB",
    category: "backend",
    context: "Property Listing System · 15+ compound search filters",
    icon: <SiMongodb className="text-green-600" />,
  },
  {
    name: "Firebase Auth & Firestore",
    category: "backend",
    context: "Protected routes, App Check, security rules & sessions",
    icon: <SiFirebase className="text-amber-500" />,
  },
  {
    name: "OAuth 2.0, JWT & API Security",
    category: "security",
    context: "Helmet, CORS, per-user rate limiting & Stripe idempotency",
    icon: <FaLock className="text-teal-600" />,
  },

  // Application Security
  {
    name: "OWASP API Security Top 10",
    category: "security",
    context: "API Security Lab · BOLA, broken auth, mass assignment, races",
    icon: <FaShieldAlt className="text-emerald-600" />,
  },
  {
    name: "OWASP ZAP",
    category: "security",
    context: "Active scans, request replay & access-control testing",
    icon: <FaBug className="text-rose-600" />,
  },
  {
    name: "Race Conditions & Locking",
    category: "security",
    context: "Pessimistic locking at Zylo · double-booking exploit & fix",
    icon: <FaLock className="text-indigo-600" />,
  },
  {
    name: "Rate Limiting & Brute-Force Defense",
    category: "security",
    context: "Redis per-minute & per-hour limiters · failed-login lockout (HTTP 429)",
    icon: <FaTachometerAlt className="text-amber-600" />,
  },
  {
    name: "Prompt-Injection Defenses",
    category: "security",
    context: "Server-side guards in One Point Interview AI",
    icon: <FaUserSecret className="text-slate-700 dark:text-slate-300" />,
  },

  // Cloud / Quality
  {
    name: "Amazon Web Services",
    category: "cloud",
    context: "AWS Amplify, cloud compute, encrypted storage, CDN & SSL",
    icon: <FaAws className="text-orange-500" />,
  },
  {
    name: "CI/CD & GitHub Actions",
    category: "cloud",
    context: "Automated build, test & zero-downtime cloud deployments",
    icon: <SiGithubactions className="text-blue-600" />,
  },
  {
    name: "Docker",
    category: "cloud",
    context: "Containerized local & staging microservice environments",
    icon: <FaDocker className="text-sky-500" />,
  },
  {
    name: "Jest & Supertest",
    category: "cloud",
    context: "Automated integration & security test suites for APIs",
    icon: <SiJest className="text-rose-700" />,
  },
  {
    name: "Postman & Swagger",
    category: "cloud",
    context: "OpenAPI specifications & automated API contract testing",
    icon: <SiPostman className="text-orange-600" />,
  },
  {
    name: "Git, GitHub & CDN/DNS/SSL",
    category: "cloud",
    context: "Production domain management, edge caching & version control",
    icon: <FaGithub className="text-zinc-900 dark:text-white" />,
  },
  {
    name: "Express.js REST Architecture",
    category: "backend",
    context: "Idempotent webhooks, middleware pipelines & rate limiting",
    icon: <SiExpress className="text-zinc-700 dark:text-zinc-300" />,
  },
  {
    name: "OpenAPI / Swagger Docs",
    category: "cloud",
    context: "Self-documenting REST schemas & developer onboarding",
    icon: <SiSwagger className="text-emerald-600" />,
  },
];
