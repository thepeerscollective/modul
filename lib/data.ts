/** Catalogue items. Dimensions in cm: width (x) × depth (y) × height (z). */
export type Item = { k: string; name: string; price: number; w: number; d: number; h: number; x: number; y: number; color: 'ink' | 'orange' | 'white' | 'grey' | 'wood'; kind?: 'box' | 'shelf' | 'lamp' | 'rug' | 'chair' | 'sofa' };
export const ITEMS: Item[] = [
  { k: 'K-101', name: 'Regał modułowy 4 sekcje', price: 3900, w: 200, d: 35, h: 180, x: 20, y: 0, color: 'ink', kind: 'shelf' },
  { k: 'K-204', name: 'Sofa 3-os., śliwkowy aksamit', price: 6900, w: 220, d: 90, h: 80, x: 40, y: 260, color: 'grey', kind: 'sofa' },
  { k: 'K-311', name: 'Stolik kawowy lastryko', price: 1900, w: 100, d: 70, h: 30, x: 110, y: 150, color: 'white' },
  { k: 'K-366', name: 'Fotel 366, koniakowa skóra', price: 2800, w: 70, d: 70, h: 55, x: 300, y: 170, color: 'orange', kind: 'chair' },
  { k: 'K-412', name: 'Lampa podłogowa', price: 420, w: 45, d: 45, h: 200, x: 320, y: 30, color: 'orange', kind: 'lamp' },
  { k: 'K-520', name: 'Dywan wełniany', price: 1600, w: 250, d: 200, h: 1, x: 60, y: 110, color: 'wood', kind: 'rug' },
];

export const SETS = [
  { l: 'A', name: 'Kolaż', price: 190, d: 'kolaż materiałów, układ, rysunek kredkami, lista zakupów z linkami' },
  { l: 'B', name: 'Komplet', price: 320, d: 'to, co w A, plus meble na wymiar, rysunki dla ekipy i wizualizacje' },
  { l: 'C', name: 'Pod klucz', price: 520, d: 'to, co w B, plus nadzór, zakupy, ekipy i sprzątanie przed wprowadzeniem' },
];
export const SET_INCL: string[][] = [
  ['kolaż tkanin, płytek i kolorów', 'układ w dwóch wariantach', 'rysunek kredkami każdego pokoju', 'lista zakupów z linkami'],
  ['wszystko z zestawu A', 'meble na wymiar', 'rysunki dla ekipy', 'wizualizacje'],
  ['wszystko z zestawu B', 'nadzór na budowie', 'zakupy i odbiory', 'sprzątanie i klucze'],
];
export const FEATURES: [string, number][] = [
  ['Pomiar i inwentaryzacja', 0], ['Kolaż tkanin, płytek i kolorów', 0], ['Układ funkcjonalny, 2 warianty', 0], ['Rysunek kredkami każdego pokoju', 0], ['Lista zakupów z linkami', 0],
  ['Meble na wymiar, rysunki', 1], ['Rysunki wykonawcze dla ekipy', 1], ['Wizualizacje 3D', 1], ['Nadzór autorski na budowie', 2], ['Zakupy i odbiory dostaw', 2], ['Koordynacja ekip', 2], ['Sprzątanie i stylizacja przed wejściem', 2],
];

