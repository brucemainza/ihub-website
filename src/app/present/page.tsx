import type { Metadata } from 'next';
import Deck from '@/components/present/Deck';
import { deck } from '@/content/presentation';
import { buildMetadata } from '@/lib/seo';

/** Presentation mode is for the team on stage, not for search engines. */
export const metadata: Metadata = {
  ...buildMetadata({ title: 'Presentation', path: '/present' }),
  robots: { index: false, follow: false },
};

/**
 * The presentation mode: the IDA story as slides, in the site's design. Reached from the
 * "Present" button in the header on desktop screens. Rendered at build time.
 */
export default function PresentPage() {
  return <Deck deck={deck} />;
}
