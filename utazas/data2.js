// 5. kutatás: régiós kapcsolatok, konkrét útitervek, teljes ár-adatbázis, linkgyűjtemény
// (2026. nov. 28-i Booking.com + Skyscanner keresések)

// ── Teljes szezonális ár-adatbázis ──
// Repjegy + szállás, M Ft, 3 fő, 12–16 nap. [A, B, C] – a B (középkategória) a frissített adatbázisból;
// A és C a korábbi kutatásból, februárban – ahol van – a konkrét útitervek példáiból (it = útiterv-azonosító).
const R = (name, region, type, ids, dec, jan, feb, x = {}) => ({ name, region, type, dests: ids, id: type === 'single' ? ids[0] : undefined, dec, jan, feb, ...x });
const DB = [
  R('Sri Lanka', 'asia', 'single', ['srilanka'], [1.4, 1.7, 2.1], [1.1, 1.4, 1.8], [1.0, 1.3, 1.6]),
  R('Maldív-szigetek', 'asia', 'single', ['maldiv'], [1.8, 2.1, 2.7], [1.2, 1.6, 2.1], [1.0, 1.3, 1.8]),
  R('Abu-Dzabi + Sri Lanka', 'asia', 'combo', ['abudzabi', 'srilanka'], [1.6, 1.9, 2.3], [1.3, 1.6, 2.0], [1.2, 1.5, 1.9]),
  R('Abu-Dzabi + Maldív', 'asia', 'combo', ['abudzabi', 'maldiv'], [1.9, 2.3, 2.8], [1.3, 1.8, 2.2], [1.35, 1.6, 1.76], { it: 'as-b', verified: true }),
  R('Sri Lanka + Maldív', 'asia', 'combo', ['srilanka', 'maldiv'], [2.0, 2.4, 2.9], [1.6, 1.9, 2.4], [1.48, 1.8, 2.01], { it: 'as-a', verified: true }),
  R('Kenya + Diani', 'africa', 'single', ['kenya'], [1.7, 2.1, 2.7], [1.3, 1.6, 2.2], [1.2, 1.6, 2.1]),
  R('Dél-Afrika', 'africa', 'single', ['delafrika'], [1.9, 2.3, 2.7], [1.2, 1.6, 2.1], [1.27, 1.7, 2.19], { it: 'af-c', verified: true }),
  R('Zanzibár', 'africa', 'single', ['zanzibar'], [2.3, 2.7, 3.3], [1.6, 2.1, 2.7], [1.4, 1.8, 2.3]),
  R('Kenya + Zanzibár', 'africa', 'combo', ['kenya', 'zanzibar'], [2.5, 3.0, 3.7], [1.8, 2.3, 2.9], [1.39, 1.9, 2.28], { it: 'af-b', verified: true, note: 'Szafari nélkül.' }),
  R('Tanzánia + Zanzibár', 'africa', 'combo', ['tanzania', 'zanzibar'], [2.6, 3.1, 3.8], [2.0, 2.5, 3.1], [1.68, 2.2, 2.58], { it: 'af-a', verified: true, note: 'Szafari nélkül.' }),
  R('Mexikó', 'america', 'single', ['mexiko'], [2.0, 2.3, 2.7], [1.6, 2.0, 2.5], [1.3, 1.7, 2.2]),
  R('New York', 'america', 'single', ['newyork'], [2.35, 2.9, 3.5], [1.75, 2.1, 2.55], [1.55, 1.95, 2.4], { note: 'Két hétre télen nem ajánlott.' }),
  R('Costa Rica', 'america', 'single', ['costarica'], [2.4, 2.9, 3.5], [1.9, 2.5, 3.3], [1.53, 2.0, 2.6], { it: 'cr', verified: true }),
  R('Curaçao', 'america', 'single', ['curacao'], [2.8, 3.8, 4.7], [1.8, 2.3, 3.0], [1.9, 2.3, 2.9]),
  R('Miami', 'america', 'single', ['miami'], [2.3, 2.8, 3.4], [1.8, 2.4, 3.0], [1.9, 2.5, 3.4], { note: 'Önálló kéthetes nyaralásként nem ajánlott.' }),
  R('Bahamák – Nassau', 'america', 'single', ['bahamak'], null, [2.7, 3.2, 4.5], [2.3, 2.7, 3.8], { decNote: '6,3 M-tól (szűk kínálat)' }),
  R('New York + Dominikai K.', 'america', 'combo', ['newyork', 'dominika'], null, null, [1.9, 2.3, 3.2], { verified: true }),
  R('New York + Miami', 'america', 'combo', ['newyork', 'miami'], [3.3, 4.0, 4.8], [2.1, 2.6, 3.3], [2.0, 2.5, 3.2]),
  R('New York + Mexikó', 'america', 'combo', ['newyork', 'mexiko'], [3.3, 3.9, 4.7], [2.3, 2.8, 3.5], [2.0, 2.5, 3.1], { verified: true }),
  R('New York + Curaçao', 'america', 'combo', ['newyork', 'curacao'], null, null, [2.2, 2.7, 3.3], { verified: true }),
  R('Miami + Mexikó', 'america', 'combo', ['miami', 'mexiko'], [2.4, 3.0, 3.7], [2.0, 2.4, 3.0], [2.21, 2.7, 3.63], { it: 'am-b', verified: true }),
  R('Miami + Costa Rica', 'america', 'combo', ['miami', 'costarica'], [2.8, 3.4, 4.2], [2.4, 2.9, 3.6], [2.3, 2.7, 3.3]),
  R('Miami + Bahamák', 'america', 'combo', ['miami', 'bahamak'], null, [2.6, 3.3, 4.4], [2.3, 2.8, 3.8], { verified: true, decNote: 'Bizonytalan' }),
  R('Curaçao + Aruba', 'america', 'combo', ['curacao', 'aruba'], null, null, [2.1, 2.8, 3.8], { it: 'am-c', verified: true, note: 'C: 3,8–4,3 M becslés.' }),
  R('New York + Miami + Dominikai K.', 'america', 'combo', ['newyork', 'miami', 'dominika'], null, null, [2.33, 2.8, 3.4], { it: 'am-a', verified: true }),
  R('Miami + Dominikai K.', 'america', 'combo', ['miami', 'dominika'], null, null, [null, 2.9, null]),
  R('New York + Miami + Mexikó', 'america', 'combo', ['newyork', 'miami', 'mexiko'], null, null, [null, 2.9, null], { it: 'am-b' }),
  R('Miami + Curaçao', 'america', 'combo', ['miami', 'curacao'], [3.0, 3.8, 4.6], [2.6, 3.2, 3.9], [2.6, 3.0, 3.7], { verified: true }),
  R('New York + Bahamák', 'america', 'combo', ['newyork', 'bahamak'], null, [2.6, 3.2, 4.2], [2.6, 3.1, 4.3], { verified: true, decNote: 'Bizonytalan' }),
  R('Miami + Exuma', 'america', 'combo', ['miami', 'bahamak'], null, null, [3.28, 3.8, 4.65], { it: 'am-d', verified: true }),
  R('Miami + Florida Keys', 'america', 'combo', ['miami'], [2.5, 3.1, 3.8], [2.0, 2.6, 3.3], [2.0, 2.6, 3.4], { note: 'Korábbi kutatásból.' }),
  R('New York + Aruba', 'america', 'combo', ['newyork', 'aruba'], null, null, [3.1, 4.1, 5.4], { verified: true, note: 'Korábbi kutatásból.' }),
];
const PRICE_SINGLE = DB.filter(r => r.type === 'single');
const PRICE_COMBO = DB.filter(r => r.type === 'combo');

