import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/instrument-sans/index.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './globals.css';
import { LANG_BOOT } from '@/components/Lang';
import { Footer, Header, Reveal } from '@/components/chrome';
import { BASE } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Moduł · pracownia wnętrz, Kraków', template: '%s · Moduł' },
  description: 'Projektujemy mieszkania jak meble z dobrego katalogu: z numerem, wymiarem, ceną i rysunkiem, który rozumiesz bez architekta.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Moduł · wnętrza z katalogu', description: 'Wybierasz zestaw, dostosowujemy go do Twoich metrów.', images: [`${BASE}/img/r01.webp`] },
};
export const viewport: Viewport = { themeColor: '#EFECE4', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
