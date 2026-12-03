import { motion } from 'motion/react';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { CONVERSION_EXAMPLES } from '../config/boutiqueConfig';
import {
  ResilientImage,
  setGlobalDragging,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

interface SareeConversionSectionProps {
  onEnquireConversion: (exampleTitle: string) => void;
}

export function SareeConversionSection({ onEnquireConversion }: SareeConversionSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [ariaPos, setAriaPos] = useState(52);

  const trackRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const posRef = useRef(52);
  const rafRef = useRef<number | null>(null);

  const current = CONVERSION_EXAMPLES[activeIdx];

  const applyPosition = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    posRef.current = clamped;
    if (trackRef.current) {
      trackRef.current.style.setProperty('--pos', `${clamped}%`);
    }
    setAriaPos(Math.round(clamped));
  };

  useEffect(() => {
    applyPosition(52);
  }, [activeIdx]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      setGlobalDragging(false);
    };
  }, []);

  const schedulePositionFromClientX = (clientX: number, immediate = false) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const pct = ratio * 100;

    if (immediate) {
      applyPosition(pct);
      return;
    }

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      applyPosition(pct);
      rafRef.current = null;
    });
  };

  const stopDragging = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    setGlobalDragging(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    if ((e.target as HTMLElement).closest('[role="slider"]')) {
      handleRef.current?.focus({ preventScroll: true });
    }
    const el = trackRef.current;
    if (!el) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    isDraggingRef.current = true;
    setIsDragging(true);
    setGlobalDragging(true);
    schedulePositionFromClientX(e.clientX, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    schedulePositionFromClientX(e.clientX);
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (el && el.hasPointerCapture?.(e.pointerId)) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    }
    stopDragging();
  };

  const handleHandleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      applyPosition(posRef.current - 2);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      applyPosition(posRef.current + 2);
    } else if (e.key === 'Home') {
      e.preventDefault();
      applyPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      applyPosition(100);
    }
  };

  return (
    <section id="saree-conversion" data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-[#07252B]/12 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
              Saree Conversion Studio
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#07252B] text-balance">
              Breathe New Life Into <em className="italic text-[#9A7426]">Heirloom</em> Silks
            </h2>
          </div>

          {/* 3 Switchable Examples */}
          <div
            role="tablist"
            aria-label="Saree conversion examples"
            className="flex flex-wrap gap-2"
          >
            {CONVERSION_EXAMPLES.map((example, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={example.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    triggerHaptic(10);
                    setActiveIdx(idx);
                    applyPosition(52);
                  }}
                  className={`min-h-[40px] rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#07252B] bg-[#07252B] text-[#DFC075]'
                      : 'border-[#07252B]/20 bg-transparent text-[#07252B]/80 hover:border-[#07252B]/50'
                  }`}
                >
                  0{idx + 1}. {example.title.split(' → ')[1]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Split: Comparison Slider + Conversion Notes */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Before / After Slider */}
          <div className="lg:col-span-7">
            <div
              ref={trackRef}
              data-cursor="drag"
              style={{ '--pos': '52%' } as React.CSSProperties}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              onLostPointerCapture={stopDragging}
              onDragStart={(e) => e.preventDefault()}
              className={`no-native-drag drag-surface relative mx-auto aspect-[3/4] w-full max-w-[490px] overflow-hidden rounded-sm border border-[#07252B]/20 bg-[#07252B] shadow-2xl ${
                isDragging ? 'dragging' : ''
              }`}
            >
              {/* BEFORE Base Layer (identical geometry & object-cover) */}
              <div className="absolute inset-0 h-full w-full">
                <ResilientImage
                  src={current.beforeImage}
                  alt={current.beforeAlt}
                  draggable={false}
                  loading="lazy"
                  fallbackTitle={current.beforeLabel}
                  className={`h-full w-full object-cover object-center ${current.beforeFilterClass || ''}`}
                />
                <span className="pointer-events-none absolute bottom-4 left-4 rounded-sm bg-[#5A1424]/90 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#F6EFE3] backdrop-blur-sm">
                  {current.beforeLabel}
                </span>
              </div>

              {/* AFTER Clipped Layer controlled via CSS --pos */}
              <div
                style={{ clipPath: 'inset(0 0 0 var(--pos, 52%))' }}
                className="absolute inset-0 h-full w-full"
              >
                <ResilientImage
                  src={current.afterImage}
                  alt={current.afterAlt}
                  draggable={false}
                  loading="lazy"
                  fallbackTitle={current.afterLabel}
                  className={`h-full w-full object-cover object-center ${current.afterFilterClass || ''}`}
                />
                <span className="pointer-events-none absolute bottom-4 right-4 rounded-sm bg-[#07252B]/85 px-3 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#DFC075] backdrop-blur-sm">
                  {current.afterLabel}
                </span>
              </div>

              {/* Vertical Gold Divider + Focusable Accessible Handle */}
              <div
                style={{ left: 'var(--pos, 52%)' }}
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#DFC075] shadow-[0_0_12px_rgba(7,37,43,0.75)]"
              >
                <div
                  ref={handleRef}
                  role="slider"
                  tabIndex={0}
                  aria-label={`Before and after comparison handle for ${current.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={ariaPos}
                  onKeyDown={handleHandleKeyDown}
                  className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#DFC075] bg-[#07252B] text-[#DFC075] shadow-lg transition-transform focus-visible:scale-110"
                >
                  <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs tracking-wide text-[#4B5D60]">
              Drag anywhere on the comparison or use Left / Right arrow keys on the handle
            </p>
          </div>

          {/* Right: Story & Conversion Specifications */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A7426]">
              Transformation 0{activeIdx + 1} of 0{CONVERSION_EXAMPLES.length}
            </p>
            <h3 className="mt-2 font-display text-3xl font-medium text-[#07252B] sm:text-4xl">
              {current.title}
            </h3>
            <p className="mt-2 font-display text-lg italic text-[#5A1424]">{current.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#354B4F] sm:text-base">
              {current.note}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#07252B]/12 py-4">
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4B5D60]">
                  Typical Turnaround
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#07252B] tabular-nums">
                  {current.timeline}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#4B5D60]">
                  Tailoring Estimate
                </span>
                <span className="mt-1 block text-sm font-semibold text-[#07252B] tabular-nums">
                  {current.priceHint}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={(e) => {
                  spawnTapRipple(e);
                  triggerHaptic(12);
                  onEnquireConversion(current.title);
                }}
                className="relative inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#07252B] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC075] transition-colors hover:bg-[#0B3A42]"
              >
                <span>Convert Your Saree</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-xs text-[#4B5D60]">Zero damage to original zari borders</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
