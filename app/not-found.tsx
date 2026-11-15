import { href } from '@/lib/base';
export default function NotFound() {
  return <section className="sec"><div className="wrap"><p className="m or">Nr kat. 404</p><h1 className="h2" style={{ margin: '10px 0 20px' }}>Tej pozycji <span className="sub2">nie ma w katalogu.</span></h1><a className="btn b-ink" href={href('/')}>Wróć do spisu treści</a></div></section>;
}
