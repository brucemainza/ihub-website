'use client';

import { useEffect, useState } from 'react';
import type { DomainColour } from '@/types/content';
import styles from './Hero.module.css';

interface RotatingWordProps {
  words: { text: string; colour: DomainColour }[];
  /** Milliseconds each word stays. */
  interval?: number;
}

/**
 * The hero's first line: each domain's word slides up out of a mask and the next rises
 * in its place, in its own colour. The heading search engines read is static (see Hero);
 * this is the visual layer, hidden from assistive technology. It stays on the first word
 * for visitors who prefer less motion.
 */
export default function RotatingWord({ words, interval = 2600 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const start = () => {
      timer = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    };
    const pause = () => (document.hidden ? window.clearInterval(timer) : start());
    const delay = window.setTimeout(start, 2200);
    document.addEventListener('visibilitychange', pause);
    return () => {
      window.clearTimeout(delay);
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [words.length, interval]);

  return (
    <span className={styles.rotator}>
      {/* The widest word holds the line's width so the layout never jumps. */}
      <span className={styles.rotatorSizer}>{words.reduce((a, b) => (b.text.length > a.text.length ? b : a)).text}</span>
      {words.map((word, i) => (
        <span
          key={word.text}
          className={styles.rotatorWord}
          data-state={i === index ? 'in' : i === (index - 1 + words.length) % words.length ? 'out' : 'idle'}
          style={{ color: `var(--c-${word.colour})` }}
        >
          {word.text}
        </span>
      ))}
    </span>
  );
}
