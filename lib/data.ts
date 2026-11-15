/** Catalogue items. Dimensions in cm: width (x) × depth (y) × height (z). */
export type Item = { k: string; name: string; price: number; w: number; d: number; h: number; x: number; y: number; color: 'ink' | 'orange' | 'white' | 'grey' | 'wood'; kind?: 'box' | 'shelf' | 'lamp' | 'rug' | 'chair' | 'sofa' };
export const ITEMS: Item[] = [
  { k: 'K-101', name: 'Regał modułowy 4 sekcje', price: 3900, w: 200, d: 35, h: 180, x: 20, y: 0, color: 'ink', kind: 'shelf' },
  { k: 'K-204', name: 'Sofa 3-os., wełna grafit', price: 6900, w: 220, d: 90, h: 80, x: 40, y: 260, color: 'grey', kind: 'sofa' },
  { k: 'K-311', name: 'Stolik kawowy lastryko', price: 1900, w: 100, d: 70, h: 30, x: 110, y: 150, color: 'white' },
  { k: 'K-366', name: 'Fotel 366, oranż', price: 2800, w: 70, d: 70, h: 55, x: 300, y: 170, color: 'orange', kind: 'chair' },
  { k: 'K-412', name: 'Lampa podłogowa', price: 420, w: 45, d: 45, h: 200, x: 320, y: 30, color: 'orange', kind: 'lamp' },
  { k: 'K-520', name: 'Dywan wełniany', price: 1600, w: 250, d: 200, h: 1, x: 60, y: 110, color: 'wood', kind: 'rug' },
];

export const SETS = [
  { l: 'A', name: 'Szkielet', price: 190, d: 'układ, oświetlenie, kolory, lista zakupów z linkami' },
  { l: 'B', name: 'Komplet', price: 320, d: 'wszystko z A + meble na wymiar, rysunki wykonawcze, wizualizacje' },
  { l: 'C', name: 'Pod klucz', price: 520, d: 'wszystko z B + nadzór, zakupy, ekipy, sprzątanie przed wprowadzeniem' },
];
export const FEATURES: [string, number][] = [
  ['Pomiar i inwentaryzacja', 0], ['Układ funkcjonalny, 2 warianty', 0], ['Aksonometria każdego pokoju', 0], ['Paleta kolorów i materiałów', 0], ['Lista zakupów z linkami', 0],
  ['Meble na wymiar, rysunki', 1], ['Rysunki wykonawcze dla ekipy', 1], ['Wizualizacje 3D', 2], ['Nadzór autorski na budowie', 2], ['Zakupy i odbiory dostaw', 2], ['Koordynacja ekip', 2], ['Sprzątanie i stylizacja przed wejściem', 2],
];

