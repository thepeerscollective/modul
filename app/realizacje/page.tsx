import type { Metadata } from 'next';
import Projects from '@/components/Projects';
export const metadata: Metadata = { title: 'Realizacje', description: 'Jedenaście mieszkań w Krakowie: metraż, zestaw, budżet i to, co kupiliśmy.' };
export default function Page() {
  return (
    <section className="sec wall" style={{ minHeight: 'var(--avail)' }}>
      <div className="wrap">
        <div className="head"><h1 className="h2">Realizacje</h1><p className="lead">Jedenaście mieszkań w Krakowie. Przy każdym podajemy metraż, zestaw i budżet, a w środku listę tego, co kupiliśmy, z cenami.</p></div>
        <Projects />
      </div>
    </section>
  );
}
