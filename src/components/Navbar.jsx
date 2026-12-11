import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaDownload, FaSearch } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const NAVIGATION_ITEMS = [
  { name: 'Overview', href: '#home' },
  { name: 'Experience', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

const openPalette = () => window.dispatchEvent(new Event('open-command-palette'));

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (sectionId) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const position = window.scrollY + 160;
      for (const item of [...NAVIGATION_ITEMS].reverse()) {
        const element = document.getElementById(item.href.substring(1));
        if (element && element.offsetTop <= position) {
          setActiveSection(item.href.substring(1));
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border px-2.5 pl-3 transition-all duration-500 ${
          scrolled
            ? 'border-slate-200/80 bg-white/80 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)] backdrop-blur-xl dark:border-white/10 dark:bg-ink-800/70 dark:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)]'
            : 'border-transparent bg-transparent'
        }`}
      >
        <button onClick={() => scrollToSection('#home')} className="group flex shrink-0 items-center gap-2.5 rounded-full text-left">
          {/* Photo with a green gradient ring; the ring brightens on hover. */}
          <span className="relative h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-lime-300 via-emerald-400 to-teal-400 p-[2px] shadow-[0_0_24px_-4px_rgba(52,211,153,0.7)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_-2px_rgba(52,211,153,0.9)]">
            <img src="/avatar.jpg" alt="" width="32" height="32" className="h-full w-full rounded-full object-cover ring-2 ring-white dark:ring-ink" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-ink" aria-hidden="true" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-semibold text-slate-900 dark:text-white">Altamash Ahmad</span>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">Full-Stack · API Security</span>
          </span>
        </button>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Sections">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-slate-900/[0.06] ring-1 ring-slate-900/10 dark:bg-white/[0.08] dark:ring-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            onClick={openPalette}
            aria-label="Open command menu"
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:text-white lg:inline-flex"
          >
            <FaSearch className="text-[10px]" />
            <kbd className="font-mono text-[10px]">⌘K</kbd>
          </button>
          <ThemeToggle />
          <a
            href="/Altamash_Ahmad_Resume_2026.pdf"
            download="Altamash_Ahmad_Resume_2026.pdf"
            className="hidden items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-[1.03] dark:bg-white dark:text-slate-900 sm:inline-flex"
          >
            <FaDownload className="text-[10px]" />
            <span>Download CV</span>
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            className="rounded-full p-2.5 text-slate-600 hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10 md:hidden"
          >
            <svg className="h-5 w-5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-6xl space-y-1 rounded-3xl p-3 shadow-2xl dark:bg-ink-800/90 md:hidden"
          >
            {NAVIGATION_ITEMS.map((item, i) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={() => scrollToSection(item.href)}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium ${
                    isActive ? 'bg-slate-900/5 text-slate-900 dark:bg-white/10 dark:text-white' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.name}
                  <span className="font-mono text-[10px] text-slate-400">0{i + 1}</span>
                </motion.button>
              );
            })}
            <a
              href="/Altamash_Ahmad_Resume_2026.pdf"
              download="Altamash_Ahmad_Resume_2026.pdf"
              className="btn-primary mt-2 w-full justify-center"
            >
              <FaDownload className="text-[11px]" />
              <span>Download CV (PDF)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
