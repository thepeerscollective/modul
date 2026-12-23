import type { Item } from '@/lib/data';

/** Flat nets of the chosen items on an A4 sheet at 1:50 (1 cm of furniture = 0.2 mm of paper). Cut solid lines, fold dashed ones, glue the tabs. */
export default function Cutout({ items }: { items: Item[] }) {
  const k = 1 / 5; // cm → mm at 1:50
  const nets: React.ReactNode[] = [];
  let x = 12, y = 34, rowH = 0;
  const tab = 3.5;
  for (const it of items) {
    const w = it.w * k, d = it.d * k, h = Math.max(it.h * k, it.kind === 'rug' ? 0 : 2);
    const flat = it.kind === 'rug';
    const bw = flat ? w : h + w + h, bh = flat ? d : 2 * d + 2 * h;
    if (x + bw + 10 > 198) { x = 12; y += rowH + 12; rowH = 0; }
    const ox = x + (flat ? 0 : h), oy = y + (flat ? 0 : d + h);
    const fill = it.color === 'orange' ? '#EDB8B0' : it.color === 'ink' ? '#B98394' : it.color === 'grey' ? '#C9C58F' : it.color === 'wood' ? '#E9D3A2' : '#FFFFFF';
    const R = (rx: number, ry: number, rw: number, rh: number, key: string) => <rect key={key} x={rx} y={ry} width={rw} height={rh} fill={fill} stroke="#111" strokeWidth=".25" strokeDasharray={key === 'base' ? undefined : '1.2 .8'} />;
    const T = (pts: string, key: string) => <polygon key={key} points={pts} fill="#fff" stroke="#111" strokeWidth=".2" />;
    nets.push(
      <g key={it.k}>
        {flat ? <rect x={ox} y={oy} width={w} height={d} fill={fill} stroke="#111" strokeWidth=".25" /> : <>
          {R(ox, oy, w, d, 'base')}
          {R(ox, oy - h, w, h, 'back')}
          {R(ox, oy - h - d, w, d, 'top')}
          {R(ox, oy + d, w, h, 'front')}
          {R(ox - h, oy, h, d, 'left')}
          {R(ox + w, oy, h, d, 'right')}
          {T(`${ox - h},${oy} ${ox - h + tab * .6},${oy - tab} ${ox - tab * .6},${oy - tab} ${ox},${oy}`, 't1')}
          {T(`${ox + w},${oy} ${ox + w + tab * .6},${oy - tab} ${ox + w + h - tab * .6},${oy - tab} ${ox + w + h},${oy}`, 't2')}
          {T(`${ox - h},${oy + d} ${ox - h + tab * .6},${oy + d + tab} ${ox - tab * .6},${oy + d + tab} ${ox},${oy + d}`, 't3')}
          {T(`${ox + w},${oy + d} ${ox + w + tab * .6},${oy + d + tab} ${ox + w + h - tab * .6},${oy + d + tab} ${ox + w + h},${oy + d}`, 't4')}
        </>}
        <text x={ox + 1} y={oy + Math.min(d, 6) - 1.2} fontSize="2.4" fontFamily="IBM Plex Mono, monospace">{it.k}</text>
      </g>
    );
    x += bw + 10; rowH = Math.max(rowH, bh + (flat ? 0 : 2));
  }
  return (
    <svg viewBox="0 0 210 297" xmlns="http://www.w3.org/2000/svg" aria-label="Wycinanka A4 w skali 1:50">
      <rect width="210" height="297" fill="#fff" />
      <text x="12" y="16" fontSize="7" fontWeight="700" fontFamily="Instrument Sans Variable, sans-serif" letterSpacing="-.3">Moduł</text>
      <text x="12" y="23" fontSize="2.6" fontFamily="Bricolage Grotesque Variable, sans-serif">Wycinanka, arkusz A4, skala 1:50. Tnij linie ciągłe, zaginaj przerywane, klej zakładki.</text>
      <line x1="12" y1="26" x2="198" y2="26" stroke="#111" strokeWidth=".3" />
      {nets}
      {items.length === 0 && <text x="105" y="150" textAnchor="middle" fontSize="4" fontFamily="IBM Plex Mono, monospace">ZAZNACZ POZYCJE, ŻEBY JE WYCIĄĆ</text>}
      <text x="12" y="288" fontSize="2.4" fontFamily="Bricolage Grotesque Variable, sans-serif">Bryły uproszczone, 1 cm mebla to 0,2 mm papieru. Pracownia Moduł, ul. Józefińska 14, Kraków.</text>
    </svg>
  );
}