export type Project = { id: string; img: string; name: string; m2: number; rooms: string; set: 'A' | 'B' | 'C'; budget: number; type: 'kawalerka' | 'mieszkanie' | 'loft' | 'dom'; year: number; weeks: number; desc: string; alt: string; district: string };
export const PROJECTS: Project[] = [
  { id: 'M-01', district: 'Kazimierz', img: 'r01', name: 'Mieszkanie na Kazimierzu', m2: 54, rooms: '2 + kuchnia', set: 'B', budget: 148000, type: 'mieszkanie', year: 2025, weeks: 12, desc: 'Para, kot i 54 m² w kamienicy z 1910 roku. Ściany w kolorze wina, regał na całą ścianę z drabiną i pufa z frędzlami, którą kot zajął pierwszego dnia.', alt: 'Salon w kolorze wina: regał z drabiną na całą ścianę, koniakowy fotel, kot śpi na musztardowej pufie, bursztynowy żyrandol' },
  { id: 'M-02', district: 'Zabłocie', img: 'r02', name: 'Loft na Zabłociu', m2: 86, rooms: 'open space', set: 'C', budget: 262000, type: 'loft', year: 2025, weeks: 14, desc: 'Dawna drukarnia, belki i 4 metry wysokości. Biuro schowaliśmy za oliwkowym regałem z drabiną, a sypialnię oddziela witraż w kwiaty.', alt: 'Loft z belkami: śliwkowa sofa, witraż w kwiaty, oliwkowy regał z drabiną, różowe lastryko na podłodze' },
  { id: 'M-03', district: 'Nowa Huta', img: 'r03', name: 'Kawalerka w Nowej Hucie', m2: 29, rooms: '1 pokój', set: 'A', budget: 61000, type: 'kawalerka', year: 2024, weeks: 6, desc: 'Socrealistyczny blok, 29 m² i budżet studencki. Kuchnię oddziela zasłona z koralików, reszta przyszła z giełdy staroci. Zestaw A, meble kupowała sama według naszej listy.', alt: 'Kawalerka: kanapa w kwiaty, tekowa komoda, zasłona z koralików, za nią oliwkowa kuchnia i szachownica' },
  { id: 'M-04', district: 'Wola Justowska', img: 'r04', name: 'Dom w Woli Justowskiej', m2: 140, rooms: '5 pokoi', set: 'C', budget: 410000, type: 'dom', year: 2025, weeks: 20, desc: 'Dom z lat 70. po dziadkach. Kręcone schody z trawertynu zostały, doszła sofa w starym fiolecie, fotel w tygrysa i żyrandol z Murano.', alt: 'Salon z kręconymi schodami: fioletowa sofa, fotel w tygrysa, szklany stolik, żyrandol z Murano' },
  { id: 'M-05', district: 'Ruczaj', img: 'r05', name: 'Mieszkanie na Ruczaju', m2: 47, rooms: '2 pokoje', set: 'B', budget: 118000, type: 'mieszkanie', year: 2024, weeks: 10, desc: 'Nowe budownictwo i ciemna kuchnia. Szafki schowaliśmy za lnianymi zasłonami, wyspę wyłożyliśmy płytkami w kratę, a w parkiet wpuściliśmy kobaltowe płytki.', alt: 'Kuchnia z zasłonami zamiast szafek, wyspa z płytek w bordową kratę, kobaltowa podłoga, stół z krzesłami z giełdy' },
  { id: 'M-06', district: 'Krowodrza', img: 'r06', name: 'Kamienica na Krowodrzy', m2: 72, rooms: '3 pokoje', set: 'B', budget: 196000, type: 'mieszkanie', year: 2025, weeks: 12, desc: 'Sypialnia w czerwieni, wanna za zasłoną na kamiennym podeście i wezgłowie z błękitnego żakardu, jedyna zimna rzecz w całym mieszkaniu.', alt: 'Czerwona sypialnia: aksamitne zasłony, wezgłowie z błękitnego żakardu, brzoskwiniowa wanna na podeście' },
  { id: 'M-07', district: 'Podgórze', img: 'r07', name: 'Studio na Podgórzu', m2: 34, rooms: 'antresola', set: 'A', budget: 58000, type: 'kawalerka', year: 2024, weeks: 6, desc: 'Antresola nad biurkiem i schody, które są szufladami. Czarny parawan z żurawiem zasłania biurko po pracy.', alt: 'Studio z antresolą: schody z różowych i oliwkowych szuflad, czarny parawan, szachownica na podłodze' },
  { id: 'M-08', district: 'Grzegórzki', img: 'r08', name: 'Penthouse na Grzegórzkach', m2: 96, rooms: '3 pokoje + taras', set: 'C', budget: 334000, type: 'mieszkanie', year: 2025, weeks: 16, desc: 'Ostatnie piętro, okna dachowe i taras na zachód. Stół z bordowego marmuru, krzesła w tygrysa i bursztynowa kula nad nimi.', alt: 'Jadalnia na poddaszu: stół z bordowego marmuru, krzesła w tygrysa, bursztynowa szklana kula, arras na ścianie' },
  { id: 'M-09', district: 'Bronowice', img: 'r09', name: 'Mieszkanie dla rodziny, Bronowice', m2: 64, rooms: '3 pokoje', set: 'B', budget: 162000, type: 'mieszkanie', year: 2025, weeks: 12, desc: 'Dwoje dzieci, pies i salon, który ma przetrwać wszystko. Dywan w fale, meble bez kantów i zero szkła na wysokości dziecka.', alt: 'Rodzinny salon: oliwkowa sofa, różowo-zielony dywan w fale, okrągły dębowy stolik, pies śpi na dywanie' },
  { id: 'M-10', district: 'Salwator', img: 'r10', name: 'Sypialnia na Salwatorze', m2: 58, rooms: '2 pokoje', set: 'B', budget: 139000, type: 'mieszkanie', year: 2024, weeks: 10, desc: 'Odrapane tynki zostawiliśmy, bo były najładniejsze w całym mieszkaniu. Doszła szafa przez całą ścianę i okrągłe łóżko.', alt: 'Sypialnia z odrapanymi tynkami: okrągłe łóżko z burgundowym wezgłowiem, różowa szafa przez całą ścianę, mosiężne kinkiety' },
  { id: 'M-11', district: 'Prądnik', img: 'r11', name: 'Segment na Prądniku', m2: 118, rooms: '4 pokoje', set: 'C', budget: 356000, type: 'dom', year: 2024, weeks: 18, desc: 'Segment z 1974 roku. Schody z lastryko i mosiężna poręcz zostały, pod nimi zmieściła się półokrągła ławka i stół dla czterech osób.', alt: 'Jadalnia przy schodach z lastryko: półokrągła rdzawa ławka, stół z trawertynu, krzesła z plecionką, chromowana lampa' },
];
/** The colours of each flat, as named on the collage. The first one leads. */
export const PALETTE: Record<string, [string, string][]> = {
  'M-01': [['wino', '#6E1A1F'], ['butelkowy brąz', '#3B2A1A'], ['musztarda', '#C9962E']],
  'M-02': [['śliwka', '#4E1F33'], ['oliwka', '#6B6B2E'], ['róż lastryko', '#D9A79B']],
  'M-03': [['róż w kwiaty', '#B8546A'], ['oliwkowa kuchnia', '#7A7A3A'], ['tek', '#8A4F2A']],
  'M-04': [['stary fiolet', '#6B3F5E'], ['tygrys', '#C77B2B'], ['trawertyn', '#D8C2A0']],
  'M-05': [['brzoskwinia', '#E3A48A'], ['kobalt', '#23357A'], ['bordo', '#6E1D24']],
  'M-06': [['pomidor', '#A8321F'], ['błękitny żakard', '#7F9CB8'], ['mosiądz', '#B8913E']],
  'M-07': [['róż szuflad', '#E2B0B8'], ['oliwka', '#7C7A3B'], ['bordo', '#6A1F2A']],
  'M-08': [['bursztyn', '#C8742A'], ['bordowy marmur', '#6A1E1E'], ['rdza', '#A0452A']],
  'M-09': [['oliwka', '#6E6B2F'], ['róż dywanu', '#E2A9B0'], ['dąb', '#C49A6C']],
  'M-10': [['pudrowy róż', '#C4868A'], ['burgund', '#5E1B2B'], ['stary tynk', '#D9C7B0']],
  'M-11': [['trawertyn', '#D2B48C'], ['rdza', '#9A3F1F'], ['chrom', '#B7B7B2']],
};
export const project = (id: string) => PROJECTS.find(p => p.id.toLowerCase() === id.toLowerCase())!;

