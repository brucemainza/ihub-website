import type { DiagramEdge, DiagramKind, DiagramNode, DiagramSpec, Side } from '@/types/presentation';
import styles from './UmlDiagram.module.css';

/** The colour of each diagram kind, from the site's design tokens. */
export const COLOUR: Record<DiagramKind, string> = {
  research: 'var(--c-research)',
  students: 'var(--c-students)',
  staff: 'var(--c-staff)',
  learning: 'var(--c-learning)',
  reporting: 'var(--c-reporting)',
  ink: 'var(--ink)',
  neutral: 'var(--control)',
};

const KINDS = Object.keys(COLOUR) as DiagramKind[];

type Point = [number, number];

/** The point on a box's side where a line meets it. */
function anchor(node: DiagramNode, side: Side, at = 0.5): Point {
  switch (side) {
    case 'top':
      return [node.x + node.w * at, node.y];
    case 'bottom':
      return [node.x + node.w * at, node.y + node.h];
    case 'left':
      return [node.x, node.y + node.h * at];
    case 'right':
      return [node.x + node.w, node.y + node.h * at];
  }
}

/** Which sides face each other, from where the two boxes sit. */
function facingSides(a: DiagramNode, b: DiagramNode): [Side, Side] {
  if (b.x >= a.x + a.w) return ['right', 'left'];
  if (b.x + b.w <= a.x) return ['left', 'right'];
  if (b.y >= a.y + a.h) return ['bottom', 'top'];
  return ['top', 'bottom'];
}

const horizontal = (side: Side) => side === 'left' || side === 'right';

/** A right-angled path between two boxes: straight lines only, as in PlantUML's ortho mode. */
function route(edge: DiagramEdge, a: DiagramNode, b: DiagramNode): { d: string; mid: Point } {
  const [autoFrom, autoTo] = facingSides(a, b);
  const fromSide = edge.fromSide ?? autoFrom;
  const toSide = edge.toSide ?? autoTo;
  const [x1, y1] = anchor(a, fromSide, edge.fromAt);
  const [x2, y2] = anchor(b, toSide, edge.toAt);
  const t = edge.bend ?? 0.5;
  if (horizontal(fromSide) && horizontal(toSide)) {
    const mx = x1 + (x2 - x1) * t;
    return { d: `M${x1} ${y1}H${mx}V${y2}H${x2}`, mid: [mx, (y1 + y2) / 2] };
  }
  if (!horizontal(fromSide) && !horizontal(toSide)) {
    const my = y1 + (y2 - y1) * t;
    return { d: `M${x1} ${y1}V${my}H${x2}V${y2}`, mid: [(x1 + x2) / 2, my] };
  }
  if (horizontal(fromSide)) return { d: `M${x1} ${y1}H${x2}V${y2}`, mid: [x2, y1] };
  return { d: `M${x1} ${y1}V${y2}H${x2}`, mid: [x1, y2] };
}

/**
 * A UML-style diagram in SVG: package frames with name tabs, boxes with a coloured top rule,
 * an optional «stereotype», and right-angled connectors with arrow-heads. Boxes appear one
 * after another and lines draw themselves in once the boxes are in place.
 */
