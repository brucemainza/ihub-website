import Dashboard from '@/components/charts/Dashboard';
import { colourVar } from '@/components/charts/Charts';
import { domainIcon } from '@/components/charts/chartIcon';
import Faq from '@/components/sections/Faq';
import ArrowIcon from '@/components/ui/ArrowIcon';
import DataIcon, { type DataIconName } from '@/components/ui/DataIcon';
import OutlineButton from '@/components/ui/OutlineButton';
import SectionLabel from '@/components/ui/SectionLabel';
import type { Domain, DomainItem, NavLink } from '@/types/content';
import styles from './DomainPage.module.css';

interface DomainPageProps {
  domain: Domain;
  index: number;
  others: Domain[];
  action: NavLink;
}

/** Icons for the "What it shows" cells, cycled in a fixed order. */
const METRIC_ICONS: DataIconName[] = ['line', 'donut', 'bars', 'columns', 'table', 'filter'];

function Section({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  const id = title.toLowerCase().replace(/\W+/g, '-');
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className="container">
        <SectionLabel>{label}</SectionLabel>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function ItemGrid({ items, icon }: { items: DomainItem[]; icon: (i: number) => DataIconName }) {
  return (
    <ul className={styles.grid}>
      {items.map((item, i) => (
        <li key={item.name} className={styles.cell}>
          <div className={styles.cellHead}>
            <DataIcon name={icon(i)} size={18} className={styles.icon} />
            {item.status && (
              <span className="status" data-status={item.status}>
                {item.status}
              </span>
            )}
          </div>
          <h3 className={styles.cellTitle}>{item.name}</h3>
          <p className={styles.cellText}>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** A full page for one data domain, built entirely from its content entry. */
export default function DomainPage({ domain, index, others, action }: DomainPageProps) {
  const number = String(index + 1).padStart(2, '0');
  return (
    <div style={colourVar(domain.colour)}>
      <section className={styles.hero} aria-labelledby="domain-title">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <ol>
                <li>
                  <a href="/">IDA</a>
                </li>
                <li>
                  <a href="/#domains">Data domains</a>
                </li>
                <li aria-current="page">{domain.name}</li>
              </ol>
            </nav>
            <div className={styles.meta}>
              <span className="label">{`${number} / Data Domain`}</span>
              <DataIcon name={domainIcon(domain)} size={16} className={styles.icon} />
              <span className="status" data-status={domain.status}>
                {domain.status}
              </span>
            </div>
            <h1 id="domain-title" className={styles.title}>
              <span className={styles.mask}>
                <span className={styles.thin}>{domain.titleThin}</span>
              </span>
              <span className={styles.mask}>
                <span className={styles.bold}>{domain.titleBold}</span>
              </span>
            </h1>
            <p className={styles.intro}>{domain.intro}</p>
            <div className={styles.actions}>
              <OutlineButton link={{ ...action, label: 'Request a demo' }} />
              <a href="/#domains" className={styles.back}>
                <ArrowIcon direction="left" size={10} />
                All domains
              </a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <Dashboard spec={domain.dashboard} />
          </div>
        </div>
      </section>

      <Section label="01 / What it shows" title="Measures and views.">
        <ItemGrid items={domain.metrics} icon={(i) => METRIC_ICONS[i % METRIC_ICONS.length]} />
      </Section>

      <Section label="02 / Data it draws on" title="Source systems.">
        <ul className={styles.rows}>
          {domain.sources.map((source, i) => (
            <li key={`${source.name}-${i}`} className={styles.row}>
              <DataIcon name="database" size={18} className={styles.icon} />
              <span className={styles.rowName}>{source.name}</span>
              <span className={styles.rowTags}>
                {source.access.map((method) => (
                  <span key={method}>{method}</span>
                ))}
              </span>
              <span className="status" data-status={source.status}>
                {source.status}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section label="03 / Who sees what" title="Access by role.">
        <ItemGrid items={domain.access} icon={() => 'shield'} />
      </Section>

      <Faq id="domain-faq" titleThin={domain.titleThin} titleBold="Questions." items={domain.faq} />

      <Section label="05 / Other domains" title="Across the institution.">
        <ul className={styles.others}>
          {others.map((other) => (
            <li key={other.slug}>
              <a href={`/${other.slug}`} className={styles.other} style={colourVar(other.colour)}>
                <DataIcon name={domainIcon(other)} size={18} className={styles.otherIcon} />
                <span className={styles.otherName}>{other.name}</span>
                <span className="status" data-status={other.status}>
                  {other.status}
                </span>
                <ArrowIcon size={12} className={styles.otherArrow} />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
