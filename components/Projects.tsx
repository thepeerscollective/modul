'use client';
import { useState } from 'react';
import { href, zl } from '@/lib/base';
import { FAMILIES, FAMILY, PROJECTS, PALETTE } from '@/lib/data';
import { Img } from './ui';

const F: [string, string][] = [['kawalerka', 'Kawalerki'], ['mieszkanie', '2–3 pokoje'], ['loft', 'Lofty'], ['dom', 'Domy'], ['A', 'Zestaw A'], ['B', 'Zestaw B'], ['C', 'Zestaw C']];
const AR = ['4/5', '1/1', '3/4', '5/4', '4/5', '3/4', '1/1', '4/5', '5/4', '3/4', '4/5'];
/** All projects hung on the wall. Nothing is filtered until you pick. */
export default function Projects() {
  const [f, setF] = useState<string | null>(null);
  const ok = (p: (typeof PROJECTS)[number]) => !f || p.type === f || p.set === f || FAMILY[p.id] === f;
  const n = PROJECTS.filter(ok).length;
  return (
    <>
      <div className="row" style={{ marginBottom: 'clamp(22px,4vh,40px)', gap: 8 }} role="group" aria-label="Filtr">
        {F.map(([k, l]) => <button key={k} className={`btn ${f === k ? 'b-or' : 'b-ln'}`} style={{ padding: '9px 16px', fontSize: 14.5 }} aria-pressed={f === k} onClick={() => setF(f === k ? null : k)}>{l}</button>)}
        <span className="fam" role="group" aria-label="Kolor">{FAMILIES.map(([k, c]) => <button key={k} className={`famchip${f === k ? ' on' : ''}`} style={{ ['--c' as string]: c } as React.CSSProperties} aria-pressed={f === k} onClick={() => setF(f === k ? null : k)}><i aria-hidden />{k}</button>)}</span>
        <span className="hand" style={{ marginLeft: 'auto', color: 'var(--cream)' }} aria-live="polite">{f ? `pasuje ${n} z ${PROJECTS.length}` : `wszystkie ${PROJECTS.length}`}</span>
      </div>
      <div className="hang hang-all">{PROJECTS.map((p, i) => (
        <a key={p.id} href={href(`/realizacje/${p.id.toLowerCase()}/`)} className={ok(p) ? '' : 'off'} aria-hidden={!ok(p)} tabIndex={ok(p) ? 0 : -1} style={{ gridColumn: `span 4`, marginTop: `${[0, 48, 16, 24, 0, 56, 8, 40, 0, 32, 12][i]}px` }}>
          <span className="frame paint" style={{ ['--fc' as string]: PALETTE[p.id][0][1], ['--ar' as string]: AR[i] } as React.CSSProperties}><Img n={p.img} alt={p.alt} /></span>
          <span className="tag2"><b>{p.name}</b><span>{`${p.m2} m², ${p.rooms}, zestaw ${p.set}, ${zl(p.budget)}`}</span></span>
        </a>
      ))}</div>
    </>
  );
}
