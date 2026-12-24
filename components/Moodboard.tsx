'use client';
import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/base';

/** The hero. A moodboard on paper: cut-out photos of velvet, mosaic, terrazzo, fringe, stained glass and objects.
 *  Slide it and every cut-out travels to the place it ends up in the room while a coloured-pencil
 *  drawing appears; slide further and the photo of the finished room is uncovered from the left. */
type P = { id: string; src: string; x: number; y: number; w: number; ar: number; r: number; to: [number, number]; tape?: boolean; note?: string; nm?: boolean };
const PIECES: P[] = [
  { id: 'screen', src: 'c07', x: 41, y: 2, w: 11, ar: .334, r: -2, to: [64, 40] },
  { id: 'mosaic', src: 'c02', x: 22, y: 18, w: 16, ar: .993, r: 5, to: [4, 48], note: 'mozaika do łazienki', nm: true },
  { id: 'velvet', src: 'c01', x: 2, y: 3, w: 19, ar: .872, r: -8, to: [78, 59], tape: true, note: 'aksamit na sofę' },
  { id: 'glass', src: 'c08', x: 54, y: 6, w: 17, ar: .993, r: 7, to: [10, 26], tape: true, note: 'witraż w drzwiach' },
  { id: 'mirror', src: 'c10', x: 75, y: 3, w: 19, ar: .929, r: -4, to: [35, 30], note: 'złote lustro', nm: true },
  { id: 'fringe', src: 'c04', x: 3, y: 42, w: 28, ar: 1.515, r: 4, to: [85, 72], note: 'frędzle, koniecznie' },
  { id: 'terrazzo', src: 'c03', x: 37, y: 45, w: 17, ar: .961, r: -6, to: [60, 73], tape: true, note: 'lastryko na stolik' },
  { id: 'chair', src: 'c05', x: 62, y: 40, w: 28, ar: 1.042, r: 3, to: [20, 62], note: 'fotel z giełdy' },
  { id: 'lamp', src: 'c06', x: 5, y: 71, w: 10, ar: .635, r: -6, to: [26, 38] },
  { id: 'checker', src: 'c09', x: 19, y: 73, w: 26, ar: 1.974, r: -3, to: [40, 62], tape: true, note: 'szachownica przed kominkiem' },
];
const STOPS: [string, number][] = [['kolaż', 0], ['rysunek', 100], ['pokój', 200]];

export default function Moodboard() {
  const [v, setV] = useState(0);
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const [size, setSize] = useState([600, 750]);
  const board = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = board.current; if (!el) return;
    const ro = new ResizeObserver(() => setSize([el.clientWidth, el.clientHeight]));
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const t = Math.min(1, v / 100), sk = Math.min(1, Math.max(0, (v - 25) / 75)), rm = Math.max(0, (v - 100) / 100);
  const stage = v < 50 ? 0 : v < 150 ? 1 : 2;
  const [bw, bh] = size;
  return (
    <div className="board-wrap">
      <div className="board" ref={board} style={{ ['--t' as string]: t, ['--sk' as string]: sk, ['--rm' as string]: rm } as React.CSSProperties}>
        <img className="lay sketch" src={img('h-sketch')} alt="" aria-hidden />
        <img className="lay room" src={img('h-room')} alt="Gotowy salon: różowe ściany, śliwkowa sofa z frędzlami, oliwkowy fotel, czarny parawan z żurawiem, lustro w złotej ramie nad kominkiem, stolik z lastryko" />
        <span className="edge" aria-hidden />
        {PIECES.filter(p => !bad[p.id]).map(p => {
          const cx = p.x + p.w / 2, cy = p.y + (p.w * (bw / bh)) / p.ar / 2;
          return (
            <div key={p.id} className="piece" aria-hidden style={{ ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`, ['--w' as string]: `${p.w}%`, ['--r' as string]: `${p.r}deg`, ['--ar' as string]: p.ar, ['--dx' as string]: `${((p.to[0] - cx) / 100) * bw}px`, ['--dy' as string]: `${((p.to[1] - cy) / 100) * bh}px`, visibility: t >= .99 ? 'hidden' : undefined } as React.CSSProperties}>
              <img src={img(p.src)} alt="" draggable={false} onError={() => setBad(b => ({ ...b, [p.id]: true }))} />
              {p.tape && <span className="tape" />}
              {p.note && <span className={p.nm ? 'pn nm' : 'pn'}>{p.note}</span>}
            </div>
          );
        })}
      </div>
      <div className="dial">
        <input type="range" min={0} max={200} step={1} value={v} onChange={e => setV(+e.target.value)} aria-label="Od kolażu do gotowego pokoju" aria-valuetext={STOPS[stage][0]} />
        <div className="stops">{STOPS.map(([l, s], i) => <button key={l} type="button" aria-pressed={stage === i} onClick={() => setV(s)}>{l}</button>)}</div>
        <p className="hand" aria-hidden>{stage === 0 ? 'przesuń w prawo, a kolaż zamieni się w pokój' : stage === 1 ? 'rysunek kredkami, tak dostajesz projekt' : 'gotowy pokój, już z meblami'}</p>
      </div>
    </div>
  );
}
