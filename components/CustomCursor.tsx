'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const desktopWidth = window.innerWidth >= 1024;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!finePointer || !desktopWidth || reducedMotion) {
      return;
    }

    setEnabled(true);

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      setHasMoved(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTrigger = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"]');

      if (cursorTrigger) {
        setCursorLabel(cursorTrigger.getAttribute('data-cursor'));
        setIsPointerHover(true);
      } else if (interactive) {
        setCursorLabel(null);
        setIsPointerHover(true);
      } else {
        setCursorLabel(null);
        setIsPointerHover(false);
      }
    };

    const onLeave = () => {
      setHasMoved(false);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#4F6BFF] mix-blend-difference transition-opacity duration-200 ${
          hasMoved ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 flex items-center justify-center ${
          !hasMoved ? 'opacity-0' : 'opacity-100'
        } ${
          cursorLabel
            ? 'w-20 h-20 bg-[#4F6BFF]/90 border-[#4F6BFF] text-white backdrop-blur-sm shadow-lg shadow-[#4F6BFF]/30'
            : isPointerHover
              ? 'w-11 h-11 border-[#4F6BFF]/70 bg-[#4F6BFF]/10'
              : 'w-8 h-8 border-zinc-400/40 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-widest uppercase">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
}
