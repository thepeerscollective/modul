import type { Metadata } from 'next';
import { ADDRESS, MAIL, PHONE } from '@/lib/base';
import Coupon from '@/components/Coupon';
import { Img } from '@/components/ui';
export const metadata: Metadata = { title: 'Kupon zamówienia' };
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(14px,3vh,28px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><div><span className="m or">05 — Kupon zamówienia</span><h1 className="h2">Wytnij, <span className="sub2">wypełnij, wyślij.</span></h1></div><p className="grey" style={{ maxWidth: 440 }}>Albo zadzwoń. Odpowiadamy w 24 godziny, a pierwsza rozmowa nie kosztuje nic.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) minmax(0,.9fr)', gap: 'clamp(20px,3vw,40px)', alignItems: 'start' }}>
          <Coupon />
          <aside style={{ display: 'grid', gap: 14 }}>
            <p className="m grey">Lub</p>
            <div><span className="m grey">Telefon</span><p style={{ fontWeight: 700, fontSize: 22 }}><a href="tel:+48124444444">{PHONE}</a></p></div>
            <div><span className="m grey">E-mail</span><p style={{ fontWeight: 700, fontSize: 18 }}><a href={`mailto:${MAIL}`}>{MAIL}</a></p></div>
            <div><span className="m grey">Pracownia</span><p style={{ fontWeight: 700, fontSize: 18 }}>{ADDRESS}</p><p className="grey" style={{ fontSize: 14 }}>pon–pt 10–18</p></div>
            <Img n="s06" alt="Drzwi pracowni od ulicy" style={{ height: 'clamp(160px,30vh,320px)' }} /><p className="fig">Fig. S06 — drzwi pracowni od ulicy</p>
            <p className="m grey" id="rodo" style={{ fontSize: 9, lineHeight: 1.6 }}>Administratorem danych jest pracownia Moduł. Dane z kuponu służą tylko do kontaktu w sprawie zamówienia.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