/** What we bought, per flat: name, what it is, where from, price, picture. */
export const BUY: Record<string, [string, string, string, number, string][]> = {
  'M-01': [
    ['Regał na wymiar', 'lakier w kolorze butelkowego brązu, 4 sekcje, drabina na mosiężnej szynie', 'stolarz Kowal, Kraków', 11200, 'p01'],
    ['Fotel 366', 'projekt J. Chierowski, renowacja, koniakowa skóra', 'giełda na Hali Targowej', 3400, 'p02'],
    ['Pufa z frędzlami', 'musztardowy aksamit, 80 cm', 'tapicer Wiśniewski', 1900, 'b010'],
    ['Żyrandol z Murano', 'bursztynowe szkło, lata 70.', 'antykwariat na Starowiślnej', 6800, 'b011'],
    ['Stolik z marmuru', 'Rosso Levanto, ze starego bufetu', 'kamieniarz z Krzemionek', 2300, 'b012'],
  ],
  'M-02': [
    ['Witraż na przegrodzie', 'szkło antyczne, 210 × 240 cm', 'pracownia witraży, Nowa Huta', 14500, 'b020'],
    ['Sofa modułowa', 'śliwkowy aksamit, 3 moduły', 'tapicer Wiśniewski', 12800, 'b021'],
    ['Regał na kółkach', 'oliwkowy lakier, drabina, chowa biuro', 'stolarz Kowal, Kraków', 16400, 'b022'],
    ['Posadzka z lastryko', 'różowe kruszywo, 86 m²', 'posadzkarz z Bieżanowa', 38000, 'b023'],
    ['Lampa kula', 'papier, 60 cm', 'Allegro', 450, 'b024'],
  ],
  'M-03': [
    ['Kanapa dzienna', 'narzuta w kwiaty, nowe obicie', 'OLX i tapicer', 1600, 'b030'],
    ['Komoda z lat 60.', 'tek, po renowacji', 'giełda staroci', 900, 'b031'],
    ['Zasłona z koralików', 'oddziela kuchnię, 2,4 m', 'pasmanteria na Kleparzu', 240, 'b032'],
    ['Fronty kuchenne', 'stare korpusy, malowane na oliwkowo', 'sama, według naszej listy', 1300, 'b033'],
    ['Fotel', 'oliwkowy aksamit, z drugiej ręki', 'OLX', 700, 'c05'],
  ],
  'M-04': [
    ['Sofa łukowa', 'aksamit w starym fiolecie, 340 cm', 'tapicer Wiśniewski', 16900, 'b040'],
    ['Fotel w tygrysa', 'chrom z lat 70., nowe obicie', 'giełda na Hali Targowej', 4800, 'p04'],
    ['Żyrandol z Murano', 'bursztynowe i przezroczyste szkło', 'antykwariat we Włoszech', 9600, 'p05'],
    ['Stolik ze szkła dymionego', 'lata 70., 130 cm', 'OLX', 2900, 'b041'],
  ],
  'M-05': [
    ['Wyspa z płytek', 'płytki robione ręcznie, blat z bordowego marmuru', 'stolarz Kowal i kamieniarz', 18600, 'p06'],
    ['Zasłony zamiast frontów', 'len w kolorze brzoskwini, mosiężne rurki', 'krawcowa z Ruczaju', 2400, 'b050'],
    ['Kobaltowe płytki', 'ceramika wpuszczona w parkiet, 9 m²', 'pracownia ceramiki pod Wieliczką', 4700, 'b051'],
    ['Krzesła do stołu', 'sześć różnych, plecionka i rurka', 'giełda staroci', 3600, 'b052'],
    ['Lampa nad stołem', 'pomarańczowy klosz, lata 70.', 'OLX', 680, 'b053'],
  ],
  'M-06': [
    ['Wezgłowie', 'błękitny żakard z morą, 200 cm', 'tapicer Wiśniewski', 5200, 'b060'],
    ['Wanna wolnostojąca', 'brzoskwiniowa emalia, na kamiennym podeście', 'renowacja wanien, Skawina', 8900, 'b061'],
    ['Wentylator sufitowy', 'drewno i mosiądz', 'sklep z oświetleniem na Krupniczej', 1100, 'b062'],
    ['Świeczniki wiszące', 'mosiądz, robione ręcznie', 'odlewnia pod Krakowem', 1300, 'b063'],
    ['Zasłony', 'czerwony aksamit, 11 sztuk po 3 m', 'krawcowa z Krowodrzy', 7400, 'b064'],
  ],
  'M-07': [
    ['Schody z szuflad', 'osiem szuflad, róż i oliwka', 'stolarz Kowal, Kraków', 8200, 'b070'],
    ['Parawan z żurawiem', 'czarny lakier, antyk', 'antykwariat na Józefa', 3900, 'c07'],
    ['Podłoga w szachownicę', 'płytki bordo i krem, 16 m²', 'hurtownia ceramiki', 3100, 'b071'],
    ['Krzesło przy biurku', 'rurka i plecionka', 'giełda staroci', 450, 'b072'],
    ['Lampa kula', 'papier, 50 cm', 'Allegro', 380, 'b073'],
  ],
  'M-08': [
    ['Stół z marmuru', 'bordowy marmur, 220 cm', 'kamieniarz z Krzemionek', 14800, 'b080'],
    ['Krzesła w tygrysa', 'sześć sztuk, rurka z lat 70.', 'giełda i tapicer', 9600, 'b081'],
    ['Lampa kula', 'bursztynowe szkło, 50 cm', 'huta szkła w Krośnie', 2600, 'b082'],
    ['Obraz na szynie', 'olej na lnie, bez ramy', 'od artystki z Krakowa', 7500, 'b083'],
    ['Komoda w srebrze', 'stara komoda owinięta lamą', 'krawcowa i giełda', 1900, 'b084'],
  ],
  'M-09': [
    ['Dywan w fale', 'wełna, tkany na zamówienie, 300 × 400 cm', 'tkalnia pod Nowym Targiem', 6400, 'b090'],
    ['Sofa', 'oliwkowy sztruks, zdejmowane pokrowce', 'fabryka mebli pod Swarzędzem', 7900, 'b091'],
    ['Stolik bez kantów', 'dąb, okrągły, 90 cm', 'stolarz Kowal, Kraków', 2200, 'b092'],
    ['Pufa', 'bordowy aksamit, pikowana', 'tapicer Wiśniewski', 1100, 'b093'],
    ['Regał z koszami', 'dąb, kosze na zabawki', 'stolarz Kowal, Kraków', 4800, 'b094'],
  ],
  'M-10': [
    ['Szafa przez całą ścianę', 'ryflowane fronty, pudrowy róż', 'stolarz Kowal, Kraków', 15600, 'b100'],
    ['Łóżko okrągłe', 'wezgłowie w burgundowym aksamicie, 200 cm', 'tapicer Wiśniewski', 6900, 'b101'],
    ['Kinkiety', 'mosiądz i szkło, para', 'antykwariat na Starowiślnej', 1400, 'b102'],
    ['Stolik z mozaiki', 'szkło w odcieniach miedzi', 'pracownia mozaiki, Podgórze', 1200, 'b103'],
    ['Obraz w złotej ramie', 'olej, kwiaty, koniec XIX wieku', 'antykwariat na Starowiślnej', 1800, 'b104'],
  ],
  'M-11': [
    ['Schody z lastryko', 'zostały, oczyszczone i wypolerowane', 'posadzkarz z Bieżanowa', 6800, 'b110'],
    ['Ławka półokrągła', 'rdzawy aksamit, na wymiar', 'stolarz Kowal i tapicer', 13400, 'b112'],
    ['Stół i krzesła', 'trawertyn, krzesła z rurki i plecionki', 'giełda i kamieniarz', 7600, 'b113'],
    ['Lampa grzybek', 'chrom, 60 cm', 'sklep z oświetleniem na Krupniczej', 2100, 'b114'],
  ],
};

