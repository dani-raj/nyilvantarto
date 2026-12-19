/* Bangkok + Sri Lanka + Maldív – 13. kutatás (2026. dec. 13., Booking.com + Skyscanner). Minden ár 3 főre összesen, forintban.
   Saját oldal (#/harmas): járatváltozat + szállásválasztás, élő végösszeg, napi terv, foglalási lista. */
const TRIO = (() => {
  const A = { bkk: ['2027-02-10', '2027-02-13'], cmb: ['2027-02-13', '2027-02-18'], mle: ['2027-02-18', '2027-02-24'] };
  const C = { bkk: ['2027-02-02', '2027-02-05'], cmb: ['2027-02-05', '2027-02-11'], mle: ['2027-02-11', '2027-02-16'] };
  const jaw = () => FLM([['VIE', 'BKK', '2027-02-09'], ['MLE', 'VIE', '2027-02-24']]);
  const hotelsA = {
    bkk: [['Night Hotel Bangkok', 'th/hotel-night-sukhumvit15', '8,7', 114535, 'Tetőmedence, központi hely, Sukhumvit'], ['VIC 3 Bangkok Hotel', 'th/vic3-bangkok', '8,5', 97320, 'Medence, kedvezőbb ár']],
    cmb: [['Villa The Leaf, Weligama', 'lk/the-leaf-weligama', '9,0', 88430, 'Trópusi kert, medence, családi szobák'], ['Green Hill Paradise Villa', 'lk/green-hill-paradise-villa', '9,9', 197838, 'Zöld környezet, medence'], ['Thalpe Bungalows', 'lk/thalpe-bungalows', '9,7', 222199, 'Kisebb, igényesebb bungalók']],
    mle: [['Paguro Villa, Ukulhas', 'mv/paguro-villa', '9,1', 263246, 'Nyugodt sziget, korallzátony a partról'], ['Olhumathi View Inn, Ukulhas', 'mv/olhumathi-view-inn', '8,8', 298761, 'Közvetlenül a vízparton']],
  };
  return {
    stops: { bkk: 'Bangkok', cmb: 'Sri Lanka', mle: 'Maldív-szigetek' },
    variants: {
      jo: { name: 'Jó időpontok', dates: 'febr. 9–25.', sub: 'Az ajánlott változat: nappali repülések Ázsiában', air: 1494501, changes: 2, d: A, hotels: hotelsA,
        legs: [['Febr. 9.', 'Bécs → Bangkok', 'Emirates, 1 átszállás, 14 ó 25 p'], ['Febr. 13.', 'Bangkok → Colombo', 'SriLankan, közvetlen, 08:10–10:10'], ['Febr. 18.', 'Colombo → Malé', 'VietJet, közvetlen, 12:15–13:10'], ['Febr. 24.', 'Malé → Bécs', 'Emirates, 1 átszállás, 11 ó 50 p']],
        tickets: [['Bécs → Bangkok és Malé → Bécs egy jegyben, Emirates', 996420, jaw], ['Bangkok → Colombo, SriLankan', 244549, () => FLO('BKK', 'CMB', '2027-02-13')], ['Colombo → Malé, VietJet', 253532, () => FLO('CMB', 'MLE', '2027-02-18')]] },
      olcso: { name: 'Olcsóbb jegyek', dates: 'febr. 9–25.', sub: 'Ugyanazok a napok, kényelmetlenebb ázsiai időpontokkal', air: 1393063, changes: 2, d: A, hotels: hotelsA,
        legs: [['Febr. 9.', 'Bécs → Bangkok', 'Emirates, 1 átszállás, 14 ó 25 p'], ['Febr. 13.', 'Bangkok → Colombo', 'olcsóbb járat, kellemetlen időpontban'], ['Febr. 18.', 'Colombo → Malé', 'olcsóbb járat, kellemetlen időpontban'], ['Febr. 24.', 'Malé → Bécs', 'Emirates, 1 átszállás, 11 ó 50 p']],
        tickets: [['Bécs → Bangkok és Malé → Bécs egy jegyben, Emirates', 996420, jaw], ['A két ázsiai repülés együtt – Bangkok → Colombo keresése', 396643, () => FLO('BKK', 'CMB', '2027-02-13', false, 'CHEAPEST')], ['Colombo → Malé keresése (a fenti árban van)', null, () => FLO('CMB', 'MLE', '2027-02-18', false, 'CHEAPEST')]] },
      direkt: { name: 'Csak közvetlen', dates: 'febr. 1–16.', sub: 'Mind a négy repülés átszállás nélkül, korábbi dátummal', air: 1662126, changes: 0, d: C,
        hotels: { bkk: [['Maitria Hotel Bangkok', 'th/maitria-sukhumvit-18', '', 94803, 'Sukhumvit']], cmb: [['Villa Gaetano, Unawatuna', 'lk/villa-gaetano', '', 114033, 'Unawatuna, déli part']], mle: [['Sunway Ukulhas', 'mv/sunway-ukulhas', '', 237571, 'Ukulhas szigete']] },
        legs: [['Febr. 1.', 'Bécs → Bangkok', 'közvetlen'], ['Febr. 5.', 'Bangkok → Colombo', 'közvetlen'], ['Febr. 11.', 'Colombo → Malé', 'közvetlen'], ['Febr. 16.', 'Malé → Bécs', 'közvetlen']],
        tickets: [['Mind a négy repülés, Austrian és SriLankan', 1662126, () => FLM([['VIE', 'BKK', '2027-02-01'], ['BKK', 'CMB', '2027-02-05'], ['CMB', 'MLE', '2027-02-11'], ['MLE', 'VIE', '2027-02-16']])]] },
    },
    extras: [['Poggyász, ülőhelyek', 110000], ['Helyi transzferek és hajó', 120000], ['Étkezés', 190000], ['Szafari, sznorkel, programok', 90000], ['Biztosítás, belépési költségek', 80000]],
    compare: [['Bécs, ajánlott összeállítás', 1494501, 2], ['Bécs, csak közvetlen', 1662126, 0]],
    // [hány nap az indulás után, megálló, szöveg] – az ajánlott változathoz
    days: [['9.', '', 'Indulás Bécsből, éjszaka a repülőn'], ['10.', 'bkk', 'Érkezés, pihenés és medence – az első nap maradjon üres'], ['11.', 'bkk', 'Templomok és hajózás a folyón, délelőtt, amíg nincs nagy meleg'], ['12.', 'bkk', 'Varánuszok a Lumphini parkban, délután akvárium'], ['13.', 'cmb', 'Reggeli repülés (08:10), majd hosszabb autóút a déli partra'], ['14.', 'cmb', 'Strand és medence Weligama környékén'], ['15.', 'cmb', 'Elefántszafari Udawalawében – egész napos program, sok autózással'], ['16.', 'cmb', 'Teknősök és Galle óvárosa'], ['17.', 'cmb', 'Mirissa, csomagolás'], ['18.', 'mle', 'Korai indulás a reptérre, repülés 12:15–13:10, hajó kb. 16:00-kor'], ['19–23.', 'mle', 'Strand, sznorkel, halak – nincs program, csak pihenés'], ['24.', 'mle', 'Hajó vissza Maléba, 11:00-kor indulás, este érkezés Bécsbe']],
  };
})();

