'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL } from '@/lib/base';

const NAV: [string, string][] = [['Realizacje', '/realizacje/'], ['Zestawy', '/zestawy/'], ['Proces', '/proces/'], ['Pracownia', '/pracownia/']];
function usePath() {
  const p = usePathname() || '/';
  const base = process.env.NEXT_PUBLIC_BASE ?? '';
  const s = p.startsWith(base) ? p.slice(base.length) || '/' : p;
  return s.endsWith('/') ? s : s + '/';
}
export function Header() {
  const path = usePath();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={`nav${open ? ' open' : ''}`}>
      <div className="wrap">
        <a className="logo" href={href('/')} aria-label="Moduł, strona główna"><b>Moduł</b></a>
        <nav aria-label="Główna"><ul>{NAV.map(([l, h]) => <li key={h}><a href={href(h)} aria-current={path.startsWith(h) ? 'page' : undefined}>{l}</a></li>)}<li className="m-only"><a href={href('/kupon/')}>Zamów kolaż</a></li></ul></nav>
        <Lang />
        <a className="btn b-ink" href={href('/kupon/')}>Zamów kolaż</a>
        <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Zamknij' : 'Menu'}</button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div><p className="logo">Moduł</p><p style={{ marginTop: 18, lineHeight: 1.75 }}>pracownia wnętrz w Krakowie<br />{ADDRESS}<br />poniedziałek–piątek 10–18, sobota po umówieniu<br /><a href="tel:+48124444444">{PHONE}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p></div>
          <ul><li><a href={href('/realizacje/')}>Realizacje</a></li><li><a href={href('/zestawy/')}>Zestawy</a></li><li><a href={href('/proces/')}>Proces</a></li></ul>
          <ul><li><a href={href('/pracownia/')}>Pracownia</a></li><li><a href={href('/kupon/')}>Zamów kolaż</a></li><li><a href={href('/#pokoj')}>Złóż pokój</a></li></ul>
          <ul><li><a href="https://www.instagram.com/" rel="noopener">Instagram</a></li><li><a href="https://www.pinterest.com/" rel="noopener">Pinterest</a></li><li><a href={href('/kupon/#rodo')}>Polityka prywatności</a></li></ul>
        </div>
        <div className="fbar"><span>© 2026 Moduł, pracownia wnętrz</span><span>Projekt koncepcyjny Peers Collective</span></div>
      </div>
    </footer>
  );
}
