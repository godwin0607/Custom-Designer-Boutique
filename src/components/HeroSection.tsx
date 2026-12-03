import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../config/boutiqueConfig';
import {
  MagneticWrap,
  ResilientImage,
  setGlobalDragging,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

interface HeroSectionProps {
  onBookClick: () => void;
  onViewWorkClick: () => void;
}

const HEADLINE_WORDS = [
  { text: 'Your', italic: false },
  { text: 'Dream', italic: false },
  { text: 'Outfit,', italic: false },
  { text: 'Stitched', italic: true },
  { text: 'Just', italic: false },
  { text: 'for', italic: false },
  { text: 'You', italic: false },
];

export function HeroSection({ onBookClick, onViewWorkClick }: HeroSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const carouselRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({
    isDown: false,
    dragging: false,
    startX: 0,
    dx: 0,
    pointerId: -1,
  });

  // Autoplay 3-slide carousel (paused while user is dragging)
  useEffect(() => {
    if (isDragging) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [isDragging]);

  useEffect(() => {
    return () => setGlobalDragging(false);
  }, []);

  // Desktop mouse parallax & optional mobile device-tilt parallax
  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx, y: ny });
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 25));
      const ny = Math.max(-1, Math.min(1, (e.beta - 35) / 25));
      setParallax({ x: nx, y: ny });
    };

    const isDesktopFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (isDesktopFine) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    } else if (typeof window.DeviceOrientationEvent !== 'undefined') {
      window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [reducedMotion]);

  const goToSlide = (index: number) => {
    triggerHaptic(10);
    setActiveSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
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
    const el = carouselRef.current;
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
      setDragOffsetX(Math.max(-64, Math.min(64, dx * 0.35)));
    }
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = carouselRef.current;
    if (!state.isDown && !state.dragging) return;

    if (e && el && el.hasPointerCapture?.(e.pointerId)) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (state.dragging && Math.abs(state.dx) > 42) {
      goToSlide(state.dx < 0 ? activeSlide + 1 : activeSlide - 1);
    }

    state.isDown = false;
    state.dragging = false;
    state.dx = 0;
    setIsDragging(false);
    setDragOffsetX(0);
    setGlobalDragging(false);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      data-section-theme="dark"
      className="relative overflow-hidden bg-gradient-to-b from-[var(--teal-deep)] via-[#092F36] to-[var(--teal-deep)] pb-14 pt-8 sm:pb-20 sm:pt-12 lg:min-h-[calc(100vh-4rem)] lg:flex lg:items-center"
    >
      {/* Subtle Jali / Mandala Lattice Pattern (6% opacity) with Parallax Layer 1 */}
      <div
        aria-hidden="true"
        style={
          reducedMotion
            ? undefined
            : { transform: `translate3d(${parallax.x * -14}px, ${parallax.y * -14}px, 0)` }
        }
        className="pointer-events-none absolute inset-0 opacity-[0.06] transition-transform duration-300 ease-out"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-jali" width="96" height="96" patternUnits="userSpaceOnUse">
              <path
                d="M48 6 C60 24 72 36 90 48 C72 60 60 72 48 90 C36 72 24 60 6 48 C24 36 36 24 48 6 Z"
                fill="none"
                stroke="#C9A24D"
                strokeWidth="0.9"
              />
              <circle cx="48" cy="48" r="14" fill="none" stroke="#C9A24D" strokeWidth="0.7" />
              <circle cx="48" cy="48" r="2.2" fill="#C9A24D" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-jali)" />
        </svg>
      </div>

      {/* Ambient Warm Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#C9A24D]/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Editorial Copy & CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-xs font-medium tracking-[0.26em] uppercase text-[#C9A24D]"
          >
            Custom Designer Wear · Made to Measure
          </motion.p>

          <h1 className="font-display text-[clamp(2.45rem,4.5vw,4.35rem)] font-medium leading-[1.06] tracking-tight text-[#F6EFE3] text-balance">
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={`${word.text}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.22em]">
                <motion.span
                  initial={reducedMotion ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: reducedMotion ? 0 : 0.08 * idx + 0.15,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`inline-block ${word.italic ? 'italic text-[#DFC075] font-normal' : ''}`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#E7DEC9]/85 sm:text-lg"
          >
            Every bridal blouse, heirloom saree conversion, lehenga, and family ensemble is cut from
            a fresh pattern drafted solely for your posture, fabric, and story—never off a rack.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap>
              <button
                type="button"
                onClick={(e) => {
                  spawnTapRipple(e);
                  triggerHaptic(14);
                  onBookClick();
                }}
                className="relative inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#C9A24D] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#07252B] transition-colors duration-200 hover:bg-[#DFC075]"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={(e) => {
                spawnTapRipple(e);
                triggerHaptic(10);
                onViewWorkClick();
              }}
              className="relative inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#C9A24D]/55 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F6EFE3] transition-colors duration-200 hover:border-[#DFC075] hover:bg-[#C9A24D]/10"
            >
              View Our Work
            </button>
          </motion.div>

          {/* Subtle bespoke craft notes */}
          <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#C9A24D]/20 pt-5 text-xs tracking-wide text-[#DFC075]/90">
            <span>No ready-made stock</span>
            <span aria-hidden="true" className="text-[#C9A24D]/50">·</span>
            <span>Hand-worked Aari &amp; Zardosi</span>
            <span aria-hidden="true" className="text-[#C9A24D]/50">·</span>
            <span>Free lifetime fit adjustments</span>
          </div>
        </div>

        {/* Right: Arch-Framed 3-Slide Pointer-Draggable & Swipeable Carousel */}
        <div className="order-1 lg:order-2 lg:col-span-6">
          <div
            ref={carouselRef}
            data-cursor="drag"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={() => endDrag()}
            onDragStart={(e) => e.preventDefault()}
            className={`no-native-drag drag-surface relative mx-auto max-w-[440px] lg:max-w-[480px] ${
              isDragging ? 'dragging' : ''
            }`}
          >
            {/* Outer gold hairline arch */}
            <div
              aria-hidden="true"
              style={
                reducedMotion
                  ? undefined
                  : { transform: `translate3d(${parallax.x * 10}px, ${parallax.y * 10}px, 0)` }
              }
              className="pointer-events-none absolute -inset-3 arch-frame border border-[#C9A24D]/35 transition-transform duration-300 ease-out"
            />

            {/* Main Arch Image Window */}
            <div
              style={
                reducedMotion
                  ? undefined
                  : { transform: `translate3d(${parallax.x * 5}px, ${parallax.y * 5}px, 0)` }
              }
              className="relative aspect-[3/4] w-full overflow-hidden arch-frame border border-[#C9A24D]/60 bg-[#0B3A42] shadow-2xl shadow-[#031215]/70 transition-transform duration-300 ease-out"
            >
              <div
                style={{
                  transform: `translate3d(${dragOffsetX}px, 0, 0)`,
                  transition: isDragging ? 'none' : 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="h-full w-full"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0.25 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={currentSlide.image}
                      alt={currentSlide.alt}
                      draggable={false}
                      fallbackTitle={currentSlide.captionTitle}
                      className={`h-full w-full object-cover ${currentSlide.focalClass || 'object-center'} ${
                        reducedMotion ? '' : 'animate-ken-burns'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Measured bottom gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#07252B]/90 via-[#07252B]/40 to-transparent"
              />

              {/* Prev / Next Carousel Buttons */}
              <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2">
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide - 1)}
                  aria-label="Previous hero look"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/50 bg-[#07252B]/70 text-[#F6EFE3] backdrop-blur-sm transition-colors hover:bg-[#C9A24D] hover:text-[#07252B]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeSlide + 1)}
                  aria-label="Next hero look"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A24D]/50 bg-[#07252B]/70 text-[#F6EFE3] backdrop-blur-sm transition-colors hover:bg-[#C9A24D] hover:text-[#07252B]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Numbered Slide Indicators (01 / 02 / 03) */}
              <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2 rounded-sm border border-[#C9A24D]/30 bg-[#07252B]/75 px-3 py-1.5 backdrop-blur-md">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={`Show slide ${slide.label}`}
                    aria-current={idx === activeSlide ? 'true' : undefined}
                    className={`font-sans text-xs font-medium tracking-wider tabular-nums transition-colors ${
                      idx === activeSlide ? 'text-[#DFC075]' : 'text-[#F6EFE3]/45 hover:text-[#F6EFE3]/85'
                    }`}
                  >
                    {slide.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Floating Glass Card ("500+ custom pieces") with independent Parallax */}
            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { transform: `translate3d(${parallax.x * 18}px, ${parallax.y * 14}px, 0)` }
              }
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="pointer-events-none mt-4 sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-[245px] rounded-sm border border-[#C9A24D]/55 bg-[#07252B]/85 px-5 py-4 backdrop-blur-md shadow-xl"
            >
              <p className="font-display text-2xl font-semibold text-[#DFC075] tabular-nums">
                {currentSlide.captionTitle}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#F6EFE3]/85">
                {currentSlide.captionDetail}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
