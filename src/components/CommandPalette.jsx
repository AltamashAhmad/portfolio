import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaSearch,
  FaHome,
  FaBriefcase,
  FaCode,
  FaLayerGroup,
  FaEnvelope,
  FaDownload,
  FaGithub,
  FaLinkedin,
  FaShieldAlt,
  FaCopy,
  FaAdjust,
  FaArrowRight,
} from 'react-icons/fa';
import { useTheme } from '../contexts/theme';
import { profileSummary } from '../data/aboutData';

const OPEN_EVENT = 'open-command-palette';

const scrollToId = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer');

/**
 * ⌘K / Ctrl+K quick menu: jump to a section, open a link, copy the email or switch theme.
 * Other components open it with window.dispatchEvent(new Event('open-command-palette')).
 */
function CommandPalette() {
  const { toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef(null);

  const commands = useMemo(
    () => [
      { group: 'Navigate', label: 'Overview', icon: FaHome, run: () => scrollToId('#home') },
      { group: 'Navigate', label: 'Experience', icon: FaBriefcase, run: () => scrollToId('#about') },
      { group: 'Navigate', label: 'How I work', icon: FaShieldAlt, run: () => scrollToId('#process') },
      { group: 'Navigate', label: 'Projects', icon: FaCode, run: () => scrollToId('#projects') },
      { group: 'Navigate', label: 'Skills', icon: FaLayerGroup, run: () => scrollToId('#skills') },
      { group: 'Navigate', label: 'Contact', icon: FaEnvelope, run: () => scrollToId('#contact') },
      {
        group: 'Links',
        label: 'API Security Lab on GitHub',
        icon: FaShieldAlt,
        run: () => openUrl('https://github.com/AltamashAhmad/api-security-lab'),
      },
      { group: 'Links', label: 'GitHub profile', icon: FaGithub, run: () => openUrl(profileSummary.github) },
      { group: 'Links', label: 'LinkedIn profile', icon: FaLinkedin, run: () => openUrl(profileSummary.linkedin) },
      {
        group: 'Actions',
        label: 'Download CV (PDF)',
        icon: FaDownload,
        run: () => {
          const link = document.createElement('a');
          link.href = '/Altamash_Ahmad_Resume_2026.pdf';
          link.download = 'Altamash_Ahmad_Resume_2026.pdf';
          link.click();
        },
      },
      {
        group: 'Actions',
        label: 'Copy email address',
        icon: FaCopy,
        run: () => {
          navigator.clipboard?.writeText(profileSummary.email);
          setToast('Email copied');
        },
      },
      { group: 'Actions', label: 'Switch light / dark theme', icon: FaAdjust, run: toggleTheme },
    ],
    [toggleTheme]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 1800);
    return () => clearTimeout(timer);
  }, [toast]);

  const runCommand = (command) => {
    setOpen(false);
    setTimeout(command.run, 80);
  };

  const onInputKey = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (i + 1) % Math.max(results.length, 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (event.key === 'Enter' && results[active]) {
      runCommand(results[active]);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  let lastGroup = '';

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-900/40 px-4 pt-[14vh] backdrop-blur-sm dark:bg-black/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseDown={(event) => event.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-ink-800/95"
            >
              <div className="flex items-center gap-3 border-b border-slate-200 px-4 dark:border-white/10">
                <FaSearch className="text-sm text-slate-400" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onInputKey}
                  placeholder="Jump to a section, open a link…"
                  aria-label="Search commands"
                  className="h-14 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 dark:text-white"
                />
                <kbd className="rounded-md border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:text-slate-400 dark:border-white/10">
                  ESC
                </kbd>
              </div>

              <ul className="max-h-[50vh] overflow-y-auto p-2">
                {results.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">Nothing matches “{query}”.</li>
                )}
                {results.map((command, i) => {
                  const showGroup = command.group !== lastGroup;
                  lastGroup = command.group;
                  const Icon = command.icon;
                  return (
                    <li key={command.label}>
                      {showGroup && (
                        <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                          {command.group}
                        </p>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActive(i)}
                        onClick={() => runCommand(command)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          i === active
                            ? 'bg-acc/15 text-slate-900 ring-1 ring-inset ring-acc/30 dark:text-white'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                        }`}
                      >
                        <Icon className={`text-sm ${i === active ? 'text-acc' : 'text-slate-400'}`} />
                        <span className="flex-1">{command.label}</span>
                        {i === active && <FaArrowRight className="text-[11px]" />}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-slate-200 px-4 py-2.5 font-mono text-[10px] text-slate-400 dark:border-white/10">
                <span>↑↓ to move · ↵ to open</span>
                <span>⌘K to toggle</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-xl dark:bg-white dark:text-slate-900"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default CommandPalette;
