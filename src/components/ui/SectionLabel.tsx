import styles from './SectionLabel.module.css';

interface SectionLabelProps {
  children: string;
  /** Show the short rule after the label. */
  rule?: boolean;
}

/** The small numbered mono label that opens each section, e.g. "01 / System Architecture". */
export default function SectionLabel({ children, rule = true }: SectionLabelProps) {
  return (
    <div className={styles.row}>
      <span className="label">{children}</span>
      {rule && (
        <span className={styles.rule} aria-hidden="true">
          <span className={styles.fill} />
        </span>
      )}
    </div>
  );
}
