export const projects = [
  {
    title: "API Security Lab – OWASP API Top 10 Exploits & Fixes",
    description:
      "A booking API with five deliberate OWASP API Top 10 flaws, an attack script that proves each one, and the fix that blocks it, re-tested before and after.",
    type: "security",
    tech: [
      "Node.js",
      "node:crypto",
      "node:test",
      "JWT (HS256)",
      "scrypt",
      "OWASP API Top 10",
      "GitHub Actions",
    ],
    startDate: "2026-12-11",
    endDate: null,
    image: "/projectImage/api-security-lab.svg",
    visual: "security-lab",
    links: {
      github: "https://github.com/AltamashAhmad/api-security-lab",
      live: null,
    },
    highlights: [
      "Broken object level authorization: one ownership check for every booking-id route; another customer's booking went from 200 to 404, the same response as a missing id",
      "Broken authentication: rejected forged alg \"none\" tokens and expired tokens (200 to 401) with HS256-only, constant-time signature checks and enforced expiry",
      "Race condition (CWE-362): 20 parallel requests for one slot created 20 bookings before the fix and 1 after, by claiming the slot before the payment wait",
      "Mass assignment and password guessing: allowlisted editable fields (status/price edits now 400) and limited failed logins, so 25 of 30 guesses got HTTP 429",
    ],
  },
  {
    title: "One Point Interview AI – Interactive Multi-Model AI Application",
    description:
      "Interactive multi-model AI technical interview platform built with React 19, Express 5, and Firebase across Groq/Llama, Gemini, and OpenRouter.",
    type: "genai",
    tech: [
      "React 19",
      "Express 5",
      "Firebase",
      "Groq/Llama",
      "Gemini",
      "OpenRouter",
      "Mermaid",
      "Jest & Supertest",
      "AWS Amplify",
    ],
    startDate: "2025-01-01",
    endDate: null,
    image: "/projectImage/Ai.png",
    visual: "interview-ai",
    links: {
      github: "https://github.com/AltamashAhmad/one-point-interview-ai",
      live: "https://main.d369q8sr84jlxa.amplifyapp.com/",
    },
    highlights: [
      "Built a responsive React 19 experience with protected routes, persistent sessions, rich Markdown/code rendering, Mermaid diagrams, and real-time streamed AI responses",
      "Developed an Express 5/Firebase orchestration layer across Groq/Llama, Gemini, and OpenRouter with provider fallback, timeouts, and prompt-injection defenses",
      "Created agent-style interview workflows for DSA, System Design, and LLD using 8,177+ problems across 464 companies; generated evaluation scorecards for communication, solution quality, and performance",
      "Protected production APIs with Firebase Auth/App Check, Firestore rules, Helmet, CORS, and per-user rate limiting; added Jest/Supertest coverage and deployed through AWS Amplify",
    ],
  },
  {
    title: "Drone Survey Management System",
    description:
      "React/MUI, Node.js, PostgreSQL, and Socket.io real-time fleet UI with geospatial mission planning and analytics.",
    type: "fullstack",
    tech: [
      "React",
      "Material UI (MUI)",
      "Node.js",
      "PostgreSQL",
      "Socket.io",
      "Express.js",
    ],
    startDate: "2024-02-01",
    endDate: "2024-05-01",
    image: "/projectImage/drone.png",
    visual: "drone",
    links: {
      github: "https://github.com/AltamashAhmad/Drone-Survey-Management-System",
      live: null,
    },
    highlights: [
      "Built a React/MUI real-time fleet UI with geospatial mission planning, polygon flight paths, and live Socket.io telemetry",
      "Engineered Node.js and PostgreSQL backend services for mission scheduling, autonomous fleet assignment, and survey analytics",
      "Implemented real-time hardware status synchronization across concurrent survey operations",
    ],
  },
  {
    title: "Property Listing System",
    description:
      "TypeScript REST platform with 15+ search filters, JWT authentication, and Redis caching for 60% faster responses.",
    type: "backend",
    tech: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "JWT",
      "REST API",
    ],
    startDate: "2024-01-01",
    endDate: "2024-03-15",
    image: "/projectImage/property.png",
    visual: "property",
    links: {
      github: "https://github.com/AltamashAhmad/Property-Listing-System",
      live: null,
    },
    highlights: [
      "Engineered a TypeScript REST platform with 15+ dynamic search filters, pagination, favorites, and user-to-user property recommendations",
      "Added Redis caching layer with intelligent invalidation, reducing API response latency by 60%",
      "Secured endpoints with JWT authentication and documented all REST routes for seamless frontend integration",
    ],
  },
];

export const filters = [
  { label: "All", value: "all" },
  { label: "Security", value: "security" },
  { label: "GenAI", value: "genai" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Backend", value: "backend" },
];