// ── Régión belüli egyirányú járatok ──
// sky = Skyscanner indikatív havi minimum / fő; fam = Booking.com konkrét dátumon, 3 fő
const REGIONAL = [
  { from: 'New York', to: 'Miami', a: 'NYC', b: 'MIA', sky: '20 e Ft-tól*', fam: null, time: '3 óra' },
  { from: 'Miami', to: 'Nassau', a: 'MIA', b: 'NAS', sky: '26 e Ft-tól', fam: 127, time: '1 óra', url: FLO('MIA', 'NAS', '2027-02-12') },
  { from: 'Miami', to: 'Punta Cana', a: 'MIA', b: 'PUJ', sky: '38 e Ft-tól', fam: 181, time: '3 óra', url: FLO('MIA', 'PUJ', '2027-02-16') },
  { from: 'Miami', to: 'Cancún', a: 'MIA', b: 'CUN', sky: '47 e Ft-tól*', fam: 330, time: '2 óra', url: FLO('MIA', 'CUN', '2027-02-13') },
  { from: 'Miami', to: 'Exuma', a: 'MIA', b: 'GGT', sky: '–', fam: 357, time: '1–1,5 óra', url: FLO('MIA', 'GGT', '2027-02-10') },
  { from: 'Miami', to: 'Curaçao', a: 'MIA', b: 'CUR', sky: '–', fam: 601, time: '3 óra', url: FLO('MIA', 'CUR', '2027-02-10') },
  { from: 'Nassau', to: 'Curaçao', a: 'NAS', b: 'CUR', sky: 'Nincs találat', fam: 764, time: '7+ óra, átszállással', url: FLO('NAS', 'CUR', '2027-02-16', false), bad: true },
  { from: 'Curaçao', to: 'Aruba', a: 'CUR', b: 'AUA', sky: '43 e Ft-tól', fam: 148, time: '30 perc', url: FLO('CUR', 'AUA', '2027-02-18'), good: true },
  { from: 'New York', to: 'Nassau', a: 'NYC', b: 'NAS', sky: '–', fam: 230, time: '3 óra', url: FLO('NYC.CITY', 'NAS', '2027-02-16', true, 'CHEAPEST') },
  { from: 'New York', to: 'Punta Cana', a: 'NYC', b: 'PUJ', sky: '–', fam: 229, time: '4 óra', url: FLO('NYC.CITY', 'PUJ', '2027-02-16', true, 'CHEAPEST') },
  { from: 'New York', to: 'Aruba', a: 'NYC', b: 'AUA', sky: '–', fam: 312, time: '4,5–5 óra', url: FLO('NYC.CITY', 'AUA', '2027-02-16', true, 'CHEAPEST') },
  { from: 'New York', to: 'Cancún', a: 'NYC', b: 'CUN', sky: '–', fam: 414, time: '~4 óra', note: 'febr. 16., kedd' },
  { from: 'New York', to: 'Curaçao', a: 'NYC', b: 'CUR', sky: '–', fam: 1049, time: '~5 óra', note: 'febr. 13., szombat' },
  { from: 'Miami', to: 'San José', a: 'MIA', b: 'SJO', sky: '–', fam: null, time: '~3 óra', note: 'multi-city jegy részeként' },
];

