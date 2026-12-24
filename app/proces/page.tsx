import type { Metadata } from 'next';
import { Img } from '@/components/ui';
import Gantt from '@/components/Gantt';
export const metadata: Metadata = { title: 'Proces', description: 'Od kuponu do kluczy w 14 tygodni: kolaż, rysunek kredkami, lista zakupów, budowa.' };
const ST: [string, string, string, string, string][] = [
  ['Rozmowa', 'Wypełniasz kupon albo dzwonisz. Oddzwaniamy w ciągu doby i przez 20 minut rozmawiamy o budżecie i terminie.', 'pr01', 'tydzień 0', 'kupon wypełniany piórem na bordowym aksamicie, obok herbata w porcelanie'],
  ['Pomiar', 'Przyjeżdżamy we dwoje z dalmierzem, aparatem i kawą. Mierzymy wszystko, łącznie z wysokością parapetów.', 'pr02', 'tydzień 1', 'dalmierz przy starej ścianie z łuszczącą się brzoskwiniową farbą'],
  ['Kolaż i rysunek', 'Rozkładamy tkaniny i płytki, wybieramy jeden mebel z duszą. Potem rysujemy kredkami każdy pokój w dwóch wariantach.', 'pr03', 'tygodnie 2–4', 'rysunek czerwonej sypialni kredkami, obok próbki aksamitu i płytek'],
  ['Lista zakupów', 'Dostajesz listę wszystkiego, co trzeba kupić: z wymiarem, ceną i linkiem. Albo kupujemy za Ciebie.', 'pr04', 'tygodnie 5–6', 'lista zakupów zasypana próbkami marmuru, płytek i tkanin'],
];
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(18px,3vh,32px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><h1 className="h2">Od kuponu do kluczy</h1><p className="lead">Czternaście tygodni dla zestawu C i 54 m². Na wykresie widać, w którym tygodniu co się dzieje.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><div className="wrap" style={{ overflowX: 'auto', paddingBottom: 8 }}><Gantt /></div></section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Pierwsze cztery kroki</h2></div>
          <ol className="steps">{ST.map(([t, d, im, w, f], i) => (
            <li key={t} style={{ ['--r' as string]: ['-2deg', '1.5deg', '-1deg', '2deg'][i] } as React.CSSProperties}>
              <span className="print"><Img n={im} alt={f} /></span>
              <div><p className="hand">{w}</p><h3>{t}</h3><p className="grey">{d}</p></div>
            </li>
          ))}</ol>
        </div>
      </section>
    </>
  );
}
