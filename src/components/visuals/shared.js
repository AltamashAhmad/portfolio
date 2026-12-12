import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

// Colours for the project mockups. They are always dark, like real app screenshots.
export const C = {
  bg: '#070A0F',
  panel: '#0D121A',
  panel2: '#121925',
  border: '#1E2733',
  grid: '#111821',
  text: '#E6EDF3',
  muted: '#6B7686',
  dim: '#334155',
  green: '#34D399',
  lime: '#BEF264',
  teal: '#2DD4BF',
  red: '#FB7185',
  amber: '#FBBF24',
  fuchsia: '#E879F9',
  sky: '#7DD3FC',
};

export const SANS = 'Geist, system-ui, sans-serif';
export const MONO = '"JetBrains Mono", ui-monospace, monospace';

/**
 * Steps through 0..count-1 every `ms` milliseconds, but only while the mockup is
 * on screen and the visitor has not asked for reduced motion.
 */
export function useStepper(count, ms) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduced) return undefined;
    const timer = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => clearInterval(timer);
  }, [inView, reduced, count, ms]);

  return { ref, step, running: inView && !reduced, reduced };
}
