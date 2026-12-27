// Téli családi utazás 2026/2027 – adatok
// Forrás: négy kutatási összefoglaló (Skyscanner + Booking.com keresések, 2026. nov. 28.)
// Minden összeg a teljes háromfős családra (2 felnőtt + 1 hároméves) vonatkozik, ha nincs másként jelölve.

const IMG = (file, w = 1000) => file.startsWith('u:') ? `https://images.unsplash.com/photo-${file.slice(2)}?w=${w}&q=72&auto=format&fit=crop` :
  'https://en.wikipedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=' + w;

// Booking.com szállás-link (követőparaméterek nélkül)
const BK = (slug, ci, co) =>
  `https://www.booking.com/hotel/${slug}.html?checkin=${ci}&checkout=${co}&no_rooms=1&group_adults=2&group_children=1&age=3&selected_currency=HUF`;

const AP = c => (c.includes('.') ? c : c + '.AIRPORT');
// Booking.com repülőjegy-keresés, retúr. Minden link szűr: max. 1 átszállás, max. 18 óra irányonként (Olival ennél hosszabb út nem jöhet szóba).
const FL = (from, to, dep, ret, sort = 'BEST') =>
  `https://flights.booking.com/flights/${AP(from)}-${AP(to)}/?type=ROUNDTRIP&adults=2&cabinClass=ECONOMY&from=${AP(from)}&to=${AP(to)}&depart=${dep}&return=${ret}&children=3&sort=${sort}&stops=1&duration=18&travelPurpose=leisure`;
// Booking.com repülőjegy-keresés, egy irány
const FLO = (from, to, dep, direct = true, sort = 'BEST') =>
  `https://flights.booking.com/flights/${AP(from)}-${AP(to)}/?type=ONEWAY&adults=2&cabinClass=ECONOMY&from=${AP(from)}&to=${AP(to)}&depart=${dep}&children=3&sort=${sort}${direct ? '&stops=0' : '&stops=1&duration=18'}&travelPurpose=leisure`;
// Booking.com repülőjegy-keresés, multi-city: legs = [[from,to,date],...]
const FLM = legs =>
  `https://flights.booking.com/flights/${AP(legs[0][0])}-${AP(legs[0][0])}/?type=MULTISTOP&adults=2&cabinClass=ECONOMY&from=${legs.map(l => AP(l[0])).join('|')}&to=${legs.map(l => AP(l[1])).join('|')}&multiStopDates=${legs.map(l => l[2]).join('|')}&children=3&sort=BEST&stops=1&duration=18&travelPurpose=leisure`;

const PERIODS = [
  { id: 'dec', label: 'Dec. vége', long: 'Dec. 26–31. indulás' },
  { id: 'jan', label: 'Jan. eleje', long: 'Jan. 1–7. indulás' },
  { id: 'feb', label: 'Február', long: 'Februári indulás' },
];
const CATS = [
  { id: 0, short: 'A', label: 'Kedvező', desc: 'Igényes apartman, kisebb hotel, vendégház, lehetőleg 8+ értékelés' },
  { id: 1, short: 'B', label: 'Középkategória', desc: 'Kényelmes 3–4 csillagos hotel, jó lokáció, medence vagy közeli strand' },
  { id: 2, short: 'C', label: 'Felső közép', desc: 'Szebb boutique hotel, tengerparti szállás vagy kisebb resort' },
];

// ── Repülőjegy + szállás, A/B/C, millió Ft (3. kutatás nagy táblája; New York a 4. kutatásból) ──
const OLD_SINGLE = [ // korábbi (3–4.) kutatás; a DB-ben frissítve
  { id: 'srilanka', name: 'Sri Lanka', dec: [1.4, 1.7, 2.1], jan: [1.1, 1.4, 1.8], feb: [1.0, 1.3, 1.6] },
  { id: 'maldiv', name: 'Maldív, helyi sziget', dec: [1.8, 2.1, 2.7], jan: [1.2, 1.6, 2.1], feb: [1.0, 1.3, 1.8] },
  { id: 'delafrika', name: 'Dél-Afrika', dec: [1.9, 2.3, 2.7], jan: [1.2, 1.6, 2.1], feb: [1.2, 1.5, 2.0] },
  { id: 'kenya', name: 'Kenya, Diani Beach', dec: [1.7, 2.1, 2.7], jan: [1.3, 1.6, 2.2], feb: [1.2, 1.6, 2.1] },
  { id: 'mexiko', name: 'Mexikó, Riviera Maya', dec: [2.0, 2.3, 2.7], jan: [1.6, 2.0, 2.5], feb: [1.3, 1.7, 2.2] },
  { id: 'zanzibar', name: 'Zanzibár', dec: [2.3, 2.7, 3.3], jan: [1.6, 2.1, 2.7], feb: [1.4, 1.8, 2.3] },
  { id: 'costarica', name: 'Costa Rica', dec: [2.4, 2.9, 3.5], jan: [1.9, 2.5, 3.3], feb: [1.5, 1.9, 2.5] },
  { id: 'newyork', name: 'New York (önmagában)', dec: [2.35, 2.9, 3.5], jan: [1.75, 2.1, 2.55], feb: [1.55, 1.95, 2.4], note: 'Közvetlen bécsi járattal; két hétre télen nem ajánlott.' },
  { id: 'curacao', name: 'Curaçao', dec: [2.8, 3.8, 4.7], jan: [1.8, 2.3, 3.0], feb: [1.9, 2.3, 2.9] },
  { id: 'miami', name: 'Miami', dec: [2.3, 2.8, 3.4], jan: [1.8, 2.4, 3.0], feb: [1.9, 2.5, 3.4] },
  { id: 'bahamak', name: 'Bahamák, Nassau', dec: null, decNote: '6,3 M-tól', jan: [2.7, 3.2, 4.5], feb: [2.3, 2.7, 3.8], note: 'December végén csak két 8+ szállás volt, mindkettő 5 M Ft felett – ez az adott időpont szűk kínálata, nem általános árszint.' },
];

const OLD_COMBO = [ // korábbi (3–4.) kutatás; a DB-ben frissítve
  { name: 'Sri Lanka + Maldív', dests: ['srilanka', 'maldiv'], dec: [2.0, 2.4, 2.9], jan: [1.6, 1.9, 2.4], feb: [1.5, 1.8, 2.2] },
  { name: 'Abu-Dzabi + Sri Lanka', dests: ['abudzabi', 'srilanka'], dec: [1.6, 1.9, 2.3], jan: [1.3, 1.6, 2.0], feb: [1.2, 1.5, 1.9] },
  { name: 'Abu-Dzabi + Maldív', dests: ['abudzabi', 'maldiv'], dec: [1.9, 2.2, 2.8], jan: [1.3, 1.7, 2.2], feb: [1.1, 1.5, 1.9] },
  { name: 'Kenya + Zanzibár', dests: ['kenya', 'zanzibar'], dec: [2.5, 3.0, 3.7], jan: [1.8, 2.3, 2.9], feb: [1.7, 2.1, 2.8] },
  { name: 'Tanzánia + Zanzibár', dests: ['tanzania', 'zanzibar'], dec: [2.6, 3.1, 3.8], jan: [2.0, 2.5, 3.1], feb: [1.8, 2.2, 2.9], note: 'Szafariprogram ára nélkül.' },
  { name: 'New York + Dominika', dests: ['newyork', 'dominika'], dec: null, jan: null, feb: [1.9, 2.3, 3.2], verified: true },
  { name: 'New York + Mexikó', dests: ['newyork', 'mexiko'], dec: [3.3, 3.9, 4.7], jan: [2.3, 2.8, 3.5], feb: [2.0, 2.5, 3.1], verified: true },
  { name: 'New York + Curaçao', dests: ['newyork', 'curacao'], dec: null, jan: null, feb: [2.2, 2.7, 3.3], verified: true },
  { name: 'New York + Bahamák', dests: ['newyork', 'bahamak'], dec: null, decNote: 'Bizonytalan', jan: [2.6, 3.2, 4.2], feb: [2.6, 3.1, 4.3], verified: true },
  { name: 'New York + Aruba', dests: ['newyork', 'aruba'], dec: null, jan: null, feb: [3.1, 4.1, 5.4], verified: true },
  { name: 'New York + Miami', dests: ['newyork', 'miami'], dec: [3.3, 4.0, 4.8], jan: [2.1, 2.6, 3.3], feb: [2.0, 2.5, 3.2] },
  { name: 'Miami + Florida Keys', dests: ['miami'], dec: [2.5, 3.1, 3.8], jan: [2.0, 2.6, 3.3], feb: [2.0, 2.6, 3.4] },
  { name: 'Miami + Mexikó', dests: ['miami', 'mexiko'], dec: [2.4, 3.0, 3.7], jan: [2.0, 2.4, 3.0], feb: [1.8, 2.3, 2.9] },
  { name: 'Miami + Bahamák', dests: ['miami', 'bahamak'], dec: null, decNote: 'Bizonytalan', jan: [2.6, 3.3, 4.4], feb: [2.3, 2.8, 3.8], verified: true },
  { name: 'Miami + Costa Rica', dests: ['miami', 'costarica'], dec: [2.8, 3.4, 4.2], jan: [2.4, 2.9, 3.6], feb: [2.3, 2.7, 3.3] },
  { name: 'Miami + Curaçao', dests: ['miami', 'curacao'], dec: [3.0, 3.8, 4.6], jan: [2.6, 3.2, 3.9], feb: [2.6, 3.0, 3.7], verified: true },
];

// ── Reális repülőjegy-sávok, e Ft, 3 fő, oda-vissza ──
const FLIGHT_BANDS = [
  { name: 'Sri Lanka', dec: [1200, 1500], jan: [890, 1050], feb: [800, 1100] },
  { name: 'Maldív', dec: [1100, 1300], jan: [750, 1070], feb: [640, 950] },
  { name: 'New York', dec: [900, 1100], jan: [780, 990], feb: [450, 770] },
  { name: 'Miami', dec: [1000, 1150], jan: [860, 950], feb: [650, 950] },
  { name: 'Mexikó', dec: [1650, 1900], jan: [1280, 1400], feb: [950, 1400] },
  { name: 'Costa Rica', dec: [1500, 2100], jan: [1250, 1550], feb: [920, 1350] },
  { name: 'Kenya, Nairobi', dec: [1140, 1370], jan: [720, 870], feb: [660, 850] },
  { name: 'Kenya, Mombasa', dec: [1350, 1650], jan: [900, 1150], feb: [1020, 1160], est: ['dec', 'jan'] },
  { name: 'Zanzibár', dec: [1800, 1900], jan: [1030, 1200], feb: [1000, 1200] },
  { name: 'Dél-Afrika', dec: [1320, 1590], jan: [770, 1150], feb: [675, 960] },
  { name: 'Curaçao', dec: [1540, 1570], jan: [1200, 1250], feb: [1330, 1400] },
  { name: 'Bahamák', dec: [1070, 1740], jan: [1400, 1830], feb: [1220, 1600] },
];

