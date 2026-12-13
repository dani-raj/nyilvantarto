/* „Mi a legolcsóbb?” fül – 10–11. kutatás: 2026. dec. 12-i februári árak (Skyscanner árnaptár + Booking.com).
   Minden ár 3 főre összesen. fl = repjegy, st = szállás (e Ft), n = éjszakák száma,
   nEst: az éjszakaszám az utazás dátumaiból számolva (a kutatás nem írta ki). full = becsült teljes költség középértéke (M Ft).
   dG: a kutatás nem adott pontos dátumot, a linkek példadátumra keresnek. tot: a kutatás táblázatának végösszege, ahol a kerekített tételek összege eltérne. */
const CHEAP = [
  { id: 'ssh', ll: [27.91, 34.33], reg: 'me', name: 'Sharm el-Sheikh', c: 'Egyiptom', img: 'Beaches of Sharm el-Sheikh 02.jpg', ap: 'SSH', dep: '02-07', ret: '02-17', ci: '02-07', n: 10, fl: 133, st: 344, full: 0.65, sea: '22–23 °C', warm: 0, rate: [1, 1, 1, 2],
    hotel: ['Stella Di Mare Beach Hotel & Spa', 'eg/stella-di-mare-beach-spa', '9,0'], flNote: 'közvetlen Wizz Air',
    pro: 'Rövid, közvetlen repülés, és messze a legolcsóbb.', con: 'A tenger hűvös, a klíma nem trópusi. Az út ramadán idejére esik.' },
  { id: 'bjl', ll: [13.45, -16.68], reg: 'af', name: 'Gambia', c: 'Nyugat-Afrika', img: 'Kololi, Serrekunda, The Gambia (Unsplash).jpg', ap: 'BJL', dep: '02-17', ret: '02-25', ci: '02-18', n: 7, fl: 467, st: 141, warm: 0, mal: 1,
    hotel: ['Riyan Apartment', 'gm/riyan-apartment', '8,3'],
    pro: 'Igazi afrikai környezet: majmok, folyami kirándulások, mangroveerdők.', con: 'Maláriakockázat, ezért Olival kevésbé ajánlott. Csak 7 éj. A tenger ilyenkor hűvösebb.' },
  { id: 'sid', ll: [16.6, -22.9], reg: 'af', name: 'Zöld-foki-szigetek (Sal)', c: 'Atlanti-óceán', img: 'Sal cape verde santa maria - panoramio.jpg', ap: 'SID', dep: '02-15', ret: '02-24', ci: '02-16', n: 8, fl: 363, st: 255, full: 0.95, sea: '22–23 °C', warm: 0, rate: [1, 1, 1, 2],
    hotel: ['Holiday Properties Moradias Green', 'cv/moradias-santa-maria', '8,2'],
    pro: 'Gyönyörű, hosszú homokos strandok.', con: 'Februárban szeles, a tenger hűvös, és Salon kevés a változatos természeti program.' },
  { id: 'mct', ll: [23.6, 58.5], reg: 'me', name: 'Omán – Muscat', c: 'Arab-félsziget', img: 'Muttrah Muscat Oman 2011.jpg', ap: 'MCT', dep: '02-18', ret: '02-27', ci: '02-19', n: 8, fl: 392, st: 235, full: 1.05, range: '0,9–1,2', sea: '23–24 °C', warm: 0, rate: [1, 1, 2, 2],
    hotel: ['Tulip Residences Muscat The Village', 'om/tulip-residences-muscat-the-village', '8,9'],
    alt: ['Kényelmesebb Pegasus-járat febr. 15–25., kb. 446 e Ft', 'MCT', '02-15', '02-25'],
    pro: 'Dűnék, tevék, sivatagi tábor, delfinles, oázisok és erődök. Nappal kb. 26 °C.', con: 'Ramadán: az étkezést és a kirándulásokat előre ellenőrizni kell.' },
  { id: 'hrg', ll: [27.2, 33.83], reg: 'me', name: 'Hurghada', c: 'Egyiptom', img: 'Hurghada Beach Albatros 01.jpg', ap: 'HRG', dep: '02-10', ret: '02-24', ci: '02-10', n: 14, nEst: 1, fl: 133, st: 498, sea: 'hűvös', warm: 0, rate: [1, 1, 1, 2], stay: 'Hurghada',
    pro: 'A leghosszabb út ennyi pénzért: két teljes hét.', con: 'Hűvös tenger, nem trópusi. Az út ramadán idejére esik.' },
  { id: 'auh', ll: [24.45, 54.4], reg: 'me', name: 'Abu-Dzabi', c: 'Emírségek', img: 'Sheikh_Zayed_Mosque_view.jpg', ap: 'AUH', dep: '02-09', ret: '02-17', ci: '02-10', n: 7, nEst: 1, fl: 459, st: 297, warm: 0, out: 1, stay: 'Abu Dhabi',
    pro: 'Kényelmes, modern város, tengerparttal.', con: 'Korábban kivettétek a listából. Ramadán idejére esik.' },
  { id: 'dxb', ll: [25.2, 55.27], reg: 'me', name: 'Dubaj', c: 'Emírségek', img: 'Burj Al Arab and Jumeirah Beach (9601659067).jpg', ap: 'DXB', dep: '02-16', ret: '02-26', ci: '02-17', n: 9, nEst: 1, fl: 505, st: 320, warm: 0, stay: 'Dubai',
    pro: 'Rengeteg gyerekprogram, könnyű közlekedés.', con: 'Inkább nagyváros, mint egzotikus természet. Ramadán idejére esik.' },
  { id: 'lgk', ll: [6.32, 99.8], reg: 'as', name: 'Langkawi', c: 'Malajzia', img: 'Cenang Beach view, Langkawi.jpg', ap: 'KUL', dep: '02-08', ret: '02-22', ci: '02-09', n: 13, fl: 723, st: 142, plus: 1, full: 1.35, range: '1,2–1,5', warm: 1, rate: [2, 2, 2, 2],
    hotel: ['Kapal Terbang Guest House', 'my/kapal-terbang-guest-house-langkawi', '8,3'], flNote: 'csak Kuala Lumpurig',
    pro: 'Dzsungel, majmok, sasok, mangroveerdők, felvonó és függőhíd – majdnem két hét.', con: 'A belföldi járat Langkawira még hozzáadódik. A szállás egyszerűbb, és nem közvetlenül a parton van.' },
  { id: 'hhq', ll: [12.57, 99.96], reg: 'as', name: 'Hua Hin', c: 'Thaiföld', img: '01 Hua Hin Beach.jpg', ap: 'BKK', dep: '02-19', ret: '02-28', ci: '02-20', n: 8, fl: 659, st: 231, full: 1.20, range: '1,1–1,3', warm: 1, rate: [2, 2, 2, 2],
    hotel: ['Best Western Plus Carapace Hotel Hua Hin', 'th/best-western-plus-carapace-hua-hin', '8,6'], flNote: 'Air China, Bangkokig',
    pro: 'Kb. 31 °C, száraz évszak, gyerekmedence, víziparkok, vadon élő elefántok a Kui Buri parkban. Bangkokból autóval elérhető.', con: 'Csak 8 éj; a bangkoki transzfer még hozzáadódik.' },
  { id: 'mui', ll: [10.95, 108.28], reg: 'as', name: 'Mui Ne', c: 'Vietnám', img: 'Vietnam, Mui Ne beach, Kitesurfing on the beach.jpg', ap: 'SGN', apGuess: 1, dep: '02-04', ret: '02-17', ci: '02-05', n: 12, nEst: 1, fl: 706, st: 285, full: 1.35, warm: 1, stay: 'Mui Ne',
    pro: 'Meleg tenger és közel két hét egymillió alatt.', con: 'A vietnámi holdújévre (febr. 6.) esik: nagy belföldi utazási hullám. A kite-osok strandja, szeles lehet.' },
  { id: 'cmb', ll: [6.01, 80.25], reg: 'as', name: 'Sri Lanka – Unawatuna', c: 'Indiai-óceán', img: 'Jungle Beach, Unawatuna, Sri Lanka.jpg', ap: 'CMB', dep: '02-07', ret: '02-18', ci: '02-08', n: 10, fl: 771, st: 230, full: 1.45, range: '1,3–1,6', fullNote: 'szafarival', warm: 1, rate: [2, 2, 2, 2], dest: 'srilanka',
    hotel: ['Kirala House – Unawatuna', 'lk/kirala-house-unawatuna', '9,6'],
    pro: 'Vadon élő elefántok, teknősök, teaültetvények, vonatozás és strand egy úton. Kb. 30 °C.', con: 'A legolcsóbb jegy több átszállásos; az egy átszállásos kb. 1,2 M Ft, vagyis kb. 430 e Ft-tal drágább.' },
  { id: 'sll', ll: [17.0, 54.1], reg: 'me', name: 'Omán – Salalah', c: 'Arab-félsziget', img: 'Beach near Salalah.jpg', ap: 'SLL', dep: '02-19', ret: '02-28', ci: '02-20', n: 8, nEst: 1, fl: 689, st: 313, warm: 1, stay: 'Salalah',
    pro: 'Melegebb, trópusibb, mint Muscat, hosszú üres strandokkal.', con: 'Muscatnál kb. 375 e Ft-tal drágább. Ramadán idejére esik.' },
  { id: 'znz', ll: [-5.73, 39.3], reg: 'af', name: 'Zanzibár', c: 'Tanzánia', img: 'Kendwa_Beach_(Sunset_Kendwa_Hotel).JPG', ap: 'ZNZ', dep: '02-10', ret: '02-20', ci: '02-11', n: 9, nEst: 1, fl: 736, st: 377, full: 1.50, fullNote: 'szafari nélkül', warm: 1, mal: 1, rate: [2, 1, 2, 1], dest: 'zanzibar', stay: 'Zanzibar',
    pro: 'Klasszikus egzotikus nyaralás, fehér homok.', con: 'Malária: utazásorvos kell. Mikumi-szafarival 2,0–2,6 M Ft, nagyobb tanzániai szafarival 2,7–3,2 M Ft.' },
  { id: 'pqc', ll: [10.2, 103.97], reg: 'as', name: 'Phu Quoc', c: 'Vietnám', img: '2 Phu Quoc beach.jpg', ap: 'PQC', dep: '02-18', ret: '02-28', ci: '02-19', n: 9, fl: 891, st: 297, full: 1.50, range: '1,4–1,6', warm: 1, rate: [2, 1, 2, 2],
    hotel: ['Valley Village Resort Phu Quoc', 'vn/the-valley-village', '9,3'],
    pro: 'A legtöbb gyerekprogram: szafaripark, tenger feletti libegő, akvárium, vízipark, gyerekmedence. Száraz évszak.', con: 'Az állatok itt parkban élnek, nem vadon.' },
  { id: 'mle', ll: [4.18, 73.5], reg: 'as', name: 'Maldív-szigetek', c: 'Indiai-óceán', img: 'Sandbank._Eriyadu,_Maldives.jpg', ap: 'MLE', dep: '02-05', ret: '02-14', ci: '02-06', n: 8, nEst: 1, fl: 836, st: 443, warm: 1, out: 1, rate: [2, 1, 1, 1], stay: 'Maldives',
    pro: 'A legszebb lagúna és snorkel.', con: 'Önállóan korábban kivettétek: nálatok csak Srí Lankával együtt jön szóba.' },
  { id: 'cun', ll: [20.4, -87.31], reg: 'am', name: 'Mexikó – Akumal', c: 'Karib-tenger', img: 'Akumal Beach - Mexico (4303204764).jpg', ap: 'CUN', dep: '02-12', ret: '02-22', ci: '02-12', n: 10, fl: 998, st: 339, full: 1.90, range: '1,7–2,1', warm: 1, rate: [2, 2, 2, 1], dest: 'mexiko',
    hotel: ['Camp Akumal', 'mx/campakumal', '9,3'],
    pro: 'Karibi tenger, teknősök, maja romok és cenoték.', con: 'Hosszú repülés, nagyobb időeltolódás.' },
  { id: 'puj', ll: [18.57, -68.4], reg: 'am', name: 'Dominikai Köztársaság', c: 'Karib-tenger', img: 'Saona_Island_December_2020.jpg', ap: 'PUJ', dep: '02-10', ret: '02-23', ci: '02-10', n: 13, fl: 896, st: 546, warm: 1, dest: 'dominika', stay: 'Punta Cana',
    pro: 'Majdnem két hét a Karib-tengernél.', con: 'Hosszú repülés, nagyobb időeltolódás.' },
  { id: 'mba', ll: [-4.3, 39.58], reg: 'af', name: 'Kenya – Diani Beach', c: 'Kelet-Afrika', img: 'Diani_Beach_Ukunda.jpg', ap: 'MBA', dep: '02-09', ret: '02-20', ci: '02-10', n: 10, nEst: 1, fl: 1040, st: 496, full: 2.00, range: '1,8–2,2', fullNote: 'szafarival', warm: 1, mal: 1, rate: [2, 2, 2, 1], dest: 'kenya', stay: 'Diani Beach',
    pro: 'Big Five szafari és fehér homokos strand.', con: 'Malária: utazásorvos kell. A szafari külön költség.' },
  { id: 'hkt', ll: [8.68, 98.25], reg: 'as', name: 'Khao Lak', c: 'Thaiföld', img: 'Khao Lak Beach, Thailand.jpg', ap: 'HKT', dep: '02-08', ret: '02-22', ci: '02-09', n: 13, nEst: 1, fl: 873, st: 709, warm: 1, stay: 'Khao Lak',
    pro: 'Nyugodt, hosszú strandok, majdnem két hét.', con: 'Hua Hinnél jóval drágább, főleg a szállás miatt.' },
  { id: 'lax', ll: [34.05, -118.4], reg: 'am', name: 'Los Angeles', c: 'Kalifornia, USA', img: 'Santa Monica Pier from Santa Monica State Beach 03.jpg', ap: 'LAX', dep: '02-09', ret: '02-19', ci: '02-09', n: 10, fl: 632, st: 556, full: 2.10, range: '1,8–2,4', fullNote: 'autóval', sea: '14–15 °C', warm: 0,
    hotel: ['The Hollywood Franklin Hotel', 'us/best-western-hollywood-hills', '8,5'], flNote: 'KLM, összesen 2 átszállás',
    more: [['Pepper Tree Boutique Kitchen Studios, Anaheim – konyhás stúdió, medence', 'us/pepper-tree', '8,7', 583], ['Sky-Rise Apartments, belváros – modern apartman', 'us/sky-rise-apartments', '9,4', 695]],
    todo: ['Disneyland (Cars Land)', 'dinoszauruszok a természettudományi múzeumban', 'Aquarium of the Pacific: cápák, vidrák, teknősök', 'bálnales – februárban vonulnak a szürke bálnák', 'San Diego Safari Park', 'Joshua Tree Nemzeti Park', 'Santa Monica', 'California Science Center'],
    pro: 'Meglepően olcsó repjegy, rengeteg gyerekprogram, múzeumok és nemzeti parkok.', con: 'Nem strandidő: nappal 17–20, éjjel kb. 10 °C, és ez az esősebb időszak. Autó kell hozzá. 9 óra időeltolódás.' },
  { id: 'mco', ll: [28.54, -81.38], reg: 'am', name: 'Orlando', c: 'Florida, USA', img: 'Lake Eola Lake, Orlando Florida.jpg', ap: 'MCO', dG: 1, n: 9, fl: 912, st: 221, full: 2.30, range: '2,0–2,6', fullNote: 'Florida általában', noSea: 1, warm: 0, stay: 'Orlando',
    pro: 'Disney World, közel a Kennedy Űrközpont; nagyon olcsó szállás. Miamival jól kombinálható.', con: 'Nincs tengerpartja. A parkbelépők sokat dobnak a végösszegen.' },
  { id: 'pvr', ll: [20.65, -105.23], reg: 'am', name: 'Puerto Vallarta', c: 'Mexikó, csendes-óceáni part', img: 'Puerto Vallarta, Mexico - March 2023 - 016.jpg', ap: 'PVR', dG: 1, n: 7, fl: 1050, st: 191, sea: 'kb. 24 °C', warm: 0, stay: 'Puerto Vallarta',
    pro: 'Kedvező szállásárak, tengerpart és hegyek.', con: 'Csak 7 éj ennyiért, hosszú repüléssel.' },
  { id: 'sjo', ll: [9.39, -84.14], reg: 'am', name: 'Costa Rica – Manuel Antonio', c: 'Közép-Amerika', img: 'Manuel-antonio-quepos-costa-rica-second-beach.JPG', ap: 'SJO', dep: '02-20', ret: '02-28', ci: '02-20', n: 8, fl: 1050, st: 309, full: 2.05, range: '1,8–2,3', warm: 1, dest: 'costarica',
    hotel: ['Hotel Tres Banderas', 'cr/tres-banderas', ''], flNote: 'San Joséig',
    pro: 'Amerikában a legjobb természet és állatvilág: lajhárok, tukánok, majmok, esőerdő, vulkánok és trópusi strand.', con: 'Csak 8 éj; San Joséból még 2,5–3 óra autóút. 7 óra időeltolódás.' },
  { id: 'sjd', ll: [22.89, -109.91], reg: 'am', name: 'Los Cabos', c: 'Mexikó, Alsó-Kalifornia', img: 'A Postcard From Cabo San Lucas (56014870).jpeg', ap: 'SJD', dG: 1, n: 9, fl: 1060, st: 326, tot: 1380, sea: 'kb. 22 °C', warm: 0, stay: 'Cabo San Lucas',
    pro: 'Sivatag és óceán találkozása; február a bálnales főszezonja.', con: 'Hűvösebb tenger, sok strandon erős áramlat – Olival nem ideális.' },
  { id: 'ctg', ll: [10.42, -75.55], reg: 'am', name: 'Cartagena', c: 'Kolumbia', img: 'Cartagena, Colombia (5049256137).jpg', ap: 'CTG', dG: 1, n: 9, fl: 1220, st: 197, tot: 1410, warm: 1, stay: 'Cartagena, Colombia',
    pro: 'Gyönyörű gyarmati óváros, olcsó szállás, meleg Karib-tenger.', con: 'Drága repjegy, a városi strandok közepesek, és a közbiztonságra jobban kell figyelni.' },
  { id: 'pty', ll: [8.35, -80.15], reg: 'am', name: 'Panama – Playa Blanca', c: 'Közép-Amerika', img: 'Skyline at Dusk - From Casco Viejo.jpg', ap: 'PTY', dep: '02-14', ret: '02-27', ci: '02-14', n: 13, fl: 900, st: 525, tot: 1420, full: 2.05, range: '1,8–2,3', warm: 1,
    hotel: ['Ocean Two, Playa Blanca Residences', 'pa/ocean-two-playa-blanca-residences', '9,2'],
    pro: 'Majdnem két hét: modern nagyváros, dzsungel és trópusi strand. Száraz évszak.', con: 'A csendes-óceáni oldalon februárban hidegebb vízfeltörés előfordulhat. 6 óra időeltolódás.' },
  { id: 'fll', ll: [26.12, -80.14], reg: 'am', name: 'Fort Lauderdale', c: 'Florida, USA', img: 'Central Beach Fort Lauderdale Beach Florida Atlantic Coast.jpg', ap: 'FLL', dG: 1, n: 14, fl: 679, st: 961, full: 2.30, range: '2,0–2,6', fullNote: 'Florida általában', sea: 'kb. 23–24 °C', warm: 0, dest: 'miami', stay: 'Fort Lauderdale',
    pro: 'Két teljes hét, olcsó repjegy, hosszú strand, közel Miami és az Everglades aligátorai.', con: 'A szállás viszi el a pénzt. A tenger februárban még nem igazán meleg.' },
  { id: 'hnl', ll: [21.28, -157.83], reg: 'am', name: 'Hawaii', c: 'USA, Csendes-óceán', img: 'Diamond Head from Waikiki Beach.jpg', ap: 'HNL', dG: 1, n: 10, fl: 1180, st: 492, sea: 'kb. 24 °C', warm: 0, stay: 'Honolulu',
    pro: 'Vulkánok, esőerdő, szörfösök – különleges álomút, meglepően elérhető áron.', con: 'A leghosszabb út az egész listán és 11 óra időeltolódás: Olival ez nagyon megterhelő.' },
  { id: 'mia', ll: [25.79, -80.13], reg: 'am', name: 'Miami Beach', c: 'Florida, USA', img: 'Bahia_Honda_State_Park_(9189349800).jpg', ap: 'MIA', dG: 1, n: 13, fl: 656, st: 1090, tot: 1740, full: 2.30, range: '2,0–2,6', fullNote: 'Florida általában', sea: 'kb. 23–24 °C', warm: 0, dest: 'miami', stay: 'Miami Beach',
    pro: 'Olcsó repjegy, városi élet és strand egyben. Orlandóval jól kombinálható.', con: 'Az egyik legdrágább szállás a listán; Fort Lauderdale olcsóbb.' },
  { id: 'sju', ll: [18.45, -66.05], reg: 'am', name: 'Puerto Rico', c: 'Karib-tenger', img: 'El Morro - Walls 2.jpg', ap: 'SJU', dG: 1, n: 8, fl: 1130, st: 641, warm: 1, stay: 'San Juan, Puerto Rico',
    pro: 'Óváros, esőerdő és karibi strandok egy szigeten.', con: 'Csak 8 éj, és így is az egyik legdrágább.' },
];
CHEAP.filter(x => x.dG).forEach(x => { x.dep = x.ci = '02-09'; x.ret = x.n + 9 < 29 ? '02-' + String(x.n + 9).padStart(2, '0') : '02-28'; });
CHEAP.push(...VIE_ONLY);
const CHEAP_REG = [['all', 'Mind'], ['as', 'Ázsia'], ['me', 'Közel-Kelet'], ['af', 'Afrika'], ['am', 'Amerika']];

