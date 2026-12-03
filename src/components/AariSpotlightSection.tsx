import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AARI_HOTSPOTS, BOUTIQUE_IMAGES } from '../config/boutiqueConfig';
import {
  ResilientImage,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

interface AariSpotlightSectionProps {
  onEnquireAari: () => void;
}

export function AariSpotlightSection({ onEnquireAari }: AariSpotlightSectionProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string>(AARI_HOTSPOTS[0].id);

  const activeSpot = AARI_HOTSPOTS.find((h) => h.id === activeId) ?? AARI_HOTSPOTS[0];

  return (
    <section id="aari-work" data-section-theme="dark" className="relative overflow-hidden bg-[var(--teal-deep)] py-16 text-[#F6EFE3] sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left / Main: Interactive Macro Embroidery Canvas with 4 Hotspots */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-7"
        >
          <div className="relative overflow-hidden rounded-sm border border-[#C9A24D]/45 bg-[#051B20] shadow-2xl">
            <div className="relative aspect-[4/3] w-full">
              <ResilientImage
                src={BOUTIQUE_IMAGES.aariMacro}
                alt="Macro detail of hand-stitched Indian aari and zardosi embroidery on maroon and teal raw silk stretched over a wooden frame"
                loading="lazy"
                fallbackTitle="Handcrafted Aari Work"
                className="h-full w-full object-cover"
              />

              {/* Subtle vignette for contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07252B]/70 via-transparent to-[#07252B]/20"
              />

              {/* Interactive Glowing Hotspot Pins */}
              {AARI_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <div
                    key={spot.id}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveId(spot.id)}
                      onFocus={() => setActiveId(spot.id)}
                      onClick={() => {
                        triggerHaptic(10);
                        setActiveId(spot.id);
                      }}
                      aria-label={`Inspect ${spot.label}: ${spot.technique}`}
                      aria-pressed={isActive}
                      className="group relative flex h-11 w-11 items-center justify-center rounded-full"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute h-8 w-8 rounded-full border transition-transform duration-300 ${
                          isActive
                            ? 'scale-110 border-[#DFC075] bg-[#C9A24D]/30'
                            : 'scale-95 border-[#DFC075]/75 bg-[#07252B]/55 group-hover:scale-110'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`relative h-3 w-3 rounded-full transition-colors ${
                          isActive ? 'bg-[#DFC075] shadow-[0_0_12px_#DFC075]' : 'bg-[#F6EFE3]'
                        }`}
                      />
                    </button>

                    {/* Desktop Tooltip anchored neatly above pin */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 4 }}
                          transition={{ duration: 0.2 }}
                          className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-56 -translate-x-1/2 rounded-sm border border-[#C9A24D]/60 bg-[#07252B]/95 p-3 text-left shadow-xl backdrop-blur-md sm:block"
                        >
                          <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFC075]">
                            {spot.label}
                          </p>
                          <p className="mt-0.5 font-display text-base font-medium text-[#F6EFE3]">
                            {spot.technique}
                          </p>
                          <p className="mt-1 text-xs leading-snug text-[#E7DEC9]/80">
                            {spot.craftHours}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Interactive Technique Selector Strip (accessible + mobile-friendly readout) */}
            <div className="grid grid-cols-2 border-t border-[#C9A24D]/25 bg-[#051B20] sm:grid-cols-4">
              {AARI_HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(8);
                      setActiveId(spot.id);
                    }}
                    className={`min-h-[48px] border-b border-r border-[#C9A24D]/15 px-3 py-3 text-left transition-colors last:border-r-0 sm:border-b-0 ${
                      isActive ? 'bg-[#0B3A42] text-[#DFC075]' : 'text-[#F6EFE3]/75 hover:bg-[#0B3A42]/50'
                    }`}
                  >
                    <span className="block text-xs font-semibold tracking-wider uppercase">
                      {spot.label}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-[#E7DEC9]/65">
                      {spot.craftHours}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right: Craftsmanship Copy & Active Stitch Card */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#C9A24D]">
            Aari &amp; Maggam Spotlight
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#F6EFE3] text-balance">
            Heirloom <em className="italic text-[#DFC075]">Artistry</em> in Every Stitch
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#E7DEC9]/85 sm:text-base">
            Before a single scissor touches your silk, our master karigars stretch the fabric across
            seasoned teakwood adda frames. Every lotus petal, paisley curve, and pearl tassel is
            worked stitch by stitch by hand—never machine-stamped.
          </p>

          {/* Active Hotspot Detail Panel */}
          <div className="mt-7 rounded-sm border border-[#C9A24D]/35 bg-[#0B3A42]/55 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC075]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{activeSpot.label}</span>
              </span>
              <span className="text-xs text-[#E7DEC9]/70">{activeSpot.craftHours}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-medium text-[#F6EFE3]">
              {activeSpot.technique}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E7DEC9]/85">{activeSpot.detail}</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={(e) => {
                spawnTapRipple(e);
                triggerHaptic(12);
                onEnquireAari();
              }}
              className="relative inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-[#C9A24D] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#07252B] transition-colors hover:bg-[#DFC075]"
            >
              <span>Book Embroidery Consult</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="text-xs text-[#E7DEC9]/70">
              Custom motif sketches included
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