// ── Szállássávok, e Ft, kb. 12–13 éj, februári keresések ──
const STAY_BANDS = [
  { name: 'Sri Lanka', c: [[100, 200], [300, 450], [550, 800]] },
  { name: 'Kenya', c: [[180, 300], [450, 650], [850, 1200]] },
  { name: 'Maldív, helyi sziget', c: [[280, 400], [500, 700], [950, 1200]] },
  { name: 'Zanzibár', c: [[200, 400], [600, 850], [1000, 1300]] },
  { name: 'Mexikó', c: [[250, 400], [600, 800], [1000, 1300]] },
  { name: 'Dél-Afrika', c: [[350, 500], [650, 850], [1100, 1400]] },
  { name: 'Costa Rica', c: [[300, 450], [650, 850], [1000, 1400]] },
  { name: 'Curaçao', c: [[450, 600], [800, 1050], [1300, 1600]] },
  { name: 'Bahamák', c: [[650, 1000], [1200, 1500], [2000, 3500]] },
  { name: 'Miami Beach', c: [[1000, 1300], [1500, 1800], [2400, 2800]] },
];

// Repjegy + szállás bontás (februári repjegysáv közepe + szállássáv közepe)
const SPLIT = [
  { name: 'Sri Lanka', flight: [800, 1100], stay: 'Sri Lanka' },
  { name: 'Maldív', flight: [640, 950], stay: 'Maldív, helyi sziget' },
  { name: 'Kenya', flight: [660, 850], stay: 'Kenya' },
  { name: 'Dél-Afrika', flight: [675, 960], stay: 'Dél-Afrika' },
  { name: 'Zanzibár', flight: [1000, 1200], stay: 'Zanzibár' },
  { name: 'Mexikó', flight: [950, 1400], stay: 'Mexikó' },
  { name: 'Costa Rica', flight: [920, 1350], stay: 'Costa Rica' },
  { name: 'Curaçao', flight: [1330, 1400], stay: 'Curaçao' },
  { name: 'Miami', flight: [650, 950], stay: 'Miami Beach' },
  { name: 'Bahamák', flight: [1220, 1600], stay: 'Bahamák' },
];

// Középkategória: becsült megtakarítás febr. vs. dec. vége (e Ft)
const SAVINGS = [
  ['Curaçao', 1500], ['Costa Rica', 1000], ['Zanzibár', 900], ['Dél-Afrika', 800], ['Maldív-szigetek', 800],
  ['Mexikó', 600], ['Kenya', 500], ['Sri Lanka', 400], ['Miami', 300],
];

// Skyscanner: indikatív, egy utasra vonatkozó februári minimumárak
const PER_PERSON = [
  ['Sri Lanka', 219288, 167081], ['Maldív-szigetek', 234711, 194608], ['Miami', null, 201059],
  ['Cancún', 266164, null], ['Zanzibár', 211808, 210327],
];

// Repülési komfort kisgyerekkel
const COMFORT = [
  { dest: 'maldiv', name: 'Maldív-szigetek', via: 'Közvetlenül Bécsből', time: '9 óra', level: 4 },
  { dest: 'newyork', name: 'New York', via: 'Közvetlenül Bécsből', time: '9–10 óra', level: 4 },
  { dest: 'maldiv', name: 'Maldív-szigetek', via: 'Abu-Dzabi', time: '11–13 óra', level: 3 },
  { dest: 'srilanka', name: 'Sri Lanka', via: 'Doha / Abu-Dzabi / Dubai', time: '12–14 óra', level: 3 },
  { dest: 'kenya', name: 'Kenya', via: 'Isztambul / Doha', time: '11–14 óra', level: 3 },
  { dest: 'zanzibar', name: 'Zanzibár', via: 'Dubai / Doha', time: '12–15 óra', level: 2 },
  { dest: 'miami', name: 'Miami', via: 'Zürich / Frankfurt', time: '13–15 óra', level: 2 },
  { dest: 'delafrika', name: 'Dél-Afrika', via: 'Frankfurt / Isztambul', time: '14–16 óra', level: 2 },
  { dest: 'curacao', name: 'Curaçao', via: 'Amszterdam', time: '14–16 óra', level: 2 },
  { dest: 'mexiko', name: 'Mexikó', via: 'Zürich / Frankfurt', time: '14–16 óra', level: 2 },
  { dest: 'costarica', name: 'Costa Rica', via: 'Frankfurt / Párizs', time: '15–17 óra', level: 1 },
  { dest: 'bahamak', name: 'Bahamák', via: 'USA vagy Kanada', time: '15–18+ óra', level: 1 },
];
const COMFORT_LABEL = { 4: 'Nagyon jó', 3: 'Jó', 2: 'Közepes', 1: 'Nehezebb' };

// Két hét felosztása kombinált utaknál
const SPLITS_2W = [
  ['Sri Lanka + Maldív', 'Sri Lanka', 7, 'Maldív', 6],
  ['Abu-Dzabi + Maldív', 'Abu-Dzabi', 2, 'Maldív', 11],
  ['New York + Mexikó', 'New York', 4, 'Mexikó', 9],
  ['New York + Curaçao', 'New York', 4, 'Curaçao', 9],
  ['Miami + Bahamák', 'Miami', 4, 'Bahamák', 9],
  ['Miami + Curaçao', 'Miami', 4, 'Curaçao', 9],
  ['Kenya + Zanzibár', 'Kenya', 5, 'Zanzibár', 8],
  ['Tanzánia + Zanzibár', 'Tanzánia', 4, 'Zanzibár', 9],
];

// Konkrét multi-city repjegyek (február)
const MULTI_FLIGHTS = [
  { name: 'Bécs – Colombo – Malé – Bécs (Emirates)', price: 1136072, url: FLM([['VIE', 'CMB', '2027-02-09'], ['CMB', 'MLE', '2027-02-17'], ['MLE', 'VIE', '2027-02-23']]) },
  { name: 'Bécs – Nairobi – Zanzibár – Bécs (Kenya Airways)', price: 1182563, url: FLM([['VIE', 'NBO', '2027-02-09'], ['NBO', 'ZNZ', '2027-02-15'], ['ZNZ', 'VIE', '2027-02-23']]) },
  { name: 'Bécs – New York – Miami – Bécs', price: 1047710, url: FLM([['VIE', 'NYC.CITY', '2027-02-09'], ['NYC.CITY', 'MIA', '2027-02-13'], ['MIA', 'VIE', '2027-02-23']]) },
  { name: 'Bécs – New York – Punta Cana – Bécs', price: '1,27–1,68 M', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'PUJ', '2027-02-16'], ['PUJ', 'VIE', '2027-02-26']]) },
  { name: 'Bécs – New York – Cancún – Bécs', price: '1,27–1,80 M', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'CUN', '2027-02-16'], ['CUN', 'VIE', '2027-02-26']]) },
  { name: 'Bécs – New York – Curaçao – Bécs', price: '1,63–1,66 M', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'CUR', '2027-02-16'], ['CUR', 'VIE', '2027-02-26']]) },
  { name: 'Bécs – New York – Aruba – Bécs', price: '1,63 M-tól', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'AUA', '2027-02-16'], ['AUA', 'VIE', '2027-02-26']]) },
  { name: 'Bécs – New York – Nassau – Bécs', price: 1840000, url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'NAS', '2027-02-16'], ['NAS', 'VIE', '2027-02-26']]) },
  { name: 'Bécs – Miami – Nassau – Bécs', price: 1487086, url: FLM([['VIE', 'MIA', '2027-02-05'], ['MIA', 'NAS', '2027-02-10'], ['NAS', 'VIE', '2027-02-19']]) },
  { name: 'Bécs – Miami – San José – Bécs', price: 1601434, url: FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'SJO', '2027-02-13'], ['SJO', 'VIE', '2027-02-23']]) },
  { name: 'Bécs – New York – Cancún – Bécs (febr. 9–23.)', price: 1617280, url: FLM([['VIE', 'NYC.CITY', '2027-02-09'], ['NYC.CITY', 'CUN', '2027-02-13'], ['CUN', 'VIE', '2027-02-23']]) },
  { name: 'Bécs – Miami – Curaçao – Bécs', price: 1834387, url: FLM([['VIE', 'MIA', '2027-02-05'], ['MIA', 'CUR', '2027-02-10'], ['CUR', 'VIE', '2027-02-19']]) },
];

// New Yorkból közvetlenül a Karib-térségbe, egyirányú, 3 fő (e Ft)
const NY_ONEWAY = [
  ['New York – Nassau', 573, 230], ['New York – Punta Cana', 663, 229], ['New York – Aruba', 1057, 312],
  ['New York – Cancún', 925, 414], ['New York – Curaçao', 1049, null],
];

// Miami-döntés
const MIAMI_DECISION = [
  ['Miami 14 nap', 'no', 'Nem igazán', 'Drága, kevésbé egzotikus'],
  ['Miami + Florida Keys', 'maybe', 'Igen, feltételesen', 'Amerikai autós nyaralásnak jó'],
  ['Miami + Bahamák', 'yes', 'Igen', 'Logikus közlekedési kapcsolat'],
  ['Miami + Mexikó', 'yes', 'Igen', 'Jó kontraszt, kedvezőbb helyi árak'],
  ['Miami + Curaçao', 'yes', 'Igen', 'Város és kiváló snorkeling'],
  ['New York + Miami', 'no', 'Inkább nem', 'Hiányzik az igazi trópusi élmény'],
  ['New York + Miami + Karib', 'no', 'Nem', 'Két hétre túl sok költözés'],
];

