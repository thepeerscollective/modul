import type { Metadata } from 'next';
import { ADDRESS, MAIL, PHONE } from '@/lib/base';
import Coupon from '@/components/Coupon';
import { Img } from '@/components/ui';
export const metadata: Metadata = { title: 'Zamów kolaż', description: 'Wypełnij kupon, oddzwonimy w ciągu doby. Pierwsza rozmowa nic nie kosztuje.' };
export default function Page() {
  return (
    <section className="sec">
      <div className="wrap kup">
        <Coupon />
        <aside style={{ display: 'grid', gap: 16, alignContent: 'start' }}>
          <p className="hand">albo po prostu zadzwoń</p>
          <div><span className="m grey">Telefon</span><p style={{ fontFamily: 'var(--serif)', fontSize: 24 }}><a href="tel:+48124444444">{PHONE}</a></p></div>
          <div><span className="m grey">E-mail</span><p style={{ fontWeight: 600, fontSize: 18 }}><a href={`mailto:${MAIL}`}>{MAIL}</a></p></div>
          <div><span className="m grey">Pracownia</span><p style={{ fontWeight: 600, fontSize: 18 }}>{ADDRESS}</p><p className="grey" style={{ fontSize: 14.5 }}>poniedziałek–piątek 10–18</p></div>
          <span className="pin" style={{ ['--r' as string]: '2deg' } as React.CSSProperties}><Img n="s06" alt="Kupon przypięty do korkowej tablicy między próbkami tkanin" /></span>
          <p className="grey" id="rodo" style={{ fontSize: 13, lineHeight: 1.55 }}>Administratorem danych jest pracownia Moduł. Dane z kuponu służą tylko do kontaktu w sprawie zamówienia. Możesz poprosić o ich usunięcie mailem.</p>
        </aside>
      </div>
    </section>
  );
}
