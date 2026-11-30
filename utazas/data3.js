// 6–7. kutatás: London mint kiindulópont + négy új karibi sziget (Barbados, Saint Lucia, Antigua, Jamaica)
// (2026. nov. 28-i Booking.com + Skyscanner keresések)

// Booking.com szálláskeresés név alapján (ahol a pontos szálláslink nem állt rendelkezésre)
const BKS = (name, place, ci, co) =>
  `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(name + ', ' + place)}&checkin=${ci}&checkout=${co}&no_rooms=1&group_adults=2&group_children=1&age=3&selected_currency=HUF`;
const FEB = ['2027-02-09', '2027-02-23'];
const LON = 'LON.CITY';

// ── London vs. Bécs, febr. 9–23., retúr, 3 fő ──
// lon/vie: összehasonlításhoz használt szám (e Ft)
const LON_VS_VIE = [
  { dest: 'newyork', name: 'New York', lonTxt: '627 e Ft, közvetlen', lon: 627, vieTxt: '766 e Ft, közvetlen', vie: 766, url: FL(LON, 'NYC.CITY', ...FEB) },
  { dest: 'miami', name: 'Miami', lonTxt: '685 e Ft, közvetlen', lon: 685, vieTxt: '913 e Ft', vie: 913, url: FL(LON, 'MIA', ...FEB), bud: 661 },
  { dest: 'mexiko', name: 'Mexikó, Cancún', lonTxt: '786 e Ft, közvetlen', lon: 786, vieTxt: '959 e Ft', vie: 959, url: FL(LON, 'CUN', ...FEB) },
  { dest: 'dominika', name: 'Dominikai K., Punta Cana', lonTxt: '913 e Ft, közvetlen', lon: 913, vieTxt: '–', vie: null, url: FL(LON, 'PUJ', ...FEB), bud: 853, note: 'közvetlen járat' },
  { dest: 'bahamak', name: 'Bahamák, Nassau', lonTxt: '847 e (átsz.) / 1 262 e (közv.)', lon: 847, vieTxt: '1 226 e Ft', vie: 1226, url: FL(LON, 'NAS', ...FEB), note: 'közvetlen járat is van' },
  { dest: 'curacao', name: 'Curaçao', lonTxt: '977 e Ft', lon: 977, vieTxt: '1 330 e Ft', vie: 1330, url: FL(LON, 'CUR', ...FEB) },
  { dest: 'costarica', name: 'Costa Rica', lonTxt: '934 e Ft', lon: 934, vieTxt: '916 e Ft', vie: 916, url: FL(LON, 'SJO', ...FEB) },
  { dest: 'srilanka', name: 'Sri Lanka', lonTxt: '745 e Ft', lon: 745, vieTxt: '802 e Ft', vie: 802, url: FL(LON, 'CMB', ...FEB) },
  { dest: 'maldiv', name: 'Maldív-szigetek', lonTxt: '739 e (átsz.) / 1 121 e (közv.)', lon: 739, vieTxt: '640 e Ft', vie: 640, url: FL(LON, 'MLE', ...FEB) },
  { dest: 'delafrika', name: 'Dél-Afrika', lonTxt: '780–854 e Ft', lon: 780, vieTxt: '675 e Ft', vie: 675, url: FL(LON, 'CPT', ...FEB) },
  { dest: 'kenya', name: 'Kenya, Nairobi', lonTxt: '709 e (Qatar) / 938 e (közv. Kenya Airways)', lon: 709, vieTxt: '656 e Ft', vie: 656, url: FL(LON, 'NBO', ...FEB) },
  { dest: 'zanzibar', name: 'Zanzibár', lonTxt: '900–958 e (RwandAir / Etihad)', lon: 900, vieTxt: '1 060 e Ft (febr. eleje)', vie: 1060, url: FL(LON, 'ZNZ', ...FEB) },
  { dest: 'barbados', name: 'Barbados', lonTxt: '863 e Ft, közvetlen', lon: 863, vieTxt: '940 e Ft', vie: 940, url: FL(LON, 'BGI', ...FEB), bud: 959 },
  { dest: 'saintlucia', name: 'Saint Lucia', lonTxt: '734 e Ft, közvetlen', lon: 734, vieTxt: '828 e Ft', vie: 828, url: FL(LON, 'UVF', ...FEB) },
  { dest: 'antigua', name: 'Antigua', lonTxt: '833 e Ft, közvetlen', lon: 833, vieTxt: '957 e Ft', vie: 957, url: FL(LON, 'ANU', ...FEB) },
  { dest: 'jamaica', name: 'Jamaica', lonTxt: '1 248 e Ft', lon: 1248, vieTxt: '892 e Ft*', vie: 892, url: FL(LON, 'MBJ', ...FEB), note: '*Bécsből több átszállás' },
];

