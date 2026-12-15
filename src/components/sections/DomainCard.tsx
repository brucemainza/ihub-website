import { Chart, colourVar } from '@/components/charts/Charts';
import { domainIcon } from '@/components/charts/chartIcon';
import ArrowIcon from '@/components/ui/ArrowIcon';
import DataIcon from '@/components/ui/DataIcon';
import type { Domain } from '@/types/content';
import styles from './Domains.module.css';

interface DomainCardProps {
  domain: Domain;
  index: number;
}

/** Outlined text that fills solid when the card is hovered, focused or active in the rail. */
function FillText({ text, className }: { text: string; className: string }) {
  return (
    <span className={className}>
      <span className={styles.ghost} aria-hidden="true">
        {text}
      </span>
      <span className={styles.solid}>{text}</span>
    </span>
  );
}

/** One data domain: its colour, status, a small live chart and a link to its page. */
export default function DomainCard({ domain, index }: DomainCardProps) {
  const number = String(index + 1).padStart(2, '0');
  return (
    <a href={`/${domain.slug}`} className={styles.card} style={colourVar(domain.colour)} data-card>
      <div className={styles.cardInner}>
        <div className={styles.cardTop}>
          <span className={styles.cardMeta}>
            <span className={styles.cardIndex} aria-hidden="true">
              {number}
            </span>
            <DataIcon name={domainIcon(domain)} size={14} className={styles.cardIcon} />
            <span className="status" data-status={domain.status}>
              {domain.status}
            </span>
          </span>
          <ul className={styles.tags} aria-label="Includes">
            {domain.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>

        <div className={styles.cardChart} aria-hidden="true">
          <span className={styles.cardChartTitle}>{domain.card.title}</span>
          <Chart spec={domain.card} compact />
        </div>

        <div className={styles.cardBody}>
          <h3>
            <FillText text={domain.name} className={styles.cardTitle} />
          </h3>
          <p className={styles.cardText}>{domain.summary}</p>
        </div>
        <span className={styles.explore} aria-hidden="true">
          Explore
          <ArrowIcon size={10} />
        </span>
        <span className={styles.bigNumber} aria-hidden="true">
          <span className={styles.ghost}>{number}</span>
          <span className={styles.solid}>{number}</span>
        </span>
      </div>
    </a>
  );
}