// Térkép-csomópontok (kb. földrajzi elhelyezés)
const MAP_NODES = {
  NYC: { name: 'New York', ll: [40.64, -73.78], hub: true, dest: 'newyork', lab: 'right' },
  MIA: { name: 'Miami', ll: [25.79, -80.29], hub: true, dest: 'miami', lab: 'left' },
  NAS: { name: 'Nassau', ll: [25.04, -77.47], dest: 'bahamak', lab: 'right' },
  GGT: { name: 'Exuma', ll: [23.56, -75.88], dest: 'bahamak', lab: 'right' },
  CUN: { name: 'Cancún', ll: [21.04, -86.87], dest: 'mexiko', lab: 'left' },
  PUJ: { name: 'Punta Cana', ll: [18.57, -68.36], dest: 'dominika', lab: 'right' },
  AUA: { name: 'Aruba', ll: [12.50, -70.01], dest: 'aruba', lab: 'left' },
  CUR: { name: 'Curaçao', ll: [12.19, -68.96], hub: true, dest: 'curacao', lab: 'bottom' },
  BON: { name: 'Bonaire', ll: [12.13, -68.27], dest: 'bonaire', lab: 'right' },
  SJO: { name: 'San José', ll: [9.99, -84.21], dest: 'costarica', lab: 'left' },
};
const MAP_EXTRA_EDGES = [['CUR', 'BON', 'rövid repülés (nem árazva)']];

const REGION_INSIGHTS = [
  { t: 'Miami → Mexikó', v: 'good', d: 'Nagyon logikus: Cancún kb. 2 órás közvetlen repülés.' },
  { t: 'Miami → Dominikai Köztársaság', v: 'good', d: 'Rövid repülés és viszonylag kedvező helyi szállásárak.' },
  { t: 'Miami → Bahamák', v: 'maybe', d: 'Kézenfekvő, de a bahamai szállásárak jelentősen megdrágíthatják.' },
  { t: 'Bahamák → Curaçao', v: 'bad', d: 'Földrajzilag logikusnak tűnik, de nincs közvetlen járat – jellemzően Miamin át, 7+ óra, 764 e Ft. Nem éri meg.' },
  { t: 'Curaçao → Aruba vagy Bonaire', v: 'good', d: 'Valóban értelmes szigetkombináció: Aruba kb. 30 perc repülés, 148 e Ft a családnak.' },
];
const AFRICA_TYPES = [
  ['Elsősorban tengerpart', 'Diani Beach vagy Zanzibár'],
  ['Állatok és trópusi strandok', 'Kenya + Zanzibár vagy Tanzánia + Zanzibár'],
  ['Autós felfedezés, természet, város', 'Fokváros + Garden Route'],
];

