import type { Metadata } from 'next';
import { TEAM } from '@/lib/data';
import { Img } from '@/components/ui';
export const metadata: Metadata = { title: 'Pracownia', description: 'Cztery osoby w dawnym zakładzie introligatorskim na Podgórzu.' };
const RULES: [string, string][] = [['Rysunek, który rozumiesz', 'Nie dostaniesz planu, którego nie umiesz przeczytać. Dlatego rysujemy kredkami.'], ['Budżet przed rysunkiem', 'Ustalamy go na pierwszym spotkaniu i się go trzymamy.'], ['Jeden mebel z duszą', 'Wolimy jeden dobry fotel z 1962 roku niż pięć nowych.'], ['Ludzie stąd', 'Stolarze, tapicerzy i ekipy z Krakowa i okolic.']];
const ROT = ['-2deg', '1.5deg', '-1deg', '2.5deg'];
export default function Page() {
  return (
    <>
      <section className="phero">
        <div className="wrap phero-in">
          <div><h1>Cztery osoby i stół pełen próbek</h1><p className="lead" style={{ marginTop: 18 }}>Pracownia na Podgórzu, w dawnym zakładzie introligatorskim. Na długim stole leżą tkaniny, płytki i rysunki kredkami, a na półkach stoją stare katalogi mebli, od których wszystko się zaczęło.</p></div>
          <span className="frame" style={{ ['--ar' as string]: '4/3', ['--k' as string]: 1.333 } as React.CSSProperties}><Img n="s01" alt="Pracownia: brzoskwiniowe ściany, stara prasa introligatorska, długi stół pełen próbek, żyrandol z Murano" eager /></span>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap"><div className="head"><h2>Kto rysuje Twoje mieszkanie</h2></div>
          <div className="pins">{TEAM.map((p, i) => <div key={p.name} className="pin" style={{ ['--r' as string]: ROT[i] } as React.CSSProperties}><Img n={p.img} alt={`Portret: ${p.name}`} /><h3>{p.name}</h3><p className="grey" style={{ fontSize: 14.5 }}>{p.role}</p><p className="hand">{p.note}</p></div>)}</div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap"><div className="head"><h2>Czego się trzymamy</h2></div>
          <ul className="rules">{RULES.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="grey">{d}</p></li>)}</ul>
        </div>
      </section>
    </>
  );
}
