import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { GalleryCategory, OCCASIONS_LIST } from '../config/boutiqueConfig';
import { ResilientImage, setGlobalDragging, triggerHaptic } from '../utils/feedback';

interface OccasionStripSectionProps {
  onSelectOccasion: (category: GalleryCategory) => void;
}

export function OccasionStripSection({ onSelectOccasion }: OccasionStripSectionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const dragRef = useRef({
    isDown: false,
    dragging: false,
    moved: false,
    startX: 0,
    scrollLeft: 0,
    pointerId: -1,
    rafId: null as number | null,
  });
  const suppressClickRef = useRef(false);

  useEffect(() => {
    return () => {
      if (dragRef.current.rafId !== null) cancelAnimationFrame(dragRef.current.rafId);
      setGlobalDragging(false);
    };
  }, []);

  const scrollByCard = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    triggerHaptic(8);
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const el = scrollerRef.current;
    if (!el) return;
    dragRef.current.isDown = true;
    dragRef.current.dragging = false;
    dragRef.current.moved = false;
    dragRef.current.startX = e.clientX;
    dragRef.current.scrollLeft = el.scrollLeft;
    dragRef.current.pointerId = e.pointerId;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = scrollerRef.current;
    if (!state.isDown || !el) return;

    const dx = e.clientX - state.startX;
    if (!state.dragging && Math.abs(dx) > 5) {
      state.dragging = true;
      state.moved = true;
      setIsDragging(true);
      setGlobalDragging(true);
      try {
        el.setPointerCapture(state.pointerId);
      } catch {
        // Ignore if unavailable
      }
    }

    if (state.dragging) {
      e.preventDefault();
      const targetLeft = state.scrollLeft - dx * 1.25;
      if (state.rafId !== null) cancelAnimationFrame(state.rafId);
      state.rafId = requestAnimationFrame(() => {
        el.scrollLeft = targetLeft;
        state.rafId = null;
      });
    }
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = scrollerRef.current;
    if (!state.isDown && !state.dragging) return;

    if (e && el && el.hasPointerCapture?.(e.pointerId)) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (state.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    }

    state.isDown = false;
    state.dragging = false;
    state.moved = false;
    setIsDragging(false);
    setGlobalDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return (
    <section id="occasions" data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
              Shop by Occasion
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#07252B] text-balance">
              Dressed for Every <em className="italic text-[#9A7426]">Celebration</em>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll occasions left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#07252B]/25 text-[#07252B] transition-colors hover:border-[#07252B] hover:bg-[#07252B] hover:text-[#DFC075]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll occasions right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#07252B]/25 text-[#07252B] transition-colors hover:border-[#07252B] hover:bg-[#07252B] hover:text-[#DFC075]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll-Snap Strip (Unified Pointer Drag + Touch Scroll-Snap) */}
        <div
          ref={scrollerRef}
          data-cursor="drag"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={() => endDrag()}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
          className={`no-scrollbar no-native-drag drag-surface mt-10 flex gap-5 overflow-x-auto pb-4 ${
            isDragging ? 'dragging snap-none' : 'snap-x snap-mandatory'
          }`}
        >
          {OCCASIONS_LIST.map((occ) => (
            <button
              key={occ.id}
              type="button"
              draggable={false}
              onClick={() => {
                triggerHaptic(10);
                onSelectOccasion(occ.targetCategory);
              }}
              className="group relative flex w-[76vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-sm border border-[#07252B]/15 bg-[#EFE6D5] text-left transition-colors duration-300 hover:border-[#C9A24D] sm:w-[290px]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#07252B]">
                <ResilientImage
                  src={occ.image}
                  alt={occ.alt}
                  draggable={false}
                  loading="lazy"
                  fallbackTitle={occ.title}
                  className={`h-full w-full object-cover ${
                    occ.objectPos || 'object-center'
                  } transition-transform duration-700 group-hover:scale-105`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07252B]/90 via-[#07252B]/35 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-[#F6EFE3]">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#DFC075]">
                    {occ.subtitle}
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-medium">{occ.title}</h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <p className="text-xs leading-relaxed text-[#354B4F]">{occ.pairing}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#07252B] group-hover:text-[#9A7426]">
                  <span>View Inspiration</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