// ── Konkrét útitervek ──
// stays: [hely, éj, dest, [[név, e Ft, slug, ci, co] | [szöveg] ×3]]
const S = (name, price, slug, ci, co) => ({ name, price, url: slug ? BK(slug, ci, co) : null });
const ITINS = [
  {
    id: 'am-a', region: 'america', name: 'New York + Miami + Dominikai Köztársaság', dates: '2027. febr. 9–23., 14 éj', score: 6,
    img: 'Saona_Island_December_2020.jpg',
    nights: [['New York', 4], ['Miami', 3], ['Bayahibe', 7]],
    flight: { price: 1684000, airline: 'Air France + Frontier + Arajet + World2Fly', url: FLM([['VIE', 'NYC.CITY', '2027-02-09'], ['NYC.CITY', 'MIA', '2027-02-13'], ['MIA', 'PUJ', '2027-02-16'], ['PUJ', 'VIE', '2027-02-23']]) },
    stays: [
      ['New York', 4, 'newyork', [S('Fairfield Inn', 215, 'us/suites-new-york-manhattan-downtown', '2027-02-09', '2027-02-13'), S('Boutique Grand Central', 347, 'us/boutique-at-grand-central', '2027-02-09', '2027-02-13'), S('Margaritaville Times Square', 517, 'us/margaritaville-resort-times-square', '2027-02-09', '2027-02-13')]],
      ['Miami', 3, 'miami', [S('Crosby', 285, 'us/crosby-miami-world-center', '2027-02-13', '2027-02-16'), S('Breezy Stays', 426, 'us/luxury-waterfront-residences-near-kaseya-center', '2027-02-13', '2027-02-16'), S('Kimpton EPIC', 579, 'us/epic', '2027-02-13', '2027-02-16')]],
      ['Bayahibe', 7, 'dominika', [S('Sol Caribe', 144, 'do/sol-caribe-102-bayahibe-con-linda-piscina-bayahibe', '2027-02-16', '2027-02-23'), S('Villa Preciosa', 302, 'do/villa-preziosa', '2027-02-16', '2027-02-23'), S('Caribbean Star', 624, 'do/karibsky-sen-estrella-dominicus', '2027-02-16', '2027-02-23')]],
    ],
    totals: [2.33, 2.76, 3.40], verdict: 'good',
    eval: 'Kifejezetten érdekes, ha mindenképp látnátok New Yorkot és Miamit is. A hátránya, hogy a transzatlanti utak mellett két regionális repülés is van. A Frontier és más légitársaságok poggyászszabályait külön ellenőrizni kell.',
  },
  {
    id: 'am-b', region: 'america', name: 'Miami + Mexikó (Playa del Carmen)', dates: '2027. febr. 9–23., 14 éj', score: 8,
    img: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg',
    nights: [['Miami', 4], ['Playa del Carmen', 10]],
    flight: { price: 1792000, airline: 'Austrian + American Airlines + Swiss', url: FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'CUN', '2027-02-13'], ['CUN', 'VIE', '2027-02-23']]) },
    stays: [
      ['Miami', 4, 'miami', [S('Gold Dust', 193, 'us/gold-dust-miami', '2027-02-09', '2027-02-13'), S('District 225', 479, 'us/district-225-condos', '2027-02-09', '2027-02-13'), S('The Crosby', 626, 'us/the-crosby-miami-world-center', '2027-02-09', '2027-02-13')]],
      ['Playa del Carmen', 10, 'mexiko', [S('Villas Segovia', 229, 'mx/villas-segovia-suites-playa-del-carmen', '2027-02-13', '2027-02-23'), S('Riviera Maya Suites', 421, 'mx/riveria-maya-suites', '2027-02-13', '2027-02-23'), S('Royal Haciendas All Inclusive', 1209, 'mx/the-royal-haciendas', '2027-02-13', '2027-02-23')]],
    ],
    totals: [2.21, 2.69, 3.63], verdict: 'good',
    eval: 'Miamiból az egyik legjobb továbbutazási lehetőség. Mexikóban sokkal kedvezőbb a szállás, és többféle természeti és kulturális programot kaptok.',
    variant: {
      title: 'Változat New Yorkkal: New York 4 + Miami 3 + Mexikó 7 éj',
      flight: { price: 1805000, url: FLM([['VIE', 'NYC.CITY', '2027-02-09'], ['NYC.CITY', 'MIA', '2027-02-13'], ['MIA', 'CUN', '2027-02-16'], ['CUN', 'VIE', '2027-02-23']]) },
      text: 'A New York-i és miami szállások az első (NY + Miami + Dominika) útitervből használhatók. A 7 éjszakás mexikói részhez:',
      stays: [S('Soho Playa Hotel', 138, 'mx/soho-playa', '2027-02-16', '2027-02-23'), S('Casago medencés apartman', 303, 'mx/paravian-by-casago', '2027-02-16', '2027-02-23')],
    },
  },
  {
    id: 'am-c', region: 'america', name: 'Curaçao + Aruba', dates: '2027. febr. 9–23., 13 éj', score: 5,
    img: 'Grote_Knip_in_Curacao.jpg',
    nights: [['Curaçao', 8], ['Aruba', 5]],
    flight: { price: 1373000, airline: 'multi-city', url: FLM([['VIE', 'CUR', '2027-02-09'], ['CUR', 'AUA', '2027-02-18'], ['AUA', 'VIE', '2027-02-23']]) },
    stays: [
      ['Curaçao', 8, 'curacao', [S('Mamaya Resort', 284, 'cw/mamaya-resort', '2027-02-10', '2027-02-18'), S('Piscadera Harbour', 571, 'cw/piscadera-harbour-village', '2027-02-10', '2027-02-18'), S('Dolphin Suites', 1215, 'cw/dolphin-suites', '2027-02-10', '2027-02-18')]],
      ['Aruba', 5, 'aruba', [S('Aruba Bliss Condos', 445, 'aw/aruba-bliss-condos', '2027-02-18', '2027-02-23'), S('Paradera Park', 829, 'aw/paradera-park-aruba', '2027-02-18', '2027-02-23'), { name: 'becslés', price: '1 200–1 700', url: null }]],
    ],
    totals: [2.10, 2.77, '3,8–4,3'], verdict: 'good',
    eval: 'Az egyik legérdekesebb új kombináció: nem kell hozzá amerikai nagyváros, és két különböző karakterű szigetet láttok. Curaçao: öblök, snorkeling, felfedezés. Aruba: hosszú homokos strandok, pihenés. Előrébb sorolnám, mint a Miami + Curaçaót, ha elsősorban a trópusi nyaralás érdekel. Aruba drágább, ott érdemes kevesebb éjszakát tölteni.',
  },
  {
    id: 'am-d', region: 'america', name: 'Miami + Exuma (Bahamák)', dates: '2027. febr. 9–23., 14 éj', score: 6,
    img: 'Tropic_of_Cancer,_Little_Exuma,_Bahamas.jpg',
    nights: [['Miami', 4], ['Exuma', 10]],
    flight: { price: 1892000, airline: 'multi-city', url: FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'GGT', '2027-02-13'], ['GGT', 'VIE', '2027-02-23']]) },
    stays: [
      ['Miami', 4, 'miami', [S('Gold Dust', 193, 'us/gold-dust-miami', '2027-02-09', '2027-02-13'), S('District 225', 479, 'us/district-225-condos', '2027-02-09', '2027-02-13'), S('The Crosby', 626, 'us/the-crosby-miami-world-center', '2027-02-09', '2027-02-13')]],
      ['Exuma', 10, 'bahamak', [S('Sheer Bliss Apartment (8,0)', 1190, 'bs/sheer-bliss-apt-5', '2027-02-13', '2027-02-23'), S('St Francis Resort (8,2)', 1440, 'bs/st-francis-resort', '2027-02-13', '2027-02-23'), S('Hideaways Exuma (8,6)', 2130, 'bs/hideways-at-palm-bay', '2027-02-13', '2027-02-23')]],
    ],
    totals: [3.28, 3.81, 4.65], verdict: 'maybe',
    eval: 'Akkor éri meg, ha kifejezetten az exumai strandélményre vágytok. Ár-érték arányban a mexikói vagy a dominikai kombináció jobb.',
  },
  {
    id: 'am-e', region: 'america', name: 'Miami + Bahamák + Curaçao', dates: '2027. febr. 9–23.', score: 2,
    img: 'Nassau,_Bahamas_aerial_view_(cropped).jpg',
    nights: [['Miami', 3], ['Nassau', 4], ['Curaçao', 7]],
    flight: { price: '2,19–2,31 M', airline: 'multi-city', url: FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'NAS', '2027-02-12'], ['NAS', 'CUR', '2027-02-16'], ['CUR', 'VIE', '2027-02-23']]) },
    stays: [
      ['Nassau', 4, 'bahamak', [S('Gillys Dream', 163, 'bs/gillys-dream', '2027-02-12', '2027-02-16'), null, S('Ocean West Boutique Hotel', 808, 'bs/ocean-west-boutique', '2027-02-12', '2027-02-16')]],
      ['Curaçao', 7, 'curacao', [S('Tropical Palm Retreat', 180, 'cw/tropical-palm-resort', '2027-02-16', '2027-02-23'), null, S('Scuba Lodge City Beach', 715, 'cw/the-scuba-lodge', '2027-02-16', '2027-02-23')]],
    ],
    totals: [null, '3,5 M felett', null], verdict: 'bad',
    eval: 'Jó példa arra, amikor egy elsőre ígéretes kombináció a konkrét keresés után kiesik. Túl drága a regionális repülés (Nassau → Curaçao 764 e Ft, 7+ óra), és a Bahamákon töltött rövid időhöz képest túl sok energiát visz el. Jobb helyette a Miami + Mexikó vagy a Curaçao + Aruba.',
  },
  {
    id: 'as-a', region: 'asia', name: 'Sri Lanka + Maldív-szigetek', dates: '2027. febr. 9–23., 13 éj', score: 8,
    img: 'Dhoani_view_of_Ukulhas.jpg',
    nights: [['Sri Lanka', 7], ['Maldív (Ukulhas)', 6]],
    flight: { price: 1136072, airline: 'Emirates', url: FLM([['VIE', 'CMB', '2027-02-09'], ['CMB', 'MLE', '2027-02-17'], ['MLE', 'VIE', '2027-02-23']]) },
    stays: [
      ['Sri Lanka', 7, 'srilanka', [S('Villa Gaetano', 86, 'lk/villa-gaetano', '2027-02-10', '2027-02-17'), S('Sleeper Wood Villa', 234, 'lk/sleeper-wood-villa', '2027-02-10', '2027-02-17'), S('Beach Grove Villas', 372, 'lk/beach-grove-villas', '2027-02-10', '2027-02-17')]],
      ['Maldív', 6, 'maldiv', [S('Paguro Villa', 261, 'mv/paguro-villa', '2027-02-17', '2027-02-23'), S('Island Villa Ukulhas', 371, 'mv/island-villa-ukulhas-maldives', '2027-02-17', '2027-02-23'), S('Ukulhas View', 506, 'mv/ukulhas-view', '2027-02-17', '2027-02-23')]],
    ],
    totals: [1.48, 1.74, 2.01], verdict: 'good',
    eval: 'A Colombo–Malé járat külön vásárolva a Skyscanneren már 40–43 e Ft/fő körül is megjelent – érdemes összevetni a multi-city jeggyel.',
    tip: 'Sri Lankán nem maradnék hét napig ugyanabban a tengerparti szállásban, hiszen utána úgyis a Maldív-szigetekre mentek. Inkább 2–3 éjszakát szánnék a sziget belsejére: elefántok, természet, kulturális programok. A fenti szállások egyetlen parti bázis költségét mutatják.',
  },
  {
    id: 'as-b', region: 'asia', name: 'Abu-Dzabi + Maldív-szigetek', dates: '2027. febr. 9–23., 14 éj', score: 8,
    img: 'Sheikh_Zayed_Mosque_view.jpg',
    nights: [['Abu-Dzabi', 2], ['Maldív', 12]],
    flight: { price: 1028000, airline: 'Etihad Airways – a teljes úton egy átszállás', url: FLM([['VIE', 'AUH', '2027-02-09'], ['AUH', 'MLE', '2027-02-11'], ['MLE', 'VIE', '2027-02-23']]) },
    stays: [
      ['Abu-Dzabi', 2, 'abudzabi', [S('Executive Suites', 40, 'ae/executive-suites-by-mourouj-gloria-superior-hotel-apartments', '2027-02-09', '2027-02-11'), S('Jannah Burj Al Sarab', 76, 'ae/jannah-burj-al-sarab', '2027-02-09', '2027-02-11'), S('Radisson Blu Corniche', 116, 'ae/radisson-blu-hotel-and-resort-abu-dhabi-corniche', '2027-02-09', '2027-02-11')]],
      ['Maldív', 12, 'maldiv', [S('Blue Haven Retreat', 281, 'mv/blue-haven-retreat', '2027-02-11', '2027-02-23'), S('Kuredhi View', 471, 'mv/kuredhi-view', '2027-02-11', '2027-02-23'), S('Blissview Maldives (Thulusdhoo)', 619, 'mv/blissview-maldives-thulusdhoo', '2027-02-11', '2027-02-23')]],
    ],
    totals: [1.35, 1.58, 1.76], verdict: 'good',
    eval: 'Az egyik legjobb konstrukció, ha a repülés kényelme különösen fontos: odafelé két rövidebb repülésre bontható az út. Az Etihad stopoverprogramjánál megfelelő jegy esetén kedvezményes vagy ingyenes tranzitszállás is szóba jöhet – a fenti ár ezzel nem számol.',
    links: [['Etihad stopoverprogram', 'https://www.etihad.com/en/abu-dhabi/stopover']],
  },
  {
    id: 'af-a', region: 'africa', name: 'Tanzánia (Arusha) + Zanzibár', dates: '2027. febr. 9–23., 13 éj', score: 8,
    img: 'Ngorongoro-1001-2.jpg',
    nights: [['Arusha', 5], ['Zanzibár', 8]],
    flight: { price: 1506000, airline: 'Swiss és partnerek – a teljes úton két átszállás', url: FLM([['VIE', 'JRO', '2027-02-09'], ['JRO', 'ZNZ', '2027-02-15'], ['ZNZ', 'VIE', '2027-02-23']]) },
    stays: [
      ['Arusha', 5, 'tanzania', [S('Skill Forest Lodge', 66, 'tz/skill-forest-lodge', '2027-02-10', '2027-02-15'), S('Peakline Apartments', 96, 'tz/peakline-apartments', '2027-02-10', '2027-02-15'), S('Elmitho House', 209, 'tz/elmitho-house', '2027-02-10', '2027-02-15')]],
      ['Zanzibár', 8, 'zanzibar', [S('Darwesh Nyumba Lodge', 112, 'tz/darwesh-nyumba', '2027-02-15', '2027-02-23'), S('Mnarani Beach Cottages', 526, 'tz/mnarani-beach-cottages', '2027-02-15', '2027-02-23'), S('Essque Zalu', 860, 'tz/essque-zalu-zanzibar', '2027-02-15', '2027-02-23')]],
    ],
    totals: [1.68, 2.13, 2.58], verdict: 'maybe',
    eval: 'A szafari ára nincs benne. Hároméves gyerekkel rövidebb, privát, rugalmas szafarit érdemes választani, ha a szolgáltató életkori feltételei engedik. A maláriakockázat miatt előzetes utazásorvosi konzultáció kell.',
  },
  {
    id: 'af-b', region: 'africa', name: 'Kenya (Nairobi) + Zanzibár', dates: '2027. febr. 9–23., 13 éj', score: 7,
    img: 'Kendwa_Beach_(Sunset_Kendwa_Hotel).JPG',
    nights: [['Nairobi', 5], ['Zanzibár', 8]],
    flight: { price: 1182563, airline: 'Kenya Airways', url: FLM([['VIE', 'NBO', '2027-02-09'], ['NBO', 'ZNZ', '2027-02-15'], ['ZNZ', 'VIE', '2027-02-23']]) },
    stays: [
      ['Nairobi', 5, 'kenya', [S('JKIA Luxury Apartments', 97, 'ke/jkia-luxury-apartments-nairobi', '2027-02-10', '2027-02-15'), S('Kingfisher Nest Suites', 175, 'ke/kingfisher-nest', '2027-02-10', '2027-02-15'), S('Elite One Bedroom Apartment', 237, 'ke/elite-residence-nairobi2', '2027-02-10', '2027-02-15')]],
      ['Zanzibár', 8, 'zanzibar', [S('Darwesh Nyumba Lodge', 112, 'tz/darwesh-nyumba', '2027-02-15', '2027-02-23'), S('Mnarani Beach Cottages', 526, 'tz/mnarani-beach-cottages', '2027-02-15', '2027-02-23'), S('Essque Zalu', 860, 'tz/essque-zalu-zanzibar', '2027-02-15', '2027-02-23')]],
    ],
    totals: [1.39, 1.88, 2.28], verdict: 'maybe',
    eval: 'A tanzániai kombináció versenytársa. A szafari itt sincs benne, a nairobi szállások városi bázisok, nem nemzeti parki lodge-ok. Alternatívaként a Kenya + Diani Beach is jó: egy nemzetközi regionális repüléssel kevesebb.',
  },
  {
    id: 'af-c', region: 'africa', name: 'Dél-Afrika: Fokváros + Knysna', dates: '2027. febr. 9–23., 13 éj', score: 6,
    img: 'Knysna_waterfront.jpg',
    nights: [['Fokváros', 5], ['Knysna (Garden Route)', 8]],
    flight: { price: 950000, airline: 'Gyorsabb Lufthansa-konstrukció (Ethiopian: 675 e Ft-tól)', url: FL('VIE', 'CPT', '2027-02-09', '2027-02-23', 'FASTEST') },
    stays: [
      ['Fokváros', 5, 'delafrika', [S('Broadway Boston', 175, 'za/broadway-boston', '2027-02-10', '2027-02-15'), S('Oak Manor', 487, 'za/oak-manor', '2027-02-10', '2027-02-15'), S('Ocean12', 770, 'za/ocean-12-guesthouse-cape-town', '2027-02-10', '2027-02-15')]],
      ['Knysna', 8, 'delafrika', [S('Bibi Ellipsis', 147, 'za/ellipsis-cottage', '2027-02-15', '2027-02-23'), S('7 on Rawson', 317, 'za/7-on-rawson', '2027-02-15', '2027-02-23'), S('Brenton on the Rocks', 473, 'za/on-the-rocks-guesthouse', '2027-02-15', '2027-02-23')]],
    ],
    totals: [1.27, 1.75, 2.19], verdict: 'good',
    eval: 'Két hét Fokváros helyett autós körút két bázissal. Az autóbérlés külön költség. A hazaút előtti utolsó éjszakát érdemes úgy szervezni, hogy ne egy hosszú autózás után kelljen rögtön repülőre szállni.',
  },
  {
    id: 'cr', region: 'america', name: 'Costa Rica: La Fortuna + Manuel Antonio', dates: '2027. febr. 9–23., 13 éj', score: 6,
    img: 'Arenal_volcano_(70785p)_(cropped).jpg',
    nights: [['La Fortuna', 6], ['Manuel Antonio', 7]],
    flight: { price: 1348000, airline: 'Gyorsabb Lufthansa-járatok (Air Canada: 916 e Ft)', url: FL('VIE', 'SJO', '2027-02-09', '2027-02-23', 'FASTEST') },
    extraFlights: [['Bécs–San José retúr, Air Canada', 915535, FL('VIE', 'SJO', '2027-02-09', '2027-02-23')], ['Bécs–Miami–Costa Rica–Bécs', 1601434, FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'SJO', '2027-02-13'], ['SJO', 'VIE', '2027-02-23']])]],
    stays: [
      ['La Fortuna', 6, 'costarica', [S('Cabinas Arenal Home', 85, 'cr/arenal-home-tanque', '2027-02-10', '2027-02-16'), S('Hotel Iris Arenal', 212, 'cr/iris-arenal-la-fortuna', '2027-02-10', '2027-02-16'), S('San Gabriel', 388, 'cr/san-gabriel-apartments', '2027-02-10', '2027-02-16')]],
      ['Manuel Antonio', 7, 'costarica', [S('Rose House', 95, 'cr/second-floor-rose-house', '2027-02-16', '2027-02-23'), S('Lovely Condo', 387, 'cr/lovely-condo-8-people-pools-tennis-courts-bbq', '2027-02-16', '2027-02-23'), S('Alma Vida', 865, 'cr/alma-vida-quepos', '2027-02-16', '2027-02-23')]],
    ],
    totals: [1.53, 1.95, 2.60], verdict: 'good',
    eval: 'Ne akarjátok az egész országot két hét alatt bejárni – La Fortuna és Manuel Antonio önmagában is elég változatos. Costa Ricát önmagában választanám: Miami itt inkább elvenne az időből.',
  },
];
const VERDICT = { good: ['ok', 'Ajánlott'], maybe: ['est', 'Feltételesen'], bad: ['no', 'Nem ajánlott'] };

