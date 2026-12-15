'use client';

import { type RefObject, useEffect, useRef } from 'react';

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** True when the visitor asked for less motion. */
export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reports how far the page has scrolled through a tall element: 0 when its top meets the
 * top of the viewport, 1 when its bottom meets the bottom. The callback writes styles
 * directly, so scrolling never re-renders React. One listener, throttled to animation frames.
 */
export function useScrollProgress(target: RefObject<HTMLElement | null>, onProgress: (progress: number) => void): void {
  const callback = useRef(onProgress);
  callback.current = onProgress;

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    if (prefersReducedMotion()) {
      callback.current(1);
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      callback.current(travel > 0 ? clamp(-box.top / travel) : box.top <= 0 ? 1 : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [target]);
}
