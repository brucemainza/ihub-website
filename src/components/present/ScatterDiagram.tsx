import type { DiagramKind, ScatterCluster, ScatterSpec } from '@/types/presentation';
import { COLOUR } from './UmlDiagram';
import uml from './UmlDiagram.module.css';
import styles from './ScatterDiagram.module.css';

type Box = { x: number; y: number; w: number; h: number };

const CLOSED_H = 104;

/** Where a cluster sits: a single box while closed, the whole frame once open. */
function closedBox(cluster: ScatterCluster): Box {
  const w = Math.min(cluster.w - 40, 300);
  return { x: cluster.x + (cluster.w - w) / 2, y: cluster.y + (cluster.h - CLOSED_H) / 2, w, h: CLOSED_H };
}

const TAB = 30;
const PAD = 18;

const tabWidth = (cluster: ScatterCluster) => Math.max(150, cluster.title.length * 10.5 + 32);

/** The parts of an open cluster, laid out in a grid inside its frame. */
function partBoxes(cluster: ScatterCluster): Box[] {
  const rows = Math.ceil(cluster.parts.length / cluster.columns);
  const gap = 14;
  const w = (cluster.w - PAD * 2 - gap * (cluster.columns - 1)) / cluster.columns;
  const h = Math.min(86, (cluster.h - TAB - PAD * 2 - gap * (rows - 1)) / rows);
  const top = cluster.y + TAB + (cluster.h - TAB - (rows * h + gap * (rows - 1))) / 2;
  return cluster.parts.map((_, i) => ({
    x: cluster.x + PAD + (i % cluster.columns) * (w + gap),
    y: top + Math.floor(i / cluster.columns) * (h + gap),
    w,
    h,
  }));
}

function Card({ box, title, sub, stereotype, kind }: { box: Box; title: string; sub?: string; stereotype?: string; kind: DiagramKind }) {
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  return (
    <>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="var(--bg)" stroke="var(--rule-20)" />
      <rect x={box.x} y={box.y} width={box.w} height="4" fill={COLOUR[kind]} />
      <text x={cx} textAnchor="middle">
        {stereotype && (
          <tspan x={cx} y={cy - 22} className={styles.stereotype}>
            {`«${stereotype}»`}
          </tspan>
        )}
        <tspan x={cx} y={cy + (stereotype ? 4 : sub ? -2 : 8)} className={styles.title}>
          {title}
        </tspan>
        {sub && (
          <tspan x={cx} y={cy + (stereotype ? 28 : 22)} className={styles.sub}>
            {sub}
          </tspan>
        )}
      </text>
    </>
  );
}

/**
 * The scattered-systems picture. Each group of systems starts as one box; on each step one
 * group opens into a UML package frame showing what it is made of. Dashed lines show that,
 * today, every group is copied into the leaders' reports by hand.
 */
export default function ScatterDiagram({ spec, step }: { spec: ScatterSpec; step: number }) {
  const target = spec.clusters.find((cluster) => cluster.id === spec.target);
  const sources = spec.clusters.filter((cluster) => cluster.id !== spec.target);
  const isOpen = (cluster: ScatterCluster) => step >= cluster.opensAt;
  const area = (cluster: ScatterCluster): Box => (isOpen(cluster) ? cluster : closedBox(cluster));

  return (
    <figure className={uml.figure}>
      <svg className={uml.svg} viewBox={`0 0 ${spec.width} ${spec.height}`} role="img" aria-label="Scattered systems">
        <defs>
          <marker id="scatter-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
            <path d="M0 1L9 5L0 9z" fill={COLOUR.neutral} />
          </marker>
        </defs>

        {target &&
          sources.map((cluster, i) => {
            const a = area(cluster);
            const b = area(target);
            const x1 = a.x + a.w / 2;
            const y1 = a.y + a.h;
            // An open frame has its name tab on the left: land beside it, on the frame's top edge.
            const skip = isOpen(target) ? tabWidth(target) : 0;
            const x2 = b.x + skip + ((b.w - skip) * (i + 1)) / (sources.length + 1);
            const y2 = b.y + (isOpen(target) ? TAB : 0);
            const my = y1 + (y2 - y1) / 2;
            return (
              <path
                key={`${cluster.id}-${isOpen(cluster)}-${isOpen(target)}`}
                d={`M${x1} ${y1}V${my}H${x2}V${y2}`}
                fill="none"
                stroke={COLOUR.neutral}
                strokeWidth="2"
                strokeDasharray="7 6"
                markerEnd="url(#scatter-arrow)"
                className={uml.fadeLine}
                style={{ animationDelay: '0.35s' }}
              />
            );
          })}

        {spec.clusters.map((cluster, ci) => {
          if (!isOpen(cluster)) {
            return (
              <g key={`${cluster.id}-closed`} className={uml.node} style={{ animationDelay: `${0.1 + ci * 0.08}s` }}>
                <Card box={closedBox(cluster)} title={cluster.title} sub={cluster.sub} stereotype={cluster.stereotype} kind={cluster.kind} />
                <text x={closedBox(cluster).x + closedBox(cluster).w - 12} y={closedBox(cluster).y + 24} textAnchor="end" className={styles.more}>
                  {`+${cluster.parts.length}`}
                </text>
              </g>
            );
          }
          const tab = tabWidth(cluster);
          return (
            <g key={`${cluster.id}-open`}>
              <g className={styles.frame}>
                <path
                  d={`M${cluster.x} ${cluster.y}h${tab}v${TAB}H${cluster.x}z`}
                  fill={COLOUR[cluster.kind]}
                  fillOpacity="0.1"
                  stroke={COLOUR[cluster.kind]}
                />
                <rect
                  x={cluster.x}
                  y={cluster.y + TAB}
                  width={cluster.w}
                  height={cluster.h - TAB}
                  fill="color-mix(in srgb, var(--bg) 70%, transparent)"
                  stroke={COLOUR[cluster.kind]}
                  strokeDasharray="6 5"
                />
                <text x={cluster.x + 14} y={cluster.y + 20} className={styles.frameLabel} fill={COLOUR[cluster.kind]}>
                  {cluster.title}
                </text>
              </g>
              {partBoxes(cluster).map((box, i) => {
                const part = cluster.parts[i];
                return (
                  <g key={part.title} className={uml.node} style={{ animationDelay: `${0.25 + i * 0.12}s` }}>
                    <Card box={box} title={part.title} sub={part.sub} kind={part.kind ?? cluster.kind} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>

      {spec.legend && (
        <figcaption className={uml.legend}>
          {spec.legend.map((item) => (
            <span key={item.label}>
              <i style={{ borderColor: COLOUR[item.kind], borderStyle: item.dashed ? 'dashed' : 'solid' }} />
              {item.label}
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
