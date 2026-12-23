import { href } from '@/lib/base';
export default function NotFound() {
  return <section className="sec" style={{ minHeight: 'var(--avail)', display: 'grid', alignItems: 'center' }}><div className="wrap"><p className="hand">tej kartki nie ma na tablicy</p><h1 className="h2" style={{ margin: '10px 0 24px' }}>Strona nie istnieje</h1><a className="btn b-ink" href={href('/')}>Wróć na stronę główną</a></div></section>;
}
