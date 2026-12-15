'use client';

import { type ReactNode, useCallback, useEffect, useRef } from 'react';
import { prefersReducedMotion, useScrollProgress } from '@/hooks/useScrollProgress';
import styles from './Domains.module.css';

const PIN_QUERY = '(min-width: 1024px)';

/** Scroll distance per pixel of sideways travel: a little more than one, so the cards read calmly. */
const SCROLL_PER_TRAVEL = 1.15;
/** How far the rail closes the gap to its target each frame; lower is softer. */
const EASE = 0.12;

/**
 * On wide screens the section pins and its cards travel sideways as the page scrolls down.
 * The rail starts with the first card centred and ends with the last. Scrolling sets a
 * target and the rail eases towards it every frame, so wheel steps become one smooth glide.
 * The card in the middle grows to full size and the others ease back, so the one being read
 * always stands forward. Narrow screens, and visitors who prefer less
 * motion, get a vertical stack (where CSS grows each card as it reaches the middle).
 */
export default function DomainRail({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const travel = useRef(0);
  const target = useRef(0);
  const current = useRef(0);
  const frame = useRef(0);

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
      // From the first card's centre to the last card's: one rest per card, centred.
      const cards = row.querySelectorAll<HTMLElement>('[data-card]');
      const first = cards[0];
      const last = cards[cards.length - 1];
      travel.current = first && last ? Math.max(0, last.offsetLeft - first.offsetLeft) : 0;
      root.style.height = `${window.innerHeight + travel.current * SCROLL_PER_TRAVEL}px`;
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

  /** Places the rail at `offset` and sizes each card by its distance from the middle. */
  const paint = useCallback((offset: number) => {
    const row = track.current;
    if (!row) return;
    row.style.transform = `translate3d(${-offset}px, 0, 0)`;
    const middle = window.innerWidth / 2;
    // Within `hold` of the middle a card is at full size; it eases back over `reach` beyond.
    const hold = window.innerWidth * 0.1;
    const reach = window.innerWidth * 0.5;
    let nearest: HTMLElement | null = null;
    let best = Infinity;
    row.querySelectorAll<HTMLElement>('[data-card]').forEach((card) => {
      // Layout position, unaffected by the card's own scale.
      const centre = card.offsetLeft + card.offsetWidth / 2 - offset;
      const distance = Math.abs(centre - middle);
      const focus = 1 - Math.min(1, Math.max(0, distance - hold) / reach);
      card.style.transform = `scale(${(0.82 + 0.18 * focus).toFixed(4)})`;
      card.style.opacity = (0.5 + 0.5 * focus).toFixed(3);
      if (distance < best) {
        best = distance;
        nearest = card;
      }
      card.removeAttribute('data-active');
    });
    (nearest as HTMLElement | null)?.setAttribute('data-active', 'true');
  }, []);

  /** One animation frame: close part of the gap to the target, and keep going until settled. */
  const glide = useCallback(() => {
    const gap = target.current - current.current;
    current.current = Math.abs(gap) < 0.5 ? target.current : current.current + gap * EASE;
    paint(current.current);
    frame.current = current.current === target.current ? 0 : requestAnimationFrame(glide);
  }, [paint]);

  const move = useCallback(
    (progress: number) => {
      if (!travel.current) return;
      target.current = progress * travel.current;
      if (!frame.current) frame.current = requestAnimationFrame(glide);
    },
    [glide],
  );

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  useScrollProgress(section, move, PIN_QUERY);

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
