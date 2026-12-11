import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaBriefcase,
} from 'react-icons/fa';
import { fetchGitHubStats } from '../utils/githubStats';
import { profileSummary } from '../data/aboutData';
import { skillsData } from '../data/skillsData';
import { useTheme } from '../contexts/ThemeContext';
import Terminal from '../components/fx/Terminal';
import CountUp from '../components/fx/CountUp';
import Magnetic from '../components/fx/Magnetic';
import RotatingWords from '../components/fx/RotatingWords';
import Marquee from '../components/fx/Marquee';
import Reveal from '../components/fx/Reveal';
import SpotlightCard from '../components/fx/SpotlightCard';

// Three.js is large, so the globe loads after the page has painted.
const HeroScene = lazy(() => import('../components/fx/HeroScene'));

const EASE = [0.22, 1, 0.36, 1];
const FOCUS_AREAS = ['API security', 'enterprise GenAI', 'production APIs'];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease: EASE },
});

const COMPANIES = [
  { name: 'Zylo', note: 'Abu Dhabi, UAE', dates: 'Sep 2025 – Present' },
  { name: 'Ekai', note: 'Enterprise GenAI', dates: 'Jun 2024 – Aug 2025' },
  { name: 'Quvor', note: 'EU product team', dates: 'Jul 2023 – Mar 2024' },
];

const SOCIALS = [
  { label: 'GitHub', href: profileSummary.github, icon: FaGithub },
  { label: 'LinkedIn', href: profileSummary.linkedin, icon: FaLinkedin },
  { label: 'Email', href: `mailto:${profileSummary.email}`, icon: FaEnvelope },
  { label: 'WhatsApp', href: 'https://wa.me/971568408658', icon: FaWhatsapp },
];

// Each letter slides up out of a mask, one after another.
function SplitText({ text, delay = 0 }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.12em]" aria-label={text}>
      {[...text].map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.04, ease: EASE }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