/** Where each bought thing sits in the photo of its flat, in % of width and height. */
export const SPOT: Record<string, [number, number]> = {b010: [63.0, 67.8], b011: [63.0, 10.4], b012: [14.0, 66.6], b020: [13.0, 46.4], b021: [25.0, 78.0], b022: [75.0, 41.0], b023: [45.0, 84.0], b024: [39.0, 10.4], b030: [25.0, 70.0], b031: [50.0, 55.2], b032: [76.0, 30.8], b033: [87.0, 36.4], b040: [52.5, 68.0], b041: [32.0, 84.4], b042: [15.0, 56.0], b050: [62.0, 24.8], b051: [16.0, 78.8], b052: [29.0, 60.0], b053: [13.0, 34.4], b060: [82.0, 58.4], b061: [24.0, 62.8], b062: [44.0, 14.4], b063: [53.0, 38.4], b064: [15.0, 12.0], b070: [86.0, 41.2], b071: [40.0, 84.0], b072: [57.0, 60.8], b073: [40.0, 13.2], b080: [52.0, 74.4], b081: [84.0, 64.8], b082: [63.0, 23.4], b083: [30.0, 18.0], b084: [21.0, 56.0], b090: [30.0, 76.0], b091: [23.0, 64.4], b092: [54.0, 71.4], b093: [87.0, 80.4], b094: [82.0, 32.4], b100: [86.5, 18.8], b101: [26.0, 68.8], b102: [9.0, 40.2], b103: [11.0, 78.8], b104: [18.0, 28.4], b110: [21.0, 50.8], b111: [15.0, 12.0], b112: [51.0, 66.4], b113: [77.0, 68.4], b114: [82.0, 32.8], p01: [70, 38], p02: [22, 58], p04: [8, 62], p05: [26, 10], p06: [55, 58], c05: [12, 82], c07: [32, 46]};

