import type { Metadata } from 'next';
import { Img } from '@/components/ui';
import Gantt from '@/components/Gantt';
export const metadata: Metadata = { title: 'Proces' };
const ST: [string, string, string, string][] = [
  ['Kupon', 'Wypełniasz kupon albo dzwonisz. Oddzwaniamy w 24 h, rozmawiamy 20 minut o budżecie i terminie.', 'pr01', 'telefon i kupon na biurku pracowni'],
  ['Pomiar', 'Przyjeżdżamy we dwie z dalmierzem, aparatem i kawą. Mierzymy wszystko, łącznie z wysokością parapetów.', 'pr02', 'projektantka mierzy pokój dalmierzem'],
  ['Rysunek', 'Dwa warianty układu i aksonometria każdego pokoju. Rysujemy ręcznie i cyfrowo.', 'pr03', 'ręczny rysunek aksonometrii na kalce'],
  ['Twój katalog', 'Dostajesz katalog swojego mieszkania: każda pozycja z numerem, wymiarem, ceną i linkiem.', 'pr04', 'wydrukowany katalog mieszkania na stole'],
];
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(14px,3vh,28px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><div><span className="m or">03 — Proces · 14 tygodni</span><h1 className="h2">Od kuponu <span className="sub2">do kluczy.</span></h1></div><p className="grey" style={{ maxWidth: 440 }}>Harmonogram jak rozkład jazdy. Wiesz, w którym tygodniu jesteś i co się teraz dzieje.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><div className="wrap"><p className="m" style={{ marginBottom: 12 }}>Harmonogram · zestaw C · 54 m² · kliknij tydzień</p><Gantt /></div></section>
      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="wrap grid4">{ST.map(([t, d, im, f], i) => (
          <div key={t} style={{ display: 'grid', gap: 8, alignContent: 'start' }}>
            <span style={{ fontWeight: 700, fontSize: 'clamp(40px,8vh,64px)', letterSpacing: '-.05em', lineHeight: .9 }}>{String(i + 1).padStart(2, '0')}</span>
            <h3>{t}</h3><p className="grey" style={{ fontSize: 15 }}>{d}</p>
            <Img n={im} alt={f} style={{ height: 'clamp(140px,26vh,260px)' }} /><p className="fig">Fig. {im.toUpperCase()} — {f}</p>
          </div>
        ))}</div>
      </section>
    </>
  );
}
