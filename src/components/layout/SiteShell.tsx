import type { ReactNode } from 'react';
import { domainIcon } from '@/components/charts/chartIcon';
import JsonLd from '@/components/seo/JsonLd';
import { domains } from '@/content/domains';
import { footer, invitation } from '@/content/home';
import { demoAction, primaryNav } from '@/content/navigation';
import Footer from './Footer';
import Header from './Header';

interface SiteShellProps {
  children: ReactNode;
  jsonLd: Record<string, unknown>;
}

/** The frame every page shares: structured data, header, main content and footer. */
export default function SiteShell({ children, jsonLd }: SiteShellProps) {
  const menu = domains.map((domain) => ({ slug: domain.slug, name: domain.name, colour: domain.colour, icon: domainIcon(domain) }));
  return (
    <>
      <JsonLd data={jsonLd} />
      <Header links={primaryNav} action={demoAction} domains={menu} />
      <main id="content" tabIndex={-1}>
        <span id="top" />
        {children}
      </main>
      <Footer invitation={invitation} content={footer} />
    </>
  );
}
