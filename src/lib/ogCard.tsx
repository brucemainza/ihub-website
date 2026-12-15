import { ImageResponse } from 'next/og';

/** Hex values of the domain colours: social cards are drawn outside the browser, without CSS variables. */
export const OG_COLOURS = {
  research: '#257de0',
  students: '#00a888',
  staff: '#c98500',
  learning: '#6a4ce2',
  reporting: '#d6457f',
} as const;

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardProps {
  eyebrow: string;
  thin: string;
  bold: string;
  boldColour?: string;
  footer: string;
  bars: number[];
}

/**
 * The social sharing card (1200 × 630) in the site's style: plain white, thin and
 * bold uppercase title, and a column chart in the domain colours.
 */
export function ogCard({ eyebrow, thin, bold, boldColour = '#0a0a0a', footer, bars }: OgCardProps): ImageResponse {
  const colours = Object.values(OG_COLOURS);
  const max = Math.max(...bars);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#ffffff', color: '#0a0a0a', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, display: 'flex' }}>
          {colours.map((c) => (
            <div key={c} style={{ flex: 1, background: c }} />
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, width: '62%' }}>
          <div style={{ display: 'flex', fontSize: 18, letterSpacing: 6, color: 'rgba(10,10,10,0.6)' }}>{eyebrow}</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 96, lineHeight: 0.9, letterSpacing: -4 }}>
            <span style={{ fontWeight: 300 }}>{thin}</span>
            <span style={{ fontWeight: 800, color: boldColour }}>{bold}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 20, letterSpacing: 3, color: 'rgba(10,10,10,0.6)' }}>{footer}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, padding: '120px 64px 96px 0', width: '38%' }}>
          {bars.map((value, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${(value / max) * 100}%`,
                background: colours[i % colours.length],
                borderRadius: '8px 8px 0 0',
              }}
            />
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