// ── Teljes nyaralás (étkezéssel, helyi közlekedéssel, programokkal), 3 árkategória, M Ft, február ──
const BUDGET_TIERS = [
  { name: 'Sri Lanka', t: [[1.4, 1.7], [1.7, 2.2], [2.2, 2.9]] },
  { name: 'Maldív-szigetek', t: [[1.5, 1.9], [1.9, 2.6], [2.6, 3.8]] },
  { name: 'Dél-Afrika', t: [[1.6, 2.0], [2.0, 2.6], [2.6, 3.5]] },
  { name: 'Kenya + Diani Beach', t: [[1.5, 1.9], [1.9, 2.5], [2.5, 3.4]] },
  { name: 'Sri Lanka + Maldív', t: [[1.9, 2.2], [2.2, 2.8], [2.8, 3.8]] },
  { name: 'Zanzibár', t: [[1.8, 2.2], [2.2, 2.8], [2.8, 3.8]] },
  { name: 'Costa Rica', t: [[1.9, 2.3], [2.3, 2.9], [2.9, 4.0]] },
  { name: 'Mexikó + Cozumel', t: [[1.9, 2.3], [2.3, 3.0], [3.0, 4.2]] },
  { name: 'Curaçao', t: [[2.2, 2.6], [2.6, 3.4], [3.4, 4.5]] },
  { name: 'Miami + Florida Keys', t: [[2.4, 2.9], [2.9, 3.8], [3.8, 5.0]] },
  { name: 'Kenya + szafari + Zanzibár', t: [[2.6, 3.0], [3.0, 3.9], [3.9, 5.5]] },
  { name: 'New York + Miami', t: [[2.6, 3.1], [3.1, 4.0], [4.0, 5.2]] },
  { name: 'New York + Mexikó', t: [[2.7, 3.1], [3.1, 3.8], [3.8, 5.0]] },
  { name: 'Miami + Bahamák', t: [[2.9, 3.4], [3.4, 4.3], [4.3, 6.0]] },
  { name: 'Miami + Costa Rica', t: [[2.9, 3.3], [3.3, 4.0], [4.0, 5.5]] },
  { name: 'Miami + Curaçao', t: [[3.1, 3.6], [3.6, 4.7], [4.7, 6.0]] },
];
const TIER_NAMES = ['Kedvező, igényes', 'Kényelmes', 'Prémium középkat.'];

const BUDGET_PICKS = [
  [1.5, 'Sri Lanka', 'Maldív helyi sziget, akciósan'],
  [2, 'Dél-Afrika', 'Maldív-szigetek'],
  [2.5, 'Sri Lanka + Maldív', 'Costa Rica'],
  [3, 'Mexikó + Cozumel', 'Curaçao'],
  [3.5, 'Kenya + szafari + Zanzibár', 'Miami + Curaçao'],
  [4, 'New York + Mexikó', 'Miami + Bahamák'],
  [5, 'Tanzánia + szafari + Zanzibár', 'Miami + Exuma'],
  [6, 'New York + Miami + Karib-térség', 'Sri Lanka + prémium Maldív'],
];

const BUDGET_BANDS = [
  { range: '1–1,5 M Ft', title: 'Kedvező árú egzotikus utazás', items: ['Sri Lanka', 'Kenya apartmanos nyaralással', 'Maldív-szigetek kivételesen jó ajánlattal'], note: 'Rugalmas időpont és jó repjegy kell hozzá; az 1 M Ft optimista célár.', optimistic: true },
  { range: '1,5–2 M Ft', title: 'Jó ár-érték arányú egzotikus nyaralás', items: ['Sri Lanka kényelmes szállásokkal', 'Maldív-szigetek helyi szigeten', 'Fokváros és Garden Route', 'Kenya tengerparti nyaralás', 'Zanzibár kedvező ajánlattal'] },
  { range: '2–2,5 M Ft', title: 'Változatos, kényelmes családi utazás', items: ['Sri Lanka + Maldív-szigetek', 'Abu-Dzabi + Maldív-szigetek', 'Costa Rica-i körutazás', 'Mexikó + Cozumel', 'Dél-Afrika jobb szállásokkal', 'Zanzibár szép tengerparti hotellel'] },
  { range: '2,5–3 M Ft', title: 'Különlegesebb élmények, magasabb komfort', items: ['Curaçao', 'Kenya + rövid szafari + tengerpart', 'Sri Lanka + Maldív magasabb színvonalon', 'Miami + Florida Keys', 'New York + Mexikó kedvező ajánlattal', 'Costa Rica igényes boutique hotelekkel'] },
  { range: '3–4 M Ft', title: 'Több országot kombináló utazások', items: ['Miami + Bahamák', 'New York + Mexikó', 'Miami + Curaçao', 'Miami + Costa Rica', 'Tanzániai szafari + Zanzibár', 'Maldív-szigetek resortos tartózkodással'] },
  { range: '4–5 M Ft', title: 'Prémium egzotikus körutazások', items: ['New York + Miami + Karib-térség', 'Miami + Exuma', 'Tanzánia + többnapos privát szafari + Zanzibár', 'Sri Lanka + maldív resort', 'Dél-Afrika + prémium szafari lodge', 'Aruba vagy Curaçao magasabb színvonalon'], unverified: true },
  { range: '5–7 M Ft', title: 'Kiemelkedő, akár egyszeri nagy utazás', items: ['Bahamák, Exuma és Miami', 'New York + Miami + Aruba', 'Serengeti + Ngorongoro + Zanzibár', 'Dubai + Sri Lanka + maldív resort', 'Különleges szállások, privát programok'], unverified: true },
];

// Hol hoz több élményt a nagyobb keret? (sorrend a kutatásból, nagyobbtól kisebbig)
const SPEND_GAIN = ['Tanzánia + szafari', 'Maldív-szigetek', 'Bahamák', 'Kenya + szafari', 'Costa Rica', 'Dél-Afrika', 'Curaçao', 'Mexikó', 'Miami', 'Sri Lanka'];

// Élménypontok (strand, snorkel, természet, család), 1–5
const SCORES = [
  ['Sri Lanka', 'srilanka', 4, 3, 5, 4], ['Maldív', 'maldiv', 5, 5, 3, 4], ['Curaçao', 'curacao', 5, 5, 3, 5],
  ['Bonaire', 'bonaire', 3, 5, 3, 4], ['Aruba', 'aruba', 5, 4, 3, 5], ['Mexikó', 'mexiko', 5, 5, 4, 4],
  ['Costa Rica', 'costarica', 4, 3, 5, 4], ['Zanzibár', 'zanzibar', 5, 4, 4, 3], ['Kenya', 'kenya', 4, 4, 5, 3],
  ['Dél-Afrika', 'delafrika', 3, 2, 5, 4], ['Miami', 'miami', 4, 2, 3, 4], ['Bahamák', 'bahamak', 5, 5, 3, 4],
];

const WEATHER = [
  ['Sri Lanka, déli part', '29–32 °C', '28 °C', 'Kedvező'], ['Maldív-szigetek', '29–31 °C', '28–29 °C', 'Kedvező, szárazabb'],
  ['Curaçao', '28–30 °C', '26–27 °C', 'Meleg, szeles lehet'], ['Aruba', '28–30 °C', '26–27 °C', 'Meleg, szeles lehet'],
  ['Mexikó, Cozumel', '26–29 °C', '26–27 °C', 'Kedvező'], ['Costa Rica, csendes-óceáni part', '29–34 °C', '28 °C', 'Száraz évszak'],
  ['Zanzibár', '30–33 °C', '28–29 °C', 'Forró, párás'], ['Kenya, Diani', '30–33 °C', '28 °C', 'Meleg'],
  ['Fokváros', '25–29 °C', '15–20 °C', 'Nyári időszak'], ['Miami', '23–27 °C', '22–25 °C', 'Kellemes, változékony'],
  ['Bahamák', '24–27 °C', '23–25 °C', 'Kellemes, változékony'], ['New York', '2–8 °C', '–', 'Téli, hideg'],
];

const RANKINGS = [
  ['Legjobb ár-érték arány', ['Sri Lanka', 'Dél-Afrika', 'Maldív, helyi sziget', 'Kenya', 'Sri Lanka + Maldív']],
  ['Legjobb snorkeling', ['Maldív-szigetek', 'Bonaire', 'Curaçao', 'Cozumel', 'Bahamák']],
  ['Legjobb természeti élmények', ['Costa Rica', 'Dél-Afrika', 'Kenya / Tanzánia', 'Sri Lanka', 'Mexikó']],
  ['Legszebb tengerpartok', ['Maldív-szigetek', 'Bahamák / Exuma', 'Zanzibár', 'Aruba', 'Curaçao']],
  ['Város + trópusi nyaralás', ['Abu-Dzabi + Maldív', 'New York + Mexikó', 'Miami + Curaçao', 'New York + Bahamák', 'Miami + Florida Keys']],
  ['Kisgyerekkel kényelmesebb', ['Maldív, közeli sziget', 'Curaçao', 'Aruba', 'Sri Lanka, kevés költözéssel', 'Dél-Afrika']],
];

