import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

// Counts up to `to` the first time the number scrolls into view.
function CountUp({ to, suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const from = useRef(0);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to);
      return undefined;
    }
    const controls = animate(from.current, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    from.current = to;
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export default CountUp;
