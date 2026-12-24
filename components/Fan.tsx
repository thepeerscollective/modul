'use client';
import { useEffect, useRef, useState } from 'react';
import { href, img, zl } from '@/lib/base';
import { PALETTE, PROJECTS } from '@/lib/data';

/** A paint fan deck: one strip per flat, in that flat's leading colour. Point at a strip and the flat
 *  shows up next to it; click and you are in. Nothing is picked until you pick. */
export default function Fan() {
  const [on, setOn] = useState<string | null>(null);
  const n = PROJECTS.length, step = 120 / (n - 1);
  const box = useRef<HTMLDivElement>(null); const [k, setK] = useState(1);
  useEffect(() => { const el = box.current; if (!el) return; const ro = new ResizeObserver(() => setK(Math.min(1, el.clientWidth / 790))); ro.observe(el); return () => ro.disconnect(); }, []);
  const p = on ? PROJECTS.find(x => x.id === on)! : null;
  return (
    <div className="fan-in">
      <div className="fan-box" ref={box} style={{ height: 520 * k }}>
      <div className="fan" style={{ transform: `translateX(-50%) scale(${k})` }} onMouseLeave={() => setOn(null)}>
        {PROJECTS.map((x, i) => {
          const [name, hex] = PALETTE[x.id][0];
          const light = parseInt(hex.slice(1, 3), 16) * .3 + parseInt(hex.slice(3, 5), 16) * .59 + parseInt(hex.slice(5, 7), 16) * .11 > 150;
          return (
            <a key={x.id} href={href(`/realizacje/${x.id.toLowerCase()}/`)} className={on === x.id ? 'on' : ''}
              style={{ ['--a' as string]: `${-60 + i * step}deg`, ['--c' as string]: hex, ['--tc' as string]: light ? '#4A1F2E' : '#FBF4EC', zIndex: on === x.id ? 30 : i } as React.CSSProperties}
              onMouseEnter={() => setOn(x.id)} onFocus={() => setOn(x.id)} aria-label={`${name}, ${x.name}`}>
              <span className="chip" aria-hidden><b style={name.length > 9 && !name.includes(' ') ? { fontSize: 13.5 } : undefined}>{name}</b><i>{x.district}</i></span>
            </a>
          );
        })}
        <span className="rivet" aria-hidden />
      </div>
      </div>
      <div className="fan-pv" aria-live="polite">
        {p ? (
          <>
            <span className="frame paint" style={{ ['--fc' as string]: PALETTE[p.id][0][1], ['--ar' as string]: '4/5' } as React.CSSProperties}><div className="ph"><img src={img(p.img)} alt={p.alt} /></div></span>
            <p className="hand">{PALETTE[p.id].map(c => c[0]).join(', ')}</p>
            <b className="fan-n">{p.name}</b>
            <span className="grey">{`${p.m2} m², zestaw ${p.set}, ${zl(p.budget)}`}</span>
          </>
        ) : <p className="hand fan-hint">najedź na pasek wachlarza, a pokażemy mieszkanie w tym kolorze</p>}
      </div>
    </div>
  );
}
