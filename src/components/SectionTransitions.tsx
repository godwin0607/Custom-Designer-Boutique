import { motion } from 'motion/react';
import React, { useId } from 'react';
import { usePrefersReducedMotion } from '../utils/feedback';

export type DividerVariant = 'gradient' | 'arch' | 'wave' | 'gradient-thread';
export type TransitionDirection = 'dark-to-ivory' | 'ivory-to-dark' | 'ivory-to-footer';

interface SectionDividerProps {
  variant?: DividerVariant;
  direction: TransitionDirection;
  withTexture?: boolean;
}

/**
 * Subtle 4% opacity paisley/jali texture overlay that fades smoothly across transition zones.
 */
function TransitionTextureOverlay({ idPrefix }: { idPrefix: string }) {
  const patternId = `jali-fade-${idPrefix}`;
  return (
    <div
      aria-hidden="true"
      style={{
        maskImage: 'linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)',
      }}
      className="pointer-events-none absolute inset-0 opacity-[0.045]"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
            <path
              d="M32 6 C40 18 46 24 58 32 C46 40 40 46 32 58 C24 46 18 40 6 32 C18 24 24 18 32 6 Z"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="0.9"
            />
            <circle cx="32" cy="32" r="3" fill="var(--gold)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * 1px Gold Thread Divider with centered lotus & needle ornament
 * that draws outward from the center when scrolled into view.
 */
export function GoldThreadDivider({ onDark = false }: { onDark?: boolean }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto flex w-full max-w-6xl items-center justify-center px-6"
    >
      {/* Left outward thread */}
      <motion.span
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="h-px flex-1 origin-right bg-gradient-to-l from-[var(--gold)]/75 via-[var(--gold)]/40 to-transparent"
      />

      {/* Centered Lotus / Needle-and-Thread Ornament */}
      <motion.div
        initial={reducedMotion ? false : { scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`mx-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--gold)]/55 ${
          onDark ? 'bg-[var(--teal-deep)]' : 'bg-[var(--ivory)]/90 backdrop-blur-sm'
        }`}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4C10 8 10 12 12 16C14 12 14 8 12 4Z"
            stroke="var(--gold)"
            strokeWidth="1.35"
          />
          <path
            d="M12 16C8 14 5.5 11.5 5.5 8.5C8 9 10.5 11.5 12 16Z"
            stroke="var(--gold)"
            strokeWidth="1.2"
          />
          <path
            d="M12 16C16 14 18.5 11.5 18.5 8.5C16 9 13.5 11.5 12 16Z"
            stroke="var(--gold)"
            strokeWidth="1.2"
          />
          <path d="M7 20L17 10" stroke="var(--gold-bright)" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* Right outward thread */}
      <motion.span
        initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="h-px flex-1 origin-left bg-gradient-to-r from-[var(--gold)]/75 via-[var(--gold)]/40 to-transparent"
      />
    </div>
  );
}

/**
 * Reusable Section Transition Divider:
 * - "gradient": 6-stop eased color blend + subtle jali texture
 * - "gradient-thread": gradient blend + centered animated GoldThreadDivider
 * - "arch": Jharokha scalloped arch row SVG filled with next section color (-1px overlap)
 * - "wave": Soft Mughal arch-wave SVG filled with next section color (-1px overlap)
 */
export function SectionDivider({
  variant = 'gradient',
  direction,
  withTexture = true,
}: SectionDividerProps) {
  const uid = useId().replace(/:/g, '');

  const topColor = direction === 'dark-to-ivory' ? 'var(--teal-deep)' : 'var(--ivory)';
  const bottomColor =
    direction === 'dark-to-ivory'
      ? 'var(--ivory)'
      : direction === 'ivory-to-footer'
        ? 'var(--teal-footer)'
        : 'var(--teal-deep)';

  const gradientClass =
    direction === 'dark-to-ivory'
      ? 'blend-dark-to-ivory'
      : direction === 'ivory-to-footer'
        ? 'blend-ivory-to-footer'
        : 'blend-ivory-to-dark';

  if (variant === 'arch') {
    return (
      <div
        aria-hidden="true"
        style={{ backgroundColor: topColor }}
        className="section-divider section-divider--arch"
      >
        {withTexture && <TransitionTextureOverlay idPrefix={uid} />}
        {/* Row of gentle jharokha scalloped arches filled with the upcoming section color */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full block"
        >
          <path
            d="M0,120 L0,76 C60,76 80,26 120,26 C160,26 180,76 240,76 C300,76 320,26 360,26 C400,26 420,76 480,76 C540,76 560,26 600,26 C640,26 660,76 720,76 C780,76 800,26 840,26 C880,26 900,76 960,76 C1020,76 1040,26 1080,26 C1120,26 1140,76 1200,76 C1260,76 1280,26 1320,26 C1360,26 1380,76 1440,76 L1440,120 Z"
            fill={bottomColor}
          />
          <path
            d="M0,76 C60,76 80,26 120,26 C160,26 180,76 240,76 C300,76 320,26 360,26 C400,26 420,76 480,76 C540,76 560,26 600,26 C640,26 660,76 720,76 C780,76 800,26 840,26 C880,26 900,76 960,76 C1020,76 1040,26 1080,26 C1120,26 1140,76 1200,76 C1260,76 1280,26 1320,26 C1360,26 1380,76 1440,76"
            fill="none"
            stroke="var(--gold)"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'wave') {
    return (
      <div
        aria-hidden="true"
        style={{ backgroundColor: topColor }}
        className="section-divider section-divider--arch"
      >
        {withTexture && <TransitionTextureOverlay idPrefix={uid} />}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full block"
        >
          <path
            d="M0,120 L0,64 C180,108 360,18 540,46 C720,74 900,14 1080,44 C1260,74 1350,52 1440,36 L1440,120 Z"
            fill={bottomColor}
          />
          <path
            d="M0,64 C180,108 360,18 540,46 C720,74 900,14 1080,44 C1260,74 1350,52 1440,36"
            fill="none"
            stroke="var(--gold)"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`section-divider flex items-center ${gradientClass}`}>
      {withTexture && <TransitionTextureOverlay idPrefix={uid} />}
      {variant === 'gradient-thread' && <GoldThreadDivider />}
    </div>
  );
}

/**
 * Subtle scroll-linked content fade-in (opacity 0.6 -> 1, translateY 20px -> 0)
 * Respects prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.6, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
