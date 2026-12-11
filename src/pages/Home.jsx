import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaCheckCircle,
} from 'react-icons/fa';
import { fetchLeetCodeStats } from '../utils/leetcodeStats';
import { fetchGitHubStats } from '../utils/githubStats';
import { profileSummary } from '../data/aboutData';

const CORE_STACK_SUMMARY = [
  {
    label: 'Frontend',
    tech: 'Next.js 14/16, React 18/19, TypeScript, Tailwind CSS, Framer Motion, Mantine UI',
  },
  {
    label: 'Enterprise GenAI',
    tech: 'OpenAI, Groq/Llama, Gemini, OpenRouter, Agent Workflows, Streaming & Scorecards',
  },
  {
    label: 'Backend & Data',
    tech: 'Node.js, Express 5, NestJS, PostgreSQL, Prisma ORM, Redis, MongoDB, Firebase',
  },
  {
    label: 'Application Security',
    tech: 'OWASP API Top 10, OWASP ZAP, JWT/OAuth 2.0 hardening, race conditions, rate limiting',
  },
  {
    label: 'Cloud & Quality',
    tech: 'Amazon Web Services (AWS), Docker, GitHub Actions CI/CD, Jest, Supertest, CDN/SSL',
  },
];

function Home() {
  const [leetCodeStats, setLeetCodeStats] = useState({
    totalSolved: 300,
  });

  const [githubStats, setGithubStats] = useState({
    publicRepos: 20,
  });

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  useEffect(() => {
    let mounted = true;
    fetchLeetCodeStats('altamash_96')
      .then((stats) => {
        if (mounted && stats?.totalSolved) {
          setLeetCodeStats({
            totalSolved: Math.max(stats.totalSolved, 300),
          });
        }
      })
      .catch(() => {});

    fetchGitHubStats('AltamashAhmad')
      .then((stats) => {
        if (mounted && stats?.publicRepos) {
          setGithubStats({
            publicRepos: Math.max(stats.publicRepos, 20),
          });
        }
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section
      id="home"
      className="pt-24 pb-16 sm:pt-28 sm:pb-20 bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (7 cols): Recruiter Headline, Summary & Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7"
          >
            {/* Location & Availability Status */}
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 mb-5">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
                <FaCheckCircle className="text-[11px]" />
                <span>{profileSummary.relocation}</span>
              </span>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                <FaMapMarkerAlt className="text-[11px] text-blue-600 dark:text-blue-400" />
                <span>{profileSummary.location}</span>
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Altamash Ahmad
            </h1>

            <p className="mt-2.5 text-lg sm:text-xl font-heading font-semibold text-blue-600 dark:text-blue-400">
              {profileSummary.title}
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {profileSummary.summary}
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-colors"
              >
                <span>View Featured Projects</span>
                <FaArrowRight className="text-xs" />
              </button>

              <button
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/90 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <span>Work Experience</span>
              </button>

              <a
                href="/Altamash_Ahmad_Resume_2026.pdf"
                download="Altamash_Ahmad_Resume_2026.pdf"
                className="inline-flex items-center gap-2 bg-white dark:bg-slate-900 hover:border-blue-500 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <FaDownload className="text-xs text-blue-600 dark:text-blue-400" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Direct Recruiter Contact Links */}
            <div className="mt-7 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400">
              <a
                href={profileSummary.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <FaGithub className="text-base text-slate-800 dark:text-slate-200" />
                <span>GitHub</span>
              </a>
              <a
                href={profileSummary.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <FaLinkedin className="text-base text-blue-600 dark:text-blue-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profileSummary.email}`}
                className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <FaEnvelope className="text-sm text-blue-600 dark:text-blue-400" />
                <span>{profileSummary.email}</span>
              </a>
              <a
                href="https://wa.me/971568408658"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <FaWhatsapp className="text-base text-emerald-500" />
                <span>+971-568408658</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column (5 cols): Clean Executive Engineer Card + 4 Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              {/* Profile Header */}
              <div className="flex items-center gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
                <img
                  src="/profile.jpg"
                  alt="Altamash Ahmad"
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-600/30 shrink-0"
                />
                <div className="min-w-0">
                  <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Candidate Overview
                  </span>
                  <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-white truncate">
                    Altamash Ahmad
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    Currently: <strong>Full Stack Developer @ Zylo</strong>
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    B.Tech, Jamia Millia Islamia (GPA: 8.71/10)
                  </p>
                </div>
              </div>

              {/* 2x2 Key Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-slate-800 p-3.5">
                  <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                    3+ Yrs
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                    Production Experience
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-slate-800 p-3.5">
                  <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                    {leetCodeStats.totalSolved}+
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                    LeetCode Solved
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-slate-800 p-3.5">
                  <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                    500+
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                    DSA Problems Solved
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#0B0F19] border border-slate-200/80 dark:border-slate-800 p-3.5">
                  <div className="text-2xl font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                    {githubStats.publicRepos}+
                  </div>
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-0.5">
                    GitHub Repositories
                  </div>
                </div>
              </div>

              {/* Recent Companies Summary */}
              <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex justify-between">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Zylo (Abu Dhabi, UAE)
                  </span>
                  <span className="font-mono text-[11px]">Sep 2025 – Present</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Ekai (Enterprise GenAI)
                  </span>
                  <span className="font-mono text-[11px]">Jun 2024 – Aug 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Quvor (EU Product Team)
                  </span>
                  <span className="font-mono text-[11px]">Jul 2023 – Mar 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* At-a-Glance Technical Summary Bar for Hiring Managers */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Technical Stack (At a Glance)
            </h2>
            <button
              onClick={() => scrollToSection('#skills')}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              View Full Skills Matrix →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CORE_STACK_SUMMARY.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-slate-50 dark:bg-[#111827]/70 border border-slate-200/80 dark:border-slate-800 p-4"
              >
                <div className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
                  {item.label}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.tech}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;