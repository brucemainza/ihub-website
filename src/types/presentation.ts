/**
 * The shapes of the presentation mode: a deck of slides in three parts, each slide a block
 * of text and one visual. Components draw what they are given; the words live in
 * `src/content/presentation.ts`.
 */
import type { DomainColour, Lifecycle } from './content';

/** Colours a diagram box or line can take: a domain colour, plain ink, or quiet grey. */
export type DiagramKind = DomainColour | 'ink' | 'neutral';

/** A box in a UML-style diagram, placed on the diagram's own grid (its viewBox). */
export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  /** Small label above the title, e.g. "component" or "database". */
  stereotype?: string;
  kind: DiagramKind;
  /** Drawn with a dashed border: something planned or outside the system. */
  dashed?: boolean;
}

/** A package frame grouping boxes, with its name on a tab, as in UML. */
export interface DiagramGroup {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: DiagramKind;
}

export type Side = 'top' | 'right' | 'bottom' | 'left';

/**
 * A straight-line connector between two boxes, drawn with right angles only. Sides are
 * worked out from where the boxes sit unless given; `at` moves the end along its side (0 to 1).
 */
export interface DiagramEdge {
  from: string;
  to: string;
  fromSide?: Side;
  toSide?: Side;
  fromAt?: number;
  toAt?: number;
  /** Where the bend sits between the two ends, 0 to 1 (default: half way). */
  bend?: number;
  label?: string;
  labelAt?: [number, number];
  kind?: DiagramKind;
  dashed?: boolean;
}

export interface DiagramSpec {
  type: 'diagram';
  width: number;
  height: number;
  groups?: DiagramGroup[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  /** What each colour means, shown under the diagram. */
  legend?: { kind: DiagramKind; label: string; dashed?: boolean }[];
  /** A note drawn as a line across the diagram, e.g. a boundary that data never crosses. */
  divider?: { y: number; label: string };
}

export interface StatItem {
  value: string;
  label: string;
  colour?: DomainColour;
}

export interface CardItem {
  title: string;
  text: string;
  colour?: DomainColour;
  tag?: string;
  status?: Lifecycle;
}

export type SlideVisual =
  | DiagramSpec
  | { type: 'title' }
  | { type: 'questions'; items: string[]; answer: string }
  | { type: 'dots'; total: number; filled: number; caption: string }
  | { type: 'domains' }
  | { type: 'demo' }
  | { type: 'systems' }
  | { type: 'transforms'; rows: { name: string; before: string; after: string; colour: DomainColour }[] }
  | { type: 'stats'; items: StatItem[]; note?: string }
  | { type: 'cards'; items: CardItem[]; columns?: number; footer?: { label: string; steps: string[] } }
  | { type: 'layers' }
  | { type: 'delivery'; stats: StatItem[] }
  | { type: 'stack' }
  | { type: 'timeline'; items: { stage: string; text: string; colour: DomainColour }[] }
  | { type: 'close' };

export interface Slide {
  id: string;
  /** Small label above the title. */
  kicker: string;
  titleThin: string;
  titleBold: string;
  lead?: string;
  points?: string[];
  /** `split`: text left, visual right. `centre`: one column for openings and endings. */
  layout?: 'split' | 'centre';
  visual: SlideVisual;
  /** What the presenter says, shown on the presenter's notes overlay (key N). */
  notes?: string;
}

export interface DeckPart {
  title: string;
  presenter: string;
  colour: DomainColour;
  slides: Slide[];
}

export interface DeckContent {
  title: string;
  team: string[];
  supervisor: string;
  parts: DeckPart[];
}
