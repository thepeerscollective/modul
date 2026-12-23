import type { Metadata } from 'next';
import { zl } from '@/lib/base';
import { FEATURES, SETS } from '@/lib/data';
import SetCalc from '@/components/SetCalc';
export const metadata: Metadata = { title: 'Zestawy i ceny', description: 'Trzy zestawy z ceną za metr: kolaż, komplet i pod klucz. Porównanie punkt po punkcie i kalkulator.' };
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(18px,3vh,32px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><h1 className="h2">Zestawy i ceny</h1><p className="lead">Cena za metr kwadratowy, bez niespodzianek. Możesz zacząć od kolażu i dokupić resztę później.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}>
        <div className="wrap" style={{ overflowX: 'auto' }}>
          <table className="tbl">
            <thead><tr><th scope="col"><span className="sr">Co dostajesz</span></th>{SETS.map(s => <th key={s.l} scope="col"><span style={{ fontSize: 44, lineHeight: 1 }}>{s.l}</span><br />{s.name}<br /><span style={{ fontFamily: 'var(--sans)', fontSize: 14 }}>{`${s.price} zł/m²`}</span></th>)}</tr></thead>
            <tbody>{FEATURES.map(([f, lvl]) => <tr key={f}><td>{f}</td>{[0, 1, 2].map(i => <td key={i} className={i >= lvl ? 'on' : ''}>{i >= lvl ? '●' : <span className="sr">nie</span>}</td>)}</tr>)}</tbody>
            <tfoot><tr><td><span className="hand">przykład: 54 m²</span></td>{SETS.map(s => <td key={s.l}>{zl(s.price * 54)}</td>)}</tr></tfoot>
          </table>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap"><div className="head"><h2>Policz swój metraż</h2></div><SetCalc /></div>
      </section>
    </>
  );
}
