'use client';
import { useState } from 'react';
import { ITEMS } from '@/lib/data';
import { zl } from '@/lib/base';
import Iso from './Iso';
import Cutout from './Cutout';

/** Tick catalogue items: the drawing builds, the price adds up, and you can print the room as a 1:50 cut-out. */
export default function Configurator() {
  const [on, setOn] = useState<Record<string, boolean>>({});
  const chosen = ITEMS.filter(i => on[i.k]);
  const ghosts = ITEMS.filter(i => !on[i.k]);
  const total = chosen.reduce((s, i) => s + i.price, 0);
  return (
    <div className="cfg">
      <div>
        <ul className="items">{ITEMS.map(i => (
          <li key={i.k}><label>
            <input type="checkbox" checked={!!on[i.k]} onChange={() => setOn({ ...on, [i.k]: !on[i.k] })} />
            <span className="nm"><small>{i.k}</small><span>{i.name}</span></span>
            <span className="pr">{zl(i.price)}<small>{i.w}×{i.d}{i.kind === 'rug' ? '' : `×${i.h}`} cm</small></span>
          </label></li>
        ))}</ul>
        <div className="total" aria-live="polite"><span style={{ fontWeight: 700, fontSize: 20 }}>Twój pokój</span><b>{zl(total)}</b></div>
        <p className="m grey" style={{ fontSize: 10, marginTop: 4 }}>{chosen.length ? `${zl(total)} za meble · projekt liczymy osobno` : 'Zaznacz pozycje z listy, a rysunek obok zacznie się budować'}</p>
      </div>
      <div className="draw">
        <Iso items={chosen} ghosts={ghosts} title="Twój pokój, rysunek budowany z zaznaczonych pozycji" />
        <p className="fig">Rys. 2 — Twój pokój, 4,0 × 3,4 m{!chosen.length ? ' · pusty pokój, kontury pokazują, gdzie stanie każdy mebel' : ghosts.length ? ` · ${ghosts.map(g => g.k).join(', ')}: nie wybrane (linia przerywana)` : ''}</p>
      </div>
      <div className="sheet">
        <span className="m">Arkusz A4 · 1:50</span>
        <Cutout items={chosen} />
        <button className="btn b-or" onClick={() => window.print()} style={{ justifyContent: 'center' }}>Drukuj wycinankę (PDF)</button>
        <p className="m grey" style={{ fontSize: 9, lineHeight: 1.5 }}>W oknie druku wybierz „Zapisz jako PDF” albo drukarkę. Skala 100%.</p>
      </div>
      <div id="cutout" style={{ display: 'none' }} aria-hidden><Cutout items={chosen} /></div>
    </div>
  );
}
