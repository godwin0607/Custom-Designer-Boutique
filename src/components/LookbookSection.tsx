import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { GalleryCategory, LOOKBOOK_ITEMS, LookbookItem } from '../config/boutiqueConfig';
import {
  ResilientImage,
  setGlobalDragging,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Bridal Blouses',
  'Lehenga',
  'Saree Conversion',
  'Kids',
  'Gents',
];

interface LookbookSectionProps {
  activeCategory: GalleryCategory;
  onCategoryChange: (category: GalleryCategory) => void;
  onEnquireDesign: (designTitle: string) => void;
}

export function LookbookSection({
  activeCategory,
  onCategoryChange,
  onEnquireDesign,
}: LookbookSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const pinchStartDist = useRef<number | null>(null);
  const dragRef = useRef({
    isDown: false,
    dragging: false,
    startX: 0,
    dx: 0,
    pointerId: -1,
  });

  const filteredItems =
    activeCategory === 'All'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === activeCategory);

  const currentIndex = lightboxItem
    ? filteredItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const navigateLightbox = (dir: number) => {
    if (filteredItems.length === 0 || currentIndex < 0) return;
    triggerHaptic(8);
    setZoomed(false);
    const nextIdx = (currentIndex + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) {
      setGlobalDragging(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setZoomed(false);
      } else if (e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      } else if (e.key === '+' || e.key === '=') {
        setZoomed(true);
      } else if (e.key === '-') {
        setZoomed(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      setGlobalDragging(false);
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchStartDist.current = Math.hypot(dx, dy);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchStartDist.current !== null) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (dist - pinchStartDist.current > 35) setZoomed(true);
      if (pinchStartDist.current - dist > 35) setZoomed(false);
    }
  };

  const handleTouchEnd = () => {
    pinchStartDist.current = null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomed) return;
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
    const el = stageRef.current;
    if (!state.isDown || !el || zoomed) return;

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
      setDragOffsetX(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    const state = dragRef.current;
    const el = stageRef.current;
    if (!state.isDown && !state.dragging) return;

    if (e && el && el.hasPointerCapture?.(e.pointerId)) {
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    if (state.dragging && Math.abs(state.dx) > 48) {
      navigateLightbox(state.dx < 0 ? 1 : -1);
    }

    state.isDown = false;
    state.dragging = false;
    state.dx = 0;
    setIsDragging(false);
    setDragOffsetX(0);
    setGlobalDragging(false);
  };

  return (
    <section id="gallery" data-section-theme="dark" className="relative bg-[var(--teal-deep)] py-16 text-[#F6EFE3] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C9A24D]/20 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C9A24D]">
              Atelier Archive
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#F6EFE3] text-balance">
              Curated <em className="italic text-[#DFC075]">Lookbook</em>
            </h2>
          </div>

          <div role="group" aria-label="Filter lookbook by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    triggerHaptic(8);
                    onCategoryChange(cat);
                  }}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-sm border px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#C9A24D] bg-[#C9A24D] text-[#07252B]'
                      : 'border-[#C9A24D]/30 bg-transparent text-[#F6EFE3]/80 hover:border-[#C9A24D] hover:text-[#DFC075]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry-Inspired Animated Grid */}
        <motion.div
          layout={!reducedMotion}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col ${
                  item.aspect === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  data-cursor="view"
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  onClick={(e) => {
                    spawnTapRipple(e);
                    triggerHaptic(10);
                    setZoomed(false);
                    setLightboxItem(item);
                  }}
                  className="no-native-drag relative flex flex-col overflow-hidden rounded-sm border border-[#C9A24D]/25 bg-[#051B20] text-left transition-colors duration-300 hover:border-[#C9A24D]"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      item.aspect === 'wide'
                        ? 'aspect-[16/10]'
                        : item.aspect === 'square'
                          ? 'aspect-[4/4]'
                          : 'aspect-[3/4]'
                    }`}
                  >
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      draggable={false}
                      loading="lazy"
                      fallbackTitle={item.title}
                      className={`h-full w-full object-cover ${
                        item.objectPos || 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07252B]/90 via-[#07252B]/35 to-transparent"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C9A24D]">
                        {item.category} · {item.fabricNote}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-medium text-[#F6EFE3] transition-colors group-hover:text-[#DFC075]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-[#E7DEC9]/70 tabular-nums">{item.priceHint}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox with Pointer Drag, Swipe, Pinch/Button Zoom, Keyboard Arrows, and Enquire CTA */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onDragStart={(e) => e.preventDefault()}
            className="no-native-drag fixed inset-0 z-[95] flex flex-col justify-between bg-[#041418]/95 p-4 backdrop-blur-md sm:p-6"
          >
            {/* Top Toolbar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#C9A24D]/20 pb-3">
              <div className="min-w-0">
                <p className="truncate text-xs tracking-[0.18em] uppercase text-[#C9A24D]">
                  {lightboxItem.category} · {currentIndex + 1} / {filteredItems.length}
                </p>
                <h3 className="truncate font-display text-xl text-[#F6EFE3] sm:text-2xl">
                  {lightboxItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A24D]/40 text-[#DFC075] transition-colors hover:bg-[#C9A24D] hover:text-[#07252B]"
                >
                  {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLightboxItem(null);
                    setZoomed(false);
                  }}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#C9A24D]/40 text-[#F6EFE3] transition-colors hover:bg-[#C9A24D] hover:text-[#07252B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Center Image Canvas with Pointer-Event Drag Swipe */}
            <div
              ref={stageRef}
              data-cursor={zoomed ? undefined : 'drag'}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onLostPointerCapture={() => endDrag()}
              className={`relative my-auto flex flex-1 items-center justify-center overflow-hidden py-4 ${
                !zoomed ? 'drag-surface' : ''
              } ${isDragging ? 'dragging' : ''}`}
            >
              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Previous look"
                className="absolute left-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#07252B]/80 text-[#F6EFE3] transition-colors hover:bg-[#C9A24D] hover:text-[#07252B] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div
                onDoubleClick={() => setZoomed((z) => !z)}
                style={{
                  transform: `translate3d(${dragOffsetX}px, 0, 0)`,
                  transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="relative max-h-[68vh] max-w-4xl overflow-auto rounded-sm border border-[#C9A24D]/35"
              >
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  draggable={false}
                  fallbackTitle={lightboxItem.title}
                  className={`max-h-[66vh] w-auto object-contain transition-transform duration-300 ease-out ${
                    zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Next look"
                className="absolute right-1 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A24D]/45 bg-[#07252B]/80 text-[#F6EFE3] transition-colors hover:bg-[#C9A24D] hover:text-[#07252B] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Details + Enquire CTA */}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-[#C9A24D]/20 pt-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-[#E7DEC9]/90">{lightboxItem.fabricNote}</p>
                <p className="text-xs text-[#C9A24D] tabular-nums">{lightboxItem.priceHint}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const title = lightboxItem.title;
                  setLightboxItem(null);
                  setZoomed(false);
                  onEnquireDesign(title);
                }}
                className="min-h-[48px] w-full rounded-sm bg-[#C9A24D] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#07252B] transition-colors hover:bg-[#DFC075] sm:w-auto"
              >
                Enquire About This Design
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
