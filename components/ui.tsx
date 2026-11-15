import { img } from '@/lib/base';
export function Img({ n, alt, className = '', style, eager }: { n: string; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }) {
  return <div className={`ph rv${eager ? ' in' : ''} ${className}`} style={style}><img src={img(n)} alt={alt} loading={eager ? 'eager' : 'lazy'} /></div>;
}
export function Fig({ n, text }: { n: string; text: string }) { return <p className="fig">Fig. {n} — {text}</p>; }
