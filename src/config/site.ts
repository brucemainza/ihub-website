/**
 * Site-wide settings: names, addresses and SEO defaults. Addresses come from public
 * environment variables (see `.env.example`), so the same build works on any host.
 */

const trimSlash = (url: string): string => url.replace(/\/+$/, '');

const REPOSITORY_URL = 'https://github.com/DataLab-UNZA/ihub-data-analytics-platform';

export const siteConfig = {
  name: 'IDA',
  fullName: 'iHub Dynamic Analytics',
  title: 'iHub Dynamic Analytics (IDA): Institutional Analytics for Universities',
  description:
    'iHub Dynamic Analytics (IDA) is an institutional analytics platform for universities: research, student, staff and learning data connected, matched and governed in one dashboard, with quarterly reporting built in.',
  keywords: [
    'iHub Dynamic Analytics',
    'IDA',
    'institutional analytics',
    'university analytics platform',
    'higher education analytics',
    'research analytics',
    'student analytics',
    'staff analytics',
    'HR analytics',
    'learning analytics',
    'institutional reporting',
    'University of Zambia',
    'UNZA',
    'Zambian universities',
  ],
  locale: 'en_GB',
  organisation: 'University of Zambia',
  url: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || 'https://ihub-unza.netlify.app'),
  demoUrl: process.env.NEXT_PUBLIC_DEMO_URL || REPOSITORY_URL,
  repositoryUrl: REPOSITORY_URL,
  themeColour: '#ffffff',
} as const;


export function isExternal(href: string): boolean {
  return /^(https?:|mailto:)/.test(href);
}
