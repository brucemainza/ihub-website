'use client';

import { useCallback, useRef } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import type { ManifestoContent, Word } from '@/types/content';
import styles from './Manifesto.module.css';

function Words({ words, filled }: { words: Word[]; filled: boolean }) {
  return words.map((word, i) => (
    <span key={i} className={`${styles.word} ${word.strong ? styles.strong : styles.thin}`} data-filled={filled}>
      {word.text}
    </span>
  ));
}

/**
 * A tall section whose statement stays pinned while the visitor scrolls. Each line fills
 * from outline to solid in turn. Progress is written to CSS variables, so React renders once.
 */
export default function Manifesto({ content }: { content: ManifestoContent }) {
  const section = useRef<HTMLElement>(null);
  const lines = useRef<(HTMLSpanElement | null)[]>([]);

  const paint = useCallback(
    (progress: number) => {
      const reveal = Math.min(1, progress / 0.85);
      const count = content.lines.length;
      lines.current.forEach((line, i) => {
        const local = Math.min(1, Math.max(0, reveal * count - i));
        line?.style.setProperty('--x', `${-12 + local * 124}%`);
      });
    },
    [content.lines.length],
  );

  // Phones get a lighter CSS reveal instead (see Manifesto.module.css), so no scroll work there.
  useScrollProgress(section, paint, '(min-width: 768px)');

  const sentence = content.lines.map((words) => words.map((w) => w.text).join(' ')).join(' ');

  return (
    <section ref={section} className={styles.manifesto} aria-label={content.label}>
      <div className={styles.sticky}>
        <div className={`container ${styles.inner}`}>
          <p className={styles.statement}>
            <span className="sr-only">{sentence}</span>
            {content.lines.map((words, i) => (
              <span key={i} className={styles.line} aria-hidden="true">
                <span className={styles.outline}>
                  <Words words={words} filled={false} />
                </span>
                <span
                  className={styles.fill}
                  ref={(el) => {
                    lines.current[i] = el;
                  }}
                >
                  <Words words={words} filled />
                </span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
