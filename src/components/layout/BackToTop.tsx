'use client';

import ArrowIcon from '@/components/ui/ArrowIcon';

/** Scrolls back to the top, smoothly unless the visitor asked for less motion. */
export default function BackToTop({ className }: { className?: string }) {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <button type="button" className={className} onClick={toTop}>
      <span>Top</span>
      <ArrowIcon direction="up" size={10} />
    </button>
  );
}