// ── Londonból időszakonként (retúr, 3 fő, e Ft) ──
const DEC_ = ['2026-12-29', '2027-01-12'], JAN_ = ['2027-01-05', '2027-01-19'];
const LON_PERIODS = [
  { dest: 'newyork', name: 'New York', to: 'NYC.CITY', dec: '747', jan: '760–925', feb: '627' },
  { dest: 'miami', name: 'Miami', to: 'MIA', dec: '1 034', jan: '661', feb: '685' },
  { dest: 'mexiko', name: 'Cancún', to: 'CUN', dec: '927 (közvetlen TUI)', jan: '1 086', feb: '786' },
  { dest: 'dominika', name: 'Punta Cana', to: 'PUJ', dec: '1 154–1 929', jan: '919', feb: '913' },
  { dest: 'bahamak', name: 'Nassau', to: 'NAS', dec: null, jan: '1 150–1 476', feb: '847–1 262' },
  { dest: 'barbados', name: 'Barbados', to: 'BGI', dec: '952', jan: '876', feb: '863' },
  { dest: 'saintlucia', name: 'Saint Lucia', to: 'UVF', dec: '971', jan: '732', feb: '734' },
  { dest: 'antigua', name: 'Antigua', to: 'ANU', dec: '1 474', jan: '1 114', feb: '833' },
  { dest: 'jamaica', name: 'Jamaica', to: 'MBJ', dec: '1 311*', jan: '864', feb: '1 248' },
].map(r => ({ ...r, urls: { dec: FL(LON, r.to, ...DEC_), jan: FL(LON, r.to, ...JAN_), feb: FL(LON, r.to, ...FEB) } }));

// ── A londoni kitérő költsége ──
const DETOUR = [
  ['Budapest–London retúr (febr. 8–24., 3 fő)', '76–122 e Ft', FL('BUD', LON, '2027-02-08', '2027-02-24')],
  ['Poggyász', '40–80 e Ft'],
  ['1–2 éjszaka Londonban', '40–120 e Ft'],
  ['Reptéri transzferek', '15–40 e Ft'],
  ['Brit ETA (elektronikus beutazási engedély), 3 fő', '60 GBP'],
];
const DETOUR_TOTAL = 'kb. 120–180 e Ft (friss, konkrét febr. 15-i példa; a korábbi becslés 200–390 e Ft volt)';

// ── Budapestről egy jegyen (febr. 9–23., retúr, 3 fő) ──
const BUD_OFFERS = [
  { dest: 'miami', name: 'Miami', airline: 'KLM / Air France', price: 661000, url: FL('BUD', 'MIA', ...FEB) },
  { dest: 'dominika', name: 'Punta Cana', airline: 'British Airways', price: 853000, url: FL('BUD', 'PUJ', ...FEB), note: 'ellenőrizni: ugyanazon londoni reptéren történik-e az átszállás' },
  { dest: 'mexiko', name: 'Cancún', airline: 'Swiss', price: 1128000, url: FL('BUD', 'CUN', ...FEB) },
];

// ── London-kombinációk ──
const LON_COMBOS = [
  { name: 'London + Mexikó (december vége)', verdict: 'good', text: 'A közvetlen London–Cancún TUI-járat dec. 29. – jan. 12. között 927 e Ft – a budapesti ajánlat ugyanerre 1,67 M Ft volt. Még a londoni kitérővel együtt is jelentős megtakarítás.', url: FL(LON, 'CUN', ...DEC_), price: '927 e Ft' },
  { name: 'London + New York + Dominikai K.', verdict: 'maybe', text: 'Multi-city jegy Londonból 1,21–1,60 M Ft. Működhet, de kisgyerekkel már sok az állomás.', url: FLM([[LON, 'NYC.CITY', '2027-02-09'], ['NYC.CITY', 'PUJ', '2027-02-16'], ['PUJ', LON, '2027-02-23']]), price: '1,21–1,60 M Ft' },
  { name: 'London + Miami + Mexikó', verdict: 'bad', text: 'Multi-city Londonból 1,65 M Ft, Bécsből 1,79 M Ft. A különbség nem indokolja a londoni kitérőt, hacsak London önmagában nem érdekel.', url: FLM([[LON, 'MIA', '2027-02-09'], ['MIA', 'CUN', '2027-02-13'], ['CUN', LON, '2027-02-23']]), price: '1,65 M Ft' },
];

// ── Teljes ár Londonnal számolva (febr., repjegy + szállás, a legjobb indulási ponttal) ──
const LON_TOTALS = [
  ['New York', 'newyork', [1.55, 1.95, 2.40], 'Bécs'],
  ['Miami', 'miami', [1.76, 2.31, 3.26], 'Budapest'],
  ['Dominikai Köztársaság*', 'dominika', [1.30, 1.65, 2.10], 'Budapest'],
  ['Mexikó', 'mexiko', [1.30, 1.70, 2.20], 'Bécs / London'],
  ['Curaçao', 'curacao', [1.75, 2.15, 2.70], 'London / Bécs'],
  ['Bahamák', 'bahamak', [1.85, 2.45, 3.85], 'London, feltételesen'],
  ['Sri Lanka', 'srilanka', [1.00, 1.30, 1.60], 'Bécs'],
  ['Maldív', 'maldiv', [1.00, 1.30, 1.80], 'Bécs'],
  ['Dél-Afrika', 'delafrika', [1.20, 1.50, 2.00], 'Bécs'],
];

// ── Indulási stratégia régiónként ──
const ORIGIN_STRATEGY = [
  ['USA', 'Budapest, Bécs', 'London'],
  ['Mexikó', 'Bécs, London', 'Budapest'],
  ['Dominikai Köztársaság', 'Budapest, London', 'Bécs'],
  ['Bahamák és Karib-térség', 'London, Bécs', 'Miami közbeiktatásával'],
  ['Barbados, Saint Lucia, Antigua', 'Bécs (ha jó a csatlakozás)', 'London, ha ott is töltenétek napokat'],
  ['Sri Lanka, Maldív', 'Bécs, Budapest', 'Abu-Dzabi stopover'],
  ['Afrika', 'Bécs, Budapest', 'London csak jó ajánlat esetén'],
];

