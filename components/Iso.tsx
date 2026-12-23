import type { Item } from '@/lib/data';

const C = Math.cos(Math.PI / 6), S = Math.sin(Math.PI / 6);
const PAL: Record<string, [string, string, string]> = {
  ink: ['#7A3A50', '#5A2638', '#421A29'], orange: ['#E9A9A0', '#D88A80', '#BF6E66'], white: ['#FBF4EC', '#EADCCF', '#D8C6B6'],
  grey: ['#9A9552', '#7C773F', '#625E30'], wood: ['#E0C27C', '#C9A55C', '#AD8A43'],
};
type Box = { x: number; y: number; z: number; w: number; d: number; h: number; c: keyof typeof PAL | string };

/** Axonometric drawing engine: everything is a box, drawn the way a draughtswoman would. Units are centimetres. */
export default function Iso({ items, ghosts = [], room = [400, 340, 260], scale = 1, label = false, active, onPick, className, title }:
  { items: Item[]; ghosts?: Item[]; room?: [number, number, number]; scale?: number; label?: boolean; active?: string | null; onPick?: (k: string) => void; className?: string; title?: string }) {
  const [W, D, H] = room;
  const p = (x: number, y: number, z: number) => [(x - y) * C * scale, (x + y) * S * scale - z * scale] as const;
  const pts = (a: (readonly [number, number])[]) => a.map(v => v.join(',')).join(' ');
  const minX = -D * C * scale - 10, maxX = W * C * scale + 10, minY = -H * scale - 10, maxY = (W + D) * S * scale + 10;

  const boxes = (it: Item): Box[] => {
    const { x, y, w, d, h } = it; const c = it.color;
    switch (it.kind) {
      case 'rug': return [{ x, y, z: 0, w, d, h: 1, c: 'wood' }];
      case 'lamp': return [{ x: x + w / 2 - 3, y: y + d / 2 - 3, z: 0, w: 6, d: 6, h: h - 34, c: 'ink' }, { x, y, z: h - 36, w, d, h: 30, c }];
      case 'chair': return [{ x, y, z: 0, w, d, h: 30, c }, { x, y: y + d - 14, z: 30, w, d: 14, h: h - 10, c }];
      case 'sofa': return [{ x, y, z: 0, w, d, h: 42, c }, { x, y, z: 42, w: 18, d: d - 22, h: 18, c }, { x: x + w - 18, y, z: 42, w: 18, d: d - 22, h: 18, c }, { x, y: y + d - 22, z: 42, w, d: 22, h: h - 42, c }]; // back against the wall, seat facing the room
      case 'shelf': {
        const out: Box[] = []; const cols = 4, rows = 4, cw = w / cols, rh = h / rows;
        for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) out.push({ x: x + i * cw, y, z: j * rh, w: cw, d, h: rh, c: (i + j * 3) % 5 === 1 ? 'orange' : (i + j) % 4 === 2 ? 'white' : 'ink' });
        return out;
      }
      default: return [{ x, y, z: 0, w, d, h, c }];
    }
  };
  const face = (b: Box, k: string, dashed = false, hot = false) => {
    const pal = PAL[b.c] ?? PAL.ink;
    const { x, y, z, w, d, h } = b;
    const top = [p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)];
    const left = [p(x, y + d, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x, y + d, z + h)];
    const right = [p(x + w, y, z), p(x + w, y + d, z), p(x + w, y + d, z + h), p(x + w, y, z + h)];
    const st = { stroke: hot ? '#B5372B' : '#4A1F2E', strokeWidth: hot ? 2 : .9, strokeDasharray: dashed ? '4 3' : undefined, strokeLinejoin: 'round' as const };
    return (
      <g key={k}>
        <polygon points={pts(left)} fill={dashed ? 'none' : pal[1]} {...st} />
        <polygon points={pts(right)} fill={dashed ? 'none' : pal[2]} {...st} />
        <polygon points={pts(top)} fill={dashed ? 'none' : pal[0]} {...st} />
      </g>
    );
  };
  const order = (a: Item, b: Item) => (a.kind === 'rug' ? -1 : b.kind === 'rug' ? 1 : 0) || (a.x + a.w / 2 + a.y + a.d / 2) - (b.x + b.w / 2 + b.y + b.d / 2);
  const all = [...ghosts.map(g => ({ g: true, it: g })), ...items.map(it => ({ g: false, it }))].sort((a, b) => order(a.it, b.it));
  const grid: React.ReactNode[] = [];
  for (let i = 50; i < W; i += 50) grid.push(<line key={'gx' + i} x1={p(i, 0, 0)[0]} y1={p(i, 0, 0)[1]} x2={p(i, D, 0)[0]} y2={p(i, D, 0)[1]} stroke="#D9B9AE" strokeWidth=".6" />);
  for (let j = 50; j < D; j += 50) grid.push(<line key={'gy' + j} x1={p(0, j, 0)[0]} y1={p(0, j, 0)[1]} x2={p(W, j, 0)[0]} y2={p(W, j, 0)[1]} stroke="#D9B9AE" strokeWidth=".6" />);

  return (
    <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} className={className} role="img" aria-label={title ?? 'Rysunek aksonometryczny pokoju'}>
      <polygon points={pts([p(0, 0, 0), p(W, 0, 0), p(W, 0, H), p(0, 0, H)])} fill="#F2D9D0" stroke="#4A1F2E" strokeWidth="1.2" />
      <polygon points={pts([p(0, 0, 0), p(0, D, 0), p(0, D, H), p(0, 0, H)])} fill="#E6C4BA" stroke="#4A1F2E" strokeWidth="1.2" />
      <polygon points={pts([p(W * .55, 0, 90), p(W * .85, 0, 90), p(W * .85, 0, 230), p(W * .55, 0, 230)])} fill="#E8E2C9" stroke="#4A1F2E" strokeWidth="1" />
      <polygon points={pts([p(0, 0, 0), p(W, 0, 0), p(W, D, 0), p(0, D, 0)])} fill="#F6E9E0" stroke="#4A1F2E" strokeWidth="1.2" />
      {grid}
      {all.map(({ g, it }) => (
        <g key={it.k + (g ? 'g' : '')} onClick={onPick ? () => onPick(it.k) : undefined} style={onPick ? { cursor: 'pointer' } : undefined} className={g ? 'ghost' : 'solid'}>
          {boxes(it).map((b, i) => face(b, it.k + i, g, active === it.k))}
        </g>
      ))}
      {label && items.filter(i => i.kind !== 'rug').map((it, n) => { const [x, y] = p(it.x + it.w, it.y, it.h); return (
        <g key={'l' + it.k} transform={`translate(${x + 8},${y - 10})`}><circle r="9" fill="#B5372B" /><text textAnchor="middle" dy="3.5" fontSize="9" fontFamily="Bricolage Grotesque Variable, sans-serif" fill="#fff">{String(n + 1).padStart(2, '0')}</text></g>); })}
    </svg>
  );
}
