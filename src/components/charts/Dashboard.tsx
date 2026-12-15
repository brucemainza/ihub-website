import DataIcon from '@/components/ui/DataIcon';
import type { DashboardSpec } from '@/types/content';
import { Chart, chartIcon, colourVar, Sparkline } from './Charts';
import styles from './Dashboard.module.css';

interface DashboardProps {
  spec: DashboardSpec;
  /** `hero`: the tilted panel on wide screens; `compact`: figures and one chart, for phones; `page`: flat, in a domain page. */
  variant?: 'hero' | 'compact' | 'page';
  className?: string;
}

/**
 * A dashboard illustration: a window bar, three headline figures with sparklines, and a
 * grid of charts. Drawn on the server; it says on screen that its figures are illustrative.
 */
export default function Dashboard({ spec, variant = 'page', className }: DashboardProps) {
  return (
    <figure className={`${styles.frame} ${className ?? ''}`} data-variant={variant}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.title}>
          <DataIcon name="table" size={12} />
          IDA · {spec.title}
        </span>
        <span className={styles.tag}>Illustrative data</span>
      </div>

      <div className={styles.kpis}>
        {spec.kpis.map((kpi) => (
          <div key={kpi.label} className={styles.kpi} style={colourVar(kpi.colour)}>
            <span className={styles.kpiLabel}>{kpi.label}</span>
            <span className={styles.kpiValue}>{kpi.value}</span>
            <Sparkline values={kpi.trend} />
          </div>
        ))}
      </div>

      <div className={styles.panels}>
        {spec.panels.map(({ spec: chart, colour }, i) => (
          <section key={`${chart.title}-${i}`} className={styles.panel} data-kind={chart.kind} style={colourVar(colour)}>
            <header className={styles.panelHead}>
              <DataIcon name={chartIcon[chart.kind]} size={12} className={styles.panelIcon} />
              <h4>{chart.title}</h4>
            </header>
            <Chart spec={chart} wide={i === 2} />
          </section>
        ))}
      </div>
      <figcaption className="sr-only">{`${spec.title} dashboard illustration with illustrative figures.`}</figcaption>
    </figure>
  );
}
