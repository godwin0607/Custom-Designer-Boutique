import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../utils/feedback';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
}

/**
 * Desktop-only bespoke gold dot + trailing ring cursor:
 * - Uniform gold dot + trailing lerp ring kept consistently across the entire window
 * - Subtle scale feedback on interactive controls/drags without changing cursor identity
 * - Subtle performant golden thread sparkle trail on canvas
 */
export function CustomCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isDraggingGlobal, setIsDraggingGlobal] = useState(false);
  const [visible, setVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') {
      document.body.classList.remove('custom-cursor-active');
      setEnabled(false);
      return;
    }

    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => {
      const ok = mq.matches;
      setEnabled(ok);
      if (ok) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    updateEnabled();
    mq.addEventListener('change', updateEnabled);
    return () => {
      mq.removeEventListener('change', updateEnabled);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastSparkleX = -100;
    let lastSparkleY = -100;
    let rafId = 0;
    const particles: Particle[] = [];

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const checkInteractive = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="button"], [role="slider"], input, select, textarea, label, [data-cursor]'
        )
      );
    };

    const handleDragStateChange = (e: Event) => {
      setIsDraggingGlobal(Boolean((e as CustomEvent<boolean>).detail));
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      setIsInteractive(checkInteractive(e.target));

      const dist = Math.hypot(mouseX - lastSparkleX, mouseY - lastSparkleY);
      if (dist > 14 && particles.length < 28) {
        lastSparkleX = mouseX;
        lastSparkleY = mouseY;
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 6,
          y: mouseY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35 + 0.15,
          alpha: 0.55,
          size: Math.random() * 1.6 + 0.9,
        });
      }
    };

    const onMouseLeave = () => {
      if (document.body.dataset.dragging !== 'true') {
        setVisible(false);
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.022;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(201, 162, 77, ${p.alpha})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('boutique-drag-change', handleDragStateChange);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('boutique-drag-change', handleDragStateChange);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90]"
      />
      {/* Trailing Gold Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[98] rounded-full border transition-[width,height,background-color,border-color,opacity] duration-150 ease-out will-change-transform ${
          !visible && !isDraggingGlobal ? 'opacity-0' : 'opacity-100'
        } ${
          isDraggingGlobal
            ? 'h-11 w-11 border-[#DFC075] bg-[#C9A24D]/15'
            : isInteractive
              ? 'h-10 w-10 border-[#C9A24D] bg-[#C9A24D]/15'
              : 'h-9 w-9 border-[#C9A24D]/75 bg-transparent'
        }`}
      />
      {/* Primary Gold Dot (always visible across entire window) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[99] rounded-full bg-[#C9A24D] shadow-[0_0_8px_rgba(201,162,77,0.45)] transition-[width,height,background-color,opacity] duration-150 will-change-transform ${
          !visible && !isDraggingGlobal ? 'opacity-0' : 'opacity-100'
        } ${isInteractive || isDraggingGlobal ? 'h-2.5 w-2.5 bg-[#DFC075]' : 'h-2 w-2'}`}
      />
    </>
  );
}
