import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './feedback';

interface ScrollThemeState {
  /** 0 = over dark peacock teal, 1 = over warm ivory */
  headerIvoryRatio: number;
  /** Smoothly interpolated page backdrop colour */
  pageBackdrop: string;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function mixRgb(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  return `rgb(${r}, ${g}, ${b})`;
}

const TEAL_RGB: [number, number, number] = [7, 37, 43]; // #07252B
const IVORY_RGB: [number, number, number] = [246, 239, 227]; // #F6EFE3

/**
 * Smoothly interpolates header theme and ambient page backdrop as the user
 * scrolls across section boundaries (60fps rAF-throttled, respects reduced motion).
 */
export function useScrollTheme(): ScrollThemeState {
  const reducedMotion = usePrefersReducedMotion();
  const [state, setState] = useState<ScrollThemeState>({
    headerIvoryRatio: 0,
    pageBackdrop: 'var(--teal-deep)',
  });

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      setState({
        headerIvoryRatio: 0,
        pageBackdrop: 'var(--teal-deep)',
      });
      return;
    }

    let rafId: number | null = null;

    const compute = () => {
      rafId = null;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>('[data-section-theme]')
      );
      if (sections.length === 0) return;

      // Sample 1: Header band (~64px from top) with 140px smooth blend window
      const headerProbeY = 64;
      const blendHalf = 70;
      let headerRatio = 0;

      // Sample 2: Viewport mid-band for ambient backdrop interpolation
      const midProbeY = window.innerHeight * 0.5;
      let midRatio = 0;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        const theme = sections[i].dataset.sectionTheme;
        const isIvory = theme === 'ivory' ? 1 : 0;

        // Check if header probe sits cleanly inside this section
        if (rect.top <= headerProbeY && rect.bottom >= headerProbeY) {
          headerRatio = isIvory;
          // Smoothly blend toward next section near bottom boundary
          if (i + 1 < sections.length) {
            const nextIvory = sections[i + 1].dataset.sectionTheme === 'ivory' ? 1 : 0;
            const distToBottom = rect.bottom - headerProbeY;
            if (distToBottom < blendHalf * 2) {
              const t = Math.max(0, Math.min(1, 1 - distToBottom / (blendHalf * 2)));
              headerRatio = lerp(isIvory, nextIvory, t * 0.65);
            }
          }
          // Also blend from previous section near top boundary
          if (i > 0) {
            const prevIvory = sections[i - 1].dataset.sectionTheme === 'ivory' ? 1 : 0;
            const distFromTop = headerProbeY - rect.top;
            if (distFromTop < blendHalf) {
              const t = Math.max(0, Math.min(1, distFromTop / blendHalf));
              headerRatio = lerp(prevIvory, isIvory, 0.5 + t * 0.5);
            }
          }
        }

        if (rect.top <= midProbeY && rect.bottom >= midProbeY) {
          midRatio = isIvory;
          if (i + 1 < sections.length) {
            const nextIvory = sections[i + 1].dataset.sectionTheme === 'ivory' ? 1 : 0;
            const distToBottom = rect.bottom - midProbeY;
            if (distToBottom < 140) {
              const t = Math.max(0, Math.min(1, 1 - distToBottom / 140));
              midRatio = lerp(isIvory, nextIvory, t * 0.5);
            }
          }
        }
      }

      setState({
        headerIvoryRatio: Number(headerRatio.toFixed(3)),
        pageBackdrop: mixRgb(TEAL_RGB, IVORY_RGB, midRatio),
      });
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  return state;
}
