import {motion, useReducedMotion, useScroll, useSpring} from 'motion/react';

export default function ScrollProgress() {
  const {scrollYProgress} = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[2px] bg-transparent pointer-events-none"
    >
      <motion.div
        style={{scaleX, transformOrigin: '0% 50%'}}
        className="h-full w-full bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#E9D5FF] shadow-[0_0_12px_rgba(168,85,247,0.75)]"
      />
    </div>
  );
}
