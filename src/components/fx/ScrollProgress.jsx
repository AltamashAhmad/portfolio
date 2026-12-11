import { motion, useScroll, useSpring } from 'framer-motion';

// Thin gradient bar at the top of the window showing how far down the page you are.
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, mass: 0.3 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400"
    />
  );
}

export default ScrollProgress;
