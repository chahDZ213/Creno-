import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE, FONDATEUR } from '@/lib/entite';

export const metadata: Metadata = {
  // Base absolue des URL canoniques et Open Graph.
  metadataBase: new URL(SITE),
  title: 'Créno',
  description: 'La prise de rendez-vous des garages indépendants.',
  applicationName: 'Créno',
  authors: [{ name: FONDATEUR, url: 'https://montappli.com/founder/' }],
  creator: FONDATEUR,
  publisher: 'montappli',
  openGraph: { type: 'website', locale: 'fr_FR', siteName: 'Créno' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1d4e89',
};

export default function RacineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
