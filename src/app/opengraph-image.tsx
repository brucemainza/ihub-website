import { siteConfig } from '@/config/site';
import { OG_SIZE, ogCard } from '@/lib/ogCard';

/** The home page's social sharing card, drawn once at build time. */
export const dynamic = 'force-static';
export const alt = siteConfig.title;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return ogCard({
    eyebrow: 'IDA · IHUB DYNAMIC ANALYTICS',
    thin: 'INSTITUTIONS,',
    bold: 'MADE VISIBLE.',
    footer: 'RESEARCH · STUDENTS · STAFF · LEARNING · REPORTING',
    bars: [3, 4, 5, 6, 8],
  });
}