// A hat döntős (4. kutatás), febr. repjegy + szállás A/B/C
const FINALISTS = [
  { name: 'Sri Lanka + Maldív-szigetek', p: [1.5, 1.8, 2.2], why: 'Összességében a legjobb ár-élmény kombináció.', dest: 'srilanka', img: 'Dhoani_view_of_Ukulhas.jpg' },
  { name: 'New York + Curaçao', p: [2.2, 2.7, 3.3], why: 'A legjobb amerikai nagyváros + snorkeling kombináció.', dest: 'curacao', img: 'Grote_Knip_in_Curacao.jpg' },
  { name: 'New York + Dominika (Bayahibe)', p: [1.9, 2.3, 3.2], why: 'Kedvezőbb árú amerikai-karibi kombináció.', dest: 'dominika', img: 'Saona_Island_December_2020.jpg' },
  { name: 'Dél-Afrika', p: [1.2, 1.5, 2.0], why: 'Ár-érték arányban kiváló, minimális időeltolódással.', dest: 'delafrika', img: 'Boulders_Beach_Suedafrika.jpg' },
  { name: 'Mexikó', p: [1.3, 1.7, 2.2], why: 'Egzotikus, változatos és viszonylag megfizethető.', dest: 'mexiko', img: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg' },
  { name: 'Costa Rica', p: [1.5, 1.9, 2.5], why: 'Oli számára is különleges lehet az állatvilág és a természet.', dest: 'costarica', img: 'Bradypus.jpg' },
];

const CHECKLIST = [
  'Poggyászfeltételek ellenőrzése minden kiválasztott jegynél',
  'Etihad stopoverrel módosított jegy árának lekérése',
  'Utazásorvosi konzultáció (malária: Kenya, Tanzánia, Zanzibár)',
  'Szafarik életkori feltételeinek ellenőrzése',
  'Beutazási engedélyek: ESTA (USA), ETA (Sri Lanka), egyéb vízumok',
  'Multi-city jegyeknél az átszállások száma és csatlakozási idők',
  'Regionális külön jegyek konkrét árai (pl. Miami/New York → sziget)',
  'Külön jegyes konstrukciónál +1 éjszaka tartalék hazaút előtt',
  'Bécsi reptérre jutás és parkolás költsége',
  'Maldív helyi sziget: hajótranszfer-menetrend, fürdőruhás strand, orvosi ellátás',
  'Utasbiztosítás (gyermekre is)',
];

const LIMITS = [
  'Az árkeresések 2026. november 28-i találatok; az árak változhatnak, kb. 15–25%-os eltérés lehetséges.',
  'Nem sikerült minden úti célhoz, indulási reptérhez és dátumablakhoz teljes lekérdezést végezni.',
  'A sávok kerekített, reprezentatív tervezési árak, nem keresőkben talált abszolút minimumok és nem foglalható csomagok.',
  'A decemberi és januári kombinált utakat jellemzően a helyszínek szezonális árai alapján becsülték; a februári multi-city jegyek egy része konkrétan ellenőrzött.',
  'A 4–7 milliós kombinációk tervezési alternatívák, nem dátumra ellenőrzött teljes ajánlatok.',
  'Poggyász, szigettranszfer, autóbérlés, szafari és beutazási díjak külön fizetendők lehetnek.',
  'A „Repjegy + szállás” árak nem tartalmazzák az étkezést és a helyi közlekedést; a „Teljes nyaralás” keretek igen.',
];

// ── ÚTI CÉLOK ──
const REGIONS = [
  { id: 'asia', name: 'Ázsia és Közel-Kelet' },
  { id: 'africa', name: 'Afrika' },
  { id: 'america', name: 'Karib-térség és Amerika' },
];

const DESTS = [
  {
    id: 'srilanka', region: 'asia', name: 'Sri Lanka',
    tagline: 'Elefántok, teaültetvények, hegyi vonatok és pálmafás déli part – sokféle élmény kis pénzből.',
    hero: 'Sri_Lanka,_Tea_plantations_near_Nuwara_Eliya,_Tea_estate.jpg',
    gallery: [
      ['Sigiriya_(141688197).jpeg', 'Sigiriya sziklaerőd'],
      ['The_Nine_Arches_Bridge.jpg', 'Kilencíves híd, Ella'],
      ['Unawatuna.jpg', 'Unawatuna, déli part'],
      ['Pinnawala_01.jpg', 'Elefántok, Pinnawala'],
      ['Udawalawe_National_Park_(Udawalawa_Reservoir).jpg', 'Udawalawe Nemzeti Park'],
      ['Galle_Fort.jpg', 'Galle erőd'],
    ],
    highlights: [
      'Elefántszafari Udawalawében – gyerekkel is jól kezelhető, rövid dzsipes program',
      'Vonatozás a teaültetvények között (Kandy – Ella), a Kilencíves híd',
      'Sigiriya sziklaerőd és a kulturális háromszög',
      'Déli part: Unawatuna, Mirissa – nyugodtabb, sekélyebb öblök',
      'Galle óvárosa, teknősök, friss gyümölcs és curry minden sarkon',
    ],
    plan: '2–3 szálláshely, természet és déli tengerpart. Kisgyerekkel kevés költözéssel.',
    price: 'srilanka', weather: ['29–32 °C', '28 °C'], comfort: ['Doha / Abu-Dzabi / Dubai', '12–14 óra', 3],
    budget: 'Sri Lanka', scores: 'srilanka',
    flights: [
      { label: 'Air Arabia, febr. 5–19.', price: 942355 },
      { label: 'Febr. 22. – márc. 8.', price: 802000, url: FL('VIE', 'CMB', '2027-02-22', '2027-03-08') },
      { label: 'Január 5–19.', price: 889000 },
      { label: 'Dec. 29. – jan. 12.', price: 1212000 },
    ],
    stays: [
      { name: 'Villa Gaetano Unawatuna', rating: '9,6', note: 'Medencés vendégház', price: '85 990 Ft / 7 éj', url: BK('lk/villa-gaetano', '2027-02-10', '2027-02-17') },
      { name: 'Villa Rumassala Luxury Chalets', rating: '9,3', note: 'Magasabb kategória', price: '400 018 Ft / 7 éj', url: BK('lk/villa-rumassala-luxury-chalets', '2027-02-10', '2027-02-17') },
    ],
    cautions: [],
    video: { id: '7MTAQ6QeR2k', title: 'Amazing Sri Lanka Family Travel 2026 – 8 napos útiterv', ch: 'Expert Local Traveller' },
    alt: { id: '_ZJQnJnMw9I', title: 'Sri Lanka with kids – a gyerekek top 5 programja', ch: 'Are we there yet?' },
  },
  {
    id: 'maldiv', region: 'asia', name: 'Maldív-szigetek',
    tagline: 'Türkiz lagúnák, homokpadok és a partról elérhető zátonyok – helyi szigeten megfizethetően.',
    hero: 'Sandbank._Eriyadu,_Maldives.jpg',
    gallery: [
      ['Dhoani_view_of_Ukulhas.jpg', 'Ukulhas hajóról'],
      ['Maafushi-Beach-Maldives.jpg', 'Maafushi strand'],
      ['Dhigurah.jpg', 'Dhigurah'],
      ['Similan_Dive_Center_-_great_whale_shark.jpg', 'Cetcápa (illusztráció)'],
      ['Malé.jpg', 'Malé, a főváros'],
    ],
    highlights: [
      'Snorkeling a házi zátonyon – teknősök, rájak, színes halak már sekély vízben',
      'Homokpad-kirándulás és delfinnéző hajóút',
      'Ukulhas: homokos part, helyi éttermek, nyugodt családi hangulat',
      'Dhigurah: hosszú homokpad, cetcápás kirándulások (drágább szállások)',
      'Maafushi: olcsóbb, több program – de turistásabb',
    ],
    plan: '1–2 éj Abu-Dzabi + egyetlen maldív sziget. Családdal Ukulhas az egyik legjobb választás.',
    price: 'maldiv', weather: ['29–31 °C', '28–29 °C'], comfort: ['Közvetlenül Bécsből', '9 óra', 4],
    budget: 'Maldív-szigetek', scores: 'maldiv',
    flights: [
      { label: 'Etihad, Bécs–Malé, febr. 10–24.', price: 640010, url: FL('VIE', 'MLE', '2027-02-10', '2027-02-24') },
      { label: 'Febr. 22. – márc. 8.', price: 799000 },
      { label: 'Január 5–19.', price: 745000 },
      { label: 'Dec. 29. – jan. 12.', price: 1110000 },
    ],
    stays: [
      { name: 'Paguro Villa – Ukulhas', rating: '9,0', price: '260 903 Ft / 6 éj', url: BK('mv/paguro-villa', '2027-02-17', '2027-02-23') },
      { name: 'Ostrov Beach – Ukulhas', rating: '8,9', price: '384 086 Ft / 6 éj', url: BK('mv/ostrov-beach', '2027-02-17', '2027-02-23') },
      { name: 'Reef Edge – Thulusdhoo', rating: '9,1', price: '528 905 Ft / 6 éj', url: BK('mv/reef-edge', '2027-02-17', '2027-02-23') },
      { name: 'Maamadi Boutique – Maafushi', rating: '8,4', price: '414 479 Ft / 12 éj', url: BK('mv/maamadi-boutique', '2027-02-11', '2027-02-23') },
      { name: 'Velana Beach Hotel – Maafushi', rating: '8,2', price: '914 448 Ft / 12 éj', url: BK('mv/velana-blu', '2027-02-11', '2027-02-23') },
    ],
    extra: 'Dhigurahon febr. 9–23. között csak három megfelelő találat volt, 1,33–1,96 M Ft-ért. Az Etihad stopoverprogramja megfelelő foglalásnál akár két ingyenes szállodai éjszakát ad Abu-Dzabiban (<a href="https://www.etihad.com/en/abu-dhabi/stopover" target="_blank" rel="noopener">részletek</a>); a stopoveres jegy ára külön ellenőrizendő.',
    cautions: ['Helyi szigeteken kijelölt fürdőruhás (bikini) strandok vannak.', 'Figyeljetek a hajótranszferek menetrendjére és a sziget egészségügyi ellátására.'],
    video: { id: 'D5kTCyrfwYo', title: 'Ukulhas – milyen valójában a helyi szigetélet', ch: 'Rossies Go Roaming' },
    alt: { id: '1oeaANBzT_M', title: 'Sri Lanka és a Maldív-szigetek két hét alatt', ch: 'life of r' },
  },
  {
    id: 'abudzabi', region: 'asia', name: 'Abu-Dzabi (stopover)',
    tagline: 'Kényelmes 1–2 éjszakás megálló a Maldív-szigetek vagy Sri Lanka felé – mecset, múzeumok, homokos part.',
    hero: 'Sheikh_Zayed_Mosque_view.jpg',
    gallery: [
      ['Sheikh_Zayed_Mosque_view.jpg', 'Sejk Zájed-mecset'],
      ['LouvreAD_exterior.jpg', 'Louvre Abu Dhabi'],
      ['Qasr_Al_Watan_in_March_2022_02.jpg', 'Qasr Al Watan palota'],
      ['Abu_Dhabi_Corniche_Beach.jpg', 'Corniche strand'],
      ['Yas_Marina_Circuit_+_Ferrari_World_-Abu_Dhabi.jpg', 'Yas-sziget'],
      ['Alley_in_Al_Ain_Oasis.JPG', 'Al Ain oázis'],
    ],
    highlights: [
      'A hosszú utat két emészthető repülésre bontja, rendes alvással',
      'Sejk Zájed-mecset – lenyűgöző, ingyenesen látogatható',
      'Yas-sziget: SeaWorld, vízipark, teamLab – gyerekbarát programok',
      'Corniche strand és a Louvre Abu Dhabi',
      'Etihad stopover: megfelelő foglalásnál akár 2 ingyenes hotelés éj',
    ],
    plan: '2 éj Abu-Dzabi, utána 11 éj egyetlen maldív szigeten (vagy Sri Lankán).',
    price: null, comfort: ['Közvetlen Etihad-járat', '~6 óra', 4],
    flights: [{ label: 'Etihad, Bécs–Malé retúr (stopover nélkül), febr. 10–24.', price: 640010, url: FL('VIE', 'MLE', '2027-02-10', '2027-02-24') }],
    stays: [],
    extra: 'Önálló árbecslés nem készült; a kombinációk árai: Abu-Dzabi + Maldív febr. <b>1,1 / 1,5 / 1,9 M Ft</b>, Abu-Dzabi + Sri Lanka febr. <b>1,2 / 1,5 / 1,9 M Ft</b> (A / B / C). <a href="https://www.etihad.com/en/abu-dhabi/stopover" target="_blank" rel="noopener">Etihad stopoverprogram</a>',
    cautions: ['A stopoverrel módosított repülőjegy ára külön ellenőrizendő.'],
    video: { id: 'AN7i-scsX4A', title: 'Abu Dhabi kisgyerekkel – Yas-sziget, SeaWorld, teamLab', ch: 'MasalaBox Travel' },
    alt: { id: 'OA4wD6MdOLI', title: '22 óra Abu-Dzabiban – Etihad stopover', ch: 'WherewegoingCL' },
  },
  {
    id: 'delafrika', region: 'africa', name: 'Dél-Afrika',
    tagline: 'Fokváros és a Garden Route: pingvinek, Table Mountain, lagúnák és erdők – szinte jetlag nélkül.',
    hero: 'Table_Mountain_DanieVDM.jpg',
    gallery: [
      ['Boulders_Beach_Suedafrika.jpg', 'Pingvinek, Boulders Beach'],
      ['Table_Mountain_DanieVDM.jpg', 'Table Mountain'],
      ['Goodhope2.jpg', 'Jóreménység-fok'],
      ['Hermanus_Old_Harbour.jpg', 'Hermanus'],
      ['Knysna_waterfront.jpg', 'Knysna'],
      ['Plettenbergbaai_beach.jpg', 'Plettenberg Bay'],
    ],
    highlights: [
      'Pingvinkolónia a Boulders Beachen – gyerekeknek felejthetetlen',
      'Felvonó a Table Mountainre, kilátás a városra és az óceánra',
      'Autós körút a Garden Route-on: Hermanus, Knysna, Plettenberg Bay',
      'Állatparkok és rezervátumok rövid kirándulásként',
      'Februárban nyár van, és csak 1 óra az időeltolódás',
    ],
    plan: 'Fokváros + Garden Route, autóval. Nem klasszikus strandnyaralás.',
    itinerary: [['Fokváros', 5, 'Table Mountain, pingvinek, óceán'], ['Hermanus', 2, 'Tengerpart, látványos tájak'], ['Knysna / Plettenberg Bay', 4, 'Erdők, lagúnák, állatvilág'], ['Fokváros környéke', 2, 'Pihenés, hazautazás']],
    costs: [['Repülőjegyek', '675 000 Ft'], ['Szállások', '450–850 e Ft'], ['Autó, biztosítás, üzemanyag', '180–300 e Ft'], ['Étkezés', '200–350 e Ft'], ['Programok', '100–200 e Ft'], ['Egyéb kiadások', '70–150 e Ft']],
    price: 'delafrika', weather: ['25–29 °C', '15–20 °C'], comfort: ['Frankfurt / Isztambul', '14–16 óra', 2],
    budget: 'Dél-Afrika', scores: 'delafrika',
    flights: [
      { label: 'Ethiopian Airlines, Bécs–Fokváros, febr. 9–23.', price: 674975, url: FL('VIE', 'CPT', '2027-02-09', '2027-02-23') },
      { label: 'Gyorsabb Lufthansa-konstrukció, febr. 9–23.', price: '~950 e', url: FL('VIE', 'CPT', '2027-02-09', '2027-02-23', 'FASTEST') },
      { label: 'Január 5–19.', price: 771000 },
      { label: 'Dec. 29. – jan. 12.', price: 1317000 },
    ],
    stays: [{ name: 'Broadway Boston, Fokváros', rating: '8,0', price: '441 061 Ft / 14 éj', url: BK('za/broadway-boston', '2027-02-09', '2027-02-23') }],
    extra: 'Egy ilyen körúton több különálló szállást érdemes foglalni.',
    cautions: ['A Fokváros környéki óceán hideg (15–20 °C) – nem korallzátonyos, meleg vizű nyaralás.', 'A biztonságos környékek kiválasztása és a közlekedés megtervezése fontosabb az átlagosnál.'],
    video: { id: 'Shw0HEMuq_k', title: 'Garden Route – 10 csúcspont autós körúton', ch: 'World Wild Hearts' },
    alt: { id: 'PhhYlTI51Gk', title: 'Fokváros gyerekekkel – a legjobb programok', ch: 'Travel Tips Group' },
  },
  {
    id: 'kenya', region: 'africa', name: 'Kenya (Diani Beach)',
    tagline: 'Fehér homokos indiai-óceáni part, opcionális rövid szafarival.',
    hero: 'Diani_Beach_Ukunda.jpg',
    gallery: [
      ['Diani_Beach_Ukunda.jpg', 'Diani Beach'],
      ['Elephants_at_shimba.jpg', 'Elefántok, Shimba Hills'],
      ['Shimoni_&_Wasini.jpg', 'Shimoni és Wasini-sziget'],
      ['Sunset_and_clouds_over_Maasai_Mara_savanna_landscape,_Kenya.jpg', 'Maasai Mara'],
      ['Kilimanjaro_from_Amboseli.jpg', 'Kilimandzsáró Amboseliből'],
    ],
    highlights: [
      'Diani Beach: hosszú, pálmás homokpart, meleg víz',
      'Shimba Hills – elefántok egy rövid napos kiránduláson',
      'Wasini-sziget: delfinnézés, snorkeling',
      'Opcionális 2–3 napos, privát, családbarát szafari',
      'Kombinálható Zanzibárral (Kenya + Zanzibár)',
    ],
    plan: 'Diani Beach + opcionális rövid szafari. Nairobi–Diani belföldi szakasz külön költség.',
    price: 'kenya', weather: ['30–33 °C', '28 °C'], comfort: ['Isztambul / Doha', '11–14 óra', 3],
    budget: 'Kenya + Diani Beach', scores: 'kenya',
    flights: [
      { label: 'Turkish Airlines, Bécs–Nairobi, febr. 9–23.', price: 656003, url: FL('VIE', 'NBO', '2027-02-09', '2027-02-23') },
      { label: 'Bécs–Nairobi–Zanzibár–Bécs (Kenya Airways)', price: 1182563, url: FLM([['VIE', 'NBO', '2027-02-09'], ['NBO', 'ZNZ', '2027-02-15'], ['ZNZ', 'VIE', '2027-02-23']]) },
    ],
    stays: [{ name: 'Jacaranda Indian Ocean Beach Resort', rating: '8,4', price: '687 927 Ft / 14 éj', url: BK('ke/jacaranda-indian-ocean-beach-resort', '2027-02-09', '2027-02-23') }],
    cautions: ['Malária: a hároméves gyermekkel történő utazást előzetesen utazásorvossal kell átbeszélni.', 'A szafarik életkori feltételeit külön ellenőrizni kell.'],
    video: { id: 'LZEwKqziy4E', title: 'Top 10 program Dianiban', ch: 'Adventure Singh' },
  },
  {
    id: 'tanzania', region: 'africa', name: 'Tanzánia (szafari)',
    tagline: 'Ngorongoro-kráter, Serengeti, Tarangire – a klasszikus kelet-afrikai szafari, utána Zanzibár.',
    hero: 'Ngorongoro-1001-2.jpg',
    gallery: [
      ['Ngorongoro-1001-2.jpg', 'Ngorongoro-kráter'],
      ['Serengeti-Landscape-2012.JPG', 'Serengeti'],
      ['Tarangine_(62).jpg', 'Tarangire Nemzeti Park'],
      ['Kilimanjaro_from_Amboseli.jpg', 'Kilimandzsáró'],
    ],
    highlights: [
      'Ngorongoro-kráter: rengeteg állat kis területen, rövid autózással',
      'Tarangire: elefántcsordák és baobabfák',
      'Serengeti – nagyobb kerettel, többnapos privát szafarival',
      'Utána pihenés Zanzibár északi partján',
      'Itt hoz a nagyobb keret a legtöbb pluszélményt',
    ],
    plan: 'Szafari + Zanzibár, ha az egészségügyi feltételek megfelelőek. Két hétre: 4 éj Tanzánia, 9 éj Zanzibár.',
    price: null, comfort: ['Doha / Isztambul', '12–15 óra', 2],
    flights: [],
    stays: [],
    extra: 'Tanzánia + Zanzibár februárban <b>1,8 / 2,2 / 2,9 M Ft</b> (repjegy + szállás, A / B / C) – a szafariprogram ára nélkül. Teljes nyaralásként, szafarival: Kenya/Tanzánia + szafari + Zanzibár <b>2,6–5,5 M Ft</b>; a privát, többnapos szafari a 4–5 M Ft-os sávban jön elő.',
    cautions: ['Malária: utazásorvosi konzultáció mindenképp szükséges.', 'Szafari kisgyerekkel: 2–3 napos, privát, családbarát program legyen, ne egyhetes terepjárós körút.', 'A szafarik életkori feltételeit ellenőrizni kell.'],
    video: { id: 'HdS4SnEfdGo', title: 'Tanzánia családi útiterv – Serengeti, Ngorongoro', ch: 'Wandering Wagars' },
  },
  {
    id: 'zanzibar', region: 'africa', name: 'Zanzibár',
    tagline: 'Egzotikus tengerpart, Stone Town fűszerillatú sikátorai és teknősök – opcionális szafarival.',
    hero: 'Kendwa_Beach_(Sunset_Kendwa_Hotel).JPG',
    gallery: [
      ['Kendwa_Beach_(Sunset_Kendwa_Hotel).JPG', 'Kendwa strand'],
      ['Original_4b713299-08fb-4d32-9299-6844e8a97a78_IMG_20211201_154556.jpg', 'Nungwi'],
      ['Zanzibar_sultan_palace.jpg', 'Stone Town'],
      ['(128)_-_Jozani_Chwaka_National_Park.jpg', 'Jozani-erdő'],
      ['Restaurant_in_Chunguu_Island,_Mjini_DC.jpg', 'Prison Island (Changuu)'],
    ],
    highlights: [
      'Nungwi és Kendwa: az árapály itt a legkevésbé zavaró – kisgyerekkel ez a legjobb rész',
      'Óriásteknősök a Prison Islanden',
      'Jozani-erdő vörös kolobuszmajmokkal',
      'Stone Town óvárosa és fűszertúra',
      'Dhow-hajós naplemente, snorkeling Mnemba környékén',
    ],
    plan: 'Nungwi vagy Kendwa, hosszabb pihenéssel.',
    price: 'zanzibar', weather: ['30–33 °C', '28–29 °C'], comfort: ['Dubai / Doha', '12–15 óra', 2],
    budget: 'Zanzibár', scores: 'zanzibar',
    flights: [
      { label: 'Febr. 22. – márc. 8. (több átszállás)', price: 867356, url: FL('VIE', 'ZNZ', '2027-02-22', '2027-03-08') },
      { label: 'Ethiopian, kényelmesebb, febr. vége', price: 980000 },
      { label: 'Qatar Airways, febr. 4–18.', price: 1060030 },
      { label: 'Január 5–19.', price: 1029000 },
      { label: 'Dec. 29. – jan. 12.', price: 1530000 },
    ],
    stays: [
      { name: 'Mnarani Beach Cottages', rating: '8,2', price: '942 448 Ft / 14 éj', url: BK('tz/mnarani-beach-cottages', '2027-02-09', '2027-02-23') },
      { name: 'Warere Beach', rating: '8,8', price: '697 764 Ft / 8 éj', url: BK('tz/warere-beach-house', '2027-02-15', '2027-02-23') },
    ],
    cautions: ['Malária: utazásorvossal előre átbeszélni.', 'Erős árapály – szálláshelyválasztásnál számít.'],
    video: { id: 'F7FDgT2182k', title: '15 dolog, amit Zanzibáron érdemes megnézni', ch: 'Travel Max' },
    alt: { id: 'tv09Lftn9rw', title: 'Kendwa és Nungwi – az északi strandok', ch: 'Being Bedingfield' },
  },
  {
    id: 'mexiko', region: 'america', name: 'Mexikó (Riviera Maya + Cozumel)',
    tagline: 'Karibi part, maja romok, cenoték és korallzátonyok – nem csak strand.',
    hero: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg',
    gallery: [
      ['Maya_ruins_at_Tulum_-_Palms_and_beach.jpg', 'Tulum maja romjai'],
      ['Playa_Norte,_Isla_Mujeres_QR_2020_01.jpg', 'Playa Norte, Isla Mujeres'],
      ['Cenote_Ik_Kil,_Yucatan,_Dec_2011_-_02.jpg', 'Cenote Ik Kil'],
      ['Arrecifes_de_Cozumel_National_Park.jpg', 'Cozumel zátonyai'],
      ['Chichen_Itza_3.jpg', 'Chichén Itzá'],
      ['Birds_eye_view_of_Isla_Mujeres_(4257542920).jpg', 'Isla Mujeres madártávlatból'],
    ],
    highlights: [
      'Isla Mujeres, Playa Norte: sekély, nyugodt víz – kisgyerekes strandolásra ideális',
      'Cozumel: a felnőttek snorkelingélménye, korallzátonyok',
      'Cenoték – kristálytiszta édesvizű barlangtavak',
      'Tulum és Chichén Itzá maja romjai',
      'Helyi ételek, dzsungel, egzotikus állatok',
    ],
    plan: 'Riviera Maya + Cozumel, vagy New Yorkkal kombinálva. 4 éj Riviera Maya, 5 éj Cozumel, 2–3 éj Isla Mujeres – de három szálláshelynél többel ne.',
    price: 'mexiko', weather: ['26–29 °C', '26–27 °C'], comfort: ['Zürich / Frankfurt', '14–16 óra', 2],
    budget: 'Mexikó + Cozumel', scores: 'mexiko',
    flights: [
      { label: 'Budapest–Cancún, Lufthansa / Air Canada, febr. 14–26. (több átszállás)', price: 1068783, url: FL('BUD', 'CUN', '2027-02-14', '2027-02-26') },
      { label: 'Lufthansa, kevesebb átszállással', price: 1407778 },
      { label: 'Bécs–Cancún, febr. 9–23.', price: 959000, url: FL('VIE', 'CUN', '2027-02-09', '2027-02-23') },
      { label: 'Január 5–19.', price: 1281000 },
      { label: 'December vége', price: 1666000 },
    ],
    stays: [
      { name: 'Solana Downtown, Cozumel', rating: '8,4', note: 'Apartman', price: '322 584 Ft / 14 éj', url: BK('mx/clean-and-cozy-apartments', '2027-02-09', '2027-02-23') },
      { name: 'Hotel Boutique Villas Segovia, Cozumel', rating: '8,8', price: '837 560 Ft / 14 éj', url: BK('mx/villas-segovia-boutique-amp-suites', '2027-02-09', '2027-02-23') },
    ],
    cautions: ['A tengeri áramlatokat minden helyszínen figyelembe kell venni.', 'Kisgyerekkel kevesebb átszállásra érdemes törekedni, még ha drágább is.'],
    video: { id: 'td3LON_dT8Y', title: 'Isla Mujeres, Cozumel és Holbox – őszinte vélemény', ch: 'For The Road' },
    alt: { id: '4kO4W8T8AEs', title: 'Isla Mujeres gyerekekkel – a legjobb programok', ch: 'The Fischer Fam' },
  },
  {
    id: 'costarica', region: 'america', name: 'Costa Rica',
    tagline: 'Dzsungel, vulkánok, lajhárok és tukánok, majd csendes-óceáni part.',
    hero: 'Arenal_volcano_(70785p)_(cropped).jpg',
    gallery: [
      ['Bradypus.jpg', 'Lajhár'],
      ['Arenal_volcano_(70785p)_(cropped).jpg', 'Arenal vulkán'],
      ['Keel-billed_toucan_(Ramphastos_sulfuratus_sulfuratus)_on_foxtail_palm_(Wodyetia_bifurcata)_Cayo.jpg', 'Tukán'],
      ['Monteverde_bosque.jpg', 'Monteverde köderdő'],
      ['Manuel_Antonio_beach,_Costa_Rica.jpg', 'Manuel Antonio strand'],
      ['Tortuguero_Nationalpark.jpg', 'Tortuguero'],
    ],
    highlights: [
      'Lajhárok, tukánok, majmok, leguánok – egy hároméves gyereknek is fantasztikus',
      'La Fortuna és az Arenal vulkán, meleg vizű források',
      'Monteverde függőhídjai a köderdőben',
      'Manuel Antonio: strand és nemzeti park egyben',
      'Februárban száraz évszak a csendes-óceáni oldalon',
    ],
    plan: 'Két fő bázis: dzsungel és tengerpart, USA nélkül. Javaslat: 4 éj La Fortuna, 3 éj Monteverde, 6 éj Manuel Antonio.',
    price: 'costarica', weather: ['29–34 °C', '28 °C'], comfort: ['Frankfurt / Párizs', '15–17 óra', 1],
    budget: 'Costa Rica', scores: 'costarica',
    flights: [
      { label: 'Air Canada, Bécs–San José, febr. 9–23.', price: 915535, url: FL('VIE', 'SJO', '2027-02-09', '2027-02-23') },
      { label: 'Gyorsabb Lufthansa-járatok, febr. 9–23.', price: 1348000, url: FL('VIE', 'SJO', '2027-02-09', '2027-02-23', 'FASTEST') },
      { label: 'Bécs–Miami–Costa Rica–Bécs (multi-city)', price: 1601434, url: FLM([['VIE', 'MIA', '2027-02-09'], ['MIA', 'SJO', '2027-02-13'], ['SJO', 'VIE', '2027-02-23']]) },
      { label: 'Január 5–19.', price: 1230000 },
      { label: 'December vége', price: 1467000 },
    ],
    stays: [
      { name: 'Casa Arenas', rating: '8,9', price: '659 687 Ft / 14 éj', url: BK('cr/anoranzas', '2027-02-09', '2027-02-23') },
      { name: 'El Faro Containers Beach Hotel', rating: '8,5', price: '1 058 938 Ft / 14 éj', url: BK('cr/el-faro-beach', '2027-02-09', '2027-02-23') },
    ],
    cautions: ['A természet a fő vonzerő, nem a lagúnás strandélmény.', 'Az autóbérlés és a fizetős nemzeti parki programok érezhetően megemelik a költséget.', 'A leghosszabb repülőút a listán (15–17 óra).'],
    video: { id: 'sFFb8eAzEAg', title: '7 csodás Costa Rica-i kaland kisgyerekekkel', ch: 'Where Is Briggs' },
    alt: { id: 'FnHGfTJPlB4', title: 'La Fortuna gyerekekkel – családi vlog', ch: 'A Mom Explores' },
  },
  {
    id: 'curacao', region: 'america', name: 'Curaçao',
    tagline: 'Gyönyörű öblök és partról elérhető snorkeling – a legjobb általános karibi választás.',
    hero: 'Grote_Knip_in_Curacao.jpg',
    gallery: [
      ['Grote_Knip_in_Curacao.jpg', 'Grote Knip'],
      ['Handelskade_in_Willemstad.jpg', 'Willemstad'],
      ['Playa_Lagun_beach_Curacao_(36561705961).jpg', 'Playa Lagun'],
      ['Cas_Abao.jpg', 'Cas Abao'],
      ['Playa_Porto_Mari_Curacao.jpg', 'Porto Mari'],
      ['American_Flamingos,_Curaçao_(4383389155).jpg', 'Flamingók'],
    ],
    highlights: [
      'Autóval minden nap másik öböl: Grote Knip, Playa Lagun, Cas Abao, Porto Mari',
      'Partról elérhető snorkeling – teknősök Playa Lagunnál',
      'Willemstad színes holland gyarmati házai (UNESCO)',
      'Flamingók a sólepárlóknál',
      'Nem kell resortba zárkózni: apartman + éttermek',
    ],
    plan: 'Önállóan vagy New Yorkkal. Autót bérelnék, és egyetlen jó apartmanból fedezném fel az öblöket.',
    price: 'curacao', weather: ['28–30 °C', '26–27 °C'], comfort: ['Amszterdam', '14–16 óra', 2],
    budget: 'Curaçao', scores: 'curacao',
    flights: [
      { label: 'KLM, Bécs–Curaçao, febr. 9–23.', price: 1330187, url: FL('VIE', 'CUR', '2027-02-09', '2027-02-23') },
      { label: 'New York + Curaçao multi-city', price: '1,63–1,66 M', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'CUR', '2027-02-16'], ['CUR', 'VIE', '2027-02-26']]) },
    ],
    stays: [
      { name: 'Mamaya Resort', rating: '9,0', note: 'febr. 10–19.', price: '320 665 Ft / 9 éj', url: BK('cw/mamaya-resort', '2027-02-10', '2027-02-19') },
      { name: 'Piscadera Harbour Village', rating: '8,3', note: 'febr. 16–26.', price: '670 417 Ft / 10 éj', url: BK('cw/piscadera-harbour-village', '2027-02-16', '2027-02-26') },
      { name: 'Piscadera Harbour Village', rating: '8,3', note: 'febr. 9–23.', price: '955 945 Ft / 14 éj', url: BK('cw/piscadera-harbour-village', '2027-02-09', '2027-02-23') },
    ],
    extra: 'Februárban 10 éjszakára 290 ezer Ft-tól, 19 találat mediánja 670 ezer Ft.',
    cautions: ['Meleg, de szeles lehet.'],
    video: { id: 'L84pdg7pHJE', title: 'Curaçao – a legjobb programok és strandok', ch: 'Follow Me Away' },
    alt: { id: 'HofUXptRaIY', title: 'Curaçao 21 legjobb strandja és snorkelhelye', ch: 'Jordan Outside' },
  },
  {
    id: 'dominika', region: 'america', name: 'Dominikai Közt. (Bayahibe)',
    tagline: 'Punta Cana helyett: kis halászfalu, karibi hangulat, Saona-sziget – kedvezőbb szállásárakkal.',
    hero: 'Saona_Island_December_2020.jpg',
    gallery: [
      ['Saona_Island_December_2020.jpg', 'Saona-sziget'],
      ['Dominican-Republic_-_Bayahibe_(16639402539).jpg', 'Bayahibe'],
      ['2023_-_Bayahíbe_-_09.jpg', 'Bayahibe kikötő'],
      ['Dominicana-Altos_de_Chavon.jpg', 'Altos de Chavón'],
    ],
    highlights: [
      'Saona-szigeti hajókirándulás, természetes medencék tengeri csillagokkal',
      'Snorkeling a Cotubanamá Nemzeti Parkban',
      'Dominicus Beach – nyugodt, homokos part',
      'Altos de Chavón művészfalu',
      'A legnagyobb előny: kedvezőbb szállásár Curaçaóhoz vagy Arubához képest',
    ],
    plan: 'New York + Bayahibe, ha fontos az ár-érték arány.',
    price: null, comfort: ['New Yorkon át (közvetlen NY–Punta Cana)', '—', 2],
    flights: [
      { label: 'New York + Punta Cana multi-city, febr. 12–26.', price: '1,27–1,68 M', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'PUJ', '2027-02-16'], ['PUJ', 'VIE', '2027-02-26']]) },
      { label: 'New York – Punta Cana egy irány, febr. 16. (kedd)', price: 229000 },
      { label: 'New York – Punta Cana egy irány, febr. 13. (szombat)', price: 663000 },
    ],
    stays: [{ name: 'Bela Villa Apartment IDA', rating: '8,4', price: '276 000 Ft / 10 éj', url: BK('do/bela-villa-apartment-ida-204', '2027-02-16', '2027-02-26') }],
    extra: 'Februárban 10 éjszakára 276–800 ezer Ft között számos jól értékelt szállás; 16 találat mediánja 604 ezer Ft. New York + Dominika febr.: <b>1,9 / 2,3 / 3,2 M Ft</b> (A / B / C).',
    cautions: [],
    video: { id: 'w6kP2sJKT-0', title: 'Bayahibe – a Dominikai Köztársaság legjobban őrzött titka', ch: 'Tab Sadiq' },
    alt: { id: 'UmLbGzsrjJg', title: 'Egy helyi mutatja a legjobb programokat', ch: 'IDP' },
  },
  {
    id: 'aruba', region: 'america', name: 'Aruba',
    tagline: 'Hosszú, fehér homokos strandok, sekély víz – kényelmes, de drágább.',
    hero: 'Palm-Beach-Aruba-2013.JPG',
    gallery: [
      ['Palm-Beach-Aruba-2013.JPG', 'Palm Beach'],
      ['Mangrove_tree_(Conocarpus_erectus)_at_Eagle_Beach,_Aruba_2019.jpg', 'Eagle Beach'],
      ['Arikok_National_Park.jpg', 'Arikok Nemzeti Park'],
      ['Sightings_in_Oranjestad.jpg', 'Oranjestad'],
    ],
    highlights: [
      'Eagle Beach és Palm Beach – a Karib-térség legszebb homokos strandjai között',
      'Sekély, nyugodt partszakaszok kisgyerekkel (pl. Baby Beach)',
      'Arikok Nemzeti Park sivatagos tájai',
      'Ritkán esik, megbízható idő',
    ],
    plan: 'Akkor válasszátok Curaçao helyett, ha a hosszú homokos strand és a szállodai kényelem fontosabb, mint az ár és a változatos snorkeling.',
    price: null, weather: ['28–30 °C', '26–27 °C'], comfort: ['New Yorkon át', '—', 2], scores: 'aruba',
    flights: [
      { label: 'New York + Aruba multi-city, febr. 12–26.', price: '1,63 M-tól', url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'AUA', '2027-02-16'], ['AUA', 'VIE', '2027-02-26']]) },
      { label: 'New York – Aruba egy irány, febr. 16. (kedd)', price: 312000, url: FLO('NYC.CITY', 'AUA', '2027-02-16', true, 'CHEAPEST') },
      { label: 'Curaçao – Aruba egy irány, közvetlen, 30 perc (febr. 18.)', price: 148000, url: FLO('CUR', 'AUA', '2027-02-18') },
      { label: 'Curaçao + Aruba multi-city, febr. 9–23.', price: 1373000, url: FLM([['VIE', 'CUR', '2027-02-09'], ['CUR', 'AUA', '2027-02-18'], ['AUA', 'VIE', '2027-02-23']]) },
      { label: 'New York – Aruba egy irány, febr. 13. (szombat)', price: 1057000 },
    ],
    stays: [],
    extra: 'Palm Beach–Eagle Beach környékén februárban 10 éjszakára 1,27 M Ft-tól; 20 találat mediánja 2,60 M Ft. A sziget belsejében olcsóbb apartmanok is lehetnek. New York + Aruba febr.: <b>3,1 / 4,1 / 5,4 M Ft</b>.',
    cautions: ['Jelentősen drágább Curaçaónál.', 'Szeles lehet.'],
    video: { id: 'vS83_2iBjP0', title: 'Aruba családi útmutató – gyerekbarát helyek', ch: 'Globetrotting Gang' },
  },
  {
    id: 'bonaire', region: 'america', name: 'Bonaire',
    tagline: 'A Karib-térség egyik legjobb víz alatti világa – kevésbé klasszikus homokos strandnyaralás.',
    hero: 'Kleine_Bonaire-Underwater_life(js).jpg',
    gallery: [
      ['Kleine_Bonaire-Underwater_life(js).jpg', 'Víz alatti élet, Klein Bonaire'],
      ['BONAIRE-kralendijk-hafen-2.jpg', 'Kralendijk'],
      ['GENERAL_VIEW_OF_THE_PARK_FROM_MALMOK_LIGHTHOUSE.jpg', 'Washington Slagbaai NP'],
    ],
    highlights: [
      'Partról elérhető korallzátonyok a sziget körül – tengeri nemzeti park',
      'Klein Bonaire lakatlan szigetecske, hajóval',
      'Flamingók, sólepárlók, Lac Bay mangrovéi',
      'Nyugodt, lassú tempó',
    ],
    plan: 'A snorkeling miatt érdekes alternatíva Curaçao mellett, de családi utazásnál nem tenném az első helyre.',
    price: null, scores: 'bonaire', flights: [], stays: [],
    extra: 'Konkrét dátumos ár nem készült; árszint: közepes–magas.',
    cautions: ['Kevésbé klasszikus homokos, kisgyerekes strand.'],
    video: { id: 'A_M-HgU1Gs4', title: 'Bonaire – top 10 program', ch: 'Experience Luxury Travel' },
    alt: { id: '9Gt6wk1Qiw8', title: 'Hol érdemes snorkelezni Bonaire-en', ch: 'Christine Lozada' },
  },
  {
    id: 'bahamak', region: 'america', name: 'Bahamák (Exuma)',
    tagline: 'Elképesztő vízszín, homokpadok, úszó malacok – Nassau helyett inkább Exuma.',
    hero: 'Tropic_of_Cancer,_Little_Exuma,_Bahamas.jpg',
    gallery: [
      ['Tropic_of_Cancer,_Little_Exuma,_Bahamas.jpg', 'Tropic of Cancer Beach, Exuma'],
      ['Vorobek_Bahamas_-_swimming_pigs.jpg', 'Úszó malacok, Exuma'],
      ['Nassau,_Bahamas_aerial_view_(cropped).jpg', 'Nassau'],
      ['Paradise_Island_2026-09-09.jpg', 'Paradise Island'],
    ],
    highlights: [
      'Exuma: türkizkék, sekély víz és fehér homok',
      'Pig Beach – az úszó malacok',
      'Homokpadok és hajós szigetbejárás',
      'Miamiból közvetlen járat Exumára',
    ],
    plan: 'Miami + Exuma, ha kifejezetten a Bahamák az álomúti célotok. Egyébként inkább Curaçao vagy Mexikó.',
    price: 'bahamak', weather: ['24–27 °C', '23–25 °C'], comfort: ['USA vagy Kanada', '15–18+ óra', 1],
    scores: 'bahamak',
    flights: [
      { label: 'Bécs – Miami – Nassau – Bécs, febr. 5–19.', price: 1487086, url: FLM([['VIE', 'MIA', '2027-02-05'], ['MIA', 'NAS', '2027-02-10'], ['NAS', 'VIE', '2027-02-19']]) },
      { label: 'Bécs – New York – Nassau – Bécs, febr. 12–26.', price: 1840000, url: FLM([['VIE', 'NYC.CITY', '2027-02-12'], ['NYC.CITY', 'NAS', '2027-02-16'], ['NAS', 'VIE', '2027-02-26']]) },
      { label: 'Miami – Exuma közvetlen, egy irány', price: 357000 },
      { label: 'New York – Nassau egy irány, febr. 16. (kedd)', price: 230000 },
    ],
    stays: [],
    extra: 'Exumán februárban 9 éjszakára 1,08–1,86 M Ft, mindössze három megfelelő találat. Nassauban a megfizethető kategória elsősorban apartmant jelent, nem tengerparti resortot.',
    cautions: ['Februárban a víz csak 23–25 °C, hidegfrontok előfordulhatnak.', 'Exuma drága, és kevés a szállás.', 'December végén Nassauban rendkívül szűk volt a kínálat.'],
    video: { id: 'KiLHeYE4AeE', title: 'Exuma – 15 legjobb program', ch: 'WorldFrame Expeditions' },
    alt: { id: '8g5_REMzURg', title: 'Családi utazás Exumára', ch: 'LittleMissTravelers' },
  },
  {
    id: 'turks', region: 'america', name: 'Turks és Caicos',
    tagline: 'Fantasztikus strandok és kristálytiszta víz – általában magas költségszint.',
    hero: 'Sunset_in_Grace_Bay,_Turks_and_Caicos_Islands.jpg',
    gallery: [
      ['Grace_bay,_Turks_and_Caicos_(44250116614).jpg', 'Grace Bay'],
      ['Sunset_in_Grace_Bay,_Turks_and_Caicos_Islands.jpg', 'Naplemente, Grace Bay'],
      ['Turtle_Cove_Providenciales_Beach.jpg', 'Providenciales'],
      ['Grand_Turk_from_the_air.jpg', 'Grand Turk'],
    ],
    highlights: [
      'Grace Bay – a világ egyik legszebbnek tartott strandja',
      'Sekély, nyugodt lagúnák',
      'Snorkeling a Coral Gardensnél',
    ],
    plan: 'Nem tenném az első helyre a családi utazásnál – nagyon magas az árszint.',
    price: null, flights: [], stays: [],
    extra: 'Konkrét dátumos ár nem készült; árszint: nagyon magas.',
    cautions: ['Nagyon magas költségszint.'],
    video: { id: 'vo2tizuKqVQ', title: 'Top 10 program Turks és Caicoson gyerekekkel', ch: 'DuBois Family Adventures' },
  },
  {
    id: 'miami', region: 'america', name: 'Miami + Florida Keys',
    tagline: 'Art Deco, pálmafás sugárutak, Everglades és autós út Key Westig – inkább kiindulópont, mint úti cél.',
    hero: 'Bahia_Honda_State_Park_(9189349800).jpg',
    gallery: [
      ['Ocean_drive_day_2009j.JPG', 'Ocean Drive, Miami Beach'],
      ['Sunset_over_the_River_of_Grass,_NPSphoto,_G.Gardner_(9255157507).jpg', 'Everglades'],
      ['Bahia_Honda_State_Park_(9189349800).jpg', 'Bahia Honda, Florida Keys'],
      ['Southernmost_point_buoy,_NE_view.jpg', 'Key West'],
    ],
    highlights: [
      'Everglades: légpárnás hajó, aligátorok',
      'Overseas Highway – autós út a szigeteken át Key Westig',
      'Miami Beach és az Art Deco negyed',
      'Közvetlen járatok Nassauba, Curaçaóra, Arubára, Bonaire-re, Cancúnba, Exumára',
    ],
    plan: '3–5 nap, utána Bahamák vagy más karibi sziget. Önálló, kéthetes nyaralásként nem ajánlott.',
    price: 'miami', weather: ['23–27 °C', '22–25 °C'], comfort: ['Zürich / Frankfurt', '13–15 óra', 2],
    budget: 'Miami + Florida Keys', scores: 'miami',
    flights: [
      { label: 'SAS, Bécs–Miami, febr. 5–17.', price: 652660, url: FL('VIE', 'MIA', '2027-02-05', '2027-02-17') },
      { label: 'Gyorsabb járat, febr. 5–17.', price: 913000, url: FL('VIE', 'MIA', '2027-02-05', '2027-02-17', 'FASTEST') },
      { label: 'Miami → Cancún, egy irány, közvetlen (febr. 13.)', price: 330000, url: FLO('MIA', 'CUN', '2027-02-13') },
      { label: 'Miami → Punta Cana, egy irány, közvetlen (febr. 16.)', price: 181000, url: FLO('MIA', 'PUJ', '2027-02-16') },
      { label: 'Miami → Nassau, egy irány, közvetlen (febr. 12.)', price: 127000, url: FLO('MIA', 'NAS', '2027-02-12') },
      { label: 'Január 5–19.', price: 860000 },
      { label: 'December vége', price: 870000 },
    ],
    stays: [],
    stayTable: [['Miami városa (5 éj)', '220–350 e Ft', '390–580 e Ft'], ['Miami Beach (5 éj)', '366–530 e Ft', '690–860 e Ft']],
    extra: 'Ha csak néhány napot töltenétek Miamiban, nem feltétlenül érdemes Miami Beach-i szállásért fizetni. Külön regionális jegyre 200–550 e Ft családi tartalékot érdemes számolni (nem ellenőrzött ár).',
    cautions: ['Télen a tengervíz 22–24 °C körüli, hidegfrontok is előfordulhatnak.', 'A szállás drága: hiába olcsóbb a repjegy, mint Sri Lankára, a szálláson akár 1 M Ft-tal többet költhettek.'],
    video: { id: 'FteWFKrcw2o', title: 'Miami és a Keys – floridai autós út gyerekekkel', ch: 'Katie Ellison' },
    alt: { id: 'aaDvZfFoE5o', title: 'Miamiból Key Westig – 17 megálló', ch: 'Through My Lens' },
  },
  {
    id: 'newyork', region: 'america', name: 'New York',
    tagline: '3–4 nap téli nagyváros – kiváló kiindulópont a Karib-térség felé.',
    hero: 'Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach,_New_York.jpg',
    gallery: [
      ['Front_view_of_Statue_of_Liberty_(cropped).jpg', 'Szabadság-szobor'],
      ['Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach,_New_York.jpg', 'Brooklyn híd'],
      ['New_york_times_square-terabass.jpg', 'Times Square'],
      ['USA-NYC-American_Museum_of_Natural_History.JPG', 'Természettudományi Múzeum'],
    ],
    highlights: [
      'Természettudományi Múzeum – dinoszauruszok, gyerekeknek csúcs',
      'Central Park, korcsolyapálya, állatkert',
      'Komp a Szabadság-szoborhoz',
      'Közvetlen Austrian-járat Bécsből, 9–10 óra',
      'Innen közvetlenül repülhettek a Karib-térségbe (Miamit kihagyva)',
    ],
    plan: '3–4 nap, utána Karib-térség. Két hétre télen nem ajánlott. Rugalmas hossz: a kedd–szerdai továbbrepülés akár félmillióval olcsóbb lehet.',
    price: 'newyork', weather: ['2–8 °C', '–'], comfort: ['Közvetlenül Bécsből', '9–10 óra', 4],
    flights: [
      { label: 'SAS, átszállásos, febr. 9–23.', price: 442854, url: FL('VIE', 'NYC.CITY', '2027-02-09', '2027-02-23') },
      { label: 'Austrian, közvetlen Bécsből, febr. 9–23.', price: 766000 },
      { label: 'British Airways Budapestről (1-1 átszállás), február', price: 713000 },
      { label: 'Közvetlen, jan. 5–19.', price: 988000 },
      { label: 'Közvetlen, dec. 29. – jan. 12.', price: 1099000 },
    ],
    stays: [
      { name: 'Fairfield Inn & Suites Manhattan Downtown East', rating: '8,2', price: '215 456 Ft / 4 éj', url: BK('us/suites-new-york-manhattan-downtown', '2027-02-09', '2027-02-13') },
      { name: 'Club Quarters Grand Central', rating: '8,7', price: '347 064 Ft / 4 éj', url: BK('us/club-quarters-grand-central', '2027-02-09', '2027-02-13') },
      { name: 'Home2 Suites by Hilton Times Square', rating: '8,2', price: '824 e Ft / 14 éj', url: BK('us/home2-suites-by-hilton-new-york-times-square', '2027-02-09', '2027-02-23') },
      { name: 'Hyatt Place New York Chelsea', rating: '8,2', price: '1 036 e Ft / 14 éj' },
      { name: 'Homewood Suites Midtown Manhattan', rating: '8,6', price: '1 077 e Ft / 14 éj' },
      { name: 'Club Quarters World Trade Center', rating: '8,5', price: '1 346 e Ft / 14 éj', url: BK('us/club-quarters-world-trade-center', '2027-02-09', '2027-02-23') },
      { name: 'The Muse New York', rating: '8,7', price: '1 550 e Ft / 14 éj' },
    ],
    nyStays: [
      ['December vége', '1,35–1,60 M', '1,65–2,10 M', '2,2–2,8 M', '1,93 M'],
      ['Január eleje', '0,70–0,95 M', '1,0–1,4 M', '1,5–1,8 M', '1,36 M'],
      ['Február közepe', '0,82–1,0 M', '1,05–1,4 M', '1,5–1,8 M', '1,34 M'],
      ['Február vége', '0,84–1,0 M', '1,05–1,4 M', '1,45–1,8 M', '1,36 M'],
    ],
    extra: '80 New York-i szállásajánlat összehasonlítása négy időszakra (8/10 felett, 14 éjszakára).',
    cautions: ['Téli hideg: nappal 2–8 °C.', 'A manhattani szállás drágább lehet, mint a karibi.'],
    video: { id: '3zf6iP8Y-Ng', title: 'New York gyerekekkel – téli családi vlog', ch: 'Bradley and Aubrie Bromlow' },
    alt: { id: 'BTbERChbGqI', title: 'New York gyerekekkel – 13 legjobb program egy helyitől', ch: 'John Polonis' },
  },
];
