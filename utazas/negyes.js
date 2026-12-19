/* A négy út összevetése (#/negyes). Adat: negyes-adat.js (2026. dec. 14-i kutatás).
   Szállás: 3 főre, valódi Booking-keresésből, éjszakánkénti ár × éjszakaszám. Repjegy: valódi Booking-ár 3 főre (2026. dec. 19.), max. 1 átszállás és 18 óra irányonként. */
const NEGY_TRIPS = [
  { id: 'sl', name: 'Sri Lanka', img: 'Jungle Beach, Unawatuna, Sri Lanka.jpg', ms: 0,
    stops: [['Természet', 4, ['udawalawe-sri-lanka', 'ella-sri-lanka']], ['Tengerpart', 9, ['unawatuna-sri-lanka', 'hikkaduwa-sri-lanka', 'mirissa-sri-lanka', 'bentota-sri-lanka', 'negombo-sri-lanka']]],
    good: 'A legolcsóbb és a legegyszerűbb: egy ország, két szállás, elefántok és strand.', bad: 'Nincs benne nagyváros, és a belső utak lassúak.', tz: '+4,5 óra', legs: '2 repülőút' },
  { id: 'bsl', name: 'Bangkok + Sri Lanka', img: 'Wat Arun 03-2012-01.JPG', ms: 0,
    stops: [['Város', 3, ['bangkok-thailand']], ['Természet', 4, ['udawalawe-sri-lanka', 'ella-sri-lanka']], ['Tengerpart', 6, ['unawatuna-sri-lanka', 'hikkaduwa-sri-lanka', 'mirissa-sri-lanka', 'bentota-sri-lanka', 'negombo-sri-lanka']]],
    good: 'Nagyvárosi élmény is belefér, kevés felárral.', bad: 'Három szállás, és a Bangkok–Colombo járat külön jegy.', tz: '+6, majd +4,5 óra', legs: '3–4 repülőút' },
  { id: 'cr', name: 'Costa Rica', img: 'Manuel-antonio-quepos-costa-rica-second-beach.JPG', ms: 1,
    stops: [['Természet', 4, ['la-fortuna-costa-rica', 'san-jose-costa-rica']], ['Tengerpart', 9, ['playa-hermosa-guanacaste-costa-rica', 'samara-costa-rica', 'puerto-carrillo-costa-rica', 'manuel-antonio-costa-rica', 'playa-conchal-costa-rica']]],
    good: 'A legjobb állatvilág: lajhárok, tukánok, majmok, vulkán.', bad: 'A szállás drága, hosszú a repülés, és autó kell hozzá.', tz: '−7 óra', legs: '2 repülőút' },
  { id: 'mcr', name: 'Miami + Costa Rica', img: 'Art Deco Buildings, Ocean Drive, Miami Beach, Florida.jpg', ms: 1,
    stops: [['Város', 3, ['miami-beach-florida-usa', 'miami-florida-usa']], ['Természet', 4, ['la-fortuna-costa-rica', 'san-jose-costa-rica']], ['Tengerpart', 6, ['playa-hermosa-guanacaste-costa-rica', 'samara-costa-rica', 'puerto-carrillo-costa-rica', 'manuel-antonio-costa-rica', 'playa-conchal-costa-rica']]],
    good: 'Miami strandja és Costa Rica állatvilága egy úton.', bad: 'A legdrágább, külön jegyekkel, és mindhármótoknak kell ESTA.', tz: '−6, majd −7 óra', legs: '3 repülőút' },
];

