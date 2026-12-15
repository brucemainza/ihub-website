/**
 * The chart kit. Every chart is plain SVG or HTML drawn on the server, so it costs no
 * JavaScript. Marks follow one spec: 2px lines, 4px rounded data ends on the baseline,
 * 2px surface gaps, a recessive grid, text in text colours, and a hover title on every mark.
 * Colour arrives as the CSS variable `--c`, set by the caller from the domain.
 */
import type { CSSProperties } from 'react';
import type { AreaSpec, BarSpec, ChartSpec, ColumnSpec, DomainColour, DonutSpec, HeatSpec, StepSpec } from '@/types/content';
import styles from './Charts.module.css';

const format = new Intl.NumberFormat('en-GB');

export const colourVar = (colour: DomainColour): CSSProperties => ({ '--c': `var(--c-${colour})` }) as CSSProperties;

/** A path for a column whose top corners are rounded and whose foot sits on the baseline. */
function columnPath(x: number, y: number, width: number, height: number, radius = 4): string {
  const r = Math.min(radius, width / 2, height);
  return `M${x},${y + height}V${y + r}Q${x},${y} ${x + r},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height}Z`;
}

function AreaChart({ spec, compact, wide }: { spec: AreaSpec; compact?: boolean; wide?: boolean }) {
  const W = wide ? 640 : 320;
  const H = compact ? 96 : 140;
  const pad = { top: 14, right: 40, bottom: compact ? 4 : 20, left: 4 };
  const max = Math.max(...spec.values) * 1.1;
  const x = (i: number) => pad.left + (i / (spec.values.length - 1)) * (W - pad.left - pad.right);
  const y = (v: number) => pad.top + (1 - v / max) * (H - pad.top - pad.bottom);
  const points = spec.values.map((v, i) => `${x(i)},${y(v)}`);
  const line = `M${points.join('L')}`;
  const area = `${line}L${x(spec.values.length - 1)},${H - pad.bottom}L${x(0)},${H - pad.bottom}Z`;
  const last = spec.values.length - 1;
  const gradient = `area-${spec.title.replace(/\W/g, '')}-${compact ? 'c' : 'f'}`;

  return (
    <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${spec.title}: ${spec.labels[0]} to ${spec.labels[last]}`}>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--c)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--c)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} className={styles.grid} x1={pad.left} x2={W - pad.right} y1={pad.top + f * (H - pad.top - pad.bottom)} y2={pad.top + f * (H - pad.top - pad.bottom)} />
      ))}
      <line className={styles.axis} x1={pad.left} x2={W - pad.right} y1={H - pad.bottom} y2={H - pad.bottom} />
      <path className={styles.areaFill} d={area} fill={`url(#${gradient})`} />
      <path className={styles.line} d={line} pathLength={1} />
      <circle className={styles.endPoint} cx={x(last)} cy={y(spec.values[last])} r={4} />
      <text className={styles.directLabel} x={x(last) + 8} y={y(spec.values[last]) + 3.5}>
        {format.format(spec.values[last])}
      </text>
      {!compact && (
        <>
          <text className={styles.tick} x={x(0)} y={H - 5}>
            {spec.labels[0]}
          </text>
          <text className={styles.tick} x={x(last)} y={H - 5} textAnchor="end">
            {spec.labels[last]}
          </text>
        </>
      )}
      {spec.values.map((v, i) => (
        <g key={i} className={styles.hit}>
          <title>{`${spec.labels[i]}: ${format.format(v)}${spec.unit ?? ''}`}</title>
          <rect x={x(i) - 10} y={pad.top} width={20} height={H - pad.top - pad.bottom} fill="transparent" />
          <circle cx={x(i)} cy={y(v)} r={4} />
        </g>
      ))}
    </svg>
  );
}

function ColumnChart({ spec, compact, wide }: { spec: ColumnSpec; compact?: boolean; wide?: boolean }) {
  const W = wide ? 640 : 320;
  const H = compact ? 96 : 140;
  const pad = { top: 10, bottom: compact ? 4 : 20 };
  const max = Math.max(...spec.values) * 1.08;
  const slot = W / spec.values.length;
  const width = Math.min(28, slot - 2);
  const plot = H - pad.top - pad.bottom;
  return (
    <svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${spec.title} by ${spec.labels.join(', ')}`}>
      {[0.33, 0.66].map((f) => (
        <line key={f} className={styles.grid} x1={0} x2={W} y1={pad.top + f * plot} y2={pad.top + f * plot} />
      ))}
      <line className={styles.axis} x1={0} x2={W} y1={H - pad.bottom} y2={H - pad.bottom} />
      {spec.values.map((v, i) => {
        const h = (v / max) * plot;
        const cx = i * slot + slot / 2;
        return (
          <g key={spec.labels[i]} className={styles.columnGroup}>
            <title>{`${spec.labels[i]}: ${format.format(v)}${spec.unit ?? ''}`}</title>
            <rect x={i * slot} y={pad.top} width={slot} height={plot} fill="transparent" />
            <path className={styles.column} style={{ animationDelay: `${i * 60}ms` }} d={columnPath(cx - width / 2, H - pad.bottom - h, width, h)} />
            {!compact && (
              <text className={styles.tick} x={cx} y={H - 5} textAnchor="middle">
                {spec.labels[i]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function BarList({ spec }: { spec: BarSpec }) {
  const max = Math.max(...spec.items.map((item) => item.value));
  return (
    <ul className={styles.barList} aria-label={spec.title}>
      {spec.items.map((item, i) => (
        <li key={item.label} title={`${item.label}: ${format.format(item.value)}${spec.unit ?? ''}`}>
          <span className={styles.barLabel}>{item.label}</span>
          <span className={styles.barTrack}>
            <span className={styles.bar} style={{ width: `${(item.value / max) * 100}%`, animationDelay: `${i * 70}ms` }} />
          </span>
          <span className={styles.barValue}>{format.format(item.value)}</span>
        </li>
      ))}
    </ul>
  );
}

function Donut({ spec }: { spec: DonutSpec }) {
  const r = 38;
  const circumference = 2 * Math.PI * r;
  return (
    <div className={styles.donut}>
      <svg viewBox="0 0 100 100" role="img" aria-label={`${spec.title}: ${spec.value}%`}>
        <title>{`${spec.label}: ${spec.value}%`}</title>
        <circle className={styles.donutTrack} cx="50" cy="50" r={r} />
        <circle
          className={styles.donutArc}
          cx="50"
          cy="50"
          r={r}
          strokeDasharray={`${(spec.value / 100) * circumference} ${circumference}`}
          transform="rotate(-90 50 50)"
        />
        <text className={styles.donutValue} x="50" y="54" textAnchor="middle">
          {spec.value}%
        </text>
      </svg>
      <span className={styles.donutLabel}>{spec.label}</span>
    </div>
  );
}

function Heat({ spec }: { spec: HeatSpec }) {
  return (
    <div className={styles.heat} role="img" aria-label={`${spec.title}: ${spec.rows.length} rows by ${spec.columns.length} columns`}>
      <div className={styles.heatGrid}>
        {spec.rows.map((row, r) => (
          <div key={row} className={styles.heatRow}>
            <span className={styles.heatRowLabel}>{row}</span>
            {spec.values[r].map((v, c) => (
              <span
                key={c}
                className={styles.heatCell}
                style={{ opacity: 0.12 + v * 0.88, animationDelay: `${(r * spec.columns.length + c) * 12}ms` }}
                title={`${row}, ${spec.columns[c]}: ${Math.round(v * 100)}% of peak`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className={styles.heatLegend} aria-hidden="true">
        <span>Less</span>
        <span className={styles.heatRamp} />
        <span>More</span>
      </div>
    </div>
  );
}

function Steps({ spec }: { spec: StepSpec }) {
  const total = spec.items.reduce((sum, item) => sum + item.value, 0);
  const shades = [0.4, 0.7, 1];
  return (
    <div className={styles.steps}>
      <div className={styles.stepBar} role="img" aria-label={`${spec.title}: ${spec.items.map((i) => `${i.label} ${i.value}`).join(', ')}`}>
        {spec.items.map((item, i) => (
          <span
            key={item.label}
            className={styles.stepSegment}
            style={{ flexGrow: item.value, opacity: shades[i] ?? 1, animationDelay: `${i * 120}ms` }}
            title={`${item.label}: ${item.value}`}
          />
        ))}
      </div>
      <ul className={styles.stepLegend}>
        {spec.items.map((item, i) => (
          <li key={item.label}>
            <i style={{ opacity: shades[i] ?? 1 }} />
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <em>{Math.round((item.value / total) * 100)}%</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Draws any chart spec. A new chart kind adds one entry here, nothing else changes. */
export function Chart({ spec, compact = false, wide = false }: { spec: ChartSpec; compact?: boolean; wide?: boolean }) {
  switch (spec.kind) {
    case 'area':
      return <AreaChart spec={spec} compact={compact} wide={wide} />;
    case 'columns':
      return <ColumnChart spec={spec} compact={compact} wide={wide} />;
    case 'bars':
      return <BarList spec={spec} />;
    case 'donut':
      return <Donut spec={spec} />;
    case 'heat':
      return <Heat spec={spec} />;
    case 'steps':
      return <Steps spec={spec} />;
  }
}

export { chartIcon } from './chartIcon';

export function Sparkline({ values }: { values: number[] }) {
  const W = 80;
  const H = 24;
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * W},${H - 3 - ((v - min) / span) * (H - 6)}`);
  return (
    <svg className={styles.spark} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <path d={`M${pts.join('L')}`} pathLength={1} />
    </svg>
  );
}
