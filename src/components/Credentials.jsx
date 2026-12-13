import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaAward, FaCheck, FaChevronDown, FaGraduationCap } from 'react-icons/fa';
import { education, certifications } from '../data/aboutData';
import Reveal from './fx/Reveal';
import SpotlightCard from './fx/SpotlightCard';

// A 24-point rosette, like the seal on a printed certificate, with the issuer's initial.
function Seal({ letter }) {
  const id = `seal-${useId().replace(/:/g, '')}`;
  const points = Array.from({ length: 48 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 48 - Math.PI / 2;
    const r = i % 2 === 0 ? 30 : 26.5;
    return `${(32 + r * Math.cos(angle)).toFixed(2)},${(32 + r * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0 transition-transform duration-700 ease-out group-hover:rotate-[30deg]" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'rgb(var(--acc-2))' }} />
          <stop offset="0.5" style={{ stopColor: 'rgb(var(--acc))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--acc-3))' }} />
        </linearGradient>
      </defs>
      <polygon points={points} fill={`url(#${id})`} />
      <circle cx="32" cy="32" r="21" className="fill-white dark:fill-ink-900" />
      <circle cx="32" cy="32" r="18" fill="none" stroke={`url(#${id})`} strokeWidth="1.2" strokeDasharray="2 2.4" />
      <text x="32" y="38.5" textAnchor="middle" className="fill-slate-900 font-mono text-[18px] font-bold dark:fill-white">
        {letter}
      </text>
    </svg>
  );
}

// Faint concentric lines in a corner, like the guilloche pattern on certificates.
function Guilloche({ className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={`pointer-events-none absolute text-acc ${className}`} aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx="100" cy="100" r={14 + i * 9} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray={i % 2 ? '1 4' : 'none'} />
      ))}
    </svg>
  );
}

