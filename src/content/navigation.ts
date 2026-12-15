import { siteConfig } from '@/config/site';
import type { NavLink } from '@/types/content';

/** Links in the header. "Domains" opens the domain menu, built from the domain list. */
export const primaryNav: NavLink[] = [
  { label: 'Pipeline', href: '/#pipeline' },
  { label: 'Architecture', href: '/#architecture' },
  { label: 'Systems', href: '/#systems' },
  { label: 'Questions', href: '/#faq' },
];

export const demoAction: NavLink = {
  label: 'Request Demo',
  href: siteConfig.demoUrl,
  external: true,
};
