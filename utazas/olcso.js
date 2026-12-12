/* „Mi a legolcsóbb?” fül – 10. kutatás: 2026. dec. 12-i februári árak (Skyscanner árnaptár + Booking.com).
   Minden ár 3 főre összesen. fl = repjegy, st = szállás (e Ft), n = éjszakák száma,
   nEst: az éjszakaszám az utazás dátumaiból számolva (a kutatás nem írta ki). full = becsült teljes költség középértéke (M Ft). */
const CHEAP = [
  { id: 'ssh', name: 'Sharm el-Sheikh', c: 'Egyiptom', img: 'Beaches of Sharm el-Sheikh 02.jpg', ap: 'SSH', dep: '02-07', ret: '02-17', ci: '02-07', n: 10, fl: 133, st: 344, full: 0.65, sea: '22–23 °C', warm: 0, rate: [1, 1, 1, 2],
    hotel: ['Stella Di Mare Beach Hotel & Spa', 'eg/stella-di-mare-beach-spa', '9,0'], flNote: 'közvetlen Wizz Air',
    pro: 'Rövid, közvetlen repülés, és messze a legolcsóbb.', con: 'A tenger hűvös, a klíma nem trópusi. Az út ramadán idejére esik.' },
  { id: 'bjl', name: 'Gambia', c: 'Nyugat-Afrika', img: 'Kololi, Serrekunda, The Gambia (Unsplash).jpg', ap: 'BJL', dep: '02-17', ret: '02-25', ci: '02-18', n: 7, fl: 467, st: 141, warm: 0, mal: 1,
    hotel: ['Riyan Apartment', 'gm/riyan-apartment', '8,3'],
    pro: 'Igazi afrikai környezet: majmok, folyami kirándulások, mangroveerdők.', con: 'Maláriakockázat, ezért Olival kevésbé ajánlott. Csak 7 éj. A tenger ilyenkor hűvösebb.' },
  { id: 'sid', name: 'Zöld-foki-szigetek (Sal)', c: 'Atlanti-óceán', img: 'Sal cape verde santa maria - panoramio.jpg', ap: 'SID', dep: '02-15', ret: '02-24', ci: '02-16', n: 8, fl: 363, st: 255, full: 0.95, sea: '22–23 °C', warm: 0, rate: [1, 1, 1, 2],
    hotel: ['Holiday Properties Moradias Green', 'cv/moradias-santa-maria', '8,2'],
    pro: 'Gyönyörű, hosszú homokos strandok.', con: 'Februárban szeles, a tenger hűvös, és Salon kevés a változatos természeti program.' },
  { id: 'mct', name: 'Omán – Muscat', c: 'Arab-félsziget', img: 'Muttrah Muscat Oman 2011.jpg', ap: 'MCT', dep: '02-18', ret: '02-27', ci: '02-19', n: 8, fl: 392, st: 235, full: 1.05, range: '0,9–1,2', sea: '23–24 °C', warm: 0, rate: [1, 1, 2, 2],
    hotel: ['Tulip Residences Muscat The Village', 'om/tulip-residences-muscat-the-village', '8,9'],
    alt: ['Kényelmesebb Pegasus-járat febr. 15–25., kb. 446 e Ft', 'MCT', '02-15', '02-25'],
    pro: 'Dűnék, tevék, sivatagi tábor, delfinles, oázisok és erődök. Nappal kb. 26 °C.', con: 'Ramadán: az étkezést és a kirándulásokat előre ellenőrizni kell.' },
  { id: 'hrg', name: 'Hurghada', c: 'Egyiptom', img: 'Hurghada Beach Albatros 01.jpg', ap: 'HRG', dep: '02-10', ret: '02-24', ci: '02-10', n: 14, nEst: 1, fl: 133, st: 498, sea: 'hűvös', warm: 0, rate: [1, 1, 1, 2], stay: 'Hurghada',
    pro: 'A leghosszabb út ennyi pénzért: két teljes hét.', con: 'Hűvös tenger, nem trópusi. Az út ramadán idejére esik.' },
  { id: 'auh', name: 'Abu-Dzabi', c: 'Emírségek', img: 'Sheikh_Zayed_Mosque_view.jpg', ap: 'AUH', dep: '02-09', ret: '02-17', ci: '02-10', n: 7, nEst: 1, fl: 459, st: 297, warm: 0, out: 1, stay: 'Abu Dhabi',
    pro: 'Kényelmes, modern város, tengerparttal.', con: 'Korábban kivettétek a listából. Ramadán idejére esik.' },
  { id: 'dxb', name: 'Dubaj', c: 'Emírségek', img: 'Burj Al Arab and Jumeirah Beach (9601659067).jpg', ap: 'DXB', dep: '02-16', ret: '02-26', ci: '02-17', n: 9, nEst: 1, fl: 505, st: 320, warm: 0, stay: 'Dubai',
    pro: 'Rengeteg gyerekprogram, könnyű közlekedés.', con: 'Inkább nagyváros, mint egzotikus természet. Ramadán idejére esik.' },
  { id: 'lgk', name: 'Langkawi', c: 'Malajzia', img: 'Cenang Beach view, Langkawi.jpg', ap: 'KUL', dep: '02-08', ret: '02-22', ci: '02-09', n: 13, fl: 723, st: 142, plus: 1, full: 1.35, range: '1,2–1,5', warm: 1, rate: [2, 2, 2, 2],
    hotel: ['Kapal Terbang Guest House', 'my/kapal-terbang-guest-house-langkawi', '8,3'], flNote: 'csak Kuala Lumpurig',
    pro: 'Dzsungel, majmok, sasok, mangroveerdők, felvonó és függőhíd – majdnem két hét.', con: 'A belföldi járat Langkawira még hozzáadódik. A szállás egyszerűbb, és nem közvetlenül a parton van.' },
  { id: 'hhq', name: 'Hua Hin', c: 'Thaiföld', img: '01 Hua Hin Beach.jpg', ap: 'BKK', dep: '02-19', ret: '02-28', ci: '02-20', n: 8, fl: 659, st: 231, full: 1.20, range: '1,1–1,3', warm: 1, rate: [2, 2, 2, 2],
    hotel: ['Best Western Plus Carapace Hotel Hua Hin', 'th/best-western-plus-carapace-hua-hin', '8,6'], flNote: 'Air China, Bangkokig',
    pro: 'Kb. 31 °C, száraz évszak, gyerekmedence, víziparkok, vadon élő elefántok a Kui Buri parkban. Bangkokból autóval elérhető.', con: 'Csak 8 éj; a bangkoki transzfer még hozzáadódik.' },
  { id: 'mui', name: 'Mui Ne', c: 'Vietnám', img: 'Vietnam, Mui Ne beach, Kitesurfing on the beach.jpg', ap: 'SGN', apGuess: 1, dep: '02-04', ret: '02-17', ci: '02-05', n: 12, nEst: 1, fl: 706, st: 285, full: 1.35, warm: 1, stay: 'Mui Ne',
    pro: 'Meleg tenger és közel két hét egymillió alatt.', con: 'A vietnámi holdújévre (febr. 6.) esik: nagy belföldi utazási hullám. A kite-osok strandja, szeles lehet.' },
  { id: 'cmb', name: 'Sri Lanka – Unawatuna', c: 'Indiai-óceán', img: 'Jungle Beach, Unawatuna, Sri Lanka.jpg', ap: 'CMB', dep: '02-07', ret: '02-18', ci: '02-08', n: 10, fl: 771, st: 230, full: 1.45, range: '1,3–1,6', fullNote: 'szafarival', warm: 1, rate: [2, 2, 2, 2], dest: 'srilanka',
    hotel: ['Kirala House – Unawatuna', 'lk/kirala-house-unawatuna', '9,6'],
    pro: 'Vadon élő elefántok, teknősök, teaültetvények, vonatozás és strand egy úton. Kb. 30 °C.', con: 'A legolcsóbb jegy több átszállásos; az egy átszállásos kb. 1,2 M Ft, vagyis kb. 430 e Ft-tal drágább.' },
  { id: 'sll', name: 'Omán – Salalah', c: 'Arab-félsziget', img: 'Beach near Salalah.jpg', ap: 'SLL', dep: '02-19', ret: '02-28', ci: '02-20', n: 8, nEst: 1, fl: 689, st: 313, warm: 1, stay: 'Salalah',
    pro: 'Melegebb, trópusibb, mint Muscat, hosszú üres strandokkal.', con: 'Muscatnál kb. 375 e Ft-tal drágább. Ramadán idejére esik.' },
  { id: 'znz', name: 'Zanzibár', c: 'Tanzánia', img: 'Kendwa_Beach_(Sunset_Kendwa_Hotel).JPG', ap: 'ZNZ', dep: '02-10', ret: '02-20', ci: '02-11', n: 9, nEst: 1, fl: 736, st: 377, full: 1.50, fullNote: 'szafari nélkül', warm: 1, mal: 1, rate: [2, 1, 2, 1], dest: 'zanzibar', stay: 'Zanzibar',
    pro: 'Klasszikus egzotikus nyaralás, fehér homok.', con: 'Malária: utazásorvos kell. Tanzániai szafarival együtt már kb. 2,8 M Ft.' },
  { id: 'pqc', name: 'Phu Quoc', c: 'Vietnám', img: '2 Phu Quoc beach.jpg', ap: 'PQC', dep: '02-18', ret: '02-28', ci: '02-19', n: 9, fl: 891, st: 297, full: 1.50, range: '1,4–1,6', warm: 1, rate: [2, 1, 2, 2],
    hotel: ['Valley Village Resort Phu Quoc', 'vn/the-valley-village', '9,3'],
    pro: 'A legtöbb gyerekprogram: szafaripark, tenger feletti libegő, akvárium, vízipark, gyerekmedence. Száraz évszak.', con: 'Az állatok itt parkban élnek, nem vadon.' },
  { id: 'mle', name: 'Maldív-szigetek', c: 'Indiai-óceán', img: 'Sandbank._Eriyadu,_Maldives.jpg', ap: 'MLE', dep: '02-05', ret: '02-14', ci: '02-06', n: 8, nEst: 1, fl: 836, st: 443, warm: 1, out: 1, rate: [2, 1, 1, 1], stay: 'Maldives',
    pro: 'A legszebb lagúna és snorkel.', con: 'Önállóan korábban kivettétek: nálatok csak Srí Lankával együtt jön szóba.' },
  { id: 'cun', name: 'Mexikó – Akumal', c: 'Karib-tenger', img: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg', ap: 'CUN', dep: '02-12', ret: '02-22', ci: '02-13', n: 9, nEst: 1, fl: 996, st: 305, full: 1.75, warm: 1, rate: [2, 2, 2, 1], dest: 'mexiko', stay: 'Akumal',
    pro: 'Karibi tenger, teknősök, maja romok és cenoték.', con: 'Hosszú repülés, nagyobb időeltolódás.' },
  { id: 'puj', name: 'Dominikai Köztársaság', c: 'Karib-tenger', img: 'Saona_Island_December_2020.jpg', ap: 'PUJ', dep: '02-10', ret: '02-23', ci: '02-11', n: 12, nEst: 1, fl: 896, st: 504, warm: 1, dest: 'dominika', stay: 'Punta Cana',
    pro: 'Majdnem két hét a Karib-tengernél.', con: 'Hosszú repülés, nagyobb időeltolódás.' },
  { id: 'mba', name: 'Kenya – Diani Beach', c: 'Kelet-Afrika', img: 'Diani_Beach_Ukunda.jpg', ap: 'MBA', dep: '02-09', ret: '02-20', ci: '02-10', n: 10, nEst: 1, fl: 1040, st: 496, full: 2.10, fullNote: 'szafarival', warm: 1, mal: 1, rate: [2, 2, 2, 1], dest: 'kenya', stay: 'Diani Beach',
    pro: 'Big Five szafari és fehér homokos strand.', con: 'Malária: utazásorvos kell. A szafari külön költség.' },
  { id: 'hkt', name: 'Khao Lak', c: 'Thaiföld', img: 'Khao Lak Beach, Thailand.jpg', ap: 'HKT', dep: '02-08', ret: '02-22', ci: '02-09', n: 13, nEst: 1, fl: 873, st: 709, warm: 1, stay: 'Khao Lak',
    pro: 'Nyugodt, hosszú strandok, majdnem két hét.', con: 'Hua Hinnél jóval drágább, főleg a szállás miatt.' },
];

