import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';
import { profileSummary } from '../data/aboutData';

const LINKS = [
  { name: 'Overview', href: '#home' },
  { name: 'Experience', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { label: 'GitHub', href: profileSummary.github, icon: FaGithub },
  { label: 'LinkedIn', href: profileSummary.linkedin, icon: FaLinkedin },
  { label: 'Email', href: `mailto:${profileSummary.email}`, icon: FaEnvelope },
];

function Footer() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <footer className="relative z-10 overflow-hidden border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">Have a role in mind?</p>
            <a
              href={`mailto:${profileSummary.email}`}
              className="mt-3 block break-all text-2xl font-semibold text-slate-900 transition-colors hover:text-blue-600 dark:text-white dark:hover:text-blue-300 sm:text-3xl"
            >
              {profileSummary.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {LINKS.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-sm text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-6 border-t border-slate-200/80 py-6 dark:border-white/[0.06] sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {profileSummary.name} · {profileSummary.location} · Built with React, Three.js &amp; Framer
            Motion
          </p>
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-white/10 dark:text-slate-400 dark:hover:text-white"
              >
                <Icon className="text-sm" />
              </a>
            ))}
            <button
              onClick={() => scrollTo('#home')}
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition-transform hover:-translate-y-0.5 dark:bg-white dark:text-slate-900"
            >
              <FaArrowUp className="text-xs" />
            </button>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="-mb-[0.22em] text-center text-[19vw] font-semibold leading-none tracking-[-0.06em] text-transparent [background-clip:text] [-webkit-background-clip:text] bg-gradient-to-b from-slate-900/[0.09] to-transparent dark:from-white/[0.09]">
          ALTAMASH
        </p>
      </div>
    </footer>
  );
}

export default Footer;
