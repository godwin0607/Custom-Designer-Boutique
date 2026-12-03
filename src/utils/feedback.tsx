import React, { useEffect, useRef, useState } from 'react';

/** Safe Vibration API feedback for key mobile taps */
export function triggerHaptic(duration = 12): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(duration);
    } catch {
      // Ignore if blocked by browser policy
    }
  }
}

/** Reactive prefers-reduced-motion hook */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

/** Spawns a golden radial ripple at pointer/tap coordinates */
export function spawnTapRipple(event: React.MouseEvent<HTMLElement> | React.TouchEvent<HTMLElement>): void {
  const target = event.currentTarget;
  if (!target) return;
  const rect = target.getBoundingClientRect();
  let clientX = rect.left + rect.width / 2;
  let clientY = rect.top + rect.height / 2;

  if ('touches' in event && event.touches.length > 0) {
    clientX = event.touches[0].clientX;
    clientY = event.touches[0].clientY;
  } else if ('clientX' in event) {
    clientX = event.clientX;
    clientY = event.clientY;
  }

  const ripple = document.createElement('span');
  ripple.className = 'tap-ripple-circle';
  ripple.style.left = `${clientX - rect.left}px`;
  ripple.style.top = `${clientY - rect.top}px`;

  const computedPos = window.getComputedStyle(target).position;
  if (computedPos === 'static') {
    target.style.position = 'relative';
  }
  target.style.overflow = 'hidden';
  target.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 580);
}

/** Magnetic CTA wrapper: subtly pulls button toward cursor within ~80px on desktop */
interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({ children, className = '', strength = 0.28 }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy);
      const radius = Math.max(rect.width, rect.height) / 2 + 80;

      if (dist < radius) {
        const pull = (1 - dist / radius) * strength;
        el.style.transform = `translate3d(${dx * pull}px, ${dy * pull}px, 0)`;
      } else {
        el.style.transform = 'translate3d(0px, 0px, 0)';
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [reducedMotion, strength]);

  return (
    <div
      ref={ref}
      className={`inline-block transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/** Toggles global body drag state so selection locks & CustomCursor stays in DRAG mode */
export function setGlobalDragging(active: boolean): void {
  if (typeof document === 'undefined') return;
  if (active) {
    document.body.classList.add('is-dragging-active');
    document.body.dataset.dragging = 'true';
  } else {
    document.body.classList.remove('is-dragging-active');
    delete document.body.dataset.dragging;
  }
  window.dispatchEvent(new CustomEvent('boutique-drag-change', { detail: active }));
}

/** Resilient Image with Zero-Broken-Image fallback */
interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
}

export function ResilientImage({
  fallbackTitle,
  className = '',
  alt,
  draggable = false,
  ...rest
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B3A42] via-[#07252B] to-[#5A1424]/70 p-6 text-center text-[#F6EFE3] ${className}`}
      >
        <svg className="mb-2 h-8 w-8 text-[#C9A24D]" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M18 4C14 10 14 16 18 22C22 16 22 10 18 4Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M18 22C11 19 7 14 7 9C12 10 16 14 18 22Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M18 22C25 19 29 14 29 9C24 10 20 14 18 22Z" stroke="currentColor" strokeWidth="1.25" />
          <path d="M8 29C14 26 22 26 28 29" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
        <span className="font-display text-base italic text-[#C9A24D]">{fallbackTitle || 'Bespoke Couture'}</span>
      </div>
    );
  }

  return (
    <img
      {...rest}
      alt={alt}
      draggable={draggable}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`select-none ${className}`}
    />
  );
}
