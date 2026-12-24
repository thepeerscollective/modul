import Fan from '@/components/Fan';
import { href, zl } from '@/lib/base';
import { PROJECTS, SETS, SET_INCL, PALETTE } from '@/lib/data';
import Moodboard from '@/components/Moodboard';
import Configurator from '@/components/Configurator';
import Coupon from '@/components/Coupon';
import { Img } from '@/components/ui';

/** five projects hung on the wall like a salon: different sizes, different heights */
const HANG: [string, string, string, string][] = [
  ['M-01', '1 / span 4', '0', '4/5'], ['M-08', '5 / span 5', '56px', '5/4'], ['M-03', '10 / span 3', '0', '3/4'],
  ['M-02', '2 / span 4', '0', '1/1'], ['M-06', '7 / span 5', '-40px', '4/3'],
];
const SW: [string, string][] = [['var(--olive)', '-3deg'], ['var(--red)', '1.5deg'], ['var(--plum2)', '-1deg']];

export default function Home() {
  return (
    <>
      <section className="mood">
        <div className="wrap mood-in">
          <div>
            <h1>Mieszkania, które zaczynają się od kolażu</h1>
            <p className="lead">Pracownia wnętrz z Krakowa. Na pierwszym spotkaniu rozkładamy na stole tkaniny, płytki i jeden mebel z duszą. Z tego kolażu rysujemy kredkami Twój pokój, a potem go budujemy.</p>
            <div className="row"><a className="btn b-ink" href={href('/kupon/')}>Zamów kolaż</a><a className="btn b-ln" href={href('/realizacje/')}>Realizacje</a></div>
          </div>
          <Moodboard />
        </div>
      </section>

      <section className="sec wall">
        <div className="wrap">
          <div className="head"><h2>Na ścianie</h2><p className="lead">Jedenaście mieszkań w Krakowie, od kawalerki w Nowej Hucie po dom w Woli Justowskiej. Każde zaczęło się od kolażu.</p></div>
          <div className="hang">{HANG.map(([id, col, mt, ar]) => {
            const p = PROJECTS.find(x => x.id === id)!;
            return (
              <a key={id} href={href(`/realizacje/${id.toLowerCase()}/`)} style={{ gridColumn: col, marginTop: mt }}>
                <span className="frame paint" style={{ ['--fc' as string]: PALETTE[id][0][1], ['--ar' as string]: ar } as React.CSSProperties}><Img n={p.img} alt={p.alt} /></span>
                <span className="tag2"><b>{p.name}</b><span>{`${p.m2} m², zestaw ${p.set}, ${zl(p.budget)}`}</span></span>
              </a>
            );
          })}</div>
          <div className="row" style={{ marginTop: 'clamp(28px,5vh,56px)' }}><a className="btn b-or" href={href('/realizacje/')}>Wszystkie realizacje</a></div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Każde mieszkanie ma swój kolor</h2><p className="lead">Wachlarz próbek jak w sklepie z farbami, tylko że każdy pasek to jedno mieszkanie. Kolor nazywamy na pierwszym spotkaniu, zanim powstanie rysunek.</p></div>
          <Fan />
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="head"><h2>Trzy zestawy, cena za metr</h2><p className="lead">Każdy zestaw zaczyna się od kolażu. Różnią się tym, ile robimy za Ciebie potem.</p></div>
          <div className="book">{SETS.map((s, i) => (
            <a key={s.l} href={href(`/kupon/?zestaw=${s.l}`)} className="swatch" style={{ background: SW[i][0], ['--r' as string]: SW[i][1], minHeight: `${[340, 400, 460][i]}px` } as React.CSSProperties}>
              <span className="L" aria-hidden>{s.l}</span>
              <h3>{s.name}</h3>
              <ul>{SET_INCL[i].map(x => <li key={x}>{x}</li>)}</ul>
              <p className="price">{`${s.price} zł za m²`}</p>
            </a>
          ))}</div>
          <p style={{ textAlign: 'center', marginTop: 28 }}><a className="link" href={href('/zestawy/')}>Porównaj zestawy punkt po punkcie</a></p>
        </div>
      </section>

      <section className="sec" id="pokoj" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Złóż pokój i wytnij go z papieru</h2><p className="lead">Zaznacz meble z listy. Rysunek się buduje, cena się sumuje, a na koniec drukujesz wycinankę w skali 1:50 i kleisz pokój na kuchennym stole.</p></div>
          <Configurator />
        </div>
      </section>

      <section className="sec"><div className="wrap"><Coupon compact /></div></section>
    </>
  );
}
