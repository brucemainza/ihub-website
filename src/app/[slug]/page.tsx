import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import DomainPage from '@/components/domain/DomainPage';
import SiteShell from '@/components/layout/SiteShell';
import { domains, getDomain } from '@/content/domains';
import { demoAction } from '@/content/navigation';
import { buildMetadata, domainJsonLd } from '@/lib/seo';

interface Params {
  params: Promise<{ slug: string }>;
}

/** One static page per domain, written at build time; any other address is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return domains.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const domain = getDomain((await params).slug);
  if (!domain) return {};
  return buildMetadata({
    title: domain.seoTitle,
    description: domain.seoDescription,
    path: `/${domain.slug}`,
    keywords: domain.keywords,
  });
}

export default async function DomainRoute({ params }: Params) {
  const { slug } = await params;
  const domain = getDomain(slug);
  if (!domain) notFound();
  const index = domains.indexOf(domain);
  const others = domains.filter((other) => other.slug !== slug);

  return (
    <SiteShell jsonLd={domainJsonLd(domain)}>
      <DomainPage domain={domain} index={index} others={others} action={demoAction} />
    </SiteShell>
  );
}
