import { motion } from 'framer-motion';
import {
  FaGraduationCap,
  FaExternalLinkAlt,
  FaAward,
} from 'react-icons/fa';
import { education, experience, certifications } from '../data/aboutData';

function About() {
  const calculateDuration = (startDate, endDate) => {
    const end = endDate || new Date();
    const monthsDiff = Math.max(
      1,
      (end.getFullYear() - startDate.getFullYear()) * 12 +
        (end.getMonth() - startDate.getMonth()) +
        1
    );

    const years = Math.floor(monthsDiff / 12);
    const months = monthsDiff % 12;

    if (years > 0 && months > 0) {
      return `${years} yr${years > 1 ? 's' : ''} ${months} mo${months > 1 ? 's' : ''}`;
    }
    if (years > 0) {
      return `${years} yr${years > 1 ? 's' : ''}`;
    }
    return `${months} mo${months > 1 ? 's' : ''}`;
  };

  const formatDate = (date) => {
    if (!date) return 'Present';
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-slate-50 dark:bg-[#0E1422] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Professional Track Record
          </span>
          <h2 className="mt-1 text-3xl sm:text-4xl font-heading font-bold text-slate-900 dark:text-white">
            Work Experience &amp; Education
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            3+ years shipping production storefronts, multi-domain ERP systems,
            and enterprise GenAI assistants across UAE and European teams.
          </p>
        </div>

        {/* Work Experience Timeline */}
        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="text-slate-400">·</span>
                    <span className="text-base sm:text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {exp.company}
                    </span>
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60 hover:underline"
                      >
                        <span>Live Production Site</span>
                        <FaExternalLinkAlt className="text-[9px]" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {exp.workMode}
                  </p>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="inline-block font-mono text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                    {formatDate(exp.startDate)} – {formatDate(exp.endDate)}
                  </span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {calculateDuration(exp.startDate, exp.endDate)}
                  </span>
                </div>
              </div>

              {/* Impact Bullet Points */}
              <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 leading-relaxed">
                    <span className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">
                      •
                    </span>
                    <span className="flex-1">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies Used */}
              {exp.technologies && (
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>

        {/* Education & Certifications Row */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Education Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 flex flex-col justify-between shadow-sm">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
                <FaGraduationCap className="text-sm" />
                <span>Education</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
                {education[0].institution}
              </h3>
              <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300 mt-1">
                {education[0].degree}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{education[0].location}</span>
                <span>·</span>
                <span>{education[0].year}</span>
                <span>·</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {education[0].score}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                Coursework &amp; Achievements
              </p>
              <div className="flex flex-wrap gap-1.5">
                {education[0].highlights.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-3">
              <FaAward className="text-sm" />
              <span>Certifications &amp; Algorithmic Rigor</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200/70 dark:border-slate-800"
                >
                  <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {cert.issuer}
                  </p>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;