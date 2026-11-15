import type { Metadata } from 'next';
import { zl } from '@/lib/base';
import { FEATURES, SETS } from '@/lib/data';
import SetCalc from '@/components/SetCalc';
export const metadata: Metadata = { title: 'Zestawy i ceny' };
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(14px,3vh,28px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><div><span className="m or">02 — Zestawy · cennik</span><h1 className="h2">Zestawy <span className="sub2">A · B · C</span></h1></div><p className="grey" style={{ maxWidth: 440 }}>Cena za metr kwadratowy, bez niespodzianek. Możesz zacząć od A i dokupić B później.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}>
        <div className="wrap" style={{ overflowX: 'auto' }}>
          <table className="tbl">
            <thead><tr><th scope="col"><span className="m grey">Co dostajesz</span></th>{SETS.map((s, i) => <th key={s.l} scope="col" style={i === 1 ? { color: 'var(--or)' } : undefined}><span style={{ fontSize: 40, letterSpacing: '-.04em' }}>{s.l}</span><br />{s.name}<br /><span className="m">{s.price} zł/m²</span></th>)}</tr></thead>
            <tbody>{FEATURES.map(([f, lvl]) => <tr key={f}><td>{f}</td>{[0, 1, 2].map(i => <td key={i} className={i >= lvl ? 'on' : ''}>{i >= lvl ? '●' : '—'}</td>)}</tr>)}</tbody>
            <tfoot><tr><td><span className="m grey">Przykład: 54 m²</span></td>{SETS.map(s => <td key={s.l}>{zl(s.price * 54)}</td>)}</tr></tfoot>
          </table>
        </div>
      </section>
      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="wrap"><div className="head"><div><span className="m or">Kalkulator</span><h2>Policz swój metraż.</h2></div></div><SetCalc /></div>
      </section>
    </>
  );
}
