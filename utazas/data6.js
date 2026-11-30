// 8. kutatás (2026-11-30): amerikai–karibi kombinációk konkrét ajánlatokkal
//  • feb16: febr. 16. – márc. 2., budapesti indulás, hosszú távú nyitott jegy egyben + közvetlen regionális járatok külön
//  • jan / dec: budapesti multi-city jegy + középkategóriás szállásmedián (becsült végösszeg, M Ft)
// Minden összeg a teljes családra (2 felnőtt + 1 gyerek, 3 év).
const OFFERS = (() => {
  const P = { MIA: 'Miami', NYC: 'Jersey City', CUN: 'Playa del Carmen', PUJ: 'Bayahibe', SJO: 'Manuel Antonio', CUR: 'Curaçao' };
  const NY = ['Residence Inn by Marriott Jersey City', 8.6, 276787];
  const WG3 = ['Wyndham Garden Miami Airport', 8.2, 214958];
  const WGm = ['Wyndham Garden Miami Airport', 8.2, 273082];
  const RDS11 = ['Hotel Riviera Del Sol', 8.4, 422317];
  const ESP = ['Esprit Caribbean Bayahibe', 8.8, 473912];
  const o = (dates, stops, lh, reg, stays, alt) => ({ dates, stops, lh, reg, stays: stays.map((s, i) => [...s, P[stops[i][0]]]), alt });
  const F16 = ['2027-02-16', '2027-03-02'];
  return {
    'MIA|CUN': { feb16: o(F16, [['MIA', 3], ['CUN', 11]], [961651, 'Swiss'], [['MIA', 'CUN', '2027-02-19', 194961, 'American Airlines, közvetlen, 08:40–10:46']], [WG3, RDS11]), jan: 2.64, dec: 2.83 },
    'NYC|CUN': { feb16: o(F16, [['NYC', 3], ['CUN', 11]], [1008872, 'Swiss'], [['NYC', 'CUN', '2027-02-19', 273924, 'American Airlines, közvetlen, 11:13–15:38']], [NY, RDS11]), jan: 2.63, dec: 3.18 },
    'NYC.MIA|CUN': { feb16: o(F16, [['NYC', 3], ['MIA', 3], ['CUN', 8]], [1008872, 'Swiss'], [['NYC', 'MIA', '2027-02-19', 225896, 'United, közvetlen, 10:09–13:31'], ['MIA', 'CUN', '2027-02-22', 194023, 'American, közvetlen, 13:05–15:12']], [NY, WGm, ['Hotel Riviera Del Sol', 8.4, 310776]]), jan: 2.82, dec: 3.39 },
    'MIA|PUJ': { feb16: o(F16, [['MIA', 3], ['PUJ', 11]], [1145172, 'Lufthansa'], [['MIA', 'PUJ', '2027-02-19', 144262, 'LATAM, közvetlen, 08:00–11:20']], [WG3, ESP], 'Olcsóbb szállással (Bela Villa Apartment, 8,4 – 301 384 Ft / 11 éj) kb. 1,81 M Ft.'), jan: 2.94, dec: 2.89 },
    'NYC|PUJ': { feb16: o(F16, [['NYC', 3], ['PUJ', 11]], [1127696, 'Swiss, Lufthansa'], [['NYC', 'PUJ', '2027-02-19', 189910, 'American, közvetlen, 12:00–16:58']], [NY, ESP]), jan: 2.36, dec: 3.12 },
    'NYC.MIA|PUJ': { feb16: o(F16, [['NYC', 3], ['MIA', 3], ['PUJ', 8]], [1127696, 'Swiss, Lufthansa'], [['NYC', 'MIA', '2027-02-19', 225896, 'United, közvetlen'], ['MIA', 'PUJ', '2027-02-22', 147227, 'Arajet, közvetlen, 17:53–21:29 (késő esti érkezés)']], [NY, WGm, ['Caribbean Escape Bayahibe', 9.0, 434007]], 'Kisgyerekkel inkább az American 12:15-ös Miami → Punta Cana járata (246 847 Ft) – így még este előtt Bayahibébe értek.'), jan: 2.97, dec: 3.32 },
    'MIA|SJO': { feb16: o(['2027-02-09', '2027-02-23'], [['MIA', 4], ['SJO', 10]], [928236, 'Lufthansa'], [['MIA', 'SJO', '2027-02-13', 285596, 'American Airlines, közvetlen (esti érkezés)']], [['Wyndham Garden Miami Airport', 8.2, 355233], ['Casas Guaney Manuel Antonio', 9.3, 574709]], 'Ennél a kombinációnál a febr. 9–23. időpont a kedvezőbb. Az esti érkezés miatt az első éjszakát érdemes San Joséban tölteni; a 10 napot 3–4 éj La Fortuna + 6–7 éj Manuel Antonio között lehet felosztani.'), jan: 2.95, dec: 3.39 },
    'NYC|SJO': { feb16: o(F16, [['NYC', 3], ['SJO', 11]], [1099445, 'Lufthansa'], [['NYC', 'SJO', '2027-02-19', 351134, 'United, közvetlen, 07:02–11:30']], [NY, ['Lovely Condo, Manuel Antonio (medencés)', 9.1, 595087]]), jan: 2.72, dec: 3.41 },
    'NYC.MIA|SJO': { feb16: o(F16, [['NYC', 3], ['MIA', 3], ['SJO', 8]], [1099445, 'Lufthansa'], [['NYC', 'MIA', '2027-02-19', 225896, 'United, közvetlen'], ['MIA', 'SJO', '2027-02-22', 225067, 'American, közvetlen, 12:18–14:31']], [NY, WGm, ['El Faro Containers Beach Hotel', 8.5, 605108]], 'Inkább 16–18 napra ajánlott: a két város után kevés idő marad Costa Ricára.'), jan: 3.26, dec: 4.19 },
    'MIA|CUR': { feb16: o(F16, [['MIA', 3], ['CUR', 11]], [1233699, 'multi-city'], [['MIA', 'CUR', '2027-02-19', 404251, 'American Airlines, közvetlen']], [WG3, ['Curadise Living', 8.9, 428412]]) },
    'NYC|CUR': { feb16: { estimate: 2.67 } },
    'NYC.MIA|CUR': { feb16: { estimate: 2.89 } },
  };
})();