window.Cheap = (() => {
  const S = Object.assign({ basis: 'real', sort: 'total', warm: false, nomal: false, out: false }, JSON.parse(localStorage.getItem('olcso') || '{}'));
  const D = d => '2027-' + d;
  const nf = (v, d = 0) => v.toLocaleString('hu-HU', { minimumFractionDigits: d, maximumFractionDigits: d });
  const eft = v => v >= 1000 ? nf(v / 1000, 2) + ' M Ft' : nf(v) + ' e Ft';
  const day = d => +d.slice(3) + '.';
  const stay = x => S.basis === 'ten' ? Math.round(x.st / x.n * 10) : x.st;
  const total = x => x.fl + stay(x);
  const RN = ['Strandolás', 'Állatvilág', 'Természet', 'Ár-érték'], RV = ['–', 'közepes', 'jó'];
  const ph = (x, w) => x.img ? `style="background-image:url('${IMG(x.img, w).replace(/'/g, '%27')}')"` : '';
  const open = new Set();

  function visible() {
    const l = CHEAP.filter(x => (S.out || !x.out) && (!S.warm || x.warm) && (!S.nomal || !x.mal));
    const full = x => x.full == null ? Infinity : x.full;
    return l.sort((a, b) => (S.sort === 'full' ? (full(a) === full(b) ? 0 : full(a) - full(b)) : 0) || total(a) - total(b));
  }

  function detail(x) {
    const url = x.hotel ? BK(x.hotel[1], D(x.ci), D(x.ret)) : BKS('', x.stay, D(x.ci), D(x.ret)).replace('ss=%2C%20', 'ss=');
    return `<div class="ol-det">
      <div class="ol-pc"><p><b>Mellette:</b> ${x.pro}</p><p><b>Ellene:</b> ${x.con}</p>
        ${x.rate ? `<div class="rc-tags">${x.rate.map((r, i) => `<span class="${r === 1 ? 'mid' : ''}">${RN[i]}: ${RV[r]}</span>`).join('')}</div>` : ''}
        ${x.dest ? `<p class="ol-more"><a href="#/d/${x.dest}">Részletes oldal erről az úti célról →</a></p>` : ''}</div>
      <div class="ol-links">
        <div><span class="sub">Repjegy · febr. ${day(x.dep).slice(0, -1)}–${day(x.ret)}${x.flNote ? ' · ' + x.flNote : ''}</span><b>${eft(x.fl)}</b>
          <a href="${FL('BUD', x.ap, D(x.dep), D(x.ret), 'CHEAPEST')}" target="_blank" rel="noopener">Járatok megnyitása →</a>
          ${x.apGuess ? '<span class="sub">A kutatás nem írta ki a repteret; a link Ho Si Minh-városra keres.</span>' : ''}
          ${x.alt ? `<a href="${FL('BUD', x.alt[1], D(x.alt[2]), D(x.alt[3]))}" target="_blank" rel="noopener">${x.alt[0]} →</a>` : ''}</div>
        <div><span class="sub">Szállás · ${x.nEst ? 'kb. ' : ''}${x.n} éj${x.hotel ? ` · ${x.hotel[0]} (${x.hotel[2]})` : ''}</span><b>${eft(x.st)}</b>
          <a href="${url}" target="_blank" rel="noopener">${x.hotel ? 'Szállás megnyitása' : 'Szállások keresése ezekre a napokra'} →</a></div>
        <div><span class="sub">Becsült teljes költség${x.fullNote ? ', ' + x.fullNote : ''}</span><b>${x.full ? '~' + nf(x.full, 2) + ' M Ft' : 'nincs becslés'}</b>
          ${x.range ? `<span class="sub">sáv: ${x.range} M Ft</span>` : ''}</div>
      </div></div>`;
  }

  function row(x, i, max) {
    const t = total(x);
    const tags = [x.warm ? '<span>meleg tenger</span>' : `<span class="cool">hűvösebb tenger${x.sea && x.sea !== 'hűvös' ? ' ' + x.sea : ''}</span>`,
      x.mal ? '<span class="cool">🔺 malária</span>' : '', x.out ? '<span class="mid">korábban kizártátok</span>' : ''].join('');
    return `<details class="ol-row" data-id="${x.id}" ${open.has(x.id) ? 'open' : ''}><summary>
      <span class="ol-n">${i + 1}</span><span class="ol-ph" ${ph(x, 240)}></span>
      <span class="ol-name"><b>${x.name}</b><span class="sub">${x.c} · febr. ${day(x.dep).slice(0, -1)}–${day(x.ret)} · ${S.basis === 'ten' ? '10 éjre számolva' : (x.nEst ? 'kb. ' : '') + x.n + ' éj'}</span><span class="rc-tags">${tags}</span></span>
      <span class="ol-bar" aria-hidden="true"><i style="width:${x.fl / max * 100}%;background:var(--s1)"></i><i style="width:${stay(x) / max * 100}%;background:var(--s2)"></i></span>
      ${S.sort === 'full'
        ? `<span class="ol-tot"><b>${x.full ? '~' + nf(x.full, 2) + ' M Ft' : '–'}</b><span class="sub">${x.full ? 'becsült teljes' : 'nincs teljes becslés'}<br>${S.basis === 'ten' ? '~' : ''}${eft(t)} jegy + szállás</span></span>`
        : `<span class="ol-tot"><b>${S.basis === 'ten' ? '~' : ''}${eft(t)}</b><span class="sub">${x.plus ? '+ belföldi járat' : 'repjegy + szállás'}</span></span>`}
    </summary>${detail(x)}</details>`;
  }

  function render(main) {
    const list = visible(), max = Math.max(...CHEAP.map(total));
    const by = id => CHEAP.find(x => x.id === id);
    const raw = x => eft(x.fl + x.st);
    const top = [
      ['ssh', 'A legolcsóbb', 'Közvetlen járat, medencés szállás, 10 éj. Cserébe 22–23 °C-os tenger és nem trópusi klíma.'],
      ['hhq', 'A legolcsóbb trópusi út', 'Meleg tenger, gyerekmedence, vadon élő elefántok a közelben. Langkawi papíron olcsóbb, de ott még jön a belföldi járat.'],
      ['cmb', 'A legtöbb élmény a pénzért', 'Szafari, teknősök, hegyek, vonatozás és strand egy úton – a kutatás első helyezettje.'],
    ];
    const chip = (k, l) => `<button class="chip ${S[k] ? 'on' : ''}" data-olf="${k}" aria-pressed="${!!S[k]}">${S[k] ? '✓ ' : ''}${l}</button>`;
    const seg = (k, o) => `<div class="seg" role="group">${o.map(([v, l]) => `<button data-ols="${k}" data-v="${v}" class="${S[k] === v ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    main.innerHTML = `
      <div class="kicker">2027. február · budapesti indulás</div>
      <h1>Mi a legolcsóbb februárban?</h1>
      <p class="lede">${CHEAP.filter(x => !x.out).length} úti cél ár szerint sorba rakva, hármótokra összesen. Az árak 2026. december 12-i keresésből valók.</p>
      <div class="sec ol-top">${top.map(([id, l, t]) => { const x = by(id); return `<button class="ol-card" data-go="${id}"><span class="ol-cph" ${ph(x, 600)}></span><span class="ol-cb"><span class="pick-rank">${l}</span><b class="ol-ct">${x.name}</b><b class="ol-cp">${raw(x)}</b><span class="sub">repjegy + ${x.n} éj szállás${x.full ? ` · mindennel ~${nf(x.full, 2)} M` : ''}</span><span class="ol-cx">${t}</span></span></button>`; }).join('')}</div>
      <div class="sec">
        <div class="sec-h"><div><h2>A teljes rangsor</h2><p class="sub">Koppintsatok egy sorra a linkekért és a részletekért</p></div>
          <div class="legend"><span><i class="sw" style="background:var(--s1)"></i>repjegy</span><span><i class="sw" style="background:var(--s2)"></i>szállás</span></div></div>
        <div class="controls">
          <div class="ctl">Ár ${seg('basis', [['real', 'Ahogy találtuk'], ['ten', 'Mind 10 éjre']])}</div>
          <div class="ctl">Sorrend ${seg('sort', [['total', 'Repjegy + szállás'], ['full', 'Becsült teljes költség']])}</div>
          <div>${chip('warm', 'Csak meleg tenger')}${chip('nomal', 'Malária nélkül')}${chip('out', 'Korábban kizártak is')}</div>
        </div>
        ${S.basis === 'ten' ? '<p class="note" style="margin:0 0 10px">Az utak 7–14 éjesek, ezért itt a szállás éjszakánkénti árát mindenhol 10 éjre számoltuk át, azonos repjegyárral. Becslés, nem foglalható ár.</p>' : ''}
        <div class="ol-list">${list.map((x, i) => row(x, i, max)).join('')}</div>
      </div>
      <div class="sec callout"><b>Mi nincs benne az árban?</b> Étkezés, feladott poggyász, transzfer, biztosítás és programok. A „becsült teljes költség” ezeket is tartalmazza, de csak tervezési becslés, és nem minden helyre készült.</div>
      <p class="note">A legolcsóbb távoli járatok gyakran több átszállásosak vagy külön jegyekből állnak; Olival ezt és a poggyászt foglalás előtt nézzétek meg. A többi fül ára eltérhet ettől, mert ott más dátumokkal, hosszabb utakkal és más szállásszinttel számolunk. A „kb.” éjszakaszámot az utazás dátumaiból számoltuk. A „meleg tenger” jelölés kb. 25 °C-tól, általános éghajlati adatok alapján.</p>`;
    const redo = () => { localStorage.setItem('olcso', JSON.stringify(S)); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    main.querySelectorAll('[data-ols]').forEach(b => b.onclick = () => { S[b.dataset.ols] = b.dataset.v; redo(); });
    main.querySelectorAll('[data-olf]').forEach(b => b.onclick = () => { S[b.dataset.olf] = !S[b.dataset.olf]; redo(); });
    main.querySelectorAll('.ol-row').forEach(d => d.addEventListener('toggle', () => d.open ? open.add(d.dataset.id) : open.delete(d.dataset.id)));
    main.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
      const id = b.dataset.go; open.add(id);
      if (!visible().some(x => x.id === id)) { S.warm = S.nomal = false; }
      redo();
      const el = main.querySelector(`.ol-row[data-id="${id}"]`);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
    });
  }
  return { render };
})();