export const FAMILY: Record<string, string> = { 'M-01': 'czerwienie', 'M-02': 'śliwki i fiolety', 'M-03': 'róże', 'M-04': 'śliwki i fiolety', 'M-05': 'róże', 'M-06': 'czerwienie', 'M-07': 'róże', 'M-08': 'bursztyn i trawertyn', 'M-09': 'oliwki', 'M-10': 'róże', 'M-11': 'bursztyn i trawertyn' };
export const FAMILIES: [string, string][] = [['czerwienie', '#8E2420'], ['róże', '#D99AA2'], ['śliwki i fiolety', '#5C2B48'], ['bursztyn i trawertyn', '#C8863E'], ['oliwki', '#6E6B2F']];

export const TEAM = [
  { img: 's02', name: 'Ewa Marczak', role: 'Architektka, założycielka', note: 'zbiera katalogi mebli z PRL, ma ich 214' },
  { img: 's03', name: 'Igor Sowa', role: 'Projektant, meble na wymiar', note: 'rysuje stolarkę w skali 1:10' },
  { img: 's04', name: 'Nina Kot', role: 'Kreślarka', note: 'rysuje kredkami każdy projekt, rysunki na stronie są jej' },
  { img: 's05', name: 'Bartek Wilk', role: 'Koordynator budów', note: 'zna każdą ekipę w Krakowie z imienia' },
];
