import type { ReactNode } from 'react';

/** Every icon on the site is an analytics glyph, drawn in the same 1.25px line as the arrows. */
export type DataIconName =
  | 'line'
  | 'bars'
  | 'columns'
  | 'donut'
  | 'heatmap'
  | 'steps'
  | 'area'
  | 'table'
  | 'database'
  | 'flow'
  | 'pipeline'
  | 'shield'
  | 'filter'
  | 'export'
  | 'question'
  | 'graduation'
  | 'plus';

const PATHS: Record<DataIconName, ReactNode> = {
  line: (
    <>
      <path d="M2 14h12M2 2v12" />
      <path d="M4 10.5l3-3.5 2.5 2L13.5 4" />
    </>
  ),
  area: (
    <>
      <path d="M2 14h12M2 2v12" />
      <path d="M3 12l3-4 3 2 4-5v9H3z" fillOpacity="0.25" fill="currentColor" />
    </>
  ),
  bars: (
    <>
      <path d="M2 2v12" />
      <path d="M2 4.5h9M2 8h12M2 11.5h6" strokeWidth="2" />
    </>
  ),
  columns: (
    <>
      <path d="M2 14h12" />
      <path d="M4 13V8M7 13V4M10 13V6.5M13 13V2.5" strokeWidth="2" />
    </>
  ),
  donut: (
    <>
      <circle cx="8" cy="8" r="5.5" strokeOpacity="0.4" />
      <path d="M8 2.5a5.5 5.5 0 0 1 5.2 7.3" strokeWidth="2" />
    </>
  ),
  heatmap: (
    <>
      <rect x="2" y="2" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.3" />
      <rect x="6.25" y="2" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.7" />
      <rect x="10.5" y="2" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.5" />
      <rect x="2" y="6.25" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.6" />
      <rect x="6.25" y="6.25" width="3.5" height="3.5" fill="currentColor" />
      <rect x="10.5" y="6.25" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.4" />
      <rect x="2" y="10.5" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.2" />
      <rect x="6.25" y="10.5" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.5" />
      <rect x="10.5" y="10.5" width="3.5" height="3.5" fill="currentColor" fillOpacity="0.8" />
    </>
  ),
  steps: (
    <>
      <path d="M2 14h12" />
      <path d="M3 11h3V8h3V5h3V2.5" />
      <circle cx="12" cy="2.5" r="1" fill="currentColor" />
    </>
  ),
  table: (
    <>
      <rect x="2" y="2.5" width="12" height="11" />
      <path d="M2 6h12M2 9.5h12M6.5 2.5v11" />
    </>
  ),
  database: (
    <>
      <ellipse cx="8" cy="3.5" rx="5" ry="1.75" />
      <path d="M3 3.5v9c0 1 2.2 1.75 5 1.75s5-.75 5-1.75v-9M3 8c0 1 2.2 1.75 5 1.75S13 9 13 8" />
    </>
  ),
  flow: (
    <>
      <rect x="1.5" y="2" width="4" height="4" />
      <rect x="10.5" y="2" width="4" height="4" />
      <rect x="6" y="10" width="4" height="4" />
      <path d="M5.5 4h5M3.5 6v2.5h4.5V10M12.5 6v2.5H8" />
    </>
  ),
  pipeline: (
    <>
      <path d="M1.5 8h3M7 8h2M11.5 8h3" />
      <rect x="4.5" y="5.5" width="2.5" height="5" />
      <rect x="9" y="5.5" width="2.5" height="5" />
    </>
  ),
  shield: (
    <>
      <path d="M8 1.5l5.5 2v4c0 3.2-2.3 5.6-5.5 7-3.2-1.4-5.5-3.8-5.5-7v-4z" />
      <path d="M5.5 10V8M8 10V6M10.5 10V7" />
    </>
  ),
  filter: <path d="M2 3h12l-4.5 5.5V13l-3 1.5v-6z" />,
  export: (
    <>
      <path d="M8 2v8M5 5l3-3 3 3" />
      <path d="M2.5 9.5V14h11V9.5" />
    </>
  ),
  plus: <path d="M8 2.5v11M2.5 8h11" />,
  graduation: (
    <>
      <path d="M1 6.2L8 3l7 3.2L8 9.4z" />
      <path d="M3.8 7.6v3.3c0 1.2 1.9 2.1 4.2 2.1s4.2-.9 4.2-2.1V7.6" />
      <path d="M15 6.2v4.3" />
      <circle cx="15" cy="11.2" r="0.8" fill="currentColor" />
    </>
  ),
  question: (
    <>
      <rect x="2" y="2" width="12" height="12" />
      <path d="M6 6.2a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9v.7" />
      <circle cx="8" cy="11.4" r="0.6" fill="currentColor" />
    </>
  ),
};

interface DataIconProps {
  name: DataIconName;
  size?: number;
  className?: string;
  /** A visible meaning for assistive technology; decorative icons omit it. */
  label?: string;
}

export default function DataIcon({ name, size = 16, className, label }: DataIconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="square"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {PATHS[name]}
    </svg>
  );
}
