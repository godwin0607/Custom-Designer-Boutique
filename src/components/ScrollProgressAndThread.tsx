import { motion, useScroll, useSpring } from 'motion/react';
import { usePrefersReducedMotion } from '../utils/feedback';

/**
 * Top gold progress bar + vertical needle-and-thread guide line
 * that stitches gently along the viewport margin as the user scrolls.
 */
export function ScrollProgressAndThread() {
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Top 2.5px gold scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
        className="fixed left-0 right-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-[#9E7B30] via-[#DFC075] to-[#C9A24D]"
      />

      {/* Continuous gold thread along left desktop margin */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-20 left-4 top-28 z-20 hidden w-4 xl:block"
      >
        <svg className="h-full w-full" viewBox="0 0 16 400" preserveAspectRatio="none" fill="none">
          <path
            d="M8 0 C12 60, 4 120, 8 180 C12 240, 4 310, 8 400"
            stroke="#C9A24D"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <motion.path
            d="M8 0 C12 60, 4 120, 8 180 C12 240, 4 310, 8 400"
            stroke="#C9A24D"
            strokeOpacity="0.65"
            strokeWidth="1.2"
            style={{ pathLength: scrollYProgress }}
          />
        </svg>
      </div>
    </>
  );
}
