import type { Metadata } from 'next';
import { TEAM } from '@/lib/data';
import { Img } from '@/components/ui';
export const metadata: Metadata = { title: 'Pracownia' };
const RULES: [string, string][] = [['Rysunek, który rozumiesz.', 'Nie dostaniesz planu, którego nie umiesz przeczytać.'], ['Cena przed rysunkiem.', 'Budżet ustalamy na pierwszym spotkaniu i trzymamy się go.'], ['Mniej rzeczy, lepsze rzeczy.', 'Wolimy jeden dobry fotel z 1962 niż pięć nowych.'], ['Lokalnie.', 'Stolarze, tapicerzy i ekipy z Krakowa i okolic.']];
export default function Page() {
  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ alignItems: 'center' }}>
          <div className="left"><span className="m or">04 — Pracownia</span><h1 className="h2" style={{ margin: '10px 0 16px' }}>Cztery osoby, <span className="sub2">jedna kreślarka.</span></h1><p className="lead">Pracownia na Podgórzu, w dawnym zakładzie introligatorskim. Na ścianie wisi oryginalny katalog mebli z 1962, od którego wszystko się zaczęło.</p></div>
          <div className="right"><Img n="s01" alt="Pracownia: długi stół, kalki, modele kartonowe, regał z katalogami" eager style={{ height: 'min(calc(var(--avail) - 80px), 620px)' }} /><p className="fig">Fig. S01 — pracownia: długi stół, kalki, modele kartonowe</p></div>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="wrap"><div className="head"><div><span className="m or">Skład</span><h2>Kto rysuje Twoje mieszkanie.</h2></div></div>
          <div className="grid4">{TEAM.map((p, i) => <div key={p.name} style={{ display: 'grid', gap: 6, alignContent: 'start' }}><span className="m or">Nr 0{i + 1}</span><Img n={p.img} alt={`Portret: ${p.name}`} style={{ height: 'clamp(150px,30vh,320px)' }} /><h3>{p.name}</h3><p className="m grey">{p.role}</p><p style={{ fontSize: 15 }}>{p.note}</p></div>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap"><div className="head"><div><span className="m or">Zasady pracowni</span><h2>Cztery zasady.</h2></div></div>
          <ol style={{ listStyle: 'none', borderTop: '1.5px solid var(--ink)' }}>{RULES.map(([t, d], i) => <li key={t} style={{ display: 'grid', gridTemplateColumns: '80px minmax(0,1fr) minmax(0,1fr)', gap: 16, alignItems: 'baseline', padding: 'clamp(10px,2.4vh,22px) 0', borderBottom: '1px solid var(--ink)' }}><span style={{ fontWeight: 700, fontSize: 'clamp(30px,6vh,48px)', color: 'var(--or)', lineHeight: 1 }}>{i + 1}</span><h3 style={{ fontSize: 'clamp(22px,4vh,34px)' }}>{t}</h3><p className="grey">{d}</p></li>)}</ol>
        </div>
      </section>
    </>
  );
}
