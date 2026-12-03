import { AnimatePresence, motion } from 'motion/react';
import { Award, ChevronLeft, ChevronRight, Clock, Heart, Scissors, Star } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { BOUTIQUE_CONFIG, TESTIMONIALS } from '../config/boutiqueConfig';
import { setGlobalDragging, triggerHaptic, usePrefersReducedMotion } from '../utils/feedback';
import { SectionDivider } from './SectionTransitions';

function AnimatedCounter({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(reducedMotion ? target : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const start = performance.now();
          const duration = 1200;

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setValue(Math.round(target * eased));
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, reducedMotion]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold text-[#DFC075] tabular-nums sm:text-5xl">
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const TRUST_PILLARS = [
  {
    icon: Award,
    target: BOUTIQUE_CONFIG.stats.yearsExperience,
    suffix: '+',
    label: 'Years of Atelier Craft',
    detail: 'Seasoned master cutters and hereditary aari karigars under one roof.',
  },
  {
    icon: Heart,
    target: BOUTIQUE_CONFIG.stats.happyBrides,
    suffix: '+',
    label: 'Happy Brides & Families',
    detail: 'Across Chennai, Bengaluru, Singapore, London, and the US.',
  },
  {
    icon: Scissors,
    target: BOUTIQUE_CONFIG.stats.customDesigns,
    suffix: '+',
    label: 'Custom Pieces Stitched',
    detail: 'Every single pattern drafted fresh—zero ready-made stock.',
  },
  {
    icon: Clock,
    target: BOUTIQUE_CONFIG.stats.onTimeDelivery,
    suffix: '%',
    label: 'On-Time Trial Delivery',
    detail: 'Structured fitting milestones so wedding weeks stay calm.',
  },
];

export function WhyChooseAndTestimonials() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const cardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    isDown: false,
    dragging: false,
    startX: 0,
    dx: 0,
    pointerId: -1,
  });

  const current = TESTIMONIALS[activeIndex];

  useEffect(() => {
    return () => setGlobalDragging(false);
  }, []);

  const stepCarousel = (dir: number) => {
    triggerHaptic(8);
    setActiveIndex((prev) => (prev + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    dragRef.current = {
      isDown: true,
      dragging: false,
      startX: e.clientX,
      dx: 0,
      pointerId: e.pointerId,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = cardRef.current;
    if (!state.isDown || !el) return;

    const dx = e.clientX - state.startX;
    state.dx = dx;

    if (!state.dragging && Math.abs(dx) > 5) {
      state.dragging = true;
      setIsDragging(true);
      setGlobalDragging(true);
      try {
        el.setPointerCapture(state.pointerId);
      } catch {
        // Ignore
      }
    }

    if (state.dragging) {
      setDragOffsetX(Math.max(-56, Math.min(56, dx * 0.35)));
    }
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = cardRef.current;
    if (!state.isDown && !state.dragging) return;

    if (e && el && el.hasPointerCapture?.(e.pointerId)) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (state.dragging && Math.abs(state.dx) > 45) {
      stepCarousel(state.dx < 0 ? 1 : -1);
    }

    state.isDown = false;
    state.dragging = false;
    state.dx = 0;
    setIsDragging(false);
    setDragOffsetX(0);
    setGlobalDragging(false);
  };

  return (
    <>
      {/* 11. Why Choose Us (Deep Peacock Teal) */}
      <section id="about" data-section-theme="dark" className="relative bg-[var(--teal-deep)] py-16 text-[#F6EFE3] sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#C9A24D]/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24D]">
                The Atelier Promise
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#F6EFE3] text-balance">
                Why Brides &amp; Families <em className="italic text-[#DFC075]">Trust</em> Us
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#E7DEC9]/80">
              A bespoke outfit should never pinch, slip, or wait until the night before your
              ceremony.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="flex flex-col border-t border-[#C9A24D]/30 pt-6"
                >
                  <Icon className="mb-3 h-5 w-5 text-[#C9A24D]" aria-hidden="true" />
                  <AnimatedCounter target={pillar.target} suffix={pillar.suffix} />
                  <h3 className="mt-2 font-display text-xl font-medium text-[#F6EFE3]">
                    {pillar.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E7DEC9]/75">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider variant="gradient" direction="dark-to-ivory" />

      {/* 12. Testimonials (Warm Ivory) */}
      <section data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
              Client Stories
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#07252B] text-balance">
              Words in <em className="italic text-[#9A7426]">Gold</em> Thread
            </h2>
          </div>

          {/* Pointer-Draggable & Swipeable Testimonial Card */}
          <div
            ref={cardRef}
            data-cursor="drag"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={() => endDrag()}
            onDragStart={(e) => e.preventDefault()}
            className={`no-native-drag drag-surface mt-10 rounded-sm border border-[#07252B]/15 bg-[#EFE6D5]/70 p-6 shadow-sm sm:p-10 ${
              isDragging ? 'dragging' : ''
            }`}
          >
            <div
              style={{
                transform: `translate3d(${dragOffsetX}px, 0, 0)`,
                transition: isDragging ? 'none' : 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1 text-[#9A7426]" aria-label={`${current.rating} out of 5 stars`}>
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="mt-5 max-w-3xl font-display text-2xl font-normal leading-relaxed text-[#07252B] sm:text-3xl">
                    “{current.quote}”
                  </blockquote>

                  {/* Client Circular Portrait Avatar + Metadata */}
                  <div className="mt-7 flex items-center gap-3.5 text-left">
                    <div
                      style={{ backgroundColor: current.accentHex }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#C9A24D] font-display text-lg font-semibold text-[#F6EFE3]"
                      aria-hidden="true"
                    >
                      {current.monogram}
                    </div>
                    <div>
                      <p className="font-display text-lg font-semibold text-[#07252B]">
                        {current.name}
                      </p>
                      <p className="text-xs text-[#4B5D60]">
                        {current.cityAndOccasion} · {current.outfit}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-[#07252B]/12 pt-5">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#07252B]/25 text-[#07252B] transition-colors hover:bg-[#07252B] hover:text-[#DFC075]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(8);
                      setActiveIndex(idx);
                    }}
                    aria-label={`Read review from ${t.name}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-[#07252B]' : 'w-2 bg-[#07252B]/25'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#07252B]/25 text-[#07252B] transition-colors hover:bg-[#07252B] hover:text-[#DFC075]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
