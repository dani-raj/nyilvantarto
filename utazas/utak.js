/* Utak: főoldal (úti cél → párosítás → kész út), összehasonlítás, kedvencek, foglalás. Adat: utak-adat.js + H3. */
window.Utak = (() => {
  const S = Object.assign({ c: 'costa-rica', d: 'cr', o: 'BUD', v: {}, tier: 1, pick: {}, other: {}, alt: {}, budget: 2500000, fav: [], bk: {} }, (() => { try { return JSON.parse(localStorage.getItem('utak') || '{}'); } catch { return {}; } })());
  const save = () => localStorage.setItem('utak', JSON.stringify(S));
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
  const cheapest = (c, o) => (c.vars[o] || []).slice().sort((a, b) => V[a].fl.tot - V[b].fl.tot)[0];

  // ── árnézet: all = összesen, one = egy felnőtt Oli nélkül, oli = egy felnőtt + Oli jegyének fele ──
  const view = () => (window.G && G.view) || 'all';
  const VN = { all: 'Összesen', one: 'Egy főre', oli: 'Egy főre, Olival' };
  const VX = { all: 'hármótokra, Olival együtt', one: 'egy felnőtt jegye + a szállás és az egyéb költség fele', oli: 'egy felnőtt jegye + Oli jegyének fele + a szállás és az egyéb költség fele' };
  function adult(X) {
    if (X.fl.ad) return [X.fl.ad, 0];
    if (!X.fl.tickets) return [X.fl.tot / 3, 1];
    let ap = 0; const s = X.fl.tickets.reduce((n, t) => { if (!t[3]) ap = 1; return n + (t[3] || t[1] / 3); }, 0);
    return [s, ap];
  }
  const sh = n => view() === 'all' ? n : n / 2;                                   // szállás, egyéb
  const fv = (tot, ad) => view() === 'all' ? tot : view() === 'oli' ? tot / 2 : ad; // repjegy
  const kb = r => view() === 'one' && r.ap ? 'kb. ' : '';

  function calc(v, t = S.tier, own = true) {
    const X = V[v], tt = Math.min(t, X.tiers.length - 1), alt = own && X.alt && S.alt[v];
    let list = X.stops.map((s, i) => ({ s, key: i })); if (alt) list.splice(X.alt.from, X.alt.cut, { s: X.alt.stop, key: 'alt' });
    const stops = list.map(({ s, key }) => {
      const def = (s.tm || [0, 1, 2])[tt] ?? tt, pk = own ? (S.pick[v] || {})[key] : null, i = pk != null && s.opts[pk] ? pk : Math.min(def, s.opts.length - 1);
      return { s, key, i, o: s.opts[i], n: nights(s.ci, s.co) };
    });
    const [a0, ap] = adult(X), fl = X.fl.tot + (alt ? X.alt.flAdd : 0), ad = a0 + (alt ? X.alt.ad || X.alt.flAdd / 3 : 0), stay = stops.reduce((n, x) => n + x.o.p, 0);
    const rng = X.other[tt], other = own && S.other[v + tt] != null ? S.other[v + tt] : (rng[0] + rng[1]) * 500;
    const long = X.fl.legs.filter(l => l.dur), max = Math.max(...long.map(l => l.dur));
    return { v, X, tt, stops, fl, ad, ap, stay, other, rng, total: fl + stay + other, N: stops.reduce((n, x) => n + x.n, 0), max, st: Math.max(...X.fl.legs.map(l => l.st || 0)), stSum: X.fl.legs.reduce((n, l) => n + (l.st || 0), 0), air: long.reduce((n, l) => n + l.dur, 0), early: X.fl.legs.some(l => l.dep && +l.dep.slice(0, 2) < 7), beach: stops.filter(x => /beach|isl/.test(x.s.k)).reduce((n, x) => n + x.n, 0) };
  }
  const shown = r => fv(r.fl, r.ad) + sh(r.stay + r.other);
  const price = r => kb(r) + m(shown(r));
  const all = () => UT.combos.map(c => ({ c, r: calc(cur(c)) }));
  function tags(id, list) {
    const me = list.find(x => x.c.id === id), out = [], is = (f, best) => f(me.r) === best(...list.map(x => f(x.r)));
    if (is(r => r.total, Math.min)) out.push('legolcsóbb');
    if (is(r => r.max, Math.min)) out.push('legrövidebb repülés');
    if (is(r => r.beach, Math.max)) out.push('legtöbb strand');
    if (!me.r.early) out.push('nincs hajnali indulás');
    if (is(r => r.stops.length, Math.min)) out.push('legkevesebb költözés');
    return out;
  }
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
  function applyQuery(q) {
    const f = new URLSearchParams(q).get('lista'); if (!f) return false;
    const had = S.fav.map(k => k.split('~')[0]); f.split(',').map(clean).filter(Boolean).forEach(k => { if (!had.includes(k.split('~')[0])) { S.fav.push(k); had.push(k.split('~')[0]); } });
    save(); return true;
  }
  const share = () => `${location.origin}${location.pathname}#/hasonlit?lista=${S.fav.join(',')}`;
  function toast(t) { let e = document.getElementById('ut-toast'); if (!e) { e = document.createElement('div'); e.id = 'ut-toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2600); }
  async function send(url, title) {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); toast('A link a vágólapon van, küldheted'); } catch { prompt('Másold ki a linket:', url); }
  }

  // ── alsó sáv ──
  let lastTotal = null, lastV = null;
  function bar(r) {
    let e = document.getElementById('ut-bar'); if (!e) { e = document.createElement('div'); e.id = 'ut-bar'; e.dataset.nopp = ''; document.body.appendChild(e); }
    const now = shown(r), key = view(), df = lastTotal && lastTotal.key === key ? now - lastTotal.n : 0; lastTotal = { n: now, key };
    const c = comboOf(r.v);
    e.innerHTML = `<div class="ut-bn"><b>${c.name}</b><span>${honnan(originOf(r.v))} · ${r.X.dates}</span></div><div class="ut-bp"><b>${kb(r)}${ft(now)}</b><span>${VN[key].toLowerCase()}</span>${Math.abs(df) >= 500 ? `<em class="${df > 0 ? 'up' : 'dn'}">${df > 0 ? '+' : '−'}${ft(Math.abs(df))}</em>` : ''}</div><a class="btn" href="#/foglal">Foglalás</a>`;
    e.hidden = false; document.body.classList.add('has-utbar');
  }
  function leave() { const e = document.getElementById('ut-bar'); if (e) e.hidden = true; document.body.classList.remove('has-utbar'); lastTotal = null; }

  // ── főoldal ──
  function render(main, id) {
    if (id && combo(id)) { S.c = id; if (!combo(id).d[S.d]) S.d = Object.keys(combo(id).d)[0]; save(); }
    const c = combo(S.c), list = all(), vid = cur(c), o = orig(c), r = calc(vid), X = r.X, T = H3T[c.t], over = r.total - S.budget;
    const inD = UT.combos.filter(x => x.d[S.d]);
    const from = dd => { const cs = UT.combos.filter(x => x.d[dd]); return ['VIE', 'BUD'].map(k => { const b = cs.map(x => cheapest(x, k)).filter(Boolean).map(v => ({ v, X: V[v], a: adult(V[v]) })).sort((a, z) => a.X.fl.tot - z.X.fl.tot)[0]; return b && `${honnan(k)} ${view() === 'one' && b.a[1] ? 'kb. ' : ''}${m(fv(b.X.fl.tot, b.a[0]))}`; }).filter(Boolean); };
    const seg = (name, items, on) => `<div class="seg" role="group">${items.map(([k, n]) => `<button data-${name}="${k}" class="${String(k) === String(on) ? 'on' : ''}" aria-pressed="${String(k) === String(on)}">${n}</button>`).join('')}</div>`;

    main.innerHTML = `<div class="h3 ut" data-nopp data-uj style="--h3a:${T.a};--h3b:${T.b}">
      <header class="ut-top"><div class="kicker">2027. február · két hét · hármasban</div><h1>Hová menjünk?</h1></header>

      <div class="ut-ds">${UT.dests.map(x => { const fits = UT.combos.some(k => k.d[x.id] && calc(cur(k)).total <= S.budget); return `<button class="ut-d ${x.id === S.d ? 'on' : ''} ${fits ? '' : 'dim'}" data-dest="${x.id}" aria-pressed="${x.id === S.d}"><span class="ut-di" style="background-image:url('${IMG(x.img, 600)}')"></span><span class="ut-db"><b>${x.name}</b><span>${x.tag}</span><small>repjegy ${from(x.id).join('<br>')}</small></span></button>`; }).join('')}</div>
      <label class="ut-bud"><span>Belefér ennyibe, hármunknak mindennel</span><input type="range" id="utb" min="1500000" max="4000000" step="50000" value="${S.budget}"><b id="utbv">${m(S.budget)}</b></label>

      <h2 class="ut-q">${dest(S.d).name} – ${inD.some(x => x.d[S.d] === 'Önmagában') ? 'önmagában vagy valamivel együtt?' : 'mivel együtt?'}</h2>
      <div class="ut-cs">${inD.map(x => { const k = calc(cur(x)), ov = k.total - S.budget, tg = tags(x.id, list).slice(0, 2); return `<button class="ut-c ${x.id === c.id ? 'on' : ''} ${ov > 0 ? 'dim' : ''}" data-combo="${x.id}" aria-pressed="${x.id === c.id}"><b>${x.d[S.d]}</b><span class="ut-cp">${price(k)}</span><span class="sub">${honnan(orig(x))} · ${k.N} éj</span><span class="ut-tg">${tg.map(t => `<i>${t}</i>`).join('')}${ov > 0 ? `<i class="ov">${m(ov)}-tal a keret fölött</i>` : ''}</span></button>`; }).join('')}</div>
      ${S.d === 'mv' ? '<p class="note">A Maldív-szigetek csak Sri Lankával együtt szerepelnek, ahogy kértétek.</p>' : ''}

      <article id="ut-trip">
        <div class="ut-hero"><img src="${IMG(T.hero || T.moments[0][0], 1400)}" alt=""><div><h2>${c.name}</h2><p>${T.promise}</p></div><div class="ut-ha">${heart(vid, 1)}<button class="ut-h" data-share><span>Küldés</span></button></div></div>
        ${diff(r)}
        <div class="ut-pr card"><div><span class="sub">${VN[view()]}, mindennel</span><b class="ut-big">${kb(r)}${ft(shown(r))}</b><span class="sub">${VX[view()]}</span><span class="h3-verdict ${over <= 0 ? 'ok' : 'over'}">${over <= 0 ? `belefér, ${m(-over)} marad a keretből` : `${m(over)}-tal a keret fölött`}</span></div>
          <table class="az-sum"><tbody><tr><td><span class="h3-sw fl"></span>Repülőjegyek</td><td class="r">${kb(r)}${ft(fv(r.fl, r.ad))}</td></tr><tr><td><span class="h3-sw st"></span>Szállások, ${r.N} éj</td><td class="r">${ft(sh(r.stay))}</td></tr><tr><td><span class="h3-sw ot"></span>Étkezés, közlekedés, programok (becslés)</td><td class="r">${ft(sh(r.other))}</td></tr></tbody></table>
          ${X.miss ? `<p class="note">${X.miss}</p>` : ''}</div>

        <section class="ut-sec"><h2>Honnan mennyi?</h2><p class="sub">Koppintsatok egy városra, és az egész út átvált rá.</p>
          <div class="ut-or">${Object.keys(UT.origins).map(k => {
            const v = cheapest(c, k), best = ['BUD', 'VIE', 'LON'].map(z => cheapest(c, z)).filter(Boolean).sort((a, z) => V[a].fl.tot - V[z].fl.tot)[0];
            if (!v) { const i = c.info && c.info[k]; return `<div class="ut-o no"><b>${UT.origins[k]}</b><span class="ut-op">${i ? (view() === 'one' ? 'kb. ' : '') + ft(fv(i[1], i[1] / 3)) : 'nincs friss ár'}</span><span class="sub">${i ? `${i[0]} · dec. 19-i ár, a budapesti kijutás nélkül` : 'ezt az indulást még nem árazták be'}</span></div>`; }
            const q = calc(v); return `<button class="ut-o ${k === o ? 'on' : ''}" data-or="${k}" aria-pressed="${k === o}"><b>${UT.origins[k]}${v === best ? '<i>legolcsóbb</i>' : ''}</b><span class="ut-op">${kb(q)}${ft(fv(q.fl, q.ad))}</span><span class="sub">${V[v].dates} · ${q.st ? `irányonként legfeljebb ${q.st} átszállás` : 'végig közvetlen'}</span><span class="sub">mindennel ${price(q)}${UT.onote[k] ? ' · ' + UT.onote[k] : ''}</span></button>`; }).join('')}</div>
          <p class="note">A nagy szám a repülőjegy, ${VN[view()].toLowerCase()}.</p>
          ${c.vars[o].length > 1 ? `<h3 class="az-h3">Melyik időpont?</h3><div class="ut-vs">${c.vars[o].map(v => { const q = calc(v); return `<button class="h3-v ${v === vid ? 'on' : ''}" data-var="${v}" aria-pressed="${v === vid}"><b>${V[v].dates}</b><span>${V[v].lab && !V[v].lon ? V[v].lab + ' · ' : ''}${V[v].who}</span><span class="sub">repjegy ${kb(q)}${ft(fv(q.fl, q.ad))}${q.early ? ' · korai indulással' : ''}</span></button>`; }).join('')}</div>` : ''}
        </section>

        <section class="ut-sec"><h2>Mi vár ott?</h2><p class="h3-sub">${X.sub}</p>
          <div class="h3-mom">${T.moments.map(x => `<figure><img src="${IMG(x[0], 900)}" alt="" loading="lazy"><figcaption><b>${x[1]}</b><span>${x[2]}</span></figcaption></figure>`).join('')}</div>
          <div class="h3-route"><div class="h3-map" id="h3map" role="img" aria-label="${c.name} útvonala térképen"></div><ol class="h3-trail">${r.stops.map((x, i) => `<li class="${x.s.k}"><i>${i + 1}</i><div><b>${nev(x)}</b> <span class="sub">${x.n} éj</span><span>${(place(x).hi || []).slice(0, 2).map(h => h[0] + ' ' + h[1]).join(' · ')}</span></div></li>`).join('')}</ol></div>
          <div class="h3-cons"><b>Amit érdemes tudni</b><ul>${T.cons.map(x => `<li>${x}</li>`).join('')}</ul></div>
          ${X.warn ? `<div class="warn">${X.warn}</div>` : ''}
        </section>

        <section class="ut-sec"><div class="ut-sh"><h2>Így repültök</h2>${fresh(X)}</div><p class="sub">A sáv a repülés és az átszállás teljes ideje. A jelek: 14 óra (ideális felső határ) és 18 óra (Olival kizárt).</p>
          <div class="h3-legs card">${X.fl.legs.map(Harom.leg).join('')}</div>
          <div class="h3-tix">${(X.fl.tickets || [['Mind egy jegyben', X.fl.tot, X.fl.link, X.fl.ad]]).map(t => `<a class="h3-t" href="${t[2]()}" target="_blank" rel="noopener"><span>${t[0]} · Booking →</span><b>${view() === 'one' && !t[3] ? 'kb. ' : ''}${ft(fv(t[1], t[3] || t[1] / 3))}</b></a>`).join('')}
            ${X.alt && S.alt[vid] ? `<span class="h3-t ghost"><span>Papagayo miatt: Miami–Liberia a San José helyett</span><b>+${ft(fv(X.alt.flAdd, X.alt.ad || X.alt.flAdd / 3))}</b></span>` : ''}</div>
          <p class="note">${X.fl.note}</p>
          ${X.fl.alts ? `<p class="h3-alts"><span class="sub">Más időpontok ugyanerre:</span> ${X.fl.alts.map(a => `<span class="chip">${a[0]} · ${view() === 'one' ? 'kb. ' : ''}${m(fv(a[1], a[1] / 3))}</span>`).join(' ')}</p>` : ''}</section>

        <section class="ut-sec"><div class="ut-sh"><h2>Itt alszotok</h2>${seg('tier', X.tiers.map((n, i) => [i, n]), r.tt)}</div>
          ${X.alt ? `<label class="h3-tg"><input type="checkbox" id="utalt" ${S.alt[vid] ? 'checked' : ''}> ${X.alt.label}</label>${S.alt[vid] ? `<p class="note">${X.alt.note}</p>` : ''}` : ''}
          <div class="h3-stops">${r.stops.map((x, i) => stop(x, i, r)).join('')}</div>${X.note ? `<p class="note">${X.note}</p>` : ''}</section>

        <section class="ut-sec"><h2>Étkezés, közlekedés, programok</h2><label class="az-sl"><span>Becsült keret hármótokra <span class="sub">(jellemzően ${r.rng[0]}–${r.rng[1]} ezer Ft)</span></span><input type="range" id="uto" min="150000" max="1000000" step="10000" value="${r.other}"><b id="utov">${ft(r.other)}</b></label></section>

        <section class="ut-sec"><h2>Mihez képest?</h2><p class="sub">Ugyanazzal az úti céllal, plusz a két legolcsóbb másik út. ${VN[view()]}, mindennel.</p>${table(pickCmp(c, list), c.id)}</section>

        <details class="more h3-days"><summary>Napról napra</summary><ol>${X.days.map(x => `<li class="${x[1]}"><b>${x[0]}</b><span>${x[2]}</span></li>`).join('')}</ol></details>
        ${T.video ? `<details class="more"><summary>Videó: ${T.video.t}</summary><div class="h3-vid"><button class="h3-vp" data-yt="${T.video.id}" aria-label="Videó lejátszása: ${T.video.t}" style="background-image:url('https://i.ytimg.com/vi/${T.video.id}/hqdefault.jpg')"><span>▶</span></button><div class="h3-vt"><p>${T.video.x}</p><span class="sub">${T.video.who} · ${T.video.len} · ${T.video.lang} nyelvű · YouTube</span></div></div></details>` : ''}
        ${/^(cr|mcr)$/.test(c.t) ? `<details class="more" ${S.crx ? 'open' : ''} id="utcr"><summary>Minden Costa Rica-járat, Oli alvásideje, San José vagy Liberia</summary><p class="note">Ebben a részben minden ár hármótokra szól.</p>${Harom.crBlock(vid)}</details>` : ''}
      </article>

      <section class="ut-sec ut-more"><h2>További úti célok</h2><p class="sub">Ezekhez korábbi, november végi árak vannak, és a járatokat nem néztük át a 18 órás szabály szerint.</p><div>${UT.more.map(x => `<a class="chip" href="#/${x[1]}">${x[0]}</a>`).join('')}</div></section>
      <p class="note">A helyleírások és a hőfokok általános tájékoztatásul szolgálnak. Képek: Wikimedia Commons. A beállításaitok ezen az eszközön megmaradnak.</p></div>`;

    bind(main, r, c); bar(r); lastV = vid;
    const ds = main.querySelector('.ut-ds'), dn = ds.querySelector('.on'); ds.scrollLeft = dn.offsetLeft - ds.offsetLeft - (ds.clientWidth - dn.offsetWidth) / 2;
    Harom.drawMap(r, { id: c.t });
  }

  // „Mi változik?” – az előzőleg nézett úthoz képest
  function diff(r) {
    if (!lastV || lastV === r.v || !V[lastV]) return '';
    const p = calc(lastV), cn = x => comboOf(x).name, same = cn(p.v) === cn(r.v);
    const ns = q => { const o = {}; q.stops.filter(x => x.s.k !== 'tr').forEach(x => { o[nev(x)] = (o[nev(x)] || 0) + x.n; }); return o; }, a = ns(p), b = ns(r), out = [];
    const dp = shown(r) - shown(p); out.push(`<b>${dp > 0 ? '+' : '−'}${ft(Math.abs(dp))}</b>`);
    Object.keys({ ...a, ...b }).forEach(k => { const z = (b[k] || 0) - (a[k] || 0); if (z) out.push(a[k] ? (b[k] ? `${k} ${z > 0 ? '+' : '−'}${Math.abs(z)} éj` : `${k} kimarad`) : `új: ${k}, ${b[k]} éj`); });
    const da = Math.round((r.air - p.air) / 60); if (da) out.push(`${da > 0 ? '+' : '−'}${Math.abs(da)} óra úton összesen`);
    return `<div class="ut-df"><span>Mi változik? <small>${same ? `${honnan(originOf(p.v))}, ${p.X.dates}` : cn(p.v)} után</small></span>${out.map(x => `<i>${x}</i>`).join('')}</div>`;
  }
  const pickCmp = (c, list) => { const mine = list.filter(x => x.c.id === c.id || Object.keys(x.c.d).some(k => c.d[k])), rest = list.filter(x => !mine.includes(x)).sort((a, b) => a.r.total - b.r.total).slice(0, 2); return [...mine, ...rest].sort((a, b) => a.r.total - b.r.total); };
  const table = (rows, on) => `<div class="ut-tb"><div class="ut-tr hd"><span>Út</span><span>${VN[view()]}</span><span>Leghosszabb út</span><span>Éjszakák</span><span>Miben jobb?</span></div>${rows.map(({ c, r }) => `<div class="ut-tr ${c.id === on ? 'on' : ''}"><span><button data-combo="${c.id}"><b>${c.name}</b></button><small>${honnan(originOf(r.v))} · ${r.X.dates}</small></span><span class="num"><b>${price(r)}</b></span><span>${durT(r.max)}<small>${r.stSum ? `összesen ${r.stSum} átszállás` : 'végig közvetlen'}</small></span><span>${where(r)}</span><span>${c.why}</span></div>`).join('')}</div>`;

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

  const go = (id, to) => { S.c = id; save(); const h = '#/ut/' + id; if (location.hash !== h) history.pushState(null, '', h); redo(to); };
  const redo = to => {
    save(); const y = scrollY, main = document.getElementById('main'); render(main);
    if (to) { const e = document.getElementById(to); scrollTo({ top: y, behavior: 'instant' }); if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY - 64, behavior: 'smooth' }); } else scrollTo({ top: y, behavior: 'instant' });
  };
  function common(root, again) {
    root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => { const v = b.dataset.fav, was = isFav(v); toggleFav(v); toast(was ? 'Levettük a közös listáról' : 'Felkerült a közös listára'); again(); });
  }
  function bind(main, r, c) {
    const $$ = (s, f) => main.querySelectorAll(s).forEach(f), k = orig(c);
    common(main, () => redo());
    $$('[data-dest]', b => b.onclick = () => { const id = b.dataset.dest; if (id === S.d) return; S.d = id; go(combo(S.c).d[id] ? S.c : UT.combos.find(x => x.d[id]).id); });
    $$('[data-combo]', b => b.onclick = () => { const id = b.dataset.combo; if (!combo(id).d[S.d]) S.d = Object.keys(combo(id).d)[0]; go(id, 'ut-trip'); });
    $$('[data-or]', b => b.onclick = () => { S.o = b.dataset.or; S.v[c.id + S.o] = cheapest(c, S.o); redo(); });
    $$('#ut-trip [data-var]', b => b.onclick = () => { const v = b.dataset.var, cc = comboOf(v); if (!cc) return; S.o = originOf(v); S.v[cc.id + S.o] = v; if (cc.id !== c.id) go(cc.id, 'ut-trip'); else redo(); });
    $$('[data-tier]', b => b.onclick = () => { S.tier = +b.dataset.tier; delete S.pick[r.v]; redo(); });
    $$('[data-pick]', b => b.onclick = () => { (S.pick[r.v] = S.pick[r.v] || {})[b.dataset.pick] = +b.dataset.i; redo(); });
    $$('[data-grp]', b => b.onclick = () => { const st = r.stops.find(x => String(x.key) === b.dataset.key), ids = st.s.opts.map((o, i) => ({ o, i })).filter(y => y.o.g === b.dataset.grp).sort((a, z) => a.o.p - z.o.p); (S.pick[r.v] = S.pick[r.v] || {})[b.dataset.key] = ids[Math.min(r.tt, ids.length - 1)].i; redo(); });
    $$('[data-share]', b => b.onclick = () => send(`${location.origin}${location.pathname}#/ut/${c.id}?honnan=${k}&valtozat=${r.v}&szint=${r.tt}`, c.name));
    $$('[data-yt]', b => b.onclick = () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.className = 'h3-vf'; b.replaceWith(f); });
    $$('.h3-gal', g => { const t = g.querySelector('.h3-gt'), ds = [...g.querySelectorAll('.h3-gd i')]; if (ds.length) t.addEventListener('scroll', () => { const i = Math.round(t.scrollLeft / t.clientWidth); ds.forEach((e, j) => e.classList.toggle('on', j === i)); }, { passive: true }); ds.forEach((e, i) => e.onclick = () => t.scrollTo({ left: i * t.clientWidth, behavior: 'smooth' })); });
    const al = main.querySelector('#utalt'); if (al) al.onchange = () => { S.alt[r.v] = al.checked ? 1 : 0; redo(); };
    const cx = main.querySelector('#utcr'); if (cx) cx.addEventListener('toggle', e => { if (e.target === cx) { S.crx = cx.open ? 1 : 0; save(); } });
    [['utb', v => { S.budget = v; }, m], ['uto', v => { S.other[r.v + r.tt] = v; }, ft]].forEach(([id, set, f]) => { const e = main.querySelector('#' + id); e.oninput = () => { main.querySelector('#' + id + 'v').textContent = f(+e.value); }; e.onchange = () => { set(+e.value); redo(); }; });
  }
  function applyTrip(id, q) {
    const p = new URLSearchParams(q), v = p.get('valtozat'), t = +p.get('szint'); if (!v || !V[v] || !comboOf(v) || comboOf(v).id !== id) return;
    S.o = originOf(v); S.v[id + S.o] = v; if ([0, 1, 2].includes(t)) S.tier = t; save();
  }

  // ── összehasonlítás + közös lista ──
  function compare(main) {
    leave(); const list = all().sort((a, b) => a.r.total - b.r.total), favs = S.fav.map(k => k.split('~')).filter(k => V[k[0]] && comboOf(k[0])).map(([v, t]) => calc(v, +t));
    main.innerHTML = `<div class="ut" data-nopp data-uj><header class="ut-top"><h1>Összehasonlítás</h1></header>
      <section class="ut-sec first"><div class="ut-sh"><h2>Közös lista</h2>${favs.length ? '<button class="btn" id="utsend">Lista elküldése</button>' : ''}</div>
        ${favs.length ? `<p class="sub">Aki megnyitja a linket, ugyanezeket az utakat látja a saját listáján.</p><div class="ut-fs">${favs.map(r => { const c = comboOf(r.v), T = H3T[c.t]; return `<div class="ut-f"><button class="ut-fi" data-open="${r.v}" data-t="${r.tt}" aria-label="${c.name} megnyitása" style="background-image:url('${IMG(T.hero || T.moments[0][0], 600)}')"></button>${heart(r.v)}<b>${c.name}</b><span class="ut-cp">${price(r)}</span><dl><dt>Honnan</dt><dd>${honnan(originOf(r.v))}</dd><dt>Mikor</dt><dd>${r.X.dates}</dd><dt>Szállás</dt><dd>${r.X.tiers[r.tt].toLowerCase()}</dd><dt>Leghosszabb út</dt><dd>${durT(r.max)}</dd><dt>Éjszakák</dt><dd>${where(r)}</dd></dl><button class="btn ghost" data-open="${r.v}" data-t="${r.tt}">Megnézem</button></div>`; }).join('')}</div>` : '<p class="sub">Még üres. A szívecskével bármelyik utat ide mentheted, aztán egy linkkel átküldheted a listát.</p>'}</section>
      <section class="ut-sec"><div class="ut-sh"><h2>Minden út egymás mellett</h2><div class="seg" role="group">${['BUD', 'VIE'].map(k => `<button data-co="${k}" class="${(S.o === 'VIE' ? 'VIE' : 'BUD') === k ? 'on' : ''}">${honnan(k)}</button>`).join('')}</div></div><p class="sub">${VN[view()]}: ${VX[view()]}. Szállás: ${['kedvező', 'kényelmes', 'prémium'][S.tier]}.</p>${table(list)}</section></div>`;
    common(main, () => compare(main));
    const sb = main.querySelector('#utsend'); if (sb) sb.onclick = () => send(share(), 'Közös utazási lista');
    main.querySelectorAll('[data-co]').forEach(b => b.onclick = () => { S.o = b.dataset.co; save(); compare(main); });
    main.querySelectorAll('[data-combo]').forEach(b => b.onclick = () => { location.hash = '#/ut/' + b.dataset.combo; });
    main.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { const v = b.dataset.open, c = comboOf(v); S.o = originOf(v); S.v[c.id + S.o] = v; S.tier = +b.dataset.t; save(); location.hash = '#/ut/' + c.id; });
  }

  // ── foglalás ──
  function booking(main) {
    leave(); const c = combo(S.c), r = calc(cur(c)), X = r.X, done = S.bk[r.v] = S.bk[r.v] || {}, names = r.stops.map(x => (place(x).c || '')), has = k => names.includes(k), us = r.stops.some(x => /Miami/.test(x.s.n));
    r.stops.forEach((x, i) => stop(x, i, r));
    const it = (id, h, link, p) => `<div class="ut-bi ${done[id] ? 'done' : ''}"><label><input type="checkbox" data-bk="${id}" ${done[id] ? 'checked' : ''}><span>${h}</span></label>${p ? `<b class="num">${p}</b>` : ''}${link ? `<a href="${link}" target="_blank" rel="noopener">Booking →</a>` : ''}</div>`;
    const docs = ['Útlevél mindhármótoknak, az utazás után még legalább 6 hónapig érvényes', us && 'ESTA (USA) mindhármótoknak', X.lon && 'Brit ETA mindhármótoknak', r.v === 'cr-vie' && 'Kanadai eTA a hazaúthoz', has('lk') && 'Sri Lanka: elektronikus beutazási engedély', has('mv') && 'Maldív-szigetek: online utasnyilatkozat indulás előtt', has('th') && 'Thaiföld: online érkezési lap', has('vn') && 'Vietnám: vízumszabályok ellenőrzése'].filter(Boolean);
    const rest = ['Feladott poggyász és egymás melletti ülések', 'Reptéri transzferek és autó, gyereküléssel', has('mv') && 'Hajó a szigetre, a repülőhöz igazítva', 'Utasbiztosítás mindhármótokra', 'Utazásorvosi tanács 4–6 héttel indulás előtt'].filter(Boolean);
    const A = X.alt && S.alt[r.v];
    main.innerHTML = `<div class="ut" data-nopp data-uj><header class="ut-top"><div class="kicker">Foglalás</div><h1>${c.name}</h1><p class="lede">${honnan(originOf(r.v))}, ${X.dates} · ${price(r)} ${VN[view()].toLowerCase()}</p><p><a class="btn ghost" href="#/ut/${c.id}">Vissza az úthoz</a></p></header>
      <section class="ut-sec first"><h2>1. Repülőjegyek</h2><p class="sub">Először ezeket, egy napon belül. A szállások dátuma ehhez igazodik.</p>${A ? '<div class="warn">A Papagayo-változathoz a Miami–San José jegy helyett Miami–Liberia retúrt keressetek ugyanezekre a napokra.</div>' : ''}${(X.fl.tickets || [['Repülőjegy, minden járat egyben', X.fl.tot, X.fl.link, X.fl.ad]]).map((t, i) => it('f' + i, t[0], t[2](), (view() === 'one' && !t[3] ? 'kb. ' : '') + ft(fv(t[1], t[3] || t[1] / 3)))).join('')}</section>
      <section class="ut-sec"><h2>2. Szállások</h2><p class="sub">Lehetőleg ingyenes lemondással.</p>${r.stops.map((x, i) => it('s' + i, `<b>${nev(x)}</b>, ${hd(x.s.ci)} – ${hd(x.s.co)}: ${x.o.n}`, x.url, ft(sh(x.o.p)))).join('')}${X.miss ? `<p class="note">${X.miss}</p>` : ''}</section>
      <section class="ut-sec"><h2>3. Papírok</h2><p class="sub">Az aktuális szabályt a hivatalos oldalon ellenőrizzétek.</p>${docs.map((t, i) => it('d' + i, t)).join('')}</section>
      <section class="ut-sec"><h2>4. Minden más</h2>${rest.map((t, i) => it('r' + i, t)).join('')}</section></div>`;
    main.querySelectorAll('[data-bk]').forEach(b => b.onchange = () => { done[b.dataset.bk] = b.checked ? 1 : 0; save(); b.closest('.ut-bi').classList.toggle('done', b.checked); });
  }
  return { render, compare, booking, leave, applyQuery, applyTrip, calc, S };
})();