// ── Tanácsadói rangsor ──
const ADVISOR = [
  ['Sri Lanka + Maldív', 'as-a', '1,8 M', 5, 4, 5],
  ['Abu-Dzabi + Maldív', 'as-b', '1,6 M', 4, 5, 5],
  ['Dél-Afrika', 'af-c', '1,7 M', 5, 4, 5],
  ['Mexikó önállóan', null, '1,7 M', 5, 3, 5, 'mexiko'],
  ['Costa Rica', 'cr', '2,0 M', 5, 3, 4],
  ['New York + Dominikai K.', null, '2,3 M', 5, 3, 4, 'dominika'],
  ['Curaçao + Aruba', 'am-c', '2,8 M', 4, 3, 4],
  ['New York + Mexikó', null, '2,5 M', 5, 3, 4, 'mexiko'],
  ['New York + Miami + Dominikai K.', 'am-a', '2,8 M', 5, 2, 4],
  ['Kenya + Zanzibár', 'af-b', '1,9 M*', 5, 3, 4],
  ['Miami + Exuma', 'am-d', '3,8 M', 4, 3, 3],
  ['Miami + Bahamák + Curaçao', 'am-e', '3,5 M felett', 4, 2, 2],
];
const BEST_BY_BUDGET = [
  ['1–1,5 M Ft', 'Sri Lanka, Maldív, Dél-Afrika'],
  ['1,5–2 M Ft', 'Sri Lanka + Maldív, Costa Rica, Abu-Dzabi + Maldív'],
  ['2–2,5 M Ft', 'New York + Dominikai Köztársaság, New York + Mexikó'],
  ['2,5–3 M Ft', 'Curaçao + Aruba, New York + Miami + Dominikai Köztársaság'],
  ['3–4 M Ft', 'Miami + Exuma, prémium amerikai-karibi utazás'],
];
const KEY_INSIGHTS = [
  'Nem feltétlenül kell választanotok New York és Miami között: a New York + Miami + Dominikai Köztársaság nem sokkal drágább egy drágább kéthetes miami nyaralásnál.',
  'A Karib-térségben nem feltétlenül a Bahamák a legjobb: a Curaçao + Aruba vagy Mexikó sok esetben jobb ár-érték arányú.',
  'Ázsiában az Abu-Dzabi + Maldív és a Sri Lanka + Maldív lényegesen kedvezőbb áron ad hasonlóan különleges, egzotikus élményt.',
];

