/* Három út, egy döntés (#/harom) – 2026. dec. 19-i kutatás: konkrét Booking.com-keresések 3 főre (2 felnőtt + Oli). */
const H3 = (() => {
  const h = (n, r, p, x = '', g = '') => ({ n, r, p, x, g });
  const NEG = place => [h('Cinnamon Bungalow', '9,6', 12000, '', place), h('Optimum Residencies', '8,9', 18000, '', place), h('Regal Réseau', '', 33000, 'magasabb kategória', place)];
  return {
    kinds: { city: 'Város', nat: 'Természet', beach: 'Tengerpart', isl: 'Sziget', tr: 'Átmeneti éj' },
    routes: [
      { id: 'slm', name: 'Sri Lanka + Maldív', img: 'Dhoani_view_of_Ukulhas.jpg', tag: 'Elefántok, aztán trópusi sziget', vars: ['slm-bud', 'slm-vie'] },
      { id: 'bsl', name: 'Bangkok + Sri Lanka', img: 'Wat Arun 03-2012-01.JPG', tag: 'Nagyváros, szafari, öt éj strand', vars: ['bsl-vie', 'bsl-bud'] },
      { id: 'mcr', name: 'Miami + Costa Rica', img: 'Arenal_volcano_(70785p)_(cropped).jpg', tag: 'Lajhárok, vulkán, óceán', vars: ['mcr-bud'] },
    ],
    vars: {
      'slm-bud': {
        route: 'slm', from: 'Budapest', fromK: 'BUD', dates: 'febr. 12–26.', tiers: ['Kedvező', 'Kényelmes', 'Resortos'], rank: 1,
        sub: 'Sri Lanka 7 éj, utána 6 éj egy lakott maldív szigeten. Egyik célba sem kell visszarepülni.',
        fl: { tot: 1397000, link: () => FLM([['BUD', 'CMB', '2027-02-12'], ['CMB', 'MLE', '2027-02-19'], ['MLE', 'BUD', '2027-02-25']]),
          legs: [{ d: 'febr. 12.', f: 'Budapest', t: 'Colombo', dep: '09:20', arr: '02:45', p: 1, dur: 775, st: 1, via: 'Doha', al: 'Qatar Airways' },
            { d: 'febr. 19.', f: 'Colombo', t: 'Malé', dur: 90, st: 0, al: 'több közvetlen járat', ap: 1, x: 'Délelőtti vagy kora délutáni érkezés kell a hajó miatt.' },
            { d: 'febr. 25.', f: 'Malé', t: 'Budapest', dep: '21:05', arr: '06:25', p: 1, dur: 800, st: 1, via: 'Doha', al: 'Qatar Airways' }],
          note: 'A járatokat külön kerestük meg, és illenek a többvárosos ajánlathoz. Foglalás előtt nézzétek meg, hogy pontosan ezek vannak-e az ajánlatban.',
          alts: [['febr. 6–19.', 1652000], ['febr. 18. – márc. 3.', 1514000]] },
        stops: [
          { n: 'Negombo', k: 'tr', ci: '2027-02-12', co: '2027-02-14', x: 'A hajnali érkezés miatt már febr. 12-re foglaljátok.', opts: [h('Cinnamon Bungalow', '9,6', 24000), h('Optimum Residencies', '8,9', 35000), h('Regal Réseau', '', 65000)], tm: [0, 1, 1] },
          { n: 'Udawalawe', k: 'nat', ci: '2027-02-14', co: '2027-02-16', x: 'Szafari, elefántok', opts: [h('Kottawatta Village', '8,5', 17000, 'medence, szafaribázis'), h('Hantara Udawalawa', '9,3', 26000, 'medence, természetközeli'), h('Serene Retreat Udawalawe', '', 43000)], tm: [0, 1, 1] },
          { n: 'Unawatuna', k: 'beach', ci: '2027-02-16', co: '2027-02-18', x: 'Strand, Dalawella, Galle', opts: [h('Coral Palm Villa and Apartment', '9,4', 26000, 'medence'), h('Kirala House', '9,6', 42000, 'medence'), h('Oura Spirit', '', 104000)], tm: [0, 1, 1] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-18', co: '2027-02-19', x: 'Repülőtér közeli éj', opts: NEG('Negombo').map((o, i) => ({ ...o, p: [12000, 18000, 30000][i] })), tm: [0, 1, 1] },
          { n: 'Maldív-szigetek', k: 'isl', ci: '2027-02-19', co: '2027-02-25', x: 'Fürdés, sznorkel, szigeti élet', groups: ['Dhiffushi', 'Gulhi', 'Resortsziget'],
            opts: [h('Maldivine Stay Dhiffushi', '9,5', 147000, '', 'Dhiffushi'), h('Sky Beach Maldives', '9,1', 226000, 'medence', 'Dhiffushi'), h('Portia Hotel & Spa', '8,7', 283000, 'közvetlenül a parton', 'Dhiffushi'), h('Stone Beach Club', '9,2', 592000, '', 'Dhiffushi'),
              h('Pearlshine Retreat Maldives', '8,3', 193000, '', 'Gulhi'), h('Avyanna Gulhi Beach', '8,8', 278000, '', 'Gulhi'), h('Arrival Beach and Spa', '8,4', 330000, '', 'Gulhi'),
              h('Malahini Kuda Bandos', '8,4', 1202000, '', 'Resortsziget'), h('Cinnamon Dhonveli Maldives', '9,2', 1285000, '', 'Resortsziget'), h('Centara Mirage Lagoon Maldives', '9,0', 1848000, 'kifejezetten családoknak', 'Resortsziget')], tm: [0, 1, 7] },
        ],
        other: [[300, 450], [350, 500], [400, 700]],
        days: [['febr. 12.', 'fly', 'Indulás Budapestről délelőtt, hajnalban érkezés Colombóba'], ['febr. 13.', 'tr', 'Pihenőnap Negombóban'], ['febr. 14–16.', 'nat', 'Udawalawe: szafari, elefántok'], ['febr. 16–18.', 'beach', 'Unawatuna: strand, Dalawella, Galle'], ['febr. 18.', 'tr', 'Negombo, repülőtér közeli éj'], ['febr. 19–25.', 'isl', 'Maldív-szigetek, 6 éj: fürdés, sznorkel, szigeti élet'], ['febr. 25–26.', 'fly', 'Este indulás, reggel érkezés Budapestre']],
        warn: 'Ramadán: 2027-ben várhatóan febr. 8. körül kezdődik és március elejéig tart. Lakott szigeten egyes éttermek később nyithatnak, a hajómenetrend is változhat. Olyan szállást válasszatok, amely írásban megerősíti a napközbeni étkezést.',
      },
      'slm-vie': {
        route: 'slm', from: 'Bécs', fromK: 'VIE', dates: 'febr. 6–19.', tiers: ['Kedvező', 'Kényelmes'], rank: 4,
        sub: 'Minden repülés közvetlen: Bécs–Malé oda-vissza, közte Sri Lanka. Cserébe két átmeneti éj Hulhumalén, és csak 4 éj a szigeten.',
        fl: { tot: 1399444, tickets: [['Austrian Airlines, Bécs–Malé retúr', 1050554, () => FL('VIE', 'MLE', '2027-02-06', '2027-02-19')], ['Gulf Air, Malé–Colombo retúr', 348890, () => FL('MLE', 'CMB', '2027-02-08', '2027-02-14')]],
          legs: [{ d: 'febr. 6.', f: 'Bécs', t: 'Malé', dep: '19:50', arr: '08:45', p: 1, dur: 535, st: 0, al: 'Austrian Airlines' },
            { d: 'febr. 8.', f: 'Malé', t: 'Colombo', dep: '07:35', arr: '09:45', dur: 100, st: 0, al: 'Gulf Air' },
            { d: 'febr. 14.', f: 'Colombo', t: 'Malé', dep: '17:00', arr: '18:05', dur: 95, st: 0, al: 'Gulf Air' },
            { d: 'febr. 19.', f: 'Malé', t: 'Bécs', dep: '10:25', arr: '16:15', dur: 590, st: 0, al: 'Austrian Airlines' }],
          note: 'Két külön retúrjegy. A hazautazás reggelén Dhiffushiról 07:00-kor indul a repülőtéri hajó (pénteki menetrend) – ezt előre igazoltassátok vissza; tartaléknak az utolsó éj Hulhumalén is lehet.' },
        stops: [
          { n: 'Hulhumalé', k: 'tr', ci: '2027-02-07', co: '2027-02-08', x: 'Első pihenőnap a reptér mellett', opts: [h('Kedvező hulhumaléi szállás', '', 39500), h('h78 Iru', '', 58000)] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-08', co: '2027-02-09', x: 'Pihenés', opts: [h('Cinnamon Bungalow', '9,6', 12000), h('Optimum Residencies', '8,9', 17000)] },
          { n: 'Udawalawe', k: 'nat', ci: '2027-02-09', co: '2027-02-11', x: 'Szafari', opts: [h('Kottawatta Village', '8,5', 17000), h('Hantara Udawalawa', '9,3', 26000)] },
          { n: 'Unawatuna', k: 'beach', ci: '2027-02-11', co: '2027-02-14', x: 'Galle, strandolás', opts: [h('Coral Palm Villa and Apartment', '9,4', 39000), h('Kirala House', '9,6', 63000)] },
          { n: 'Hulhumalé', k: 'tr', ci: '2027-02-14', co: '2027-02-15', x: 'Átmeneti éj', opts: [h('Kedvező hulhumaléi szállás', '', 39500), h('h78 Iru', '', 58000)] },
          { n: 'Dhiffushi', k: 'isl', ci: '2027-02-15', co: '2027-02-19', x: 'Négy éj a trópusi szigeten', opts: [h('Maldivine Stay Dhiffushi', '9,5', 98000), h('Portia Hotel & Spa', '8,7', 190000, 'közvetlenül a parton')] },
        ],
        other: [[300, 450], [350, 500]],
        days: [['febr. 6.', 'fly', 'Este közvetlen járat Bécsből Maléba'], ['febr. 7.', 'tr', 'Érkezés reggel, pihenőnap Hulhumalén'], ['febr. 8.', 'tr', 'Reggel Colombóba, pihenés Negombóban'], ['febr. 9–11.', 'nat', 'Udawalawe: szafari'], ['febr. 11–14.', 'beach', 'Unawatuna: Galle, strandolás'], ['febr. 14.', 'tr', 'Délután vissza Maléba, éj Hulhumalén'], ['febr. 15–19.', 'isl', 'Dhiffushi, 4 éj'], ['febr. 19.', 'fly', 'Reggeli hajó, 10:25-kor közvetlen járat, 16:15 Bécs']],
        warn: 'Ramadán idején (febr. 8. körül kezdődik) a lakott szigeteken változhat az éttermek nyitvatartása és a hajómenetrend.',
      },
      'bsl-vie': {
        route: 'bsl', from: 'Bécs', fromK: 'VIE', dates: 'febr. 13–26.', tiers: ['Kedvező', 'Kényelmes', 'Prémium'], rank: 2,
        sub: 'Közvetlen éjszakai járat Bangkokba, onnan Sri Lanka, és haza egyetlen átszállással. Olcsóbb, mint a budapesti változat.',
        fl: { tot: 1406179, link: () => FLM([['VIE', 'BKK', '2027-02-13'], ['BKK', 'CMB', '2027-02-17'], ['CMB', 'VIE', '2027-02-26']]),
          legs: [{ d: 'febr. 13.', f: 'Bécs', t: 'Bangkok', dep: '20:15', arr: '12:20', p: 1, dur: 605, st: 0, al: 'Austrian Airlines' },
            { d: 'febr. 17.', f: 'Bangkok', t: 'Colombo', dur: 210, st: 0, al: 'SriLankan Airlines', ap: 1 },
            { d: 'febr. 26.', f: 'Colombo', t: 'Bécs', dep: '07:20', arr: '16:15', dur: 805, st: 1, al: 'SriLankan, Austrian' }],
          note: 'Egy jegyben, Austrian és SriLankan járatokkal, összesen egy átszállással. A pontos csatlakozást a foglalási oldalon nézzétek meg.' },
        stops: [
          { n: 'Bangkok', k: 'city', ci: '2027-02-14', co: '2027-02-17', x: 'Akvárium, parkok, folyami hajózás, Chinatown', opts: [h('The Quarter Saphankhwai by UHG', '8,7', 52000, 'medence; a febr. 7–10-i ár'), h('Park Inn by Radisson Bangkok Sukhumvit 13', '8,7', 81000, 'medence, központibb'), h('Chatrium Bangkok Riverside', '9,3', 213000, '5★, folyópart; a febr. 7–10-i ár')] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-17', co: '2027-02-18', x: 'Érkezés, pihenés', opts: NEG('Negombo'), tm: [0, 0, 2] },
          { n: 'Udawalawe', k: 'nat', ci: '2027-02-18', co: '2027-02-20', x: 'Szafari, Elephant Transit Home', opts: [h('Kottawatta Village', '8,5', 17000, 'medence, szafaribázis'), h('Hantara Udawalawa', '9,3', 26000, 'medence, természetközeli'), h('Dhalaya Resort Udawalawe', '8,9', 76000, 'medence, magasabb kategória')] },
          { n: 'Unawatuna', k: 'beach', ci: '2027-02-20', co: '2027-02-25', x: 'Dalawella, Galle, strandolás', opts: [h('Coral Palm Villa and Apartment', '9,4', 65000, 'medence'), h('Kirala House', '9,6', 106000, 'medence'), h('Beach Grove Villas', '9,2', 269000, 'medence, gyerekmedence')] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-25', co: '2027-02-26', x: 'Repülőtér közeli éj', opts: NEG('Negombo'), tm: [0, 0, 2] },
        ],
        other: [[250, 400], [300, 450], [350, 500]],
        days: [['febr. 13.', 'fly', 'Este közvetlen járat Bécsből'], ['febr. 14–17.', 'city', 'Bangkok: akvárium, parkok, folyami hajózás, Chinatown'], ['febr. 17.', 'tr', 'Repülés Colombóba, éj Negombóban'], ['febr. 18–20.', 'nat', 'Udawalawe: szafari, Elephant Transit Home'], ['febr. 20–25.', 'beach', 'Unawatuna: Dalawella, Galle, strandolás'], ['febr. 25.', 'tr', 'Negombo, repülőtér közeli éj'], ['febr. 26.', 'fly', 'Reggel indulás, délután Bécsben']],
        note: 'A kedvező és a prémium bangkoki szállás ára a febr. 7–10-i keresésből van.',
      },
      'bsl-bud': {
        route: 'bsl', from: 'Budapest', fromK: 'BUD', dates: 'febr. 6–19.', tiers: ['Kedvező', 'Kényelmes', 'Prémium'],
        sub: 'Emirates Dubajon át, Bangkok és Colombo között közvetlen SriLankan-járat. Hazafelé hajnali indulás.',
        fl: { tot: 1480000, link: () => FLM([['BUD', 'BKK', '2027-02-06'], ['BKK', 'CMB', '2027-02-10'], ['CMB', 'BUD', '2027-02-19']]),
          legs: [{ d: 'febr. 6.', f: 'Budapest', t: 'Bangkok', dep: '15:10', arr: '12:05', p: 1, dur: 895, st: 1, via: 'Dubaj', al: 'Emirates', x: 'éjszakai repülés' },
            { d: 'febr. 10.', f: 'Bangkok', t: 'Colombo', dep: '15:20', arr: '17:20', dur: 210, st: 0, al: 'SriLankan Airlines' },
            { d: 'febr. 19.', f: 'Colombo', t: 'Budapest', dep: '02:40', arr: '13:05', dur: 895, st: 1, via: 'Dubaj', al: 'Emirates', x: 'hajnali indulás' }],
          note: 'A három járatot külön ellenőriztük; azt nem, hogy pontosan ezek vannak-e az 1,48 milliós ajánlatban. Bécsből két retúrjeggyel (Austrian + SriLankan) 1 973 774 Ft lenne, és Sri Lanka után vissza kellene repülni Bangkokba – az nem éri meg.',
          alts: [['febr. 13–26.', 1579000], ['febr. 18. – márc. 3.', 1454000]] },
        stops: [
          { n: 'Bangkok', k: 'city', ci: '2027-02-07', co: '2027-02-10', x: 'Akvárium, parkok, folyami hajózás, Chinatown', opts: [h('The Quarter Saphankhwai by UHG', '8,7', 52000, 'medence'), h('Park Inn by Radisson Bangkok Sukhumvit 13', '8,7', 88000, 'medence, központibb'), h('Chatrium Bangkok Riverside', '9,3', 213000, '5★, folyópart')] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-10', co: '2027-02-11', x: 'Érkezés, pihenés', opts: NEG('Negombo') },
          { n: 'Udawalawe', k: 'nat', ci: '2027-02-11', co: '2027-02-13', x: 'Szafari, Elephant Transit Home', opts: [h('Kottawatta Village', '8,5', 17000, 'medence, szafaribázis'), h('Hantara Udawalawa', '9,3', 26000, 'medence, természetközeli'), h('Dhalaya Resort Udawalawe', '8,9', 76000, 'medence, magasabb kategória')] },
          { n: 'Unawatuna', k: 'beach', ci: '2027-02-13', co: '2027-02-18', x: 'Dalawella, Galle, strandolás', opts: [h('Coral Palm Villa and Apartment', '9,4', 65000, 'medence'), h('Kirala House', '9,6', 106000, 'medence'), h('Beach Grove Villas', '9,2', 269000, 'medence, gyerekmedence')] },
          { n: 'Negombo', k: 'tr', ci: '2027-02-18', co: '2027-02-19', x: 'Repülőtér közeli éj', opts: NEG('Negombo') },
        ],
        other: [[250, 400], [300, 450], [350, 500]],
        days: [['febr. 6.', 'fly', 'Délután indulás Budapestről, éjszakai repülés'], ['febr. 7–10.', 'city', 'Bangkok: akvárium, parkok, folyami hajózás, Chinatown'], ['febr. 10.', 'tr', 'Repülés Colombóba, éj Negombóban'], ['febr. 11–13.', 'nat', 'Udawalawe: szafari, Elephant Transit Home'], ['febr. 13–18.', 'beach', 'Unawatuna: Dalawella, Galle, strandolás'], ['febr. 18.', 'tr', 'Negombo, repülőtér közeli éj'], ['febr. 19.', 'fly', 'Hajnali indulás, délben Budapesten']],
      },
      'mcr-bud': {
        route: 'mcr', from: 'Budapest', fromK: 'BUD', dates: 'febr. 17. – márc. 3.', tiers: ['Kedvező', 'Kényelmes', 'Prémium'], rank: 3,
        sub: 'Két külön retúrjegy: Budapest–Miami és Miami–Costa Rica. Így sokkal olcsóbb, mint egy többvárosos jegy.',
        fl: { tot: 1165563, tickets: [['SWISS, Budapest–Miami retúr', 665857, () => FL('BUD', 'MIA', '2027-02-17', '2027-03-02')], ['Avianca, Miami–San José retúr', 499706, () => FL('MIA', 'SJO', '2027-02-20', '2027-03-01')]],
          legs: [{ d: 'febr. 17.', f: 'Budapest', t: 'Miami', dur: 820, st: 1, via: 'Zürich', al: 'SWISS', ap: 1 },
            { d: 'febr. 20.', f: 'Miami', t: 'San José', dep: '12:20', arr: '14:15', dur: 175, st: 0, al: 'Avianca' },
            { d: 'márc. 1.', f: 'San José', t: 'Miami', dep: '07:00', arr: '10:50', dur: 170, st: 0, al: 'Avianca' },
            { d: 'márc. 2.', f: 'Miami', t: 'Budapest', st: 1, via: 'Zürich', al: 'SWISS', x: 'a pontos menetidőt foglalás előtt nézzétek meg' }],
          note: 'A hosszú hazaút előtt egy egész éjszakát Miamiban töltötök, így nincs szoros átszállás a két jegy között. A SWISS-retúr mindkét irányának menetidejét foglalás előtt véglegesíteni kell.',
          alts: [['febr. 6–19., egy többvárosos jegyben', 2043000], ['febr. 13–26., egy jegyben', 2104000], ['febr. 17. – márc. 2., egy jegyben', 1932000]] },
        stops: [
          { n: 'Miami Beach', k: 'city', ci: '2027-02-17', co: '2027-02-20', x: 'South Beach, Everglades, Frost Science', opts: [h('Beach Place Hotel', '8,1', 179000, 'medence, North Beach'), h('Ocean Reef Suites', '8,4', 342000, 'South Beach'), h('Nassau Suite South Beach', '9,0', 624000, 'lakosztályos, medence')] },
          { n: 'La Fortuna', k: 'nat', ci: '2027-02-20', co: '2027-02-24', x: 'Arenal-vulkán, lajhárok, függőhidak, termálfürdő', opts: [h('Bungalow Batsù', '9,4', 108000), h('Hotel Arenal Country Inn', '8,5', 203000, 'medence'), h('Villa Aurora with Jacuzzi', '9,6', 331000)] },
          { n: 'Manuel Antonio', k: 'beach', ci: '2027-02-24', co: '2027-02-28', x: 'Nemzeti park, majmok, strand', opts: [h('Kalegio Lodge Apartments', '9,5', 150000), h('Hotel Plaza Yara', '9,5', 287000, 'medence'), h('Parador Nature Resort & Spa', '9,3', 607000, 'dzsungeles resort')] },
          { n: 'Alajuela', k: 'tr', ci: '2027-02-28', co: '2027-03-01', x: 'A korai repülő miatt a reptér mellett', opts: [h('Repülőtér közeli szállás', '', 27000, 'kedvező'), h('Repülőtér közeli szállás', '', 50000, 'kényelmes'), h('Repülőtér közeli szállás', '', 65000, 'prémium')], nolink: 1 },
          { n: 'Miami, reptér', k: 'tr', ci: '2027-03-01', co: '2027-03-02', x: 'Pihenés a hosszú repülés előtt', opts: [h('Reptéri hotel', '', 52000, 'kedvező'), h('Reptéri hotel', '', 73000, 'kényelmes'), h('Reptéri hotel', '', 81000, 'prémium')], nolink: 1 },
        ],
        alt: { label: 'Manuel Antonio helyett Papagayo-öböl (Liberia)', flAdd: 252601, from: 2, cut: 2,
          stop: { n: 'Papagayo-öböl', k: 'beach', ci: '2027-02-24', co: '2027-03-01', x: 'Rövidebb autóutak, Liberia repülőtere közel', opts: [h('Hermosa Paradise', '8,5', 232000), h('Anona Guesthouse', '9,1', 271000), h('Villas Sol Beach Resort', '8,3', 721000)] },
          note: 'Miami–Liberia közvetlen retúr: 752 307 Ft, kb. 253 ezer Ft-tal több a San José-inál, de rövidebbek a szárazföldi utak.' },
        other: [[400, 600], [450, 650], [600, 850]],
        days: [['febr. 17.', 'fly', 'Repülés Miamiba, egy átszállással, kb. 13 ó 40 p'], ['febr. 17–20.', 'city', 'Miami: South Beach, Everglades, Frost Science'], ['febr. 20–24.', 'nat', 'La Fortuna: Arenal-vulkán, lajhárok, függőhidak, termálfürdő'], ['febr. 24–28.', 'beach', 'Manuel Antonio: nemzeti park, majmok, strandolás'], ['febr. 28.', 'tr', 'Alajuela, reptér közeli éj'], ['márc. 1.', 'tr', 'Vissza Miamiba, pihenés'], ['márc. 2–3.', 'fly', 'Hazarepülés Budapestre']],
        warn: 'Mindhármótoknak kell ESTA. Costa Ricában bérautóra vagy privát transzferre, nemzeti parki belépőkre és az ázsiainál drágább étkezésre is számoljatok – ezek a táblázatban becslések.',
      },
    },
    rank: [['slm-bud', 'Kb. 2–2,2 M Ft', 'Rövidebb hosszú repülések, szafari és hat éj paradicsomi strand. A legjobb egyensúly.'], ['bsl-vie', 'Kb. 1,94–2,09 M Ft', 'Közvetlen indulás Bangkokba, utána hosszabb Sri Lanka-i strand. Ár-érték arányban kifejezetten jó.'], ['mcr-bud', 'Kb. 2,1–2,8 M Ft', 'A legnagyobb újdonság, meglepően jó repjegyárral. A szállás és a helyi költség viszont drágább.'], ['slm-vie', 'Kb. 1,94–2,31 M Ft', 'Minden járat közvetlen, de több átmeneti éj és rövidebb szigeti nyaralás.']],
    direct: [['Bangkok', 'van', 'kb. 10 óra'], ['Maldív-szigetek (Malé)', 'van', 'kb. 9 óra'], ['Colombo', 'nincs', 'átszállással'], ['Miami', 'nincs', 'átszállással']],
    sky: [['Budapest → Bangkok', 93929], ['Budapest → Colombo', 97819], ['Bangkok → Colombo, közvetlen', 46820], ['Colombo → Malé, közvetlen', 37692], ['Budapest → Miami', 120462]],
  };
})();

window.Harom = (() => {
  const VK = Object.keys(H3.vars);
  const S = Object.assign({ v: 'slm-bud', tier: 1, pick: {}, other: {}, budget: 2000000, alt: 0, grp: 'Dhiffushi' }, (() => { try { return JSON.parse(localStorage.getItem('harom') || '{}'); } catch { return {}; } })());
  if (!H3.vars[S.v]) S.v = 'slm-bud';
  const save = () => localStorage.setItem('harom', JSON.stringify(S));
  const ft = n => Math.round(n).toLocaleString('hu-HU') + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const hd = d => `${d.slice(5, 7) === '02' ? 'febr.' : 'márc.'} ${+d.slice(8)}.`;
  const dur = n => n == null ? '' : `${Math.floor(n / 60)} ó${n % 60 ? ' ' + String(n % 60).padStart(2, '0') + ' p' : ''}`;
  const BKS = (name, place, ci, co) => `https://www.booking.com/searchresults.hu.html?ss=${encodeURIComponent(name + ', ' + place)}&checkin=${ci}&checkout=${co}&group_adults=2&group_children=1&age=3&no_rooms=1&selected_currency=HUF`;
  const routeOf = v => H3.routes.find(r => r.id === H3.vars[v].route);
  const tierFor = (V, t = S.tier) => Math.min(t, V.tiers.length - 1);

  function stopsOf(v, alt = S.alt) {
    const V = H3.vars[v];
    if (!V.alt || !alt) return V.stops.map((s, i) => ({ s, key: i }));
    const out = V.stops.map((s, i) => ({ s, key: i })); out.splice(V.alt.from, V.alt.cut, { s: V.alt.stop, key: 'alt' });
    return out;
  }
  function calc(v, t = S.tier, own = true) {
    const V = H3.vars[v], tt = tierFor(V, t), alt = V.alt && S.alt && own;
    const stops = stopsOf(v, alt).map(({ s, key }) => {
      const def = (s.tm || [0, 1, 2])[tt] ?? Math.min(tt, s.opts.length - 1), pk = own ? (S.pick[v] || {})[key] : null;
      const i = pk != null && s.opts[pk] ? pk : Math.min(def, s.opts.length - 1);
      return { s, key, i, o: s.opts[i], n: nights(s.ci, s.co) };
    });
    const fl = V.fl.tot + (alt ? V.alt.flAdd : 0), stay = stops.reduce((n, x) => n + x.o.p, 0);
    const rng = V.other[tt], mid = (rng[0] + rng[1]) / 2 * 1000, other = own && S.other[v + tt] != null ? S.other[v + tt] : mid;
    return { V, tt, stops, fl, stay, other, rng, total: fl + stay + other, base: fl + stay, N: stops.reduce((n, x) => n + x.n, 0) };
  }

  function leg(l) {
    const w = l.dur ? Math.min(100, l.dur / 1200 * 100) : 0, cls = !l.dur ? 'na' : l.dur <= 840 ? 'ok' : l.dur <= 1080 ? 'mid' : 'bad';
    return `<div class="h3-leg"><div class="h3-ld"><b>${l.d}</b><span>${l.al}</span></div>
      <div class="h3-lr"><div class="h3-lp"><b>${l.dep || ''}</b><span>${l.f}</span></div><div class="h3-lline"><i></i><em>${l.st ? `${l.st} átszállás${l.via ? ' · ' + l.via : ''}` : 'közvetlen'}</em><span>✈</span></div><div class="h3-lp r"><b>${l.arr ? l.arr + (l.p ? '<sup>+1</sup>' : '') : ''}</b><span>${l.t}</span></div></div>
      <div class="h3-lm ${cls}"><b>${l.dur ? (l.ap ? 'kb. ' : '') + dur(l.dur) : '–'}</b><span class="h3-meter"><i style="width:${w}%"></i><s style="left:70%" title="14 óra"></s><s style="left:90%" title="18 óra"></s></span>${l.x ? `<span class="sub">${l.x}</span>` : ''}</div></div>`;
  }

  function render(main) {
    const V = H3.vars[S.v], R = routeOf(S.v), r = calc(S.v), tt = r.tt;
    const all = VK.map(v => ({ v, c: calc(v, S.tier, v === S.v) })), mxAll = Math.max(...all.map(x => x.c.total), S.budget) * 1.05;
    const kindBar = r.stops.map(x => `<span class="h3-k ${x.s.k}" style="flex:${x.n}"><b>${x.s.n}</b><em>${x.n} éj</em></span>`).join('');
    const minOf = rid => Math.min(...H3.routes.find(x => x.id === rid).vars.map(v => calc(v, 0, false).base));

    const T = H3T[R.id], place = (s, gs) => H3P[s.n === 'Maldív-szigetek' ? gs : s.n] || {};
    const gal = (imgs, alt) => imgs.length ? `<div class="h3-gal"><div class="h3-gt">${imgs.map((f, i) => `<img src="${IMG(f, 900)}" alt="${alt}" loading="lazy" decoding="async">`).join('')}</div>${imgs.length > 1 ? `<div class="h3-gd">${imgs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>` : '';
    main.innerHTML = `<div class="h3" style="--h3a:${T.a};--h3b:${T.b}">
      <div class="h3-hero">${H3.routes.map(x => `<span class="${x.id === R.id ? 'on' : ''}" style="background-image:url('${IMG(x.img, 1400)}')"></span>`).join('')}<div class="h3-hin"><div class="kicker">A legfontosabb kutatás · 2026. dec. 19.</div><h1>Három út, egy döntés</h1><p>Sri Lanka + Maldív, Bangkok + Sri Lanka vagy Miami + Costa Rica? Végigmegyünk rajta: hova mentek, mit láttok, hogyan repültök, hol alszotok, és mennyibe kerül.</p><a class="btn" href="#h3s1" data-jump="h3s1">Kezdjük →</a></div></div>

      <div class="h3-short"><span class="h3-medal">1</span><div><b>A rövid válasz:</b> Sri Lanka + Maldív-szigetek Budapestről, febr. 12–26., kb. 2–2,2 M Ft. Rövidebb hosszú repülések, szafari és hat éj trópusi strand. <a href="#" data-go="slm-bud">Ezt nézem meg →</a></div></div>

      <nav class="h3-steps" aria-label="Lépések">${[['h3s1', 'Útvonal'], ['h3s2', 'Repülés'], ['h3s3', 'Szállás'], ['h3s4', 'Végösszeg']].map(([id, n], i) => `<button data-jump="${id}"><i>${i + 1}</i><span>${n}</span></button>`).join('')}</nav>

      <section class="h3-sec" id="h3s1"><div class="h3-sh"><i>1</i><div><h2>Melyik út?</h2><p class="sub">Koppintsatok egy útra, alatta pedig válasszátok ki, honnan indultok.</p></div></div>
        <div class="h3-rs">${H3.routes.map(x => { const best = H3.rank.findIndex(k => H3.vars[k[0]].route === x.id); return `<button class="h3-r ${x.id === R.id ? 'on' : ''}" data-route="${x.id}" aria-pressed="${x.id === R.id}"><span class="h3-ri" style="background-image:url('${IMG(x.img, 700)}')">${best >= 0 ? `<em>${best + 1}. hely</em>` : ''}</span><span class="h3-rb"><b>${x.name}</b><span class="h3-pr">${H3T[x.id].promise}</span><span class="sub">repjegy + szállás ${m(minOf(x.id))}-tól</span></span></button>`; }).join('')}</div>
        <div class="h3-vs">${R.vars.map(v => { const X = H3.vars[v], c = calc(v, S.tier, v === S.v); return `<button class="h3-v ${v === S.v ? 'on' : ''}" data-var="${v}" aria-pressed="${v === S.v}"><b>${X.from}ből</b><span>${X.dates}${X.rank ? ` · ${X.rank}. hely` : ''}</span><span class="sub">repjegy ${m(X.fl.tot)}</span></button>`; }).join('')}</div>
        <div class="h3-route">
          <div class="h3-map" id="h3map" role="img" aria-label="${R.name} útvonala térképen"></div>
          <div class="h3-rt"><p class="h3-sub">${V.sub}</p>
            <ol class="h3-trail">${r.stops.map((x, i) => { const P = place(x.s, x.o.g); return `<li class="${x.s.k}"><i>${i + 1}</i><div><b>${x.s.n === 'Maldív-szigetek' ? x.o.g : x.s.n}</b> <span class="sub">${x.n} éj</span><span>${(P.hi || []).slice(0, 2).map(h => h[0] + ' ' + h[1]).join(' · ')}</span></div></li>`; }).join('')}</ol>
            <div class="h3-strip">${kindBar}</div></div>
        </div>
        ${T.moments.length ? `<div class="h3-mom">${T.moments.map(mo => `<figure><img src="${IMG(mo[0], 900)}" alt="" loading="lazy"><figcaption><b>${mo[1]}</b><span>${mo[2]}</span></figcaption></figure>`).join('')}</div>` : ''}
        ${T.video ? `<div class="h3-vid"><button class="h3-vp" data-yt="${T.video.id}" aria-label="Videó lejátszása: ${T.video.t}" style="background-image:url('https://i.ytimg.com/vi/${T.video.id}/hqdefault.jpg')"><span>▶</span></button><div class="h3-vt"><span class="h3-kd">Egy család már megcsinálta · videó</span><h3>${T.video.t}</h3><p>${T.video.x}</p><span class="sub">${T.video.who} · ${T.video.len} · ${T.video.lang} nyelvű · YouTube</span></div></div>` : ''}
        <div class="h3-cons"><b>Amit érdemes tudni</b><ul>${T.cons.map(c => `<li>${c}</li>`).join('')}</ul></div>
        <details class="more h3-days"><summary>Napról napra</summary><ol>${V.days.map(d => `<li class="${d[1]}"><b>${d[0]}</b><span>${d[2]}</span></li>`).join('')}</ol></details>
        <button class="btn ghost h3-next" data-jump="h3s2">Tovább: repülés ↓</button></section>

      <section class="h3-sec" id="h3s2"><div class="h3-sh"><i>2</i><div><h2>Így repültök</h2><p class="sub">A sáv a repülés és az átszállás teljes ideje. A jelek: 14 óra (ideális felső határ) és 18 óra (Olival kizárt).</p></div></div>
        <div class="h3-legs card">${V.fl.legs.map(leg).join('')}</div>
        <div class="h3-tix">${V.fl.tickets ? V.fl.tickets.map(t => `<a class="h3-t" href="${t[2]()}" target="_blank" rel="noopener"><span>${t[0]}</span><b>${ft(t[1])}</b></a>`).join('') : `<a class="h3-t" href="${V.fl.link()}" target="_blank" rel="noopener"><span>Mind egy jegyben, élő ár a Bookingon →</span><b>${ft(V.fl.tot)}</b></a>`}
          ${V.alt && S.alt ? `<span class="h3-t ghost"><span>Papagayo miatt: Miami–Liberia a San José helyett</span><b>+${ft(V.alt.flAdd)}</b></span>` : ''}
          <div class="h3-tt"><span>Összes repülőjegy, 3 főre</span><b>${ft(r.fl)}</b></div></div>
        ${V.fl.alts ? `<p class="h3-alts"><span class="sub">Más időpontok ugyanerre:</span> ${V.fl.alts.map(a => `<span class="chip">${a[0]} · ${m(a[1])}</span>`).join(' ')}</p>` : ''}
        <p class="note">${V.fl.note}</p>
        <button class="btn ghost h3-next" data-jump="h3s3">Tovább: szállás ↓</button></section>

      <section class="h3-sec" id="h3s3"><div class="h3-sh"><i>3</i><div><h2>Hol alszotok?</h2><p class="sub">Válasszatok szintet, vagy megállónként egy konkrét szállást. Minden ár a teljes tartózkodásra szól, hármótokra.</p></div></div>
        <div class="controls"><span class="ctl">Szint <div class="seg">${V.tiers.map((n, i) => `<button class="${tt === i ? 'on' : ''}" data-tier="${i}" aria-pressed="${tt === i}">${n}</button>`).join('')}</div></span>
          ${V.alt ? `<label class="h3-tg"><input type="checkbox" id="h3alt" ${S.alt ? 'checked' : ''}> ${V.alt.label}</label>` : ''}</div>
        ${V.alt && S.alt ? `<p class="note">${V.alt.note}</p>` : ''}
        <div class="h3-stops">${r.stops.map((x, si) => {
          const g = x.s.groups, gs = g ? x.o.g : null, list = x.s.opts.map((o, i) => ({ o, i })).filter(y => !g || y.o.g === gs);
          const P = place(x.s, gs), prev = si ? r.stops[si - 1].s.n : '_', tv = P.tv ? (P.tv[prev] || P.tv._) : '', nm = g ? gs : x.s.n, big = x.s.k !== 'tr';
          return `<div class="h3-st ${x.s.k} ${big ? 'big' : ''}">
            <div class="h3-pl">${gal(P.imgs || [], nm)}
              <div class="h3-pt"><div class="h3-sth"><div><span class="h3-kd">${H3.kinds[x.s.k]} · ${x.n} éj</span><h3>${nm}</h3><span class="sub">${hd(x.s.ci)} – ${hd(x.s.co)}</span></div><b class="num">${ft(x.o.p)}</b></div>
                ${P.lede ? `<p class="h3-lede">${P.lede}</p>` : ''}
                ${big && P.hi ? `<ul class="h3-hi">${P.hi.map(h => `<li><span>${h[0]}</span>${h[1]}</li>`).join('')}</ul>` : ''}
                ${P.oli ? `<p class="h3-oli"><b>Olinak:</b> ${P.oli}</p>` : ''}
                <div class="h3-meta">${P.air ? `<span>☀️ ${P.air} °C</span>` : ''}${P.sea ? `<span>🌊 víz ${P.sea} °C</span>` : ''}${tv ? `<span>🚗 ${tv}</span>` : ''}</div>
                ${P.warn ? `<p class="note">${P.warn}</p>` : ''}${x.s.x && !P.lede ? `<p class="sub">${x.s.x}</p>` : ''}</div></div>
            ${g ? `<div class="h3-gs"><span class="sub">Melyik sziget?</span>${g.map(n => `<button class="chip ${n === gs ? 'on' : ''}" data-grp="${n}" data-key="${x.key}">${n}</button>`).join('')}</div>` : ''}
            <div class="h3-os">${list.map(({ o, i }) => `<button class="h3-o ${i === x.i ? 'on' : ''}" data-pick="${x.key}" data-i="${i}" aria-pressed="${i === x.i}"><b>${o.n}</b><span>${[o.r && o.r + '/10', o.x].filter(Boolean).join(' · ')}</span><em>${ft(o.p)}</em></button>`).join('')}</div>
            ${x.s.nolink ? '' : `<a class="h3-bk" href="${BKS(x.o.n, (g ? (gs === 'Resortsziget' ? 'Maldives' : gs + ', Maldives') : x.s.n.replace(/,.*$/, '')), x.s.ci, x.s.co)}" target="_blank" rel="noopener">${x.o.n} a Bookingon →</a>`}</div>`;
        }).join('')}</div>
        ${V.note ? `<p class="note">${V.note}</p>` : ''}
        ${R.id === 'slm' ? `<details class="more"><summary>Maldív-szigetek: lakott sziget vagy resort?</summary><div class="az-isl"><div><b>Dhiffushi</b> – meglepően kedvező szállások. A Sky Beach (medence) és a Portia (közvetlenül a parton) közötti szintet néznénk elsőként.</div><div><b>Gulhi</b> – rövid a motorcsónakos transzfer: egy helyi szolgáltatónál hármótoknak kb. 80 USD irányonként.</div><div><b>Resortsziget</b> – egészen más költségvetés. A Centara Mirage kifejezetten családoknak készült. Az ellátást és a kötelező hajót külön kell nézni, az ár nem all inclusive.</div></div></details>` : ''}
        <button class="btn ghost h3-next" data-jump="h3s4">Tovább: végösszeg ↓</button></section>

      <section class="h3-sec" id="h3s4"><div class="h3-sh"><i>4</i><div><h2>Mennyi lesz összesen?</h2><p class="sub">${R.name}, ${V.from}ből, ${V.dates} · ${V.tiers[tt].toLowerCase()} szint</p></div></div>
        <div class="card h3-sum"><div class="h3-big"><span class="sub">Teljes becsült költség</span><b id="h3tot" class="num">${ft(r.total)}</b><span class="h3-verdict ${r.total <= S.budget ? 'ok' : 'over'}">${r.total <= S.budget ? `${ft(S.budget - r.total)} marad a keretből` : `${ft(r.total - S.budget)}-tal a kereten felül`}</span></div>
          <div class="h3-stack"><i class="fl" style="width:${r.fl / mxAll * 100}%"><span>Repjegy</span></i><i class="st" style="width:${r.stay / mxAll * 100}%"><span>Szállás</span></i><i class="ot" style="width:${r.other / mxAll * 100}%"><span>Egyéb</span></i><s style="left:${S.budget / mxAll * 100}%"><em>keret</em></s></div>
          <table class="az-sum"><tbody><tr><td><span class="h3-sw fl"></span>Repülőjegyek</td><td class="r">${ft(r.fl)}</td></tr><tr><td><span class="h3-sw st"></span>Szállások, ${r.N} éj</td><td class="r">${ft(r.stay)}</td></tr><tr><td><span class="h3-sw ot"></span>Egyéb: étkezés, transzfer, programok</td><td class="r">${ft(r.other)}</td></tr></tbody></table>
          <label class="az-sl"><span>Egyéb kiadások <span class="sub">(a kutatás sávja: ${r.rng[0]}–${r.rng[1]} ezer Ft)</span></span><input type="range" id="h3o" min="150000" max="1000000" step="10000" value="${r.other}"><b id="h3ov">${ft(r.other)}</b></label>
          <label class="az-sl"><span>Keret</span><input type="range" id="h3b" min="1500000" max="3500000" step="50000" value="${S.budget}"><b id="h3bv">${ft(S.budget)}</b></label></div>
        ${V.warn ? `<div class="warn">${V.warn}</div>` : ''}
        <h3 class="az-h3">Ugyanezen a szinten a többi út</h3>
        <div class="card h3-cmp">${[...all].sort((a, b) => a.c.total - b.c.total).map(({ v, c }) => { const X = H3.vars[v]; return `<button class="${v === S.v ? 'on' : ''}" data-var="${v}"><span>${routeOf(v).name} <span class="sub">${X.from}ből</span></span><span class="h3-cb"><i class="fl" style="width:${c.fl / mxAll * 100}%"></i><i class="st" style="width:${c.stay / mxAll * 100}%"></i><i class="ot" style="width:${c.other / mxAll * 100}%"></i><s style="left:${S.budget / mxAll * 100}%"></s></span><b>${m(c.total)}</b></button>`; }).join('')}
          <p class="note">A többi útnál a kutatás szállásai ezen a szinten és az egyéb kiadások sávjának közepe. A sáv: repjegy, szállás, egyéb; a vonal a keret.</p></div></section>

      <section class="h3-sec"><div class="h3-sh"><i>★</i><div><h2>A kutatás sorrendje</h2><p class="sub">Koppintsatok bármelyikre, és végigmegyünk rajta.</p></div></div>
        <div class="h3-pod">${H3.rank.map(([v, p, t], i) => `<button class="h3-pd ${v === S.v ? 'on' : ''}" data-go="${v}"><span class="h3-pi" style="background-image:url('${IMG(routeOf(v).img, 500)}')"><em>${i + 1}</em></span><b>${routeOf(v).name}</b><span class="sub">${H3.vars[v].from}ből · ${H3.vars[v].dates}</span><span class="h3-pp">${p}</span><span>${t}</span></button>`).join('')}</div>
        <div class="callout">A végső vélemény: Miami + Costa Ricát még ne engedjétek el – repjegyben sokkal közelebb van a másik kettőhöz, mint elsőre tűnt. Ha belefér, hogy kicsivel 2 millió fölé menjen, komoly versenyző. A legracionálisabb választás most mégis a febr. 12-i budapesti Sri Lanka + Maldív.</div></section>

      <section class="h3-sec">
        <details class="more"><summary>Bécs vagy Budapest?</summary><div class="tbl-wrap"><table><thead><tr><th>Bécsből</th><th>Közvetlen járat</th><th>Repülési idő</th></tr></thead><tbody>${H3.direct.map(x => `<tr><td>${x[0]}</td><td>${x[1] === 'van' ? '<b>van</b>' : 'nincs'}</td><td>${x[2]}</td></tr>`).join('')}</tbody></table></div><p class="note">Az Austrian téli menetrendjében Bangkok és Malé közvetlenül elérhető. A bécsi Malé-retúr érezhetően olcsóbb a bangkokinál, ezért érdemes Malét kiinduló- és végpontnak venni. Budapestről egy átszállással érdemes menni.</p></details>
        <details class="more"><summary>Miért két külön jegy Miamiba és Costa Ricába?</summary><p>A többvárosos Budapest–Miami–San José–Budapest jegyek 1,93–2,10 M Ft-ba kerültek. Két külön retúrral (SWISS Budapest–Miami és Avianca Miami–San José) 1,17 M Ft – közel 0,8 millióval kevesebb. A két jegy között egy egész éjszaka van Miamiban, így a késés sem veszélyes.</p></details>
        <details class="more"><summary>Mit mutatott a Skyscanner?</summary><div class="tbl-wrap" data-nopp><table><tbody>${H3.sky.map(x => `<tr><td>${x[0]}</td><td class="r">${ft(x[1])} / fő</td></tr>`).join('')}</tbody></table></div><p class="note">Havi legalacsonyabb egyirányú árak, tájékoztatásul. Nem mutatják biztosan az átszállás idejét, a poggyászt vagy az önálló átszállást, ezért a költségterv nem ezekből, hanem a konkrét, 3 főre szóló Booking-árakból számol.</p></details>
        <details class="more"><summary>Amit foglalás előtt ellenőrizni kell</summary><ul><li>A pontos utazási időket és hogy a többvárosos ajánlatban tényleg a fenti járatok vannak-e.</li><li>Feladott poggyász, Oli fekhelye a szobában, ellátás, transzferek, lemondási feltételek.</li><li>Az árak a dec. 19-i keresések pillanatnyi találatai. Több februári időablakot néztünk, de nem biztos, hogy ezek a hónap abszolút legolcsóbb kombinációi.</li><li>Az egyéb kiadások tervezési összegek, nem ajánlatok.</li></ul></details>
      </section>
      <p class="note">Repülés: két felnőtt és Oli, economy, febr. 2027, 14–15 nap. Bécsből közvetlen járat az első célig, Budapestről lehetőleg egy átszállás; egy utazási napon ideálisan legfeljebb 12–14 óra, 18–19 óra kizárt. A választások csak ezen az eszközön maradnak meg. A helyleírások és a februári hőfokok általános tájékoztatásul szolgálnak; képek: Wikimedia Commons (néhol egy szomszédos, hasonló helyről).</p></div>`;

    const redo = () => { save(); const y = scrollY; render(main); scrollTo(0, y); };
    const jump = id => { const e = main.querySelector('#' + id); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - 70, behavior: 'smooth' }); };
    main.querySelectorAll('[data-jump]').forEach(b => b.onclick = e => { e.preventDefault(); jump(b.dataset.jump); });
    main.querySelectorAll('[data-route]').forEach(b => b.onclick = () => { const x = H3.routes.find(r => r.id === b.dataset.route); if (x.id !== R.id) { S.v = x.vars[0]; S.alt = 0; redo(); } });
    main.querySelectorAll('[data-var]').forEach(b => b.onclick = () => { S.v = b.dataset.var; redo(); });
    main.querySelectorAll('[data-go]').forEach(b => b.onclick = e => { e.preventDefault(); S.v = b.dataset.go; S.alt = 0; redo(); jump('h3s1'); });
    main.querySelectorAll('[data-tier]').forEach(b => b.onclick = () => { S.tier = +b.dataset.tier; delete S.pick[S.v]; redo(); });
    main.querySelectorAll('[data-grp]').forEach(b => b.onclick = () => {
      const st = r.stops.find(x => String(x.key) === b.dataset.key), ids = st.s.opts.map((o, i) => ({ o, i })).filter(y => y.o.g === b.dataset.grp).sort((a, c) => a.o.p - c.o.p);
      (S.pick[S.v] = S.pick[S.v] || {})[b.dataset.key] = ids[Math.min(tt, ids.length - 1)].i; redo(); });
    // galériák: pöttyök követik a lapozást
    main.querySelectorAll('.h3-gal').forEach(g => { const t = g.querySelector('.h3-gt'), d = [...g.querySelectorAll('.h3-gd i')]; if (!d.length) return;
      t.addEventListener('scroll', () => { const k = Math.round(t.scrollLeft / t.clientWidth); d.forEach((e, i) => e.classList.toggle('on', i === k)); }, { passive: true });
      d.forEach((e, i) => e.onclick = () => t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' })); });
    main.querySelectorAll('[data-yt]').forEach(b => b.onclick = () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.className = 'h3-vf'; b.replaceWith(f); });
    drawMap(r, R);
    main.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { (S.pick[S.v] = S.pick[S.v] || {})[b.dataset.pick] = +b.dataset.i; redo(); });
    const alt = main.querySelector('#h3alt'); if (alt) alt.onchange = () => { S.alt = alt.checked ? 1 : 0; redo(); };
    [['h3o', v => { S.other[S.v + tt] = v; }], ['h3b', v => { S.budget = v; }]].forEach(([id, set]) => { const e = main.querySelector('#' + id); e.oninput = () => { main.querySelector('#' + id + 'v').textContent = ft(+e.value); }; e.onchange = () => { set(+e.value); redo(); }; });
    // lépésjelző: melyik szakasz látszik
    const steps = [...main.querySelectorAll('.h3-steps button')];
    if (window.IntersectionObserver) {
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) steps.forEach(b => b.classList.toggle('on', b.dataset.jump === en.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
      ['h3s1', 'h3s2', 'h3s3', 'h3s4'].forEach(id => io.observe(main.querySelector('#' + id)));
    }
    // végösszeg finom számlálása
    const tot = main.querySelector('#h3tot'), last = Harom._last;
    if (tot && last != null && last !== r.total && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3); tot.textContent = ft(last + (r.total - last) * e); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    Harom._last = r.total;
  }
  // térkép: megállók számozva, az útvonal kirajzolódik
  let map = null;
  function drawMap(r, R) {
    if (map) { map.remove(); map = null; }
    const el = document.getElementById('h3map'); if (!el || !window.L) return;
    const T = H3T[R.id], pts = r.stops.map(x => { const P = H3P[x.s.n === 'Maldív-szigetek' ? x.o.g : x.s.n]; return P && P.ll ? { ll: P.ll, c: P.c, k: x.s.k } : null; }).filter(Boolean);
    const uniq = []; pts.forEach(p => { if (!uniq.length || uniq[uniq.length - 1].ll.join() !== p.ll.join()) uniq.push(p); });
    map = L.map(el, { scrollWheelZoom: false, zoomControl: false, attributionControl: true, dragging: !L.Browser.mobile, tap: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 12, attribution: '© OpenStreetMap' }).addTo(map);
    map.fitBounds(L.latLngBounds(uniq.map(p => p.ll)), { padding: [36, 36] });
    const anim = !matchMedia('(prefers-reduced-motion: reduce)').matches, key = R.id + r.stops.map(x => x.s.n + x.o.g).join(), fresh = Harom._mk !== key; Harom._mk = key;
    const seen = new Set();
    uniq.forEach((p, i) => {
      if (i) { const a = uniq[i - 1], fly = a.c !== p.c, mid = [(a.ll[0] + p.ll[0]) / 2 + (fly ? Math.abs(a.ll[1] - p.ll[1]) * 0.18 : 0), (a.ll[1] + p.ll[1]) / 2];
        const line = L.polyline(fly ? [a.ll, mid, p.ll] : [a.ll, p.ll], { color: T.a, weight: fly ? 2.5 : 4, opacity: .9, dashArray: fly ? '2 8' : null, lineCap: 'round', smoothFactor: 1 }).addTo(map);
        const pe = line.getElement && line.getElement();
        if (pe && anim && fresh && !fly) { const len = pe.getTotalLength(); pe.style.strokeDasharray = len; pe.style.strokeDashoffset = len; pe.style.transition = `stroke-dashoffset .8s ease ${0.3 + i * 0.45}s`; requestAnimationFrame(() => requestAnimationFrame(() => { pe.style.strokeDashoffset = 0; })); }
        else if (pe && anim && fresh) { pe.style.opacity = 0; pe.style.transition = `opacity .6s ease ${0.3 + i * 0.45}s`; requestAnimationFrame(() => requestAnimationFrame(() => { pe.style.opacity = .9; })); }
      }
      const id = p.ll.join(); if (seen.has(id)) return; seen.add(id);
      const n = uniq.map((q, j) => q.ll.join() === id ? j + 1 : 0).filter(Boolean).join('·');
      L.marker(p.ll, { icon: L.divIcon({ className: 'h3-pin ' + p.k, html: `<span style="animation-delay:${fresh && anim ? 0.2 + i * 0.45 : 0}s">${n}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }) }).addTo(map);
    });
  }
  return { render, calc, _last: null };
})();
