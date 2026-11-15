'use client';
import { useState } from 'react';
import { ITEMS, type Item } from '@/lib/data';
import { zl } from '@/lib/base';
import Iso from './Iso';

const ROOMS: { n: string; t: string; items: Item[]; room: [number, number, number] }[] = [
  { n: 'Rys. 1', t: 'Salon', items: ITEMS, room: [400, 340, 260] },
  { n: 'Rys. 2', t: 'Kuchnia', room: [300, 260, 260], items: [
    { k: 'K-610', name: 'Zabudowa kuchenna, fornir dąb', price: 34000, w: 260, d: 60, h: 90, x: 20, y: 0, color: 'wood' },
    { k: 'K-611', name: 'Szafki górne', price: 0, w: 260, d: 35, h: 70, x: 20, y: 0, color: 'white' },
    { k: 'K-640', name: 'Stół okrągły, dąb', price: 3200, w: 100, d: 100, h: 75, x: 120, y: 140, color: 'wood' },
    { k: 'K-412', name: 'Lampa nad stołem', price: 420, w: 45, d: 45, h: 200, x: 150, y: 170, color: 'orange', kind: 'lamp' },
  ] },
  { n: 'Rys. 3', t: 'Sypialnia', room: [320, 300, 260], items: [
    { k: 'K-701', name: 'Łóżko 160, len', price: 4800, w: 160, d: 200, h: 45, x: 80, y: 40, color: 'white' },
    { k: 'K-702', name: 'Szafa na wymiar', price: 7600, w: 40, d: 260, h: 240, x: 0, y: 20, color: 'ink' },
    { k: 'K-366', name: 'Fotel 366, oranż', price: 2800, w: 70, d: 70, h: 55, x: 250, y: 200, color: 'orange', kind: 'chair' },
  ] },
];

/** Click any element of a drawing to read its catalogue card. */
export default function Plans() {
  const [sel, setSel] = useState<{ r: number; k: string } | null>(null);
  const it = sel ? ROOMS[sel.r].items.find(i => i.k === sel.k)! : null;
  return (
    <>
      <div className="grid3">{ROOMS.map((r, i) => (
        <figure key={r.t} className="plans-svg" style={{ display: "grid", gap: 6 }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'baseline', borderTop: '1.5px solid var(--ink)', paddingTop: 8 }}><span className="m or">{r.n}</span><h3>{r.t}</h3></div>
          <Iso items={r.items.filter(x => !(i === 1 && x.k === 'K-611'))} room={r.room} active={sel && sel.r === i ? sel.k : null} onPick={k => setSel({ r: i, k })} title={`${r.n}: ${r.t}`} />
        </figure>
      ))}</div>
      <div className="row" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--ink)', borderBottom: '1px solid var(--ink)', padding: '12px 0', marginTop: 12 }} aria-live="polite">
        {it ? <><span className="m or">Karta {it.k}</span><b style={{ fontWeight: 700, fontSize: 20 }}>{it.name}</b><span className="m">{it.w}×{it.d}×{it.h} cm</span><span className="m" style={{ fontSize: 14 }}>{it.price ? zl(it.price) : 'w cenie zabudowy'}</span></> : <><span className="m grey">Karta —</span><b style={{ fontWeight: 700, fontSize: 20, opacity: .3 }}>kliknij mebel na rysunku</b><span /></>}
      </div>
      <p className="m grey" style={{ marginTop: 8, fontSize: 10 }}>Kliknij element rysunku, żeby zobaczyć jego kartę katalogową</p>
    </>
  );
}