window.Harmas = (() => {
  const S = Object.assign({ v: 'jo', h: {}, ex: 590000 }, JSON.parse(localStorage.getItem('harmas') || '{}'));
  if (!TRIO.variants[S.v]) S.v = 'jo';
  const save = () => localStorage.setItem('harmas', JSON.stringify(S));
  const ft = n => n.toLocaleString('hu-HU') + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const V = () => TRIO.variants[S.v];
  const nights = (v, k) => Math.round((new Date(v.d[k][1]) - new Date(v.d[k][0])) / 864e5);
  const pickIx = (v, k) => v.hotels[k][(S.h[k] || 0)] ? (S.h[k] || 0) : 0;
  const staySum = v => Object.keys(TRIO.stops).reduce((n, k) => n + v.hotels[k][pickIx(v, k)][3], 0);
  const day = d => +d.slice(8) + '.';

  // Az ajánlott változat alapárral – főoldal, földgömb
  const base = () => {
    const v = TRIO.variants.jo, stay = Object.keys(TRIO.stops).reduce((n, k) => n + v.hotels[k][0][3], 0);
    return { air: v.air, stay, total: v.air + stay, grand: v.air + stay + TRIO.extras.reduce((n, e) => n + e[1], 0) };
  };
  const route = () => {
    const b = base(), v = TRIO.variants.jo, code = { bkk: 'BKK', cmb: 'CMB', mle: 'MLE' };
    return { key: 'harmas', page: '#/harmas', name: 'Bangkok + Sri Lanka + Maldív', origin: 'VIE', total: b.total, grand: b.grand, risks: [], warns: [],
      stops: Object.keys(TRIO.stops).map(k => ({ code: code[k], name: TRIO.stops[k], nights: nights(v, k) })),
      parts: [...v.tickets.map(t => ({ kind: 'flight', label: t[0], price: t[1], url: t[2]() })), ...Object.keys(TRIO.stops).map(k => { const h = v.hotels[k][0]; return { kind: 'stay', label: `${h[0]} · ${nights(v, k)} éj`, price: h[3], url: BK(h[1], ...v.d[k]) }; })] };
  };
  const homeCard = () => {
    const b = base();
    return `<a class="sec tr-feat" href="#/harmas"><span class="tr-fph" style="background-image:url('${IMG("Wat Arun 03-2012-01.JPG", 900)}')"></span><span class="tr-fb">
      <span class="pick-rank">Új útvonal · három megálló</span><b class="tr-ft">Bangkok + Sri Lanka + Maldív</b>
      <span>3 éj város, 5 éj elefántok és déli part, 6 éj maldív sziget. Nagyjából annyi, mint Sri Lanka + Maldív Bangkok nélkül.</span>
      <span class="tr-fp"><b>${m(b.total)}</b> repjegy + szállás, 3 főre · mindennel ~${m(b.grand)}</span><span class="btn">Megnézem</span></span></a>`;
  };

  function render(main) {
    const v = V(), stay = staySum(v), sum = v.air + stay, all = sum + S.ex, ks = Object.keys(TRIO.stops);
    const done = JSON.parse(localStorage.getItem('harmas-bk') || '{}'), mx = Math.max(...TRIO.compare.map(c => c[1]));
    const old = VIE_COMBOS.find(c => c.key === '|CMB.MLE').items.reduce((n, i) => n + i[1], 0), b = base();
    const todo = [
      ['t', 'Repülőjegyek – először ezek, egy napon belül, mert külön jegyekből áll az út'], ['h', 'Szállások – lehetőleg ingyenes lemondással'], ['b', 'Hajó Ukulhasra: foglalás a szálláson keresztül, a repülő érkezéséhez igazítva'],
      ['a', 'Sofőr a colombói reptértől a déli partra és vissza, gyereküléssel'], ['p', 'Útlevelek: az utazás után még legalább 6 hónapig érvényesek'], ['e', 'Belépési nyilatkozatok és engedélyek mindhárom országba – a hivatalos oldalakon ellenőrizve'],
      ['o', 'Utazásorvos 4–6 héttel indulás előtt'], ['i', 'Biztosítás mindhárom országra, a külön jegyekből adódó járatlekésésre is'],
    ];
    main.innerHTML = `
      <div class="hero" style="background-image:url('${IMG('Wat Arun 03-2012-01.JPG', 1400)}')"><div class="hero-in"><div class="kicker">2027. február · Bécsből</div><h1>Bangkok + Sri Lanka + Maldív</h1><p>Nagyváros, elefántok és egy nyugodt sziget egyetlen nyaralásban.</p></div></div>
      <div class="tr-sum card"><div><span class="sub">Repjegy + szállás, 3 főre</span><b>${m(sum)}</b></div><div><span class="sub">Mindennel együtt, becsülve</span><b>~${m(all)}</b></div>
        <div class="tr-k"><span class="sub">${all <= 2.5e6 ? `${ft(2500000 - all)} marad a 2,5 M-s keretből` : `${ft(all - 2500000)} a 2,5 M-s keret felett`}</span><span class="tr-bar ${all > 2.5e6 ? 'over' : ''}"><i style="width:${Math.min(100, all / 2.5e6 * 100)}%"></i></span><a href="#/foldgomb/harmas">Megnézem a földgömbön →</a></div></div>

      <div class="sec"><h2>1. Melyik járatokkal?</h2><div class="tr-vs">${Object.entries(TRIO.variants).map(([k, x]) => `<button class="tr-v ${k === S.v ? 'on' : ''}" data-tv="${k}" aria-pressed="${k === S.v}"><b>${x.name}</b><span class="tr-vp">${m(x.air)}</span><span class="sub">${x.dates} · ${x.changes ? `összesen ${x.changes} átszállás` : 'nincs átszállás'}</span><span class="sub">${x.sub}</span></button>`).join('')}</div>
        <div class="card tr-legs">${v.legs.map(l => `<div><span class="sub">${l[0]}</span><b>${l[1]}</b><span>${l[2]}</span></div>`).join('')}</div>
        <div class="card"><table><tbody>${v.tickets.map(t => `<tr><td><a href="${t[2]()}" target="_blank" rel="noopener">${t[0]} →</a></td><td class="r">${t[1] ? ft(t[1]) : ''}</td></tr>`).join('')}</tbody></table></div></div>

      <div class="sec"><h2>2. Hol aludjatok?</h2><p class="sub">Válasszatok megállónként egyet, a végösszeg követi</p>
        <div class="tr-hs">${ks.map(k => `<div class="card"><h3>${TRIO.stops[k]}</h3><p class="sub">febr. ${day(v.d[k][0]).slice(0, -1)}–${day(v.d[k][1])} · ${nights(v, k)} éj</p>${v.hotels[k].map((h, i) => `<div class="tr-h"><label><input type="radio" name="tr-${k}" data-th="${k}" value="${i}" ${i === pickIx(v, k) ? 'checked' : ''}><span><b>${h[0]}</b>${h[2] ? ` <span class="sub">${h[2]}</span>` : ''}<small>${h[4]}</small></span><span class="num">${ft(h[3])}</span></label><a href="${BK(h[1], ...v.d[k])}" target="_blank" rel="noopener">Megnyitás →</a></div>`).join('')}</div>`).join('')}</div>
        <p class="note">Miért Ukulhas? Nyugodtabb, szép strandja van, és a partról lehet sznorkelezni. Maafushi olcsóbb (182 e Ft-tól 6 éjre), de turistásabb. Dhigurah szép, de ezekre a napokra jóval drágább (572 e Ft-tól).</p></div>

      <div class="sec"><h2>3. Mennyi megy el a helyszínen?</h2><div class="card"><label class="tr-ex"><input type="range" id="trex" min="300000" max="1200000" step="10000" value="${S.ex}"><b id="trexv">${ft(S.ex)}</b></label>
        <table><tbody>${TRIO.extras.map(e => `<tr><td>${e[0]}</td><td class="r">${ft(e[1])}</td></tr>`).join('')}<tr><td><b>A kutatás becslése összesen</b></td><td class="r"><b>${ft(590000)}</b></td></tr></tbody></table>
        <p class="note">Ez szűk becslés. A hajó Ukulhasra oda-vissza 250–300 dollár, és ugyanebből a 120 ezerből kellene kijönnie a reptéri és a Sri Lanka-i autózásnak is. Étkezésre napi kb. 12 ezer Ft jut hármótokra. Biztonsággal 700–800 ezer Ft-tal számoljatok.</p></div></div>

      <div class="sec"><h2>Napról napra</h2><p class="sub">Javaslat a február 9-i induláshoz, Olihoz igazítva${S.v === 'direkt' ? '. A csak közvetlen változatnál a dátumok korábbiak, Sri Lankán 6, a Maldív-szigeteken 5 éjjel' : ''}</p>
        <ol class="tr-days card">${TRIO.days.map(d => `<li class="${d[1]}"><b>febr. ${d[0]}</b><span>${d[2]}</span></li>`).join('')}</ol></div>

      <div class="sec tr-two"><div class="callout"><b>Ami mellette szól</b><ul><li>Három teljesen más élmény, a pihenés marad a végére.</li><li>${m(b.total)}, miközben Sri Lanka + Maldív önmagában ${m(old)} volt (13 éj).</li><li>Ázsián belül csak rövid, közvetlen repülések.</li></ul></div>
        <div class="warn"><b>Amire figyeljetek</b><ul><li>Négy repülés és három szállás két hét alatt: Olinak ez sok csomagolás.</li><li>Sri Lankára 5 éj kevés, ezért csak a déli partot tervezzétek.</li><li>Külön jegyek: ha az egyik járat késik, a következő légitársaság nem vár meg.</li><li>Február 8. körül kezdődik a ramadán. A lakott maldív szigeteken nappal kevesebb étterem lehet nyitva, kérdezzétek meg a szállást.</li><li>Az utolsó hajó és a repülő csatlakozását foglalás előtt egyeztessétek.</li></ul></div></div>

      <div class="sec"><h2>Ajánlott vagy csak közvetlen?</h2><p class="sub">Az összes repülőjegy, 3 főre. Csak legfeljebb 18 órás utak; a korábbi olcsóbb budapesti és Etihad-ajánlatok 24–31 órásak voltak, ezért kivettük őket.</p><div class="card tr-cmp">${TRIO.compare.map(c => `<div><span>${c[0]}</span><span class="vb"><i style="width:${c[1] / mx * 100}%"></i></span><b>${m(c[1])}</b><span class="sub">${c[2] ? c[2] + ' átszállás' : 'közvetlen'}</span></div>`).join('')}</div></div>

      <div class="sec bk-steps"><h2>Ha ezt választjátok</h2>${todo.map(([k, t]) => `<label class="bk-i ${done[k] ? 'done' : ''}"><input type="checkbox" data-tb="${k}" ${done[k] ? 'checked' : ''}><div>${t}</div></label>`).join('')}</div>
      <p class="note">A jegy- és szállásárak a 2026. december 13-i keresésből valók, a többi költség becslés. A poggyász, a pontos érkezési időpontok és a helyi adók foglalás előtt ellenőrzendők. Bécs elérése nincs benne az árban. A pipák és a választások csak ezen az eszközön maradnak meg. Öt további terv ugyanerre a térségre: <a href="#/azsia">Bangkok, Sri Lanka, Maldív</a>.</p>`;
    const redo = () => { save(); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    main.querySelectorAll('[data-tv]').forEach(x => x.onclick = () => { S.v = x.dataset.tv; redo(); });
    main.querySelectorAll('[data-th]').forEach(x => x.onchange = () => { S.h[x.dataset.th] = +x.value; redo(); });
    const ex = main.querySelector('#trex');
    ex.oninput = () => { main.querySelector('#trexv').textContent = ft(+ex.value); };
    ex.onchange = () => { S.ex = +ex.value; redo(); };
    main.querySelectorAll('[data-tb]').forEach(x => x.onchange = () => { done[x.dataset.tb] = x.checked; localStorage.setItem('harmas-bk', JSON.stringify(done)); x.closest('.bk-i').classList.toggle('done', x.checked); });
  }
  return { render, route, homeCard, base };
})();