// Végső rangsor (8. kutatás) – febr. 16. – márc. 2., konkrét ajánlatokkal
const FINAL_RANK = [
  ['NYC|CUN', 'A legjobb nagyvárosi + egzotikus kombináció: elég hosszú tengerparti pihenés, változatos programok.'],
  ['NYC.MIA|CUN', 'Mindhárom vágyott élmény belefér, a Miami-kitérő felára elfogadható.'],
  ['MIA|PUJ', 'A nyugodtabb, kisgyerekes nyaralásra optimalizált választás.'],
  ['MIA|CUR', 'Ha a snorkeling és a víz alatti élővilág a központi elem.'],
  ['MIA|SJO', 'Ha a tengerpart mellett az állatok, a dzsungel és a természet vonz leginkább (febr. 9–23.).'],
];

// Budapest, Bécs vagy London – egyben vett multi-city jegyek, február (e Ft, 3 fő; mindegyik Budapestre érkezik vissza)
const ORIGIN_MC = [
  ['New York + Miami + Dominika', 1545, 1452, 1335], ['New York + Miami + Mexikó', 1783, 1787, 1960], ['New York + Miami + Costa Rica', 1669, 2309, 1452],
  ['New York + Dominika', 1468, 1797, 1195], ['New York + Mexikó', 1694, 1472, 1749], ['New York + Costa Rica', 1565, 2076, 2144],
  ['Miami + Dominika', 1293, 1432, 1202], ['Miami + Costa Rica', 1384, 2119, 2093], ['Miami + Mexikó', 1498, 1550, 1858],
];
const LON_DETOUR2 = [
  ['Budapest → London, febr. 15., Ryanair (3 fő)', '31 479 Ft', FLO('BUD', 'LON.CITY', '2027-02-15', true, 'CHEAPEST')],
  ['Leonardo London Heathrow – 8,4, egy éj', '46 565 Ft', BKS('Leonardo Hotel London Heathrow', 'London', '2027-02-15', '2027-02-16')],
  ['Poggyász, reptéri közlekedés, tartalék (becslés)', '40–100 e Ft'],
];

// Decemberi és januári szállásreferenciák (városi 4 éj, tengerparti 10 éj, 3 fő)
const DECJAN_STAYS = [
  ['New Jersey', 'Courtyard Marriott Jersey City – 691 e Ft', 'Holiday Inn Express Jersey City – 308 e Ft'],
  ['Miami Springs', 'Ramada by Wyndham – 317 e Ft', 'Wyndham Garden – 280 e Ft'],
  ['Mexikó', 'Riviera Del Sol – 486 e Ft', 'Lilas del Mar – 410 e Ft'],
  ['Bayahibe', 'Paraiso Residence – 612 e Ft', 'Chic Bayahibe – 532 e Ft'],
  ['Costa Rica', 'Jungle Creek – 1 063 e Ft', 'El Faro – 756 e Ft'],
];

// A Bahamák és Aruba hátrébb sorolva (szállásár); a családi pontozás frissítése a motorban (builder.js EXP)
