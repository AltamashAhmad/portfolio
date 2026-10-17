import { motion } from 'framer-motion';
import { useState } from 'react';
import { categories, coreSkillNames, skillsData } from '../data/skillsData';

function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAllSkills, setShowAllSkills] = useState(false);

  const filteredSkills =
    activeCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  const displayedSkills =
    activeCategory === 'all' && !showAllSkills
      ? filteredSkills.filter((skill) => coreSkillNames.includes(skill.name))
      : filteredSkills;

  const hiddenCount = Math.max(0, skillsData.length - displayedSkills.length);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#0E1422] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Engineering Capabilities
            </span>
            <h2 className="mt-1 text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white">
              Technical Skills
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Production stack across Frontend Architecture, Enterprise GenAI,
              Backend &amp; Data, and Cloud Delivery.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-[#111827] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayedSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: index * 0.02 }}
              className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-4 flex items-start gap-3.5 shadow-sm hover:border-blue-500/50 transition-colors"
            >
              <div className="text-2xl p-2.5 rounded-lg bg-slate-50 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-slate-800 shrink-0">
                {skill.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-heading font-bold text-slate-900 dark:text-white truncate">
                  {skill.name}
                </h3>
                {skill.context && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {skill.context}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show All / Show Less Button */}
        {activeCategory === 'all' && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setShowAllSkills(!showAllSkills)}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-sm transition-colors"
            >
              <span>
                {showAllSkills
                  ? 'Show Core Skills Only (12)'
                  : `Show All Skills (+${hiddenCount} More)`}
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;