'use client';
import Lang from '@/components/Lang';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { href, ADDRESS, PHONE, MAIL } from '@/lib/base';

const NAV: [string, string, string][] = [['01', 'Realizacje', '/realizacje/'], ['02', 'Zestawy', '/zestawy/'], ['03', 'Proces', '/proces/'], ['04', 'Pracownia', '/pracownia/'], ['05', 'Kupon', '/kupon/']];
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
        <a className="logo" href={href('/')} aria-label="Moduł, strona główna"><b>Moduł</b><span className="m grey" style={{ fontSize: 10 }}>Pracownia wnętrz · katalog 1962–2026</span></a>
        <nav aria-label="Główna"><ul>{NAV.map(([n, l, h]) => <li key={h}><a href={href(h)} aria-current={path.startsWith(h) ? 'page' : undefined}><i>{n}</i>{l}</a></li>)}</ul></nav>
        <Lang />
        <a className="btn b-ink" href={href('/kupon/')}>Zamów projekt</a>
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
          <div><div className="logo"><b>Moduł</b></div><p className="m" style={{ marginTop: 10 }}>Pracownia wnętrz · Kraków · nr kat. 1962</p><p style={{ marginTop: 22, lineHeight: 1.7 }}>{ADDRESS}<br />pon–pt 10–18, sob po umówieniu<br />{PHONE} · {MAIL}</p></div>
          <ul><li><a href={href('/realizacje/')}>Realizacje</a></li><li><a href={href('/zestawy/')}>Zestawy</a></li><li><a href={href('/proces/')}>Proces</a></li></ul>
          <ul><li><a href={href('/pracownia/')}>Pracownia</a></li><li><a href={href('/kupon/')}>Kupon</a></li><li><a href={href('/#pokoj')}>Złóż pokój</a></li></ul>
          <ul><li><a href="https://www.instagram.com/" rel="noopener">Instagram</a></li><li><a href="https://www.pinterest.com/" rel="noopener">Pinterest</a></li><li><a href={href('/kupon/#rodo')}>Polityka prywatności</a></li></ul>
        </div>
        <div className="fbar m"><span>© 2026 Moduł · pracownia wnętrz</span><span>Rysunki pracowni · skala 1:50</span><span>Projekt koncepcyjny · peers</span></div>
      </div>
    </footer>
  );
}
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
