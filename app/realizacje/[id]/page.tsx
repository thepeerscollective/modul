import type { Metadata } from 'next';
import { href, zl } from '@/lib/base';
import { BUY, PALETTE, PROJECTS, SETS, project } from '@/lib/data';
import { Img } from '@/components/ui';
import Plans from '@/components/Plans';
import RoomCollage from '@/components/RoomCollage';

export function generateStaticParams() { return PROJECTS.map(p => ({ id: p.id.toLowerCase() })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> { const { id } = await params; const p = project(id); return { title: p.name, description: p.desc }; }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const p = project(id);
  const set = SETS.find(s => s.l === p.set)!;
  const bought = BUY[p.id];
  const sum = bought.reduce((s, b) => s + b[3], 0);
  const i = PROJECTS.indexOf(p); const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <>
      <section className="phero">
        <div className="wrap phero-in">
          <div>
            <p className="crumb"><a href={href('/realizacje/')}>Realizacje</a> / {`${p.year}`}</p>
            <h1>{p.name}</h1>
            <p className="lead" style={{ marginTop: 18 }}>{p.desc}</p>
            <dl className="facts">
              <dt>Metraż</dt><dd>{`${p.m2} m²`}</dd><dt>Pokoje</dt><dd>{p.rooms}</dd>
              <dt>Zestaw</dt><dd>{`${set.l}, ${set.name.toLowerCase()}`}</dd><dt>Budżet</dt><dd>{zl(p.budget)}</dd>
              <dt>Czas</dt><dd>{`${p.weeks} tygodni`}</dd><dt>Rok</dt><dd>{p.year}</dd>
            </dl>
            <div className="pchips" aria-label="Kolory tego mieszkania">{PALETTE[p.id].map(([n, h], i) => (
              <span key={n} className="pchip" style={{ ['--c' as string]: h, ['--r' as string]: ['-3deg', '2deg', '-1deg'][i] } as React.CSSProperties}><i /><b>{n}</b></span>
            ))}</div>
            <div className="row" style={{ marginTop: 24 }}><a className="btn b-ink" href={href(`/kupon/?zestaw=${p.set}&m2=${p.m2}`)}>Chcę podobne u siebie</a></div>
          </div>
          <span className="frame paint" style={{ ['--fc' as string]: PALETTE[p.id][0][1], ['--ar' as string]: '4/5' } as React.CSSProperties}><Img n={p.img} alt={p.alt} eager /></span>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap"><RoomCollage id={p.id} /></div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><h2>Co kupiliśmy i ile to kosztowało</h2></div>
          <ul className="bought">{bought.map(([a, b, c, v, im]) => (
            <li key={a}><Img n={im} alt={a} /><span><b style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 20 }}>{a}</b><span className="grey" style={{ display: 'block', fontSize: 14.5 }}>{b}</span></span><span className="src grey" style={{ fontSize: 14.5 }}>{c}</span><span className="p">{zl(v)}</span></li>
          ))}<li><span /><b style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: 20 }}>Razem meble i zabudowy</b><span className="src" /><span className="p" style={{ color: 'var(--red)', fontSize: 24 }}>{zl(sum)}</span></li></ul>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--paper)' }}>
        <div className="wrap">
          <div className="head"><h2>Tak wyglądają nasze rysunki</h2><p className="lead">Rysunki w skali 1:50, takie dostajesz w każdym zestawie. Kliknij mebel, żeby zobaczyć jego wymiary i cenę.</p></div>
          <Plans />
        </div>
      </section>

      <section className="sec wall">
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
          <a href={href(`/realizacje/${next.id.toLowerCase()}/`)} style={{ display: 'grid', gap: 6 }}><span className="hand" style={{ color: 'var(--rose)' }}>następne mieszkanie</span><span className="h2">{next.name}</span></a>
          <a className="btn b-or" href={href(`/kupon/?zestaw=${p.set}&m2=${p.m2}`)}>Chcę podobne u siebie</a>
        </div>
      </section>
    </>
  );
}
