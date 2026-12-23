import type { Metadata } from 'next';
import { Img } from '@/components/ui';
import Gantt from '@/components/Gantt';
export const metadata: Metadata = { title: 'Proces', description: 'Od kuponu do kluczy w 14 tygodni: kolaż, rysunek kredkami, lista zakupów, budowa.' };
const ST: [string, string, string, string][] = [
  ['Rozmowa', 'Wypełniasz kupon albo dzwonisz. Oddzwaniamy w ciągu doby i przez 20 minut rozmawiamy o budżecie i terminie.', 'pr01', 'kupon wypełniany długopisem na różowym obrusie'],
  ['Pomiar', 'Przyjeżdżamy we dwie z dalmierzem, aparatem i kawą. Mierzymy wszystko, łącznie z wysokością parapetów.', 'pr02', 'dalmierz przy starej ścianie ze sztukaterią'],
  ['Kolaż i rysunek', 'Rozkładamy tkaniny i płytki, wybieramy jeden mebel z duszą. Potem rysujemy kredkami każdy pokój w dwóch wariantach.', 'pr03', 'rysunek pokoju kredkami na stole, obok próbki aksamitu i mozaiki'],
  ['Lista zakupów', 'Dostajesz listę wszystkiego, co trzeba kupić: z wymiarem, ceną i linkiem. Albo kupujemy za Ciebie.', 'pr04', 'wydrukowana lista zakupów z próbkami tkanin i płytek'],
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
          <div className="steps4">{ST.map(([t, d, im, f]) => (
            <div key={t}><Img n={im} alt={f} /><h3>{t}</h3><p className="grey" style={{ fontSize: 15.5, marginTop: 6 }}>{d}</p></div>
          ))}</div>
        </div>
      </section>
    </>
  );
}
