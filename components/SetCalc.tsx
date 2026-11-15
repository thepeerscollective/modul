'use client';
import { useState } from 'react';
import { href, zl } from '@/lib/base';
import { SETS } from '@/lib/data';
export default function SetCalc() {
  const [m2, setM2] = useState<number | null>(null);
  const [s, setS] = useState<number | null>(null);
  const v = s !== null && m2 ? SETS[s].price * m2 : null;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 'clamp(20px,3vw,48px)', alignItems: 'center', borderTop: '1.5px solid var(--ink)', paddingTop: 20 }}>
      <div style={{ display: 'grid', gap: 18 }}>
        <label style={{ display: 'grid', gap: 8 }}><span className="m grey">Metraż</span><span style={{ fontWeight: 700, fontSize: 'clamp(40px,8vh,64px)', letterSpacing: '-.04em', lineHeight: 1 }}>{m2 ?? '—'} m²</span>
          <input type="range" min={20} max={200} value={m2 ?? 110} className={m2 === null ? 'untouched' : ''} onChange={e => setM2(+e.target.value)} style={{ accentColor: 'var(--or)' }} /></label>
        <div><span className="m grey">Zestaw</span><div className="row" style={{ marginTop: 8 }}>{SETS.map((x, i) => <button key={x.l} className={`btn ${s === i ? 'b-ink' : 'b-ln'}`} style={{ fontSize: 22, padding: '10px 22px' }} aria-pressed={s === i} onClick={() => setS(s === i ? null : i)}>{x.l}</button>)}</div></div>
      </div>
      <div aria-live="polite">{v !== null && s !== null ? <><p style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(40px,8vh,64px)', color: 'var(--or)', lineHeight: 1 }}>{zl(v)}</p><p className="m grey" style={{ margin: '10px 0 20px' }}>+ VAT 23% · płatne w 3 ratach · zestaw {SETS[s].l} · {SETS[s].price} zł/m²</p><a className="btn b-ink" href={href(`/kupon/?zestaw=${SETS[s].l}&m2=${m2}`)}>Przejdź do kuponu</a></> : <><p style={{ fontFamily: 'var(--mono)', fontSize: 'clamp(40px,8vh,64px)', color: 'var(--ink)', opacity: .2, lineHeight: 1 }}>— zł</p><p className="m grey" style={{ margin: '10px 0 20px' }}>Przesuń suwak metrażu i wybierz zestaw A, B albo C</p></>}</div>
    </div>
  );
}
