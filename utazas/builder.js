/* Árazó motor + útvonal-építő. Ez az EGYETLEN árforrás a kezdőlap, az összehasonlítás és a foglalás számára.
   A modulokra bontott árakat (adat/*.json) rakja össze; a közös beállításokat a window.G objektumból veszi. */
window.TripBuilder = (() => {
  const FILES = ['adat/A_feb_VIE.json', 'adat/A_feb_BUD.json', 'adat/A2_feb_openjaw.json', 'adat/B_feb_regional.json', 'adat/C_feb_stays.json'];
  let D = null;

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
    MBA: { name: 'Kenya – Tsavo + Diani', sub: 'szafari + tengerpart', region: 'africa', dest: 'kenya', pkg: true },
    ZNZ: { name: 'Zanzibár', sub: 'Nungwi, szafari nélkül', region: 'africa', dest: 'zanzibar', pkg: true },
    ZNZS: { name: 'Zanzibár + Mikumi-szafari', sub: 'egynapos repülős szafari', region: 'africa', dest: 'zanzibar', pkg: true },
    JRO: { name: 'Tanzánia – szafari', sub: 'Tarangire, Ngorongoro, Arusha', region: 'africa', dest: 'tanzania', pkg: true },
    NBO: { name: 'Kenya – Amboseli', sub: 'csak Zanzibárral', region: 'africa', dest: 'kenya', pkg: true, pairOnly: true },
  };
  const PAIRS = [['UVF', 'BGI'], ['CMB', 'MLE'], ['CUR', 'AUA'], ['JRO', 'ZNZ'], ['NBO', 'ZNZ'], ['NBO', 'JRO', 'ZNZ']];
  const NY_TUE = { PUJ: 229000, AUA: 312000, CUN: 414000 };
  const KNOWN = { 'CUR-AUA': { VIE: 1373000, url: FLM([['VIE', 'CUR', '2027-02-09'], ['CUR', 'AUA', '2027-02-18'], ['AUA', 'VIE', '2027-02-23']]), airline: 'multi-city (5. kutatás)' } };
  const ZONES = {
    NYC: [['jc', 'Jersey City – PATH, 5–25 perc'], ['lic', 'Long Island City – metró, 10–20 perc'], ['sec', 'Secaucus – busz, 25–45 perc'], ['nbg', 'North Bergen – 20–45 perc'], ['nyc', 'Manhattan (központ)']],
    MIA: [['ftl', 'Fort Lauderdale – Brightline 30–40 perc, saját strand'], ['msp', 'Miami Springs – reptér'], ['dor', 'Doral – autóval'], ['cgr', 'Coconut Grove – Metrorail'], ['mia', 'Belváros / Brickell (központ)'], ['miab', 'Miami Beach']],
  };
  // Utazási terhelés: jellemző egyirányú menetidő (óra) Bécsből/Budapestről és időeltolódás Magyarországhoz képest
  const LOAD = { MBA: [12, 2], ZNZ: [12, 2], ZNZS: [12, 2], JRO: [11, 2], NBO: [10, 2], NYC: [10, -6], MIA: [14, -6], CUN: [15, -7], SJO: [16, -7], PUJ: [14, -5], CUR: [15, -5], AUA: [16, -5], BGI: [13, -5], UVF: [14, -5], CMB: [13, 4.5], MLE: [12, 4] };
  // Élmény (strand, snorkel, természet, család) és címkék
  const EXP = {
    CMB: [4, 3, 5, 4, ['elefántok', 'tea, vonat', 'pálmás part']], MLE: [5, 5, 3, 4, ['lagúna', 'snorkel a partról']],
    CUN: [5, 5, 4, 5, ['cenoték', 'maja romok', 'teknősök (Akumal)', 'Cozumel snorkel']], SJO: [4, 3, 5, 4, ['lajhárok, tukánok', 'vulkán', 'dzsungel']],
    PUJ: [4, 4, 3, 5, ['sekély Dominicus-part', 'Saona / Catalina-sziget']], CUR: [4, 5, 4, 4, ['partról snorkel', 'Playa Lagun, Porto Mari', 'autós felfedezés']],
    AUA: [5, 4, 3, 5, ['hosszú homokos strand', 'sekély víz']], BGI: [5, 4, 4, 5, ['teknősök', 'sekély part']],
    UVF: [4, 4, 5, 4, ['Pitonok', 'esőerdő, vízesések']],
    MBA: [5, 4, 5, 5, ['elefántok, zsiráfok (Tsavo)', 'Diani strand']], ZNZ: [5, 4, 3, 4, ['Nungwi strand', 'Mnemba snorkel']], ZNZS: [5, 4, 4, 4, ['Mikumi-szafari', 'Nungwi strand']],
    JRO: [2, 2, 5, 4, ['Ngorongoro-kráter', 'gnúellési szezon']], NBO: [3, 2, 5, 4, ['Amboseli: elefántok a Kilimandzsáró előtt']], NYC: [0, 0, 1, 4, ['múzeumok, dinoszauruszok', 'nagyváros']], MIA: [3, 1, 3, 4, ['Everglades', 'Art Deco']],
  };
  // Utazási kockázat / nehézség (nem árbizonytalanság)
  const MAL = 'malária – utazásorvos 4–6 héttel indulás előtt, a gyereknek külön megelőzés';
  const RISK = { MBA: MAL, ZNZ: MAL, ZNZS: MAL, JRO: MAL + '; hosszabb terepjárós utak', NBO: MAL + '; Kenya → Tanzánia: sárgaláz-igazolás kellhet', CUN: 'tengeri áramlatok – a strandot figyelni', SJO: 'a leghosszabb repülés, sok autózás', UVF: 'lassú hegyi utak, két reptér', NYC: 'téli hideg (2–8 °C)' };
  // Becsült helyi költség / nap a családnak (étkezés, helyi közlekedés, programok, biztosítás) – durva tervezési érték
  const LOCAL = { asia: 40000, CUN: 40000, PUJ: 40000, SJO: 50000, CUR: 50000, AUA: 55000, BGI: 50000, UVF: 50000, city: 60000 };
  const CAT = ['A', 'B', 'C'], CATN = ['Kedvező', 'Közép', 'Felső közép'];

  const ft = n => Math.round(n).toLocaleString('hu-HU').replace(/ /g, ' ') + ' Ft';
  const mft = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M';
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const hu = iso => { const [, m, d] = iso.split('-'); return `${['', 'jan.', 'febr.', 'márc.', '', '', '', '', '', '', '', '', 'dec.'][+m] || m} ${+d}.`; };
  const ap = c => (CITIES[c] ? CITIES[c].ap : c);
  const G = () => window.G || {};
  const gopt = () => { const g = G(); return { origin: g.origin || 'best', cityN: g.cityN || 4, family: g.family !== false, nyTue: g.nyTue !== false, zones: { NYC: g.zNYC || 'jc', MIA: g.zMIA || 'ftl' } }; };

  async function load() {
    if (D) return D;
    const [a1, a2, a3, b, c] = await Promise.all(FILES.map(f => fetch(f).then(r => { if (!r.ok) throw new Error(f); return r.json(); })));
    const rows = j => j.rows.map(r => Object.fromEntries(j.fields.map((f, i) => [f, r[i]])));
    D = { A: [...rows(a1), ...rows(a2), ...rows(a3)], B: rows(b), C: c.locations };
    return D;
  }

  function longHaul(origin, arrive, home) {
    const type = arrive === home ? 'roundtrip' : 'openjaw';
    const rs = D.A.filter(r => r.origin === origin && r.type === type && r.arrive === arrive && r.home_from === home);
    if (!rs.length) return null;
    const ok = rs.filter(r => r.stops_total <= 2).sort((a, b) => a.price_huf - b.price_huf);
    const pick = ok[0] || rs.sort((a, b) => a.price_huf - b.price_huf)[0];
    const direct = rs.find(r => r.stops_total === 0 && r !== pick);
    const url = type === 'roundtrip' ? FL(origin, ap(arrive), '2027-02-09', '2027-02-23', pick.sort || 'BEST') : FLM([[origin, ap(arrive), '2027-02-09'], [ap(home), origin, '2027-02-23']]);
    return { price: pick.price_huf, airline: pick.airline, stops: pick.stops_total, warn: pick.stops_total > 2 ? `${pick.stops_total} átszállás összesen – nincs családbarátabb ajánlat` : '', url, type, direct };
  }
  function regional(from, to, date, opt) {
    if (opt.nyTue && from === 'NYC' && NY_TUE[to]) return { price: NY_TUE[to], airline: 'közvetlen járat', direct: true, note: 'keddi ár (febr. 16-ra mérve) – a New York-i napokat úgy időzítsétek, hogy kedden repüljetek tovább', url: FLO('NYC.CITY', to, '2027-02-16', true, 'CHEAPEST'), date };
    const rs = D.B.filter(r => r.from === from && r.to === to);
    if (!rs.length) return null;
    const dir = rs.filter(r => r.direct).sort((a, b) => a.price_huf - b.price_huf)[0];
    const cheap = rs.slice().sort((a, b) => a.price_huf - b.price_huf)[0];
    const pick = opt.family && dir ? dir : cheap;
    return { price: pick.price_huf, airline: pick.airline, direct: pick.direct, note: pick.note, warn: !pick.direct ? `átszállásos (${pick.note || ''})` : '', url: FLO(ap(from), ap(to), date, !!pick.direct, 'CHEAPEST'), date,
      alt: pick !== cheap ? `legolcsóbb átszállásos: ${ft(cheap.price_huf)}` : (dir && pick !== dir ? `közvetlen: ${ft(dir.price_huf)}` : '') };
  }
  function stayRec(loc, ci) {
    const L = D.C[loc]; const order = [[0, 1, 2], [1, 2, 0], [2, 1, 0]][ci];
    for (const k of order) { const r = L[CAT[k]]; if (r && r.med) return { r, used: k, fallback: k !== ci }; }
    return null;
  }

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
    const oName = origin === 'VIE' ? 'Bécs' : 'Budapest';

    const key = spec.beaches.join('-');
    let lh;
    if (spec.cities.length === 0 && KNOWN[key]) lh = KNOWN[key][origin] ? { price: KNOWN[key][origin], airline: KNOWN[key].airline, stops: null, url: KNOWN[key].url, type: 'multi', warn: '', includesRegional: true } : null;
    else lh = longHaul(origin, first, last);
    if (!lh) missing = `nincs hosszú távú jegyadat (${oName}: ${stopName(first)} … ${stopName(last)})`;
    else {
      parts.push({ kind: 'flight', label: `${oName} → ${stopName(first)}${first !== last ? ` … ${stopName(last)} → ${oName}` : ' retúr'}`, sub: `${lh.airline}${lh.stops != null ? ` · összesen ${lh.stops} átszállás` : ''}${lh.direct ? ` · közvetlen alternatíva: ${ft(lh.direct.price_huf)}` : ''}`, price: lh.price, url: lh.url, date: '2027-02-09 / 02-23' });
      if (lh.warn) warns.push(lh.warn);
    }
    if (!(lh && lh.includesRegional)) for (let i = 0; i < stops.length - 1; i++) {
      const a = stops[i], b = stops[i + 1];
      const r = regional(a.code, b.code, a.co, opt);
      if (!r) { missing = missing || `nincs regionális járatadat (${stopName(a.code)} → ${stopName(b.code)})`; continue; }
      a.outDate = r.date;
      parts.push({ kind: 'regional', label: `${stopName(a.code)} → ${stopName(b.code)}`, sub: `${r.airline}${r.direct ? ' · közvetlen' : ''}${r.note && !r.warn ? ' · ' + r.note : ''}${r.alt ? ' · ' + r.alt : ''}`, price: r.price, url: r.url, date: r.date });
      if (r.warn) warns.push(`${stopName(a.code)} → ${stopName(b.code)}: ${r.warn}`);
      if (!opt.nyTue && a.code === 'NYC' && b.code !== 'MIA') warns.push('New York → Karib febr. 13. (szombat, amerikai ünnepi hétvége) – kedden jóval olcsóbb lehet');
    }
    let lo = 0, hi = 0;
    stops.forEach(s => {
      const list = s.kind === 'city' ? [[opt.zones[s.code] || CITIES[s.code].stay, 1]] : BEACHES[s.code].stays;
      let dd = s.ci; s.places = [];
      list.forEach(([loc, share], j) => {
        const n = j === list.length - 1 ? s.nights - list.slice(0, -1).reduce((a, [, sh]) => a + Math.round(s.nights * sh), 0) : Math.round(s.nights * share);
        if (n <= 0) return;
        const rec = stayRec(loc, ci);
        const L = D.C[loc];
        const ci_ = dd, co_ = addDays(dd, n); dd = co_;
        if (!rec) { missing = missing || `nincs szállásadat (${L.name})`; return; }
        const { r } = rec;
        s.places.push({ name: L.name, n, ci: ci_, co: co_ });
        parts.push({ kind: 'stay', label: `${L.name} · ${n} éj`, sub: `${L.transit ? L.transit + ' · ' : ''}${L.zone ? 'övezeti medián' : CATN[rec.used] + ' medián'} ${ft(r.med)}/éj · sáv ${ft(r.lo)}–${ft(r.hi)}/éj${r.n ? ' · ' + r.n + ' találatból' : ''}`, price: r.med * n, date: `${ci_} → ${co_}`,
          ex: r.ex.map(e => ({ name: e[0], rating: e[1], pn: e[2], url: BK(e[3], ci_, co_) })), search: BKS(L.ss, '', ci_, co_).replace('%2C%20&', '&') });
        lo += r.lo * n; hi += r.hi * n;
        if (L.zone && ci !== 1) warns.push(`${L.name}: nincs A/B/C bontás – az övezeti mediánnal számolva`);
        if (L.zone && /Fort Lauderdale|Doral|Miami Springs/.test(L.name)) warns.push(`${L.name}: autóbérlés / parkolás külön költség lehet`);
        if (rec.fallback && !L.zone) warns.push(`${L.name}: nincs ${CATN[ci].toLowerCase()} adat – ${CATN[rec.used].toLowerCase()} árral számolva`);
        if (r.unreliable) warns.push(`${L.name}: ${r.warn}`);
      });
    });
    const flights = parts.filter(p => p.kind !== 'stay').reduce((a, p) => a + p.price, 0);
    const stays = parts.filter(p => p.kind === 'stay').reduce((a, p) => a + p.price, 0);
    const local = (G().extra ?? 400000);
    const legs = [];
    if (lh && !lh.includesRegional) {
      legs.push([origin, ap(first), '2027-02-09']);
      for (let i = 0; i < stops.length - 1; i++) legs.push([ap(stops[i].code), ap(stops[i + 1].code), stops[i].co]);
      legs.push([ap(last), origin, '2027-02-23']);
    }
    const codes = stops.map(s => s.code);
    const exp = [0, 1, 2, 3].map(k => Math.max(...codes.map(c => EXP[c] ? EXP[c][k] : 0)));
    const load = { hours: (LOAD[first] || [14])[0], tz: (LOAD[first] || [0, 0])[1], regionals: lh && lh.includesRegional ? stops.length - 1 : parts.filter(p => p.kind === 'regional').length, stops: lh ? lh.stops : null };
    return { spec, name: specName(spec), origin, ci, stops, parts, warns: [...new Set(warns)], risks: codes.filter(c => RISK[c]).map(c => `${stopName(c)}: ${RISK[c]}`), missing, flights, stays, total: flights + stays, local, grand: flights + stays + local, lo: flights + lo, hi: flights + hi,
      verify: legs.length ? FLM(legs) : (lh && lh.url), exp, tags: codes.flatMap(c => EXP[c] ? EXP[c][4] : []).slice(0, 4), load, region: asia ? 'asia' : spec.cities.length ? 'city' : 'karib' };
  }
  function stopName(c) { return CITIES[c] ? CITIES[c].name : BEACHES[c] ? BEACHES[c].name : (typeof EA_NAMES !== 'undefined' && EA_NAMES[c]) || c; }
  function specName(s) { return [...s.cities.map(stopName), ...s.beaches.map(stopName)].join(' + '); }
  function bestOrigin(spec, ci, opt) {
    const os = opt.origin === 'best' ? ['VIE', 'BUD'] : [opt.origin];
    const rs = os.map(o => build(spec, o, ci, opt)).filter(r => !r.missing).sort((a, b) => a.total - b.total);
    return rs[0] || build(spec, os[0], ci, opt);
  }
  function candidates(cities, beaches) {
    const out = [], cc = [[]];
    if (cities.includes('NYC')) cc.push(['NYC']);
    if (cities.includes('MIA')) cc.push(['MIA']);
    if (cities.includes('NYC') && cities.includes('MIA')) cc.push(['NYC', 'MIA']);
    beaches.forEach(b => { if (BEACHES[b].pairOnly) return; cc.forEach(c => { if (!(c.length && BEACHES[b].region !== 'karib')) out.push({ cities: c, beaches: [b] }); }); });
    PAIRS.forEach(p => { if (p.every(x => beaches.includes(x))) out.push({ cities: [], beaches: p }); });
    return out;
  }
  // Nyilvános API: a közös beállításokkal (window.G) áraz
  // Konkrét ajánlatok / becsült végösszegek más időszakokra (data6.js – OFFERS)
  function offerPrice(spec, period, ci) {
    const base = bestOrigin(spec, ci, gopt());
    const key = specKey(spec), O = (typeof OFFERS !== 'undefined' ? OFFERS : {})[key];
    const local = (G().extra ?? 400000);
    const off = O && O[period];
    if (off == null) return { ...base, missing: 'erre az időszakra nincs adat', period };
    const est = typeof off === 'number' ? off : off.estimate;
    if (est) {
      const total = est * 1e6;
      return { ...base, origin: 'BUD', period, parts: [], flights: null, stays: null, total, local, grand: total + local, lo: total, hi: total, concrete: false, missing: null,
        warns: [`Becsült végösszeg (${period === 'feb16' ? 'febr. 16. – márc. 2.' : period === 'jan' ? 'jan. 5–19.' : 'dec. 29. – jan. 12.'}): budapesti multi-city jegy + középkategóriás szállásmedián – tételes bontás és linkek csak a februári konkrét ajánlatoknál.`] };
    }
    const [d0, d1] = off.dates;
    let d = d0;
    const stops = off.stops.map(([code, nights], i) => { const st = { kind: CITIES[code] ? 'city' : 'beach', code, nights, ci: d }; d = addDays(d, nights); st.co = d; return st; });
    const first = stops[0].code, last = stops[stops.length - 1].code;
    const parts = [];
    parts.push({ kind: 'flight', label: `Budapest → ${stopName(first)} … ${stopName(last)} → Budapest`, sub: `${off.lh[1]} · hosszú távú nyitott jegy egyben`, price: off.lh[0], url: FLM([['BUD', ap(first), d0], [ap(last), 'BUD', d1]]), date: `${d0} / ${d1}` });
    off.reg.forEach(([f, t, dt, p, txt]) => { const s = stops.find(x => x.code === f); if (s) s.outDate = dt; parts.push({ kind: 'regional', label: `${stopName(f)} → ${stopName(t)}`, sub: txt, price: p, url: FLO(ap(f), ap(t), dt, true, 'CHEAPEST'), date: dt }); });
    stops.forEach((s, i) => {
      const [name, rating, price, place] = off.stays[i];
      s.places = [{ name: `${name}`, n: s.nights, ci: s.ci, co: s.co }];
      parts.push({ kind: 'stay', label: `${name} · ${s.nights} éj`, sub: `${rating} értékelés · konkrét ajánlat (${place})`, price, date: `${s.ci} → ${s.co}`,
        ex: [{ name, rating, pn: price / s.nights, url: BKS(name, place, s.ci, s.co) }], search: BKS(place, '', s.ci, s.co).replace('%2C%20&', '&') });
    });
    const flights = parts.filter(p => p.kind !== 'stay').reduce((a, p) => a + p.price, 0);
    const stays = parts.filter(p => p.kind === 'stay').reduce((a, p) => a + p.price, 0);
    const legs = [['BUD', ap(first), d0], ...stops.slice(0, -1).map((s, i) => [ap(s.code), ap(stops[i + 1].code), s.outDate || s.co]), [ap(last), 'BUD', d1]];
    const warns = [];
    if (ci !== 1) warns.push('Konkrét ajánlat (középkategóriás szállások) – a szállásszint-választó erre nem hat.');
    return { ...base, spec, origin: 'BUD', period, stops, parts, flights, stays, total: flights + stays, local, grand: flights + stays + local, lo: flights + stays, hi: flights + stays, concrete: true, missing: null,
      warns, tip: off.alt || '', verify: FLM(legs), dates: off.dates,
      load: { ...base.load, regionals: off.reg.length, stops: null } };
  }
  // Kelet-afrikai csomagok (data7.js – EA_OFFERS): konkrét februári ajánlatok + januári sávok
  function eaPrice(spec, period) {
    const key = specKey(spec), O = (typeof EA_OFFERS !== 'undefined' ? EA_OFFERS : {})[key];
    const local = (G().extra ?? 400000);
    const codes = [...new Set(spec.beaches)];
    const exp = [0, 1, 2, 3].map(k => Math.max(...codes.map(c => EXP[c] ? EXP[c][k] : 0)));
    const base = { spec, name: specName(spec), origin: 'VIE', ci: 1, region: 'africa', exp, tags: codes.flatMap(c => EXP[c] ? EXP[c][4] : []).slice(0, 4), risks: [...new Set(codes.filter(c => RISK[c]).map(c => RISK[c]))].map(r => '🔺 ' + r).map(r => r.replace('🔺 ', 'Kelet-Afrika: ')),
      load: { hours: (LOAD[codes[0]] || [12])[0], tz: (LOAD[codes[0]] || [0, 2])[1], regionals: 0, stops: 2 }, local, warns: [], parts: [], stops: [] };
    if (!O) return { ...base, missing: 'nincs adat', period };
    if (period === 'jan' && O.jan) {
      const [a, b] = O.jan.split('–').map(x => parseFloat(x.replace(',', '.')) * 1e6);
      const f = O.feb9;
      let d = '2027-01-06'; const stops = f.stops.map(([code, n]) => { const s0 = { code, nights: n, ci: d }; d = addDays(d, n); s0.co = d; return s0; });
      return { ...base, period, stops, total: (a + b) / 2, lo: a, hi: b, flights: null, stays: null, grand: (a + b) / 2 + local, missing: null, concrete: false, dates: ['2027-01-05', '2027-01-19'],
        warns: [`Januári becsült sáv: ${O.jan} M Ft (repjegy + szállás + szafari) – tételes bontás és linkek a febr. 9–23. időszaknál.`] };
    }
    if (period !== 'feb9' || !O.feb9) return { ...base, missing: 'erre az időszakra nincs adat', period };
    const f = O.feb9, parts = [];
    let d = f.start;
    const stops = f.stops.map(([code, n, stay]) => { const s0 = { kind: 'beach', code, nights: n, ci: d }; d = addDays(d, n); s0.co = d; s0.places = stay ? [{ name: stay.name, n, ci: s0.ci, co: s0.co }] : []; s0.stay = stay; return s0; });
    f.flights.forEach(([label, airline, p, url]) => parts.push({ kind: 'flight', label, sub: airline || 'repülőjegy, 3 fő', price: p, url, date: `${f.dates[0]} / ${f.dates[1]}` }));
    stops.forEach(s0 => { if (s0.stay) parts.push({ kind: 'stay', label: `${s0.stay.name} · ${s0.nights} éj`, sub: `${s0.stay.rating ? s0.stay.rating + ' értékelés · ' : ''}${s0.stay.place}`, price: s0.stay.price, date: `${s0.ci} → ${s0.co}`, ex: [], search: s0.stay.url }); });
    f.safari.forEach(([label, sub, lo, hi, url]) => parts.push({ kind: 'safari', label, sub: sub + (lo !== hi ? ` · sáv: ${ft(lo)} – ${ft(hi)}` : ''), price: (lo + hi) / 2, url, date: stops.find(x => /^SAF/.test(x.code)) ? `${stops.find(x => /^SAF/.test(x.code)).ci} → ${stops.find(x => /^SAF/.test(x.code)).co}` : f.dates[0] + ' / ' + f.dates[1], lo, hi }));
    const sum = k => parts.filter(p => k.includes(p.kind)).reduce((a, p) => a + p.price, 0);
    const flights = sum(['flight']), stays = sum(['stay', 'safari']);
    const sl = f.safari.reduce((a, x) => a + x[2], 0), sh = f.safari.reduce((a, x) => a + x[3], 0), smid = f.safari.reduce((a, x) => a + (x[2] + x[3]) / 2, 0);
    const total = flights + stays;
    const warns = f.safari.some(x => x[2] !== x[3]) ? ['A szafari ára tervezési sáv (közzétett tarifák alapján) – a középértékkel számolva.'] : [];
    return { ...base, period, stops, parts, flights, stays, total, lo: total - smid + sl, hi: total - smid + sh, grand: total + local, missing: null, concrete: true, dates: f.dates, warns, tip: f.alts.join('<br>'),
      verify: f.flights[0][3], load: { ...base.load, regionals: f.flights[0][0].split('→').length - 2 } };
  }
  const price = (spec, ci = (G().cat ?? 1), period = (G().period || 'feb9')) => spec.beaches.length && spec.beaches.every(b => BEACHES[b] && BEACHES[b].pkg) ? eaPrice(spec, period) : period === 'feb9' ? bestOrigin(spec, ci, gopt()) : offerPrice(spec, period, ci);
  const altPrice = (spec, period) => { if (spec.beaches.every(b => BEACHES[b] && BEACHES[b].pkg)) return null; const r = offerPrice(spec, period, G().cat ?? 1); return r.missing ? null : r; };
  const all = () => candidates(['NYC', 'MIA'], Object.keys(BEACHES)).map(s => price(s)).filter(r => !r.missing);
  const parseSpec = s => { const [c, b] = String(s).split('|'); return { cities: c ? c.split('.').filter(Boolean) : [], beaches: (b || '').split('.').filter(Boolean) }; };
  const specKey = s => s.cities.join('.') + '|' + s.beaches.join('.');

  // ── Útvonal-építő felület ──
  function render(main) {
    const st = Object.assign({ cities: ['NYC', 'MIA'], beaches: Object.keys(BEACHES), sel: null }, JSON.parse(localStorage.getItem('tb') || '{}'));
    if (st.sel && (!st.sel.beaches || !st.sel.beaches.length || !st.sel.beaches.every(b => BEACHES[b]) || !(st.sel.cities || []).every(c => CITIES[c]))) st.sel = null;
    if (st.sel && st.sel.beaches.length === 1 && BEACHES[st.sel.beaches[0]].pairOnly) st.sel = null;
    // A máshonnan (kezdőlap, összehasonlítás) kért útvonal mindig maradjon kiválasztva: a szűrőkbe is bekerül
    if (st.sel) { st.cities = [...new Set([...(st.cities || []), ...(st.sel.cities || [])])]; st.beaches = [...new Set([...(st.beaches || []), ...st.sel.beaches])]; }
    let focus = !!st.focus; delete st.focus;
    const save = () => localStorage.setItem('tb', JSON.stringify({ cities: st.cities, beaches: st.beaches, sel: st.sel }));
    save();
    main.innerHTML = `<div class="kicker">Útvonal-építő</div><h1>Rakjátok össze – az oldal beárazza</h1><p class="lede">Betöltöm az árazási modulokat…</p>`;
    load().then(() => draw()).catch(e => { main.innerHTML = `<div class="kicker">Útvonal-építő</div><h1>Az adatok nem tölthetők be</h1><p class="lede">Az oldalt helyi szerverről (Inditas.bat) vagy az élő linkről kell megnyitni. (${e.message})</p>`; });

    function draw() {
      const ci = G().cat ?? 1, o = gopt();
      const specs = candidates(st.cities, st.beaches);
      const res = specs.map(s => ({ s, r: [0, 1, 2].map(c => price(s, c)) }));
      const okRes = res.filter(x => !x.r[ci].missing).sort((a, b) => a.r[ci].total - b.r[ci].total);
      const miss = res.filter(x => x.r[ci].missing);
      if (!st.sel || !specs.some(s => specName(s) === specName(st.sel))) st.sel = okRes[0] ? okRes[0].s : null;
      const chip = (name, v, l, on) => `<button class="chip ${on ? 'on' : ''}" data-${name}="${v}">${l}</button>`;
      const P = window.App.money;
      const group = (title, list) => list.length ? `<tr><td colspan="5" class="grp">${title}</td></tr>` + list.map(x => {
        const r = x.r[ci], sel = st.sel && specName(st.sel) === specName(x.s);
        return `<tr class="tb-row ${sel ? 'sel' : ''}" data-pick='${JSON.stringify(x.s)}'><td><b>${specName(x.s)}</b>${r.warns.length ? ` <span class="unc" title="${r.warns.join(' · ').replace(/"/g, '')}">≈ ${r.warns.length}</span>` : ''}${r.risks.length ? ' <span class="risk" title="' + r.risks.join(' · ') + '">🔺</span>' : ''}<br><span class="sub">${r.stops.map(s => `${stopName(s.code)} ${s.nights} éj`).join(' → ')} · ${r.origin === 'VIE' ? 'Bécs' : 'Budapest'}</span></td>${x.r.map((rr, c) => `<td class="r ${c === ci ? 'selcol' : ''}">${rr.missing ? '–' : P(rr.total, true)}</td>`).join('')}<td class="r"><span class="sub">${P(r.flights, true)} repülés</span></td></tr>`;
      }).join('') : '';
      main.innerHTML = window.App.bar() + `
        <div class="kicker">Útvonal-építő</div>
        <h1>Rakjátok össze – az oldal beárazza</h1>
        <p class="lede">Válasszátok ki a városokat és a célokat: az oldal összerakja a reális útvonalakat, és darabonként beárazza őket. Az időszakot, az indulást, a szállásszintet és a városi szállásövezetet a fenti beállítássávban állíthatjátok. A „Febr. 16 – márc. 2.” időszak konkrét, kiválasztott ajánlatokat mutat; a „Febr. 9–23.” a moduláris mediánokból számol.</p>
        <div class="sec card helper">
          <div class="controls"><div class="ctl">Városok ${['NYC', 'MIA'].map(c => chip('tc', c, CITIES[c].name, st.cities.includes(c))).join('')}</div></div>
          <div class="controls"><div class="ctl" style="flex-wrap:wrap">Célok ${Object.entries(BEACHES).map(([k, b]) => chip('tbch', k, b.pairOnly ? b.name + ' (Sri Lankával)' : b.name, st.beaches.includes(k))).join('')}
            <button class="chip ghost" data-tball="karib">Karib mind</button><button class="chip ghost" data-tball="asia">Ázsia mind</button><button class="chip ghost" data-tball="africa">Kelet-Afrika mind</button></div></div>
        </div>
        <div class="sec">
          <div class="sec-h"><div><h2>${okRes.length} útvonal árazva</h2><p class="sub">Repjegy + szállás, ${window.App.unit()}. ≈ = bizonytalan ár · 🔺 = utazási kockázat. Kattints egy sorra.</p></div></div>
          <div class="card tbl-wrap"><table class="tb-tbl"><thead><tr><th>Útvonal</th>${CATN.map((n, i) => `<th class="r ${i === ci ? 'selcol' : ''}">${n}</th>`).join('')}<th class="r">ebből</th></tr></thead><tbody>
            ${group('Városokkal', okRes.filter(x => x.s.cities.length))}${group('Csak tengerpart', okRes.filter(x => !x.s.cities.length && !x.s.beaches.every(b => BEACHES[b].pkg)))}${group('Kelet-Afrika – szafari és tengerpart (🔺 malária)', okRes.filter(x => x.s.beaches.every(b => BEACHES[b].pkg)))}
          </tbody></table>
          ${miss.length ? `<p class="note">${miss.length} kombinációhoz hiányzik egy darab: ${miss.map(x => specName(x.s)).join(', ')}.</p>` : ''}</div>
        </div>
        <div class="sec" id="tbdetail">${st.sel ? detail(st.sel) : ''}</div>
        <details class="sec card"><summary style="cursor:pointer;font-weight:600">Ellenőrző lista a másik AI-nak (D kör – multi-city árak)</summary>
          <p class="sub" style="margin:8px 0">A legjobb 15 útvonal egyben vett jegyének lekérése – másold be neki.</p>
          <textarea class="tb-d" readonly>${dPrompt(okRes.slice(0, 15).map(x => x.r[ci]))}</textarea></details>`;
      const re = () => { save(); draw(); };
      window.App.bindBar(main, () => draw());
      main.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => { const c = b.dataset.tc; st.cities = st.cities.includes(c) ? st.cities.filter(x => x !== c) : [...st.cities, c]; re(); });
      main.querySelectorAll('[data-tbch]').forEach(b => b.onclick = () => { const c = b.dataset.tbch; st.beaches = st.beaches.includes(c) ? st.beaches.filter(x => x !== c) : [...st.beaches, c]; re(); });
      main.querySelectorAll('[data-tball]').forEach(b => b.onclick = () => { const g = Object.keys(BEACHES).filter(k => BEACHES[k].region === b.dataset.tball); const allOn = g.every(k => st.beaches.includes(k)); st.beaches = allOn ? st.beaches.filter(k => !g.includes(k)) : [...new Set([...st.beaches, ...g])]; re(); });
      main.querySelectorAll('.tb-row').forEach(tr => tr.onclick = () => { st.sel = JSON.parse(tr.dataset.pick); save(); draw(); document.getElementById('tbdetail').scrollIntoView({ behavior: 'smooth' }); });
      bindDetail();
      if (focus) { focus = false; setTimeout(() => { const el = document.getElementById('tbdetail'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); }, 60); }
    }

    function detail(spec) {
      const r = price(spec);
      const cityOpts = [[[], 'Nincs város'], [['NYC'], 'New York'], [['MIA'], 'Miami'], [['NYC', 'MIA'], 'New York + Miami']];
      const beachOpts = [...Object.keys(BEACHES).filter(k => !BEACHES[k].pairOnly).map(k => [[k], `${BEACHES[k].name}${BEACHES[k].sub ? ' (' + BEACHES[k].sub + ')' : ''}`]), ...PAIRS.map(p => [p, p.map(stopName).join(' + ')])];
      const asia = spec.beaches.some(b => BEACHES[b].region !== 'karib');
      const P = window.App.money;
      return `<div class="card tb-detail">
        <div class="sec-h" style="margin-bottom:6px"><div><div class="kicker">Kiválasztott útvonal</div><h2>${specName(spec)}</h2></div>
          <div class="tb-tot"><span>${CATN[G().cat ?? 1]} szállással · repjegy + szállás</span><b>${r.missing ? '–' : P(r.total)}</b><span>+ helyi költség ~${P(r.local, true)} → teljes ~${P(r.grand, true)}</span></div></div>
        <div class="controls"><div class="ctl" id="tbsc">Városok ${Object.keys(CITIES).map(c => `<button class="chip ${spec.cities.includes(c) ? 'on' : ''}" data-dc="${c}" ${asia ? 'disabled' : ''} aria-pressed="${spec.cities.includes(c)}">${spec.cities.includes(c) ? '✓ ' : '+ '}${CITIES[c].name}</button>`).join('')}${asia ? '<span class="sub">ehhez az úthoz nincs városi megálló</span>' : '<span class="sub">egy, mindkettő vagy egyik sem</span>'}</div>
          <div class="ctl">Tengerpart <select id="tbsb">${beachOpts.map(([v, l]) => `<option value='${JSON.stringify(v)}' ${JSON.stringify(v) === JSON.stringify(spec.beaches) ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
          <button class="btn" id="tbpick">Ezt választom → foglalási lépések</button></div>
        ${timeline(r)}
        ${r.missing ? `<div class="warn">Ehhez az úthoz a kiválasztott időszakban nincs adat (${r.missing}). <button class="btn ghost" id="tbper">Átváltás febr. 9–23.-ra</button></div>` : ''}
        <table class="tb-parts"><tbody>${partsRows(r)}
          <tr><td></td><td><b>Repülés összesen</b></td><td class="r"><b>${ft(r.flights)}</b></td></tr>
          <tr><td></td><td><b>Szállás összesen</b> <span class="sub">(medián éjszakai árral)</span></td><td class="r"><b>${ft(r.stays)}</b></td></tr>
          <tr><td></td><td><b>Becsült helyi költség</b> <span class="sub">(étkezés, helyi közlekedés, programok, biztosítás – durva becslés)</span></td><td class="r">~${ft(r.local)}</td></tr>
        </tbody></table>
        ${r.risks.length ? `<div class="riskbox"><b>🔺 Utazási szempontok</b><ul>${r.risks.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}
        ${r.warns.length ? `<div class="uncbox"><b>≈ Bizonytalan árelemek</b><ul>${r.warns.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}
        <p class="note">A darabok összege (becslés). Egyben vett multi-city jegyként más lehet: <a href="${r.verify}" target="_blank" rel="noopener">teljes útvonal egy keresésben →</a></p>
      </div>`;
    }
    function bindDetail() {
      const sc = main.querySelector('#tbsc'), sb = main.querySelector('#tbsb');
      if (!sc) return;
      const upd = (cityList) => {
        let beaches = JSON.parse(sb.value), cities = cityList || st.sel.cities || [];
        cities = Object.keys(CITIES).filter(c => cities.includes(c)); // mindig New York, majd Miami sorrendben
        if (beaches.some(b => BEACHES[b].region !== 'karib') || beaches.length >= 2) cities = [];
        st.sel = { cities, beaches }; save();
        document.getElementById('tbdetail').innerHTML = detail(st.sel); bindDetail();
        main.querySelectorAll('.tb-row').forEach(tr => tr.classList.toggle('sel', specName(JSON.parse(tr.dataset.pick)) === specName(st.sel)));
      };
      sb.onchange = () => upd();
      sc.querySelectorAll('[data-dc]').forEach(b => b.onclick = () => {
        const c = b.dataset.dc, cur = st.sel.cities || [];
        upd(cur.includes(c) ? cur.filter(x => x !== c) : [...cur, c]);
      });
      main.querySelector('#tbpick').onclick = () => window.App.selectTrip(st.sel);
      const tp = main.querySelector('#tbper'); if (tp) tp.onclick = () => { G().period = 'feb9'; localStorage.setItem('g', JSON.stringify(G())); draw(); };
    }
    function dPrompt(list) {
      const items = list.map(r => {
        const first = r.stops[0].code, last = r.stops[r.stops.length - 1].code;
        const legs = [r.origin, ...r.stops.map(s => ap(s.code).replace('.CITY', '')), r.origin];
        const dates = ['2027-02-09', ...r.stops.slice(0, -1).map(s => s.co), '2027-02-23'];
        return { part: 'D', route: legs.filter((x, i) => i === 0 || x !== legs[i - 1]).join('-'), dates: first === last ? ['2027-02-09', '2027-02-23'] : dates, estimate_huf: Math.round(r.flights) };
      });
      return `D kör – multi-city ellenőrzés. Ugyanazok a feltételek (2 felnőtt + 1 gyerek 3 év, economy, HUF, családbarát). Minden útvonalra az egyben vett multi-city jegy legolcsóbb családbarát ára kell, a megadott dátumokkal. JSON-séma: {"part":"D","route","dates","price_huf_total","airlines","stops_total","link","searched_at","note"}.\n\n` + JSON.stringify(items, null, 1);
    }
  }
  // Napi idővonal és tételsorok (a foglalási oldal is használja)
  function timeline(r) {
    if (!r.stops || !r.stops.length) return '';
    const rows = [];
    const oName = r.origin === 'VIE' ? 'Bécs' : 'Budapest';
    rows.push([r.dates ? r.dates[0] : '2027-02-09', `✈ ${oName} → ${stopName(r.stops[0].code)}`]);
    r.stops.forEach((s, i) => {
      if (/^SAF/.test(s.code)) rows.push([s.ci, `🦓 ${stopName(s.code)} – ${s.nights} éj (lodge, a szafari árában)`]);
      (s.places || []).forEach(p => rows.push([p.ci, `🛏 ${p.name} – ${p.n} éj`]));
      if (i < r.stops.length - 1 && stopName(s.code) !== stopName(r.stops[i + 1].code)) rows.push([s.outDate || s.co, `${r.region === 'africa' ? '➜' : '✈'} ${stopName(s.code)} → ${stopName(r.stops[i + 1].code)}`]);
    });
    rows.push([r.dates ? r.dates[1] : '2027-02-23', `✈ ${stopName(r.stops[r.stops.length - 1].code)} → ${oName}`]);
    return `<div class="tline">${rows.map(([d, t]) => `<div><span>${hu(d)}</span>${t}</div>`).join('')}</div>`;
  }
  function partsRows(r) {
    return r.parts.map(p => `<tr class="k-${p.kind}"><td><span class="tb-tag">${{ flight: 'Repülés', regional: 'Regionális', stay: 'Szállás', safari: 'Szafari' }[p.kind]}</span></td>
      <td><b>${p.label}</b><br><span class="sub">${p.sub}</span><br><span class="sub">${p.date.includes('→') ? p.date.split(' → ').map(hu).join(' → ') : p.date.includes('/') ? p.date.split(' / ').map(x => x.length > 5 ? hu(x) : hu('2027-' + x)).join(' / ') : hu(p.date)}</span>
      ${p.ex ? `<div class="tb-ex">${p.ex.map(e => `<a href="${e.url}" target="_blank" rel="noopener">${e.name}</a> <span class="sub">${e.rating} · ${ft(e.pn)}/éj</span>`).join('<br>')}${p.ex.length ? '<br>' : ''}<a class="sub" href="${p.search}" target="_blank" rel="noopener">Összes szállás ezekre a napokra →</a></div>` : ''}</td>
      <td class="r"><b>${ft(p.price)}</b>${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">jegykeresés →</a>` : ''}</td></tr>`).join('');
  }

  return { render, load, price, altPrice, all, parseSpec, specKey, specName, stopName, timeline, partsRows, BEACHES, CITIES, ZONES, CATN, ft, mft, loaded: () => !!D };
})();
