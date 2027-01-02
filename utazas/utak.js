/* Utak: főoldal (úti cél → párosítás), út oldala, összehasonlítás, kedvencek, foglalás. Adat: utak-adat.js + H3. */
window.Utak = (() => {
  const S = Object.assign({ c: 'costa-rica', d: 'cr', o: 'BUD', v: {}, tier: 1, pick: {}, alt: {}, budget: 2500000, fav: [], bk: {} }, (() => { try { return JSON.parse(localStorage.getItem('utak') || '{}'); } catch { return {}; } })());
  const save = () => localStorage.setItem('utak', JSON.stringify(S));
  if (!S.mv) { delete S.v['costa-rica-miamiBUD']; S.mv = 1; } // új alapváltozat: Miami a végén
  const V = H3.vars, combo = id => UT.combos.find(c => c.id === id), dest = id => UT.dests.find(d => d.id === id);
  if (!combo(S.c)) S.c = 'costa-rica';
  if (!combo(S.c).d[S.d]) S.d = Object.keys(combo(S.c).d)[0];
  if (!UT.origins[S.o]) S.o = 'BUD';
  const num = n => Math.round(n).toLocaleString('hu-HU'), ft = n => num(n) + ' Ft';
  const m = n => (n / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft';
  const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
  const hd = x => `${x.slice(5, 7) === '02' ? 'febr.' : 'márc.'} ${+x.slice(8)}.`;
  const durT = n => `${Math.floor(n / 60)} óra${n % 60 ? ` ${n % 60} perc` : ''}`;
  const honnan = o => ({ BUD: 'Budapestről', VIE: 'Bécsből', LON: 'London érintésével' })[o];
  const comboOf = v => UT.combos.find(c => Object.values(c.vars).some(l => l.includes(v)));
  const originOf = v => Object.entries(comboOf(v).vars).find(([, l]) => l.includes(v))[0];
  const orig = (c, o = S.o) => c.vars[o] ? o : 'BUD';
  const cur = (c, o = S.o) => { const k = orig(c, o), s = S.v[c.id + k]; return c.vars[k].includes(s) ? s : c.vars[k][0]; };
  const cheapest = (c, o) => c.def && c.def[o] || (c.vars[o] || []).slice().sort((a, b) => V[a].fl.tot - V[b].fl.tot)[0];

  // ── árnézet: all = összesen, oli = egy felnőtt + Oli jegyének fele, vagyis a teljes ár fele ──
  const view = () => window.G && G.view && G.view !== 'all' ? 'oli' : 'all';
  const VN = { all: 'Összesen', oli: 'Egy főre, Olival' };
  const VX = { all: 'hármótokra', oli: 'egy felnőttre, Oli költségének felével' };
  function adult(X) {
    if (X.fl.ad) return [X.fl.ad, 0];
    if (!X.fl.tickets) return [X.fl.tot / 3, 1];
    let ap = 0; const s = X.fl.tickets.reduce((n, t) => { if (!t[3]) ap = 1; return n + (t[3] || t[1] / 3); }, 0);
    return [s, ap];
  }
  const sh = n => view() === 'all' ? n : n / 2;

  function calc(v, t = S.tier, own = true) {
    const X = V[v], tt = Math.min(t, X.tiers.length - 1), alt = own && X.alt && S.alt[v];
    let list = X.stops.map((s, i) => ({ s, key: i })); if (alt) list.splice(X.alt.from, X.alt.cut, { s: X.alt.stop, key: 'alt' });
    const stops = list.map(({ s, key }) => {
      const def = (s.tm || [0, 1, 2])[tt] ?? tt, pk = own ? (S.pick[v] || {})[key] : null, i = pk != null && s.opts[pk] ? pk : Math.min(def, s.opts.length - 1);
      return { s, key, i, o: s.opts[i], n: nights(s.ci, s.co) };
    });
    const [a0, ap] = adult(X), fl = X.fl.tot + (alt ? X.alt.flAdd : 0), ad = a0 + (alt ? X.alt.ad || X.alt.flAdd / 3 : 0), stay = stops.reduce((n, x) => n + x.o.p, 0);
    const rng = X.other[tt], other = (rng[0] + rng[1]) * 500;
    const long = X.fl.legs.filter(l => l.dur), max = Math.max(...long.map(l => l.dur));
    return { v, X, tt, stops, fl, ad, ap, stay, other, rng, total: fl + stay + other, N: stops.reduce((n, x) => n + x.n, 0), max, st: Math.max(...X.fl.legs.map(l => l.st || 0)), stSum: X.fl.legs.reduce((n, l) => n + (l.st || 0), 0), air: long.reduce((n, l) => n + l.dur, 0), early: X.fl.legs.some(l => l.dep && +l.dep.slice(0, 2) < 7), beach: stops.filter(x => /beach|isl/.test(x.s.k)).reduce((n, x) => n + x.n, 0) };
  }
  const shown = r => sh(r.total);
  const all = () => UT.combos.map(c => ({ c, r: calc(cur(c)) }));
  const chkOf = X => X.chk || UT.chk;
  const fresh = X => { const age = (Date.now() - new Date(chkOf(X) + 'T12:00')) / 864e5; return `<span class="ut-fr ${age <= 7 ? 'ok' : ''}" title="${age <= 7 ? 'Egy hétnél frissebb repjegyár' : 'Egy hétnél régebbi repjegyár'}"><i></i>${chkOf(X).slice(5, 7) === '12' ? 'dec.' : chkOf(X).slice(5, 7) + '.'} ${+chkOf(X).slice(8)}-i ár</span>`; };
  const nev = s => s.s.n === 'Maldív-szigetek' ? s.o.g : s.s.n;
  const place = s => H3P[nev(s)] || {};
  const where = r => r.stops.filter(x => x.s.k !== 'tr').map(x => `${nev(x)} ${x.n}`).join(' · ');

  // ── kedvencek ──
  const favKey = (v, t = S.tier) => v + '~' + t, isFav = v => S.fav.some(k => k.split('~')[0] === v);
  const toggleFav = v => { S.fav = isFav(v) ? S.fav.filter(k => k.split('~')[0] !== v) : [...S.fav, favKey(v)]; save(); };
  const heart = (v, big) => `<button class="ut-h ${isFav(v) ? 'on' : ''}" data-fav="${v}" aria-pressed="${isFav(v)}" aria-label="${isFav(v) ? 'Levétel a közös listáról' : 'Mentés a közös listára'}">${isFav(v) ? '♥' : '♡'}${big ? `<span>${isFav(v) ? 'A listán' : 'Mentés'}</span>` : ''}</button>`;
  const clean = k => { const [v, t] = k.split('~'); return V[v] && comboOf(v) ? v + '~' + ([0, 1, 2].includes(+t) ? +t : 1) : null; };
  // üzenetek a közös listán: a linkben utaznak; egy ember egy úthoz egy mondatot ír, az újabb nyer, az üres törlést jelent
  S.uz = Array.isArray(S.uz) ? S.uz : []; S.nev = typeof S.nev === 'string' ? S.nev : '';
  const esc = t => String(t).replace(/[&<>"']/g, x => `&#${x.charCodeAt(0)};`);
  const putNote = (v, who, t, at) => {
    who = String(who).trim().slice(0, 20); t = String(t).trim().slice(0, 140); at = +at || 0; if (!V[v] || !comboOf(v) || !who) return;
    const o = S.uz.find(n => n[0] === v && n[1].toLowerCase() === who.toLowerCase());
    if (o) { if (at > o[3]) { o[2] = t; o[3] = at; } } else if (S.uz.length < 80) S.uz.push([v, who, t, at]);
  };
  const enc = a => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(a)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0))));
  function applyQuery(q) {
    const P = new URLSearchParams(q), f = P.get('lista'); if (!f) return false;
    try { const a = dec(P.get('uz') || 'W10'); if (Array.isArray(a)) a.slice(0, 80).forEach(n => { if (Array.isArray(n)) putNote(...n); }); } catch { /* sérült link: a lista üzenetek nélkül jön át */ }
    const had = S.fav.map(k => k.split('~')[0]); f.split(',').map(clean).filter(Boolean).forEach(k => { if (!had.includes(k.split('~')[0])) { S.fav.push(k); had.push(k.split('~')[0]); } });
    save(); return true;
  }
  const share = () => `${location.origin}${location.pathname}#/hasonlit?lista=${S.fav.join(',')}${(u => u.length ? '&uz=' + enc(u) : '')(S.uz.filter(n => isFav(n[0])))}`;
  function toast(t) { let e = document.getElementById('ut-toast'); if (!e) { e = document.createElement('div'); e.id = 'ut-toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2600); }
  async function send(url, title) {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); toast('A link a vágólapon van, küldheted'); } catch { prompt('Másold ki a linket:', url); }
  }

  // ── alsó sáv ──
  let lastTotal = null;
  function bar(r) {
    let e = document.getElementById('ut-bar'); if (!e) { e = document.createElement('div'); e.id = 'ut-bar'; e.dataset.nopp = ''; document.body.appendChild(e); }
    const now = shown(r), key = view(), df = lastTotal && lastTotal.key === key ? now - lastTotal.n : 0; lastTotal = { n: now, key };
    const c = comboOf(r.v);
    e.innerHTML = `<div class="ut-bn"><b>${c.name}</b><span>${honnan(originOf(r.v))} · ${r.X.dates}</span></div><div class="ut-bp"><b>${ft(now)}</b><span>${VN[key].toLowerCase()}</span>${Math.abs(df) >= 500 ? `<em class="${df > 0 ? 'up' : 'dn'}">${df > 0 ? '+' : '−'}${ft(Math.abs(df))}</em>` : ''}</div><a class="btn" href="#/foglal">Foglalás</a>`;
    e.hidden = false; document.body.classList.add('has-utbar');
  }
  function leave() { const e = document.getElementById('ut-bar'); if (e) e.hidden = true; document.body.classList.remove('has-utbar'); lastTotal = null; }

  // ── főoldal: hová → mivel együtt ──
  const foot = '<p class="ut-foot"><a href="#/archivum">Régi kutatások</a></p>';
  const opens = new Set(); let openFor = null;
  function render(main, id) { if (id && combo(id)) trip(main, id); else home(main); }
  // színvilág: a teljes oldal (menü, gombok, háttér) az aktuális úthoz igazodik
  const world = w => { const e = document.documentElement; if (w) e.dataset.w = w; else delete e.dataset.w; };
  const daysTo = X => { const [, h, n] = X.fl.legs[0].d.match(/(febr|márc)\D+(\d+)/); return Math.ceil((new Date(2027, h === 'febr' ? 1 : 2, +n) - Date.now()) / 864e5); };
  const left = X => { const n = daysTo(X); return n > 0 ? `még ${n} nap az indulásig` : ''; };
  function home(main) {
    leave(); world('home');
    const inD = UT.combos.filter(x => x.d[S.d]), O = ['BUD', 'VIE'], D = dest(S.d);
    const from = dd => { const b = UT.combos.filter(x => x.d[dd]).flatMap(x => O.map(k => calc(cur(x, k)))).sort((a, z) => a.total - z.total)[0]; return `${m(shown(b))}-tól, ${honnan(originOf(b.v))}`; };
    if (!main.querySelector('.ut-bg')) main.innerHTML = `<div class="ut ut-home" data-nopp data-uj><div class="ut-bg" aria-hidden="true">${UT.dests.map(x => `<i data-bg="${x.id}"></i>`).join('')}</div><div class="ut-w ut-stage"></div></div>`;
    const paint = b => { if (!b.style.backgroundImage) b.style.backgroundImage = `url('${IMG(dest(b.dataset.bg).img, innerWidth * Math.min(devicePixelRatio, 2) > 1500 ? 2200 : 1400)}')`; }, bgs = [...main.querySelectorAll('[data-bg]')];
    bgs.forEach(b => { if (b.dataset.bg === S.d) paint(b); b.classList.toggle('on', b.dataset.bg === S.d); });
    setTimeout(() => { bgs.forEach(paint); const b = main.querySelector('.ut-bg'); if (b) b.classList.add('kesz'); }, 600);
    const st = main.querySelector('.ut-stage'), sx = st.querySelector('.ut-ds') ? st.querySelector('.ut-ds').scrollLeft : 0;
    st.innerHTML = `<header><div class="kicker">2027. február · két hét · hármasban</div><h1>Hová menjünk?</h1></header>
      <div class="ut-ds">${UT.dests.map(x => `<button class="ut-d ${x.id === S.d ? 'on' : ''}" data-dest="${x.id}" aria-pressed="${x.id === S.d}"><span class="ut-di" style="background-image:url('${IMG(x.img, 160)}')"></span><b>${x.name}</b></button>`).join('')}</div>
      <div class="ut-name"><h2>${D.name}</h2><p>${D.tag}</p><p class="ut-from">${from(D.id)}</p></div>
      <a class="ut-jl" href="#/jarat"><span><b>Melyik járattal menjünk?</b>Hat lehetőség pontos időpontokkal és jegyárakkal →</span></a>
      <h3 class="ut-q">${inD.some(x => x.d[S.d] === 'Önmagában') ? 'Önmagában vagy valamivel együtt?' : 'Mivel együtt?'}</h3>
      <div class="ut-cs">${inD.map(x => { const rs = O.map(k => calc(cur(x, k))), lo = Math.min(...rs.map(r => r.total)); return `<a class="ut-c" href="#/ut/${x.id}"><b>${x.d[S.d]}</b><span class="ut-cw">${x.why}</span>${rs.map(r => `<span class="ut-cl ${r.total === lo ? 'lo' : ''}"><span>${honnan(originOf(r.v))}</span><em>${m(shown(r))}</em></span>`).join('')}</a>`; }).join('')}</div>
      <p class="note">Repjegy, szállás, étkezés és programok együtt, ${VX[view()]}. A bécsi kijutás nincs benne.</p>
      <p class="ut-vs2"><a href="#/melyik">Bangkok, Sri Lanka és Maldív, vagy Miami és Costa Rica? Nézzétek meg egymás mellett →</a></p>
      <p class="ut-vs2"><a href="#/merre">Miami után merre? Costa Rica, Samaná, Yucatán vagy Panama →</a></p>
      <p class="ut-mo"><span class="sub">További úti célok, novemberi árakkal, ellenőrizetlen járatokkal:</span> ${UT.more.map(x => `<a href="#/${x[1]}">${x[0]}</a>`).join(' · ')}</p>${foot}`;
    main.querySelectorAll('[data-dest]').forEach(b => b.onclick = () => { S.d = b.dataset.dest; save(); const y = scrollY; home(main); scrollTo({ top: y, behavior: 'instant' }); });
    const ds = main.querySelector('.ut-ds'), dn = ds.querySelector('.on'); ds.scrollLeft = sx; ds.scrollTo({ left: dn.offsetLeft - ds.offsetLeft - (ds.clientWidth - dn.offsetWidth) / 2, behavior: sx ? 'smooth' : 'instant' });
  }

  // Monteverdével vagy nélküle: éjszakasávok, két kártya
  function monte(vid) {
    const M = UT.monte, d = calc('mcr-mv').total - calc('mcr-ve').total;
    return `<section class="ut-sec"><h2>Mire megy el a 13 éjszaka?</h2><div class="ut-sv">${M.sav.map(([n, l, v]) => `<div class="${v && v === vid ? 'on' : ''}"><b>${n}</b><span>${l.map(x => `<i class="${x[2]}" style="flex:${x[1]}"><em>${x[1]}</em><small>${x[0]}</small></i>`).join('')}</span></div>`).join('')}</div>
      <h2 class="ut-h2">Monteverdével vagy nélküle?</h2><div class="ut-mi">${M.ut.map(([v, n, im, t, h, p]) => `<button data-var="${v}" class="${v === vid ? 'on' : ''}" aria-pressed="${v === vid}"><img src="${IMG(im, 800)}" alt="" loading="lazy"><span><b>${n}</b><em>${m(shown(calc(v)))}</em><small>${h} autózás · sofőrrel kb. ${num(sh(p) / 1000)} ezer Ft</small>${t}</span></button>`).join('')}</div>
      <p class="note">${Math.abs(d) < 60000 ? 'Árban szinte mindegy: ' : ''}Monteverdével a szállás olcsóbb, a sofőr drágább. A sofőrár egy helyi cég 2026-os árlistájából van (egy másik cég ára hasonló), adóval és gyereküléssel, az egész autóra. Ha végig sofőrrel mentek, a helyi költség inkább a becslés teteje lesz: számoljatok még kb. ${num(sh(100000) / 1000)} ezer Ft-tal.</p></section>`;
  }
  // Miami az elején vagy a végén, és a hat időpont
  function miami(vid) {
    const M = UT.miami, mn = Math.min(...M.ido.map(x => x[1])), mx = Math.max(...M.ido.map(x => x[1]));
    const url = x => FLM([['BUD', 'SJO', '2027-' + x[2]], ['MIA', 'BUD', '2027-' + x[3]]]);
    return `<section class="ut-sec"><h2>Miami az elején vagy a végén?</h2><div class="ut-mi kis">${M.ut.map(([w, n, im, t]) => { const v = w === 'mcr-ve' && vid === 'mcr-mv' ? vid : w, q = calc(v); return `<button data-var="${v}" class="${v === vid ? 'on' : ''}" aria-pressed="${v === vid}"><img src="${IMG(im, 800)}" alt="" loading="lazy"><span><b>${n}</b><em>${m(shown(q))}</em><small>${V[v].dates} · repjegy ${m(sh(q.fl))}</small>${t}</span></button>`; }).join('')}</div>
      <h3 class="ut-mh">Mikor olcsóbb a repjegy?</h3><p class="sub">Miami a végén, délelőtti indulással, ${VX[view()]}.</p>
      <div class="ut-md">${M.ido.map(x => `<a href="${url(x)}" target="_blank" rel="noopener" class="${x[1] === mn ? 'lo' : ''}"><b>${x[0]}</b><i><u style="width:${Math.round(x[1] / mx * 100)}%"></u></i><em>${m(sh(x[1]))}</em>${x[4] ? `<small>${x[4]}</small>` : ''}</a>`).join('')}</div>
      <p class="note">Dec. 28-i Booking-árak két jeggyel (a febr. 23-i induláshoz dec. 31-i): a hosszú utak egyben, a San José–Miami járat külön. A link a hosszú utakat nyitja meg.</p>
      <p class="note"><b>Londonból átszállás nélkül:</b> ${M.lon.map(x => `${x[0].toLowerCase().replace('costa rica', 'Costa Rica').replace('miami', 'Miami')}, ${x[1]}: ${m(sh(x[2]))}`).join('; ')}. Csak repjegy, a londoni kijutás és szállás nélkül. Ezeket a kutatásból vettük át, dec. 28-án a Bookingon nem találtuk meg újra.</p>
      <p class="note"><b>Bécsből</b> ugyanezekre a napokra 1,20 M Ft a repjegy hármótokra, de Newarkban csak 1 óra 37 perc jut az amerikai beléptetésre és a csomagokra. Olival ez kockázatos, ezért nem számoltunk vele.</p></section>`;
  }
  const MQ = { 'sri-lanka': 'orszag', 'costa-rica': 'orszag', 'bangkok-sri-lanka': 'varos', 'costa-rica-miami': 'varos', 'sri-lanka-maldiv': 'tenger', 'bangkok-sri-lanka-maldiv': 'tenger' };
  // ── egy út ──
  function trip(main, id) {
    world(combo(id).t); S.c = id; if (!combo(id).d[S.d]) S.d = Object.keys(combo(id).d)[0]; save();
    if (openFor !== id) { opens.clear(); openFor = id; }
    const c = combo(id), vid = cur(c), o = orig(c), r = calc(vid), X = r.X, T = H3T[c.t];
    const row = (k, name, sum, body) => `<details class="ut-r" data-row="${k}" ${opens.has(k) ? 'open' : ''}><summary><b>${name}</b><span>${sum}</span></summary><div class="ut-rb">${body}</div></details>`;
    const best = Object.keys(UT.origins).map(z => cheapest(c, z)).filter(Boolean).sort((a, z) => V[a].fl.tot - V[z].fl.tot)[0];
    const route = r.stops.filter(x => x.s.k !== 'tr').map(x => `<span><b>${nev(x)}</b> ${x.n} éj</span>`).join('<i>→</i>');

    const flight = `<div class="ut-sh"><span class="sub">A jelek a sávon: 14 óra (ideális felső határ) és 18 óra (Olival kizárt).</span>${fresh(X)}</div>
      <div class="h3-legs">${X.fl.legs.map(Harom.leg).join('')}</div>
      <div class="h3-tix">${(X.fl.tickets || [['Mind egy jegyben', X.fl.tot, X.fl.link]]).map(t => `<a class="h3-t" href="${t[2]()}" target="_blank" rel="noopener"><span>${t[0]} · Booking →</span><b>${ft(sh(t[1]))}</b></a>`).join('')}${X.alt && S.alt[vid] ? `<span class="h3-t ghost"><span>Papagayo miatt: Miami–Liberia a San José helyett</span><b>+${ft(sh(X.alt.flAdd))}</b></span>` : ''}</div>
      <p class="note">${X.fl.note}</p>`;
    const stays = `${seg('tier', X.tiers.map((n, i) => [i, n]), r.tt)}${X.alt ? `<label class="h3-tg"><input type="checkbox" id="utalt" ${S.alt[vid] ? 'checked' : ''}> ${X.alt.label}</label>${S.alt[vid] ? `<p class="note">${X.alt.note}</p>` : ''}` : ''}
      <div class="h3-stops">${r.stops.map((x, i) => stop(x, i, r)).join('')}</div>${X.note ? `<p class="note">${X.note}</p>` : ''}`;
    const days = `<div class="h3-map" id="h3map" role="img" aria-label="${c.name} útvonala térképen"></div>${c.t === 'mcr' ? '<p class="note">A térkép a Costa Rica-i megállókat mutatja, Miami innen három óra repülés észak felé.</p>' : ''}<div class="h3-days"><ol>${X.days.map(x => `<li class="${x[1]}"><b>${x[0]}</b><span>${x[2]}</span></li>`).join('')}</ol></div>
      ${T.video ? `<div class="h3-vid"><button class="h3-vp" data-yt="${T.video.id}" aria-label="Videó lejátszása: ${T.video.t}" style="background-image:url('https://i.ytimg.com/vi/${T.video.id}/hqdefault.jpg')"><span>▶</span></button><div class="h3-vt"><b>${T.video.t}</b><p>${T.video.x}</p><span class="sub">${T.video.who} · ${T.video.len} · ${T.video.lang} nyelvű · YouTube</span></div></div>` : ''}`;

    main.innerHTML = `<div class="h3 ut ut-trip" data-nopp data-uj style="--h3a:${T.a};--h3b:${T.b}">
      <div class="ut-hero"><img src="${IMG(T.hero || T.moments[0][0], 1800)}" alt=""><p class="ut-back"><a href="#/">← Összes út</a></p><div class="ut-ha">${heart(vid, 1)}<button class="ut-h" data-share><span>Küldés</span></button></div><div class="ut-ht"><span class="ut-hk">${[X.dates, left(X)].filter(Boolean).join(' · ')}</span><h1>${c.name}</h1><p>${T.promise}</p></div></div>
      <div class="ut-w">
      <div class="ut-pr card"><div><span class="sub">${honnan(o)}, ${X.dates}</span><b class="ut-big">${ft(shown(r))}</b><span class="sub">${VX[view()]}</span></div>
        <table class="az-sum"><tbody><tr><td>Repülőjegyek<small>egy felnőtt jegye Oli nélkül: ${r.ap ? 'kb. ' : ''}${ft(r.ad)}</small></td><td class="r">${ft(sh(r.fl))}</td></tr><tr><td>Szállás, ${r.N} éj</td><td class="r">${ft(sh(r.stay))}</td></tr><tr><td>Étkezés, közlekedés, programok (becslés)</td><td class="r">${ft(sh(r.other))}</td></tr></tbody></table>
        ${X.miss ? `<p class="note">${X.miss}</p>` : ''}</div>
      <p class="ut-rt">${route}</p>${/^costa/.test(c.id) ? '<p class="ut-crl"><a href="#/costarica">Milyen Costa Rica? Helyek, állatok, strandok képekkel →</a></p>' + (c.id === 'costa-rica-miami' ? '<p class="ut-crl"><a href="#/merre">Miami után más is jöhet: Samaná, Yucatán, Panama →</a></p>' : '') : ''}
      <div class="ut-mm">${(T.moments.length > 4 ? [...T.moments.slice(0, 3), T.moments[T.moments.length - 1]] : T.moments).map(x => `<figure><img src="${IMG(x[0], 800)}" alt="" loading="lazy"><figcaption><b>${x[1]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div>

      ${c.id === 'costa-rica-miami' && o === 'BUD' ? monte(vid) + miami(vid) : ''}
      <section class="ut-sec"><h2>Honnan mennyi?</h2>
        <div class="ut-or">${Object.keys(UT.origins).map(k => {
          const v = cheapest(c, k);
          if (!v) { const i = c.info && c.info[k]; return `<div class="ut-o no"><b>${UT.origins[k]}</b><span class="ut-op">${i ? ft(sh(i[1])) : 'nincs friss ár'}</span>${i ? `<span class="sub">csak repjegy, ${i[0]} · dec. 19-i ár, a budapesti kijutás nélkül</span>` : ''}</div>`; }
          const q = calc(v); return `<button class="ut-o ${k === o ? 'on' : ''}" data-or="${k}" aria-pressed="${k === o}"><b>${UT.origins[k]}${v === best ? '<i>legolcsóbb repjegy</i>' : ''}</b><span class="ut-op">${ft(sh(q.fl))}</span><span class="sub">repjegy, ${V[v].dates} · ${q.st ? `legfeljebb ${q.st} átszállás` : 'végig közvetlen'}</span><span class="sub">mindennel ${m(shown(q))}${UT.onote[k] ? ' · ' + UT.onote[k] : ''}</span></button>`; }).join('')}</div></section>

      <section class="ut-sec ut-rows">
        ${c.vars[o].length > 1 ? row('mas', c.id === 'costa-rica-miami' ? 'Más változatok' : 'Más időpontok', `${c.vars[o].length - 1} másik ${honnan(o)}`, `<div class="ut-vs">${c.vars[o].map(v => { const q = calc(v); return `<button class="h3-v ${v === vid ? 'on' : ''}" data-var="${v}" aria-pressed="${v === vid}"><b>${V[v].dates}</b><span>${V[v].lab && !V[v].lon ? V[v].lab + ' · ' : ''}${V[v].who}</span><span class="sub">repjegy ${ft(sh(q.fl))}${q.early ? ' · korai indulással' : ''}</span></button>`; }).join('')}</div>`) : ''}
        ${row('fl', 'Repülés', `${r.st ? `irányonként legfeljebb ${r.st} átszállás` : 'végig közvetlen'}, leghosszabb ${durT(r.max)}`, flight)}
        ${row('st', 'Szállás és helyek', `${r.stops.length} szállás, ${X.tiers[r.tt].toLowerCase()} · ${ft(sh(r.stay))}`, stays)}
        ${row('nap', 'Napról napra', T.video ? 'térkép, program, videó' : 'térkép és program', days)}
        ${row('tud', 'Jó tudni', X.warn ? 'beutazás, költségek, időjárás' : `${T.cons.length} dolog indulás előtt`, `${X.warn ? `<div class="warn">${X.warn}</div>` : ''}<ul class="ut-ul">${T.cons.map(x => `<li>${x}</li>`).join('')}</ul><p class="note">${X.sub}</p>`)}
      </section>

      ${c.id === 'costa-rica-miami' && o === 'BUD' ? `<section class="ut-sec"><h2>Olival ezt nyugodtan hagyjátok ki</h2><ul class="ut-ki">${UT.monte.ki.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul></section>` : ''}
      <section class="ut-sec"><h2>Mihez képest?</h2><div class="ut-k3">${near(c).map(x => `<a href="#/ut/${x.c.id}"><b>${x.c.name}</b><em>${m(shown(x.r))}</em><span class="sub">${honnan(originOf(x.r.v))} · leghosszabb repülés ${durT(x.r.max)}</span><span>${x.c.why}</span></a>`).join('')}</div>${MQ[c.id] ? `<p class="ut-vs2"><a href="#/melyik/${MQ[c.id]}">Bangkok, Sri Lanka és Maldív, vagy Miami és Costa Rica? Nézzétek meg egymás mellett →</a></p>` : ''}</section>
      <p class="note">Képek: Wikimedia Commons és Unsplash (${UT.photographers.join(', ')}).</p>${foot}</div></div>`;

    bind(main, r, c); bar(r);
    const map = () => Harom.drawMap(r, { id: c.t });
    main.querySelectorAll('[data-row]').forEach(d => d.addEventListener('toggle', () => { opens[d.open ? 'add' : 'delete'](d.dataset.row); if (d.dataset.row === 'nap' && d.open) map(); }));
  }
  const seg = (name, items, on) => `<div class="seg" role="group">${items.map(([k, n]) => `<button data-${name}="${k}" class="${String(k) === String(on) ? 'on' : ''}" aria-pressed="${String(k) === String(on)}">${n}</button>`).join('')}</div>`;
  // három másik út: előbb ugyanazzal az úti céllal, aztán a legolcsóbbak
  const near = c => { const same = x => Object.keys(x.c.d).some(k => c.d[k]) ? 0 : 1; return all().filter(x => x.c.id !== c.id).sort((a, b) => same(a) - same(b) || a.r.total - b.r.total).slice(0, 3).sort((a, b) => a.r.total - b.r.total); };
  const table = rows => `<div class="ut-tb"><div class="ut-tr hd"><span>Út</span><span>${VN[view()]}</span><span>Leghosszabb út</span><span>Éjszakák</span><span>Miben jobb?</span></div>${rows.map(({ c, r }) => { const ov = r.total - S.budget; return `<div class="ut-tr ${ov > 0 ? 'dim' : ''}"><span><a href="#/ut/${c.id}"><b>${c.name}</b></a><small>${honnan(originOf(r.v))} · ${r.X.dates}</small></span><span class="num"><b>${m(shown(r))}</b>${ov > 0 ? `<small>${m(ov)}-tal több</small>` : ''}</span><span>${durT(r.max)}<small>${r.stSum ? `összesen ${r.stSum} átszállás` : 'végig közvetlen'}</small></span><span>${where(r)}</span><span>${c.why}</span></div>`; }).join('')}</div>`;

  function stop(x, si, r) {
    const s = x.s, g = s.groups, gs = g ? x.o.g : null, list = s.opts.map((o, i) => ({ o, i })).filter(y => !g || y.o.g === gs), P = place(x), prev = si ? r.stops[si - 1].s.n : '_', tv = P.tv ? (P.tv[prev] || P.tv._) : '', big = s.k !== 'tr', nm = nev(x), im = P.imgs || [];
    const url = `https://www.booking.com/searchresults.hu.html?ss=${encodeURIComponent(x.o.n + ', ' + (gs === 'Resortsziget' ? 'Maldives' : gs ? gs + ', Maldives' : s.n))}&checkin=${s.ci}&checkout=${s.co}&group_adults=2&group_children=1&age=3&no_rooms=1&selected_currency=HUF`;
    x.url = s.nolink ? null : url;
    return `<div class="h3-st ${s.k} ${big ? 'big' : ''}"><div class="h3-pl">${big && im.length ? `<div class="h3-gal"><div class="h3-gt">${im.map(f => `<img src="${IMG(f, 900)}" alt="${nm}" loading="lazy" decoding="async">`).join('')}</div>${im.length > 1 ? `<div class="h3-gd">${im.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}</div>` : ''}
      <div class="h3-pt"><div class="h3-sth"><div><span class="h3-kd">${H3.kinds[s.k]} · ${x.n} éj</span><h3>${nm}</h3><span class="sub">${hd(s.ci)} – ${hd(s.co)}</span></div><b class="num">${ft(sh(x.o.p))}</b></div>
        ${P.lede && big ? `<p class="h3-lede">${P.lede}</p>` : ''}${big && P.hi ? `<ul class="h3-hi">${P.hi.map(h => `<li><span>${h[0]}</span>${h[1]}</li>`).join('')}</ul>` : ''}${P.oli && big ? `<p class="h3-oli"><b>Olinak:</b> ${P.oli}</p>` : ''}
        <div class="h3-meta">${P.air ? `<span>☀️ ${P.air} °C</span>` : ''}${P.sea ? `<span>🌊 víz ${P.sea} °C</span>` : ''}${tv ? `<span>🚗 ${tv}</span>` : ''}</div></div></div>
      ${g ? `<div class="h3-gs"><span class="sub">Melyik sziget?</span>${g.map(n => `<button class="chip ${n === gs ? 'on' : ''}" data-grp="${n}" data-key="${x.key}">${n}</button>`).join('')}</div>` : ''}
      <div class="h3-os">${list.map(({ o, i }) => `<button class="h3-o ${i === x.i ? 'on' : ''}" data-pick="${x.key}" data-i="${i}" aria-pressed="${i === x.i}"><b>${o.n}</b><span>${[o.r && o.r + '/10', o.x].filter(Boolean).join(' · ')}</span><em>${ft(sh(o.p))}</em></button>`).join('')}</div>
      ${s.nolink ? '' : `<a class="h3-bk" href="${url}" target="_blank" rel="noopener">${x.o.n} a Bookingon →</a>`}</div>`;
  }

  const redo = () => { save(); const y = scrollY; trip(document.getElementById('main'), S.c); scrollTo({ top: y, behavior: 'instant' }); };
  function common(root, again) {
    root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => { const v = b.dataset.fav, was = isFav(v); toggleFav(v); toast(was ? 'Levettük a közös listáról' : 'Felkerült a közös listára'); again(); });
  }
  function bind(main, r, c) {
    const $$ = (s, f) => main.querySelectorAll(s).forEach(f), k = orig(c);
    common(main, () => redo());
    $$('[data-or]', b => b.onclick = () => { S.o = b.dataset.or; S.v[c.id + S.o] = cheapest(c, S.o); redo(); });
    $$('[data-var]', b => b.onclick = () => { S.v[c.id + k] = b.dataset.var; redo(); });
    $$('[data-tier]', b => b.onclick = () => { S.tier = +b.dataset.tier; delete S.pick[r.v]; redo(); });
    $$('[data-pick]', b => b.onclick = () => { (S.pick[r.v] = S.pick[r.v] || {})[b.dataset.pick] = +b.dataset.i; redo(); });
    $$('[data-grp]', b => b.onclick = () => { const st = r.stops.find(x => String(x.key) === b.dataset.key), ids = st.s.opts.map((o, i) => ({ o, i })).filter(y => y.o.g === b.dataset.grp).sort((a, z) => a.o.p - z.o.p); (S.pick[r.v] = S.pick[r.v] || {})[b.dataset.key] = ids[Math.min(r.tt, ids.length - 1)].i; redo(); });
    $$('[data-share]', b => b.onclick = () => send(`${location.origin}${location.pathname}#/ut/${c.id}?honnan=${k}&valtozat=${r.v}&szint=${r.tt}`, c.name));
    $$('[data-yt]', b => b.onclick = () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.className = 'h3-vf'; b.replaceWith(f); });
    $$('.h3-gal', g => { const t = g.querySelector('.h3-gt'), ds = [...g.querySelectorAll('.h3-gd i')]; if (ds.length) t.addEventListener('scroll', () => { const i = Math.round(t.scrollLeft / t.clientWidth); ds.forEach((e, j) => e.classList.toggle('on', j === i)); }, { passive: true }); ds.forEach((e, i) => e.onclick = () => t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' })); });
    const al = main.querySelector('#utalt'); if (al) al.onchange = () => { S.alt[r.v] = al.checked ? 1 : 0; redo(); };
  }
  function applyTrip(id, q) {
    const p = new URLSearchParams(q), v = p.get('valtozat'), t = p.has('szint') ? +p.get('szint') : null; if (!v || !V[v] || !comboOf(v) || comboOf(v).id !== id) return;
    S.o = originOf(v); S.v[id + S.o] = v; if ([0, 1, 2].includes(t)) S.tier = t; save();
  }

  // ── összehasonlítás + közös lista ──
  function compare(main) {
    leave(); const list = all().sort((a, b) => a.r.total - b.r.total), favs = S.fav.map(k => k.split('~')).filter(k => V[k[0]] && comboOf(k[0])).map(([v, t]) => calc(v, +t));
    main.innerHTML = `<div class="ut" data-nopp data-uj><header class="ut-top"><h1>Összehasonlítás</h1></header>
      <section class="ut-sec first"><div class="ut-sh"><h2>Közös lista</h2>${favs.length ? '<button class="btn" id="utsend">Lista elküldése</button>' : ''}</div>
        ${favs.length ? `<p class="sub">Írjatok egy-egy mondatot az utakhoz, aztán küldjétek el a listát. Az új üzenetek mindig a linkkel jutnak át a másikhoz.</p><label class="ut-nv"><span>A neved</span><input id="utnev" maxlength="20" value="${esc(S.nev)}" autocomplete="off"></label><div class="ut-fs">${favs.map(r => { const c = comboOf(r.v), T = H3T[c.t]; return `<div class="ut-f"><button class="ut-fi" data-open="${r.v}" data-t="${r.tt}" aria-label="${c.name} megnyitása" style="background-image:url('${IMG(T.hero || T.moments[0][0], 600)}')"></button>${heart(r.v)}<b>${c.name}</b><span class="ut-cp">${m(shown(r))}</span>${left(r.X) ? `<span class="sub">${left(r.X)}</span>` : ''}${S.uz.filter(n => n[0] === r.v && n[2]).map(n => `<blockquote>„${esc(n[2])}”<cite>${esc(n[1])}</cite></blockquote>`).join('')}<form class="ut-uf" data-uz="${r.v}"><input maxlength="140" placeholder="${S.nev && S.uz.some(n => n[0] === r.v && n[2] && n[1].toLowerCase() === S.nev.toLowerCase()) ? 'Átírom az enyémet' : 'Miért ez?'}" aria-label="Üzenet ehhez: ${c.name}"><button class="btn">Mentés</button></form><dl><dt>Honnan</dt><dd>${honnan(originOf(r.v))}</dd><dt>Mikor</dt><dd>${r.X.dates}</dd><dt>Szállás</dt><dd>${r.X.tiers[r.tt].toLowerCase()}</dd><dt>Leghosszabb út</dt><dd>${durT(r.max)}</dd><dt>Éjszakák</dt><dd>${where(r)}</dd></dl><button class="btn ghost" data-open="${r.v}" data-t="${r.tt}">Megnézem</button></div>`; }).join('')}</div>` : '<p class="sub">Még üres. A szívecskével bármelyik utat ide mentheted, aztán egy linkkel átküldheted a listát.</p>'}</section>
      <section class="ut-sec"><div class="ut-sh"><h2>Minden út egymás mellett</h2><div class="seg" role="group">${['BUD', 'VIE'].map(k => `<button data-co="${k}" class="${(S.o === 'VIE' ? 'VIE' : 'BUD') === k ? 'on' : ''}">${honnan(k)}</button>`).join('')}</div></div><p class="sub">${VN[view()]}: ${VX[view()]}. Szállás: ${['kedvező', 'kényelmes', 'prémium'][S.tier]}.</p><label class="ut-bud"><span>Belefér ennyibe, hármunknak mindennel</span><input type="range" id="utb" min="1500000" max="4000000" step="50000" value="${S.budget}"><b id="utbv">${m(S.budget)}</b></label>${table(list)}</section>${foot}</div>`;
    common(main, () => compare(main));
    const nv = main.querySelector('#utnev'); if (nv) nv.onchange = () => { S.nev = nv.value.trim(); save(); };
    main.querySelectorAll('[data-uz]').forEach(f => f.onsubmit = e => {
      e.preventDefault(); const v = f.dataset.uz, t = f.querySelector('input').value; S.nev = nv.value.trim();
      if (!S.nev) { nv.focus(); toast('Előbb írd be a neved a lista tetején'); return; }
      if (!t.trim() && !S.uz.some(n => n[0] === v && n[2] && n[1].toLowerCase() === S.nev.toLowerCase())) return;
      putNote(v, S.nev, t, Date.now()); save(); const y = scrollY; compare(main); scrollTo({ top: y, behavior: 'instant' }); toast(t.trim() ? 'Mentve. Küldd el a listát, hogy a másik is lássa' : 'Az üzeneted törölve');
    });
    const sb = main.querySelector('#utsend'); if (sb) sb.onclick = () => send(share(), 'Közös utazási lista');
    main.querySelectorAll('[data-co]').forEach(b => b.onclick = () => { S.o = b.dataset.co; save(); compare(main); });
    const ub = main.querySelector('#utb'); ub.oninput = () => { main.querySelector('#utbv').textContent = m(+ub.value); }; ub.onchange = () => { S.budget = +ub.value; save(); const y = scrollY; compare(main); scrollTo({ top: y, behavior: 'instant' }); };
    main.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const v = b.dataset.open, c = comboOf(v); S.o = originOf(v); S.v[c.id + S.o] = v; S.tier = +b.dataset.t; save(); location.hash = '#/ut/' + c.id; });
  }

  // ── foglalás ──
  function booking(main) {
    leave(); world(combo(S.c).t); const c = combo(S.c), r = calc(cur(c)), X = r.X, done = S.bk[r.v] = S.bk[r.v] || {}, names = r.stops.map(x => (place(x).c || '')), has = k => names.includes(k), us = r.stops.some(x => /Miami/.test(x.s.n));
    r.stops.forEach((x, i) => stop(x, i, r));
    const it = (id, h, link, p) => `<div class="ut-bi ${done[id] ? 'done' : ''}"><label><input type="checkbox" data-bk="${id}" ${done[id] ? 'checked' : ''}><span>${h}</span></label>${p ? `<b class="num">${p}</b>` : ''}${link ? `<a href="${link}" target="_blank" rel="noopener">Booking →</a>` : ''}</div>`;
    const docs = ['Útlevél mindhármótoknak, az utazás után még legalább 6 hónapig érvényes', us && 'ESTA (USA) mindhármótoknak', X.lon && 'Brit ETA mindhármótoknak', r.v === 'cr-vie' && 'Kanadai eTA a hazaúthoz', has('lk') && 'Sri Lanka: elektronikus beutazási engedély', has('mv') && 'Maldív-szigetek: online utasnyilatkozat indulás előtt', has('th') && 'Thaiföld: online érkezési lap', has('vn') && 'Vietnám: vízumszabályok ellenőrzése'].filter(Boolean);
    const rest = ['Feladott poggyász és egymás melletti ülések', 'Reptéri transzferek és autó, gyereküléssel', has('mv') && 'Hajó a szigetre, a repülőhöz igazítva', 'Utasbiztosítás mindhármótokra', 'Utazásorvosi tanács 4–6 héttel indulás előtt'].filter(Boolean);
    const A = X.alt && S.alt[r.v];
    main.innerHTML = `<div class="ut" data-nopp data-uj><header class="ut-top"><div class="kicker">Foglalás</div><h1>${c.name}</h1><p class="lede">${honnan(originOf(r.v))}, ${X.dates} · ${m(shown(r))} ${VN[view()].toLowerCase()}</p><p><a class="btn ghost" href="#/ut/${c.id}">Vissza az úthoz</a></p></header>
      <section class="ut-sec first"><h2>1. Repülőjegyek</h2><p class="sub">Először ezeket, egy napon belül. A szállások dátuma ehhez igazodik.</p>${A ? '<div class="warn">A Papagayo-változathoz a Miami–San José jegy helyett Miami–Liberia retúrt keressetek ugyanezekre a napokra.</div>' : ''}${(X.fl.tickets || [['Repülőjegy, minden járat egyben', X.fl.tot, X.fl.link]]).map((t, i) => it('f' + i, t[0], t[2](), ft(sh(t[1])))).join('')}</section>
      <section class="ut-sec"><h2>2. Szállások</h2><p class="sub">Lehetőleg ingyenes lemondással.</p>${r.stops.map((x, i) => it('s' + i, `<b>${nev(x)}</b>, ${hd(x.s.ci)} – ${hd(x.s.co)}: ${x.o.n}`, x.url, ft(sh(x.o.p)))).join('')}${X.miss ? `<p class="note">${X.miss}</p>` : ''}</section>
      <section class="ut-sec"><h2>3. Papírok</h2><p class="sub">Az aktuális szabályt a hivatalos oldalon ellenőrizzétek.</p>${docs.map((t, i) => it('d' + i, t)).join('')}</section>
      <section class="ut-sec"><h2>4. Minden más</h2>${rest.map((t, i) => it('r' + i, t)).join('')}</section>${foot}</div>`;
    main.querySelectorAll('[data-bk]').forEach(b => b.onchange = () => { done[b.dataset.bk] = b.checked ? 1 : 0; save(); b.closest('.ut-bi').classList.toggle('done', b.checked); });
  }
  const help = { of: (id, o, v) => calc(v || cur(combo(id), o)), m, ft, sh, shown, durT, nev, honnan, save, send, toast, vx: () => VX[view()] };
  return { render, world, compare, booking, leave, applyQuery, applyTrip, calc, S, help };
})();