// ── Repjegy-keresések időszakonként (önálló úti célok) ──
const DEC = ['2026-12-29', '2027-01-12'], JAN = ['2027-01-05', '2027-01-19'];
const PERIOD_FLIGHTS = [
  { dest: 'srilanka', name: 'Sri Lanka', dec: ['1,21 M', FL('VIE', 'CMB', ...DEC)], jan: ['889 e', FL('VIE', 'CMB', ...JAN)], feb: ['802 e (febr. 22–márc. 8.)', FL('VIE', 'CMB', '2027-02-22', '2027-03-08')] },
  { dest: 'maldiv', name: 'Maldív', dec: ['1,11 M', FL('VIE', 'MLE', ...DEC)], jan: ['745 e', FL('VIE', 'MLE', ...JAN)], feb: ['640 e', FL('VIE', 'MLE', '2027-02-10', '2027-02-24')] },
  { dest: 'newyork', name: 'New York', dec: ['899 e', FL('VIE', 'NYC.CITY', ...DEC)], jan: ['780 e', FL('VIE', 'NYC.CITY', ...JAN)], feb: ['766 e, közvetlen', FL('VIE', 'NYC.CITY', '2027-02-09', '2027-02-23', 'FASTEST')] },
  { dest: 'miami', name: 'Miami', dec: ['997 e', FL('VIE', 'MIA', ...DEC)], jan: ['860 e', FL('VIE', 'MIA', ...JAN)], feb: ['913 e, gyorsabb', FL('VIE', 'MIA', '2027-02-05', '2027-02-17', 'FASTEST')] },
  { dest: 'mexiko', name: 'Mexikó (Cancún)', dec: ['1,67 M (Budapestről)', FL('BUD', 'CUN', ...DEC)], jan: ['1,28 M (Budapestről)', FL('BUD', 'CUN', ...JAN)], feb: ['959 e (Bécsből)', FL('VIE', 'CUN', '2027-02-09', '2027-02-23')] },
  { dest: 'costarica', name: 'Costa Rica', dec: ['1,47 M', FL('VIE', 'SJO', ...DEC)], jan: ['1,23 M', FL('VIE', 'SJO', ...JAN)], feb: ['916 e', FL('VIE', 'SJO', '2027-02-09', '2027-02-23')] },
  { dest: 'curacao', name: 'Curaçao', dec: ['1,56 M', FL('VIE', 'CUR', ...DEC)], jan: ['1,21 M', FL('VIE', 'CUR', ...JAN)], feb: ['1,33 M', FL('VIE', 'CUR', '2027-02-09', '2027-02-23')] },
  { dest: 'bahamak', name: 'Bahamák (Nassau)', dec: ['1,07 M', FL('VIE', 'NAS', ...DEC)], jan: ['1,82 M', FL('VIE', 'NAS', ...JAN)], feb: ['1,23 M', FL('VIE', 'NAS', '2027-02-09', '2027-02-23', 'FASTEST')] },
  { dest: 'kenya', name: 'Kenya', dec: ['1,14 M (Nairobi)', FL('VIE', 'NBO', ...DEC)], jan: ['717 e (Nairobi)', FL('VIE', 'NBO', ...JAN)], feb: ['1,02 M (Mombasa)', FL('VIE', 'MBA', '2027-02-09', '2027-02-23')] },
  { dest: 'zanzibar', name: 'Zanzibár', dec: ['1,53 M', FL('VIE', 'ZNZ', ...DEC)], jan: ['1,03 M', FL('VIE', 'ZNZ', ...JAN)], feb: ['1,06 M', FL('VIE', 'ZNZ', '2027-02-04', '2027-02-18')] },
  { dest: 'delafrika', name: 'Dél-Afrika', dec: ['1,32 M', FL('VIE', 'CPT', ...DEC)], jan: ['771 e', FL('VIE', 'CPT', ...JAN)], feb: ['675 e', FL('VIE', 'CPT', '2027-02-09', '2027-02-23')] },
];

