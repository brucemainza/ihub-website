/**
 * The shapes of the site's content. Components depend on these interfaces, never on the
 * content files themselves, so content can change (or come from a CMS later) without
 * touching a component.
 */

/** A link in the header, the mobile menu or the footer. */
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

/** One word of a large statement; `strong` words are set bold, the rest thin. */
export interface Word {
  text: string;
  strong?: boolean;
}

/** The colour slot of a data domain; each maps to a CSS token `--c-<slot>`. */
export type DomainColour = 'research' | 'students' | 'staff' | 'learning' | 'reporting';

/** Where a domain or an item stands: in use, being piloted, or planned. */
export type Lifecycle = 'Live' | 'Pilot' | 'Roadmap';

/** A question and its answer, shown on the page and given to search engines as FAQPage data. */
export interface Faq {
  question: string;
  answer: string;
}

/* ---------- Charts ---------- */

export interface AreaSpec {
  kind: 'area';
  title: string;
  labels: string[];
  values: number[];
  unit?: string;
}

export interface ColumnSpec {
  kind: 'columns';
  title: string;
  labels: string[];
  values: number[];
  unit?: string;
}

export interface BarSpec {
  kind: 'bars';
  title: string;
  items: { label: string; value: number }[];
  unit?: string;
}

export interface DonutSpec {
  kind: 'donut';
  title: string;
  /** Share from 0 to 100. */
  value: number;
  label: string;
}

export interface HeatSpec {
  kind: 'heat';
  title: string;
  rows: string[];
  columns: string[];
  /** One row of values (0 to 1) per row label. */
  values: number[][];
}

export interface StepSpec {
  kind: 'steps';
  title: string;
  items: { label: string; value: number }[];
}

/** Every chart the site can draw. A new kind is a new spec plus one renderer. */
export type ChartSpec = AreaSpec | ColumnSpec | BarSpec | DonutSpec | HeatSpec | StepSpec;

export interface Kpi {
  label: string;
  value: string;
  colour: DomainColour;
  trend: number[];
}

/** A dashboard illustration: a row of headline figures over a grid of charts. */
export interface DashboardSpec {
  title: string;
  kpis: Kpi[];
  panels: { spec: ChartSpec; colour: DomainColour }[];
}

/* ---------- Domains ---------- */

export interface DomainItem {
  name: string;
  description: string;
  status?: Lifecycle;
}

export interface DomainSource {
  name: string;
  access: string[];
  status: Lifecycle;
}

export interface Domain {
  slug: string;
  name: string;
  /** An icon name from the data icon set; when absent, the card chart's icon is used. */
  icon?: string;
  colour: DomainColour;
  status: Lifecycle;
  titleThin: string;
  titleBold: string;
  /** One line for the domain card. */
  summary: string;
  /** The page's opening paragraph. */
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  tags: string[];
  card: ChartSpec;
  dashboard: DashboardSpec;
  metrics: DomainItem[];
  sources: DomainSource[];
  access: DomainItem[];
  faq: Faq[];
}

/* ---------- Home page sections ---------- */

export interface HeroContent {
  /** The first line cycles through these words, each in its domain colour. */
  rotating: { text: string; colour: DomainColour }[];
  titleBold: string;
  /** The full heading for search engines and screen readers. */
  heading: string;
  action: NavLink;
  dashboard: DashboardSpec;
}

export interface ManifestoContent {
  label: string;
  /** Each inner array is one line of the statement. */
  lines: Word[][];
}

/** One numbered stage of the pipeline: a short line, and the full story shown when it opens. */
export interface PipelineStep {
  title: string;
  description: string;
  /** What happens in this stage, shown when it is expanded. */
  detail: string;
  points: { icon: string; text: string }[];
}

/** A box in the overview diagram. `step` is the index of the PipelineStep it belongs to. */
export interface PipelineNode {
  id: string;
  title: string;
  detail: string;
  description: string;
  step: number;
}

/** A source system feeding a connector. */
export interface StageSource {
  name: string;
  protocol: string;
  colour: DomainColour;
  private?: boolean;
}

/** The content of the four stage diagrams: how each stage actually works. */
export interface PipelineStages {
  ingest: {
    sources: StageSource[];
    connector: { base: string; signature: string; classes: string[]; features: { icon: string; text: string }[] };
    record: { name: string; fields: { name: string; type: string; note: string }[] };
    store: { name: string; detail: string };
    note: string;
  };
  refine: {
    operations: { name: string; example: string }[];
    lanes: { source: string; colour: DomainColour; models: string[] }[];
    seeds: { name: string; purpose: string }[];
    rule: string;
  };
  match: {
    example: { source: string; colour: DomainColour; title: string; doi: string; author: string }[];
    rules: { entity: string; steps: { key: string; detail: string }[] }[];
    result: { model: string; title: string; flags: { name: string; on: boolean }[]; department: string };
    rule: string;
  };
  serve: {
    fact: { name: string; measures: string[] };
    dimensions: { name: string; via?: string }[];
    path: { name: string; detail: string; icon: string }[];
    roles: string[];
    governance: { title: string; detail: string; colour: DomainColour }[];
  };
}

export interface PipelineContent {
  label: string;
  title: string;
  steps: PipelineStep[];
  diagram: {
    title: string;
    titleMuted: string;
    controlLabel: string;
    dataLabel: string;
    control: PipelineNode[];
    data: PipelineNode[];
  };
  stages: PipelineStages;
}

export interface DomainsContent {
  label: string;
  titleThin: string;
  titleBold: string;
}

export interface SystemGroup {
  domain: string;
  colour: DomainColour;
  status: Lifecycle;
  systems: { name: string; access: string[] }[];
}

export interface SystemsContent {
  label: string;
  titleThin: string;
  titleBold: string;
  intro: string;
  groups: SystemGroup[];
}

export interface FaqContent {
  label: string;
  titleThin: string;
  titleBold: string;
  items: Faq[];
}

export interface InvitationContent {
  titleThin: string;
  titleBold: string;
  description: string;
  action: NavLink;
}

export interface FooterColumn {
  label: string;
  links: NavLink[];
}

export interface FooterContent {
  columns: FooterColumn[];
  brandLabel: string;
  taglineThin: string;
  taglineBold: string;
  about: string;
  recordLabel: string;
  copyright: string;
}
