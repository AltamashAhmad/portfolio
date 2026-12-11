import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FaGraduationCap, FaExternalLinkAlt, FaAward, FaCheck } from 'react-icons/fa';
import { education, experience, certifications } from '../data/aboutData';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/fx/SpotlightCard';
import Reveal from '../components/fx/Reveal';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatDate = (date) => (date ? `${MONTHS[date.getMonth()]} ${date.getFullYear()}` : 'Present');

const calculateDuration = (startDate, endDate) => {
  const end = endDate || new Date();
  const total = Math.max(1, (end.getFullYear() - startDate.getFullYear()) * 12 + (end.getMonth() - startDate.getMonth()) + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const y = years > 0 ? `${years} yr${years > 1 ? 's' : ''}` : '';
  const m = months > 0 ? `${months} mo${months > 1 ? 's' : ''}` : '';
  return [y, m].filter(Boolean).join(' ');
};

function About() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const school = education[0];
  const [gpa, gpaScale] = (school.score.match(/[\d.]+\/[\d.]+/)?.[0] || '').split('/');

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've"
          accent="shipped"
          after="."
          subtitle="3+ years shipping production storefronts, multi-domain ERP systems, and enterprise GenAI assistants across UAE and European teams."
        />

        {/* Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12">
          <div className="absolute bottom-2 left-[7px] top-2 w-px bg-slate-200 dark:bg-white/[0.08] sm:left-[11px]" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 sm:left-[11px]"
          />

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <Reveal key={exp.id} delay={idx * 0.05} className="relative">
                <span className="absolute -left-8 top-8 flex h-4 w-4 items-center justify-center sm:-left-12 sm:h-6 sm:w-6">
                  <span className="absolute h-full w-full rounded-full bg-blue-500/20 dark:bg-blue-500/25" />
                  <span className="h-2 w-2 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 shadow-[0_0_14px_rgba(99,102,241,0.9)] sm:h-2.5 sm:w-2.5" />
                </span>

                <SpotlightCard as="article" className="glass rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{exp.company}</h3>
                        {exp.liveUrl && (
                          <a
                            href={exp.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 transition-colors hover:bg-blue-500/20 dark:text-blue-300"
                          >
                            Live site <FaExternalLinkAlt className="text-[8px]" />
                          </a>
                        )}
                      </div>
                      <p className="mt-1 text-base font-medium text-gradient">{exp.role}</p>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{exp.workMode}</p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <span className="inline-block rounded-full border border-slate-200 bg-white/70 px-3 py-1 font-mono text-xs font-medium text-slate-700 tabular-nums dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                        {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
                      </span>
                      <span className="mt-1.5 block font-mono text-[11px] text-slate-500">
                        {calculateDuration(exp.startDate, exp.endDate)}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-[15px] text-slate-700 dark:text-slate-300">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                          <FaCheck className="text-[8px]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies && (
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.06]">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Education + certifications bento */}
        <div className="mt-20 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SpotlightCard className="glass relative h-full overflow-hidden rounded-3xl p-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />
              <span className="eyebrow">
                <FaGraduationCap className="text-sm" /> Education
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-900 dark:text-white">{school.institution}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{school.degree}</p>
              <p className="mt-1 text-sm text-slate-500">
                {school.location} · {school.year}
              </p>

              <div className="mt-8 flex items-end gap-3">
                <span className="text-gradient text-6xl font-semibold tracking-tight">{gpa}</span>
                <span className="mb-2 font-mono text-xs text-slate-500">/ {gpaScale} GPA</span>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-200/80 pt-5 dark:border-white/[0.06]">
                {school.highlights.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="glass h-full rounded-3xl p-7">
              <span className="eyebrow">
                <FaAward className="text-sm" /> Certifications &amp; rigor
              </span>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <SpotlightCard
                    key={cert.title}
                    className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition-transform duration-300 hover:-translate-y-0.5 dark:border-white/[0.06] dark:bg-white/[0.02]"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400">{cert.issuer}</p>
                    <h4 className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">{cert.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{cert.focus}</p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
