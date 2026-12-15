import type { Metadata } from 'next';
import OutlineButton from '@/components/ui/OutlineButton';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | IDA' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main
      id="content"
      className="container"
      style={{ minHeight: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40 }}
    >
      <span className="label">404 / Not found</span>
      <h1
        style={{
          fontSize: 'clamp(3rem, 8vw, 9rem)',
          lineHeight: 0.8,
          letterSpacing: '-0.05em',
          textTransform: 'uppercase',
          fontWeight: 100,
        }}
      >
        Nothing <strong style={{ fontWeight: 700 }}>Here.</strong>
      </h1>
      <OutlineButton link={{ label: 'Back to IDA', href: '/' }} />
    </main>
  );
}
