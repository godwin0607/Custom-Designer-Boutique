import { motion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import { PROCESS_STEPS } from '../config/boutiqueConfig';
import { usePrefersReducedMotion } from '../utils/feedback';

export function ProcessTimelineSection() {
  const reducedMotion = usePrefersReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section id="process" data-section-theme="dark" className="relative bg-[var(--teal-deep)] py-16 text-[#F6EFE3] sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#C9A24D]">
            From First Sketch to Final Drape
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#F6EFE3] text-balance">
            How Custom <em className="italic text-[#DFC075]">Ordering</em> Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#E7DEC9]/80">
            Whether you visit our studio or connect over a guided video fitting from abroad, every
            piece follows five calm, transparent milestones.
          </p>
        </motion.div>

        {/* Animated Vertical Gold Thread Timeline */}
        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-0">
          {/* Base Dotted Thread Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3.5 top-4 w-[1.5px] border-l border-dashed border-[#C9A24D]/30 sm:left-1/2 sm:-translate-x-1/2"
          />

          {/* Drawing Gold Thread Progress Line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reducedMotion ? 1 : smoothProgress }}
            className="absolute bottom-4 left-3.5 top-4 w-[2px] origin-top bg-gradient-to-b from-[#DFC075] via-[#C9A24D] to-[#DFC075] sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-12">
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex flex-col sm:flex-row sm:items-center ${
                    isEven ? 'sm:justify-start' : 'sm:justify-end'
                  }`}
                >
                  {/* Gold Needle Eye Node */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-8 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#C9A24D] bg-[#07252B] text-[11px] font-semibold text-[#DFC075] tabular-nums sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2"
                  >
                    {step.number}
                  </div>

                  {/* Step Content Card */}
                  <div
                    className={`w-full rounded-sm border border-[#C9A24D]/25 bg-[#0B3A42]/45 p-5 sm:w-[calc(50%-2.25rem)] sm:p-6 ${
                      isEven ? 'sm:text-right' : 'sm:text-left'
                    }`}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C9A24D]">
                      {step.duration}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-medium text-[#F6EFE3]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E7DEC9]/85">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
