import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Fades, lifts and un-blurs its children the first time they scroll into view.
function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Component = motion[as] ?? motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Component>
  );
}

export default Reveal;
