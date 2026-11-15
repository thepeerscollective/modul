import type { Metadata } from 'next';
import { href, zl } from '@/lib/base';
import { BOUGHT, PROJECTS, SETS, project } from '@/lib/data';
import { Img } from '@/components/ui';
import Plans from '@/components/Plans';
import BeforeAfter from '@/components/BeforeAfter';

export function generateStaticParams() { return PROJECTS.map(p => ({ id: p.id.toLowerCase() })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> { const { id } = await params; const p = project(id); return { title: `${p.id} · ${p.name}`, description: p.desc }; }

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const p = project(id);
  const set = SETS.find(s => s.l === p.set)!;
  const k = p.budget / 148000;
  const bought = BOUGHT.map(([a, b, c, v, im]) => [a, b, c, Math.round((v * k) / 10) * 10, im] as const);
  const sum = bought.reduce((s, b) => s + b[3], 0);
  const [first, ...rest] = p.name.split(' ');
  return (
    <>
      <section className="hero">
        <div className="wrap" style={{ display: 'block', flex: 'none', paddingBottom: 0 }}><div className="strip"><span className="m"><a href={href('/realizacje/')}>01 — Realizacje</a>  /  Nr kat. {p.id}</span><span className="m r">Rok {p.year}</span></div></div>
        <div className="wrap">
          <div className="left">
            <p className="wordmark" style={{ fontSize: 'clamp(70px,min(13vw,20vh),220px)' }} aria-hidden>{p.id}</p>
            <h1 style={{ margin: 'clamp(8px,1.8vh,18px) 0 clamp(8px,1.6vh,14px)' }}>{first}<br /><span>{rest.join(' ')}.</span></h1>
            <p className="lead">{p.desc}</p>
            <dl style={{ display: 'grid', gridTemplateColumns: '110px 1fr 110px 1fr', rowGap: 6, marginTop: 'clamp(10px,2vh,20px)', borderTop: '1.5px solid var(--ink)', paddingTop: 10 }}>
              <dt className="m grey">Metraż</dt><dd className="m" style={{ fontSize: 14 }}>{p.m2} m²</dd><dt className="m grey">Pokoje</dt><dd className="m" style={{ fontSize: 14 }}>{p.rooms}</dd>
              <dt className="m grey">Zestaw</dt><dd className="m" style={{ fontSize: 14 }}>{set.l} · {set.name}</dd><dt className="m grey">Budżet</dt><dd className="m" style={{ fontSize: 14 }}>{zl(p.budget)}</dd>
              <dt className="m grey">Czas</dt><dd className="m" style={{ fontSize: 14 }}>12 tygodni</dd><dt className="m grey">Rok</dt><dd className="m" style={{ fontSize: 14 }}>{p.year}</dd>
            </dl>
          </div>
          <div className="right"><Img n={p.img} alt={p.name} eager style={{ height: '100%', maxHeight: 'calc(var(--avail) - 90px)' }} /><p className="fig">Fig. {p.img.toUpperCase()} — {p.name.toLowerCase()}</p></div>
        </div>
      </section>

      <section className="sec" style={{ background: 'var(--white)' }}>
        <div className="wrap">
          <div className="head"><div><span className="m or">Rysunki · skala 1:50</span><h2>Trzy pokoje, trzy rysunki.</h2></div></div>
          <Plans />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="head"><div><span className="m or">Pozycje w tym mieszkaniu</span><h2>Co kupiliśmy, ile kosztowało.</h2></div></div>
          <ul className="bought">{bought.map(([a, b, c, v, im], i) => (
            <li key={a}><span className="m or">{String(i + 1).padStart(2, '0')}</span><Img n={im} alt={a} /><span><b style={{ fontWeight: 700, fontSize: 18 }}>{a}</b><span className="grey" style={{ display: 'block', fontSize: 14 }}>{b}</span></span><span className="src"><span className="m grey" style={{ fontSize: 9 }}>Źródło</span><span style={{ display: 'block', fontSize: 14 }}>{c}</span></span><span className="p">{zl(v)}</span></li>
          ))}<li style={{ borderBottom: '1.5px solid var(--ink)' }}><span /><span /><b style={{ fontWeight: 700 }}>Razem meble i zabudowy</b><span className="src" /><span className="p" style={{ color: 'var(--or)', fontSize: 20 }}>{zl(sum)}</span></li></ul>
        </div>
      </section>

      {p.id === 'M-01' && (
        <section className="sec" style={{ background: 'var(--white)' }}>
          <div className="wrap">
            <div className="head"><div><span className="m or">Przed / po</span><h2>Ten sam kadr, rok później.</h2></div><p className="m grey">Przeciągnij linię</p></div>
            <BeforeAfter a="r01a" b="r01b" />
          </div>
        </section>
      )}

      <section className="sec dark">
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.6fr) minmax(0,1fr)', gap: 32, alignItems: 'end' }}>
          <div><p style={{ fontWeight: 700, fontSize: 'clamp(30px,5.6vh,52px)', lineHeight: 1.08, letterSpacing: '-.035em' }}>„{p.quote}”</p><p className="m" style={{ marginTop: 18, color: '#9E998D' }}>— {p.who}</p></div>
          <div><a className="btn b-or" href={href(`/kupon/?zestaw=${p.set}&m2=${p.m2}`)}>Zamów to samo, tylko u mnie</a></div>
        </div>
      </section>
    </>
  );
}
