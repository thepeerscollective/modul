'use client';
import { useEffect, useState } from 'react';
import { SETS } from '@/lib/data';
import { zl } from '@/lib/base';

const ROOMS = ['salon', 'kuchnia', 'sypialnia', 'łazienka', 'całe mieszkanie'];
/** The order coupon: tick a set, type your square metres, see the estimate. Like the ones cut out of a 1962 catalogue. */
export default function Coupon({ compact = false }: { compact?: boolean }) {
  const [set, setSet] = useState<number | null>(null);
  const [m2, setM2] = useState<number | ''>('');
  const [rooms, setRooms] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [no, setNo] = useState('0064-1962');
  useEffect(() => { const p = new URLSearchParams(location.search); const z = p.get('zestaw'); if (z) setSet(Math.max(0, 'ABC'.indexOf(z.toUpperCase()))); const m = Number(p.get('m2')); if (m) setM2(m); setNo(`0064-${String(1000 + Math.floor(Math.random() * 9000))}`); }, []);
  const est = set === null ? 0 : SETS[set].price * (m2 || 0);
  if (sent) return (
    <div className="coupon" style={{ textAlign: 'center' }}>
      <p className="m or">Kupon nr {no} przyjęty</p>
      <h2 style={{ margin: '12px 0' }}>Dziękujemy. Dzwonimy w 24 h.</h2>
      <p className="lead" style={{ margin: '0 auto' }}>{set !== null && <>Zestaw {SETS[set].l} · {SETS[set].name}, </>}{m2 || '?'} m², szacunek {zl(est)}. Pierwsza rozmowa trwa 20 minut i nic nie kosztuje.</p>
    </div>
  );
  return (
    <form className="coupon" onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: 'grid', gap: 'clamp(12px,2.4vh,22px)' }}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div><h2 className="h3" style={{ fontSize: 'clamp(28px,5.4vh,48px)' }}>Wytnij i wyślij</h2><p className="grey">albo wypełnij online. Odpowiadamy w 24 godziny.</p></div>
        <p className="m">Kupon nr {no} · ważny do 31.12.2026 · konsultacja 0 zł</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1.4fr 1fr 1fr' : '1fr 1fr', gap: 16 }}>
        <div className="fld"><label htmlFor="cn">Imię i nazwisko</label><input id="cn" required autoComplete="name" /></div>
        <div className="fld"><label htmlFor="ct">Telefon</label><input id="ct" type="tel" required autoComplete="tel" /></div>
        <div className="fld"><label htmlFor="ce">E-mail</label><input id="ce" type="email" autoComplete="email" /></div>
        {!compact && <div className="fld"><label htmlFor="ca">Adres mieszkania</label><input id="ca" autoComplete="street-address" /></div>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: compact ? '1.6fr 1fr' : '1fr', gap: 16, alignItems: 'end' }}>
        <div className="fld"><span className="m grey" style={{ fontSize: 10 }}>Zaznacz zestaw</span>
          <div className="row" style={{ gap: 18 }}>{SETS.map((s, i) => <label className="xbox" key={s.l}><input type="radio" name="set" checked={set === i} onChange={() => setSet(i)} required />{s.l} · {s.name} <span className="m grey" style={{ fontSize: 10 }}>{s.price} zł/m²</span></label>)}</div>
        </div>
        <div className="fld"><label htmlFor="cm">Metraż (m²)</label><input id="cm" type="number" min={10} max={500} value={m2} placeholder="np. 54" onChange={e => setM2(e.target.value === '' ? '' : Number(e.target.value))} /></div>
      </div>
      {!compact && <>
        <div className="fld"><span className="m grey" style={{ fontSize: 10 }}>Pomieszczenia</span><div className="row" style={{ gap: 18 }}>{ROOMS.map(r => <label className="xbox" key={r}><input type="checkbox" checked={rooms.includes(r)} onChange={() => setRooms(rooms.includes(r) ? rooms.filter(x => x !== r) : [...rooms, r])} />{r}</label>)}</div></div>
        <div className="fld"><label htmlFor="cw">Co Ci przeszkadza w mieszkaniu? (opcjonalnie)</label><textarea id="cw" rows={3} placeholder="np. „Za mało miejsca na książki i rowery, kuchnia jest ciemna”" /></div>
      </>}
      <div className="row est" style={{ justifyContent: 'space-between', borderTop: '1px solid var(--ink)', paddingTop: 14 }}>
        <div>{set !== null && m2 ? <><span className="grey">Szacunek dla zestawu {SETS[set].l}, {m2} m²:</span><br /><b aria-live="polite">{zl(est)}</b></> : <><span className="grey">Szacunek</span><br /><b aria-live="polite" style={{ opacity: .3 }}>— zł</b><br /><span className="m grey" style={{ fontSize: 10 }}>zaznacz zestaw i wpisz metraż</span></>}</div>
        <div style={{ textAlign: 'right' }}><button className="btn b-ink" type="submit">Wyślij kupon</button><p className="m grey" style={{ fontSize: 9, marginTop: 8 }}>Wysyłając, zgadzasz się na kontakt w sprawie zamówienia.</p></div>
      </div>
    </form>
  );
}
