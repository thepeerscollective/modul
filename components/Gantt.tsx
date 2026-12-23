'use client';
import { useState } from 'react';
const ROWS: [string, number, number][] = [['Kupon i rozmowa', 0, 0], ['Pomiar', 1, 1], ['Kolaż i rysunek', 2, 4], ['Lista zakupów', 5, 6], ['Zamówienia mebli', 6, 9], ['Prace budowlane', 7, 11], ['Stolarka', 9, 12], ['Montaż i dostawy', 12, 13], ['Sprzątanie i klucze', 14, 14]];
/** The schedule reads like a train timetable. Click a week to see what happens in it. */
export default function Gantt() {
  const [t, setT] = useState<number | null>(null);
  const tt = t ?? -1;
  const now = ROWS.filter(r => tt >= r[1] && tt <= r[2]).map(r => r[0]);
  return (
    <>
      <div className="gantt" role="table" aria-label="Harmonogram, zestaw C, 54 m²">
        <span />{Array.from({ length: 15 }, (_, i) => <button key={i} className="w" onClick={() => setT(i)} aria-pressed={t === i} style={t === i ? { color: 'var(--or)', borderColor: 'var(--or)' } : undefined}>{i}</button>)}
        {ROWS.map(([l, a, b]) => (
          <div key={l} style={{ display: 'contents' }}>
            <span className="lbl">{l}</span>
            {Array.from({ length: 15 }, (_, i) => <span key={i} className={i >= a && i <= b ? `bar${b < tt ? ' done' : a <= tt && tt <= b ? ' now' : ''}` : ''} />)}
          </div>
        ))}
        {t !== null && <span className="today" style={{ left: `calc(200px + (100% - 200px) * ${(t + .5) / 15})` }}><span>{`tydzień ${t}`}</span></span>}
      </div>
      <p style={{ marginTop: 40 }} aria-live="polite">{t === null ? 'Kliknij tydzień nad wykresem, żeby zobaczyć, co się wtedy dzieje.' : `Tydzień ${t}: ${now.length ? now.join(', ').toLowerCase() : 'czekamy na dostawy'}`}</p>
    </>
  );
}
