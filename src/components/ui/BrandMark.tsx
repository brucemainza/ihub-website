import styles from './BrandMark.module.css';

interface BrandMarkProps {
  /** The mark alone, without the word. */
  compact?: boolean;
}

/**
 * The IDA mark: four rising columns, one per data domain colour, with a trend line
 * through them, inside a hairline frame. The word sits beside it, letter-spaced.
 */
export default function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className={styles.lockup}>
      <svg className={styles.mark} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="6" y="18" width="4" height="8" fill="var(--c-research)" />
        <rect x="12" y="14" width="4" height="12" fill="var(--c-students)" />
        <rect x="18" y="10" width="4" height="16" fill="var(--c-staff)" />
        <rect x="24" y="6" width="3" height="20" fill="var(--c-learning)" />
        <path d="M5 15l6-4 6 2 10-8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="27" cy="5" r="1.75" fill="currentColor" />
      </svg>
      {!compact && (
        <span className={styles.word} aria-hidden="true">
          <span className={styles.name}>IDA</span>
          <span className={styles.descriptor}>iHub Dynamic Analytics</span>
        </span>
      )}
    </span>
  );
}
