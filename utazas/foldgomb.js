/* Földgömb fül: forgatható 3D térkép. Két nézet: úti célok (CHEAP lista) és többmegállós útvonalak (TripBuilder árakkal).
   A globe.gl és a textúra csak e fül megnyitásakor töltődik be. */
window.Foldgomb = (() => {
  const LIB = 'https://unpkg.com/globe.gl@2.46.2/dist/globe.gl.min.js';
  const TEX = 'https://unpkg.com/three-globe@2.41.12/example/img/';
  const HOME = { BUD: { name: 'Budapest', ll: [47.44, 19.26] }, VIE: { name: 'Bécs', ll: [48.11, 16.57] } };
  // Megállók koordinátái; minor: csak akkor látszik, ha a kiválasztott útvonal része
  const PT = {
    NYC: [40.7, -74.0], MIA: [25.79, -80.2], CUN: [20.63, -87.07], SJO: [9.9, -84.2], PUJ: [18.37, -68.84], CUR: [12.19, -68.96], AUA: [12.55, -70.05],
    BKK: [13.74, 100.55], BGI: [13.07, -59.6], UVF: [14.07, -60.95], CMB: [6.9, 80.2], MLE: [4.18, 73.5], MBA: [-4.3, 39.58], DIA1: [-4.3, 39.58], ZNZ: [-5.73, 39.3], ZNZS: [-5.73, 39.3],
    SAFK: [-3.2, 38.6], ARU: [-3.39, 36.68], SAFT: [-3.6, 35.8], NBOc: [-1.29, 36.82], SAFA: [-2.65, 37.26],
  };
  const MINOR = ['DIA1', 'SAFK', 'ARU', 'SAFT', 'NBOc', 'SAFA'];
  // ársávok (M Ft): az útvonalak drágábbak, ezért külön skálát kapnak
  const COLS = ['#5ad1a4', '#f2d45c', '#f79b4b', '#f0706e'], CUTS = { dest: [0.8, 1.2, 1.6], route: [1.7, 2.1, 2.6] };
  const col = m => { const i = CUTS[S.mode].findIndex(c => m < c); return COLS[i < 0 ? 3 : i]; };
  const faint = h => `rgba(${[1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(',')},0.5)`;
  const legend = () => { const f = v => v.toLocaleString('hu-HU', { minimumFractionDigits: 1 }), [a, b, c] = CUTS[S.mode]; return [`${f(a)} M alatt`, `${f(a)}–${f(b)} M`, `${f(b)}–${f(c)} M`, `${f(c)} M felett`].map((t, i) => `<span><i style="background:${COLS[i]}"></i>${t}</span>`).join(''); };
  const VIEWS = [['Európa', 40, 15, 1.9], ['Ázsia', 12, 88, 1.6], ['Afrika', 8, 38, 1.6], ['Amerika', 20, -85, 1.6]];
  const PER = [['feb9', 'Febr. 9–23.'], ['feb16', 'Febr. 16 – márc. 2.'], ['jan', 'Jan. 5–19.'], ['dec', 'Szilveszter']];
  const MAXB = 3.5;
  const S = Object.assign({ mode: 'dest', max: MAXB }, JSON.parse(localStorage.getItem('fgomb') || '{}'));
  const save = () => localStorage.setItem('fgomb', JSON.stringify(S));
  const TB = () => window.TripBuilder;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let globe = null, ro = null, main = null, sel = { dest: null, route: null }, pins = [], token = 0;

  const km = (a, b) => {
    const r = Math.PI / 180, h = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2;
    return Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) / 100) * 100;
  };
  const kmT = n => 'kb. ' + n.toLocaleString('hu-HU') + ' km';
  const short = m => m < 1 ? Math.round(m * 1000) + ' e' : m.toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M';
  const mil = n => App.money(n, true);

  // ── adatok ──
  const dests = () => Cheap.offers().filter(x => (!x.out || x.id === sel.dest) && (Cheap.real(x) / 1000 <= S.max || S.max >= MAXB || x.id === sel.dest)).sort((a, b) => Cheap.real(a) - Cheap.real(b));
  const keyOf = r => r.key || TB().specKey(r.spec);
  const routes = () => [...TB().all(), ...(G.period === 'feb9' || sel.route === 'harmas' ? [Harmas.route()] : [])].filter(r => S.max >= MAXB || r.total / 1e6 <= S.max || keyOf(r) === sel.route).sort((a, b) => a.total - b.total);
  // egymás utáni, azonos helyű megállók összevonva
  function stopsOf(r) {
    const o = [];
    r.stops.forEach(s => {
      const ll = PT[s.code]; if (!ll) return;
      const l = o[o.length - 1];
      if (l && l.ll[0] === ll[0] && l.ll[1] === ll[1]) l.nights += s.nights;
      else o.push({ code: s.code, name: (s.name || TB().stopName(s.code)).replace(' (érkezés)', ''), nights: s.nights, ll });
    });
    return o;
  }
  const originOf = r => HOME[r.origin] || HOME.BUD;

  function scene() {
    const arcs = [], P = [];
    const arc = (a, b, color, on, label) => arcs.push({ a, b, color, on, label });
    if (S.mode === 'dest') {
      const ds = dests();
      [...new Set(ds.map(x => x.o))].forEach(o => P.push({ home: 1, name: HOME[o].name, ll: HOME[o].ll }));
      ds.forEach(x => {
        const m = Cheap.real(x) / 1000, on = x.id === sel.dest;
        arc(HOME[x.o].ll, x.ll, col(m), on, `${x.name} · ${Cheap.eft(Cheap.real(x))}`);
        P.push({ id: x.id, name: x.name.replace(/ – .*/, m => /Muscat|Salalah/.test(m) ? m : ''), price: m, ll: x.ll, on });
      });
    } else {
      const list = routes(), cur = list.find(r => keyOf(r) === sel.route);
      const seen = new Set(), best = {};
      list.forEach(r => {
        const st = stopsOf(r), pts = [originOf(r).ll, ...st.map(s => s.ll), originOf(r).ll];
        if (r !== cur) pts.slice(1).forEach((p, i) => { const k = [pts[i], p].map(String).sort().join('|'); if (!seen.has(k)) { seen.add(k); arc(pts[i], p, '#9fc4d6', false, ''); } });
        st.forEach(s => { if (!MINOR.includes(s.code) && !(String(s.ll) in best)) best[String(s.ll)] = { name: s.name, ll: s.ll, price: r.total / 1e6, key: keyOf(r) }; });
      });
      const used = new Set();
      if (cur) {
        const o = originOf(cur), st = stopsOf(cur), c = col(cur.total / 1e6);
        const pts = [{ name: o.name, ll: o.ll }, ...st, { name: o.name, ll: o.ll }];
        pts.slice(1).forEach((p, i) => arc(pts[i].ll, p.ll, c, true, `${pts[i].name} → ${p.name}`));
        P.push({ home: 1, name: o.name, ll: o.ll });
        st.forEach((s, i) => { used.add(String(s.ll)); P.push({ stop: i + 1, name: s.name, nights: s.nights, ll: s.ll, on: 1, price: cur.total / 1e6 }); });
      } else [...new Set(list.map(r => r.origin))].forEach(o => HOME[o] && P.push({ home: 1, name: HOME[o].name, ll: HOME[o].ll }));
      Object.entries(best).forEach(([k, b]) => { if (!used.has(k)) P.push({ ...b, from: 1 }); });
    }
    return { arcs, P };
  }

  // ── jelölők: ami elfér, címkével; ami ütközne, pontként (nagyításra kibomlik) ──
  function pinEl(p) {
    const el = document.createElement('div'); el.className = 'fg-pin';
    const b = document.createElement(p.home || p.stop ? 'span' : 'button');
    b.className = 'fg-tag' + (p.on ? ' on' : '') + (p.home ? ' home' : '');
    if (p.price != null) b.style.setProperty('--c', col(p.price));
    const pr = p.stop ? `${p.nights} éj` : p.home ? '' : short(p.price) + (p.from ? '-tól' : '');
    b.innerHTML = `<i></i><span>${p.stop ? `<em>${p.stop}</em>` : ''}${p.name}${pr ? ` <b>${pr}</b>` : ''}</span>`;
    b.title = `${p.name} ${pr}`;
    if (!p.home && !p.stop) { b.setAttribute('aria-label', b.title); b.onclick = e => { e.stopPropagation(); S.mode === 'dest' ? pick(p.id) : pick(p.key); }; }
    el.appendChild(b); p.el = el; p.tag = b; p.w = (p.name.length + pr.length) * 7.2 + 34;
    return el;
  }
  let raf = 0;
  const declutter = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; layout(); }); };
  function layout() {
    if (!globe) return;
    const v = globe.pointOfView(), lim = 1 / (1 + v.altitude) + 0.02, r = Math.PI / 180, boxes = [];
    const rank = p => p.on ? 0 : p.home ? 1 : 2 + p.price;
    [...pins].sort((a, b) => rank(a) - rank(b)).forEach(p => {
      if (!p.tag) return;
      const c = Math.sin(v.lat * r) * Math.sin(p.ll[0] * r) + Math.cos(v.lat * r) * Math.cos(p.ll[0] * r) * Math.cos((p.ll[1] - v.lng) * r);
      const vis = c > lim;
      p.el.style.visibility = vis ? '' : 'hidden';
      if (!vis) return;
      const q = globe.getScreenCoords(p.ll[0], p.ll[1]); if (!q) return;
      const W = globe.width();
      if (q.x < 0 || q.x > W || q.y < 0 || q.y > globe.height()) { p.el.style.visibility = 'hidden'; return; }
      const mk = (left, dy) => left ? [q.x - p.w, q.y - 13 + dy, q.x + 12, q.y + 13 + dy] : [q.x - 12, q.y - 13 + dy, q.x + p.w, q.y + 13 + dy];
      const clash = o => boxes.some(k => o[0] < k[2] && o[2] > k[0] && o[1] < k[3] && o[3] > k[1]);
      const fits = l => l ? q.x - p.w > 4 : q.x + p.w < W - 4;
      // a kiválasztott megállók felirata mindig látszik: ha ütközne, másik oldalra vagy lejjebb/feljebb kerül
      const tries = (p.on ? [0, -27, 27, -54, 54] : [0]).flatMap(dy => [[false, dy], [true, dy]]).filter(t => fits(t[0]));
      const ok = tries.find(t => !clash(mk(...t))), hit = !ok && !p.on;
      const [left, dy] = ok || tries[0] || [q.x > W / 2, 0], box = mk(left, dy);
      p.tag.classList.toggle('left', left);
      p.tag.lastElementChild.style.transform = dy ? `translateY(${dy}px)` : '';
      p.tag.classList.toggle('dot', hit);
      boxes.push(hit ? [q.x - 7, q.y - 7, q.x + 7, q.y + 7] : box);
      p.el.style.zIndex = p.on ? 3 : hit ? 1 : 2;
    });
  }

  function draw() {
    if (!globe) return;
    const { arcs, P } = scene();
    pins = P;
    globe.arcsData(arcs).htmlElementsData(P);
    setTimeout(declutter, 60); setTimeout(declutter, 500);
  }

  // ── oldalsó panel ──
  const back = '<button class="btn ghost fg-back" data-fback>← Teljes lista</button>';
  function panel() {
    const box = main.querySelector('#fgpanel'); if (!box) return;
    if (S.mode === 'dest') {
      const x = sel.dest && Cheap.get(sel.dest);
      if (x) {
        box.innerHTML = `${back}<div class="fg-ph" ${Cheap.ph(x, 700)}></div><h2>${x.name}</h2><p class="sub">${HOME[x.o].name} → ${x.c} · ${Cheap.when(x)} · ${x.nEst ? 'kb. ' : ''}${x.n} éj · ${kmT(km(HOME[x.o].ll, x.ll))} légvonalban</p>
          <p class="fg-price"><b>${Cheap.eft(Cheap.real(x))}</b> <span class="sub">repjegy + szállás, 3 főre${x.plus ? ' ' + Cheap.plusT(x) : ''}</span></p>${Cheap.detail(x)}`;
      } else {
        const l = dests();
        box.innerHTML = `<h2>Úti célok ár szerint</h2><p class="sub">${l.length} hely · repjegy + szállás, 3 főre, 2027. február</p>
          <p><select id="fgorg" aria-label="Indulás">${[['best', 'Indulás: amelyik olcsóbb'], ['BUD', 'Indulás: Budapest'], ['VIE', 'Indulás: Bécs']].map(([v, t]) => `<option value="${v}" ${v === Cheap.org() ? 'selected' : ''}>${t}</option>`).join('')}</select></p>
          <div class="fg-list">${l.map(d => { const v = Cheap.real(d); return `<button data-fp="${d.id}"><i style="background:${col(v / 1000)}"></i><span>${d.name}<small>${d.o === 'VIE' ? 'Bécsből' : 'Budapestről'} · ${d.nEst ? 'kb. ' : ''}${d.n} éj</small></span><b>${Cheap.eft(v)}</b></button>`; }).join('') || '<p class="sub">Ebben a keretben nincs találat.</p>'}</div>`;
      }
    } else {
      const l = routes(), r = l.find(q => keyOf(q) === sel.route);
      const per = `<select id="fgper" aria-label="Időszak">${PER.map(([v, t]) => `<option value="${v}" ${v === G.period ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
      if (r) {
        const st = stopsOf(r), o = originOf(r), pts = [o.ll, ...st.map(s => s.ll), o.ll];
        const dist = pts.slice(1).reduce((n, p, i) => n + km(pts[i], p), 0);
        box.innerHTML = `${back}<h2>${r.name}</h2><p class="sub">${kmT(dist)} összesen, légvonalban</p>
          <p class="fg-price"><b>${App.money(r.total)}</b> <span class="sub">repjegy + szállás${G.pp ? '' : ', 3 főre'}<br>teljes, kiegészítő költséggel ~${mil(r.grand)}</span></p>
          <ol class="fg-stops"><li class="h"><b>${o.name}</b></li>${st.map(s => `<li><b>${s.name}</b><span>${s.nights} éj</span></li>`).join('')}<li class="h"><b>${o.name}</b></li></ol>
          ${r.parts.length ? `<table class="fg-parts"><tbody>${r.parts.map(p => `<tr><td>${{ flight: '✈', regional: '✈', stay: '🛏', safari: '🦓' }[p.kind] || ''} ${p.url || p.search ? `<a href="${p.url || p.search}" target="_blank" rel="noopener">${p.label}</a>` : p.label}</td><td class="r">${mil(p.price)}</td></tr>`).join('')}</tbody></table>` : '<p class="note">Erre az időszakra csak becsült végösszeg van, tételes árak nélkül.</p>'}
          ${r.risks.length ? `<p class="note">🔺 ${r.risks.join(' · ')}</p>` : ''}
          <div class="rc-act">${r.page ? `<a class="btn" href="${r.page}">Részletek és szállásválasztás</a>` : '<button class="btn ghost" id="fgdet">Részletek az építőben</button><button class="btn" id="fgpick">Ezt választom</button>'}</div>`;
        if (!r.page) {
        box.querySelector('#fgdet').onclick = () => App.toBuilder(r.spec);
        box.querySelector('#fgpick').onclick = () => App.selectTrip(r.spec);
        }
      } else {
        box.innerHTML = `<h2>Útvonalak ár szerint</h2><p class="sub">${l.length} útvonal · repjegy + szállás${G.pp ? ', 1 felnőttre' : ', 3 főre'}</p><p>${per}</p>
          <div class="fg-list">${l.map(q => `<button data-fp="${keyOf(q)}"><i style="background:${col(q.total / 1e6)}"></i><span>${q.name}<small>${originOf(q) === HOME.VIE ? 'Bécsből' : 'Budapestről'} · ${q.stops.reduce((n, s) => n + s.nights, 0)} éj</small></span><b>${App.money(q.total)}</b></button>`).join('') || '<p class="sub">Ebben a keretben nincs találat.</p>'}</div>`;
        box.querySelector('#fgper').onchange = e => { G.period = e.target.value; localStorage.setItem('g', JSON.stringify(G)); panel(); draw(); App.bottom(); };
      }
    }
    const og = box.querySelector('#fgorg'); if (og) og.onchange = () => { Cheap.setOrg(og.value); panel(); draw(); };
    box.querySelectorAll('[data-fp]').forEach(b => b.onclick = () => pick(b.dataset.fp));
    const bk = box.querySelector('[data-fback]'); if (bk) bk.onclick = () => pick(null);
    box.scrollTop = 0;
  }

  function fly(lat, lng, altitude) {
    if (!globe) return;
    globe.controls().autoRotate = false;
    const w = main.querySelector('#fgview').clientWidth;
    globe.pointOfView({ lat, lng, altitude: altitude * (w < 500 ? 1.35 : 1) }, still ? 0 : 1100);
  }
  function focus() {
    if (S.mode === 'dest' && sel.dest) { const x = Cheap.get(sel.dest); if (x) fly(x.ll[0] + (x.ll[0] < -20 ? 26 : x.ll[0] < 40 ? 8 : 0), x.ll[1] + (19 - x.ll[1]) * 0.22, 1.9); }
    if (S.mode === 'route' && sel.route) {
      const r = routes().find(q => keyOf(q) === sel.route); if (!r) return;
      const st = stopsOf(r), n = st.length, span = Math.max(...st.map(a => Math.max(...st.map(b => km(a.ll, b.ll)))));
      fly(st.reduce((s, p) => s + p.ll[0], 0) / n + 4, st.reduce((s, p) => s + p.ll[1], 0) / n, n === 1 ? 1.8 : span < 1200 ? 0.75 : 1.35);
    }
  }
  function pick(k) { sel[S.mode] = k; panel(); draw(); focus(); }

  function destroy() {
    token++;
    if (ro) { ro.disconnect(); ro = null; }
    if (globe) { const g = globe; globe = null; pins = []; try { g._destructor(); } catch (e) { /* már leállt */ } }
  }
  window.addEventListener('hashchange', () => { if (!location.hash.startsWith('#/foldgomb')) destroy(); });

  let libP = null;
  const lib = () => window.Globe ? Promise.resolve() : libP || (libP = new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = LIB; s.onload = ok;
    s.onerror = () => { libP = null; s.remove(); no(new Error('nem érhető el a térképmodul')); };
    document.head.appendChild(s);
  }));

  async function start() {
    const my = ++token, view = main.querySelector('#fgview'), msg = main.querySelector('#fgmsg');
    try {
      await lib();
      if (my !== token || !view.isConnected) return;
      const holder = view.querySelector('#fgcanvas');
      const g = new Globe(holder, { animateIn: false });
      globe = g;
      g.width(view.clientWidth).height(view.clientHeight).backgroundColor('rgba(0,0,0,0)')
        .globeImageUrl(TEX + 'earth-blue-marble.jpg').bumpImageUrl(TEX + 'earth-topology.png')
        .atmosphereColor('#8fd0e8').atmosphereAltitude(0.17)
        .arcStartLat(d => d.a[0]).arcStartLng(d => d.a[1]).arcEndLat(d => d.b[0]).arcEndLng(d => d.b[1])
        .arcColor(d => d.on ? d.color : faint(d.color)).arcStroke(d => d.on ? 0.7 : 0.22).arcAltitudeAutoScale(0.38)
        .arcDashLength(d => d.on && !still ? 0.45 : 1).arcDashGap(d => d.on && !still ? 0.12 : 0).arcDashAnimateTime(d => d.on && !still ? 2600 : 0)
        .arcLabel(d => d.label ? `<div class="fg-tip">${d.label}</div>` : '').arcsTransitionDuration(0)
        .htmlLat(d => d.ll[0]).htmlLng(d => d.ll[1]).htmlAltitude(0.004).htmlElement(pinEl).htmlTransitionDuration(0)
        .onGlobeReady(() => { if (msg) msg.hidden = true; declutter(); });
      g.renderer().setPixelRatio(Math.min(2, devicePixelRatio || 1));
      const c = g.controls(); c.autoRotate = !still; c.autoRotateSpeed = 0.35; c.minDistance = 125; c.maxDistance = 420;
      c.addEventListener('change', declutter);
      view.addEventListener('pointerdown', () => { c.autoRotate = false; }, { passive: true });
      g.pointOfView({ lat: 26, lng: 30, altitude: view.clientWidth < 500 ? 2.7 : 2.1 }, 0);
      ro = new ResizeObserver(() => { if (globe && view.clientWidth) { globe.width(view.clientWidth).height(view.clientHeight); declutter(); } });
      ro.observe(view);
      draw(); focus();
    } catch (e) {
      if (my === token && msg) { msg.hidden = false; msg.innerHTML = `A földgömb itt nem tudott betölteni (${e.message}).<br>A lista és az árak így is használhatók.`; }
    }
  }

  function render(m) {
    destroy(); main = m;
    const want = (location.hash.match(/^#\/foldgomb\/(\w+)/) || [])[1];
    if (want === 'harmas') { S.mode = 'route'; sel.route = want; }
    if (want && CHEAP.some(x => x.id === want)) { S.mode = 'dest'; sel.dest = want; }
    main.innerHTML = `
      <div class="kicker">Interaktív földgömb</div>
      <h1>Hová visz az út?</h1>
      <p class="lede">Forgassátok, nagyítsátok, és koppintsatok egy úti célra vagy útvonalra. A szín az árat jelzi.</p>
      <div class="controls fg-ctl">
        <div class="seg" role="group"><button data-fm="dest">Úti célok</button><button data-fm="route">Útvonalak több megállóval</button></div>
        <label class="ctl">Legfeljebb <input type="range" id="fgmax" min="0.5" max="${MAXB}" step="0.1" value="${S.max}"><b id="fgmaxv"></b></label>
      </div>
      <div class="fg-wrap">
        <div class="fg-view" id="fgview"><div id="fgcanvas"></div><div class="fg-msg" id="fgmsg">Betöltöm a földgömböt…</div>
          <div class="fg-jump">${VIEWS.map((v, i) => `<button data-fv="${i}">${v[0]}</button>`).join('')}</div>
          <div class="fg-zoom"><button data-fz="0.7" aria-label="Nagyítás">+</button><button data-fz="1.4" aria-label="Kicsinyítés">−</button></div>
          <div class="fg-leg" id="fgleg"></div>
        </div>
        <div class="fg-panel card" id="fgpanel"></div>
      </div>
      <p class="note">Az úti célok árai a „Mi a legolcsóbb?” fülről, az útvonalaké az útvonal-építőből jönnek, a közös beállításaitokkal; más dátumokkal és szállásszinttel számolnak, ezért ugyanarra a helyre eltérhetnek. Ahol nem fér el a felirat, csak egy pont látszik: nagyításkor kibomlik. Az ívek a megállókat kötik össze, nem a pontos repülési útvonalat és az átszállásokat mutatják.</p>`;
    const upd = () => {
      main.querySelector('#fgleg').innerHTML = legend();
      main.querySelectorAll('[data-fm]').forEach(b => b.classList.toggle('on', b.dataset.fm === S.mode));
      main.querySelector('#fgmaxv').textContent = S.max >= MAXB ? 'nincs korlát' : S.max.toLocaleString('hu-HU', { minimumFractionDigits: 1 }) + ' M Ft';
    };
    main.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { S.mode = b.dataset.fm; save(); upd(); panel(); draw(); focus(); });
    const mx = main.querySelector('#fgmax');
    mx.oninput = () => { S.max = +mx.value; upd(); };
    mx.onchange = () => { S.max = +mx.value; save(); upd(); sel[S.mode] = null; panel(); draw(); };
    main.querySelectorAll('[data-fv]').forEach(b => b.onclick = () => fly(...VIEWS[+b.dataset.fv].slice(1)));
    main.querySelectorAll('[data-fz]').forEach(b => b.onclick = () => { if (!globe) return; const v = globe.pointOfView(); globe.controls().autoRotate = false; globe.pointOfView({ altitude: Math.min(3, Math.max(0.3, v.altitude * +b.dataset.fz)) }, still ? 0 : 350); });
    upd(); panel(); start();
  }
  return { render };
})();