export default function UmlDiagram({ spec }: { spec: DiagramSpec }) {
  const byId = new Map(spec.nodes.map((node) => [node.id, node]));
  const lineStart = spec.nodes.length * 0.07 + 0.25;
  const used = new Set<DiagramKind>(spec.edges.map((edge) => edge.kind ?? 'neutral'));

  return (
    <figure className={styles.figure}>
      <svg className={styles.svg} viewBox={`0 0 ${spec.width} ${spec.height}`} role="img" aria-label="Diagram">
        <defs>
          {KINDS.filter((kind) => used.has(kind)).map((kind) => (
            <marker
              key={kind}
              id={`arrow-${kind}`}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="9"
              markerHeight="9"
              orient="auto-start-reverse"
            >
              <path d="M0 1L9 5L0 9z" fill={COLOUR[kind]} />
            </marker>
          ))}
        </defs>

        {spec.groups?.map((group, i) => {
          const tab = Math.max(110, group.label.length * 9.4 + 28);
          return (
            <g key={group.label} className={styles.group} style={{ animationDelay: `${i * 0.06}s` }}>
              <path
                d={`M${group.x} ${group.y}h${tab}v24H${group.x}z`}
                fill={COLOUR[group.kind]}
                fillOpacity="0.1"
                stroke={COLOUR[group.kind]}
              />
              <rect x={group.x} y={group.y + 24} width={group.w} height={group.h - 24} fill="none" stroke={COLOUR[group.kind]} strokeDasharray="6 5" />
              <text x={group.x + 12} y={group.y + 16.5} className={styles.groupLabel} fill={COLOUR[group.kind]}>
                {group.label}
              </text>
            </g>
          );
        })}

        {spec.divider && (
          <g className={styles.group}>
            <line x1="0" x2={spec.width} y1={spec.divider.y} y2={spec.divider.y} stroke="var(--ink)" strokeDasharray="10 6" strokeWidth="1.5" />
            <rect x={spec.width / 2 - (spec.divider.label.length * 5.4 + 20)} y={spec.divider.y - 13} width={spec.divider.label.length * 10.8 + 40} height="26" fill="var(--panel)" />
            <text x={spec.width / 2} y={spec.divider.y + 5} textAnchor="middle" className={styles.divider}>
              {spec.divider.label}
            </text>
          </g>
        )}

        {spec.edges.map((edge, i) => {
          const a = byId.get(edge.from);
          const b = byId.get(edge.to);
          if (!a || !b) return null;
          const kind = edge.kind ?? 'neutral';
          const { d, mid } = route(edge, a, b);
          const [lx, ly] = edge.labelAt ?? mid;
          const delay = `${lineStart + i * 0.08}s`;
          return (
            <g key={`${edge.from}-${edge.to}-${i}`}>
              <path
                d={d}
                fill="none"
                stroke={COLOUR[kind]}
                strokeWidth="2"
                strokeDasharray={edge.dashed ? '7 6' : undefined}
                markerEnd={`url(#arrow-${kind})`}
                pathLength={edge.dashed ? undefined : 1}
                className={edge.dashed ? styles.fadeLine : styles.drawLine}
                style={{ animationDelay: delay }}
              />
              {edge.label && (
                <g className={styles.edgeLabel} style={{ animationDelay: delay }}>
                  <rect
                    x={lx - edge.label.length * 3.6 - 8}
                    y={ly - 12}
                    width={edge.label.length * 7.2 + 16}
                    height="24"
                    rx="2"
                    fill="var(--bg)"
                    stroke="var(--rule-10)"
                  />
                  <text x={lx} y={ly + 4.5} textAnchor="middle" fill={COLOUR[kind]}>
                    {edge.label}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {spec.nodes.map((node, i) => (
          <g key={node.id} className={styles.node} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              fill="var(--bg)"
              stroke={node.dashed ? COLOUR[node.kind] : 'var(--rule-20)'}
              strokeDasharray={node.dashed ? '6 5' : undefined}
            />
            {!node.dashed && <rect x={node.x} y={node.y} width={node.w} height="4" fill={COLOUR[node.kind]} />}
            <text x={node.x + node.w / 2} textAnchor="middle">
              {node.stereotype && (
                <tspan x={node.x + node.w / 2} y={node.y + node.h / 2 - (node.sub ? 17 : 9)} className={styles.stereotype}>
                  {`«${node.stereotype}»`}
                </tspan>
              )}
              <tspan
                x={node.x + node.w / 2}
                y={node.y + node.h / 2 + (node.sub ? (node.stereotype ? 3 : -3) : node.stereotype ? 11 : 6)}
                className={styles.title}
              >
                {node.title}
              </tspan>
              {node.sub && (
                <tspan x={node.x + node.w / 2} y={node.y + node.h / 2 + (node.stereotype ? 21 : 16)} className={styles.sub}>
                  {node.sub}
                </tspan>
              )}
            </text>
          </g>
        ))}
      </svg>

      {spec.legend && (
        <figcaption className={styles.legend}>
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
