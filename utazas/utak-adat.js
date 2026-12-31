/* Utak: úti cél + párosítás szerinti felépítés. A repjegyárak 2026. dec. 27-i Booking-keresések 3 főre (max. 1 átszállás, max. 18 óra irányonként), ha a chk mező mást nem mond.
   ad = egy felnőtt jegye (a Booking felnőttára); ahol nincs, az oldal a jegyár harmadával számol, „kb.” jelöléssel. */
const UT = (() => {
  const h = (n, r, p, x = '') => ({ n, r, p, x, g: '' }), N = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5), d = x => '2027-' + x;
  const L = (dd, f, t, dep, arr, dur, al, st = 0, via = '', p = 0, x = '') => ({ d: dd, f, t, dep, arr, dur, al, st, via, p, x });
  const direct = u => u.replace('&stops=1&duration=18', '&stops=0');
  const hd = x => `${x.slice(5, 7) === '02' ? 'febr.' : 'márc.'} ${+x.slice(8)}.`;
  // szállás: a kutatás ára az eredeti éjszakaszámra, arányosítva az új dátumokra
  const mk = (n, k, base, list, x, nolink) => (ci, co) => ({ n, k, x, ci: d(ci), co: d(co), nolink, opts: list.map(o => h(o[0], o[1], base === N(d(ci), d(co)) ? o[2] : Math.round(o[2] / base * N(d(ci), d(co)) / 1000) * 1000, o[3])) });
  const NEG = mk('Negombo', 'tr', 1, [['Cinnamon Bungalow', '9,6', 12000], ['Optimum Residencies', '8,9', 18000], ['Regal Réseau', '', 33000, 'magasabb kategória']], 'Pihenés a repülés körül');
  const UDA = mk('Udawalawe', 'nat', 2, [['Kottawatta Village', '8,5', 17000, 'medence, szafaribázis'], ['Hantara Udawalawa', '9,3', 26000, 'medence, természetközeli'], ['Dhalaya Resort Udawalawe', '8,9', 76000, 'medence, magasabb kategória']], 'Szafari');
  const UNA = mk('Unawatuna', 'beach', 5, [['Coral Palm Villa and Apartment', '9,4', 65000, 'medence'], ['Kirala House', '9,6', 106000, 'medence'], ['Beach Grove Villas', '9,2', 269000, 'medence, gyerekmedence']], 'Strand');
  const BKK = mk('Bangkok', 'city', 3, [['The Quarter Saphankhwai by UHG', '8,7', 52000, 'medence'], ['Park Inn by Radisson Bangkok Sukhumvit 13', '8,7', 81000, 'medence, központibb'], ['Chatrium Bangkok Riverside', '9,3', 213000, '5★, folyópart']], 'Nagyváros');
  const DHI = mk('Dhiffushi', 'isl', 6, [['Maldivine Stay Dhiffushi', '9,5', 147462], ['Sky Beach Maldives', '9,1', 226507, 'medence'], ['Portia Hotel & Spa', '8,7', 283958, 'közvetlenül a parton']], 'Sziget');
  const PQC = mk('Phu Quoc', 'beach', 9, [['Ann Hotel & Spa, Khem Beach', '8,2', 179313], ['Lahana Resort & Spa', '9,4', 432455, 'medence, gyerekklub; nem a parton'], ['Crowne Plaza Phu Quoc Starbay', '9,2', 756982, '5★, gyerekklub, játszótér']], 'Strand');
  const HOI = mk('Hoi An', 'city', 3, [['Wyndham Garden Hoi An', '9,0', 55693], ['Hoi An Beach Resort', '9,0', 83330, 'medence, játszótér, partszakasz'], ['Palm Garden Beach Resort & Spa', '9,3', 159589, '5★, családi resort']], 'Óváros');
  const APT = mk('Bangkok, reptér', 'tr', 1, [['Reptéri hotel', '', 30000, 'becsült ár'], ['Reptéri hotel', '', 30000, 'becsült ár'], ['Reptéri hotel', '', 45000, 'becsült ár']], '', 1);
  const V = H3.vars, T3 = ['Kedvező', 'Kényelmes', 'Prémium'];
  const EST = 'A szállásárak egy része becslés: a decemberi keresések éjszakánkénti árából számoltuk ezekre a napokra. A pontos árat a Booking-link mutatja.';
  const txt = { Negombo: 'Negombo, pihenés a reptér közelében', Udawalawe: 'Udawalawe: szafari, elefántkölykök', Unawatuna: 'Unawatuna: strand, Dalawella, Galle', Bangkok: 'Bangkok: akvárium, parkok, folyami hajózás', Dhiffushi: 'Dhiffushi: fürdés, sznorkel, szigeti élet', 'Phu Quoc': 'Phu Quoc: strand, állatpark, felvonó a tenger fölött', 'Hoi An': 'Hoi An: lampionos óváros, tengerpart', 'Bangkok, reptér': 'Bangkok, reptér közeli éj' };
  const add = (id, o) => { V[id] = { extra: 1, tiers: T3, note: EST, ...o, days: [[o.fl.legs[0].d, 'fly', o.first], ...o.stops.map(s => [N(s.ci, s.co) > 1 ? (s.ci.slice(5, 7) === s.co.slice(5, 7) ? `${hd(s.ci).slice(0, -1)}–${+s.co.slice(8)}.` : `${hd(s.ci)} – ${hd(s.co)}`) : hd(s.ci), s.k, txt[s.n]]), [o.fl.legs[o.fl.legs.length - 1].d, 'fly', o.last]] }; };

  // ── Sri Lanka önmagában ──
  add('sl-bud', { from: 'Budapest', dates: 'febr. 5–19.', who: 'Qatar Airways', sub: 'Egy ország, kevés költözés: szafari, aztán nyolc éj ugyanazon a déli parton.', other: [[250, 400], [300, 450], [400, 600]],
    fl: { tot: 1196687, ad: 418296, link: () => FL('BUD', 'CMB', d('02-05'), d('02-18')), legs: [L('febr. 5.', 'Budapest', 'Colombo', '09:20', '02:45', 775, 'Qatar Airways', 1, 'Doha', 1), L('febr. 18.', 'Colombo', 'Budapest', '19:30', '06:25', 925, 'Qatar Airways', 1, 'Doha', 1, 'éjszakai repülés')], note: 'Egy retúrjegy. A hajnali érkezés miatt a negombói szállást már febr. 5-re foglaljátok.' },
    stops: [NEG('02-05', '02-07'), UDA('02-07', '02-09'), UNA('02-09', '02-17'), NEG('02-17', '02-18')], first: 'Indulás délelőtt, hajnalban érkezés Colombóba', last: 'Este indulás, másnap reggel Budapesten' });
  add('sl-vie', { from: 'Bécs', dates: 'febr. 8–22.', who: 'Emirates', sub: 'Egy ország, kevés költözés: szafari, aztán kilenc éj ugyanazon a déli parton.', other: [[250, 400], [300, 450], [400, 600]],
    fl: { tot: 967410, ad: 337720, link: () => FL('VIE', 'CMB', d('02-08'), d('02-22')), legs: [L('febr. 8.', 'Bécs', 'Colombo', '14:55', '08:15', 770, 'Emirates', 1, 'Dubaj', 1), L('febr. 22.', 'Colombo', 'Bécs', '02:40', '12:25', 855, 'Emirates', 1, 'Dubaj', 0, 'hajnali indulás')], note: 'Egy retúrjegy, a legolcsóbb repjegy az összes út közül.' },
    stops: [NEG('02-09', '02-10'), UDA('02-10', '02-12'), UNA('02-12', '02-21'), NEG('02-21', '02-22')], first: 'Délután indulás Bécsből, éjszakai repülés', last: 'Hajnali indulás, délben Bécsben' });

  // ── Sri Lanka + Maldív: friss árak ──
  Object.assign(V['slm-bud'], { who: 'Qatar Airways + SriLankan' });
  Object.assign(V['slm-bud'].fl, { tot: 1399613, ad: 486404, note: 'Mind a három repülés egy jegyben. Ugyanezen az áron van este 18:50-es járat is Maléba, de a szigeti hajó miatt a reggeli a jobb.' });
  Object.assign(V['slm-bud'].fl.legs[0], { arr: '01:55', dur: 725 }); V['slm-bud'].chk = '2026-12-31';
  V['slm-bud'].fl.legs[1] = L('febr. 19.', 'Colombo', 'Malé', '07:20', '08:15', 85, 'SriLankan Airlines', 0, '', 0, 'korai kelés');
  Object.assign(V['slm-vie'], { who: 'Austrian + Gulf Air' });
  Object.assign(V['slm-vie'].fl, { tot: 1396549 }); V['slm-vie'].fl.tickets[0].splice(1, 1, 1049547); V['slm-vie'].fl.tickets[0].push(359641); V['slm-vie'].fl.tickets[1].splice(1, 1, 347002); V['slm-vie'].fl.tickets[1].push(119201);

  // ── Bangkok + Sri Lanka: friss árak ──
  Object.assign(V['bsl-vie'], { who: 'Air Arabia + SriLankan', sub: 'Éjszakai járat Bangkokba egy átszállással, onnan közvetlenül Sri Lankára. Két külön jeggyel ez a legolcsóbb.' });
  V['bsl-vie'].fl = { tot: 1432080, tickets: [['Air Arabia, Bécs–Bangkok és Colombo–Bécs', 1187453, () => FLM([['VIE', 'BKK', d('02-13')], ['CMB', 'VIE', d('02-26')]]), 395818], ['SriLankan, Bangkok–Colombo', 244627, () => FLO('BKK', 'CMB', d('02-17')), 85076]],
    legs: [L('febr. 13.', 'Bécs', 'Bangkok', '22:10', '17:05', 775, 'Air Arabia', 1, 'Sardzsa', 1, 'éjszakai repülés'), L('febr. 17.', 'Bangkok', 'Colombo', '08:10', '10:10', 210, 'SriLankan Airlines'), L('febr. 26.', 'Colombo', 'Bécs', '02:40', '11:20', 790, 'Air Arabia', 1, 'Sardzsa', 0, 'hajnali indulás')],
    note: 'Az Air Arabia fapados: poggyász és étkezés felárral. Egy jegyben, Emirates-szel 1 588 923 Ft. Az Austrian közvetlen bangkoki járatával dec. 19-én 1 406 179 Ft volt; dec. 27-én már nem szerepelt a legolcsóbbak között.' };
  V['bsl-vie'].days[0][2] = 'Késő este indulás Bécsből, egy átszállás'; V['bsl-vie'].days[6][2] = 'Hajnalban indulás, délelőtt Bécsben';
  Object.assign(V['bsl-bud'], { who: 'Emirates + SriLankan', sub: 'Emirates Dubajon át, Bangkok és Colombo között közvetlen SriLankan-járat. Minden repülés napközben indul.' });
  Object.assign(V['bsl-bud'].fl, { tot: 1664088, ad: 586896, note: 'Mind a három repülés egy jegyben. Dec. 19-én még 1,48 M Ft volt, azóta drágult. Az alábbi másik időpontok ára még dec. 19-i.' });
  V['bsl-bud'].fl.legs[2] = L('febr. 19.', 'Colombo', 'Budapest', '09:55', '21:20', 955, 'Emirates', 1, 'Dubaj');
  V['bsl-bud'].days[6][2] = 'Délelőtt indulás, este Budapesten';

  // ── Bangkok + Sri Lanka + Maldív ──
  const tri = (from, k, tot, ad, out, back, o) => add('tri-' + k, { from, dates: 'febr. 9–24.', who: 'Emirates + SriLankan + VietJet', other: [[450, 600], [550, 700], [650, 850]],
    sub: 'Három éj nagyváros, öt éj a déli parton, hat éj a szigeten. Három ország, mégis csak három szállás.',
    fl: { tot: tot + 376323 + 233326, tickets: [[`Emirates, ${from}–Bangkok és Malé–${from}`, tot, () => FLM([[o, 'BKK', d('02-09')], ['MLE', o, d('02-24')]]), ad], ['SriLankan, Bangkok–Colombo', 376323, () => FLO('BKK', 'CMB', d('02-13')), 132175], ['VietJet, Colombo–Malé', 233326, () => FLO('CMB', 'MLE', d('02-18')), 77776]],
      legs: [out, L('febr. 13.', 'Bangkok', 'Colombo', '08:10', '10:10', 210, 'SriLankan Airlines'), L('febr. 18.', 'Colombo', 'Malé', '12:15', '13:10', 85, 'VietJet'), back], note: 'Három külön jegy: ha egy járat késik, a következő nem vár meg. Bangkokból a késő esti Thai Airways-járattal 123 ezer Ft-tal olcsóbb, de éjfélkor érkezik.' },
    stops: [BKK('02-10', '02-13'), UNA('02-13', '02-18'), DHI('02-18', '02-24')], first: 'Délután indulás, éjszakai repülés', last: 'Délelőtt indulás, este otthon' });
  tri('Budapest', 'bud', 1264767, 443056, L('febr. 9.', 'Budapest', 'Bangkok', '15:10', '12:55', 945, 'Emirates', 1, 'Dubaj', 1, 'éjszakai repülés'), L('febr. 24.', 'Malé', 'Budapest', '11:00', '21:20', 860, 'Emirates', 1, 'Dubaj'), 'BUD');
  tri('Bécs', 'vie', 995196, 345032, L('febr. 9.', 'Bécs', 'Bangkok', '14:55', '12:55', 960, 'Emirates', 1, 'Dubaj', 1, 'éjszakai repülés'), L('febr. 24.', 'Malé', 'Bécs', '11:00', '18:50', 710, 'Emirates', 1, 'Dubaj'), 'VIE');

  // ── Bangkok + Vietnám ── (a belső járatok ára 1 főre szóló, decemberi Skyscanner-ár)
  const loc = p => p * 3;
  add('vn-bud', { from: 'Budapest', dates: 'febr. 24. – márc. 10.', who: 'Air France, KLM', sub: 'Négy éj Bangkok, aztán nyolc éj egyetlen szigeten. A legkevesebb költözés.', other: [[250, 400], [300, 450], [350, 500]],
    fl: { tot: 1026942 + loc(23123 + 22435), tickets: [['Air France / KLM, Budapest–Bangkok retúr', 1026942, () => FL('BUD', 'BKK', d('02-24'), d('03-10')), 355978], ['Bangkok–Phu Quoc, közvetlen', loc(23123), () => FLO('BKK', 'PQC', d('03-01')), 23123], ['Phu Quoc–Bangkok, közvetlen', loc(22435), () => FLO('PQC', 'BKK', d('03-09')), 22435]],
      legs: [L('febr. 24.', 'Budapest', 'Bangkok', '12:40', '09:30', 890, 'Air France, KLM', 1, '', 1, 'éjszakai repülés'), { ...L('márc. 1.', 'Bangkok', 'Phu Quoc', '', '', 85, 'közvetlen járat'), ap: 1 }, { ...L('márc. 9.', 'Phu Quoc', 'Bangkok', '', '', 85, 'közvetlen járat'), ap: 1 }, L('márc. 10.', 'Bangkok', 'Budapest', '12:05', '23:30', 1045, 'Air France, KLM', 1)], note: 'A két vietnámi járat ára december közepi irányár, a poggyász külön.' },
    stops: [BKK('02-25', '03-01'), PQC('03-01', '03-09'), APT('03-09', '03-10')], first: 'Dél körül indulás, éjszakai repülés', last: 'Délben indulás, még aznap éjjel Budapesten' });
  add('vn-hoi', { from: 'Budapest', dates: 'febr. 14–28.', chk: '2026-12-19', who: 'Emirates', lab: 'Hoi Annal', sub: 'Bangkok és egy hét strand mellett két éj Hoi An lampionos óvárosában.', other: [[250, 400], [300, 450], [350, 500]],
    fl: { tot: 1235352 + loc(19527 + 19376 + 20034), tickets: [['Emirates, Budapest–Bangkok retúr', 1235352, () => FL('BUD', 'BKK', d('02-14'), d('02-28'))], ['Bangkok–Phu Quoc, közvetlen', loc(19527), () => FLO('BKK', 'PQC', d('02-18')), 19527], ['Phu Quoc–Da Nang, közvetlen', loc(19376), () => FLO('PQC', 'DAD', d('02-25')), 19376], ['Da Nang–Bangkok, közvetlen', loc(20034), () => FLO('DAD', 'BKK', d('02-27')), 20034]],
      legs: [L('febr. 14.', 'Budapest', 'Bangkok', '', '', 945, 'Emirates', 1, 'Dubaj', 1), { ...L('febr. 18.', 'Bangkok', 'Phu Quoc', '', '', 85, 'közvetlen járat'), ap: 1 }, { ...L('febr. 25.', 'Phu Quoc', 'Da Nang', '', '', 100, 'közvetlen járat'), ap: 1 }, { ...L('febr. 27.', 'Da Nang', 'Bangkok', '', '', 105, 'közvetlen járat'), ap: 1 }, L('febr. 28.', 'Bangkok', 'Budapest', '01:05', '', 1080, 'Emirates', 1, 'Dubaj', 0, 'éjjeli indulás')], note: 'Dec. 19-i ár, azóta nem néztük újra. A hazaút épp 18 óra.' },
    stops: [BKK('02-15', '02-18'), PQC('02-18', '02-25'), HOI('02-25', '02-27')], first: 'Délután indulás, éjszakai repülés', last: 'Éjjel 1-kor indulás Bangkokból' });
  add('vn-vie', { from: 'Bécs', dates: 'febr. 15–27.', who: 'Emirates', sub: 'Egészen februárban: két éj Bangkok, aztán nyolc éj a szigeten.', other: [[250, 400], [300, 450], [350, 500]],
    fl: { tot: 1179250 + loc(19527 + 22435), tickets: [['Emirates, Bécs–Bangkok retúr', 1179250, () => FL('VIE', 'BKK', d('02-15'), d('02-27')), 412237], ['Bangkok–Phu Quoc, közvetlen', loc(19527), () => FLO('BKK', 'PQC', d('02-18')), 19527], ['Phu Quoc–Bangkok, közvetlen', loc(22435), () => FLO('PQC', 'BKK', d('02-26')), 22435]],
      legs: [L('febr. 15.', 'Bécs', 'Bangkok', '21:40', '18:40', 900, 'Emirates', 1, 'Dubaj', 1, 'éjszakai repülés'), { ...L('febr. 18.', 'Bangkok', 'Phu Quoc', '', '', 85, 'közvetlen járat'), ap: 1 }, { ...L('febr. 26.', 'Phu Quoc', 'Bangkok', '', '', 85, 'közvetlen járat'), ap: 1 }, L('febr. 27.', 'Bangkok', 'Bécs', '01:05', '12:25', 1040, 'Emirates', 1, 'Dubaj', 0, 'éjjeli indulás')], note: 'A két vietnámi járat ára december közepi irányár, a poggyász külön. Dec. 19. óta a hosszú járat 161 ezer Ft-tal drágult.' },
    stops: [BKK('02-16', '02-18'), PQC('02-18', '02-26')], first: 'Este indulás, másnap délután Bangkokban', last: 'Éjjel 1-kor indulás Bangkokból, délben Bécsben' });

  // ── Costa Rica: bécsi indulás és felnőttárak ──
  const cr = V['mcr-af'], mi = V['mcr-bud'], clone = s => ({ ...s });
  V['cr-vie'] = { ...cr, from: 'Bécs', dates: 'febr. 17. – márc. 3.', who: 'SWISS, Air Canada', score: null, miss: '', sub: 'A legolcsóbb repjegy Costa Ricába. Reggel 7:00-kor indul Bécsből, és még aznap délután megérkeztek.',
    warn: 'Hazafelé Kanadán át vezet az út, ehhez mindhármótoknak kell kanadai eTA. Costa Ricában bérautóra vagy sofőrre, belépőkre és az ázsiainál drágább étkezésre is számoljatok.', stops: cr.stops.map(clone),
    fl: { tot: 984580, ad: 340639, link: () => FL('VIE', 'SJO', d('02-17'), d('03-02')), legs: [L('febr. 17.', 'Bécs', 'San José', '07:00', '14:55', 895, 'SWISS', 1, 'Zürich', 0, 'korai indulás'), L('márc. 2.', 'San José', 'Bécs', '08:45', '08:45', 1020, 'Air Canada', 1, 'Kanada', 1, 'éjszakai repülés')], note: 'A 7:00-s induláshoz érdemes előző éjjel Bécsben, a reptérnél aludni; ennek ára nincs benne.' },
    days: [['febr. 17.', 'fly', 'Indulás 7:00-kor, Zürichen át 14:55-re San Joséban'], ...cr.days.slice(1, -1), ['márc. 2–3.', 'fly', 'Reggel indulás, másnap 8:45-kor Bécsben']], miss: 'Nincs benne: 1 éj a bécsi reptérnél, a 7:00-s indulás miatt.' };
  V['mcr-vie'] = { ...mi, extra: 1, rank: null, score: null, from: 'Bécs', who: 'Iberia, British Airways + Avianca', sub: 'Három éj Miami, nyolc éj Costa Rica, egy pihenő éj Miamiban, déli bécsi indulással.', stops: mi.stops.map(clone),
    fl: { tot: 1272354, tickets: [['Iberia / British Airways, Bécs–Miami retúr', 773252, () => FL('VIE', 'MIA', d('02-17'), d('03-02')), 262631], [...mi.fl.tickets[1]]], legs: [L('febr. 17.', 'Bécs', 'Miami', '12:20', '20:50', 870, 'Iberia', 1), mi.fl.legs[1], mi.fl.legs[2], L('márc. 2.', 'Miami', 'Bécs', '22:00', '17:45', 825, 'British Airways', 1, '', 1, 'éjszakai repülés')],
      note: 'Az utolsó miami éjszakát tartsátok meg: külön jegyeknél egy késés miatt elveszhetne a hosszú járat. Ha Londonban szálltok át, brit ETA is kellhet.' },
    days: [['febr. 17.', 'fly', 'Indulás 12:20-kor, egy átszállással 20:50-re Miamiban'], ...mi.days.slice(1, -1), ['márc. 2–3.', 'fly', 'Este indulás, másnap 17:45-kor Bécsben']] };
  // ── Miami csak az egyik végén (2026. dec. 28-i Booking-árak: jegyek és szállások is, 3 főre) ──
  const st1 = (n, k, ci, co, x, opts) => ({ n, k, ci: d(ci), co: d(co), x, opts: opts.map(o => h(...o)) });
  ['mcr-bud', 'mcr-a', 'mcr-b'].forEach(k => { V[k].lab = 'Miami oda-vissza'; });
  const CRJ = 'Costa Rica belépéskor kérheti a továbbutazó jegyet, legyen kéznél. ';
  V['mcr-ve'] = { ...mi, extra: 1, rank: null, score: null, alt: null, chk: '2026-12-31', from: 'Budapest', lab: 'Miami a végén', dates: 'febr. 23. – márc. 9.', who: 'Lufthansa, SWISS + American',
    sub: 'Tíz éj Costa Rica, aztán három éj Miami. Csak egyszer mentek Miamiba, így nincs hajnali kelés és külön reptéri éj.', warn: CRJ + mi.warn,
    note: 'A szállásárak dec. 28-i Booking-árak ezekre a napokra, hármótokra. Több korábbi kedvencünk ekkor már betelt, ezért itt mások szerepelnek. Miamiban a hotel helyben üdülési díjat is kérhet.',
    fl: { tot: 1214118, tickets: [['Lufthansa / SWISS, Budapest–San José és Miami–Budapest', 865910, () => FLM([['BUD', 'SJO', d('02-23')], ['MIA', 'BUD', d('03-08')]]), 296638], ['American Airlines, San José–Miami', 348208, () => FLO('SJO', 'MIA', d('03-05')), 123258]],
      legs: [L('febr. 23.', 'Budapest', 'San José', '10:00', '19:15', 975, 'Lufthansa', 1, 'Frankfurt, 2 ó 15 p'), L('márc. 5.', 'San José', 'Miami', '13:29', '17:35', 186, 'American Airlines'), L('márc. 8.', 'Miami', 'Budapest', '19:50', '14:05', 735, 'SWISS', 1, 'Zürich, 1 ó 35 p', 1, 'éjszakai repülés')],
      note: 'A két hosszú utat egy többállomásos jegyként vegyétek meg, a San José–Miami szakaszt külön: egyetlen jegyként jóval drágább. Ezek a legolcsóbb jegytípusok (Light, Basic): kabinbőrönd jár hozzájuk, a feladott poggyász és az egymás melletti ülés általában felár.' },
    stops: [
      st1('Alajuela', 'tr', '02-23', '02-24', 'Esti érkezés, alvás', [['Airport Costa Rica B&B', '9,1', 27000], ['Villa San Ignacio', '8,8', 51880, 'medence, reggelivel'], ['Courtyard by Marriott San Jose Airport', '8,5', 61960, 'medence']]),
      st1('La Fortuna', 'nat', '02-24', '02-28', 'Arenal-vulkán, lajhárok, függőhidak, termálfürdő', [['Pitangus Lodge', '9,3', 116725, 'Chachaguában, a falun kívül'], ['Hotel Villas Vilma', '9,3', 194720, 'medence'], ['Gival Paradise', '9,3', 407690, 'medence']]),
      st1('Manuel Antonio', 'beach', '02-28', '03-04', 'Nemzeti park, majmok, strand', [['Hotel Tres Banderas', '8,0', 168455, 'medence, reggelivel'], ['Mountain Top Park Hotel', '8,9', 294645, 'medence, reggelivel'], ['The Falls by Lalibela', '9,1', 618440, 'háromszobás apartman, reggelivel']]),
      st1('Alajuela', 'tr', '03-04', '03-05', 'Alvás a repülés előtt', [['Airport Costa Rica B&B', '9,1', 27000], ['Villa San Ignacio', '8,8', 51880, 'medence, reggelivel'], ['Courtyard by Marriott San Jose Airport', '8,5', 55400, 'medence']]),
      st1('Miami Beach', 'city', '03-05', '03-08', 'South Beach, hajózás az öbölben', [['Beach Place Hotel', '8,1', 202720, 'medence, North Beach'], ['Hotel Trouvail Miami Beach', '8,7', 333035, 'medence'], ['The Clifton', '9,5', 547840]]),
    ],
    days: [['febr. 23.', 'fly', 'Indulás 10:00-kor, Frankfurton át 19:15-re San Joséban'], ['febr. 24.', 'nat', 'Át La Fortunába kb. 3 óra alatt, délután medence'], ['febr. 25.', 'nat', 'Délelőtt függőhidak a Místico parkban, délután termálfürdő'], ['febr. 26.', 'nat', 'Lajhárles vezetővel, utána vulkánnézés egy teraszról'], ['febr. 27.', 'nat', 'Szabad nap: medence, falu, fagyi'], ['febr. 28.', 'beach', 'Át Manuel Antonióba, ez a leghosszabb út: 4,5–5 óra, ebéddel megszakítva'], ['márc. 1.', 'beach', 'Korán reggel a nemzeti park: majmok, lajhárok, fürdés a park öblében'], ['márc. 2.', 'beach', 'Strand és medence. Kedden a nemzeti park zárva van'], ['márc. 3.', 'beach', 'Utolsó strandnap, naplemente a parton'], ['márc. 4.', 'tr', 'Délelőtt vissza a reptér mellé, Alajuelába'], ['márc. 5.', 'city', 'Kora délután három óra repülés, este séta az Ocean Drive-on'], ['márc. 6.', 'city', 'South Beach: amerikai reggeli, fürdés, art deco házak, South Pointe Park, fagyi'], ['márc. 7.', 'city', 'Hajó a Biscayne-öbölben, Bayside, ingyenes Metromover a felhőkarcolók között'], ['márc. 8–9.', 'fly', 'Strand vagy medence, este 19:50-kor indulás, másnap 14:05-kor Budapesten']] };
  // Monteverdével: mindhárom Costa Rica-i helyből egy-egy éj kevesebb; a sofőr kb. 80 ezer Ft-tal több
  const ve = V['mcr-ve'], vs = ve.stops;
  V['mcr-mv'] = { ...ve, lab: 'Miami a végén, Monteverdével', other: ve.other.map(x => x.map(n => n + 80)),
    sub: 'Tíz éj Costa Rica három helyen, aztán három éj Miami. A köderdő is belefér, több autózással.',
    note: 'A szállásárak dec. 28-i Booking-árak ezekre a napokra, hármótokra. Miamiban a hotel helyben üdülési díjat is kérhet.',
    stops: [clone(vs[0]),
      st1('La Fortuna', 'nat', '02-24', '02-27', 'Arenal-vulkán, lajhárok, függőhidak, termálfürdő', [['Cabañas San Isidro', '9,4', 104535, 'medence'], ['Hotel Villas Vilma', '9,3', 132765, 'medence'], ['Lost Iguana Resort and Spa', '9,1', 387185, 'medence, reggelivel']]),
      st1('Monteverde', 'nat', '02-27', '03-01', 'Köderdő, kolibrik, pillangókert', [['Casa Jungle Monteverde B&B', '8,7', 46280, 'reggelivel'], ['Belcruz family lodge', '9,2', 88510, 'reggelivel'], ['Cala Lodge', '9,1', 196010, 'reggelivel']]),
      st1('Manuel Antonio', 'beach', '03-01', '03-04', 'Nemzeti park, majmok, strand', [['Hotel Tres Banderas', '8,0', 127465, 'medence, reggelivel'], ['Mountain Top Park Hotel', '8,9', 220985, 'medence, reggelivel'], ['Si Como No Resort & Wildlife Refuge', '9,0', 435980, 'medence, reggelivel']]),
      clone(vs[3]), clone(vs[4])],
    days: [ve.days[0], ve.days[1], ve.days[2], ve.days[3], ['febr. 27.', 'nat', 'Át Monteverdébe 3–3,5 óra alatt, délután pillangókert'], ['febr. 28.', 'nat', 'Délelőtt rövid séta a köderdőben, délután kolibrik és pihenés'], ['márc. 1.', 'beach', 'Át Manuel Antonióba, kb. 4 óra, délután strand'], ['márc. 2.', 'beach', 'Strand és medence. Kedden a nemzeti park zárva van'], ['márc. 3.', 'beach', 'Korán reggel a nemzeti park: majmok, lajhárok, fürdés a park öblében'], ...ve.days.slice(9)] };
  const [m0, m1, m2, m3] = mi.stops;
  V['mcr-vo'] = { ...mi, extra: 1, rank: null, score: null, alt: null, chk: '2026-12-28', from: 'Budapest', lab: 'Miami az elején', dates: 'febr. 17. – márc. 3.', who: 'SWISS, Lufthansa + American',
    sub: 'Három éj Miami, aztán tíz éj Costa Rica. A pihenés marad a végére, de Miamira jut az időeltolódás.', note: 'A Costa Rica-i szállásárak egy része becslés, korábbi keresés éjszakánkénti árából. A pontos árat a Booking-link mutatja.', warn: CRJ + mi.warn,
    fl: { tot: 1373457, tickets: [['SWISS / Lufthansa, Budapest–Miami és San José–Budapest', 1064134, () => FLM([['BUD', 'MIA', d('02-17')], ['SJO', 'BUD', d('03-02')]]), 365858], ['American Airlines, Miami–San José', 309323, () => FLO('MIA', 'SJO', d('02-20')), 110428]],
      legs: [mi.fl.legs[0], L('febr. 20.', 'Miami', 'San José', '10:21', '12:29', 188, 'American Airlines'), L('márc. 2.', 'San José', 'Budapest', '21:00', '17:50', 830, 'Lufthansa', 1, 'Frankfurt', 1, 'éjszakai repülés')],
      note: 'A két hosszú utat egy többállomásos jegyként vegyétek meg, a Miami–San José szakaszt külön. Ezek a legolcsóbb jegytípusok (Light, Basic): a feladott poggyász és az egymás melletti ülés általában felár.' },
    stops: [clone(m0), clone(m1), { ...m2, co: d('03-01'), opts: m2.opts.map(o => ({ ...o, p: Math.round(o.p / 4 * 5 / 1000) * 1000 })) }, { ...m3, ci: d('03-01'), co: d('03-02') }],
    days: [mi.days[0], mi.days[1], mi.days[2], ['febr. 24. – márc. 1.', 'beach', 'Manuel Antonio: nemzeti park, majmok, strandolás'], ['márc. 1.', 'tr', 'Alajuela, reptér közeli éj'], ['márc. 2–3.', 'fly', 'Este 21:00-kor indulás, másnap 17:50-kor Budapesten']] };
  const ad = (v, ...a) => a.forEach((x, i) => { if (x) V[v].fl.tickets[i][3] = x; });
  ad('mcr-bud', 221813, 176168); ad('mcr-vie', 262631, 176168); ad('mcr-a', 221825, 176267); ad('mcr-b', 0, 178255); ad('mcr-lon', 87170, 204197, 176267);
  V['mcr-a'].alt.ad = 233809 - 176267;
  ['mcr-bud', 'mcr-a', 'mcr-b', 'mcr-cr', 'mcr-af'].forEach(k => { V[k].from = 'Budapest'; });
  ['mcr-lon', 'mcr-ba'].forEach(k => { V[k].lon = 1; });

  // ── helyek, témák ──
  Object.assign(H3P.Unawatuna.tv, { Bangkok: 'kb. 2,5–3 óra autóval a colombói reptérről', Udawalawe: H3P.Unawatuna.tv.Udawalawe || H3P.Unawatuna.tv._ });
  Object.assign(H3P, {
    'Phu Quoc': { ll: [10.22, 103.96], c: 'vn', imgs: ['Phu Quoc beach 01.jpg', '2 Phu Quoc beach.jpg'], lede: 'Trópusi sziget Vietnám déli csücskénél. Februárban száraz évszak van, nyugodt a tenger, és sok a családi szállás.', hi: [['🏖️', 'Khem és Ong Lang homokos partja'], ['🦒', 'Vinpearl Safari állatpark'], ['🚡', 'Felvonó a tenger fölött Hon Thomra']], oli: 'Az állatpark szafaribusza és a sekély víz a parton.', air: 30, sea: 28, tv: { _: 'rövid autóút a szigeti reptérről' } },
    'Hoi An': { ll: [15.88, 108.33], c: 'vn', imgs: ['Hội An, Ancient Town, 2020-01 CN-05.jpg'], lede: 'Sárga házak, folyópart és esténként több száz színes lampion. Februárban városnézésre ideális, a strandidő kevésbé biztos.', hi: [['🏮', 'Esti lampionok a folyón'], ['🛶', 'Kosárcsónak a kókuszerdőben'], ['🍜', 'Vietnámi ételek']], oli: 'Lampionkészítés: a sajátját haza is viheti.', air: 25, tv: { _: 'kb. 45 perc a Da Nang-i reptérről' } },
    'Bangkok, reptér': { ll: [13.69, 100.75], c: 'th', imgs: [], lede: 'Egy éj a reptér mellett, hogy a hazaút ne legyen rohanás.', hi: [['😴', 'Pihenés a repülés előtt']], oli: '', air: 33, tv: { _: 'néhány perc a reptérről' } },
  });
  const T = H3T;
  T.bsl.cons[2] = 'A bécsi változatnál hajnali 2:40-kor indul a hazaút.';
  T.slm.cons[1] = 'Budapestről hajnali 2:45-kor érkeztek Colombóba, ezért az első nap legyen pihenő.';
  T.cr = { ...T.mcr, promise: 'Két hét lajhárokkal, vulkánnal és strandokkal, nagyváros nélkül.', cons: ['A helyi költség (autó, belépők, étkezés) drágább, mint Ázsiában.', ...T.mcr.cons.filter(c => /La Fortun/.test(c))], moments: T.mcr.moments.slice(0, 4) };
  T.sl = { a: '#3d7a46', b: '#ebf4ea', promise: 'Elefántok a dzsipből, aztán több mint egy hét nyugodt déli part.', cons: ['Budapestről hajnali 2:45-kor érkeztek Colombóba, Bécsből reggel.', 'Negombóból Udawalawéig kb. 4 óra az autóút.', 'Nincs maldív lagúna: a sznorkelezés itt gyengébb.'], moments: [T.slm.moments[0], T.bsl.moments[1], T.bsl.moments[2], T.slm.moments[1]] };
  T.tri = { a: '#8a4f9e', b: '#f4edf6', promise: 'Aranyló templomok, elefántok és egy hét lagúna egyetlen útban.', video: T.slm.video, cons: ['Négy repülés és három külön jegy: a legtöbb szervezés ezzel jár.', 'Udawalawe innen egész napos kirándulás a déli partról.', 'Ramadán idején a lakott maldív szigeten néhány étterem napközben zárva lehet.'], moments: [T.bsl.moments[0], T.slm.moments[0], T.slm.moments[1], T.slm.moments[2]] };
  T.vn = { a: '#a8452f', b: '#f9ece7', promise: 'Nagyvárosi fények, aztán egy hét pálmás strand.', cons: ['A vadon élő állatok és a sznorkel gyengébb, mint Sri Lankán és a Maldív-szigeteken.', 'Phu Quocra csak Bangkokon át, külön jeggyel érdemes menni.', 'A budapesti út márciusra is átnyúlik.'], moments: [T.bsl.moments[0], ['Phu Quoc beach 01.jpg', 'Phu Quoc', 'Homok, pálmák és meleg víz, száraz évszakban.'], ['Hội An, Ancient Town, 2020-01 CN-05.jpg', 'Hoi An', 'Lampionos óváros, ha a hoi ani változatot választjátok.']] };

  T.slm.hero = 'Dhoani_view_of_Ukulhas.jpg'; T.tri.hero = T.slm.moments[2][0]; T.vn.hero = 'Phu Quoc beach 01.jpg'; T.mcr.card = T.mcr.moments[T.mcr.moments.length - 1][0];
  const VIEN = 'a bécsi kijutás külön költség', LOND = 'a Budapest–London jeggyel együtt, a londoni éjszakák nélkül';
  return {
    chk: '2026-12-27',
    origins: { BUD: 'Budapest', VIE: 'Bécs', LON: 'London' }, onote: { BUD: '', VIE: VIEN, LON: LOND },
    dests: [
      { id: 'cr', name: 'Costa Rica', img: 'Arenal_volcano_(70785p)_(cropped).jpg', tag: 'Lajhárok, vulkán, óceán' },
      { id: 'sl', name: 'Sri Lanka', img: 'Udawalawe Elephant Transit Home 2017-10-27 (31).jpg', tag: 'Elefántok és déli part' },
      { id: 'mv', name: 'Maldív-szigetek', img: 'Dhoani_view_of_Ukulhas.jpg', tag: 'Lagúna, teknősök' },
      { id: 'bk', name: 'Bangkok', img: 'Wat Arun 03-2012-01.JPG', tag: 'Templomok, folyó, piacok' },
      { id: 'vn', name: 'Vietnám', img: 'Phu Quoc beach 01.jpg', tag: 'Szigeti strand, lampionok' },
    ],
    // with: hogyan látszik az adott úti cél alatt; why: miben jobb
    combos: [
      { id: 'costa-rica', t: 'cr', name: 'Costa Rica', d: { cr: 'Önmagában' }, vars: { BUD: ['mcr-af', 'mcr-cr'], VIE: ['cr-vie'], LON: ['mcr-ba'] }, why: 'Több idő a természetre, és nem kell ESTA.' },
      { id: 'costa-rica-miami', t: 'mcr', name: 'Costa Rica + Miami', d: { cr: '+ Miami' }, vars: { BUD: ['mcr-ve', 'mcr-mv', 'mcr-vo', 'mcr-bud', 'mcr-a', 'mcr-b'], VIE: ['mcr-vie'], LON: ['mcr-lon'] }, def: { BUD: 'mcr-ve' }, why: 'Vadon élő állatok, tengerpart és a végén egy amerikai nagyváros.' },
      { id: 'sri-lanka', t: 'sl', name: 'Sri Lanka', d: { sl: 'Önmagában' }, vars: { BUD: ['sl-bud'], VIE: ['sl-vie'] }, info: { LON: ['febr. 4–18.', 952344] }, why: 'A legolcsóbb, a legkevesebb költözéssel.' },
      { id: 'sri-lanka-maldiv', t: 'slm', name: 'Sri Lanka + Maldív', d: { sl: '+ Maldív', mv: '+ Sri Lanka' }, vars: { BUD: ['slm-bud'], VIE: ['slm-vie'] }, why: 'Vadon élő állatok és lagúna egy útban. Bécsből minden járat közvetlen.' },
      { id: 'bangkok-sri-lanka', t: 'bsl', name: 'Bangkok + Sri Lanka', d: { sl: '+ Bangkok', bk: '+ Sri Lanka' }, vars: { BUD: ['bsl-bud'], VIE: ['bsl-vie'] }, info: { LON: ['febr. 8–24.', 1108056] }, why: 'Nagyváros, szafari és strand, kedvező szállásárakkal.' },
      { id: 'bangkok-sri-lanka-maldiv', t: 'tri', name: 'Bangkok + Sri Lanka + Maldív', d: { sl: '+ Bangkok és Maldív', mv: '+ Sri Lanka és Bangkok', bk: '+ Sri Lanka és Maldív' }, vars: { BUD: ['tri-bud'], VIE: ['tri-vie'] }, why: 'A legváltozatosabb: mindhárom ország egy útban.' },
      { id: 'bangkok-vietnam', t: 'vn', name: 'Bangkok + Vietnám', d: { bk: '+ Vietnám', vn: '+ Bangkok' }, vars: { BUD: ['vn-bud', 'vn-hoi'], VIE: ['vn-vie'] }, why: 'Olcsó étkezés, sok gyerekprogram, nyugodt sziget.' },
    ],
    // Miami egyszer: [út, irány, repjegy, repül haza, megjegyzés, változat]
    monte: {
      sav: [['Csak Costa Rica', [['La Fortuna', 4, 'nat'], ['Monteverde', 3, 'mv'], ['Manuel Antonio', 4, 'beach'], ['Reptér', 2, 'tr']]], ['Miamival, nyugisan', [['La Fortuna', 4, 'nat'], ['Manuel Antonio', 4, 'beach'], ['Miami', 3, 'city'], ['Reptér', 2, 'tr']], 'mcr-ve'], ['Miamival és Monteverdével', [['La Fortuna', 3, 'nat'], ['Monteverde', 2, 'mv'], ['Manuel Antonio', 3, 'beach'], ['Miami', 3, 'city'], ['Reptér', 2, 'tr']], 'mcr-mv']],
      ut: [['mcr-ve', 'Nélküle', 'u:1580676875879-f20086f1e729', 'Két hosszabb megálló, több strand, kevesebb pakolás. Függőhíd és esőerdő La Fortunában is van.', '10–11 óra', 266500], ['mcr-mv', 'Monteverdével', 'u:1719264637497-9bf5348ad99d', 'Köderdő, kolibrik és pillangókert a hegyekben. Cserébe eggyel több költözés, és egy éjjel kevesebb a parton.', '13–14 óra', 346800]],
      ki: [['A La Fortuna-vízesés alja', 'kb. 500 lépcső le, aztán vissza'], ['Hosszú vulkántúra', 'többórás gyaloglás'], ['Második függőhidas park', 'egy jó park elég'], ['Éjszakai dzsungeltúra', 'az esti alvás idejére esik'], ['Hosszú madárles', 'csendben várakozás'], ['Zipline, rafting', 'ennyi idősen alig van rá lehetőség']],
    },
    miami: {
      ut: [['mcr-ve', 'A végén', 'Ocean_drive_day_2009j.JPG', 'Mire odaértek, Oli már átállt az ottani időre. Délután repültök San Joséból, és egy nagyváros zárja az utat.'], ['mcr-vo', 'Az elején', 'Lifeguard stand, Miami Beach.jpg', 'Két könnyű nap autózás nélkül, ráhangolódni. A tengerpart marad a végére, de az első napokon Oli hajnalban kel.']],
      // [dátum, repjegy 3 főre, oda, haza, SJO–MIA napja, megjegyzés]
      ido: [['febr. 5–19.', 1416513, '02-05', '02-18', 'egészen februárban'], ['febr. 7–21.', 1658371, '02-07', '02-20', ''], ['febr. 14–28.', 1718403, '02-14', '02-27', ''], ['febr. 19. – márc. 5.', 1436355, '02-19', '03-04', 'reggel 6:15-ös indulással olcsóbb'], ['febr. 21. – márc. 7.', 1331416, '02-21', '03-06', ''], ['febr. 23. – márc. 9.', 1214118, '02-23', '03-08', 'ezt számoltuk végig']],
      lon: [['Costa Rica, aztán Miami', 'febr. 17. – márc. 3.', 1499343], ['Miami, aztán Costa Rica', 'febr. 11–25.', 1661194]],
    },
    more: [['Mexikó', 'd/mexiko'], ['Dominika', 'd/dominika'], ['Barbados', 'd/barbados'], ['Saint Lucia', 'd/saintlucia'], ['Curaçao', 'd/curacao'], ['Dél-Afrika', 'utitervek/af-c'], ['Kenya', 'd/kenya'], ['Zanzibár', 'd/zanzibar']],
  };
})();
