import type { CSSProperties } from 'react';
import type { DomainColour } from '@/types/content';
import styles from './PageLoader.module.css';

const BARS: DomainColour[] = ['research', 'students', 'staff', 'learning', 'reporting'];

/**
 * The loading screen: five domain-coloured bars rising in turn under a trend line that draws
 * itself. Pure CSS, so it needs no JavaScript and clears itself after a moment; the page is
 * already in the HTML underneath, for visitors and search engines alike.
 */
export default function PageLoader() {
  return (
    <div className={styles.loader} aria-hidden="true">
      <div className={styles.chart}>
        <div className={styles.bars}>
          {BARS.map((colour, i) => (
            <span key={colour} style={{ '--c': `var(--c-${colour})`, '--i': i } as CSSProperties} />
          ))}
        </div>
        <svg className={styles.line} viewBox="0 0 100 40" preserveAspectRatio="none">
          <path d="M4 34 L27 27 L50 21 L73 12 L96 5" pathLength={1} />
        </svg>
      </div>
      <span className={styles.label}>IDA · loading data</span>
    </div>
  );
}
