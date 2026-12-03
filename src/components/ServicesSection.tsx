import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import React, { useState } from 'react';
import { SERVICES_LIST, ServiceItem } from '../config/boutiqueConfig';
import {
  ResilientImage,
  spawnTapRipple,
  triggerHaptic,
  usePrefersReducedMotion,
} from '../utils/feedback';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceCraftIcon({ id }: { id: string }) {
  switch (id) {
    case 'aari-blouses':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
          <path d="M5 19L19 5M15 5h4v4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 15c3 4 11 4 15-1" strokeDasharray="2 2" strokeLinecap="round" />
        </svg>
      );
    case 'saree-conversion':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
          <path d="M4 7h12v10H4z" strokeLinejoin="round" />
          <path d="M16 11l4-3v8l-4-3" strokeLinejoin="round" />
        </svg>
      );
    case 'lehenga':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
          <path d="M9 4h6l-1 4h-4L9 4z" strokeLinejoin="round" />
          <path d="M8 8l-4 12h16L16 8H8z" strokeLinejoin="round" />
        </svg>
      );
    case 'kids-outfits':
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
          <path d="M12 4c-2 2.5-2 5 0 7.5C14 9 14 6.5 12 4z" />
          <path d="M12 11.5C8 10 6 8 6 5.5 9 6 11 8 12 11.5z" />
          <path d="M12 11.5C16 10 18 8 18 5.5 15 6 13 8 12 11.5z" />
          <path d="M7 18h10" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
          <path d="M8 4h8l2 4v12H6V8l2-4z" strokeLinejoin="round" />
          <path d="M12 4v16" strokeLinecap="round" />
        </svg>
      );
  }
}

interface TiltArchCardProps {
  service: ServiceItem;
  index: number;
  onSelect: (service: ServiceItem) => void;
}

function TiltArchCard({ service, index, onSelect }: TiltArchCardProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 12, // max ~6-8 deg
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    setIsHovered(false);
  };

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
      className="group relative flex flex-col transition-transform duration-200 ease-out will-change-transform"
    >
      {/* Arch Visual Container */}
      <button
        type="button"
        data-cursor="view"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onClick={(e) => {
          spawnTapRipple(e);
          triggerHaptic(12);
          onSelect(service);
        }}
        className="no-native-drag relative w-full text-left focus-visible:rounded-t-full"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden arch-frame-sm border border-[#07252B]/15 bg-[#07252B] transition-colors duration-300 group-hover:border-[#C9A24D]">
          <ResilientImage
            src={service.image}
            alt={service.alt}
            loading="lazy"
            fallbackTitle={service.title}
            className={`h-full w-full object-cover ${service.objectPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
          />

          {/* Subtle moving specular glare on tilt */}
          {!reducedMotion && isHovered && (
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 55%)`,
              }}
              className="pointer-events-none absolute inset-0"
            />
          )}

          {/* Gold inner border draw effect */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 arch-frame-sm border border-[#C9A24D]/0 transition-all duration-300 group-hover:border-[#C9A24D]/80"
          />

          {/* Bottom gradient scrim + Slide-up sub-styles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#07252B]/95 via-[#07252B]/45 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 p-4 text-[#F6EFE3]">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#DFC075]">
              {service.shortTag}
            </p>
            {/* Sub-styles slide up on hover / visible subtly on touch */}
            <ul className="mt-2 space-y-1 overflow-hidden text-xs text-[#F6EFE3]/90 transition-all duration-300 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-32 sm:group-hover:opacity-100">
              {service.subStyles.map((style) => (
                <li key={style} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className="text-[#C9A24D]">—</span>
                  <span>{style}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Editorial Card Copy */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex items-center gap-2 text-[#5A1424]">
            <ServiceCraftIcon id={service.id} />
            <span className="text-xs font-medium tracking-wide text-[#0B3A42]/70 tabular-nums">
              {service.priceHint}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#07252B] transition-colors group-hover:text-[#5A1424]">
            {service.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[#354B4F]">{service.description}</p>
          <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#07252B] transition-colors group-hover:text-[#9A7426]">
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="services" data-section-theme="ivory" className="relative bg-[var(--ivory)] py-16 text-[#07252B] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-4 border-b border-[#07252B]/12 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#5A1424]">
              What We Create · Custom Only
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-tight text-[#07252B] text-balance">
              Crafted for Every <em className="italic text-[#9A7426]">Story</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#354B4F]">
            Nothing sits pre-stitched on hangers. Tap any silhouette to view styles or begin
            customizing your piece.
          </p>
        </motion.div>

        {/* 5 Tall Arch Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-6">
          {SERVICES_LIST.map((service, index) => (
            <TiltArchCard
              key={service.id}
              service={service}
              index={index}
              onSelect={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
