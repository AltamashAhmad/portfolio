import { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaCheckCircle, FaChevronDown, FaExternalLinkAlt, FaGraduationCap } from 'react-icons/fa';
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
    <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0 transition-transform duration-700 ease-out group-hover:rotate-[24deg]" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'rgb(var(--acc-2))' }} />
          <stop offset="0.5" style={{ stopColor: 'rgb(var(--acc))' }} />
          <stop offset="1" style={{ stopColor: 'rgb(var(--acc-3))' }} />
        </linearGradient>
      </defs>
      <polygon points={points} fill={`url(#${id})`} />
      <circle cx="32" cy="32" r="21" className="fill-white dark:fill-ink-900" />
      <circle cx="32" cy="32" r="18" fill="none" stroke={`url(#${id})`} strokeWidth="1" strokeDasharray="2 2.4" />
      <text
        x="32"
        y="37.5"
        textAnchor="middle"
        className="fill-slate-900 font-mono text-[15px] font-bold dark:fill-white"
      >
        {letter}
      </text>
    </svg>
  );
}

// Faint concentric lines in the corner, like the guilloche pattern on certificates.
function Guilloche() {
  return (
    <svg viewBox="0 0 200 200" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 text-acc opacity-[0.14] transition-opacity duration-500 group-hover:opacity-30" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx="100" cy="100" r={20 + i * 9} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray={i % 2 ? '1 4' : 'none'} />
      ))}
    </svg>
  );
}

function CertificateCard({ cert, index }) {
  const issuerName = cert.issuer.split('·')[0].trim();
  const isPractice = cert.kind === 'practice';
  const Tag = cert.url ? 'a' : 'div';
  const linkProps = cert.url ? { href: cert.url, target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <Reveal delay={0.06 * index} className="h-full">
      <Tag
        {...linkProps}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-50/60 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-acc/40 hover:shadow-[0_20px_50px_-24px_rgb(var(--acc)/0.55)] dark:border-white/[0.07] dark:from-white/[0.05] dark:to-white/[0.01]"
      >
        <Guilloche />
        {/* Foil shine that sweeps across on hover */}
        <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 dark:via-white/10" />

        <div className="relative flex items-start gap-4">
          <Seal letter={issuerName.charAt(0).toUpperCase()} />
          <div className="min-w-0 pt-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acc">
              {issuerName}
              {cert.issued && <span className="text-slate-400"> · {cert.issued}</span>}
            </p>
            <h4 className="mt-1.5 text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{cert.title}</h4>
          </div>
        </div>

        <p className="relative mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{cert.focus}</p>

        <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-dashed border-slate-200 pt-3 dark:border-white/10">
          <span className="truncate font-mono text-[10px] text-slate-400">
            {cert.credentialId ? `ID ${cert.credentialId}` : isPractice ? 'Practice record' : 'Certificate'}
          </span>
          {cert.url ? (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-acc/10 px-2.5 py-1 text-[11px] font-semibold text-acc transition-colors group-hover:bg-acc group-hover:text-white dark:group-hover:text-slate-950">
              Show credential <FaExternalLinkAlt className="text-[8px]" />
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] text-slate-400">
              <FaCheckCircle className="text-[10px] text-acc" /> {isPractice ? 'Ongoing' : 'Earned'}
            </span>
          )}
        </div>
      </Tag>
    </Reveal>
  );
}

// GPA as a ring that fills when it scrolls into view.
function GpaRing({ value, scale }) {
  const r = 52;
  const circumference = 2 * Math.PI * r;
  const share = Math.min(1, Number(value) / Number(scale || 10));
  const id = `gpa-${useId().replace(/:/g, '')}`;
  return (
    <div className="relative h-36 w-36">
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'rgb(var(--acc-2))' }} />
            <stop offset="1" style={{ stopColor: 'rgb(var(--acc-3))' }} />
          </linearGradient>
        </defs>
        <circle cx="64" cy="64" r={r} fill="none" strokeWidth="9" className="stroke-slate-200 dark:stroke-white/[0.07]" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - share) }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-gradient text-4xl font-semibold tracking-tight">{value}</span>
        <span className="font-mono text-[10px] text-slate-500">/ {scale} GPA</span>
      </div>
    </div>
  );
}

const FIRST_VISIBLE = 6;

function Credentials() {
  const [showAll, setShowAll] = useState(false);
  const school = education[0];
  const [gpa, gpaScale] = (school.score.match(/[\d.]+\/[\d.]+/)?.[0] || '').split('/');
  const certificateCount = certifications.filter((c) => c.kind !== 'practice').length;
  const linked = certifications.filter((c) => c.url).length;

  return (
    <div className="mt-24">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="eyebrow">
            <FaAward className="text-sm" /> Education &amp; certifications
          </span>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Learning that <span className="text-gradient font-serif font-normal italic">shows its work</span>.
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="chip inline-flex items-center gap-1.5">
            <FaAward className="text-acc" /> {certificateCount} certificates
          </span>
          {linked > 0 && (
            <span className="chip inline-flex items-center gap-1.5">
              <FaCheckCircle className="text-acc" /> {linked} verifiable online
            </span>
          )}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <SpotlightCard className="glass relative overflow-hidden rounded-3xl p-7 sm:p-8">
          <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-acc-2/15 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-10 right-56 select-none font-serif text-[9rem] italic leading-none text-slate-900/[0.04] dark:text-white/[0.04]" aria-hidden="true">
            JMI
          </span>
          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-acc/10 text-2xl text-acc ring-1 ring-inset ring-acc/25">
                <FaGraduationCap />
              </span>
              <div>
                <span className="eyebrow">Education</span>
                <h4 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-white">{school.institution}</h4>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{school.degree}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {school.location} · {school.year}
                </p>
              </div>
            </div>
            <div className="self-center sm:self-auto">
              <GpaRing value={gpa} scale={gpaScale} />
            </div>
          </div>
        </SpotlightCard>
      </Reveal>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(showAll ? certifications : certifications.slice(0, FIRST_VISIBLE)).map((cert, i) => (
          <CertificateCard key={cert.title} cert={cert} index={i % FIRST_VISIBLE} />
        ))}
      </div>

      {certifications.length > FIRST_VISIBLE && (
        <div className="mt-6 flex justify-center">
          <button type="button" onClick={() => setShowAll((v) => !v)} className="btn-ghost !px-5 !py-2.5 !text-xs" aria-expanded={showAll}>
            {showAll ? 'Show fewer' : `Show all ${certifications.length}`}
            <FaChevronDown className={`text-[10px] transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Credentials;
