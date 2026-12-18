import styles from './Partners.module.css';

/** The University of Zambia and Infratel, shown side by side wherever IDA is presented. */
export default function Partners({ label = 'In partnership with', className }: { label?: string; className?: string }) {
  return (
    <div className={`${styles.partners} ${className ?? ''}`}>
      <span className={styles.label}>{label}</span>
      <span className={styles.logos}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, small local files */}
        <img src="/brand/unza.png" alt="University of Zambia" width={179} height={240} className={styles.unza} />
        <i aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, small local files */}
        <img src="/brand/infratel.png" alt="Infratel" width={480} height={291} className={styles.infratel} />
      </span>
    </div>
  );
}
