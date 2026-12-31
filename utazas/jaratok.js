/* Repülőjáratok: négy lehetőség percre pontosan. Járatszámok, időpontok, árak: Booking.com, 2026. dec. 31., 2 felnőtt + 3 éves, economy. */
window.Jaratok = (() => {
  const TZ = { BUD: 1, VIE: 1, FRA: 1, ZRH: 1, SJO: -6, LIR: -6, MIA: -5, DXB: 4, DOH: 3, MLE: 5, CMB: 5.5 }; // február–március eleje
  const HELY = { BUD: 'Budapest', VIE: 'Bécs', FRA: 'Frankfurt', ZRH: 'Zürich', SJO: 'San José', LIR: 'Liberia', MIA: 'Miami', DXB: 'Dubaj', DOH: 'Doha', MLE: 'Malé', CMB: 'Colombo' };
  const d = x => '2027-' + x, H = () => Utak.help;
  // [járat, honnan, indul, hová, érkezik]
  const A1 = ['LH1333', 'BUD', '02-23 10:00', 'FRA', '02-23 11:45'], SJ = [['LH519', 'SJO', '03-09 21:00', 'FRA', '03-10 14:35'], ['LH1338', 'FRA', '03-10 16:15', 'BUD', '03-10 17:50']];
  const EKB = [['EK649', 'CMB', '03-12 02:40', 'DXB', '03-12 05:45'], ['EK111', 'DXB', '03-12 10:05', 'BUD', '03-12 13:05']], EK1 = ['EK112', 'BUD', '02-26 15:10', 'DXB', '02-26 23:25'];
  const MC = ['SriLankan', 'MLE', '03-03 15:35', 'CMB', '03-03 17:30'], OSB = [['OS22', 'MLE', '02-16 10:25', 'VIE', '02-16 16:15']], OSM = ['SriLankan', 'MLE', '02-03 15:35', 'CMB', '02-03 17:30'], OSK = [['SriLankan', 'CMB', '02-11 13:30', 'MLE', '02-11 14:25']];
  const NO = 'csak kabinbőrönd', AA = ['American Airlines, Miami – Liberia', 265832, () => FLO('MIA', 'LIR', d('02-26')), NO], UL = ['SriLankan, Malé – Colombo', 218040, () => FLO('MLE', 'CMB', d('03-03')), 'poggyász: nézzétek meg foglaláskor'];
  const MI = p => ['Lufthansa / SWISS, Budapest – Miami és San José – Budapest', p, () => FLM([['BUD', 'MIA', d('02-23')], ['SJO', 'BUD', d('03-09')]]), NO];
  const EK = p => ['Emirates, Budapest – Malé és Colombo – Budapest', p, () => FLM([['BUD', 'MLE', d('02-26')], ['CMB', 'BUD', d('03-12')]]), 'fejenként 25 kg feladott bőrönd benne van'];
  const OS = [['Austrian, Bécs – Malé retúr', 1091399, () => FL('VIE', 'MLE', d('02-02'), d('02-16')), NO], ['SriLankan, Malé – Colombo retúr', 353352, () => FL('MLE', 'CMB', d('02-03'), d('02-11')), 'poggyász: nézzétek meg foglaláskor']];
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
    { id: 'os', n: 'Sri Lanka + Maldív, Bécsből', img: 'Dhoani_view_of_Ukulhas.jpg', c: '#6a4c9c', al: 'Austrian, SriLankan', d: 1, jo: 'A két hosszú repülés közvetlen, odafelé Oli közel kilenc órát alhat egyben a gépen.', de: 'Bécsbe is el kell jutni, érkezés után Maléban sokat kell várni, és hazafelé közel tíz óra repülés nappal.', ha: 'a közvetlen hosszú repülés a legfontosabb, és nem zavar a bécsi indulás.',
      v: [{ n: 'Késő esti indulás, 21:35', ej: '8 éj Sri Lanka, 5 éj Maldív', h: [['Sri Lanka', 8], ['Maldív', 5]], t: OS, o: [['OS19', 'VIE', '02-02 21:35', 'MLE', '02-03 10:30'], OSM], k: OSK, b: OSB, g: 1, st: [['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 4], ['Dhiffushi', 5]] },
        { n: 'Kora esti indulás, 19:50', ej: '8 éj Sri Lanka, 5 éj Maldív', h: [['Sri Lanka', 8], ['Maldív', 5]], t: OS, o: [['OS21', 'VIE', '02-02 19:50', 'MLE', '02-03 08:45'], OSM], k: OSK, b: OSB, g: 1, st: [['Negombo', 2], ['Udawalawe', 2], ['Unawatuna', 4], ['Dhiffushi', 5]] }] },
  ];
  const S = (() => { try { return JSON.parse(localStorage.getItem('jarat') || '{}'); } catch { return {}; } })();
  const save = () => { try { localStorage.setItem('jarat', JSON.stringify(S)); } catch { /* privát mód */ } };
  const idx = u => u.v[S[u.id]] ? S[u.id] : u.d || 0, cur = u => u.v[idx(u)];
  const utc = (ap, t) => { const [md, h] = t.split(' '), [m, n] = md.split('-'), [a, b] = h.split(':'); return Date.UTC(2027, m - 1, n, a, b) / 6e4 - TZ[ap] * 60; };
  const dur = l => utc(l[3], l[4]) - utc(l[1], l[2]), wait = (a, b) => utc(b[1], b[2]) - utc(a[3], a[4]), sum = l => utc(l[l.length - 1][3], l[l.length - 1][4]) - utc(l[0][1], l[0][2]);
  const T = n => { n = Math.round(n); return `${n >= 60 ? `${Math.floor(n / 60)} ó` : ''}${n % 60 ? `${n >= 60 ? ' ' : ''}${n % 60} p` : ''}`; }, ido = t => t.split(' ')[1], nap = t => { const [m, n] = t.split(' ')[0].split('-'); return `${m === '02' ? 'febr.' : 'márc.'} ${+n}.`; };
  const ara = v => v.t.reduce((n, x) => n + x[1], 0);
  function szallas(v) { // kényelmes szint, az oldalon már szereplő éjszakánkénti árakból
    const ej = {}; ['slm-bud', 'mcr-ve'].forEach(k => Utak.calc(k, 1).stops.forEach(x => { const n = x.s.k === 'isl' ? 'Dhiffushi' : x.s.n; ej[n] = ej[n] || x.o.p / x.n; }));
    return Math.round(v.st.reduce((n, [k, e]) => { const c = CRA.szallas[k]; return n + (c ? c[1][2] / c[1][3] : ej[k]) * e; }, 0) / 1e4) * 1e4;
  }

  // ── idősáv: odafelé a magyar, hazafelé a nyaralás helyi ideje szerint ──
  const FEL = 390, LE = 1200; // Oli kb. 20:00 és 6:30 között alszik
  function sav(v, haza) {
    const l = haza ? v.b : v.o, tz = haza ? TZ[l[0][1]] : 1, d0 = l[0][2].split(' ')[0], korai = haza && +ido(l[0][2]).split(':')[0] < 6;
    const base = Date.UTC(2027, d0.split('-')[0] - 1, +d0.split('-')[1] - (korai ? 1 : 0)) / 6e4, m = (ap, t) => utc(ap, t) + tz * 60 - base, s = [];
    const i0 = m(l[0][1], l[0][2]); if (v.g && !haza) s.push(['g', i0 - 300, i0 - 120, 'Út Bécsbe']);
    s.push(['r', i0 - 120, i0, HELY[l[0][1]]]); // két óra a reptéren indulás előtt
    l.forEach((x, i) => { if (i) s.push(['w', m(l[i - 1][3], l[i - 1][4]), m(x[1], x[2]), HELY[x[1]]]); s.push(['f', m(x[1], x[2]), m(x[3], x[4]), x[0]]); });
    if (v.g && haza) { const e = m(l[0][3], l[0][4]); s.push(['g', e, e + 240, 'Út Bécsből haza']); }
    return s;
  }
  const kozos = (a, b, c, e) => Math.max(0, Math.min(b, e) - Math.max(a, c));
  const NSZ = [['délelőtt', 360, 720], ['délután', 720, 1080], ['este', 1080, 1260], ['éjjel', 1260, 1800]];
  const napszak = s => NSZ.map(([n, a, b]) => [n, s.reduce((q, x) => q + [-1440, 0, 1440].reduce((z, o) => z + kozos(x[1], x[2], a + o, b + o), 0), 0)]).filter(x => x[1]);
  const ora = n => { n = (Math.round(n) % 1440 + 1440) % 1440; return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; };
  const alv = (a, b) => kozos(a, b, LE, FEL + 1440) + kozos(a, b, LE - 1440, FEL);
  const BAN = { Dubaj: 'Dubajban', Doha: 'Dohában', Zürich: 'Zürichben', Malé: 'Maléban', Frankfurt: 'Frankfurtban' };
  // mi vág bele Oli éjszakájába: reptér és beszállás, átszállás, leszállás
  function gond(v, haza) {
    const s = sav(v, haza), r = [], q = s.find(x => x[0] === 'r'), ind = (q[2] % 1440 + 1440) % 1440, k = alv(q[1], q[2]);
    if (ind < FEL) r.push(`az éjszaka közepén, ${ora(q[1])}-kor már a reptéren kell lennetek, ${ora(q[2])}-kor indul a gép`);
    else if (k >= 30) r.push(`${ora(q[2])}-kor száll fel a gép, ezért elalvásidőben, 20:00 után még ${T(ind - LE)} a reptéren telik`);
    s.filter(x => x[0] === 'w' && alv(x[1], x[2]) >= 30).forEach(w => r.push(`${BAN[w[3]]} ${ora(w[1])}-kor fel kell ébreszteni az átszálláshoz${v.t.length > 1 && w[2] - w[1] > 300 ? `, és ${T(w[2] - w[1])} várakozás következik` : ''}`));
    const e = s.filter(x => x[0] === 'f').pop(); if (kozos(e[2] - 1, e[2], 1320, FEL + 1410)) r.push(`leszálláskor, ${ora(e[2])}-kor fel kell ébreszteni`);
    const egy = Math.max(...s.filter(x => x[0] === 'f').map(x => alv(x[1], x[2])));
    return { r, egy: egy >= 30 ? egy : 0, baj: ind < FEL || k > 60 || s.some(x => x[0] === 'w' && alv(x[1], x[2]) >= 30) };
  }
  const teljes = h => `${h[1]} éj, ${h[1] - 1} teljes nap`;
  // állomások: szám az ábrán = szám a listában
  function allomas(l, haza, k0 = 0) {
    const tz = haza ? TZ[l[0][1]] : 1, oli = (ap, t) => TZ[ap] === tz ? '' : `<small>Oli órája szerint ${ora(utc(ap, t) + tz * 60)}</small>`, n = l.length;
    return `<ol class="ja-al">${l.map((x, i) => `<li><i>${i + 1 + k0}</i><b>${HELY[x[1]]}</b><span>${i ? `érkezés ${ido(l[i - 1][4])}, indulás ${ido(x[2])}` : `${nap(x[2])}, indulás ${ido(x[2])}`}</span>${i ? `<em>${T(wait(l[i - 1], x))} átszállás</em>` : ''}${i ? oli(x[1], l[i - 1][4]) : ''}</li><li class="ny"><span>${T(dur(x))} repülés</span><small>${x[0]}</small></li>`).join('')}<li class="c"><i>${n + 1 + k0}</i><b>${HELY[l[n - 1][3]]}</b><span>${l[0][2].split(' ')[0] !== l[n - 1][4].split(' ')[0] ? nap(l[n - 1][4]) + ', ' : ''}érkezés ${ido(l[n - 1][4])}</span>${oli(l[n - 1][3], l[n - 1][4])}</li></ol>`;
  }
  const VEG = haza => haza ? 2700 : 2460;
  function rajz(nev, s, l, b, k0 = 0) {
    const a = 360, x = n => (n - a) / (b - a) * 100, ej = [0, 1440].map(o => [Math.max(a, LE + o), Math.min(b, FEL + 1440 + o)]).concat([[a, FEL]]).filter(z => z[1] > z[0]);
    const f = s.filter(z => z[0] === 'f'), pont = [[f[0][1], HELY[l[0][1]]], ...f.slice(1).map((z, i) => [(f[i][2] + z[1]) / 2, HELY[l[i + 1][1]]]), [f[f.length - 1][2], HELY[l[l.length - 1][3]]]];
    return `<div class="ja-po" aria-hidden="true">${pont.map((z, i) => `<span class="${i === 0 || x(z[0]) > 90 || (pont[i + 1] && x(pont[i + 1][0]) - x(z[0]) < 11 && i) ? 'e' : 'v'}" style="left:${x(z[0])}%"><i>${i + 1 + k0}</i><b>${z[1]}</b></span>`).join('')}</div>
      <div class="ja-sv" role="img" aria-label="${nev}: ${s.map(z => `${{ f: 'repülés', w: 'átszállás', r: 'reptér', g: 'autó' }[z[0]]} ${ora(z[1])}–${ora(z[2])}`).join(', ')}">${ej.map(z => `<u style="left:${Math.max(0, x(z[0]))}%;width:${x(z[1]) - Math.max(0, x(z[0]))}%"></u>`).join('')}${s.map(z => { const e = Math.max(0, x(z[1])); return `<i class="${z[0]}" style="left:${e}%;width:${x(z[2]) - e}%"><span>${T(z[2] - z[1])}</span></i>`; }).join('')}</div>`;
  }
  function sor(u, haza) {
    const v = cur(u), s = sav(v, haza), l = haza ? v.b : v.o, g = gond(v, haza), k = v.k && v.k[0], h = v.h, ks = k && sav({ b: v.k, t: [] }, 1);
    const meg = !haza && k ? `<div class="ja-to"><p class="ja-me"><b>Itt megálltok: ${h[0][0]}, ${teljes(h[0])}.</b> Utána továbbrepültök, és ${h[1][2] ? '8–9' : h[1][1]} éj következik itt: ${h[1][0]}.</p><h3>Tovább ${nap(k[2])}: ${HELY[k[1]]} – ${HELY[k[3]]}, ${T(dur(k))} repülés</h3>${rajz('Tovább', ks, v.k, VEG(0), v.o.length)}${allomas(v.k, 1, v.o.length)}<p class="ja-nsz">Reptéri idővel együtt <b>kb. ${T(Math.round((dur(k) + 120) / 5) * 5)}</b>: ${HELY[k[1]]} repterén ${ora(Math.round(ks[0][1] / 5) * 5)} körül kell ott lenni, a gép ${ido(k[4])}-kor száll le.${k[3] === 'LIR' ? ' Onnan a papagayói strandok becslésünk szerint fél–egy óra autóval.' : ''}</p></div>` : haza && k ? `<p class="ja-me"><b>Előtte itt vagytok: ${h[1][0]}, ${h[1][2] ? `${h[1][1]} éj, ${h[1][2]}` : teljes(h[1])}.</b> Ide ${nap(k[2])} értek: ${HELY[k[1]]} ${ido(k[2])} → ${HELY[k[3]]} ${ido(k[4])}.</p>` : '';
    return `<div class="ja-r" style="--c:${u.c}"><div class="ja-rn"><b>${u.n}</b><small>${v.n}</small></div><div class="ja-rs">${haza ? meg : ''}${rajz(u.n, s, l, VEG(haza))}
      ${allomas(l, haza)}<p class="ja-nsz">Az első felszállástól az utolsó leszállásig <b>${T(sum(l))}</b>. Ebből ${napszak(s.filter(z => z[0] === 'f' || z[0] === 'w')).map(z => `${z[0]} ${T(z[1])}`).join(', ')}.${v.g ? ` Ehhez jön ${haza ? 'az út Bécsből haza, kb. 4 ó' : 'az út Bécsbe, kb. 3 ó'}.` : ''}</p>
      <p class="${g.baj ? 'ja-ro' : g.r.length ? 'ja-kz' : 'ja-jo'}"><b>Oli alvása:</b> ${g.r.length ? g.r.join('; ') + '.' : 'az út nem vágja ketté az éjszakáját.'} ${g.egy && (g.r.length || g.egy > 120) ? `A gépen egyben legfeljebb ${T(g.egy)} alvás fér bele.` : g.r.length ? '' : g.egy ? 'Kicsit később fekszik le, de már a szálláson.' : 'Végig nappal repültök.'}</p>${haza ? '' : meg}</div></div>`;
  }
  // a két hét egy sávban: hol hány éjszaka
  function ketHet(u) {
    const v = cur(u), k = v.k && v.k[0], n = v.h.reduce((q, x) => q + x[1], 0), H2 = { Miami: '#c2542d', 'Costa Rica': '#2f7a45', Maldív: '#0b7f8c', 'Sri Lanka': '#9a6a12' };
    return `<div class="ja-r" style="--c:${u.c}"><div class="ja-rn"><b>${u.n}</b><small>${v.n}</small></div><div class="ja-rs"><div class="ja-kh"><span>${nap(v.o[0][2])}</span>${v.h.map((x, i) => `${i && k ? `<span>${nap(k[2])}<small>${T(dur(k))} repülés</small></span>` : ''}<i style="flex:${x[1] / n * 10};background:${H2[x[0]]}"><b>${x[0]}</b><small>${x[2] ? '8–9 éj' : teljes(x)}</small></i>`).join('')}<span>${nap(v.b[0][2])}</span></div></div></div>`;
  }
  const skala = haza => { const a = 360, b = VEG(haza), o = []; for (let i = a; i <= b; i += 360) o.push(i); return `<div class="ja-sk"><div>${o.map(i => `<span style="left:${(i - a) / (b - a) * 100}%">${ora(i)}</span>`).join('')}</div></div>`; };
  const leg = l => l.map((x, i) => `${i ? `<li class="w">${T(wait(l[i - 1], x))} várakozás, ${HELY[x[1]]}${/SriLankan/.test(x[0]) ? ' (külön jegy, új becsekkolás)' : ''}</li>` : ''}<li><b>${ido(x[2])} → ${ido(x[4])}</b><span>${HELY[x[1]]} – ${HELY[x[3]]}${x[2].split(' ')[0] !== x[4].split(' ')[0] ? ', másnap érkezik' : ''}</span><small>${x[0]} · ${T(dur(x))}</small></li>`).join('');

  function kartya(u) {
    const v = cur(u), h = H(), p = ara(v), sz = szallas(v), o = v.o, b = v.b, z = l => `<span>${nap(l[0][2])}${l[0][2].split(' ')[0] !== l[l.length - 1][4].split(' ')[0] ? ', másnap érkeztek' : ''}</span><b>${ido(l[0][2])} → ${ido(l[l.length - 1][4])}</b><small>${T(sum(l))}, ${l.length - 1 ? `${l.length - 1} átszállás` : 'közvetlen'}</small>`;
    return `<article class="ja-k" style="--c:${u.c}"><div class="ja-ki"><img src="${IMG(u.img, 700)}" alt="" loading="lazy"><h2>${u.n}</h2></div><div class="ja-kb"><p class="ja-ej">${v.ej}</p><p class="ja-ar"><strong>${h.ft(h.sh(p))}</strong><span>repülőjegy, ${h.vx()}</span></p><p class="ja-sz">+ szállás, becslés: kb. ${h.ft(h.sh(sz))}${v.st.some(x => x[0] === 'Miami Beach') ? `, ebből Miami ${h.ft(Math.round(h.sh(333035) / 1e3) * 1e3)}` : ''}${v.g ? '<br>+ az út Bécsbe és vissza' : ''}</p>
      <dl><dt>Oda</dt><dd>${z(o)}</dd><dt>Haza</dt><dd>${z(b)}</dd></dl><p class="ja-pm jo">${u.jo}</p><p class="ja-pm">${u.de}</p>
      ${u.v.length > 1 ? `<div class="ja-v" role="group" aria-label="${u.n}: járatok">${u.v.map((x, i) => `<button data-ja="${u.id}" data-i="${i}" class="${x === v ? 'on' : ''}" aria-pressed="${x === v}"><span>${x.n}</span><em>${h.ft(h.sh(ara(x)))}</em></button>`).join('')}</div>` : ''}</div></article>`;
  }
  function reszlet(u) {
    const v = cur(u), h = H(); return `<article class="ja-d" style="--c:${u.c}"><h3>${u.n}</h3><p class="ja-dn">${v.n}</p><h4>Oda, ${nap(v.o[0][2])}</h4><ol>${leg(v.o)}</ol>${v.k ? `<h4>Közben, ${nap(v.k[0][2])}</h4><ol>${leg(v.k)}</ol>` : ''}<h4>Haza, ${nap(v.b[0][2])}</h4><ol>${leg(v.b)}</ol>
      <div class="ja-t">${v.t.map(t => `<a href="${t[2]()}" target="_blank" rel="noopener"><span>${t[0]}<small>${t[3]}</small></span><b>${h.ft(h.sh(t[1]))}</b></a>`).join('')}</div></article>`;
  }
  function tabla() {
    const h = H(), max = v => Math.max(...[...v.o, ...(v.k || []), ...v.b].map(dur)), R = [
      ['Repülőjegy', v => h.ft(h.sh(ara(v)))], ['Repjegy és szállás együtt, kb.', v => h.m(h.sh(ara(v) + szallas(v)))], ['Odaút', v => T(sum(v.o))], ['Hazaút', v => T(sum(v.b))], ['Leghosszabb repülés', v => T(max(v))], ['Repülések száma', v => v.o.length + (v.k || []).length + v.b.length],
      ['Időeltolódás', v => { const t = TZ[v.b[0][1]] - 1; return `${String(Math.abs(t)).replace('.', ',')} óra`; }], ['Külön jegyek', v => v.t.length === 1 ? 'egy jegy' : v.g ? 'kettő, aznapi csatlakozással' : 'kettő, köztük napok'], ['Feladott bőrönd', v => /25 kg/.test(v.t[0][3]) ? (v.t.length > 1 ? 'a hosszú utakon benne van' : 'benne van') : 'felárért']];
    return `<div class="ja-tb"><table><thead><tr><th></th>${U.map(u => `<th scope="col">${u.n}</th>`).join('')}</tr></thead><tbody>${R.map(([n, f]) => `<tr><th scope="row">${n}</th>${U.map(u => `<td>${f(cur(u))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function render(main) {
    Utak.leave(); Utak.world();
    const draw = () => { main.innerHTML = `<div class="ut ja" data-nopp data-uj><header class="ut-top"><h1>Melyik járattal menjünk?</h1><p>Négy lehetőség, a repülőjegy árával és pontos időpontokkal. Ha egy kártyán másik járatot választotok, az egész oldal ahhoz igazodik.</p></header>
      <div class="ja-g">${U.map(kartya).join('')}</div>
      <section><h2>Hol mennyit vagytok?</h2><p class="ja-l">A dátumok a repülések napjai: indulás, továbbutazás, hazaindulás.</p>${U.map(ketHet).join('')}</section>
      <section><h2>Odaút: hol és mikor szálltok át?</h2><p class="ja-l">A sáv Oli órája szerint mutatja az utat, odafelé ez a magyar idő. Alatta minden városnál a helyi idő áll. A számok az ábrán és a listában ugyanazt a várost jelölik. <span class="ja-j"><span><i class="f"></i>repülés</span><span><i class="w"></i>átszállás</span><span><i class="r"></i>reptér indulás előtt</span><span><i class="g"></i>út Bécsbe</span><span><i class="n"></i>Oli alvásideje, kb. 20:00–6:30</span></span></p>${skala()}${U.map(u => sor(u)).join('')}</section>
      <section><h2>Hazaút: hol és mikor szálltok át?</h2><p class="ja-l">Itt Oli órája a nyaralás helyi ideje, mert addigra már átállt.</p>${skala(1)}${U.map(u => sor(u, 1)).join('')}</section>
      <section><h2>Miben különböznek?</h2>${tabla()}</section>
      <section><h2>Percre pontosan</h2><p class="ja-l">Minden időpont helyi idő szerint. Az árra koppintva a Booking keresése nyílik meg, ott a megadott járatszámokat keressétek.</p><div class="ja-dg">${U.map(reszlet).join('')}</div></section>
      <section><h2>Ezt válasszátok, ha…</h2><ul class="ja-h">${U.map(u => `<li style="--c:${u.c}"><b>${u.n}</b>${u.ha}</li>`).join('')}</ul><button class="ct-ks" data-jkuld>Link küldése ezekkel a járatokkal</button>
        <p class="note">Booking-árak, 2026. dec. 31-én ellenőrizve, két felnőttre és egy hároméves gyerekre. Az ülésfoglalás nincs benne. A szállás becslés, kényelmes szinten, korábbi keresések éjszakánkénti áraiból. Indulás előtt mindenhol két óra reptéri idővel, Bécsbe három, onnan haza négy órával számoltunk. Oli alvásideje feltételezés.</p></section></div>`;
      main.querySelectorAll('[data-ja]').forEach(b => b.onclick = () => { S[b.dataset.ja] = +b.dataset.i; save(); const y = scrollY; draw(); scrollTo({ top: y, behavior: 'instant' }); main.querySelector(`[data-ja="${b.dataset.ja}"][data-i="${b.dataset.i}"]`).focus({ preventScroll: true }); });
      main.querySelector('[data-jkuld]').onclick = () => H().send(`${location.origin}${location.pathname}#/jarat?v=${U.map(idx).join('')}`, 'Melyik járattal menjünk?');
    };
    draw();
  }
  function applyQuery(q) { const v = new URLSearchParams(q).get('v') || ''; if (!/^\d{4}$/.test(v)) return; U.forEach((u, i) => { S[u.id] = u.v[+v[i]] ? +v[i] : 0; }); save(); }
  return { render, applyQuery, U, dur, sum, wait, ara, gond };
})();
