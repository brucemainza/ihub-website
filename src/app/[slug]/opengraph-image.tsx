import { domains, getDomain } from '@/content/domains';
import { OG_COLOURS, OG_SIZE, ogCard } from '@/lib/ogCard';

export const dynamicParams = false;
export const alt = 'IDA data domain';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return domains.map((domain) => ({ slug: domain.slug }));
}

export default async function DomainOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const domain = getDomain((await params).slug) ?? domains[0];
  return ogCard({
    eyebrow: `IDA · ${domain.status.toUpperCase()} · DATA DOMAIN`,
    thin: domain.titleThin.toUpperCase(),
    bold: domain.titleBold.toUpperCase(),
    boldColour: OG_COLOURS[domain.colour],
    footer: domain.tags.join(' · ').toUpperCase(),
    bars: [3, 4, 5, 6, 8],
  });
}