// ── Önálló úti célok – konkrét szállások (febr., jellemzően 12–14 éj) ──
const STAY_LINKS = [
  { dest: 'srilanka', name: 'Sri Lanka', lo: S('Villa Gaetano – 264 e / 14 éj', 0, 'lk/villa-gaetano', '2027-02-09', '2027-02-23'), hi: S('Thalpe Bungalows – 616 e / 14 éj', 0, 'lk/thalpe-bungalows', '2027-02-09', '2027-02-23') },
  { dest: 'maldiv', name: 'Maldív', lo: S('Maamadi Boutique – 414 e / 12 éj', 0, 'mv/maamadi-boutique', '2027-02-11', '2027-02-23'), hi: S('Kaani Grand Seaview – 1,12 M / 12 éj', 0, 'mv/kaani-grand-seaview', '2027-02-11', '2027-02-23') },
  { dest: 'newyork', name: 'New York', lo: S('Home2 Suites – 824 e / 14 éj', 0, 'us/home2-suites-by-hilton-new-york-times-square', '2027-02-09', '2027-02-23'), hi: S('Club Quarters WTC – 1,35 M / 14 éj', 0, 'us/club-quarters-world-trade-center', '2027-02-09', '2027-02-23') },
  { dest: 'miami', name: 'Miami Beach', lo: S('Casablanca Residences – 1,14 M / 14 éj', 0, 'us/casablanca-miami-beach-miami-beach1', '2027-02-09', '2027-02-23'), hi: S('MB Hotel – 2,22 M / 14 éj', 0, 'us/mimosa-spa', '2027-02-09', '2027-02-23') },
  { dest: 'mexiko', name: 'Mexikó', lo: S('Solana Downtown Cozumel – 323 e / 14 éj', 0, 'mx/clean-and-cozy-apartments', '2027-02-09', '2027-02-23'), hi: S('Villas Segovia – 838 e / 14 éj', 0, 'mx/villas-segovia-boutique-amp-suites', '2027-02-09', '2027-02-23') },
  { dest: 'costarica', name: 'Costa Rica', lo: S('Rose House – 189 e / 14 éj', 0, 'cr/second-floor-rose-house', '2027-02-09', '2027-02-23'), hi: S('Casa Arenas – 660 e / 14 éj', 0, 'cr/anoranzas', '2027-02-09', '2027-02-23') },
  { dest: 'curacao', name: 'Curaçao', lo: S('Piscadera Harbour – 956 e / 14 éj', 0, 'cw/piscadera-harbour-village', '2027-02-09', '2027-02-23'), hi: S('Scuba Lodge – 1,47 M / 14 éj', 0, 'cw/the-scuba-lodge', '2027-02-09', '2027-02-23') },
  { dest: 'bahamak', name: 'Bahamák', lo: S('Gillys Dream – 574 e / 14 éj', 0, 'bs/gillys-dream', '2027-02-09', '2027-02-23'), hi: S('Grand Hyatt Baha Mar – 4,76 M / 14 éj', 0, 'bs/grand-hyatt-at-baha-mar', '2027-02-09', '2027-02-23') },
  { dest: 'kenya', name: 'Kenya (Diani)', lo: S('Casa Marabella C3 – 213 e / 14 éj', 0, 'ke/casa-marabella-diani-beach', '2027-02-09', '2027-02-23'), hi: S('Jacaranda Beach Resort – 688 e / 14 éj', 0, 'ke/jacaranda-indian-ocean-beach-resort', '2027-02-09', '2027-02-23') },
  { dest: 'zanzibar', name: 'Zanzibár', lo: S('ZanziBalkan House – 156 e / 10 éj', 0, 'tz/zanzibalkan-house-nungwi', '2027-02-12', '2027-02-22'), hi: S('Mnarani Beach Cottages – 942 e / 14 éj', 0, 'tz/mnarani-beach-cottages', '2027-02-09', '2027-02-23') },
  { dest: 'delafrika', name: 'Dél-Afrika', lo: S('Broadway Boston – 441 e / 14 éj', 0, 'za/broadway-boston', '2027-02-09', '2027-02-23'), hi: S('The Braemar Apartments – 1,72 M / 14 éj', 0, 'za/the-braemar-301', '2027-02-09', '2027-02-23') },
];
