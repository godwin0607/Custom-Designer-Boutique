import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BOUTIQUE_CONFIG } from '../config/boutiqueConfig';
import { usePrefersReducedMotion } from '../utils/feedback';

/**
 * Gold needle-and-thread preloader that draws the lotus monogram
 * and fades out cleanly within ~1.6s (skipped instantly for reduced motion).
 */
export function Preloader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = reducedMotion ? 250 : 1550;
    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading boutique showcase"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07252B] px-6 text-center"
        >
          <div className="relative flex flex-col items-center">
            <svg
              width="86"
              height="86"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Animated lotus thread draw */}
              <motion.path
                d="M40 16C34 26 34 38 40 48C46 38 46 26 40 16Z"
                stroke="#C9A24D"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M40 48C28 43 21 35 21 25C30 27 36 35 40 48Z"
                stroke="#C9A24D"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M40 48C52 43 59 35 59 25C50 27 44 35 40 48Z"
                stroke="#C9A24D"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Gold needle & trailing thread */}
              <motion.path
                d="M18 60C28 65 50 64 60 55"
                stroke="#DFC075"
                strokeWidth="1.3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.path
                d="M22 61L58 21"
                stroke="#F6EFE3"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.35 }}
              />
            </svg>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-4 font-display text-2xl tracking-[0.12em] text-[#F6EFE3]"
            >
              {BOUTIQUE_CONFIG.brandName}
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mt-1 font-display text-sm italic text-[#C9A24D]"
            >
              {BOUTIQUE_CONFIG.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
