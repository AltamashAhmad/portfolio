import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Cycles through `words` with a short fade, blur and lift. Nothing is clipped, so even a
// slow or dropped frame shows a faded word, never one cut in half. popLayout cross-fades
// the old and new word, so there is never a blank moment between them.
function RotatingWords({ words, interval = 2600, className = '' }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="relative inline-flex align-baseline">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: 6, opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -6, opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={className}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default RotatingWords;
