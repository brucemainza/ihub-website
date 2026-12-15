import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { domains } from '@/content/domains';

export const dynamic = 'force-static';

/** The home page and every domain page, with live domains weighted above planned ones. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${siteConfig.url}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...domains.map((domain) => ({
      url: `${siteConfig.url}/${domain.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: domain.status === 'Roadmap' ? 0.6 : 0.8,
    })),
  ];
}
