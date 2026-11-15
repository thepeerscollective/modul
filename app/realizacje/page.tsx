import type { Metadata } from 'next';
import Projects from '@/components/Projects';
export const metadata: Metadata = { title: 'Realizacje' };
export default function Page() {
  return (
    <>
      <section className="sec" style={{ paddingBottom: 'clamp(14px,3vh,28px)' }}>
        <div className="wrap head" style={{ marginBottom: 0 }}><div><span className="m or">01 — Realizacje · 9 pozycji</span><h1 className="h2">Realizacje <span className="sub2">1962—2026</span></h1></div><p className="grey" style={{ maxWidth: 440 }}>Każde mieszkanie ma numer katalogowy, metraż, zestaw i budżet. Tak jak w katalogu, możesz zamówić „to samo, tylko u mnie”.</p></div>
      </section>
      <section style={{ paddingBottom: 'var(--secpad)' }}><div className="wrap"><Projects /></div></section>
    </>
  );
}
