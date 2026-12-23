'use client';
import { useState } from 'react';
import { href, zl } from '@/lib/base';
import { SETS } from '@/lib/data';
export default function SetCalc() {
  const [m2, setM2] = useState<number | null>(null);
  const [s, setS] = useState<number | null>(null);
  const v = s !== null && m2 ? SETS[s].price * m2 : null;
  return (
    <div className="calc">
      <div style={{ display: 'grid', gap: 18 }}>
        <label style={{ display: 'grid', gap: 8 }}><span className="m grey">Metraż</span><span style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(40px,8vh,64px)', lineHeight: 1 }}>{m2 === null ? <span style={{ opacity: .3 }}>0 m²</span> : `${m2} m²`}</span>
          <input type="range" min={20} max={200} value={m2 ?? 20} onChange={e => setM2(+e.target.value)}  /></label>
        <div><span className="m grey">Zestaw</span><div className="row" style={{ marginTop: 8 }}>{SETS.map((x, i) => <button key={x.l} className={`btn ${s === i ? 'b-ink' : 'b-ln'}`} style={{ fontFamily: 'var(--serif)', fontSize: 22, padding: '8px 24px' }} aria-pressed={s === i} onClick={() => setS(s === i ? null : i)}>{x.l}</button>)}</div></div>
      </div>
      <div aria-live="polite">{v !== null && s !== null ? <><p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(40px,8vh,64px)', color: 'var(--or)', lineHeight: 1 }}>{zl(v)}</p><p className="grey" style={{ margin: '10px 0 20px' }}>{`plus VAT 23%, płatne w trzech ratach, zestaw ${SETS[s].l} po ${SETS[s].price} zł/m²`}</p><a className="btn b-ink" href={href(`/kupon/?zestaw=${SETS[s].l}&m2=${m2}`)}>Przejdź do kuponu</a></> : <><p style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(40px,8vh,64px)', color: 'var(--ink)', opacity: .2, lineHeight: 1 }}>0 zł</p><p className="grey" style={{ margin: '10px 0 20px' }}>Przesuń suwak metrażu i wybierz zestaw A, B albo C</p></>}</div>
    </div>
  );
}
