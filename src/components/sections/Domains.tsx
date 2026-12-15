import type { Domain, DomainsContent } from '@/types/content';
import DomainCard from './DomainCard';
import DomainRail from './DomainRail';
import styles from './Domains.module.css';

interface DomainsProps {
  content: DomainsContent;
  domains: Domain[];
}

/** "02 / Data Domains": one card per domain, in a pinned sideways rail on desktop. */
export default function Domains({ content, domains }: DomainsProps) {
  const heading = (
    <div className={`container ${styles.heading}`}>
      <h2 id="domains-title" className={styles.title}>
        {content.titleThin}
        <br />
        <strong>{content.titleBold}</strong>
      </h2>
    </div>
  );

  return (
    <section id="domains" className={styles.section} aria-labelledby="domains-title">
      <DomainRail heading={heading}>
        {domains.map((domain, i) => (
          <DomainCard key={domain.slug} domain={domain} index={i} />
        ))}
      </DomainRail>
    </section>
  );
}
