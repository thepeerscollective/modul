export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;
export const ADDRESS = 'ul. Józefińska 14, Kraków';
export const PHONE = '+48 12 444 44 44';
export const MAIL = 'zamowienia@modul.studio';
export const zl = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' zł';

/** Inline in <head>: hides the page for a moment on EN visits so Polish never flashes. */
export const LANG_BOOT = `try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||(q!=='pl'&&localStorage.getItem('lang')==='en')){document.documentElement.classList.add('tr');document.documentElement.lang='en';setTimeout(function(){document.documentElement.classList.remove('tr')},1500)}}catch(e){}`;
