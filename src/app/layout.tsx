import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import PageLoader from '@/components/layout/PageLoader';
import { siteConfig } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import './globals.css';

/** Inter is downloaded at build time and served from this site: no request to Google at runtime. */
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' });

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: siteConfig.themeColour,
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
