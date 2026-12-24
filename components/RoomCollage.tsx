'use client';
import { useState } from 'react';
import { img } from '@/lib/base';
import { BUY, PALETTE, SPOT, project } from '@/lib/data';

/** The collage this flat started from: the things we bought, cut out and laid on paper next to the
 *  three paint chips. Slide it and every cut-out travels to where it stands in the photo. */
const SLOTS: [number, number, number][] = [[5, 4, -6], [52, 3, 5], [29, 27, 3], [66, 33, -4], [7, 52, 4]];
const CHIPS: [number, number, number][] = [[44, 64, -5], [62, 68, 3], [80, 63, -2]];

export default function RoomCollage({ id }: { id: string }) {
  const [v, setV] = useState(0);
  const p = project(id), items = BUY[id], pal = PALETTE[id];
  const t = v / 100;
  return (
    <div className="rc">
      <div className="rc-txt">
        <h2>Kolaż, od którego się zaczęło</h2>
        <p className="lead">Na pierwszym spotkaniu rzeczy z listy leżały na stole obok trzech próbek koloru. Przesuń suwak, a każda trafi na swoje miejsce.</p>
        <div className="dial">
          <input type="range" min={0} max={100} value={v} onChange={e => setV(+e.target.value)} aria-label="Od kolażu do zdjęcia mieszkania" aria-valuetext={v < 50 ? 'kolaż' : 'zdjęcie'} />
          <div className="stops"><button type="button" aria-pressed={v < 50} onClick={() => setV(0)}>kolaż</button><button type="button" aria-pressed={v >= 50} onClick={() => setV(100)}>zdjęcie</button></div>
        </div>
      </div>
      <div className="rc-board" style={{ ['--t' as string]: t } as React.CSSProperties}>
        <img className="rc-photo" src={img(p.img)} alt={p.alt} />
        {items.slice(0, 5).map(([name, , , , im], i) => {
          const [x, y, r] = SLOTS[i], [tx, ty] = SPOT[im] ?? [50, 50], w = 26;
          return (
            <div key={im} className="rc-piece" aria-hidden style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, ['--r' as string]: `${r}deg`, ['--dx' as string]: `${tx - (x + w / 2)}cqw`, ['--dy' as string]: `${ty - (y + w * .4)}cqh` } as React.CSSProperties}>
              <span className="sh"><span className="ph"><img src={img(im)} alt="" /></span></span>
              <span className="pn">{name.charAt(0).toLowerCase() + name.slice(1)}</span>
            </div>
          );
        })}
        {pal.map(([n, h], i) => {
          const [x, y, r] = CHIPS[i];
          return <span key={n} className="rc-chip" aria-hidden style={{ left: `${x}%`, top: `${y}%`, ['--c' as string]: h, ['--r' as string]: `${r}deg` } as React.CSSProperties}><i /><b>{n}</b></span>;
        })}
      </div>
    </div>
  );
}