// ── Négy új sziget: februári indulási pont összevetés (e Ft, retúr, 3 fő) ──
const ISLAND_ORIGINS = [
  ['Barbados', 'barbados', '959 e', '940 e', '863 e'],
  ['Saint Lucia', 'saintlucia', '2 134 e-től*', '828 e', '734 e'],
  ['Antigua', 'antigua', '1 664 e*', '957 e', '833 e'],
  ['Jamaica', 'jamaica', '1 783 e', '892 e*', '1 248 e'],
];

// ── Karibi szigetek összevetése (strand, snorkel, természet, család, ár-érték) ──
const CARIB_SCORES = [
  ['Barbados', 'barbados', 5, 4, 4, 5, 4], ['Saint Lucia', 'saintlucia', 4, 4, 5, 4, 5], ['Antigua', 'antigua', 5, 3, 3, 4, 3],
  ['Jamaica', 'jamaica', 4, 3, 5, 3, 4], ['Curaçao', 'curacao', 4, 5, 4, 4, 5], ['Aruba', 'aruba', 5, 4, 3, 5, 2],
  ['Exuma', 'bahamak', 5, 4, 3, 3, 2], ['Bayahibe', 'dominika', 4, 4, 4, 4, 5], ['Cozumel', 'mexiko', 4, 5, 4, 4, 5],
];
const CARIB_RANK = [
  { name: 'Saint Lucia + Barbados', href: '#/utitervek/cb-a', tag: 'Legjobb új kombináció', why: 'Nagyon változatos, valóban egzotikus, és nem kell hozzá amerikai kitérő.', img: 'Pitons-aerial.jpg' },
  { name: 'Curaçao', href: '#/d/curacao', tag: 'Legjobb felfedezős, snorkelinges nyaralás', why: 'Sok önálló program és változatos öblök.', img: 'Grote_Knip_in_Curacao.jpg' },
  { name: 'Barbados', href: '#/d/barbados', tag: 'Legjobb kiegyensúlyozott családi nyaralás', why: 'Különösen erős opció december végére.', img: 'Carlisle_Bay,_Barbados.jpg' },
  { name: 'New York + Bayahibe', href: '#/d/dominika', tag: 'Legjobb amerikai-karibi ár-érték', why: 'Nagyvárosi élmény és trópusi pihenés.', img: 'Saona_Island_December_2020.jpg' },
  { name: 'Barbados + Antigua', href: '#/utitervek/cb-b', tag: 'Két klasszikus karibi sziget', why: 'Kiváló alternatíva a drágább Curaçao + Aruba párossal szemben.', img: 'Dickinson_bay_beach_antigua.jpg' },
  { name: 'Mexikó', href: '#/d/mexiko', tag: 'Legjobb változatosság kedvező áron', why: 'Strand, cenoték, kultúra és kirándulások.', img: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg' },
];
const CARIB_COMBOS = [
  ['Barbados + Saint Lucia', 'ok', 'Kifejezetten ajánlom', '#/utitervek/cb-a'],
  ['Barbados + Antigua', 'ok', 'Kifejezetten ajánlom', '#/utitervek/cb-b'],
  ['Saint Lucia + Barbados + Antigua', 'est', 'Inkább 17–20 napos utazásra'],
  ['New York + Barbados', 'est', 'Érdekes, további konkrét árkutatás kell'],
  ['Miami + Jamaica', 'est', 'Logikus kombináció, de a biztonságot mérlegelném'],
  ['Jamaica + Saint Lucia', 'no', 'Nem erőltetném, nehézkesebb összeköttetések'],
  ['Barbados + Dominica (nem Dominikai K.)', 'est', 'Különleges, természetközpontú utazás lehet'],
];
// Kibővített karibi árlista sorrendje (febr., elérési költséggel) – a DB soraira hivatkozik
const CARIB_LIST = ['Dominikai K. (Bayahibe)', 'Mexikó', 'Saint Lucia', 'Barbados', 'Curaçao', 'New York + Dominikai K.', 'Jamaica', 'Antigua', 'Saint Lucia + Barbados', 'New York + Mexikó', 'Barbados + Antigua', 'Bahamák – Nassau', 'New York + Curaçao', 'Curaçao + Aruba', 'Miami + Exuma'];

// ── Ár-adatbázis frissítése ──
(() => {
  const set = (name, x) => { const r = DB.find(d => d.name === name); if (r) Object.assign(r, x); };
  set('Miami', { feb: [1.76, 2.31, 3.26], origin: 'Budapest (KLM, 661 e Ft)' });
  set('Curaçao', { feb: [1.75, 2.15, 2.70], origin: 'London (+250 e kitérő) vagy Bécs' });
  set('Bahamák – Nassau', { feb: [1.85, 2.45, 3.85], origin: 'London (+250 e kitérő), feltételesen' });
  set('Mexikó', { origin: 'Bécs vagy London' });
  ['New York', 'Sri Lanka', 'Maldív-szigetek', 'Dél-Afrika'].forEach(n => set(n, { origin: 'Bécs' }));
  const add = r => { DB.push(r); (r.type === 'single' ? PRICE_SINGLE : PRICE_COMBO).push(r); };
  const isl = 'Dec./jan.: Londonból, a 200–390 e Ft-os kitérő nélkül. Febr.: elérési költséggel; A és C becsült.';
  add(R('Dominikai K. (Bayahibe)', 'america', 'single', ['dominika'], null, null, [1.30, 1.65, 2.10], { origin: 'Budapest (BA, 853 e Ft)', note: 'A szállásárak rövidebb Bayahibe-mintákból extrapolálva.' }));
  add(R('Saint Lucia', 'america', 'single', ['saintlucia'], [1.55, 1.9, 2.7], [1.2, 1.7, 2.3], [1.35, 1.9, 2.4], { origin: 'Bécs vagy London', note: isl, isl: true }));
  add(R('Barbados', 'america', 'single', ['barbados'], [1.5, 1.9, 2.7], [1.45, 1.8, 2.5], [1.45, 1.9, 3.1], { origin: 'Bécs vagy London', note: isl, isl: true }));
  add(R('Antigua', 'america', 'single', ['antigua'], [2.2, 3.4, 4.4], [1.8, 2.6, 4.1], [1.65, 2.45, 3.75], { origin: 'Bécs vagy London', note: isl, isl: true }));
  add(R('Jamaica', 'america', 'single', ['jamaica'], [1.95, 2.5, 4.2], [1.4, 1.85, 2.5], [2.05, 2.4, 3.1], { origin: 'Bécs vagy London', note: isl + ' Biztonság és hurrikán utáni helyreállítás: ellenőrizni.', isl: true }));
  add(R('Saint Lucia + Barbados', 'america', 'combo', ['saintlucia', 'barbados'], null, null, [1.9, 2.5, 3.3], { it: 'cb-a', verified: true, origin: 'Budapest, londoni kitérővel' }));
  add(R('Barbados + Antigua', 'america', 'combo', ['barbados', 'antigua'], null, null, [1.9, 2.6, 3.8], { it: 'cb-b', verified: true, origin: 'Budapest, londoni kitérővel' }));
})();

// ── Regionális járatok és térkép ──
REGIONAL.push(
  { from: 'Barbados', to: 'Saint Lucia', a: 'BGI', b: 'SLU', sky: '–', fam: 162, time: '40 perc', note: 'Caribbean Airlines, febr. 16.', url: FLO('BGI', 'SLU', '2027-02-16'), good: true },
  { from: 'Barbados', to: 'Antigua', a: 'BGI', b: 'ANU', sky: '–', fam: 217, time: '65 perc', note: 'interCaribbean, febr. 16.', url: FLO('BGI', 'ANU', '2027-02-16'), good: true },
  { from: 'Miami', to: 'Jamaica', a: 'MIA', b: 'MBJ', sky: '–', fam: null, time: '~1,5 óra', note: 'logikus, de a biztonságot mérlegelni kell' },
  { from: 'New York', to: 'Barbados', a: 'NYC', b: 'BGI', sky: '–', fam: null, time: '~4,5 óra', note: 'további árkutatás kell' },
);
Object.assign(MAP_NODES, {
  BGI: { name: 'Barbados', ll: [13.07, -59.49], dest: 'barbados', lab: 'right' },
  SLU: { name: 'Saint Lucia', ll: [13.73, -60.95], dest: 'saintlucia', lab: 'left' },
  ANU: { name: 'Antigua', ll: [17.14, -61.79], dest: 'antigua', lab: 'right' },
  MBJ: { name: 'Jamaica (Montego Bay)', ll: [18.50, -77.91], dest: 'jamaica', lab: 'left' },
});
REGION_INSIGHTS.push(
  { t: 'Barbados → Saint Lucia vagy Antigua', v: 'good', d: 'Rövid, olcsó regionális járatok: Saint Lucia 40 perc / 162 e Ft, Antigua 65 perc / 217 e Ft a családnak.' },
  { t: 'Sorrend számít: Saint Lucia → Barbados', v: 'good', d: 'London → Saint Lucia → Barbados → London 1,224 M Ft; fordítva 2,134 M Ft – közel 910 e Ft különbség.' },
);

// ── Új útitervek ──
const half = n => '~' + Math.round(n / 2);
ITINS.push(
  {
    id: 'cb-a', region: 'america', name: 'Saint Lucia + Barbados', dates: '2027. febr. 9–23., 14 éj',
    img: 'Pitons-aerial.jpg',
    nights: [['Saint Lucia', 7], ['Barbados', 7]],
    flight: { price: 1224000, airline: 'London → Saint Lucia → Barbados → London · Air Canada + interCaribbean (fordított sorrendben 2 134 e Ft!)', url: FLM([[LON, 'UVF', '2027-02-09'], ['UVF', 'BGI', '2027-02-16'], ['BGI', LON, '2027-02-23']]) },
    extraFlights: [['Budapest–London retúr, febr. 8–24. (a kitérőhöz)', 76000, FL('BUD', LON, '2027-02-08', '2027-02-24')], ['Fordított sorrend: London → Barbados → Saint Lucia → London', 2134000, FLM([[LON, 'BGI', '2027-02-09'], ['BGI', 'UVF', '2027-02-16'], ['UVF', LON, '2027-02-23']])]],
    stays: [
      ['Saint Lucia', 7, 'saintlucia', [S('Seawind Cottage (14 éj: 370 e)', half(370), null), S('Good Stay Apartments (14 éj: 1 201 e)', half(1201), null), S('Harbor Club by Hilton (14 éj: 1 555 e)', half(1555), null)].map((s, i) => ({ ...s, url: BKS(['Seawind Cottage', 'Good Stay Apartments', 'Harbor Club Hilton'][i], 'Saint Lucia', '2027-02-09', '2027-02-16') }))],
      ['Barbados', 7, 'barbados', [S('Jem Gems (14 éj: 364 e)', half(364), null), S('Frangipani Apartment (14 éj: 918 e)', half(918), null), S('Carambola Hotel (14 éj: 2 166 e)', half(2166), null)].map((s, i) => ({ ...s, url: BKS(['Jem Gems', 'Frangipani Apartment', 'Carambola'][i], 'Barbados', '2027-02-16', '2027-02-23') }))],
    ],
    totals: [1.9, 2.5, 3.3], verdict: 'good',
    eval: 'A legjobb új karibi kombináció: hét éj természet, hegyek, vízesések Saint Lucián, utána hét éj strand és snorkeling Barbadoson. A végösszeg Budapestről, a londoni kitérővel együtt értendő. A szállásárak a 14 éjszakás mintákból arányosítva; a 7 éjszakás elérhetőséget még ellenőrizni kell.',
    tip: 'Saint Luciának két reptere van: a nemzetközi UVF délen, a regionális SLU északon. Rodney Bay környéki szállással és Saint Luciával kezdve logikus az útvonal. A kedvezőbb jegy teljes menetidejét ellenőrizni kell.',
  },
  {
    id: 'cb-b', region: 'america', name: 'Barbados + Antigua', dates: '2027. febr. 9–23., 14 éj',
    img: 'Dickinson_bay_beach_antigua.jpg',
    nights: [['Barbados', 7], ['Antigua', 7]],
    flight: { price: 1140000, airline: 'Virgin Atlantic + interCaribbean – a kereső szerint egy átszállás a teljes úton', url: FLM([[LON, 'BGI', '2027-02-09'], ['BGI', 'ANU', '2027-02-16'], ['ANU', LON, '2027-02-23']]) },
    extraFlights: [['Budapest–London retúr, febr. 8–24. (a kitérőhöz)', 76000, FL('BUD', LON, '2027-02-08', '2027-02-24')]],
    stays: [
      ['Barbados', 7, 'barbados', [S('Jem Gems (14 éj: 364 e)', half(364), null), S('Frangipani Apartment (14 éj: 918 e)', half(918), null), S('Carambola Hotel (14 éj: 2 166 e)', half(2166), null)].map((s, i) => ({ ...s, url: BKS(['Jem Gems', 'Frangipani Apartment', 'Carambola'][i], 'Barbados', '2027-02-09', '2027-02-16') }))],
      ['Antigua', 7, 'antigua', [S('Poinciana Apartments (14 éj: 530 e)', half(530), null), S('SEAmply Villa (14 éj: 1 356 e)', half(1356), null), S('Weatherills Hotel (14 éj: 2 725 e)', half(2725), null)].map((s, i) => ({ ...s, url: BKS(['Poinciana Apartments', 'SEAmply Villa', 'Weatherills Hotel'][i], 'Antigua', '2027-02-16', '2027-02-23') }))],
    ],
    totals: [1.9, 2.6, 3.8], verdict: 'good',
    eval: 'Két klasszikus karibi strandsziget, 65 perc regionális repüléssel. Nagyon jó alternatívája a Curaçao + Aruba kombinációnak, és ha elsősorban a homokos strand érdekel, talán még jobb is. Végösszeg Budapestről, londoni kitérővel; szállásárak arányosítva.',
  },
);

// ── Új tanácsadói és keretadatok ──
ADVISOR.push(['Saint Lucia + Barbados', 'cb-a', '2,5 M', 5, 3, 5], ['Barbados + Antigua', 'cb-b', '2,6 M', 4, 3, 4]);
BEST_BY_BUDGET[1][1] += ', Barbados, Saint Lucia (Bécsből)';
BEST_BY_BUDGET[3][1] += ', Saint Lucia + Barbados, Barbados + Antigua';
KEY_INSIGHTS.push('London legnagyobb előnye nem az ár, hanem a sokkal szélesebb közvetlen karibi járatkínálat – a kitérő viszont 200–390 e Ft. Saint Luciára és Barbadosra Bécsből is jó jegy van.');

WEATHER.push(['Barbados', '28–30 °C', '26–28 °C', 'Meleg, viszonylag száraz'], ['Saint Lucia', '28–30 °C', '27 °C', 'Meleg, időnként záporos'], ['Antigua', '27–29 °C', '26–27 °C', 'Viszonylag száraz'], ['Jamaica', '28–30 °C', '27 °C', 'Meleg, többnyire napos']);
SCORES.push(['Barbados', 'barbados', 5, 4, 4, 5], ['Saint Lucia', 'saintlucia', 4, 4, 5, 4], ['Antigua', 'antigua', 5, 3, 3, 4], ['Jamaica', 'jamaica', 4, 3, 5, 3]);
CHECKLIST.push('Brit ETA mindhárom főre, ha Londonban átlépitek a határt (gyereknek is)', 'Londoni reptérváltás (Heathrow / Gatwick) ellenőrzése a külön jegyeknél', 'Jamaica: aktuális biztonsági helyzet és a hurrikán utáni helyreállítás a kiválasztott környéken');
LIMITS.push('A londoni és karibi szigetes keresésekben a szakaszonkénti menetidőt, poggyászt és londoni reptérváltásokat nem minden találatnál ellenőrizték. A négy új szigetre 147 jól értékelt (8+) szállás alapján készültek a sávok.');

// ── Új úti célok ──
REGIONS.push({ id: 'europe', name: 'Átszállási pont' });
const isStays = (place, rows) => rows.map(([name, rating, note, price, ci, co]) => ({ name, rating, note, price, url: BKS(name, place, ci, co) }));
const isPeriodStays = (place, dec, jan) => ({ place, dec, jan });
DESTS.push(
  {
    id: 'saintlucia', region: 'america', name: 'Saint Lucia',
    tagline: 'Vulkáni csúcsok, esőerdő, vízesések és meleg tenger – nem csak strand, hanem felfedezőút.',
    hero: 'Pitons-aerial.jpg',
    gallery: [['Pitons-aerial.jpg', 'A Pitonok'], ['Marigot_Bay,_St._Lucia.jpg', 'Marigot Bay'], ['Rodney_Bay_-_panoramio.jpg', 'Rodney Bay'], ['Anse Chastanet, Saint Lucia April 2007.jpg', 'Anse Chastanet'], ['17-04-07 114 Sulphur Springs, Saint Lucia.jpg', 'Kénes források, Soufrière']],
    highlights: ['A Pitonok és Soufrière környéke – kirándulás a vulkáni hegyek közé', 'Esőerdő, vízesések, kénes meleg források', 'Rodney Bay: éttermek, strandok, kényelmes bázis', 'A nyugati part nyugodtabb, fürdőzésre alkalmasabb', 'Londonból közvetlen járat, Bécsből is jó jegy (828 e Ft)'],
    plan: 'Rodney Bay környékén szállnék meg, Soufrière-be és a Pitonokhoz kirándulnék. A legjobb kombináció: Saint Lucia + Barbados (Saint Luciával kezdve).',
    price: 'saintlucia', weather: ['28–30 °C', '27 °C'], comfort: ['Londonból közvetlen / Bécsből BA', '—', 2], scores: 'saintlucia',
    flights: [
      { label: 'London – Saint Lucia (UVF), közvetlen, febr. 9–23.', price: 734000, url: FL(LON, 'UVF', ...FEB) },
      { label: 'Bécs – Saint Lucia, febr. 9–23.', price: 828000, url: FL('VIE', 'UVF', ...FEB) },
      { label: 'London, jan. 5–19.', price: 732000, url: FL(LON, 'UVF', ...JAN_) },
      { label: 'London, dec. 29. – jan. 12.', price: 971000, url: FL(LON, 'UVF', ...DEC_) },
      { label: 'Budapestről (több átszállás)', price: '2 134 e-től' },
    ],
    stays: isStays('Saint Lucia', [['Seawind Cottage', '8,2', 'Kedvező, febr. 9–23.', '370 000 Ft / 14 éj', ...FEB], ['Good Stay Apartments', '8,9', 'Magasabb árú apartman', '1 201 000 Ft / 14 éj', ...FEB], ['Harbor Club by Hilton', '8,3', 'Felső közép', '1 555 000 Ft / 14 éj', ...FEB]]),
    periodStays: isPeriodStays('Saint Lucia', [['Seawind Cottage', '372 e'], ['Chalet Belizomi', '911 e'], ['Harbor Club', '1 734 e']], [['Mountain View Apartments', '348 e'], ['Good Stay', '1 201 e'], ['Coco Palm', '1 584 e']]),
    extra: 'Skyscanner februárra 242 e Ft/fő indikatív közvetlen retúrárat is mutatott.',
    cautions: ['A hegyvidéki utak miatt lassabb, nehézkesebb a közlekedés.', 'Két reptér: UVF (nemzetközi, délen) és SLU (regionális, északon) – a szállás helyéhez igazítsátok.', 'Időnként záporos.'],
    video: { id: 'lb0q6CRBoqU', title: 'Saint Lucia útikalauz – a legjobb programok és helyek', ch: 'Experience Luxury Travel' },
    alt: { id: 'HBnnO12ZHgg', title: 'Családi utazás Saint Luciára', ch: 'Eric Lapointe' },
  },
  {
    id: 'barbados', region: 'america', name: 'Barbados',
    tagline: 'Kiegyensúlyozott családi nyaralás: strand, teknősök, hajóroncsok, jó infrastruktúra.',
    hero: 'Carlisle_Bay,_Barbados.jpg',
    gallery: [['Carlisle_Bay,_Barbados.jpg', 'Carlisle Bay'], ['Crane_Beach_-_Panoramic_view..JPG', 'Crane Beach'], ['Bathsheba,_Barbados_08.jpg', 'Bathsheba'], ['Harrisoncave1.JPG', "Harrison's Cave"], ['Holetown,_Saint_James,_Barbados-001.jpg', 'Holetown'], ['Bridgetown_aerial.JPG', 'Bridgetown']],
    highlights: ['Carlisle Bay: tengeri teknősök és víz alatti hajóroncsok, sekély vízben', 'Nyugodt déli és nyugati part (Worthing, Dover Beach, Holetown)', "Harrison's Cave cseppkőbarlang kisvonattal", 'Jó infrastruktúra, sok családbarát étterem', 'December végén sem ugrottak meg nagyon a jegyárak'],
    plan: 'A déli vagy nyugati parton keresnék szállást. Kisgyerekkel az egyik legjobb karibi választás; kombinálható Saint Luciával vagy Antiguával.',
    price: 'barbados', weather: ['28–30 °C', '26–28 °C'], comfort: ['Londonból közvetlen / Bécsből', '—', 3], scores: 'barbados',
    flights: [
      { label: 'London – Barbados, közvetlen, febr. 9–23.', price: 863000, url: FL(LON, 'BGI', ...FEB) },
      { label: 'Bécs – Barbados, febr. 9–23.', price: 940000, url: FL('VIE', 'BGI', ...FEB) },
      { label: 'Budapest – Barbados, febr. 9–23.', price: 959000, url: FL('BUD', 'BGI', ...FEB) },
      { label: 'London, jan. 5–19.', price: 876000, url: FL(LON, 'BGI', ...JAN_) },
      { label: 'London, dec. 29. – jan. 12.', price: 952000, url: FL(LON, 'BGI', ...DEC_) },
      { label: 'Barbados → Saint Lucia, 40 perc (febr. 16.)', price: 162000, url: FLO('BGI', 'SLU', '2027-02-16') },
      { label: 'Barbados → Antigua, 65 perc (febr. 16.)', price: 217000, url: FLO('BGI', 'ANU', '2027-02-16') },
    ],
    stays: isStays('Barbados', [['Jem Gems', '8,9', 'Kedvező', '364 000 Ft / 14 éj', ...FEB], ['Frangipani Apartment', '8,5', 'Középkategória', '918 000 Ft / 14 éj', ...FEB], ['Carambola Hotel', '8,0', 'Magasabb kategória', '2 166 000 Ft / 14 éj', ...FEB]]),
    periodStays: isPeriodStays('Barbados', [['Hopeville Apartments', '534 e'], ['Anrym Apartments', '957 e'], ['Dover Court', '1 729 e']], [['Hopeville Apartments', '534 e'], ['Anrym Apartments', '852 e'], ['Dover Court', '1 387 e']]),
    cautions: [],
    video: { id: '8i--kcQk6VA', title: 'Barbados útikalauz 2026 – 10 legjobb program', ch: 'Experience Luxury Travel' },
    alt: { id: 'WKzd3hylLig', title: 'Barbados gyerekekkel – programok', ch: 'Steph SV' },
  },
  {
    id: 'antigua', region: 'america', name: 'Antigua',
    tagline: 'A klasszikus karibi strandélmény: világos homok, nyugodt öblök – februárban éri meg.',
    hero: 'Dickinson_bay_beach_antigua.jpg',
    gallery: [['Dickinson_bay_beach_antigua.jpg', 'Dickenson Bay'], ['Jolly_Harbour.jpg', 'Jolly Harbour'], ['Half Moon Bay Antigua and Barbuda.jpg', 'Half Moon Bay'], ["Nelson's_Dockyard.jpg", "Nelson's Dockyard"], ["Antigua_Shirley's_Heights_English_Harbour.jpg", 'English Harbour']],
    highlights: ['Világos homokos, nyugodt strandok (Valley Church, Dickenson Bay)', 'Jolly Harbour – kikötő, éttermek, családbarát környék', "Nelson's Dockyard és English Harbour története", 'Shirley Heights kilátó naplementekor'],
    plan: 'Jolly Harbour, Valley Church Beach vagy Dickenson Bay környékén. Önmagában két hétre nem biztos, de Barbadosszal kombinálva kifejezetten érdekes.',
    price: 'antigua', weather: ['27–29 °C', '26–27 °C'], comfort: ['Londonból közvetlen / Bécsből', '—', 2], scores: 'antigua',
    flights: [
      { label: 'London – Antigua, közvetlen, febr. 9–23.', price: 833000, url: FL(LON, 'ANU', ...FEB) },
      { label: 'Bécs – Antigua, febr. 9–23.', price: 957000, url: FL('VIE', 'ANU', ...FEB) },
      { label: 'London, jan. 5–19.', price: 1114000, url: FL(LON, 'ANU', ...JAN_) },
      { label: 'London, dec. 29. – jan. 12.', price: 1474000, url: FL(LON, 'ANU', ...DEC_) },
    ],
    stays: isStays('Antigua', [['Poinciana Apartments', '9,1', 'Kedvező', '530 000 Ft / 14 éj', ...FEB], ['SEAmply Villa', '8,5', 'Középkategória', '1 356 000 Ft / 14 éj', ...FEB], ['Weatherills Hotel', '8,7', 'Magasabb kategória', '2 725 000 Ft / 14 éj', ...FEB]]),
    periodStays: isPeriodStays('Antigua', [['Lamblion Apartment', '571 e'], ['Superyacht Marina Resort', '2 108 e'], ['Northshore Suites', '2 887 e']], [['Poinciana', '568 e'], ['Colibri Court', '2 171 e'], ['Siboney Beach Club', '3 046 e']]),
    cautions: ['December végén és január elején jóval drágább – inkább februárban.'],
    video: { id: 'hqJVpspqeMg', title: 'Antigua útikalauz – strandok, programok, vezetés, ételek', ch: 'Active Traveler' },
    alt: { id: 'PWDfijvecgI', title: 'Top 10 program Antiguán', ch: 'Travel Insights' },
  },
  {
    id: 'jamaica', region: 'america', name: 'Jamaica (Negril)',
    tagline: 'Kultúra, zene és természet – reggae, dub és sound system hazája, Negril hosszú strandjával.',
    hero: 'Negril_Jamaica_2007-09.jpg',
    gallery: [['Negril_Jamaica_2007-09.jpg', 'Negril'], ['Jamaica, Negril - Flickr - VV Nincic.jpg', 'Seven Mile Beach'], ['Dunns_River_Falls_climb.JPG', "Dunn's River Falls"], ['JM_Blue_Mountain_Peak_1010_(78)_(17049629637).jpg', 'Blue Mountains'], ['Montego_Bay_Photo_Don_Ramey_Logan.jpg', 'Montego Bay']],
    highlights: ['Negril – Seven Mile Beach, naplemente a sziklákon', 'Reggae, dub, sound system kultúra – zenei élmény', "Dunn's River Falls, Blue Mountains", 'Januárban kedvező (Londonból 864 e Ft)'],
    plan: 'Családi bázisnak inkább Negrilt választanám Kingston helyett. A kiválasztott szállás és környék állapotát foglalás előtt külön ellenőrizném.',
    price: 'jamaica', weather: ['28–30 °C', '27 °C'], comfort: ['Londonból / Bécsből több átszállás', '—', 2], scores: 'jamaica',
    flights: [
      { label: 'London – Jamaica, jan. 5–19.', price: 864000, url: FL(LON, 'MBJ', ...JAN_) },
      { label: 'London – Jamaica, febr. 9–23.', price: 1248000, url: FL(LON, 'MBJ', ...FEB) },
      { label: 'Bécs – Jamaica, febr. (több átszállás)', price: 892000, url: FL('VIE', 'MBJ', ...FEB) },
      { label: 'London, dec. 29. – jan. 12. (átszállásos)', price: 1311000, url: FL(LON, 'MBJ', ...DEC_) },
    ],
    stays: isStays('Negril, Jamaica', [['Stoney Gate Cottages', '8,9', 'Kedvező', '355 000 Ft / 14 éj', ...FEB], ['SeaEsta Negril', '8,3', 'Középkategória', '679 000 Ft / 14 éj', ...FEB], ['Rondel Village', '8,0', 'Magasabb kategória', '1 089 000 Ft / 14 éj', ...FEB]]),
    periodStays: isPeriodStays('Negril, Jamaica', [['SeaEsta', '583 e'], ['Rondel Village', '1 125 e'], ['Riu Negril All Inclusive', '2 883 e']], [['Stoney Gate', '355 e'], ['Moonrisevillas', '970 e'], ['Sunrise Club', '1 619 e']]),
    extra: 'A pontos repülőtér (Montego Bay) a linkekben feltételezés – Negrilhez ez a legközelebbi nemzetközi reptér.',
    cautions: ['Közbiztonság – a környéket gondosan kell megválasztani.', 'A 2025-ös Melissa hurrikán utáni helyreállítás: egyes érintett területeken az egészségügyi ellátás korlátozott lehet.', 'Foglalás előtt a szállás és környéke aktuális állapotát ellenőrizni kell.'],
    video: { id: 'VuA5CU9Jd2Q', title: 'A legjobb programok Negrilben – top 7', ch: 'Two Roaming Souls' },
    alt: { id: 'zFIiOlZrRtE', title: 'Egy hét Jamaicán – Beaches Negril', ch: 'Lauryn Willkomm' },
  },
  {
    id: 'london', region: 'europe', name: 'London (kiindulópont)',
    tagline: 'Közvetlen járatok a Karib-térségbe – és ha már arra jártok, 1–2 nap városnézés gyerekkel.',
    hero: 'Tower_Bridge_at_Dawn.jpg',
    gallery: [['Tower_Bridge_at_Dawn.jpg', 'Tower Bridge'], ['Hintze Hall, Natural History Museum, London - 6.jpg', 'Természettudományi Múzeum'], ['London-Eye-2009.JPG', 'London Eye'], ['Hyde_Park_London_from_the_air.jpg', 'Hyde Park'], ['Buckingham_Palace_London_Morning_2020_01_(cropped).jpg', 'Buckingham-palota']],
    highlights: ['Közvetlen járatok: New York, Miami, Cancún, Punta Cana, Nassau, Barbados, Saint Lucia, Antigua', 'Budapest–London retúr a családnak már 76–122 e Ft', 'Természettudományi Múzeum (ingyenes, dinoszauruszok), parkok, London Eye', 'A kitérő teljes költsége kb. 200–390 e Ft'],
    plan: 'Akkor éri meg, ha a londoni jegy legalább 250–300 e Ft-tal olcsóbb, vagy ha Londonban is töltenétek 1–2 napot. A legjobb példa: december végén London–Cancún közvetlenül 927 e Ft (Budapestről 1,67 M).',
    price: null, comfort: ['Budapestről közvetlen', '2,5 óra', 4],
    flights: [{ label: 'Budapest – London retúr, febr. 8–24., 3 fő', price: '76–122 e', url: FL('BUD', LON, '2027-02-08', '2027-02-24') }],
    stays: [],
    extra: 'Részletes összevetés, kitérő-kalkulátor és indulási stratégia: <a href="#/london">London mint kiindulópont →</a>',
    cautions: ['Brit ETA (elektronikus beutazási engedély) kellhet mindhárom főnek, a gyereknek is, ha átlépitek a határt (3 fő kb. 60 GBP).', 'Külön jegyeknél figyeljetek a londoni reptérváltásra (Heathrow / Gatwick) és a poggyászra.'],
    video: { id: 'DwMXkBAbrTY', title: 'London: 15 program gyerekekkel', ch: 'The Dubaians' },
    alt: { id: 'aXqTM5ej2r4', title: 'London kisgyerekkel – ingyenes programok', ch: 'Renata Roaming' },
  },
);
