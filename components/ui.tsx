import { img } from '@/lib/base';
export function Img({ n, alt, className = '', style, eager }: { n: string; alt: string; className?: string; style?: React.CSSProperties; eager?: boolean }) {
  return <div className={`ph ${className}`} style={style}><img src={img(n)} alt={alt} loading={eager ? 'eager' : 'lazy'} /></div>;
}
