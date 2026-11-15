'use client';
import { useState } from 'react';
import { href, zl } from '@/lib/base';
import { PROJECTS } from '@/lib/data';
import { Img } from './ui';

const F: [string, string][] = [['all', 'Wszystkie'], ['kawalerka', 'Kawalerki'], ['mieszkanie', '2–3 pokoje'], ['loft', 'Lofty'], ['dom', 'Domy'], ['A', 'Zestaw A'], ['B', 'Zestaw B'], ['C', 'Zestaw C']];
export default function Projects() {
  const [f, setF] = useState('all');
  const list = PROJECTS.filter(p => f === 'all' || p.type === f || p.set === f);
  return (
    <>
      <div className="row" style={{ marginBottom: 'clamp(14px,3vh,28px)', gap: 8 }} role="group" aria-label="Filtr">{F.map(([k, l]) => <button key={k} className={`btn ${f === k ? 'b-ink' : 'b-ln'}`} style={{ padding: '9px 14px', fontSize: 14 }} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}<span className="m grey" style={{ marginLeft: 'auto' }} aria-live="polite">{list.length} pozycji</span></div>
      <div className="grid3">{list.map(p => (
        <a className="card" key={p.id} href={href(`/realizacje/${p.id.toLowerCase()}/`)}>
          <div className="top"><span className="m or">Nr kat. {p.id}</span><span className="m">Zestaw {p.set}</span></div>
          <Img n={p.img} alt={p.name} />
          <p className="fig">Fig. {p.img.toUpperCase()} — {p.name.toLowerCase()}</p>
          <h3>{p.name}</h3>
          <div className="facts"><span><span className="m">Metraż</span><b>{p.m2} m²</b></span><span><span className="m">Budżet</span><b>{zl(p.budget)}</b></span><span><span className="m">Czas</span><b>12 tyg.</b></span></div>
        </a>
      ))}</div>
    </>
  );
}