window.Negyes = (() => {
  const ORI = [['BUD', 'Budapest'], ['VIE', 'Bécs'], ['LON', 'London']], TIER = ['Kedvező', 'Közép', 'Prémium'];
  // Korábbi, konkrét családi (3 fős) Booking-keresések az oldalról – valóságpróba az irányárakhoz
  const REAL = {};
  const LONDON = 50000, SAFE = 1.3, CAP = 2.5e6;
  const HOT = Object.fromEntries(NEGY_HOTEL.map(h => [h.id, h]));
  const DF = { max: 200, r: 0, st: 0, po: 0, be: 0, ki: 0, so: 'p', all: 0 };
  const load = () => { try { return JSON.parse(localStorage.getItem('negyes') || '{}'); } catch { return {}; } };
  const S = Object.assign({ o: 'VIE', k: 1, safe: 0, sel: 'sl', t: {} }, load());
  let open = -1, F = { ...DF };
  const trip = id => NEGY_TRIPS.find(t => t.id === id) || NEGY_TRIPS[0];
  const st = id => {
    const t = trip(id), c = S.t[id];
    if (!c || !Array.isArray(c.s) || c.s.length !== t.stops.length || c.s.some((x, i) => !t.stops[i][2].includes(x.a) || (x.h && !HOT[x.h]))) S.t[id] = { f: {}, s: t.stops.map(x => ({ a: x[2][0], n: x[1], h: null })) };
    return S.t[id];
  };
  const save = () => localStorage.setItem('negyes', JSON.stringify(S));
  const ft = n => Math.round(n).toLocaleString('hu-HU') + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const add = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  const gap = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const hu = d => `${d.slice(5, 7) === '02' ? 'febr.' : 'márc.'} ${+d.slice(8)}.`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const photo = h => 'https://q-xx.bstatic.com/xdata/images/hotel/max500/' + h.ph;
  const daily = a => (a.startsWith('miami') ? 60000 : a.endsWith('costa-rica') ? 50000 : 40000);
  const hotelOf = x => HOT[x.h || NEGY_AREA[x.a].pick[S.k]];

  function calc(id) {
    const t = trip(id), c = st(id), list = NEGY_FL[id][S.o], fi = list[c.f[S.o]] ? c.f[S.o] : 0, f = list[fi];
    const arr = add(f.l[0][2], t.ms ? 0 : 1), end = f.hub ? f.l[2][2] : f.l[f.l.length - 1][2];
    let d = arr;
    const stops = c.s.map(x => { const h = hotelOf(x), ci = d; d = add(d, x.n); return { ...x, hotel: h, ci, co: d, sum: h.p * x.n }; });
    const extra = f.hub ? stops[0].hotel.p : 0;
    const fl = f.pp * 3 * (S.safe ? SAFE : 1) + (S.o === 'LON' ? LONDON : 0), stay = stops.reduce((n, x) => n + x.sum, 0) + extra;
    const local = c.s.reduce((n, x) => n + x.n * daily(x.a), 0);
    return { t, f, fi, list, arr, end, stops, extra, fl, stay, local, n: c.s.reduce((n, x) => n + x.n, 0), fit: gap(arr, end), total: fl + stay, all: fl + stay + local };
  }
  // Éjszakák igazítása a kiválasztott jegyhez
  function fit(id) {
    const r = calc(id), c = st(id), three = c.s.length === 3, hub = three ? Math.max(1, gap(r.arr, r.f.l[1][2])) : 0, rest = r.fit - hub;
    const nat = Math.max(1, Math.min(4, Math.floor(rest * .45)));
    (three ? [hub, nat, rest - nat] : [nat, rest - nat]).forEach((n, i) => { c.s[i].n = Math.max(1, n); });
  }

  const card = (r, mx, min) => {
    const w = n => n / mx * 100;
    return `<button class="ng-c ${r.t.id === S.sel ? 'on' : ''}" data-ns="${r.t.id}" aria-pressed="${r.t.id === S.sel}">
      <span class="ng-im" style="background-image:url('${IMG(r.t.img, 600)}')">${r.total === min ? '<i>Legolcsóbb</i>' : ''}</span>
      <span class="ng-cb"><b class="ng-n">${r.t.name}</b><span class="ng-p">${m(r.total)}</span><span class="sub">repjegy + szállás, 3 főre, ${r.n + (r.extra ? 1 : 0)} éj</span>
      <span class="ng-bar"><i style="width:${w(r.fl)}%;background:var(--s1)"></i><i style="width:${w(r.stay)}%;background:var(--s2)"></i><i style="width:${w(r.local)}%;background:#b9b3a5"></i></span>
      <span class="sub">helyi költségekkel ~${m(r.all)}${r.all > CAP ? ' · keret felett' : ''}</span>
      <span class="ng-g">${r.t.good}</span><span class="ng-b">${r.t.bad}</span><span class="sub">${r.t.legs} · időeltolódás ${r.t.tz}</span></span></button>`;
  };
  const hotelRow = (h, x, sel) => `<div class="ng-h ${sel ? 'on' : ''}"><img loading="lazy" referrerpolicy="no-referrer" src="${photo(h)}" alt=""><div><b>${esc(h.n)}</b>
      <span class="sub">${h.r ? `${String(h.r).replace('.', ',')} (${h.rn} értékelés)` : 'értékelés nincs az adatban'} · ${h.t}${h.st ? ` · ${h.st}★` : ''}</span>
      <span class="ng-tg">${h.po ? '<i>medence</i>' : ''}${h.be ? '<i>vízparti</i>' : ''}${h.ki ? '<i>gyerekeknek</i>' : ''}</span>
      <span><b class="num">${ft(h.p)}</b> <span class="sub">/ éj</span></span>
      <span class="ng-ha">${sel ? '<span class="sub">Kiválasztva</span>' : `<button class="btn ghost" data-nh="${h.id}">Ezt kérem</button>`}<a href="${BK(h.s, x.ci, x.co)}" target="_blank" rel="noopener">Booking →</a></span></div></div>`;

  function browser(x) {
    const all = NEGY_HOTEL.filter(h => h.a === x.a);
    const l = all.filter(h => (F.max >= 200 || h.p <= F.max * 1000) && (h.r || 0) >= F.r && (h.st || 0) >= F.st && (!F.po || h.po) && (!F.be || h.be) && (!F.ki || h.ki)).sort((a, b) => F.so === 'p' ? a.p - b.p : (b.r || 0) - (a.r || 0) || a.p - b.p);
    const chip = (k, v, n) => `<button class="chip ${F[k] === v ? 'on' : ''}" data-nf="${k}" data-v="${v}">${n}</button>`;
    return `<div class="ng-br"><div class="controls"><label class="ctl">Legfeljebb <input type="range" id="ngmax" min="10" max="200" step="5" value="${F.max}"><b id="ngmaxv">${F.max >= 200 ? 'nincs korlát' : F.max + ' e Ft/éj'}</b></label>
        <span class="ctl">Értékelés ${chip('r', 0, 'mind')}${chip('r', 8, '8+')}${chip('r', 9, '9+')}</span><span class="ctl">Csillag ${chip('st', 0, 'mind')}${chip('st', 3, '3+')}${chip('st', 4, '4+')}</span>
        <span class="ctl">${[['po', 'Medence'], ['be', 'Vízparti'], ['ki', 'Gyerekeknek']].map(([k, n]) => `<button class="chip ${F[k] ? 'on' : ''}" data-ng="${k}" aria-pressed="${!!F[k]}">${n}</button>`).join('')}</span>
        <span class="ctl">Sorrend ${chip('so', 'p', 'ár')}${chip('so', 'r', 'értékelés')}</span></div>
      <p class="sub">${l.length} / ${all.length} szállás</p>
      <div class="ng-hs">${(F.all ? l : l.slice(0, 6)).map(h => hotelRow(h, x, h.id === x.hotel.id)).join('') || '<p>Ennyi szűrővel nincs találat. Engedjetek valamelyikből.</p>'}</div>
      ${!F.all && l.length > 6 ? `<button class="btn ghost" id="ngall">Mind a ${l.length} mutatása</button>` : ''}</div>`;
  }

  // Autóút-figyelmeztetés Costa Ricán
  function drive(r) {
    const to = (r.t.id === 'cr' ? r.f.l[0] : r.f.l[1])[1], b = r.stops[r.stops.length - 1].a, gua = /hermosa|conchal/.test(b);
    if (r.t.ms && to === 'SJO' && gua) return 'A jegy San Joséba szól, ez a strand viszont az ország északnyugati részén van: kb. 4–5 óra autóút. Közelebbi reptér Liberia.';
    if (r.t.ms && to === 'LIR' && /manuel/.test(b)) return 'A jegy Liberiába szól, Manuel Antonio onnan kb. 4–5 óra autóút. San Joséból közelebb van.';
    return '';
  }
  function tip(r) {
    const i = r.stops.length - 1, x = r.stops[i], names = r.t.stops[i][2].filter(a => a !== x.a && NEGY_AREA[a] && !/negombo/.test(a));
    const alt = names.map(a => ({ a, p: HOT[NEGY_AREA[a].pick[S.k]].p })).sort((a, b) => a.p - b.p)[0], d = alt ? (x.hotel.p - alt.p) * x.n : 0;
    return d > 50000 ? `<div class="callout ng-tip"><span><b>Olcsóbb strand: ${NEGY_AREA[alt.a].name}.</b> Ugyanezen a szinten kb. ${ft(d)}-tal kevesebb ${x.n} éjre.</span><button class="btn ghost" data-nalt="${alt.a}">Átváltok</button></div>` : '';
  }

  function flights(r) {
    const f = r.f, real = (REAL[r.t.id] || {})[S.o], ap = a => (['LGW', 'LTN', 'STN', 'LHR', 'SEN'].includes(a) ? 'LON.CITY' : a === 'DMK' ? 'BKK.CITY' : a);
    const opt = o => `${hu(o.l[0][2])} – ${hu(o.l[o.l.length - 1][2])} · ${o.d} nap${r.t.id === 'cr' ? ` · ${o.l[0][1] === 'LIR' ? 'Liberia' : 'San José'}` : ''}${o.hub ? ' · Bangkokból haza' : ''} · ${m(o.pp * 3)}`;
    const date = r.t.id === 'cr' || r.t.id === 'sl';
    return `<div class="sec"><h3 class="ng-h3">Repülőjegy</h3><div class="card">
      ${r.list.length > 1 ? `<label class="ctl ng-sel">Időpont <select id="ngf">${r.list.map((o, i) => `<option value="${i}" ${i === r.fi ? 'selected' : ''}>${opt(o)}</option>`).join('')}</select></label>` : `<p class="sub">${opt(f)}</p>`}
      <table><tbody>${f.l.map((l, i) => `<tr><td>${hu(l[2])} <b>${l[0]} → ${l[1]}</b> <span class="sub">${l[3]}</span></td><td class="r">${date ? '' : `<a href="${FLO(ap(l[0]), ap(l[1]), l[2], false, 'CHEAPEST')}" target="_blank" rel="noopener">Keresés →</a>`}</td></tr>`).join('')}</tbody></table>
      ${date ? `<a class="btn" href="${FL(ap(f.l[0][0]), ap(f.l[0][1]), f.l[0][2], f.l[1][2], 'CHEAPEST')}" target="_blank" rel="noopener">Élő ár 3 főre, oda-vissza →</a>` : ''}
      <p class="note">Valódi Booking-ár 3 főre (2026. dec. 19.), csak legfeljebb 1 átszállásos és 18 óránál rövidebb utakkal irányonként. Poggyász nélkül.${S.safe ? ' Az óvatos számítás ehhez 30%-ot ad.' : ''}${f.est ? ' A régión belüli járat ára becslés, külön jeggyel.' : ''}${f.hub ? ' Az út Bangkokból indul haza, ezért az utolsó éjszaka ott van, és benne van az árban.' : ''}${f.sep ? ' Külön jegyekből áll: késésnél a következő járat nem vár meg.' : ''}${S.o === 'LON' ? ` Tartalmaz kb. ${ft(LONDON)}-ot a Budapest–London repülésre. Reptéri átszállás és esetleges londoni éjszaka nincs benne.` : ''}${S.o === 'VIE' ? ' Bécs elérése nincs benne.' : ''}</p>
      ${real ? `<p class="ng-real">Korábbi, konkrét családi keresésünk ugyanerre: <b>${ft(real)}</b>, ez ${Math.round((real / (f.pp * 3) - 1) * 100)}%-kal több az irányárnál. Más napokra és járatokra szólt, de jobban mutatja, mire számítsatok.</p>` : ''}
    </div></div>`;
  }

  function render(main) {
    const rs = NEGY_TRIPS.map(t => calc(t.id)), mx = Math.max(...rs.map(r => r.all)), srt = [...rs].sort((a, b) => a.total - b.total), r = calc(trip(S.sel).id), dv = drive(r);
    const seg = (k, items) => `<div class="seg">${items.map(([v, n]) => `<button class="${S[k] === v ? 'on' : ''}" data-ng1="${k}" data-v="${v}" aria-pressed="${S[k] === v}">${n}</button>`).join('')}</div>`;
    main.innerHTML = `<div class="kicker">2027. február · 2 felnőtt + Oli</div><h1>Négy út egymás mellett</h1>
      <p class="lede">Koppintsatok egy útra, és alatta cserélhetitek a strandot, a szállást és az éjszakákat. Az árak azonnal követik.</p>
      <div class="controls"><span class="ctl">Honnan ${seg('o', ORI)}</span><span class="ctl">Szállás ${seg('k', TIER.map((n, i) => [i, n]))}</span><span class="ctl">Repjegy ${seg('safe', [[0, 'Mai ár'], [1, 'Óvatos, +30%']])}</span></div>
      <div class="ng-cs">${rs.map(x => card(x, mx, srt[0].total)).join('')}</div>
      <p class="ng-lg sub"><span><i style="background:var(--s1)"></i>repjegy</span><span><i style="background:var(--s2)"></i>szállás</span><span><i style="background:#b9b3a5"></i>helyi költség, becslés</span></p>
      <div class="callout"><b>${srt[0].t.name} a legolcsóbb</b>, ${srt[1].t.name} ${ft(srt[1].total - srt[0].total)}-tal kerül többe, ${srt[3].t.name} ${ft(srt[3].total - srt[0].total)}-tal. ${S.safe ? '' : 'A repjegyek valódi Booking-árak, legfeljebb 1 átszállással és 18 órás úttal irányonként – a 20–40 órás ajánlatokat kihagytuk.'}</div>

      <div class="sec" id="ngd"><h2>${r.t.name}</h2><p class="sub">${hu(r.f.l[0][2])} – ${hu(r.f.l[r.f.l.length - 1][2])} · ${ORI.find(o => o[0] === S.o)[1]}</p>
        ${r.n !== r.fit ? `<div class="warn ng-tip"><span>Ezzel a jeggyel ${r.fit} éj fér bele, most ${r.n} van beállítva. A négy utat alapból egyformán 13 éjjel hasonlítjuk össze.</span><button class="btn ghost" id="ngfit">Igazítom a jegyhez</button></div>` : ''}
        ${tip(r)}${dv ? `<div class="warn">${dv}</div>` : ''}
        ${r.stops.map((x, i) => `<div class="card ng-st"><div class="ng-sh"><div><span class="sub">${i + 1}. ${r.t.stops[i][0]} · ${hu(x.ci)} – ${hu(x.co)}</span><div>${r.t.stops[i][2].map(a => `<button class="chip ${a === x.a ? 'on' : ''}" data-na="${a}" data-i="${i}">${NEGY_AREA[a].name}</button>`).join('')}</div></div>
            <div class="ng-nn"><button data-nn="-1" data-i="${i}" aria-label="Egy éjjel kevesebb" ${x.n < 2 ? 'disabled' : ''}>−</button><b>${x.n} éj</b><button data-nn="1" data-i="${i}" aria-label="Egy éjjel több" ${x.n > 13 ? 'disabled' : ''}>+</button></div></div>
          ${hotelRow(x.hotel, x, 1)}<div class="ng-sf"><b>${ft(x.sum)}</b><button class="btn ghost" data-no="${i}" aria-expanded="${open === i}">${open === i ? 'Bezárom' : 'Másik szállás'}</button></div>
          ${open === i ? browser(x) : ''}</div>`).join('')}
      </div>
      ${flights(r)}
      <div class="sec"><h3 class="ng-h3">Költség, 3 főre</h3><div class="card"><table><tbody>
        <tr><td>Repülőjegy${S.safe ? ' (óvatos)' : ''}</td><td class="r">${ft(r.fl)}</td></tr>${r.stops.map(x => `<tr><td>${NEGY_AREA[x.a].name}, ${x.n} éj</td><td class="r">${ft(x.sum)}</td></tr>`).join('')}${r.extra ? `<tr><td>Utolsó éj Bangkokban</td><td class="r">${ft(r.extra)}</td></tr>` : ''}
        <tr><td><b>Repjegy + szállás</b></td><td class="r"><b>${ft(r.total)}</b></td></tr><tr><td>Étkezés, helyi közlekedés, programok <span class="sub">(becslés, napi ${[...new Set(r.stops.map(x => daily(x.a) / 1000))].join('–')} e Ft)</span></td><td class="r">${ft(r.local)}</td></tr>
        <tr><td><b>Összesen</b></td><td class="r"><b>~${ft(r.all)}</b></td></tr></tbody></table>
        <p class="note">${r.all <= CAP ? `${ft(CAP - r.all)} marad a 2,5 M-s keretből.` : `${ft(r.all - CAP)} a 2,5 M-s keret felett.`} Nincs benne: feladott poggyász, biztosítás, belépési engedélyek${r.t.ms ? ', autóbérlés gyereküléssel' : ''}.</p></div></div>

      <details class="sec more"><summary>Szállásárak helyszínenként</summary><div class="tbl-wrap"><table><thead><tr><th>Helyszín</th><th class="r">Kedvező</th><th class="r">Közép</th><th class="r">Prémium</th></tr></thead><tbody>${Object.values(NEGY_AREA).map(a => `<tr><td>${a.name}</td>${a.med.map(p => `<td class="r">${ft(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">Egy éj, 3 főre. A szintek az adott helyen talált árak alsó, középső és felső harmadát jelentik, nem minőséget.</p></details>
      <details class="sec more"><summary>Légitársaságok saját árai, business is</summary><div class="tbl-wrap"><table><tbody>${NEGY_AIR.map(a => `<tr><td><a href="${a.u}" target="_blank" rel="noopener">${a.c}</a></td><td>${a.f} → ${a.t}</td><td>${a.cab === 'business' ? 'business' : 'economy'}${a.d ? `, ${a.d} nap` : ''}</td><td class="r">${a.p.toLocaleString('hu-HU')} ${a.cur === 'HUF' ? 'Ft' : a.cur}</td></tr>`).join('')}</tbody></table></div><p class="note">Egy főre, meghirdetett „-tól” árak. Az összegekben nincsenek benne.</p></details>
      <p class="note">A kutatás 2026. december 14-i. A szállásárak valódi keresésből jönnek, de mintadátumokra (febr. 8–22. között), ezért a Booking-link a ti napjaitokra kissé eltérő árat mutathat. Alapból minden szinten egy jellemző árú, lehetőleg legalább 8-as értékelésű szállást választottunk.</p>`;

    const redo = () => { save(); const y = window.scrollY; render(main); window.scrollTo(0, y); };
    const on = (q, fn) => main.querySelectorAll(q).forEach(x => { x.onclick = () => { fn(x.dataset, x); redo(); }; });
    const c = st(r.t.id);
    on('[data-ng1]', d => { S[d.ng1] = d.ng1 === 'o' ? d.v : +d.v; if (d.ng1 === 'k') Object.values(S.t).forEach(t => t.s.forEach(x => { x.h = null; })); });
    main.querySelectorAll('[data-ns]').forEach(x => { x.onclick = () => { S.sel = x.dataset.ns; open = -1; F = { ...DF }; redo(); main.querySelector('#ngd').scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    on('[data-na]', d => { Object.assign(c.s[d.i], { a: d.na, h: null }); F = { ...DF }; });
    on('[data-nalt]', d => { Object.assign(c.s[c.s.length - 1], { a: d.nalt, h: null }); });
    on('[data-nn]', d => { const x = c.s[d.i]; x.n = Math.max(1, Math.min(14, x.n + +d.nn)); });
    on('[data-no]', d => { open = open === +d.no ? -1 : +d.no; F = { ...DF }; });
    on('[data-nh]', d => { c.s[open].h = d.nh; open = -1; });
    on('[data-nf]', d => { F[d.nf] = d.nf === 'so' ? d.v : +d.v; });
    on('[data-ng]', d => { F[d.ng] = F[d.ng] ? 0 : 1; });
    on('#ngall', () => { F.all = 1; });
    on('#ngfit', () => fit(r.t.id));
    const sel = main.querySelector('#ngf'); if (sel) sel.onchange = () => { c.f[S.o] = +sel.value; redo(); };
    const mxr = main.querySelector('#ngmax');
    if (mxr) { mxr.oninput = () => { main.querySelector('#ngmaxv').textContent = +mxr.value >= 200 ? 'nincs korlát' : mxr.value + ' e Ft/éj'; }; mxr.onchange = () => { F.max = +mxr.value; redo(); }; }
  }
  return { render, calc, S };
})();
