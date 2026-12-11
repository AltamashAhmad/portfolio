import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaCode, FaUserSecret, FaShieldAlt, FaCheckDouble } from 'react-icons/fa';
import SectionHeading from './SectionHeading';
import Reveal from './fx/Reveal';
import SpotlightCard from './fx/SpotlightCard';

// The loop used in api-security-lab: build it, attack it, fix it, prove the fix.
// `tone` colours the result in the (always dark) code strip.
const STEPS = [
  {
    title: 'Build',
    icon: FaCode,
    text: 'Start with a working feature: a booking API on plain node:http with JWT logins.',
    code: 'POST /bookings',
    result: '201',
    tone: 'text-slate-400',
  },
  {
    title: 'Attack',
    icon: FaUserSecret,
    text: "Write the exploit first: another user's id, a forged token, 20 requests at once.",
    code: 'bob GET /bookings/1',
    result: '200 ✗',
    tone: 'text-rose-400',
  },
  {
    title: 'Fix',
    icon: FaShieldAlt,
    text: 'Make the smallest change that closes it: an ownership check, HS256-only tokens, a slot claim, a login limit.',
    code: 'findBookingFor(user, id)',
    result: 'patched',
    tone: 'text-amber-400',
  },
  {
    title: 'Prove',
    icon: FaCheckDouble,
    text: 'Re-run the same exploit and the full suite in CI, so the fix stays fixed.',
    code: 'bob GET /bookings/1',
    result: '404 ✓',
    tone: 'text-emerald-400',
  },
];

function Process() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const timer = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2200);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How I work"
          title="Build it, break it,"
          accent="prove it"
          after="."
          subtitle="How I built API Security Lab: each flaw starts as a working exploit and ends as a test that keeps it fixed."
        />

        <div className="relative">
          {/* Flowing track (desktop) */}
          <div className="pointer-events-none absolute inset-x-[12.5%] top-[26px] hidden h-px lg:block">
            <div className="absolute inset-0 bg-slate-200 dark:bg-white/10" />
            <motion.div
              className="absolute inset-y-0 left-0 origin-left bg-gradient-to-r from-acc-2 via-acc to-acc-3"
              animate={{ width: `${(active / (STEPS.length - 1)) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="absolute inset-0 overflow-hidden">
              <div className="h-[3px] w-[12%] -translate-y-px animate-beam rounded-full bg-gradient-to-r from-transparent via-acc to-transparent blur-[1px]" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === active;
              const passed = i <= active;
              return (
                <Reveal key={step.title} delay={i * 0.08} className="relative flex flex-col">
                  {/* Node on the track */}
                  <div className="relative z-10 mb-5 hidden justify-center lg:flex">
                    <motion.span
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      className={`flex h-[54px] w-[54px] items-center justify-center rounded-2xl border transition-colors duration-500 ${
                        passed
                          ? 'border-acc/50 bg-white text-acc shadow-[0_0_30px_-6px_rgb(var(--acc)/0.7)] dark:bg-ink-800'
                          : 'border-slate-200 bg-white text-slate-400 dark:border-white/10 dark:bg-ink-800'
                      }`}
                    >
                      <Icon className="text-lg" />
                    </motion.span>
                  </div>

                  <SpotlightCard
                    className={`glass flex-1 rounded-3xl p-6 transition-all duration-500 ${
                      isActive ? 'border-acc/40 shadow-[0_20px_60px_-25px_rgb(var(--acc)/0.6)] dark:border-acc/30' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-acc/10 text-acc lg:hidden">
                        <Icon />
                      </span>
                      <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-slate-900 dark:text-white lg:mt-0">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
                    <div className="mt-5 flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-950 px-3 py-2.5 font-mono text-[11px] dark:border-white/[0.06]">
                      <span className="truncate text-slate-300">
                        <span className="text-teal-300">$</span> {step.code}
                      </span>
                      <span className={`shrink-0 font-semibold ${step.tone}`}>
                        {step.result}
                      </span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Process;
