export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;
export const ADDRESS = 'ul. Józefińska 14, Kraków';
export const PHONE = '+48 12 444 44 44';
export const MAIL = 'zamowienia@modul.studio';
export const zl = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' zł';
