import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { categories, coreSkillNames, skillsData } from '../data/skillsData';
import SectionHeading from './SectionHeading';
import SpotlightCard from './fx/SpotlightCard';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAllSkills, setShowAllSkills] = useState(false);

  const filteredSkills = activeCategory === 'all' ? skillsData : skillsData.filter((s) => s.category === activeCategory);
  const displayedSkills =
    activeCategory === 'all' && !showAllSkills ? filteredSkills.filter((s) => coreSkillNames.includes(s.name)) : filteredSkills;
  const hiddenCount = Math.max(0, skillsData.length - displayedSkills.length);
  const active = categories.find((c) => c.id === activeCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills &"
          accent="stack"
          after="."
          subtitle="Production stack across frontend, enterprise GenAI, backend and data, application security, and cloud delivery."
        />

        <div className="mb-6 flex flex-wrap gap-1 rounded-3xl border border-slate-200 bg-white/60 p-1 backdrop-blur dark:border-white/10 dark:bg-white/[0.03] sm:w-fit sm:rounded-full">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                activeCategory === category.id ? 'text-slate-950' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {activeCategory === category.id && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-lime-300 to-emerald-400 shadow-[0_6px_20px_-6px_rgba(52,211,153,0.7)]"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{category.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={activeCategory}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mb-8 max-w-3xl font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400"
          >
            {'// '}
            {active?.description}
          </motion.p>
        </AnimatePresence>

        <motion.div layout className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {displayedSkills.map((skill, index) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.94, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.025, 0.3), ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="glass group flex h-full items-start gap-3.5 rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg] dark:border-white/10 dark:bg-white/[0.05]">
                    {skill.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">{skill.name}</h3>
                    {skill.context && (
                      <p className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">{skill.context}</p>
                    )}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {activeCategory === 'all' && (
          <div className="mt-10 flex justify-center">
            <button onClick={() => setShowAllSkills(!showAllSkills)} className="btn-ghost">
              {showAllSkills ? `Show core skills only (${coreSkillNames.length})` : `Show all skills (+${hiddenCount} more)`}
              <FaChevronDown className={`text-[10px] transition-transform ${showAllSkills ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;
