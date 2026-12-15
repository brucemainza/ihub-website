/**
 * Search engine metadata and structured data, built on the server at build time.
 * Pages call these builders; nothing about SEO lives in a component.
 */
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { Domain, Faq } from '@/types/content';

interface PageSeo {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
}

const absolute = (path: string) => `${siteConfig.url}${path === '/' ? '' : path}`;

export function buildMetadata({ title, description, path = '/', keywords = [] }: PageSeo = {}): Metadata {
  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const pageDescription = description ?? siteConfig.description;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { absolute: pageTitle },
    description: pageDescription,
    keywords: [...new Set([...keywords, ...siteConfig.keywords])],
    applicationName: siteConfig.fullName,
    authors: [{ name: siteConfig.organisation }],
    creator: siteConfig.organisation,
    publisher: siteConfig.organisation,
    category: 'education',
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: siteConfig.fullName,
      title: pageTitle,
      description: pageDescription,
      locale: siteConfig.locale,
    },
    twitter: { card: 'summary_large_image', title: pageTitle, description: pageDescription },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

const organisationId = `${siteConfig.url}/#organisation`;
const websiteId = `${siteConfig.url}/#website`;
const applicationId = `${siteConfig.url}/#application`;

const organisation = {
  '@type': 'CollegeOrUniversity',
  '@id': organisationId,
  name: siteConfig.organisation,
  url: 'https://www.unza.zm',
  address: { '@type': 'PostalAddress', addressLocality: 'Lusaka', addressCountry: 'ZM' },
};

export function faqJsonLd(items: Faq[], path: string): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    '@id': `${absolute(path)}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

function breadcrumbJsonLd(trail: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: absolute(crumb.path),
    })),
  };
}

/** schema.org data for the home page: organisation, site, application, domains and FAQ. */
export function homeJsonLd(domains: Domain[], faq: Faq[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organisation,
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteConfig.url,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        description: siteConfig.description,
        inLanguage: 'en-GB',
        publisher: { '@id': organisationId },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': applicationId,
        name: siteConfig.fullName,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Institutional analytics',
        operatingSystem: 'Web',
        description: siteConfig.description,
        url: siteConfig.url,
        sameAs: [siteConfig.repositoryUrl],
        provider: { '@id': organisationId },
        audience: { '@type': 'EducationalAudience', educationalRole: 'administrator' },
        featureList: domains.map((domain) => `${domain.name}: ${domain.summary}`),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'ZMW' },
      },
      {
        '@type': 'ItemList',
        name: 'IDA data domains',
        itemListElement: domains.map((domain, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: domain.name,
          url: absolute(`/${domain.slug}`),
        })),
      },
      faqJsonLd(faq, '/'),
    ],
  };
}

/** schema.org data for a domain page: the page, its place in the site, and its FAQ. */
export function domainJsonLd(domain: Domain): Record<string, unknown> {
  const path = `/${domain.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${absolute(path)}#webpage`,
        url: absolute(path),
        name: `${domain.seoTitle} | ${siteConfig.name}`,
        description: domain.seoDescription,
        inLanguage: 'en-GB',
        isPartOf: { '@id': websiteId },
        about: { '@id': applicationId },
        keywords: domain.keywords.join(', '),
        publisher: organisation,
      },
      breadcrumbJsonLd([
        { name: 'IDA', path: '/' },
        { name: 'Data domains', path: '/#domains' },
        { name: domain.name, path },
      ]),
      faqJsonLd(domain.faq, path),
    ],
  };
}