function FloatingBadge({ className, delay, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6, ease: EASE },
        y: { delay, duration: 6, repeat: Infinity, ease: 'easeInOut' },
      }}
      className={`glass absolute z-10 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs shadow-xl dark:bg-ink-800/70 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  const { isDark } = useTheme();
  const [publicRepos, setPublicRepos] = useState(20);

  useEffect(() => {
    let mounted = true;
    fetchGitHubStats('AltamashAhmad')
      .then((stats) => {
        if (mounted && stats?.publicRepos) setPublicRepos(Math.max(stats.publicRepos, 20));
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const stats = [
    { value: 3, suffix: '+', label: 'Years in production' },
    { value: 235, suffix: '+', label: 'LeetCode solved' },
    { value: 500, suffix: '+', label: 'DSA problems' },
    { value: publicRepos, suffix: '+', label: 'GitHub repositories' },
  ];

  const half = Math.ceil(skillsData.length / 2);
  const marqueeRows = [skillsData.slice(0, half), skillsData.slice(half)];

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* Drifting colour glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] animate-aurora rounded-full bg-acc/20 blur-[110px]" />
        <div className="absolute right-[-12%] top-24 h-[520px] w-[520px] animate-aurora rounded-full bg-acc-2/20 blur-[120px] [animation-delay:-6s]" />
        <div className="absolute left-1/3 top-[50%] h-[320px] w-[320px] animate-aurora rounded-full bg-acc-3/10 blur-[100px] [animation-delay:-12s]" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* ---------- First screen ---------- */}
        <div className="grid grid-cols-1 min-h-[calc(100svh-7rem)] items-center gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="relative z-10 order-2 lg:order-1 lg:col-span-7">
            <motion.div {...fadeUp(0.1)} className="glass inline-flex flex-wrap items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulseRing rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{profileSummary.relocation}</span>
              <span className="text-slate-300 dark:text-white/20">/</span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <FaMapMarkerAlt className="text-[10px]" />
                {profileSummary.location}
              </span>
            </motion.div>

            <h1 className="mt-7 flex flex-col text-[3.4rem] font-semibold leading-[0.92] tracking-[-0.05em] text-slate-900 dark:text-white sm:text-7xl lg:text-[6rem]">
              <SplitText text="Altamash" delay={0.2} />
              <span className="flex items-end gap-4">
                <SplitText text="Ahmad" delay={0.45} />
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
                  className="mb-[0.22em] h-3 w-3 rounded-full bg-gradient-to-br from-acc to-acc-2 shadow-[0_0_20px_rgb(var(--acc)/0.9)] sm:h-4 sm:w-4"
                />
              </span>
            </h1>

            <motion.p {...fadeUp(0.75)} className="mt-6 text-xl font-medium text-slate-800 dark:text-slate-100 sm:text-2xl">
              Full-Stack Software Engineer
              <span className="mt-1 block">
                <span className="font-serif text-[1.15em] font-normal italic text-slate-500 dark:text-slate-400">focused on</span>{' '}
                <RotatingWords words={FOCUS_AREAS} className="text-gradient font-semibold" />
              </span>
            </motion.p>

            <motion.p {...fadeUp(0.9)} className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
              3+ years building production web apps and APIs with Next.js, NestJS and PostgreSQL. I find and fix broken
              access control, authentication flaws, race conditions and missing rate limits, and prove every fix with an
              exploit test.
            </motion.p>

            <motion.div {...fadeUp(1.05)} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button onClick={() => scrollTo('#projects')} className="btn-primary group">
                  View projects
                  <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
              <Magnetic>
                <a href="/Altamash_Ahmad_Resume_2026.pdf" download="Altamash_Ahmad_Resume_2026.pdf" className="btn-ghost">
                  <FaDownload className="text-xs" />
                  Download CV
                </a>
              </Magnetic>
            </motion.div>

            <motion.div {...fadeUp(1.2)} className="mt-8 flex items-center gap-2">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/60 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-acc hover:text-acc dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:text-white"
                >
                  <Icon className="text-[15px]" />
                </a>
              ))}
              <span className="ml-3 hidden font-mono text-[11px] text-slate-400 sm:inline">
                press <kbd className="rounded border border-slate-300 px-1 dark:border-white/15">⌘K</kbd> to jump anywhere
              </span>
            </motion.div>
          </div>

          {/* Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="relative order-1 mx-auto h-[320px] w-full max-w-[560px] sm:h-[420px] lg:order-2 lg:col-span-5 lg:h-[560px]"
          >
            <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-acc/30 via-acc-2/25 to-acc-3/20 blur-3xl" />
            <Suspense fallback={null}>
              <HeroScene key={isDark ? 'dark' : 'light'} dark={isDark} />
            </Suspense>

            {/* Portrait in the middle of the globe: spinning gradient ring, soft glow, current-role pill. */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
                className="relative"
              >
                <div className="absolute -inset-12 rounded-full bg-acc/25 blur-3xl" />
                <div className="absolute -inset-[10px] rounded-full bg-[conic-gradient(from_0deg,rgb(var(--acc-2)),rgb(var(--acc)),rgb(var(--acc-3)),transparent_62%,rgb(var(--acc-2)))] motion-safe:animate-[spin_9s_linear_infinite]" />
                <img
                  src="/avatar.jpg"
                  alt="Altamash Ahmad"
                  width="240"
                  height="240"
                  className="relative h-[150px] w-[150px] rounded-full object-cover ring-[5px] ring-white sm:h-[200px] sm:w-[200px] lg:h-[236px] lg:w-[236px] dark:ring-ink"
                />
                <span className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-lg backdrop-blur dark:border-white/10 dark:bg-ink-800/90 dark:text-slate-200">
                  <FaBriefcase className="text-[10px] text-acc" />
                  Currently <strong className="-ml-0.5 font-semibold">@ Zylo</strong>
                </span>
              </motion.div>
            </div>

            <FloatingBadge delay={1.4} className="left-0 top-[14%] hidden sm:flex">
              <FaShieldAlt className="text-emerald-500" />
              <span className="font-mono text-slate-700 dark:text-slate-200">
                BOLA <span className="text-rose-500">200</span> → <span className="text-emerald-500">404</span>
              </span>
            </FloatingBadge>
            <FloatingBadge delay={1.7} className="bottom-[12%] right-0 hidden sm:flex">
              <FaCheckCircle className="text-emerald-500" />
              <span className="font-mono text-slate-700 dark:text-slate-200">26 / 26 tests passing</span>
            </FloatingBadge>
          </motion.div>
        </div>

        {/* ---------- Proof strip: live terminal + candidate card ---------- */}
        <div className="relative z-10 grid grid-cols-1 gap-4 pb-20 pt-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
              <span className="text-emerald-500">●</span> Live replay · API Security Lab
            </p>
            <Terminal />
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-2 gap-4 lg:col-span-5 lg:pt-[30px]">
            <SpotlightCard className="glass col-span-2 rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-acc via-acc-2 to-acc-3 opacity-70 blur-sm" />
                  <img
                    src="/avatar.jpg"
                    alt="Altamash Ahmad"
                    width="64"
                    height="64"
                    className="relative h-16 w-16 rounded-2xl object-cover ring-2 ring-white dark:ring-ink"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">Full Stack Developer @ Zylo</p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">B.Tech, Jamia Millia Islamia · GPA 8.71/10</p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-xs dark:border-white/[0.06]">
                {COMPANIES.map((c) => (
                  <li key={c.name} className="flex items-center justify-between gap-3">
                    <span className="text-slate-700 dark:text-slate-300">
                      <strong className="font-semibold text-slate-900 dark:text-white">{c.name}</strong> · {c.note}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-500">{c.dates}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>

            {stats.map((s) => (
              <SpotlightCard key={s.label} className="glass rounded-2xl p-5">
                <div className="text-gradient text-3xl font-semibold tracking-tight sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
              </SpotlightCard>
            ))}
          </Reveal>
        </div>
      </div>

      {/* ---------- Tech marquee ---------- */}
      <div className="space-y-3 border-y border-slate-200/70 bg-white/40 py-7 dark:border-white/[0.06] dark:bg-white/[0.015]">
        {marqueeRows.map((row, r) => (
          <Marquee key={r} reverse={r === 1}>
            {row.map((skill) => (
              <span
                key={skill.name}
                className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300"
              >
                <span className="text-base">{skill.icon}</span>
                {skill.name}
              </span>
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}

export default Home;
