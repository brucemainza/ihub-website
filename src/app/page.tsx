import SiteShell from '@/components/layout/SiteShell';
import Domains from '@/components/sections/Domains';
import Faq from '@/components/sections/Faq';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Pipeline from '@/components/sections/Pipeline';
import Systems from '@/components/sections/Systems';
import { domains } from '@/content/domains';
import { domainsSection, faq, hero, manifesto, systems } from '@/content/home';
import { pipeline } from '@/content/pipeline';
import { homeJsonLd } from '@/lib/seo';

/** The home page: composes the sections and hands each its content. Rendered once, at build time. */
export default function HomePage() {
  return (
    <SiteShell jsonLd={homeJsonLd(domains, faq.items)}>
      <Hero content={hero} />
      <Manifesto content={manifesto} />
      <Pipeline content={pipeline} />
      <Domains content={domainsSection} domains={domains} />
      <Systems content={systems} />
      <Faq titleThin={faq.titleThin} titleBold={faq.titleBold} items={faq.items} />
    </SiteShell>
  );
}
