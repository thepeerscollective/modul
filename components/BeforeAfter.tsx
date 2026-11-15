'use client';
import { useRef, useState } from 'react';
import { img } from '@/lib/base';
/** The same frame, before and after. Drag the line. */
export default function BeforeAfter({ a, b }: { a: string; b: string }) {
  const [x, setX] = useState(50);
  const el = useRef<HTMLDivElement>(null);
  const mv = (cx: number) => { const r = el.current!.getBoundingClientRect(); setX(Math.min(98, Math.max(2, ((cx - r.left) / r.width) * 100))); };
  return (
    <div className="ba" ref={el} style={{ ['--x' as string]: `${x}%` } as React.CSSProperties} role="slider" tabIndex={0} aria-label="Przed i po" aria-valuenow={Math.round(x)} aria-valuemin={0} aria-valuemax={100}
      onPointerDown={e => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); mv(e.clientX); }} onPointerMove={e => { if (e.buttons === 1) mv(e.clientX); }}
      onKeyDown={e => { if (e.key === 'ArrowLeft') setX(v => Math.max(2, v - 5)); if (e.key === 'ArrowRight') setX(v => Math.min(98, v + 5)); }}>
      <img src={img(a)} alt="Przed: pusty pokój, stara boazeria" draggable={false} />
      <img className="after" src={img(b)} alt="Po: ten sam kadr, regał i fotel" draggable={false} />
      <span className="handle" aria-hidden />
      <span className="m tagL">Przed · 2024</span><span className="m tagR">Po · 2025</span>
    </div>
  );
}
