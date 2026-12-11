import { forwardRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { projects, filters } from '../data/projectsData';
import SectionHeading from '../components/SectionHeading';
import SpotlightCard from '../components/fx/SpotlightCard';
import TiltCard from '../components/fx/TiltCard';

const TYPE_LABEL = {
  security: 'Application Security',
  genai: 'Enterprise GenAI',
  fullstack: 'Full Stack',
  backend: 'Backend',
};

const TYPE_STYLE = {
  security: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  genai: 'border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300',
  fullstack: 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300',
  backend: 'border-orange-500/30 bg-orange-500/10 text-orange-700 dark:text-orange-300',
};

// forwardRef lets AnimatePresence measure the card when the filter removes it.
const ProjectCard = forwardRef(function ProjectCard({ project, index }, ref) {
  const flip = index % 2 === 1;
  const number = String(projects.indexOf(project) + 1).padStart(2, '0');

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard as="article" className="glass group overflow-hidden rounded-[28px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Preview */}
          <div
            className={`relative flex items-center overflow-hidden border-slate-200/80 p-5 dark:border-white/[0.06] sm:p-8 lg:col-span-6 ${
              flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'
            } border-b lg:border-b-0`}
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-acc/10 via-acc-2/10 to-acc-3/10 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
            <TiltCard className="relative w-full">
              <div className="overflow-hidden rounded-xl border border-slate-900/10 bg-slate-950 shadow-[0_25px_60px_-20px_rgba(15,23,42,0.6)] dark:border-white/10">
                <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                  <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                  <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 truncate font-mono text-[10px] text-slate-500">
                    {(project.links.github || '').replace('https://github.com/', 'github.com/')}
                  </span>
                </div>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Details */}
          <div className={`relative flex flex-col p-6 sm:p-9 lg:col-span-6 ${flip ? 'lg:order-1' : ''}`}>
            <span className="pointer-events-none absolute right-6 top-4 select-none font-mono text-6xl font-bold text-slate-900/[0.04] dark:text-white/[0.04] sm:text-7xl">
              {number}
            </span>
            <span className={`w-fit rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TYPE_STYLE[project.type]}`}>
              {TYPE_LABEL[project.type]}
            </span>
            <h3 className="mt-4 text-2xl font-semibold leading-tight text-slate-900 dark:text-white sm:text-[1.75rem]">
              {project.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>

            <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="flex gap-3 leading-relaxed">
                  <FaArrowRight className="mt-1.5 shrink-0 text-[10px] text-acc" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-md bg-slate-900/[0.04] px-2 py-1 font-mono text-[11px] text-slate-600 dark:bg-white/[0.05] dark:text-slate-400">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 pt-1">
              {project.links.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-2.5 !text-xs">
                  Live demo <FaExternalLinkAlt className="text-[10px]" />
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-5 !py-2.5 !text-xs">
                  <FaGithub className="text-sm" /> Source code
                </a>
              )}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
});

function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = filter === 'all' ? projects : projects.filter((p) => p.type === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects that"
          accent="prove it"
          after="."
          subtitle="Security, GenAI and full-stack work with direct links to source code and live deployments."
        >
          <div className="mt-8 inline-flex flex-wrap gap-1 rounded-full border border-slate-200 bg-white/60 p-1 backdrop-blur dark:border-white/10 dark:bg-white/[0.03]">
            {filters.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  filter === value ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {filter === value && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-lime-300 to-emerald-400 shadow-[0_6px_20px_-6px_rgba(52,211,153,0.7)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </SectionHeading>

        <motion.div layout className="space-y-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
