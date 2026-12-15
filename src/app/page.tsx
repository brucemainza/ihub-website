import SiteShell from '@/components/layout/SiteShell';
import Architecture from '@/components/sections/Architecture';
import Domains from '@/components/sections/Domains';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Pipeline from '@/components/sections/Pipeline';
import Systems from '@/components/sections/Systems';
import { architecture } from '@/content/architecture';
import { domains } from '@/content/domains';
import { domainsSection, faq, hero, manifesto, systems } from '@/content/home';
import { pipeline } from '@/content/pipeline';
import { homeJsonLd } from '@/lib/seo';

/**
 * The home page, in reading order: what IDA is, the domains it covers, how data flows
 * through it, how it is built and secured, the systems it connects, and common questions.
 * Rendered once, at build time.
 */
export default function HomePage() {
  return (
    <SiteShell jsonLd={homeJsonLd(domains, faq.items)}>
      <Hero content={hero} />
      <Manifesto content={manifesto} />
      <Domains content={domainsSection} domains={domains} />
      <Pipeline content={pipeline} />
      <Architecture content={architecture} />
      <Systems content={systems} />
      <Faq titleThin={faq.titleThin} titleBold={faq.titleBold} items={faq.items} />
    </SiteShell>
  );
}
