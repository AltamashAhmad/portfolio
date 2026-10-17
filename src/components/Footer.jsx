import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { profileSummary } from '../data/aboutData';

function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-[#090D16] border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="text-sm font-heading font-bold text-slate-900 dark:text-white">
            {profileSummary.name} —{' '}
            <span className="font-normal text-slate-600 dark:text-slate-400">
              {profileSummary.title}
            </span>
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {profileSummary.location} · {profileSummary.relocation} · ©{' '}
            {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center space-x-5">
          <a
            href={profileSummary.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <FaGithub className="h-5 w-5" />
          </a>
          <a
            href={profileSummary.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <FaLinkedin className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${profileSummary.email}`}
            aria-label="Email"
            className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <FaEnvelope className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;