import { colourVar } from '@/components/charts/Charts';
import DataIcon from '@/components/ui/DataIcon';
import SectionLabel from '@/components/ui/SectionLabel';
import type { SystemsContent } from '@/types/content';
import styles from './Systems.module.css';

/** "03 / Connected Systems": the source systems of each domain in a ruled grid. */
export default function Systems({ content }: { content: SystemsContent }) {
  return (
    <section id="systems" className={styles.section} aria-labelledby="systems-title">
      <div className={`container ${styles.heading}`}>
        <SectionLabel>{content.label}</SectionLabel>
        <div className={styles.headRow}>
          <h2 id="systems-title" className={styles.title}>
            {content.titleThin}
            <br />
            <strong>{content.titleBold}</strong>
          </h2>
          <p className={styles.intro}>{content.intro}</p>
        </div>
      </div>

      <div className="container">
        <ol className={styles.grid}>
          {content.groups.map((group, i) => (
            <li key={group.domain} className={styles.cell} style={colourVar(group.colour)}>
              <div className={styles.cellHead}>
                <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                <span className="status" data-status={group.status}>
                  {group.status}
                </span>
              </div>
              <DataIcon name="database" size={22} className={styles.icon} />
              <h3 className={styles.name}>{group.domain}</h3>
              <ul className={styles.systems}>
                {group.systems.map((system) => (
                  <li key={system.name}>
                    <span className={styles.systemName}>{system.name}</span>
                    <span className={styles.access}>
                      {system.access.map((method) => (
                        <span key={method}>{method}</span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
