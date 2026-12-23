'use client';
import { useEffect, useRef, useState } from 'react';
import { img } from '@/lib/base';

/** The hero. A moodboard on paper: velvet, mosaic, terrazzo, fringe, stained glass, objects with tape.
 *  Slide it and every cut-out travels to the place it ends up in the room while a coloured-pencil
 *  drawing appears; slide further and the photo of the finished room is uncovered from the left. */
type P = { id: string; sw?: string; src?: string; x: number; y: number; w: number; ar?: number; r: number; to: [number, number]; tape?: boolean; note?: string };
const PIECES: P[] = [
  { id: 'velvet', sw: 'velvet', x: 5, y: 5, w: 19, r: -6, to: [33, 68], tape: true, note: 'aksamit na sofę' },
  { id: 'glass', sw: 'glass', x: 30, y: 4, w: 13, ar: .8, r: 7, to: [84, 34], tape: true, note: 'witraż w drzwiach' },
  { id: 'mosaic', sw: 'mosaic', x: 50, y: 7, w: 17, r: 4, to: [62, 28], note: 'mozaika do łazienki' },
  { id: 'screen', src: 'c07', x: 79, y: 3, w: 13, r: -3, to: [14, 40] },
  { id: 'fringe', sw: 'fringe', x: 4, y: 45, w: 26, ar: 2.6, r: 3, to: [32, 76], note: 'frędzle, koniecznie' },
  { id: 'terrazzo', sw: 'terrazzo', x: 36, y: 41, w: 16, r: -4, to: [50, 80], tape: true, note: 'lastryko na stolik' },
  { id: 'olive', sw: 'olive', x: 59, y: 40, w: 14, r: -9, to: [76, 70] },
  { id: 'chair', src: 'c05', x: 74, y: 42, w: 22, r: 4, to: [76, 68] },
  { id: 'lamp', src: 'c06', x: 6, y: 70, w: 11, r: -5, to: [62, 58] },
  { id: 'checker', sw: 'checker', x: 24, y: 66, w: 17, r: 8, to: [55, 92], tape: true, note: 'szachownica w przedpokoju' },
  { id: 'gold', sw: 'gold', x: 52, y: 70, w: 12, r: -2, to: [46, 30], note: 'mosiądz' },
];
/** flip to true once the object cut-outs c05, c06, c07 are in public/img */
const OBJECTS = false;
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
        <img className="lay room" src={img('h-room')} alt="Gotowy salon: różowe ściany, śliwkowa sofa z frędzlami, oliwkowy fotel, czarny parawan, szachownica przed kamiennym portalem" />
        <span className="edge" aria-hidden />
        {PIECES.filter(p => !bad[p.id] && (OBJECTS || !p.src)).map(p => {
          const cx = p.x + p.w / 2, cy = p.y + (p.w * (bw / bh)) / (p.ar ?? 1) / 2;
          return (
            <div key={p.id} className="piece" aria-hidden style={{ ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`, ['--w' as string]: `${p.w}%`, ['--r' as string]: `${p.r}deg`, ['--ar' as string]: p.ar ?? 1, ['--dx' as string]: `${((p.to[0] - cx) / 100) * bw}px`, ['--dy' as string]: `${((p.to[1] - cy) / 100) * bh}px`, visibility: t >= .99 ? 'hidden' : undefined } as React.CSSProperties}>
              {p.sw ? <span className={`sw ${p.sw}`} /> : <img src={img(p.src!)} alt="" onError={() => setBad(b => ({ ...b, [p.id]: true }))} />}
              {p.tape && <span className="tape" />}
              {p.note && <span className="pn">{p.note}</span>}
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
