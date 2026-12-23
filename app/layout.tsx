import type { Metadata, Viewport } from 'next';
import '@fontsource/young-serif/400';
import '@fontsource/mynerve/400';
import '@fontsource/limelight/400';
import '@fontsource-variable/bricolage-grotesque';
import './globals.css';
import { Footer, Header } from '@/components/chrome';
import { BASE, LANG_BOOT } from '@/lib/base';

export const metadata: Metadata = {
  metadataBase: new URL('https://thepeerscollective.com'),
  title: { default: 'Moduł, pracownia wnętrz w Krakowie', template: '%s, Moduł' },
  description: 'Pracownia wnętrz z Krakowa. Każde mieszkanie zaczynamy od kolażu tkanin, płytek i jednego mebla z duszą, potem rysujemy je kredkami i budujemy.',
  icons: { icon: `${BASE}/favicon.svg` },
  openGraph: { title: 'Moduł, mieszkania, które zaczynają się od kolażu', description: 'Kolaż, rysunek kredkami, gotowe mieszkanie.', images: [`${BASE}/img/h-room.webp`] },
};
export const viewport: Viewport = { themeColor: '#EBCFC6', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head><script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} /></head>
      <body>
        <a className="skip" href="#main">Przejdź do treści</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
