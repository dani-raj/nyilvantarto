/* Repülőjáratok: hat lehetőség percre pontosan. Járatszámok, időpontok, árak: Booking.com, 2026. dec. 31. (a lisszaboni út: 2027. jan. 1., a samanái: jan. 2.), 2 felnőtt + 3 éves, economy. */
window.Jaratok = (() => {
  const TZ = { LIS: 0, BUD: 1, VIE: 1, FRA: 1, ZRH: 1, SJO: -6, LIR: -6, MIA: -5, SDQ: -4, DXB: 4, DOH: 3, MLE: 5, CMB: 5.5 }; // február–március eleje
  const HELY = { LIS: 'Lisszabon', BUD: 'Budapest', VIE: 'Bécs', FRA: 'Frankfurt', ZRH: 'Zürich', SJO: 'San José', LIR: 'Liberia', MIA: 'Miami', SDQ: 'Santo Domingo', DXB: 'Dubaj', DOH: 'Doha', MLE: 'Malé', CMB: 'Colombo' };
  const d = x => '2027-' + x, H = () => Utak.help;
  // [járat, honnan, indul, hová, érkezik]
  const A1 = ['LH1333', 'BUD', '02-23 10:00', 'FRA', '02-23 11:45'], SJ = [['LH519', 'SJO', '03-09 21:00', 'FRA', '03-10 14:35'], ['LH1338', 'FRA', '03-10 16:15', 'BUD', '03-10 17:50']];
  const EKB = [['EK649', 'CMB', '03-12 02:40', 'DXB', '03-12 05:45'], ['EK111', 'DXB', '03-12 10:05', 'BUD', '03-12 13:05']], EK1 = ['EK112', 'BUD', '02-26 15:10', 'DXB', '02-26 23:25'];
  const MC = ['SriLankan', 'MLE', '03-03 15:35', 'CMB', '03-03 17:30'], OSK = [['UL115', 'CMB', '02-11 13:30', 'MLE', '02-11 14:25']];
  const NO = 'csak kabinbőrönd', AA = ['American Airlines, Miami – Liberia', 265832, () => FLO('MIA', 'LIR', d('02-26')), NO], UL = ['SriLankan, Malé – Colombo', 218040, () => FLO('MLE', 'CMB', d('03-03')), 'poggyász: nézzétek meg foglaláskor'];
  const MI = p => ['Lufthansa / SWISS, Budapest – Miami és San José – Budapest', p, () => FLM([['BUD', 'MIA', d('02-23')], ['SJO', 'BUD', d('03-09')]]), NO];
  const EK = p => ['Emirates, Budapest – Malé és Colombo – Budapest', p, () => FLM([['BUD', 'MLE', d('02-26')], ['CMB', 'BUD', d('03-12')]]), 'fejenként 25 kg feladott bőrönd benne van'];
  const OS = [['Emirates, Bécs – Colombo és Malé – Bécs', 1098090, () => FLM([['VIE', 'CMB', d('02-02')], ['MLE', 'VIE', d('02-16')]]), 'feladott bőrönd benne van, fejenként 30 kg oda, 25 kg vissza'], ['SriLankan, Colombo – Malé', 287861, () => FLO('CMB', 'MLE', d('02-11')), 'fejenként 30 kg feladott bőrönd benne van']];
  // Lisszabonon át: minden szakasz külön foglalás, ezért az út 5 részből áll (e: előző nap, k: oda Costa Ricára, k2: vissza Miamiba)
  const LE1 = ['FR8859', 'BUD', '02-18 11:45', 'LIS', '02-18 14:40'], LK = ['AV605', 'MIA', '02-20 12:20', 'SJO', '02-20 14:15'], LK2 = ['AV604', 'SJO', '03-01 07:00', 'MIA', '03-01 10:50'], LB = ['TP226', 'MIA', '03-03 23:50', 'LIS', '03-04 13:00'], LB2 = ['W62394', 'LIS', '03-04 19:40', 'BUD', '03-05 00:25', 'kulon'];
  const LT = [['Ryanair, Budapest – Lisszabon', 68199, () => FLO('BUD', 'LIS', d('02-18')), 'csak kis kézipoggyász, a magyar utasadó nélkül'], ['TAP, Lisszabon – Miami retúr', 564152, () => FL('LIS', 'MIA', d('02-19'), d('03-03')), NO], ['Avianca, Miami – San José retúr', 527082, () => FL('MIA', 'SJO', d('02-20'), d('03-01')), NO], ['Wizz Air, Lisszabon – Budapest', 81669, () => FLO('LIS', 'BUD', d('03-04')), 'csak kis kézipoggyász']];
  const LU = (n, o) => ({ n, ej: '1 éj Lisszabon, 9 éj Costa Rica, 3 éj Miami', h: [['Lisszabon', 1], ['Miami', 1], ['Costa Rica', 9], ['Miami', 2, 0, 'és a harmadik nap is a tiétek, éjfél előtt indul a gép']], t: LT, e: [LE1], o: [o], k: [LK], k2: [LK2], b: [LB, LB2], sz: [[[LE1]], [[o], [LB]], [[LK], [LK2]], [[LB2]]], st: [['Lisszabon', 1], ['Miami Beach', 3], ['Alajuela', 2], ['la-fortuna', 4], ['manuel-antonio', 3]] });
  // Miami + Samaná: retúrjegy Miamiba és onnan külön retúr Santo Domingóba
  const SA = (n, p, ceg, k, k2, al) => ({ n, ej: '4 éj Miami, 9 éj Samaná', h: [['Miami', 3], ['Samaná', 9, 0, 'Las Terrenas a reptértől kb. két és fél óra autóval'], ['Miami', 1, 0, 'azért, hogy egy késő gép miatt ne maradjatok le a hazaútról']], t: [['Lufthansa / SWISS, Budapest – Miami retúr', 662156, () => FL('BUD', 'MIA', d('02-23'), d('03-08')), NO], [`${ceg}, Miami – Santo Domingo retúr`, p, () => FL('MIA', 'SDQ', d('02-26'), d('03-07')), al]], o: [A1, ['LH464', 'FRA', '02-23 12:50', 'MIA', '02-23 17:35']], k: [k], k2: [k2], b: [['LX65', 'MIA', '03-08 19:50', 'ZRH', '03-09 10:50'], ['LX2254', 'ZRH', '03-09 12:25', 'BUD', '03-09 14:05']], st: [['Miami Beach', 4], ['Las Terrenas', 9]] });
  const U = [
    { id: 'cr', n: 'Costa Rica', img: 'u:1705351978871-2b3316c25e6d', c: '#2f7a45', al: 'Lufthansa', jo: 'Egyetlen jegy, és este indul haza, amikor Oli úgyis aludna.', de: 'A leghosszabb egybefüggő repülés: 12 óra 15 perc.', ha: 'egy országra szánnátok az egész időt, a lehető legkevesebb szervezéssel.',
      v: [{ n: 'Lufthansa, Frankfurton át', ej: '14 éj Costa Rica', h: [['Costa Rica', 14]], t: [['Lufthansa, Budapest – San José retúr', 1136210, () => FL('BUD', 'SJO', d('02-23'), d('03-09')), NO + '; feladott bőrönddel és rugalmasabb jeggyel +108 014 Ft']], o: [A1, ['LH518', 'FRA', '02-23 14:00', 'SJO', '02-23 19:15']], b: SJ, st: [['Alajuela', 2], ['la-fortuna', 5], ['manuel-antonio', 7]] }] },
    { id: 'mi', n: 'Miami + Costa Rica', img: 'Ocean_drive_day_2009j.JPG', c: '#c2542d', al: 'Lufthansa, SWISS, American', jo: 'Két nagyon különböző hely, szinte ugyanannyiért, mint Costa Rica egyedül.', de: 'ESTA kell, és Miamiban drága a szállás.', ha: 'az újdonság a legfontosabb, és belefér három drágább éjszaka Miamiban.',
      v: [{ n: 'Miami az elején, Zürichen át', ej: '3 éj Miami (2 teljes nap), 11 éj Costa Rica', h: [['Miami', 3], ['Costa Rica', 11]], t: [MI(874117), AA], o: [['LX2251', 'BUD', '02-23 09:40', 'ZRH', '02-23 11:20'], ['LX64', 'ZRH', '02-23 12:50', 'MIA', '02-23 17:30']], k: [['AA1383', 'MIA', '02-26 12:17', 'LIR', '02-26 14:26']], b: SJ, st: [['Miami Beach', 3], ['guanacaste', 5], ['la-fortuna', 5], ['Alajuela', 1]] },
        { n: 'Miami az elején, Frankfurton át', ej: '3 éj Miami (2 teljes nap), 11 éj Costa Rica', h: [['Miami', 3], ['Costa Rica', 11]], t: [MI(869068), AA], o: [A1, ['LH464', 'FRA', '02-23 12:50', 'MIA', '02-23 17:35']], k: [['AA1383', 'MIA', '02-26 12:17', 'LIR', '02-26 14:26']], b: SJ, st: [['Miami Beach', 3], ['guanacaste', 5], ['la-fortuna', 5], ['Alajuela', 1]] },
        { n: 'Miami a végén', ej: '10 éj Costa Rica, 3 éj Miami (2 teljes nap)', h: [['Costa Rica', 10], ['Miami', 3]], t: [['Lufthansa / SWISS, Budapest – San José és Miami – Budapest', 865910, () => FLM([['BUD', 'SJO', d('02-23')], ['MIA', 'BUD', d('03-08')]]), NO], ['American Airlines, San José – Miami', 348208, () => FLO('SJO', 'MIA', d('03-05')), NO]], o: [A1, ['LH518', 'FRA', '02-23 14:00', 'SJO', '02-23 19:15']], k: [['American', 'SJO', '03-05 13:29', 'MIA', '03-05 17:35']], b: [['LX65', 'MIA', '03-08 19:50', 'ZRH', '03-09 10:50'], ['LX2254', 'ZRH', '03-09 12:25', 'BUD', '03-09 14:05']], st: [['Alajuela', 2], ['la-fortuna', 4], ['manuel-antonio', 4], ['Miami Beach', 3]] }] },
    { id: 'em', n: 'Maldív + Sri Lanka', img: 'Dhiffushi Beach-Maldives-Andres Larin.jpg', c: '#0b7f8c', al: 'Emirates vagy Qatar, SriLankan', jo: 'Nincs hat óránál hosszabb repülés, és a feladott bőrönd is benne van.', de: 'Legalább egyik irányban éjszakai átszállás.', ha: 'a rövidebb repülések és a kisebb időeltolódás többet érnek, mint egy nyugodt éjszaka.',
      v: [{ n: 'Emirates, esti indulás', ej: '4 éj Maldív, 8–9 éj Sri Lanka', h: [['Maldív', 4], ['Sri Lanka', 9, 'az utolsó éjjel már a reptérre mentek']], t: [EK(1187927), UL], o: [['EK2453', 'BUD', '02-26 22:20', 'DXB', '02-27 07:00'], ['EK652', 'DXB', '02-27 09:40', 'MLE', '02-27 14:55']], k: [MC], b: EKB, st: [['Dhiffushi', 4], ['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 5]] },
        { n: 'Emirates, délutáni, 4 ó 50 p Dubajban', ej: '4 éj Maldív, 8–9 éj Sri Lanka', h: [['Maldív', 4], ['Sri Lanka', 9, 'az utolsó éjjel már a reptérre mentek']], t: [EK(1150624), UL], o: [EK1, ['EK658', 'DXB', '02-27 04:15', 'MLE', '02-27 09:25']], k: [MC], b: EKB, st: [['Dhiffushi', 4], ['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 5]] },
        { n: 'Emirates, délutáni, 3 ó Dubajban', ej: '4 éj Maldív, 8–9 éj Sri Lanka', h: [['Maldív', 4], ['Sri Lanka', 9, 'az utolsó éjjel már a reptérre mentek']], t: [EK(1280871), UL], o: [EK1, ['EK656', 'DXB', '02-27 02:25', 'MLE', '02-27 07:35']], k: [MC], b: EKB, st: [['Dhiffushi', 4], ['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 5]] },
        { n: 'Qatar, febr. 12–26., egy jegyben', ej: '6 éj Sri Lanka, 6 éj Maldív', h: [['Sri Lanka', 6], ['Maldív', 6]], t: [['Qatar Airways / SriLankan, mindhárom út egyben', 1399613, () => FLM([['BUD', 'CMB', d('02-12')], ['CMB', 'MLE', d('02-19')], ['MLE', 'BUD', d('02-25')]]), 'fejenként 25 kg feladott bőrönd benne van']], o: [['QR202', 'BUD', '02-12 09:20', 'DOH', '02-12 16:25'], ['QR658', 'DOH', '02-12 18:40', 'CMB', '02-13 01:55']], k: [['SriLankan', 'CMB', '02-19 07:20', 'MLE', '02-19 08:15']], b: [['QR675', 'MLE', '02-25 21:05', 'DOH', '02-25 23:55'], ['QR201', 'DOH', '02-26 02:35', 'BUD', '02-26 06:25']], st: [['Negombo', 3], ['Udawalawe', 2], ['Unawatuna', 2], ['Dhiffushi', 6]] }] },
    { id: 'os', n: 'Sri Lanka + Maldív, Bécsből', img: 'Dhoani_view_of_Ukulhas.jpg', c: '#6a4c9c', al: 'Emirates, SriLankan', jo: 'Egyenesen Sri Lankára érkeztek, onnan mentek a Maldív-szigetekre, és onnan haza. A feladott bőrönd is benne van.', de: 'Bécsbe is el kell jutni, és odafelé Olinak kétszer is megszakad az éjszakája.', ha: 'Sri Lankával kezdenétek és a tengerparttal zárnátok, és nem zavar a bécsi indulás.',
      v: [{ n: 'Emirates, Dubajon át', ej: '8 éj Sri Lanka, 5 éj Maldív', h: [['Sri Lanka', 8], ['Maldív', 5]], t: OS, o: [['EK128', 'VIE', '02-02 14:55', 'DXB', '02-02 23:25'], ['EK2030, a flydubai gépével', 'DXB', '02-03 02:15', 'CMB', '02-03 08:15']], k: OSK, b: [['EK659', 'MLE', '02-16 11:00', 'DXB', '02-16 14:10'], ['EK125', 'DXB', '02-16 15:40', 'VIE', '02-16 18:50']], g: 1, st: [['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 4], ['Dhiffushi', 5]] }] },
    { id: 'li', n: 'Lisszabon + Miami + Costa Rica', img: 'Lisbon_alfalma.jpg', c: '#a3571c', al: 'Ryanair, TAP, Avianca, Wizz Air', jo: 'A hosszú repülés közvetlen, és előtte egy délutánt Lisszabonban is töltötök.', de: 'Négy külön jegy: ha egy gép késik, a következő nem vár meg. Hazafelé 6 ó 40 percet vártok Lisszabonban, és éjfél után értek Budapestre.', ha: 'szívesen megálltok Lisszabonban, és nem baj, hogy több a repülés.',
      v: [LU('Délutáni gép Miamiba, 17:15', ['TP225', 'LIS', '02-19 17:15', 'MIA', '02-19 22:05']), LU('Délelőtti gép Miamiba, 10:00', ['TP223', 'LIS', '02-19 10:00', 'MIA', '02-19 14:50'])] },
    { id: 'sa', n: 'Miami + Samaná', img: 'DOM Las Terrenas, Playa Bonita 0032.jpg', c: '#0a7a72', al: 'Lufthansa, SWISS, Arajet vagy American', jo: 'A délutáni géppel ez a legolcsóbb repülőjegy a hat út közül, és Samanán végig egy szálláson maradtok.', de: 'Santo Domingóból még két és fél óra autó, és hazafelé aludni kell egyet Miamiban.', ha: 'a strand és a kevés pakolás fontosabb, mint az esőerdő.',
      v: [SA('Délutáni gép Samanára, Arajet', 325803, 'Arajet', ['DM2101', 'MIA', '02-26 13:09', 'SDQ', '02-26 16:29'], ['DM2104', 'SDQ', '03-07 14:59', 'MIA', '03-07 16:19'], 'csak ülés alá férő táska, a kabinbőrönd is külön díj'), SA('Délelőtti gép Samanára, American', 522514, 'American Airlines', ['AA2367', 'MIA', '02-26 11:11', 'SDQ', '02-26 14:52'], ['AA2171', 'SDQ', '03-07 16:58', 'MIA', '03-07 18:39'], NO)] },
  ];
  const SOR = ['cr', 'mi', 'sa', 'li', 'em', 'os'].map(x => U.find(u => u.id === x)); // így látszik; a linkek az U sorrendjét használják
  const S = (() => { try { return JSON.parse(localStorage.getItem('jarat') || '{}'); } catch { return {}; } })();
  const save = () => { try { localStorage.setItem('jarat', JSON.stringify(S)); } catch { /* privát mód */ } };
  const idx = u => u.v[S[u.id]] ? S[u.id] : u.d || 0, cur = u => u.v[idx(u)];
  const utc = (ap, t) => { const [md, h] = t.split(' '), [m, n] = md.split('-'), [a, b] = h.split(':'); return Date.UTC(2027, m - 1, n, a, b) / 6e4 - TZ[ap] * 60; };
  const dur = l => utc(l[3], l[4]) - utc(l[1], l[2]), wait = (a, b) => utc(b[1], b[2]) - utc(a[3], a[4]), sum = l => utc(l[l.length - 1][3], l[l.length - 1][4]) - utc(l[0][1], l[0][2]);
  const T = n => { n = Math.round(n); return `${n >= 60 ? `${Math.floor(n / 60)} ó` : ''}${n % 60 ? `${n >= 60 ? ' ' : ''}${n % 60} p` : ''}`.replace(/ /g, '\u00a0'); }, ido = t => t.split(' ')[1], nap = t => { const [m, n] = t.split(' ')[0].split('-'); return `${m === '02' ? 'febr.' : 'márc.'} ${+n}.`; };
  const ara = v => v.t.reduce((n, x) => n + x[1], 0);
  function szallas(v) { // kényelmes szint, az oldalon már szereplő éjszakánkénti árakból
    const ej = { Lisszabon: 68360, 'Las Terrenas': 40599 }; ['slm-bud', 'mcr-ve'].forEach(k => Utak.calc(k, 1).stops.forEach(x => { const n = x.s.k === 'isl' ? 'Dhiffushi' : x.s.n; ej[n] = ej[n] || x.o.p / x.n; }));
    return Math.round(v.st.reduce((n, [k, e]) => { const c = CRA.szallas[k]; return n + (c ? c[1][2] / c[1][3] : ej[k]) * e; }, 0) / 1e4) * 1e4;
  }

  // ── szövegek ──
  const FEL = 390, LE = 1200; // Oli kb. 20:00 és 6:30 között alszik
  const HOL = { LIS: 'Lisszabonban', BUD: 'Budapesten', VIE: 'Bécsben', FRA: 'Frankfurtban', ZRH: 'Zürichben', SJO: 'Costa Ricán', LIR: 'Costa Ricán', MIA: 'Miamiban', SDQ: 'Santo Domingóban', DXB: 'Dubajban', DOH: 'Dohában', MLE: 'a Maldív-szigeteken', CMB: 'Sri Lankán' };
  const UT = { SJO: 'Costa Rica', LIR: 'Costa Rica', MLE: 'Maldív-szigetek', CMB: 'Sri Lanka' }, uti = ap => UT[ap] || HELY[ap];
  const MARAD = { Lisszabon: 'Lisszabonban', Samaná: 'Samanán', Miami: 'Miamiban', 'Costa Rica': 'Costa Ricán', Maldív: 'a Maldív-szigeteken', 'Sri Lanka': 'Sri Lankán' };
  const kozos = (a, b, c, e) => Math.max(0, Math.min(b, e) - Math.max(a, c)), alv = (a, b) => [-1440, 0, 1440].reduce((n, o) => n + kozos(a, b, LE + o, FEL + 1440 + o), 0);
  const ora = n => { n = (Math.round(n) % 1440 + 1440) % 1440; return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };
  const perc = t => { const [a, b] = ido(t).split(':'); return a * 60 + +b; }, oo = t => ora(perc(t)), datum = t => t.split(' ')[0], nagy = s => s[0].toUpperCase() + s.slice(1);
  const hetnap = t => { const [m, n] = datum(t).split('-'); return ['vasárnap', 'hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat'][new Date(Date.UTC(2027, m - 1, n)).getUTCDay()]; };
  const szak = t => { const p = perc(t); return p < 300 ? 'éjjel' : p < 600 ? 'reggel' : p < 720 ? 'délelőtt' : p < 780 ? 'délben' : p < 1080 ? 'délután' : p < 1320 ? 'este' : 'késő este'; };
  const masnap = t => perc(t) < 300 ? 'éjfél után' : `másnap ${szak(t)}`;
  const hossz = n => `${Math.floor(n / 60)} ${n % 60 ? `óra ${n % 60} percet` : 'órát'}`;

  // Oli éjszakája az ő órája szerint: odafelé az otthoni, hazafelé a nyaraláson megszokott idő
  function oli(v, haza) {
    const l = haza ? v.b : v.o, tz = haza ? TZ[l[0][1]] : 1, nap0 = Math.floor((utc(l[0][1], l[0][2]) + tz * 60) / 1440) * 1440, m = (ap, t) => utc(ap, t) + tz * 60 - nap0, n1 = x => (x % 1440 + 1440) % 1440;
    const f = l.map(x => [m(x[1], x[2]), m(x[3], x[4])]), ind = n1(f[0][0]), vege = f[f.length - 1][1], r = [], rov = [], mond = t => haza ? `az ő órája szerint ekkor ${ora(t)} van` : `otthon ekkor ${ora(t)} van`;
    if (ind < FEL) { r.push(`Éjjel fel kell ébreszteni: ${ora(ind - 120)}-kor már a reptéren kell lennetek.`); rov.push(`${ora(ind - 120)}-kor már a reptéren`); }
    else if (ind - LE >= 30) { r.push(`Lefekvésidőben még a reptéren lesztek, csak a gépen, ${ora(ind)} után tud elaludni.`); rov.push(`${ora(ind)} után alhat el`); }
    let kelt = 0;
    f.slice(1).forEach((x, i) => { const a = f[i][1]; if (alv(a, x[0]) < 30) return; kelt = 1; const este = n1(a) >= LE && n1(a) < 1260; r.push(este ? `${HOL[l[i][3]]} épp lefekvésidőben szálltok át, ${mond(a)}.` : `${l[i][3] === 'MLE' ? 'Maléban' : HOL[l[i][3]]} fel kell ébreszteni az átszálláshoz, ${mond(a)}.`); rov.push(este ? `${ora(a)}-kor átszállás` : `${ora(a)}-kor ébresztés`); });
    const veg = kozos(n1(vege), n1(vege) + 1, 1320, 1440) || n1(vege) < FEL - 30;
    if (veg) { kelt = 1; r.push(`Leszálláskor fel kell ébreszteni, ${mond(vege)}. ${!haza ? 'A szálláson' : v.g ? 'Hazafelé az autóban' : 'Otthon'} alszik tovább.`); rov.push(`${ora(vege)}-kor ébresztés`); }
    const egy = Math.max(...f.map(x => alv(x[0], x[1])));
    if (egy >= 120) r.push(`A gépen egyben legfeljebb ${hossz(egy)} aludhat.`);
    else if (!r.length) r.push(v.g && haza ? 'Végig nappal repültök.' : egy ? 'Nem kell felébreszteni. Kicsit később fekszik le, de már a szálláson.' : 'Végig nappal repültök.');
    if (v.g && haza && !veg) r.push(`Bécsben az ő órája szerint már ${ora(vege)} van, úgyhogy hazafelé az autóban fog elaludni.`);
    if (!kelt && ind >= FEL) rov.push('nem kell felébreszteni');
    return { t: r.join(' '), rov: rov.join(', '), baj: kelt || ind < FEL || ind - LE >= 30 };
  }

  // ── Skyscanner: a keresés az indulási időre szűrve, így csak a kiválasztott járat jön be. Ellenőrizve 2026. dec. 31-én ──
  const SKY = { 'cr0': [1042408], 'mi0': [865310, 254126], 'mi1': [861125, 254126], 'mi2': [810807, 329814], 'em0': [1090000, 211310], 'em1': [1055100, 211310], 'em2': [1178800, 211310], 'em3': [1299730], 'os0': [1024700, 227400], 'li0': [70104, 510638, 491069, 72865], 'li1': [70104, 510638, 491069, 72865], 'sa0': [580122, 296595], 'sa1': [580122, 496348] }; // hármótokra
  const U0 = v => U.find(u => u.v.includes(v));
  function jegyek(v) {
    const u = U0(v), sz = v.sz || (u.id === 'sa' && [[v.o, v.b], [v.k, v.k2]]) || (v.k && v.t.length === 1 ? [[v.o, v.k, v.b]] : v.k ? [[v.o, v.b], [v.k]] : [[v.o, v.b]]);
    return sz.map((s, i) => {
      const p = s.map(l => [l[0][1], l[l.length - 1][3], datum(l[0][2]), perc(l[0][2])]), retur = p.length === 2 && p[0][0] === p[1][1] && p[0][1] === p[1][0], ap = x => x.toLowerCase(), ym = x => '27' + x.replace('-', '');
      const ut = p.length === 1 || retur ? `flights/${ap(p[0][0])}/${ap(p[0][1])}/${p.map(x => ym(x[2])).join('/')}/` : `d/${p.map(x => `${ap(x[0])}/2027-${x[2]}/${ap(x[1])}`).join('/')}/`;
      return { s, mle: i ? '' : /délutáni/.test(v.n) ? `Maléba ${oo(v.o[1][4])}` : v.g ? `Colombóba ${oo(v.o[1][4])}` : '', ar: SKY[u.id + u.v.indexOf(v)][i], mi: u.id === 'sa' && i ? 'retúrjegy Miamiból' : p.length === 1 ? 'egyirányú jegy' : p.length === 3 ? 'egy jegy mindhárom útra' : v.sz && i === 2 ? 'egy jegy oda Costa Ricára és vissza Miamiba' : 'egy jegy az oda- és a hazaútra', url: `https://www.skyscanner.hu/transport/${ut}?adultsv2=2&childrenv2=3&cabinclass=economy${ut[0] === 'f' ? `&rtn=${retur ? 1 : 0}` : ''}&departure-times=${p.map(x => `${x[3] - 2}-${x[3] + 2}`).join(',')}` };
    });
  }
  const idok = s => s.map(l => `${HELY[l[0][1]]} ${oo(l[0][2])}`).join(', ');
  const skyLink = (j, h) => `<a class="jm-s" href="${j.url}" target="_blank" rel="noopener"><span>Ez a járat a Skyscanneren<small>${j.mi}, indulás: ${idok(j.s)}${j.mle ? `. A listából a ${j.mle}-kor érkezőt válasszátok.` : ''}</small></span><b>${h.ft(h.sh(j.ar))}</b></a>`;

  // ── napi menetrend: helyi és budapesti idő külön oszlopban ──
  function menet(v, l, fajta) {
    const h = H(), elso = l[0], ut = l[l.length - 1], d0 = datum(elso[2]), be = v.g && fajta === 'oda', sorok = [];
    // percek → óra, és a dátum, ha már nem az indulás napja
    const cella = (n, k) => { const dt = new Date(n * 6e4), md = `${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(dt.getUTCDate()).padStart(2, '0')}`; return `<td data-k="${k}"><b>${ora(n)}</b>${md === d0 ? '' : `<small>${nap(md)}, ${hetnap(md)}</small>`}</td>`; };
    const ido2 = (ap, n, szov, c = '') => sorok.push(`<tr class="${c}"><th scope="row">${szov}</th>${cella(n + TZ[ap] * 60, 'helyi')}${cella(n + 60, 'budapesti')}</tr>`), koz = (szov, c) => sorok.push(`<tr class="${c}"><td colspan="3">${szov}</td></tr>`);
    const n0 = utc(elso[1], elso[2]);
    if (be) ido2('BUD', n0 - 300, 'Induljatok Bécsbe', 'm');
    ido2(elso[1], Math.round((n0 - 120) / 5) * 5, 'Reptérre érni', 'm');
    l.forEach((x, i) => {
      if (i) { const e = l[i - 1], kulon = x[5]; koz(`Átszállás ${x[1] === 'MLE' ? 'Maléban' : HOL[x[1]]}: <b>${T(wait(e, x))}</b>${kulon ? '. Külön jegy, újra be kell csekkolni.' : ''}`, 'w'); }
      ido2(x[1], utc(x[1], x[2]), `Indulás: ${HELY[x[1]]}`, 'f');
      koz(`Repülés: <b>${T(dur(x))}</b> <small>${x[0]}</small>`, 'r');
      ido2(x[3], utc(x[3], x[4]), `Érkezés: ${HELY[x[3]]}`, 'f v');
    });
    if (v.g && fajta === 'haza') ido2('BUD', utc(ut[3], ut[4]) + 240, 'Otthon vagytok, kb.', 'm');
    const kul = datum(ut[4]) !== d0, tav = Math.round((Date.parse(`2027-${datum(ut[4])}`) - Date.parse(`2027-${d0}`)) / 864e5), o = fajta === 'kozben' ? null : oli(v, fajta === 'haza'), z = (ap, t) => TZ[ap] === 1 ? '' : 'helyi idő szerint ';
    return `<section class="jm"><div class="kj-h"><h3>${nagy(nap(elso[2]))}, ${hetnap(elso[2])}: ${uti(elso[1])} → ${uti(ut[3])}</h3>${sziv(l)}</div>
      <p class="jm-f">${nagy(`${z(elso[1])}${szak(elso[2])}`)} ${oo(elso[2])}-kor indul a gépetek${be ? ' Bécsből' : ''}, ${TZ[elso[1]] === TZ[ut[3]] || fajta !== 'haza' && TZ[elso[1]] !== 1 ? '' : z(ut[3])}${tav > 1 ? `${nap(ut[4])}, éjfél után` : kul ? masnap(ut[4]) : szak(ut[4])} ${oo(ut[4])}-kor ${HOL[ut[3]]} vagytok.</p>
      <div class="jm-g"><table class="jm-t"><thead><tr><td></td><th scope="col">Helyi idő</th><th scope="col">Budapesti idő</th></tr></thead><tbody>${sorok.join('')}</tbody></table><div class="jm-b">${l.length > 1 ? `<p class="jm-o">Felszállástól leszállásig összesen <b>${T(sum(l))}</b>.</p>` : ''}${ut[3] === 'SDQ' ? `<p class="jm-o">Santo Domingóból Las Terrenasba kb. két és fél óra az út. ${perc(ut[4]) > 960 ? 'Este nyolc körül, már sötétben értek oda, ezért foglaljatok előre sofőrt.' : 'Ezzel a géppel este hét körül ott vagytok, az út nagy része még világosban telik.'}</p>` : ''}${elso[1] === 'SDQ' ? `<p class="jm-o">Las Terrenasból ${perc(elso[2]) < 960 ? 'reggel kilenc' : 'délelőtt tizenegy'} körül kell elindulni.</p>` : ''}${ut[3] === 'LIR' ? '<p class="jm-o">Liberiából a papagayói strandok becslésünk szerint fél–egy óra autóval.</p>' : ''}
      ${o ? `<p class="jm-a${o.baj ? ' baj' : ''}"><b>Oli alvása</b>${o.t}</p>` : ''}
      ${kepest(v, l, fajta)}${jegyek(v).filter(j => j.s.some(q => q.some(x => l.includes(x)))).map(j => skyLink(j, h)).join('')}</div></div></section>`;
  }
  const ott = x => `<p class="jm-e"><b>${x[2] ? x[1] - 1 : x[1]} éjszaka ${MARAD[x[0]]}</b><span>${x[2] ? `a ${x[1]}. éjjel már a reptérre mentek` : x[3] || `${x[1] - 1} teljes nap`}</span></p>`.replace('0 teljes nap', 'másnap mentek tovább');

  // ── kedvenc járatok: egy irány = egy kulcs, az első bejelölt a viszonyítási alap ──
  const NEV = { oda: 'Odaút', kozben: 'Továbbutazás', haza: 'Hazaút' };
  const kulcs = l => { const a = l[0], b = l[l.length - 1], t = x => x.replace(/\D/g, ''); return a[1] + t(a[2]) + b[3] + t(ido(b[4])); };
  const utak = v => [...(v.e ? [['kozben', v.e]] : []), ['oda', v.o], ...[v.k, v.k2].filter(Boolean).map(l => ['kozben', l]), ['haza', v.b]];
  const par = l => uti(l[0][1]) + uti(l[l.length - 1][3]); // továbbutazást csak ugyanazon a szakaszon van értelme mérni
  const MIND = {}; U.forEach(u => u.v.forEach((v, i) => utak(v).forEach(([f, l]) => { const k = kulcs(l); MIND[k] = MIND[k] || { k, u, v, i, f, l }; })));
  const kedv = () => (S.k || []).filter(k => MIND[k]), alap = f => { const l = kedv().filter(k => MIND[k].f === f); return MIND[l.includes((S.a || {})[f]) ? S.a[f] : l[0]]; };
  const elo = n => n ? `${n > 0 ? '+' : '−'}${T(Math.abs(n))}` : 'ugyanannyi';
  function kedvValt(k) { const f = MIND[k].f, volt = kedv().includes(k); S.k = volt ? kedv().filter(x => x !== k) : [...kedv(), k]; save(); if (!volt) H().toast(alap(f).k === k ? `Elmentve. Ehhez mérjük a többi ${{ oda: 'odautat', kozben: 'továbbutazást', haza: 'hazautat' }[f]}.` : 'Elmentve a kedvencek közé.'); }
  const sziv = l => { const k = kulcs(l), on = kedv().includes(k); return `<button class="kj-s${on ? ' on' : ''}" data-kedv="${k}" aria-pressed="${on}"><i aria-hidden="true">${on ? '♥' : '♡'}</i>Kedvenc</button>`; };
  // mennyivel más, mint a kedvenc ugyanebben az irányban
  function kepest(v, l, fajta) {
    const a = alap(fajta); if (!a || fajta === 'kozben' && par(l) !== par(a.l)) return ''; const k = kulcs(l);
    if (a.k === k) return `<p class="kj-k alap"><b>Ehhez mérjük a többit.</b></p>`;
    const d = sum(l) - sum(a.l), at = l.length - a.l.length, r = [d ? `<li><b>${T(Math.abs(d))}</b> ${d > 0 ? 'hosszabb' : 'rövidebb'}</li>` : '<li>Ugyanolyan hosszú</li>'];
    if (at) r.push(`<li><b>${Math.abs(at)}</b> átszállással ${at > 0 ? 'több' : 'kevesebb'}</li>`);
    if (fajta !== 'kozben') r.push(`<li>Oli itt: ${oli(v, fajta === 'haza').rov}<br>Oli ott: ${oli(a.v, fajta === 'haza').rov}</li>`);
    if (v.g && !a.v.g && fajta !== 'kozben') r.push(`<li>Az út ${fajta === 'oda' ? 'Bécsbe' : 'Bécsből'} ezen felül jön</li>`);
    if (fajta === 'oda' && !v.e !== !a.v.e) r.push(`<li>${v.e ? `Előző nap még <b>${T(sum(v.e))}</b> repülés Lisszabonba` : 'Nem kell előző nap Lisszabonba repülni'}</li>`);
    if (fajta === 'oda') { const p = ara(v) - ara(a.v), h = H(); r.push(p ? `<li>A teljes repjegy <b>${h.ft(h.sh(Math.abs(p)))}</b>-tal ${p > 0 ? 'drágább' : 'olcsóbb'}</li>` : '<li>A teljes repjegy ugyanannyi</li>'); }
    return `<div class="kj-k"><b>A kedvencetekhez képest</b><small>${HELY[a.l[0][1]]} → ${HELY[a.l[a.l.length - 1][3]]}, ${nap(a.l[0][2])} ${oo(a.l[0][2])}</small><ul>${r.join('')}</ul></div>`;
  }
  function kedvencek() {
    const K = kedv(); if (!K.length) return '<p class="kj-u">Tetszik egy járat? Jelöljétek be lejjebb a szívecskével, és a többit ahhoz mérjük.</p>';
    return `<section class="kj"><header><h2>Kedvenc járataitok</h2><button data-jkuld>Kedvencek küldése</button></header>${Object.keys(NEV).filter(f => alap(f)).map(f => `<h3>${NEV[f]}</h3><ul>${K.filter(k => MIND[k].f === f).map(k => { const x = MIND[k], l = x.l, z = l[l.length - 1], a = alap(f).k === k, kul = datum(l[0][2]) !== datum(z[4]); return `<li class="${a ? 'on' : ''}" style="--c:${x.u.c}"><button class="kj-s on" data-kedv="${k}" aria-pressed="true" aria-label="Kivétel a kedvencek közül: ${HELY[l[0][1]]} – ${HELY[z[3]]}"><i aria-hidden="true">♥</i></button><button class="kj-n" data-nyit="${k}"><b>${HELY[l[0][1]]} → ${HELY[z[3]]}</b><span>${nap(l[0][2])} ${oo(l[0][2])}, helyi idő szerint ${kul ? `${nap(z[4])} ` : ''}${oo(z[4])}-kor érkezik</span><span>${T(sum(l))}, ${l.length - 1 ? `${l.length - 1} átszállás` : 'közvetlen'}${a || f === 'kozben' && par(l) !== par(alap(f).l) ? '' : `, az alaphoz képest ${elo(sum(l) - sum(alap(f).l))}`}</span></button><button class="kj-a" data-alap="${k}" aria-pressed="${a}">${a ? 'Ez az alap' : 'Legyen ez az alap'}</button></li>`; }).join('')}</ul>`).join('')}</section>`;
  }

  function valaszto(sel) {
    const h = H(); return `<div class="jv" role="group" aria-label="Melyik út?">${SOR.map(u => `<button data-sel="${u.id}" class="${u === sel ? 'on' : ''}" aria-pressed="${u === sel}" style="--c:${u.c}"><img src="${IMG(u.img, 700)}" alt=""><span><b>${u.n}</b><em>${h.ft(h.sh(ara(cur(u))))}</em></span></button>`).join('')}</div>`;
  }
  function tabla(sel) {
    const kul = (f, l) => { const a = alap(f); return a ? `<small>${a.k === kulcs(l) ? '♥ ez az alap' : elo(sum(l) - sum(a.l))}</small>` : ''; };
    const h = H(), K = ['Repülőjegy', 'Odaút', 'Hazaút', 'Oli odafelé, otthoni idő szerint'];
    return `<table class="jt"><thead><tr><th scope="col">Út</th>${K.map(k => `<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${SOR.map(u => { const v = cur(u); return `<tr class="${u === sel ? 'on' : ''}" style="--c:${u.c}"><th scope="row">${u.n}</th>${[h.ft(h.sh(ara(v))), T(sum(v.o)) + (v.g ? ' + út Bécsbe' : v.e ? ` + előző nap ${T(sum(v.e))}` : '') + kul('oda', v.o), T(sum(v.b)) + (v.g ? ' + út Bécsből' : '') + kul('haza', v.b), oli(v).rov].map((c, i) => `<td data-k="${K[i]}">${c}</td>`).join('')}</tr>`; }).join('')}</tbody></table>`;
  }
  function reszlet(u) {
    const v = cur(u), h = H(), l = utak(v).flatMap(x => x[1]), t = Math.abs(TZ[v.b[0][1]] - 1);
    return `<article class="jr" id="menetrend" style="--c:${u.c}"><header><h2>${u.n}</h2><p class="jr-a"><strong>${h.ft(h.sh(ara(v)))}</strong> repülőjegy, ${h.vx()}</p><p class="jr-s">+ szállás, becslés: kb. ${h.ft(h.sh(szallas(v)))}${v.st.some(x => x[0] === 'Miami Beach') ? `, ebből Miami ${h.ft(Math.round(h.sh(333035 / 3 * v.st.find(x => x[0] === 'Miami Beach')[1]) / 1e3) * 1e3)}` : ''}${v.g ? ' + az út Bécsbe és vissza' : ''}</p>
      <p class="jr-p jo">${u.jo}</p><p class="jr-p">${u.de}</p>
      ${u.v.length > 1 ? `<h3>Melyik járattal?</h3><div class="jr-v" role="group" aria-label="${u.n}: járatok">${u.v.map((x, i) => `<button data-ja="${u.id}" data-i="${i}" class="${x === v ? 'on' : ''}" aria-pressed="${x === v}"><span>${x.n}</span><em>${h.ft(h.sh(ara(x)))}</em></button>`).join('')}</div>` : ''}</header>
      ${utak(v).map(([f, l], i) => menet(v, l, f) + (v.h[i] ? ott(v.h[i]) : '')).join('')}
      <section class="jm"><h3>Jegyek a Bookingon</h3><p class="jm-o">A fenti Skyscanner-linkek rögtön a kiválasztott járatot nyitják meg. Itt ugyanezek a Bookingon, ott a járatszámokat keressétek.</p><div class="jr-t">${v.t.map(t => `<a href="${t[2]()}" target="_blank" rel="noopener"><span>${t[0]}<small>${t[3]}</small></span><b>${h.ft(h.sh(t[1]))}</b></a>`).join('')}</div>
      <p class="jm-o">Leghosszabb repülés: ${T(Math.max(...l.map(dur)))}. Időeltolódás: ${String(t).replace('.', ',')} óra. Ezt válasszátok, ha ${u.ha}</p></section></article>`;
  }
  function render(main) {
    Utak.leave(); Utak.world();
    const draw = () => {
      const sel = U.find(u => u.id === S.sel) || U[0];
      main.innerHTML = `<div class="ut ja" data-nopp data-uj><header class="ut-top"><h1>Melyik járattal menjünk?</h1><p>Válasszatok egy utat, és lejjebb ott a teljes menetrendje. A helyi és a budapesti idő külön oszlopban áll.</p></header>
      ${valaszto(sel)}${tabla(sel)}${kedvencek()}${reszlet(sel)}
      <div class="ja-v"><button class="ct-ks" data-fel>Másik út választása</button><button class="ct-ks" data-jkuld>Link küldése ezekkel a járatokkal</button></div>
      <p class="note">Fent Booking-árak, a menetrendben Skyscanner-árak, mindkettő 2026. dec. 31-én ellenőrizve (a lisszaboni út 2027. jan. 1-jén, a samanái jan. 2-án), két felnőttre és egy hároméves gyerekre. Az ülésfoglalás nincs benne. A szállás becslés, kényelmes szinten, korábbi keresések éjszakánkénti áraiból. Indulás előtt mindenhol két óra reptéri idővel, Bécsbe három, onnan haza négy órával számoltunk. Oli alvásideje feltételezés: kb. 20:00–6:30.</p></div>`;
      // újrarajzolás úgy, hogy a megnyomott gomb a helyén maradjon
      const ujra = (q, fn, b) => { const y = scrollY, t = b.getBoundingClientRect().top; fn(); save(); draw(); scrollTo({ top: y, behavior: 'instant' }); const e = main.querySelector(q); if (e) { scrollBy({ top: e.getBoundingClientRect().top - t, behavior: 'instant' }); e.focus({ preventScroll: true }); } };
      const gor = e => scrollTo({ top: e.getBoundingClientRect().top + scrollY - 76, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      main.querySelectorAll('[data-sel]').forEach(b => b.onclick = () => { ujra(`[data-sel="${b.dataset.sel}"]`, () => { S.sel = b.dataset.sel; }, b); const e = main.querySelector('#menetrend'); if (e.getBoundingClientRect().top > innerHeight * .6) gor(e); });
      main.querySelectorAll('[data-ja]').forEach(b => b.onclick = () => ujra(`[data-ja="${b.dataset.ja}"][data-i="${b.dataset.i}"]`, () => { S[b.dataset.ja] = +b.dataset.i; }, b));
      main.querySelectorAll('[data-kedv]').forEach(b => b.onclick = () => ujra(`${b.closest('.kj') ? '.kj' : '.jr'} [data-kedv="${b.dataset.kedv}"]`, () => kedvValt(b.dataset.kedv), b));
      main.querySelectorAll('[data-alap]').forEach(b => b.onclick = () => ujra(`[data-alap="${b.dataset.alap}"]`, () => { S.a = { ...S.a, [MIND[b.dataset.alap].f]: b.dataset.alap }; }, b));
      main.querySelectorAll('[data-nyit]').forEach(b => b.onclick = () => { const x = MIND[b.dataset.nyit]; S.sel = x.u.id; if (!utak(cur(x.u)).some(([, l]) => kulcs(l) === x.k)) S[x.u.id] = x.i; save(); draw(); gor(main.querySelector(`.jr [data-kedv="${x.k}"]`).closest('.jm')); });
      main.querySelector('[data-fel]').onclick = () => gor(main.querySelector('.jv'));
      main.querySelectorAll('[data-jkuld]').forEach(b => b.onclick = () => { const K = kedv(), elol = Object.keys(NEV).map(alap).filter(Boolean).map(x => x.k); H().send(`${location.origin}${location.pathname}#/jarat?v=${U.map(idx).join('')}${U.indexOf(sel)}${K.length ? `&k=${[...new Set([...elol, ...K])].join('.')}` : ''}`, 'Melyik járattal menjünk?'); });
    };
    draw();
  }
  // minden úthoz egy számjegy: melyik járat; az utolsó: melyik út van nyitva. A régi, négy utas linkek is működnek
  // a kapott kedvencek a meglévők mellé kerülnek, semmit nem írnak felül
  function applyQuery(q) { const P = new URLSearchParams(q), v = P.get('v') || '', k = (P.get('k') || '').split('.').filter(x => Object.hasOwn(MIND, x)); if (k.length) { S.k = [...new Set([...kedv(), ...k])]; save(); } const ny = U.find(u => u.id === P.get('u')); if (ny) { S.sel = ny.id; save(); } if (!/^\d{4,7}$/.test(v)) return; const n = v.length === 7 ? 6 : v.length === 6 ? 5 : 4; U.slice(0, n).forEach((u, i) => { S[u.id] = u.v[+v[i]] ? +v[i] : 0; }); if (v[n] && U[+v[n]]) S.sel = U[+v[n]].id; save(); }
  return { render, applyQuery, U, dur, sum, wait, ara, oli, MIND };
})();