// One certificate as a compact row: seal, title, issuer and date. Rows with a
// credential link open it in a new tab.
function CertificateRow({ cert, index }) {
  const isPractice = cert.kind === 'practice';
  const issuerName = cert.issuer.split('·')[0].trim();
  const Tag = cert.url ? 'a' : 'div';
  const linkProps = cert.url
    ? { href: cert.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${cert.title}, ${issuerName}: show credential` }
    : {};

  return (
    <motion.li
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tag
        {...linkProps}
        title={cert.credentialId ? `Credential ID: ${cert.credentialId}` : undefined}
        className="group relative flex h-full items-center gap-3 overflow-hidden rounded-xl border border-slate-200/80 bg-white/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-acc/45 hover:shadow-[0_14px_34px_-20px_rgb(var(--acc)/0.7)] dark:border-white/[0.06] dark:bg-white/[0.025] dark:hover:bg-acc/[0.05]"
      >
        {/* Foil shine that sweeps across on hover */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100 dark:via-white/10" />

        <Seal letter={issuerName.charAt(0).toUpperCase()} />
        <div className="relative min-w-0 flex-1">
          <p className="text-[13px] font-semibold leading-snug text-slate-900 dark:text-white">{cert.title}</p>
          <p className="mt-1 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-acc">
            {isPractice ? 'LeetCode & more' : issuerName}
            {cert.issued && <span className="text-slate-500 dark:text-slate-400"> · {cert.issued}</span>}
          </p>
        </div>

        {cert.url ? (
          <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-acc/10 text-acc ring-1 ring-inset ring-acc/25 transition-all duration-300 group-hover:bg-acc group-hover:text-white dark:group-hover:text-ink">
            <FaArrowRight className="-rotate-45 text-[10px] transition-transform duration-300 group-hover:rotate-0" />
          </span>
        ) : (
          <span
            className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] text-slate-400 ring-1 ring-inset ring-slate-200 dark:text-slate-500 dark:ring-white/10"
            title={isPractice ? 'Practice record' : 'Earned'}
          >
            <FaCheck />
          </span>
        )}
      </Tag>
    </motion.li>
  );
}

// GPA as a ring that fills when it scrolls into view.
function GpaRing({ value, scale }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const share = Math.min(1, Number(value) / Number(scale || 10));
  const id = `gpa-${useId().replace(/:/g, '')}`;
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'rgb(var(--acc-2))' }} />
            <stop offset="1" style={{ stopColor: 'rgb(var(--acc-3))' }} />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r={r} fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-white/[0.07]" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - share) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-gradient text-3xl font-semibold tracking-tight">{value}</span>
        <span className="font-mono text-[9px] text-slate-500 dark:text-slate-400">/ {scale} GPA</span>
      </div>
    </div>
  );
}

// The study years ("2020–2024") as a bar that fills when it scrolls into view.
function StudyYears({ years }) {
  const [start, end] = years.split(/[–-]/).map((y) => y.trim());
  return (
    <div className="mt-6">
      <div className="flex justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
        <span>{start}</span>
        <span>{end}</span>
      </div>
      <div className="relative mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.07]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-acc-2 via-acc to-acc-3"
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="absolute -left-0.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-acc-2 bg-white dark:bg-ink-900" />
        <span className="absolute -right-0.5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-acc-3 bg-white dark:bg-ink-900" />
      </div>
    </div>
  );
}

const FIRST_VISIBLE = 8;

function Credentials() {
  const [showAll, setShowAll] = useState(false);
  const school = education[0];
  const [gpa, gpaScale] = (school.score.match(/[\d.]+\/[\d.]+/)?.[0] || '').split('/');
  const certificateCount = certifications.filter((c) => c.kind !== 'practice').length;
  const linked = certifications.filter((c) => c.url).length;
  const shown = showAll ? certifications : certifications.slice(0, FIRST_VISIBLE);

  return (
    <div className="mt-20 grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Education */}
      <Reveal className="lg:col-span-4">
        <SpotlightCard className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-7">
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-acc-2/15 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-8 -right-2 select-none font-serif text-[7.5rem] italic leading-none text-slate-900/[0.04] dark:text-white/[0.045]" aria-hidden="true">
            JMI
          </span>

          {/* Three parts spread evenly down the card: school, study years, GPA and counts. */}
          <div className="relative flex flex-1 flex-col lg:justify-between">
            <div>
              <span className="eyebrow">
                <FaGraduationCap className="text-sm" /> Education
              </span>
              <h4 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-white">{school.institution}</h4>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{school.degree}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{school.location}</p>
            </div>

            <StudyYears years={school.year} />

            <div className="mt-6 flex items-center gap-5 border-t border-slate-200/80 pt-6 dark:border-white/[0.07]">
              <GpaRing value={gpa} scale={gpaScale} />
              <dl className="space-y-3">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Certificates</dt>
                  <dd className="text-gradient text-2xl font-semibold leading-tight">{certificateCount}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Verifiable online</dt>
                  <dd className="text-gradient text-2xl font-semibold leading-tight">{linked}</dd>
                </div>
              </dl>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Certificates */}
      <Reveal className="lg:col-span-8" delay={0.08}>
        <div className="glass relative h-full overflow-hidden rounded-3xl p-6 sm:p-7">
          {/* Gradient hairline across the top edge */}
          <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-acc to-transparent" />
          <Guilloche className="-right-20 -top-20 h-56 w-56 opacity-[0.12]" />

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <span className="eyebrow">
              <FaAward className="text-sm" /> Certifications
            </span>
            <span className="hidden items-center gap-1.5 font-mono text-[10px] text-slate-500 dark:text-slate-400 sm:inline-flex">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-acc/10 text-acc">
                <FaArrowRight className="-rotate-45 text-[7px]" />
              </span>
              opens the credential
            </span>
          </div>

          <ul className="relative mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {shown.map((cert, i) => (
              <CertificateRow key={cert.title} cert={cert} index={i % FIRST_VISIBLE} />
            ))}
          </ul>

          {certifications.length > FIRST_VISIBLE && (
            <div className="relative mt-4 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 transition-colors hover:bg-acc/10 hover:text-acc"
              >
                {showAll ? 'Show fewer' : `Show all ${certifications.length}`}
                <FaChevronDown className={`text-[9px] transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
}

export default Credentials;
