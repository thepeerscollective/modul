'use client';
import { useState } from 'react';
const ROWS: [string, number, number][] = [['Kupon i rozmowa', 0, 0], ['Pomiar', 1, 1], ['Układ i aksonometria', 2, 4], ['Twój katalog', 5, 6], ['Zamówienia mebli', 6, 9], ['Prace budowlane', 7, 11], ['Stolarka', 9, 12], ['Montaż i dostawy', 12, 13], ['Sprzątanie i klucze', 14, 14]];
/** The schedule reads like a train timetable. Click a week to see what happens in it. */
export default function Gantt() {
  const [t, setT] = useState(5);
  const now = ROWS.filter(r => t >= r[1] && t <= r[2]).map(r => r[0]);
  return (
    <>
      <div className="gantt" role="table" aria-label="Harmonogram, zestaw C, 54 m²">
        <span />{Array.from({ length: 15 }, (_, i) => <button key={i} className="w" onClick={() => setT(i)} aria-pressed={t === i} style={t === i ? { color: 'var(--or)', borderColor: 'var(--or)' } : undefined}>T{i}</button>)}
        {ROWS.map(([l, a, b]) => (
          <div key={l} style={{ display: 'contents' }}>
            <span className="lbl">{l}</span>
            {Array.from({ length: 15 }, (_, i) => <span key={i} className={i >= a && i <= b ? `bar${b < t ? ' done' : a <= t && t <= b ? ' now' : ''}` : ''} />)}
          </div>
        ))}
        <span className="today" style={{ left: `calc(200px + (100% - 200px) * ${(t + .5) / 15})` }}><span>Dziś · T{t}</span></span>
      </div>
      <p className="m" style={{ marginTop: 34 }} aria-live="polite"><span className="or">Tydzień {t}:</span> {now.length ? now.join(' · ').toLowerCase() : 'oczekiwanie na dostawy'}</p>
    </>
  );
}