export type Project = { id: string; img: string; name: string; m2: number; rooms: string; set: 'A' | 'B' | 'C'; budget: number; type: 'kawalerka' | 'mieszkanie' | 'loft' | 'dom'; year: number; desc: string; quote: string; who: string };
export const PROJECTS: Project[] = [
  { id: 'M-01', img: 'r01', name: 'Mieszkanie na Kazimierzu', m2: 54, rooms: '2 + kuchnia', set: 'B', budget: 148000, type: 'mieszkanie', year: 2025, desc: 'Para, kot i 54 m² w kamienicy z 1910. Chcieli dużo miejsca na książki, mało miejsca na rzeczy. Zestaw B, 12 tygodni.', quote: 'Pierwszy raz od lat wszystkie książki mają gdzie stać. Kot też.', who: 'Ania i Marek, Kazimierz' },
  { id: 'M-02', img: 'r02', name: 'Loft na Zabłociu', m2: 86, rooms: 'open space', set: 'C', budget: 262000, type: 'loft', year: 2025, desc: 'Dawna drukarnia, beton i 4 metry wysokości. Właściciel pracuje w domu, więc biuro schowaliśmy za regałem na kółkach.', quote: 'Regał jeździ, biuro znika o 18:00. Najlepszy mebel, jaki mam.', who: 'Tomek, Zabłocie' },
  { id: 'M-03', img: 'r03', name: 'Kawalerka w Nowej Hucie', m2: 29, rooms: '1 pokój', set: 'A', budget: 61000, type: 'kawalerka', year: 2024, desc: 'Socrealistyczny blok, 29 m² i budżet studencki. Zestaw A: układ, kolory, lista zakupów. Resztę zrobiła sama.', quote: 'Lista zakupów z linkami to złoto. Kupiłam wszystko w tydzień.', who: 'Ola, Nowa Huta' },
  { id: 'M-04', img: 'r04', name: 'Dom w Woli Justowskiej', m2: 140, rooms: '5 pokoi', set: 'C', budget: 410000, type: 'dom', year: 2025, desc: 'Dom z lat 70. po dziadkach. Zostawiliśmy lastryko i schody, resztę złożyliśmy od nowa, pod klucz.', quote: 'Wprowadziliśmy się do posprzątanego domu. Dosłownie.', who: 'Rodzina Nowaków' },
  { id: 'M-05', img: 'r05', name: 'Mieszkanie na Ruczaju', m2: 47, rooms: '2 pokoje', set: 'B', budget: 118000, type: 'mieszkanie', year: 2024, desc: 'Nowe budownictwo, ciemna kuchnia. Otworzyliśmy ją na salon i dodaliśmy stół, przy którym mieści się sześć osób.', quote: 'Wreszcie zapraszamy znajomych na kolację, a nie na kanapę.', who: 'Kasia i Piotr, Ruczaj' },
  { id: 'M-06', img: 'r06', name: 'Kamienica na Krowodrzy', m2: 72, rooms: '3 pokoje', set: 'B', budget: 196000, type: 'mieszkanie', year: 2025, desc: 'Wysokie sufity, krzywe ściany i jedna łazienka na trzy osoby. Sypialnia dostała szafę na wymiar w całej ścianie.', quote: 'Szafa w całej ścianie. Nie wiem, jak żyliśmy bez niej.', who: 'Marta, Krowodrza' },
  { id: 'M-07', img: 'r07', name: 'Studio na Podgórzu', m2: 34, rooms: 'antresola', set: 'A', budget: 58000, type: 'kawalerka', year: 2024, desc: 'Antresola nad biurkiem i schody, które są szufladami. Zestaw A plus jeden mebel na wymiar.', quote: 'Schody-szuflady pokazuję każdemu gościowi.', who: 'Igor, Podgórze' },
  { id: 'M-08', img: 'r08', name: 'Penthouse na Grzegórzkach', m2: 96, rooms: '3 pokoje + taras', set: 'C', budget: 334000, type: 'mieszkanie', year: 2025, desc: 'Ostatnie piętro, okna dachowe i taras. Pomarańczowa lampa nad stołem to jedyna nowa rzecz w salonie.', quote: 'Wszystko z drugiej ręki, a wygląda jak z katalogu. Bo jest.', who: 'Ewa i Jan, Grzegórzki' },
  { id: 'M-09', img: 'r09', name: 'Mieszkanie dla rodziny, Bronowice', m2: 64, rooms: '3 pokoje', set: 'B', budget: 162000, type: 'mieszkanie', year: 2025, desc: 'Dwoje dzieci, pies i salon, który ma przetrwać wszystko. Wełna, dąb i zero szkła na wysokości dziecka.', quote: 'Po roku z dwójką dzieci wszystko wygląda jak na zdjęciach.', who: 'Rodzina Wilków' },
];
export const project = (id: string) => PROJECTS.find(p => p.id.toLowerCase() === id.toLowerCase())!;

export const BOUGHT: [string, string, string, number, string][] = [
  ['Regał na wymiar', 'dąb olejowany, 4 sekcje, 320×260 cm', 'stolarz Kowal, Kraków', 9400, 'p01'],
  ['Fotel 366', 'projekt J. Chierowski, 1962, renowacja', 'Vintage Hala Targowa', 2800, 'p02'],
  ['Sofa', 'tapicerka wełna grafit, 220 cm', 'Mebel Polska', 6900, 'p03'],
  ['Lampa podłogowa', 'stal lakierowana, oranż', 'Ikea, przemalowana', 420, 'p04'],
  ['Stolik kawowy', 'lastryko + stal', 'na wymiar, Moduł', 1900, 'p05'],
  ['Kuchnia', 'fronty fornir dąb, blat konglomerat', 'stolarz Kowal', 34000, 'p06'],
];

export const TEAM = [
  { img: 's02', name: 'Ewa Marczak', role: 'Architektka, założycielka', note: 'zbiera katalogi mebli z PRL, ma ich 214' },
  { img: 's03', name: 'Igor Sowa', role: 'Projektant, meble na wymiar', note: 'rysuje stolarkę w skali 1:10' },
  { img: 's04', name: 'Nina Kot', role: 'Kreślarka', note: 'wszystkie aksonometrie na stronie są jej' },
  { img: 's05', name: 'Bartek Wilk', role: 'Koordynator budów', note: 'zna każdą ekipę w Krakowie z imienia' },
];
