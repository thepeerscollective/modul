import { href, zl } from '@/lib/base';
import { ITEMS, PROJECTS, SETS } from '@/lib/data';
import Iso from '@/components/Iso';
import Configurator from '@/components/Configurator';
import Coupon from '@/components/Coupon';
import { Img } from '@/components/ui';

const TOC: [string, string, string, string, string][] = [
  ['01', 'Realizacje', '12 mieszkań, każde z numerem katalogowym', '/realizacje/', 'str. 04'],
  ['02', 'Zestawy A · B · C', 'gotowe pakiety z ceną za m²', '/zestawy/', 'str. 18'],
  ['03', 'Proces', 'od kuponu do kluczy w 14 tygodni', '/proces/', 'str. 24'],
  ['04', 'Pracownia', 'cztery osoby, jedna kreślarka', '/pracownia/', 'str. 30'],
  ['05', 'Kupon zamówienia', 'wytnij, wypełnij, wyślij', '/kupon/', 'str. 36'],
];
const STEPS: [string, string, string][] = [['Kupon', 'wypełniasz kupon, dzwonimy w 24 h', 'tydz. 0'], ['Pomiar', 'przyjeżdżamy z dalmierzem i aparatem', 'tydz. 1'], ['Rysunek', 'układ i aksonometria do akceptacji', 'tydz. 2–4'], ['Katalog', 'Twój własny katalog: meble, ceny, linki', 'tydz. 5–6'], ['Realizacja', 'ekipy, nadzór, sprzątanie, klucze', 'tydz. 7–14']];
const pick = (ks: string[]) => ITEMS.filter(i => ks.includes(i.k));

export default function Home() {
  const hero = ITEMS;
  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ display: 'block', flex: 'none', paddingBottom: 0 }}><div className="strip"><span className="m">Katalog nr 64 · jesień / zima 2026 · cena 0 zł</span><span className="m r">Wydanie krakowskie</span></div></div>
        <div className="wrap">
          <div className="left">
            <p className="wordmark" aria-hidden>Moduł</p>
            <h1>Wnętrza<br /><span>z katalogu.</span></h1>
            <p className="lead">Projektujemy mieszkania jak meble z dobrego katalogu: z numerem, wymiarem, ceną i rysunkiem, który rozumiesz bez architekta. Wybierasz zestaw, dostosowujemy go do Twoich metrów.</p>
            <div className="row"><a className="btn b-ink" href={href('/realizacje/')}>Przeglądaj katalog</a><a className="btn b-ln" href={href('/kupon/')}>Wytnij kupon</a></div>
          </div>
          <div className="right">
            <Iso items={hero} label title="Rysunek 1: salon 32 m², zestaw B, skala 1:50" />
            <p className="fig" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>{hero.filter(i => i.kind !== 'rug').map((i, n) => <span key={i.k}><b style={{ color: 'var(--or)', fontWeight: 500 }}>{String(n + 1).padStart(2, '0')}</b> {i.name.split(',')[0]}</span>)}</p>
            <p className="fig">Rys. 1 — salon 32 m², zestaw B. Skala 1:50</p>
          </div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <p className="m" style={{ marginBottom: 12 }}>Spis treści</p>
          <ol className="toc">{TOC.map(([n, t, d, h, s]) => <li key={n}><a href={href(h)}><span className="n">{n}</span><b>{t}</b><span className="d">{d}</span><span className="m">{s}</span></a></li>)}</ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div><span className="m or">01 — Realizacje</span><h2>Wybrane pozycje <span className="sub2">z katalogu.</span></h2></div><a className="btn b-ln" href={href('/realizacje/')}>Wszystkie realizacje →</a></div>
          <div className="grid4">{PROJECTS.slice(0, 4).map(p => (
            <a className="card" key={p.id} href={href(`/realizacje/${p.id.toLowerCase()}/`)}>
              <div className="top"><span className="m or">Nr kat. {p.id}</span><span className="m">{zl(p.budget)}</span></div>
              <Img n={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p className="m grey">{p.m2} m² · {p.rooms} · zestaw {p.set}</p>
            </a>
          ))}</div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap">
          <div className="head"><div><span className="m or">02 — Zestawy</span><h2>Trzy zestawy. <span className="sub2">Jedna cena za metr.</span></h2></div><a className="btn b-ln" href={href('/zestawy/')}>Porównaj zestawy</a></div>
          <div className="grid3 sets">{SETS.map((s, i) => (
            <a key={s.l} href={href(`/kupon/?zestaw=${s.l}`)} className={`set${i === 1 ? ' hot' : ''}`}>
              <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end' }}><span className="L">{s.l}</span><span><span className="m" style={{ opacity: .7 }}>Zestaw</span><h3>{s.name}</h3></span></div>
              <Iso items={pick([['K-204', 'K-520'], ['K-204', 'K-520', 'K-101', 'K-311'], ['K-204', 'K-520', 'K-101', 'K-311', 'K-366', 'K-412']][i])} title={`Zestaw ${s.l}`} />
              <p style={{ fontSize: 15, opacity: .85 }}>{s.d}</p>
              <p className="price">{s.price} zł / m²</p>
            </a>
          ))}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div><span className="m or">03 — Proces</span><h2>14 tygodni, 5 kroków.</h2></div><a className="btn b-ln" href={href('/proces/')}>Harmonogram</a></div>
          <div className="steps5">{STEPS.map(([t, d, w], i) => <div key={t}><span className="n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p className="grey" style={{ fontSize: 15 }}>{d}</p><span className="m or" style={{ fontSize: 10 }}>{w}</span></div>)}</div>
        </div>
      </section>

      <section className="sec" id="pokoj" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <div className="head"><div><span className="m or">04½ — Złóż pokój z katalogu</span><h2>Zaznacz pozycje. <span className="sub2">Wytnij i skręć klejem.</span></h2></div><p className="grey" style={{ maxWidth: 420, fontSize: 15 }}>Rysunek się buduje, cena się sumuje, a na koniec drukujesz wycinankę w skali 1:50 i składasz pokój na stole w kuchni.</p></div>
          <Configurator />
        </div>
      </section>

      <section className="sec"><div className="wrap"><p className="m or" style={{ marginBottom: 22 }}>05 — Kupon zamówienia</p><Coupon compact /></div></section>
    </>
  );
}