window.Cheap = (() => {
  const S = Object.assign({ basis: 'real', sort: 'total', org: 'best', reg: 'all', warm: false, nomal: false, out: false }, JSON.parse(localStorage.getItem('olcso') || '{}'));
  const D = d => '2027-' + d;
  const nf = (v, d = 0) => v.toLocaleString('hu-HU', { minimumFractionDigits: d, maximumFractionDigits: d });
  const eft = v => v >= 1000 ? nf(v / 1000, 2) + ' M Ft' : nf(v) + ' e Ft';
  const day = d => +d.slice(3) + '.';
  const stay = x => S.basis === 'ten' ? Math.round(x.st / x.n * 10) : x.st;
  const total = x => S.basis === 'ten' ? x.fl + stay(x) : real(x);
  const real = x => x.tot || x.fl + x.st;
  const when = x => x.dG ? 'február' : `febr. ${+x.dep.slice(3)}–${day(x.ret)}`;
  // Egy helyhez lehet budapesti és bécsi ajánlat is. A get() a választott (vagy az olcsóbb) ajánlatot adja, other() a másikat.
  const PER_OFFER = ['apGuess', 'dG', 'dep', 'ret', 'ci', 'n', 'nEst', 'fl', 'st', 'tot', 'hotel', 'more', 'alt', 'plus', 'flNote', 'full', 'range', 'fullNote'];
  const ORG = { BUD: 'Budapestről', VIE: 'Bécsből' }, force = {};
  function offer(x, o) {
    if (o === 'BUD') return x.only ? null : { ...x, o };
    const v = VIE_OFFERS[x.id]; if (!v) return null;
    const c = { ...x }; PER_OFFER.forEach(k => delete c[k]);
    return { ...c, ...v, o };
  }
  function get(id, strict) {
    const x = CHEAP.find(c => c.id === id); if (!x) return null;
    const b = offer(x, 'BUD'), v = offer(x, 'VIE'), o = force[id] || S.org;
    if (o === 'BUD') return b || (strict ? null : v);
    if (o === 'VIE') return v || (strict ? null : b);
    return !b ? v : !v ? b : total(v) < total(b) ? v : b;
  }
  const other = x => offer(CHEAP.find(c => c.id === x.id), x.o === 'VIE' ? 'BUD' : 'VIE');
  const offers = () => CHEAP.map(x => get(x.id, true)).filter(Boolean);
  const save = () => localStorage.setItem('olcso', JSON.stringify(S));
  const setOrg = o => { S.org = o; Object.keys(force).forEach(k => delete force[k]); save(); };
  const RN = ['Strandolás', 'Állatvilág', 'Természet', 'Ár-érték'], RV = ['–', 'közepes', 'jó'];
  const ph = (x, w) => x.img ? `style="background-image:url('${IMG(x.img, w).replace(/'/g, '%27')}')"` : '';
  const open = new Set();

  function visible() {
    const l = offers().filter(x => (S.reg === 'all' || x.reg === S.reg) && (S.out || !x.out) && (!S.warm || x.warm) && (!S.nomal || !x.mal));
    const full = x => x.full == null ? Infinity : x.full;
    return l.sort((a, b) => (S.sort === 'full' ? (full(a) === full(b) ? 0 : full(a) - full(b)) : 0) || total(a) - total(b));
  }

  const stayUrl = x => x.hotel ? BK(x.hotel[1], D(x.ci), D(x.ret)) : BKS('', x.stay || x.name, D(x.ci), D(x.ret)).replace('ss=%2C%20', 'ss=');
  function alt(x) {
    const y = other(x); if (!y) return '';
    return `<div class="ol-alt"><span class="sub">${ORG[y.o]} is van ajánlat${y.name !== x.name ? ` · ${y.name}` : ''} · ${when(y)} · ${y.nEst ? 'kb. ' : ''}${y.n} éj</span><b>${eft(real(y))}${y.plus ? ` <small>${plusT(y)}</small>` : ''}</b>
          <span class="sub">repjegy ${eft(y.fl)} + szállás ${eft(y.st)}${y.hotel ? ` · ${y.hotel[0]}` : ''}</span>
          <a href="${FL(y.o, y.ap, D(y.dep), D(y.ret), y.o === 'VIE' ? 'BEST' : 'CHEAPEST')}" target="_blank" rel="noopener">Járatok ${ORG[y.o]} →</a>
          <a href="${stayUrl(y)}" target="_blank" rel="noopener">Szállás →</a></div>`;
  }
  const plusT = x => typeof x.plus === 'string' ? x.plus : '+ belföldi járat';
  function detail(x) {
    const url = stayUrl(x);
    return `<div class="ol-det">
      <div class="ol-pc"><p><b>Mellette:</b> ${x.pro}</p><p><b>Ellene:</b> ${x.con}</p>
        ${x.rate ? `<div class="rc-tags">${x.rate.map((r, i) => `<span class="${r === 1 ? 'mid' : ''}">${RN[i]}: ${RV[r]}</span>`).join('')}</div>` : ''}
        ${x.todo ? `<p class="ol-more"><b>Olival:</b> ${x.todo.join(' · ')}</p>` : ''}
        <p class="ol-more"><a href="#/foldgomb/${x.id}">Megnézem a földgömbön →</a></p>
        ${x.dest ? `<p class="ol-more"><a href="#/d/${x.dest}">Részletes oldal erről az úti célról →</a></p>` : ''}</div>
      <div class="ol-links">
        <div><span class="sub">Repjegy ${ORG[x.o]} · ${when(x)}${x.flNote ? ' · ' + x.flNote : ''}</span><b>${eft(x.fl)}</b>
          <a href="${FL(x.o, x.ap, D(x.dep), D(x.ret), x.o === 'VIE' ? 'BEST' : 'CHEAPEST')}" target="_blank" rel="noopener">Járatok megnyitása →</a>
          ${x.apGuess ? '<span class="sub">A kutatás nem írta ki a repteret; a link Ho Si Minh-városra keres.</span>' : ''}
          ${x.dG ? `<span class="sub">A kutatás nem írt pontos dátumot; a linkek példaként febr. ${+x.dep.slice(3)}–${day(x.ret)} között keresnek.</span>` : ''}
          ${x.alt ? `<a href="${FL('BUD', x.alt[1], D(x.alt[2]), D(x.alt[3]))}" target="_blank" rel="noopener">${x.alt[0]} →</a>` : ''}</div>
        <div><span class="sub">Szállás · ${x.nEst ? 'kb. ' : ''}${x.n} éj${x.hotel ? ` · ${x.hotel[0]}${x.hotel[2] ? ` (${x.hotel[2]})` : ''}` : ''}</span><b>${eft(x.st)}</b>
          <a href="${url}" target="_blank" rel="noopener">${x.hotel ? 'Szállás megnyitása' : 'Szállások keresése ezekre a napokra'} →</a>
          ${(x.more || []).map(m => `<a href="${BK(m[1], D(x.ci), D(x.ret))}" target="_blank" rel="noopener">${m[0]} (${m[2]}) – ${eft(m[3])} →</a>`).join('')}</div>
        <div><span class="sub">Becsült teljes költség${x.fullNote ? ', ' + x.fullNote : ''}</span><b>${x.full ? '~' + nf(x.full, 2) + ' M Ft' : 'nincs becslés'}</b>
          ${x.range ? `<span class="sub">sáv: ${x.range} M Ft</span>` : ''}</div>
        ${alt(x)}
      </div></div>`;
  }

  function row(x, i, max) {
    const t = total(x);
    const tags = [x.noSea ? '<span class="mid">nincs tengerpart</span>' : x.warm ? '<span>meleg tenger</span>' : `<span class="cool">hűvösebb tenger${x.sea && x.sea !== 'hűvös' ? ' ' + x.sea : ''}</span>`,
      x.mal ? '<span class="cool">🔺 malária</span>' : '', x.out ? '<span class="mid">korábban kizártátok</span>' : ''].join('');
    return `<details class="ol-row" data-id="${x.id}" ${open.has(x.id) ? 'open' : ''}><summary>
      <span class="ol-n">${i + 1}</span><span class="ol-ph" ${ph(x, 240)}></span>
      <span class="ol-name"><b>${x.name}</b><span class="sub">${ORG[x.o]} · ${when(x)} · ${S.basis === 'ten' ? '10 éjre számolva' : (x.nEst ? 'kb. ' : '') + x.n + ' éj'}</span><span class="rc-tags">${tags}</span></span>
      <span class="ol-bar" aria-hidden="true"><i style="width:${x.fl / max * 100}%;background:var(--s1)"></i><i style="width:${stay(x) / max * 100}%;background:var(--s2)"></i></span>
      ${S.sort === 'full'
        ? `<span class="ol-tot"><b>${x.full ? '~' + nf(x.full, 2) + ' M Ft' : '–'}</b><span class="sub">${x.full ? 'becsült teljes' : 'nincs teljes becslés'}<br>${S.basis === 'ten' ? '~' : ''}${eft(t)} jegy + szállás</span></span>`
        : `<span class="ol-tot"><b>${S.basis === 'ten' ? '~' : ''}${eft(t)}</b><span class="sub">${x.plus ? plusT(x) : 'repjegy + szállás'}</span></span>`}
    </summary>${detail(x)}</details>`;
  }

  // ── Bécs vagy Budapest, kombinált utak, rangsor ──
  function vienna() {
    const ft = n => n.toLocaleString('hu-HU') + ' Ft', mx = Math.max(...SAME_DAY.flatMap(r => [r[1], r[2]]));
    const bar = (v, c) => `<span class="vb"><i style="width:${v / mx * 100}%;background:${c}"></i></span><span class="num">${eft(v)}</span>`;
    return `<div class="sec"><h2>Megéri Bécsből indulni?</h2>
        <p class="sub" style="max-width:760px">Ázsiába, a Maldív-szigetekre és Fokvárosba igen, Los Angelesbe és Miamiba nem. A megtakarítás viszont sokszor kisebb, mint elsőre látszik, mert más napokon Budapestről is volt olcsóbb jegy.</p>
        <details class="more" style="margin-top:12px"><summary>Repjegyárak összevetve, 3 főre</summary><div class="tbl-wrap"><table class="vie-t"><thead><tr><th>Úti cél</th><th>Ugyanazokra a napokra</th><th class="r">Bécs előnye</th><th class="r">Budapestről más napokon</th></tr></thead><tbody>
        ${SAME_DAY.map(([n, b, v, id]) => { const x = id && CHEAP.find(c => c.id === id); return `<tr><td><b>${n}</b></td><td><div class="vr"><span>Budapest</span>${bar(b, 'var(--t0)')}</div><div class="vr"><span>Bécs</span>${bar(v, 'var(--t2)')}</div></td><td class="r">${b > v ? `<b>−${eft(b - v)}</b>` : `Budapest olcsóbb ${eft(v - b)}-tal`}</td><td class="r">${x ? eft(x.fl) : '–'}</td></tr>`; }).join('')}
        </tbody></table></div><p class="note">Az azonos napos árak összesen legfeljebb két átszállással értendők. Az utolsó oszlop a lista budapesti repjegye: más dátumra szól, rövidebb útra is szólhat, és több átszállása lehet.</p></details></div>
      ${Harmas.homeCard()}
      <div class="sec"><h2>Két megálló egy úton, Bécsből</h2><p class="sub">Konkrét repülőjegyekkel és szállásokkal, hármótokra</p>
        <div class="vc-grid">${VIE_COMBOS.map(c => `<div class="card vc"><div class="fg-ph" ${ph(c, 700)}></div><h3>${c.name}</h3><p class="sub">${c.when} · ${c.txt}</p><p class="vc-p">${nf(c.items.reduce((n, i) => n + i[1], 0) / 1e6, 2)} M Ft</p><p class="sub">mindennel együtt becsülve ${c.full} M Ft</p>
          <table><tbody>${c.items.map(i => `<tr><td><a href="${i[2]()}" target="_blank" rel="noopener">${i[0]}</a></td><td class="r">${ft(i[1])}</td></tr>`).join('')}</tbody></table>
          <button class="btn ghost" data-vb="${c.key}">Átszabom az útvonal-építőben</button></div>`).join('')}</div>
        <details class="more" style="margin-top:14px"><summary>További kombinációk és a kutatás végső rangsora</summary><div class="vc-grid">
          <div><h3>Csak a repülőjegyek, 3 főre</h3><table><tbody>${VIE_COMBO_FL.map(([n, v]) => `<tr><td>${n}</td><td class="r">${v} M Ft</td></tr>`).join('')}</tbody></table><p class="note">* Itt nem volt olyan ajánlat, amely összesen legfeljebb két átszállással megoldható.</p></div>
          <div><h3>Rangsor, becsült teljes költséggel</h3><table><tbody>${FINAL_TOP.map(([n, v], i) => `<tr><td>${i + 1}. ${n}</td><td class="r">${v} M Ft</td></tr>`).join('')}</tbody></table></div></div></details></div>`;
  }

  function render(main) {
    const list = visible(), max = Math.max(...offers().map(total));
    const by = (id, o) => offer(CHEAP.find(x => x.id === id), o);
    const raw = x => eft(real(x));
    const top = [
      ['ssh', 'BUD', 'A legolcsóbb', 'Közvetlen járat, medencés szállás. Cserébe 22–23 °C-os tenger és nem trópusi klíma.'],
      ['hhq', 'VIE', 'A legolcsóbb trópusi út', 'Közel két hét ugyanannyiért, mint Budapestről 8 éj. Meleg tenger, vadon élő elefántok a közelben.'],
      ['cmb', 'VIE', 'A legtöbb élmény a pénzért', 'Szafari, teknősök, hegyek, vonatozás és strand, irányonként egy átszállással – a kutatás első helyezettje.'],
    ];
    const chip = (k, l) => `<button class="chip ${S[k] ? 'on' : ''}" data-olf="${k}" aria-pressed="${!!S[k]}">${S[k] ? '✓ ' : ''}${l}</button>`;
    const seg = (k, o) => `<div class="seg" role="group">${o.map(([v, l]) => `<button data-ols="${k}" data-v="${v}" class="${S[k] === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    main.innerHTML = `
      <div class="kicker">2027. február · Budapestről vagy Bécsből</div>
      <h1>Mi a legolcsóbb februárban?</h1>
      <p class="lede">${CHEAP.filter(x => !x.out).length} úti cél ár szerint sorba rakva, hármótokra összesen. Az árak 2026. december 12-i keresésből valók.</p>
      <div class="sec ol-top">${top.map(([id, o, l, t]) => { const x = by(id, o); return `<button class="ol-card" data-go="${id}" data-o="${o}"><span class="ol-cph" ${ph(x, 600)}></span><span class="ol-cb"><span class="pick-rank">${l}</span><b class="ol-ct">${x.name}</b><b class="ol-cp">${raw(x)}</b><span class="sub">${ORG[o]}, repjegy + ${x.nEst ? 'kb. ' : ''}${x.n} éj szállás${x.full ? ` · mindennel ~${nf(x.full, 2)} M` : ''}</span><span class="ol-cx">${t}</span></span></button>`; }).join('')}</div>
      <div class="sec">
        <div class="sec-h"><div><h2>A teljes rangsor</h2><p class="sub">Koppintsatok egy sorra a linkekért és a részletekért</p></div>
          <div class="legend"><span><i class="sw" style="background:var(--s1)"></i>repjegy</span><span><i class="sw" style="background:var(--s2)"></i>szállás</span></div></div>
        <div class="controls">
          <div class="ctl">Indulás ${seg('org', [['best', 'Amelyik olcsóbb'], ['BUD', 'Budapest'], ['VIE', 'Bécs']])}</div>
          <div class="ctl">Térség ${seg('reg', CHEAP_REG)}</div>
          <div class="ctl">Ár ${seg('basis', [['real', 'Ahogy találtuk'], ['ten', 'Mind 10 éjre']])}</div>
          <div class="ctl">Sorrend ${seg('sort', [['total', 'Repjegy + szállás'], ['full', 'Becsült teljes költség']])}</div>
          <div>${chip('warm', 'Csak meleg tenger')}${chip('nomal', 'Malária nélkül')}${chip('out', 'Korábban kizártak is')}</div>
        </div>
        ${S.basis === 'ten' ? '<p class="note" style="margin:0 0 10px">Az utak 7–15 éjesek, ezért itt a szállás éjszakánkénti árát mindenhol 10 éjre számoltuk át, azonos repjegyárral. Becslés, nem foglalható ár.</p>' : ''}
        <div class="ol-list">${list.map((x, i) => row(x, i, max)).join('') || '<p class="sub">Ezekkel a szűrőkkel nincs találat.</p>'}</div>
      </div>
      ${vienna()}
      <div class="sec callout"><b>Mi nincs benne az árban?</b> A bécsi reptérre jutás, étkezés, feladott poggyász, transzfer, biztosítás és programok. A „becsült teljes költség” ezeket is tartalmazza, de csak tervezési becslés, és nem minden helyre készült.</div>
      <p class="note">A legolcsóbb távoli járatok gyakran több átszállásosak vagy külön jegyekből állnak; Olival ezt és a poggyászt foglalás előtt nézzétek meg. A többi fül ára eltérhet ettől, mert ott más dátumokkal, hosszabb utakkal és más szállásszinttel számolunk. A „kb.” éjszakaszámot az utazás dátumaiból számoltuk. A „meleg tenger” jelölés kb. 25 °C-tól, általános éghajlati adatok alapján.</p>`;
    const redo = () => { save(); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    main.querySelectorAll('[data-ols]').forEach(b => b.onclick = () => { if (b.dataset.ols === 'org') setOrg(b.dataset.v); else S[b.dataset.ols] = b.dataset.v; redo(); });
    main.querySelectorAll('[data-vb]').forEach(b => b.onclick = () => App.toBuilder(TripBuilder.parseSpec(b.dataset.vb)));
    main.querySelectorAll('[data-olf]').forEach(b => b.onclick = () => { S[b.dataset.olf] = !S[b.dataset.olf]; redo(); });
    main.querySelectorAll('.ol-row').forEach(d => d.addEventListener('toggle', () => d.open ? open.add(d.dataset.id) : open.delete(d.dataset.id)));
    main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      const id = b.dataset.go; open.add(id); force[id] = b.dataset.o;
      if (!visible().some(x => x.id === id)) { S.warm = S.nomal = false; S.reg = 'all'; }
      redo();
      const el = main.querySelector(`.ol-row[data-id="${id}"]`);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
    });
  }
  return { render, detail, real, eft, ph, when, get, offers, plusT, setOrg, org: () => S.org };
})();
