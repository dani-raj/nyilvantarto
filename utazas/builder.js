/* Útvonal-építő: a modulokra bontott árakból (adat/*.json) rak össze és áraz be útvonalakat. */
window.TripBuilder = (() => {
  const FILES = ['adat/A_feb_VIE.json', 'adat/A_feb_BUD.json', 'adat/A2_feb_openjaw.json', 'adat/B_feb_regional.json', 'adat/C_feb_stays.json'];
  let D = null; // betöltött adatok

  const CITIES = {
    NYC: { name: 'New York', stay: 'nyc', ap: 'NYC.CITY', dest: 'newyork' },
    MIA: { name: 'Miami', stay: 'mia', ap: 'MIA', dest: 'miami' },
  };
  const BEACHES = {
    CUN: { name: 'Mexikó', sub: 'Playa del Carmen', stays: [['pdc', 1]], region: 'karib', dest: 'mexiko' },
    SJO: { name: 'Costa Rica', sub: 'La Fortuna + Manuel Antonio', stays: [['laf', 0.5], ['man', 0.5]], region: 'karib', dest: 'costarica' },
    PUJ: { name: 'Dominika', sub: 'Bayahibe', stays: [['bay', 1]], region: 'karib', dest: 'dominika' },
    CUR: { name: 'Curaçao', sub: '', stays: [['cur', 1]], region: 'karib', dest: 'curacao' },
    AUA: { name: 'Aruba', sub: 'Eagle / Palm Beach', stays: [['aua', 1]], region: 'karib', dest: 'aruba' },
    BGI: { name: 'Barbados', sub: 'déli part', stays: [['bgi', 1]], region: 'karib', dest: 'barbados' },
    UVF: { name: 'Saint Lucia', sub: 'Rodney Bay', stays: [['slu', 1]], region: 'karib', dest: 'saintlucia' },
    CMB: { name: 'Sri Lanka', sub: 'belső terület + déli part', stays: [['sli', 0.4], ['sls', 0.6]], region: 'asia', dest: 'srilanka' },
    MLE: { name: 'Maldív', sub: 'helyi sziget – csak Sri Lankával', stays: [['mle', 1]], region: 'asia', dest: 'maldiv', pairOnly: true },
  };
  // Két tengerparti hely egy úton: [érkezés, hazaindulás]
  const PAIRS = [['UVF', 'BGI'], ['CMB', 'MLE'], ['CUR', 'AUA']];
  // Korábbi kutatás: New York → Karib közvetlen, febr. 16. (kedd), 3 fő, egy irány
  const NY_TUE = { PUJ: 229000, AUA: 312000, CUN: 414000 };
  // Korábbi konkrét multi-city jegy (nincs nyitott állású adat rá)
  const KNOWN = { 'CUR-AUA': { VIE: 1373000, url: FLM([['VIE', 'CUR', '2027-02-09'], ['CUR', 'AUA', '2027-02-18'], ['AUA', 'VIE', '2027-02-23']]), airline: 'multi-city (5. kutatás)' } };
  // Városi szállásövezetek (külső övezet: olcsóbb, 20–40 perc a látnivalókig)
  const ZONES = {
    NYC: [['jc', 'Jersey City – PATH, 5–25 perc'], ['lic', 'Long Island City – metró, 10–20 perc'], ['sec', 'Secaucus – busz, 25–45 perc'], ['nbg', 'North Bergen – 20–45 perc'], ['nyc', 'Manhattan (központ)']],
    MIA: [['ftl', 'Fort Lauderdale – Brightline 30–40 perc, saját strand'], ['msp', 'Miami Springs – reptér'], ['dor', 'Doral – autóval'], ['cgr', 'Coconut Grove – Metrorail'], ['mia', 'Belváros / Brickell (központ)'], ['miab', 'Miami Beach']],
  };
  const CAT = ['A', 'B', 'C'], CATN = ['Kedvező', 'Közép', 'Felső közép'];

  const ft = n => Math.round(n).toLocaleString('hu-HU').replace(/ /g, ' ') + ' Ft';
  const mft = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M';
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const hu = iso => { const [, m, d] = iso.split('-'); return `${['', 'jan.', 'febr.', 'márc.'][+m] || m} ${+d}.`; };
  const ap = c => (CITIES[c] ? CITIES[c].ap : c);

  async function load() {
    if (D) return D;
    const [a1, a2, a3, b, c] = await Promise.all(FILES.map(f => fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.json(); })));
    const rows = j => j.rows.map(r => Object.fromEntries(j.fields.map((f, i) => [f, r[i]])));
    D = { A: [...rows(a1), ...rows(a2), ...rows(a3)], B: rows(b), C: c.locations };
    return D;
  }

  // ── árlekérdezők ──
  function longHaul(origin, arrive, home) {
    const type = arrive === home ? 'roundtrip' : 'openjaw';
    const rs = D.A.filter(r => r.origin === origin && r.type === type && r.arrive === arrive && r.home_from === home);
    if (!rs.length) return null;
    const ok = rs.filter(r => r.stops_total <= 2).sort((a, b) => a.price_huf - b.price_huf);
    const pick = ok[0] || rs.sort((a, b) => a.price_huf - b.price_huf)[0];
    const direct = rs.find(r => r.stops_total === 0 && r !== pick);
    const url = type === 'roundtrip' ? FL(origin, ap(arrive), '2027-02-09', '2027-02-23', pick.sort || 'BEST')
      : FLM([[origin, ap(arrive), '2027-02-09'], [ap(home), origin, '2027-02-23']]);
    return { price: pick.price_huf, airline: pick.airline, stops: pick.stops_total, warn: pick.stops_total > 2 ? `${pick.stops_total} átszállás összesen – nincs családbarátabb ajánlat` : '', url, type, direct };
  }
  function regional(from, to, date, opt) {
    if (opt.nyTue && from === 'NYC' && NY_TUE[to]) return { price: NY_TUE[to], airline: 'közvetlen járat', direct: true, note: 'febr. 16-i (keddi) ár a korábbi kutatásból', url: FLO('NYC.CITY', to, '2027-02-16', true, 'CHEAPEST'), date: '2027-02-16' };
    const rs = D.B.filter(r => r.from === from && r.to === to);
    if (!rs.length) return null;
    const dir = rs.filter(r => r.direct).sort((a, b) => a.price_huf - b.price_huf)[0];
    const cheap = rs.slice().sort((a, b) => a.price_huf - b.price_huf)[0];
    const pick = opt.family && dir ? dir : cheap;
    const warn = !pick.direct ? `átszállásos (${pick.note || ''})` : '';
    return { price: pick.price_huf, airline: pick.airline, direct: pick.direct, note: pick.note, warn, url: FLO(ap(from), ap(to), date, !!pick.direct, 'CHEAPEST'), date,
      alt: pick !== cheap ? `legolcsóbb átszállásos: ${ft(cheap.price_huf)}` : (dir && pick !== dir ? `közvetlen: ${ft(dir.price_huf)}` : '') };
  }
  function stayRec(loc, ci) {
    const L = D.C[loc]; const order = [[0, 1, 2], [1, 2, 0], [2, 1, 0]][ci];
    for (const k of order) { const r = L[CAT[k]]; if (r && r.med) return { r, used: k, fallback: k !== ci }; }
    return null;
  }

  // ── útvonal összerakása ──
  // spec: { cities: ['NYC'] | ['MIA'] | ['NYC','MIA'] | [], beaches: ['CUN'] | ['UVF','BGI'] }
  function build(spec, origin, ci, opt) {
    const asia = spec.beaches.some(b => BEACHES[b].region === 'asia');
    const start = asia ? '2027-02-10' : '2027-02-09';
    const total = asia ? 13 : 14;
    const cn = spec.cities.length === 2 ? [opt.cityN, Math.max(2, opt.cityN - 1)] : spec.cities.map(() => opt.cityN);
    const left = total - cn.reduce((a, b) => a + b, 0);
    const bn = spec.beaches.length === 2 ? [Math.ceil(left / 2), Math.floor(left / 2)] : [left];
    const stops = [...spec.cities.map((c, i) => ({ kind: 'city', code: c, nights: cn[i] })), ...spec.beaches.map((b, i) => ({ kind: 'beach', code: b, nights: bn[i] }))];
    let d = start;
    stops.forEach(s => { s.ci = d; d = addDays(d, s.nights); s.co = d; });
    const first = stops[0].code, last = stops[stops.length - 1].code;
    const parts = [], warns = [];
    let missing = null;

    // hosszú távú
    const key = spec.beaches.join('-');
    let lh;
    if (spec.cities.length === 0 && KNOWN[key]) {
      lh = KNOWN[key][origin] ? { price: KNOWN[key][origin], airline: KNOWN[key].airline, stops: null, url: KNOWN[key].url, type: 'multi', warn: '', includesRegional: true } : null;
    } else lh = longHaul(origin, first, last);
    if (!lh) missing = `nincs hosszú távú jegyadat (${origin}: ${first} → … ← ${last})`;
    else {
      parts.push({ kind: 'flight', label: `${origin === 'VIE' ? 'Bécs' : 'Budapest'} → ${stopName(first)}${first !== last ? ` … ${stopName(last)} → ${origin === 'VIE' ? 'Bécs' : 'Budapest'}` : ' retúr'}`, sub: `${lh.airline}${lh.stops != null ? ` · összesen ${lh.stops} átszállás` : ''}${lh.direct ? ` · közvetlen alternatíva: ${ft(lh.direct.price_huf)}` : ''}`, price: lh.price, url: lh.url, date: '2027-02-09 / 02-23' });
      if (lh.warn) warns.push(lh.warn);
    }
    // regionális szakaszok
    if (!(lh && lh.includesRegional)) for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = stops[i + 1];
      const r = regional(a.code, b.code, a.co, opt);
      if (!r) { missing = missing || `nincs regionális járatadat (${stopName(a.code)} → ${stopName(b.code)})`; continue; }
      parts.push({ kind: 'regional', label: `${stopName(a.code)} → ${stopName(b.code)}`, sub: `${r.airline}${r.direct ? ' · közvetlen' : ''}${r.note && !r.warn ? ' · ' + r.note : ''}${r.alt ? ' · ' + r.alt : ''}`, price: r.price, url: r.url, date: r.date });
      if (r.warn) warns.push(`${stopName(a.code)} → ${stopName(b.code)}: ${r.warn}`);
      if (!opt.nyTue && a.code === 'NYC' && b.code !== 'MIA') warns.push('New York → Karib febr. 13. (szombat, Presidents Day hétvége) – kedden jóval olcsóbb lehet');
    }
    // szállások
    let lo = 0, hi = 0;
    stops.forEach(s => {
      const list = s.kind === 'city' ? [[(opt.zones && opt.zones[s.code]) || CITIES[s.code].stay, 1]] : BEACHES[s.code].stays;
      let dd = s.ci;
      list.forEach(([loc, share], j) => {
        const n = j === list.length - 1 ? s.nights - list.slice(0, -1).reduce((a, [, sh]) => a + Math.round(s.nights * sh), 0) : Math.round(s.nights * share);
        if (n <= 0) return;
        const rec = stayRec(loc, ci);
        const L = D.C[loc];
        const ci_ = dd, co_ = addDays(dd, n); dd = co_;
        if (!rec) { missing = missing || `nincs szállásadat (${L.name})`; return; }
        const { r } = rec;
        parts.push({ kind: 'stay', label: `${L.name} · ${n} éj`, sub: `${L.transit ? L.transit + ' · ' : ''}${L.zone ? 'övezeti medián' : CATN[rec.used] + ' medián'} ${ft(r.med)}/éj · sáv ${ft(r.lo)}–${ft(r.hi)}/éj · ${r.n} találatból`, price: r.med * n, date: `${ci_} → ${co_}`,
          ex: r.ex.map(e => ({ name: e[0], rating: e[1], pn: e[2], url: BK(e[3], ci_, co_) })), search: BKS(L.ss, '', ci_, co_).replace('%2C%20&', '&') });
        lo += r.lo * n; hi += r.hi * n;
        if (L.zone && ci !== 1) warns.push(`${L.name}: nincs A/B/C bontás – az övezeti mediánnal számolva`);
        if (L.zone && /Fort Lauderdale|Doral|Miami Springs/.test(L.name)) warns.push(`${L.name}: autóbérlés / parkolás külön költség lehet`);
        if (rec.fallback && !L.zone) warns.push(`${L.name}: nincs ${CATN[ci].toLowerCase()} adat – ${CATN[rec.used].toLowerCase()} árral számolva`);
        if (r.unreliable || (r.warn && rec.used === ci && r.unreliable)) warns.push(`${L.name}: ${r.warn}`);
      });
    });
    const flights = parts.filter(p => p.kind !== 'stay').reduce((a, p) => a + p.price, 0);
    const stays = parts.filter(p => p.kind === 'stay').reduce((a, p) => a + p.price, 0);
    const legs = [];
    if (lh && !lh.includesRegional) {
      legs.push([origin, ap(first), '2027-02-09']);
      for (let i = 0; i < stops.length - 1; i++) legs.push([ap(stops[i].code), ap(stops[i + 1].code), stops[i].co]);
      legs.push([ap(last), origin, '2027-02-23']);
    }
    return { spec, origin, ci, stops, parts, warns: [...new Set(warns)], missing, flights, stays, total: flights + stays, lo: flights + lo, hi: flights + hi, verify: legs.length ? FLM(legs) : (lh && lh.url) };
  }
  function stopName(c) { return CITIES[c] ? CITIES[c].name : BEACHES[c] ? BEACHES[c].name : c; }
  function specName(s) { return [...s.cities.map(stopName), ...s.beaches.map(stopName)].join(' + '); }
  function bestOrigin(spec, ci, opt) {
    const os = opt.origin === 'best' ? ['VIE', 'BUD'] : [opt.origin];
    const rs = os.map(o => build(spec, o, ci, opt)).filter(r => !r.missing).sort((a, b) => a.total - b.total);
    return rs[0] || build(spec, os[0], ci, opt);
  }

  // ── jelölt útvonalak a preferenciák alapján ──
  function candidates(opt) {
    const bs = opt.beaches;
    const out = [];
    const cityCombos = [[]];
    if (opt.cities.includes('NYC')) cityCombos.push(['NYC']);
    if (opt.cities.includes('MIA')) cityCombos.push(['MIA']);
    if (opt.cities.includes('NYC') && opt.cities.includes('MIA')) cityCombos.push(['NYC', 'MIA']);
    bs.forEach(b => { if (BEACHES[b].pairOnly) return; cityCombos.forEach(cc => { if (!(cc.length && BEACHES[b].region === 'asia')) out.push({ cities: cc, beaches: [b] }); }); });
    PAIRS.forEach(p => { if (p.every(x => bs.includes(x))) out.push({ cities: [], beaches: p }); });
    return out;
  }

  // ── felület ──
  function render(main, ctx) {
    const st = Object.assign({ origin: 'best', cat: 1, cities: ['NYC', 'MIA'], beaches: ['CUN', 'SJO', 'PUJ', 'CUR', 'AUA', 'BGI', 'UVF', 'CMB', 'MLE'], cityN: 4, family: true, nyTue: true, sel: null, zNYC: 'jc', zMIA: 'ftl' }, JSON.parse(localStorage.getItem('tb') || '{}'));
    if (!st.zNYC) st.zNYC = 'jc'; if (!st.zMIA) st.zMIA = 'ftl';
    if (st.sel && st.sel.beaches && st.sel.beaches.length === 1 && st.sel.beaches[0] === 'MLE') st.sel = null;
    const save = () => localStorage.setItem('tb', JSON.stringify(st));
    main.innerHTML = `<div class="kicker">Útvonal-építő</div><h1>Rakjátok össze – az oldal beárazza</h1><p class="lede">Betöltöm az árazási modulokat…</p>`;
    load().then(() => draw()).catch(e => {
      main.innerHTML = `<div class="kicker">Útvonal-építő</div><h1>Az adatok nem tölthetők be</h1><p class="lede">Az útvonal-építő a <code>adat/</code> mappa fájljait olvassa, ehhez az oldalt helyi szerverről (Inditas.bat) vagy az élő linkről kell megnyitni. (${e.message})</p>`;
    });

    function opts() { return { origin: st.origin, cities: st.cities, beaches: st.beaches, cityN: st.cityN, family: st.family, nyTue: st.nyTue, zones: { NYC: st.zNYC, MIA: st.zMIA } }; }

    function draw() {
      const o = opts();
      const specs = candidates(o);
      const res = specs.map(s => ({ s, r: [0, 1, 2].map(ci => bestOrigin(s, ci, o)) }));
      const okRes = res.filter(x => !x.r[st.cat].missing).sort((a, b) => a.r[st.cat].total - b.r[st.cat].total);
      const miss = res.filter(x => x.r[st.cat].missing);
      if (!st.sel || !specs.some(s => specName(s) === specName(st.sel))) st.sel = okRes[0] ? okRes[0].s : null;
      const seg = (name, items, cur) => `<div class="seg">${items.map(([v, l]) => `<button data-${name}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
      const chip = (name, v, l, on) => `<button class="chip ${on ? 'on' : ''}" data-${name}="${v}">${l}</button>`;
      const group = (title, list) => list.length ? `<tr><td colspan="5" class="grp">${title}</td></tr>` + list.map(x => {
        const sel = st.sel && specName(st.sel) === specName(x.s);
        return `<tr class="tb-row ${sel ? 'sel' : ''}" data-pick='${JSON.stringify(x.s)}'><td><b>${specName(x.s)}</b>${x.r[st.cat].warns.length ? ` <span class="warn-ic" title="${x.r[st.cat].warns.join(' · ').replace(/"/g, '')}">⚠ ${x.r[st.cat].warns.length}</span>` : ''}<br><span class="sub">${x.r[st.cat].stops.map(s => `${stopName(s.code)} ${s.nights} éj`).join(' → ')} · indulás: ${x.r[st.cat].origin === 'VIE' ? 'Bécs' : 'Budapest'}</span></td>${x.r.map((r, ci) => `<td class="r ${ci === st.cat ? 'selcol' : ''}">${r.missing ? '–' : mft(r.total)}</td>`).join('')}<td class="r"><span class="sub">${mft(x.r[st.cat].flights)} repülés</span></td></tr>`;
      }).join('') : '';
      const withCity = okRes.filter(x => x.s.cities.length), beachOnly = okRes.filter(x => !x.s.cities.length);

      main.innerHTML = `
        <div class="kicker">Útvonal-építő · február 9–23. · 2 felnőtt + 1 gyerek (3 év)</div>
        <h1>Rakjátok össze – az oldal beárazza</h1>
        <p class="lede">Adjátok meg a kedvenc városokat és a célokat: az oldal összerakja a reális útvonalakat, és darabonként beárazza őket (hosszú távú jegy + regionális járatok + szállás). Minden tétel mögött konkrét Booking-link van a pontos dátumokra.</p>

        <div class="sec card helper">
          <div class="controls"><div class="ctl">Kedvenc városok ${['NYC', 'MIA'].map(c => chip('tc', c, CITIES[c].name, st.cities.includes(c))).join('')}</div>
            <div class="ctl">Városban töltött éjszakák ${seg('tn', [[3, '3'], [4, '4'], [5, '5']], st.cityN)}</div></div>
          <div class="controls">
            <div class="ctl">New York szállás <select id="tbzn">${ZONES.NYC.map(([v, l]) => `<option value="${v}" ${v === st.zNYC ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
            <div class="ctl">Miami szállás <select id="tbzm">${ZONES.MIA.map(([v, l]) => `<option value="${v}" ${v === st.zMIA ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          </div>
          <div class="controls"><div class="ctl" style="flex-wrap:wrap">Célok ${Object.entries(BEACHES).map(([k, b]) => chip('tbch', k, b.pairOnly ? b.name + ' (Sri Lankával)' : b.name, st.beaches.includes(k))).join('')}
            <button class="chip ghost" data-tball="karib">Karib mind</button><button class="chip ghost" data-tball="asia">Ázsia mind</button></div></div>
          <div class="controls">
            <div class="ctl">Indulás ${seg('to', [['best', 'Legolcsóbb'], ['VIE', 'Bécs'], ['BUD', 'Budapest']], st.origin)}</div>
            <div class="ctl">Szállás ${seg('tcat', CATN.map((n, i) => [i, n]), st.cat)}</div>
            <label class="ctl"><input type="checkbox" id="tbfam" ${st.family ? 'checked' : ''}> családbarát regionális járat (közvetlen)</label>
            <label class="ctl"><input type="checkbox" id="tbtue" ${st.nyTue ? 'checked' : ''}> New Yorkból kedden repültök tovább</label>
          </div>
          <p class="note" style="margin:0">Időszak: egyelőre csak a február 9–23. közötti adatok vannak meg modulárisan – december és január később jöhet.</p>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>${okRes.length} útvonal árazva</h2><p class="sub">Repjegy + szállás, három főre, teljes összeg. Kattints egy sorra a részletekért és a cseréhez.</p></div></div>
          <div class="card tbl-wrap"><table class="tb-tbl"><thead><tr><th>Útvonal</th>${CATN.map((n, i) => `<th class="r ${i === st.cat ? 'selcol' : ''}">${n}</th>`).join('')}<th class="r">ebből</th></tr></thead><tbody>
            ${group('Városokkal', withCity)}${group('Csak tengerpart', beachOnly)}
          </tbody></table>
          ${miss.length ? `<p class="note">${miss.length} kombinációhoz hiányzik egy darab (pl. New York → Costa Rica regionális járat): ${miss.map(x => specName(x.s)).join(', ')}.</p>` : ''}</div>
        </div>

        <div class="sec" id="tbdetail">${st.sel ? detail(st.sel, o) : ''}</div>

        <div class="sec card">
          <h3 style="font-family:var(--serif);font-weight:650">Ellenőrző lista a másik AI-nak (D kör)</h3>
          <p class="sub" style="margin:4px 0 8px">A legjobb 15 útvonal multi-city ellenőrzése – másold be neki. Az egyben vett jegy gyakran eltér a darabok összegétől.</p>
          <textarea class="tb-d" readonly>${dPrompt(okRes.slice(0, 15).map(x => x.r[st.cat]))}</textarea>
        </div>`;

      const re = () => { save(); draw(); };
      main.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { const c = b.dataset.tc; st.cities = st.cities.includes(c) ? st.cities.filter(x => x !== c) : [...st.cities, c]; re(); });
      main.querySelectorAll('[data-tbch]').forEach(b => b.onclick = () => { const c = b.dataset.tbch; st.beaches = st.beaches.includes(c) ? st.beaches.filter(x => x !== c) : [...st.beaches, c]; re(); });
      main.querySelectorAll('[data-tball]').forEach(b => b.onclick = () => { const g = Object.keys(BEACHES).filter(k => BEACHES[k].region === b.dataset.tball); const all = g.every(k => st.beaches.includes(k)); st.beaches = all ? st.beaches.filter(k => !g.includes(k)) : [...new Set([...st.beaches, ...g])]; re(); });
      main.querySelectorAll('[data-tn]').forEach(b => b.onclick = () => { st.cityN = +b.dataset.tn; re(); });
      main.querySelectorAll('[data-to]').forEach(b => b.onclick = () => { st.origin = b.dataset.to; re(); });
      main.querySelectorAll('[data-tcat]').forEach(b => b.onclick = () => { st.cat = +b.dataset.tcat; re(); });
      main.querySelector('#tbzn').onchange = e => { st.zNYC = e.target.value; re(); };
      main.querySelector('#tbzm').onchange = e => { st.zMIA = e.target.value; re(); };
      main.querySelector('#tbfam').onchange = e => { st.family = e.target.checked; re(); };
      main.querySelector('#tbtue').onchange = e => { st.nyTue = e.target.checked; re(); };
      main.querySelectorAll('.tb-row').forEach(tr => tr.onclick = () => { st.sel = JSON.parse(tr.dataset.pick); save(); draw(); document.getElementById('tbdetail').scrollIntoView({ behavior: 'smooth' }); });
      bindDetail();
    }

    function detail(spec, o) {
      const r = bestOrigin(spec, st.cat, o);
      const cityOpts = [[[], 'Nincs város'], [['NYC'], 'New York'], [['MIA'], 'Miami'], [['NYC', 'MIA'], 'New York + Miami']];
      const beachOpts = [...Object.keys(BEACHES).filter(k => !BEACHES[k].pairOnly).map(k => [[k], `${BEACHES[k].name}${BEACHES[k].sub ? ' (' + BEACHES[k].sub + ')' : ''}`]), ...PAIRS.map(p => [p, p.map(stopName).join(' + ')])];
      const asia = spec.beaches.some(b => BEACHES[b].region === 'asia');
      return `<div class="card tb-detail">
        <div class="sec-h" style="margin-bottom:6px"><div><div class="kicker">Kiválasztott útvonal</div><h2>${specName(spec)}</h2></div>
          <div class="tb-tot"><span>${CATN[st.cat]} szállással, 3 fő</span><b>${r.missing ? '–' : ft(r.total)}</b><span>sáv: ${r.missing ? '–' : mft(r.lo) + ' – ' + mft(r.hi)}</span></div></div>
        <div class="controls"><div class="ctl">Város(ok) <select id="tbsc" ${asia ? 'disabled' : ''}>${cityOpts.map(([v, l]) => `<option value='${JSON.stringify(v)}' ${JSON.stringify(v) === JSON.stringify(spec.cities) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <div class="ctl">Tengerpart <select id="tbsb">${beachOpts.map(([v, l]) => `<option value='${JSON.stringify(v)}' ${JSON.stringify(v) === JSON.stringify(spec.beaches) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <span class="sub">Cseréld ki bármelyik elemet – az ár azonnal újraszámolódik.</span></div>
        <div class="itin">${r.stops.map(s => `<div style="flex:${s.nights}">${stopName(s.code)} · ${s.nights} éj</div>`).join('')}</div>
        ${r.missing ? `<div class="warn">Ehhez a kombinációhoz hiányzik adat: ${r.missing}.</div>` : ''}
        <table class="tb-parts"><tbody>${r.parts.map(p => `<tr class="k-${p.kind}"><td><span class="tb-tag">${{ flight: 'Repülés', regional: 'Regionális', stay: 'Szállás' }[p.kind]}</span></td>
          <td><b>${p.label}</b><br><span class="sub">${p.sub}</span><br><span class="sub">${p.date.includes('→') ? p.date.split(' → ').map(hu).join(' → ') : p.date.includes('/') ? 'febr. 9. / febr. 23.' : hu(p.date)}</span>
          ${p.ex ? `<div class="tb-ex">${p.ex.map(e => `<a href="${e.url}" target="_blank" rel="noopener">${e.name}</a> <span class="sub">${e.rating} · ${ft(e.pn)}/éj</span>`).join('<br>')}<br><a class="sub" href="${p.search}" target="_blank" rel="noopener">Összes szállás ezekre a napokra →</a></div>` : ''}</td>
          <td class="r"><b>${ft(p.price)}</b>${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">jegykeresés →</a>` : ''}</td></tr>`).join('')}
          <tr><td></td><td><b>Repülés összesen</b></td><td class="r"><b>${ft(r.flights)}</b></td></tr>
          <tr><td></td><td><b>Szállás összesen</b> <span class="sub">(medián éjszakai árral)</span></td><td class="r"><b>${ft(r.stays)}</b></td></tr>
        </tbody></table>
        ${r.warns.length ? `<div class="warn" style="margin-top:10px"><b>Figyelmeztetések</b><ul>${r.warns.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}
        <p class="note">Ez a darabok összege (becslés). Egyben vett multi-city jegyként más lehet az ár: <a href="${r.verify}" target="_blank" rel="noopener">teljes útvonal ellenőrzése egy keresésben →</a>. Étkezés, transzfer, autó, programok nélkül.</p>
      </div>`;
    }
    function bindDetail() {
      const sc = main.querySelector('#tbsc'), sb = main.querySelector('#tbsb');
      if (!sc) return;
      const upd = () => {
        let beaches = JSON.parse(sb.value), cities = JSON.parse(sc.value);
        if (beaches.some(b => BEACHES[b].region === 'asia') || beaches.length === 2) cities = [];
        st.sel = { cities, beaches }; localStorage.setItem('tb', JSON.stringify(st));
        document.getElementById('tbdetail').innerHTML = detail(st.sel, opts()); bindDetail();
        main.querySelectorAll('.tb-row').forEach(tr => tr.classList.toggle('sel', specName(JSON.parse(tr.dataset.pick)) === specName(st.sel)));
      };
      sc.onchange = upd; sb.onchange = upd;
    }
    function dPrompt(list) {
      const items = list.map(r => {
        const legs = [];
        const first = r.stops[0].code, last = r.stops[r.stops.length - 1].code;
        legs.push(r.origin, ...r.stops.map(s => ap(s.code).replace('.CITY', '')), r.origin);
        const dates = ['2027-02-09', ...r.stops.slice(0, -1).map(s => s.co), '2027-02-23'];
        return { part: 'D', route: legs.filter((x, i) => i === 0 || x !== legs[i - 1]).join('-'), dates: first === last ? ['2027-02-09', '2027-02-23'] : dates, estimate_huf: Math.round(r.flights) };
      });
      return `D kör – multi-city ellenőrzés. Ugyanazok a feltételek (2 felnőtt + 1 gyerek 3 év, economy, HUF, családbarát: összesen legfeljebb 2-3 átszállás). Minden útvonalra az egyben vett multi-city jegy legolcsóbb családbarát ára kell, a megadott dátumokkal. JSON-séma: {"part":"D","route","dates","price_huf_total","airlines","stops_total","link","searched_at","note"}.\n\n` + JSON.stringify(items, null, 1);
    }
  }

  return { render };
})();
