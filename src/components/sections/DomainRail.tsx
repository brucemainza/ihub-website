'use client';

import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion, useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './Domains.module.css';

const PIN_QUERY = '(min-width: 1024px)';

/**
 * On wide screens the section pins and its cards travel sideways as the page scrolls down.
 * The card nearest the middle of the screen grows to full size and the others ease back, so
 * the one being read always stands forward. Narrow screens, and visitors who prefer less
 * motion, get a vertical stack (where CSS grows each card as it reaches the middle).
 */
export default function DomainRail({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useRef(0);

  useEffect(() => {
    const root = section.current;
    const row = track.current;
    if (!root || !row || prefersReducedMotion()) return;
    const media = window.matchMedia(PIN_QUERY);
    const measure = () => {
      if (!media.matches) {
        root.style.height = '';
        root.removeAttribute('data-pinned');
        row.style.transform = '';
        row.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
          card.style.transform = '';
          card.style.opacity = '';
        });
        travel.current = 0;
        return;
      }
      root.setAttribute('data-pinned', 'true');
      travel.current = Math.max(0, row.scrollWidth - row.clientWidth);
      root.style.height = `${window.innerHeight + travel.current}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    media.addEventListener('change', measure);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', measure);
    };
  }, []);

  const move = useCallback((progress: number) => {
    const row = track.current;
    if (!row || !travel.current) return;
    row.style.transform = `translate3d(${-progress * travel.current}px, 0, 0)`;
    const middle = window.innerWidth / 2;
    // Within `hold` of the middle a card is at full size; it eases back over `reach` beyond.
    const hold = window.innerWidth * 0.12;
    const reach = window.innerWidth * 0.5;
    let nearest: HTMLElement | null = null;
    let best = Infinity;
    row.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
      // Layout position, unaffected by the card's own scale.
      const centre = card.offsetLeft + card.offsetWidth / 2 - progress * travel.current;
      const distance = Math.abs(centre - middle);
      const focus = 1 - Math.min(1, Math.max(0, distance - hold) / reach);
      card.style.transform = `scale(${(0.82 + 0.18 * focus).toFixed(3)})`;
      card.style.opacity = (0.5 + 0.5 * focus).toFixed(3);
      if (distance < best) {
        best = distance;
        nearest = card;
      }
      card.removeAttribute('data-active');
    });
    (nearest as HTMLElement | null)?.setAttribute('data-active', 'true');
  }, []);

  useScrollProgress(section, move);

  return (
    <div ref={section} className={styles.pin}>
      <div className={styles.sticky}>
        {heading}
        <div className={styles.viewport}>
          <div ref={track} className={`container ${styles.track}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
