/* Téli családi utazás – alkalmazás */
(() => {
  const $ = s => document.querySelector(s);
  const main = $('#main');
  const tip = $('#tip');
  const TIER_COL = ['var(--t0)', 'var(--t1)', 'var(--t2)'];
  const destById = Object.fromEntries(DESTS.map(d => [d.id, d]));
  const priceById = Object.fromEntries(PRICE_SINGLE.map(p => [p.id, p]));

  // ── formázás ──
  const dec = (n, d = 1) => n.toLocaleString('hu-HU', { minimumFractionDigits: d, maximumFractionDigits: d });
  const M = n => (n == null ? '–' : dec(n, Number.isInteger(n * 10) ? 1 : 2) + ' M');
  const Ft = n => (typeof n === 'string' ? n + (n.match(/M|Ft/) ? '' : '') : n.toLocaleString('hu-HU').replace(/ /g, ' ') + ' Ft');
  const eFt = n => n.toLocaleString('hu-HU').replace(/ /g, ' ') + ' e';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const abc = arr => arr ? `<div class="abc">${arr.map((v, i) => `<span><i>${CATS[i].short} · ${CATS[i].label}</i>${M(v)}</span>`).join('')}</div>` : '';

  // ── állapot (megmarad újratöltéskor) ──
  const state = Object.assign({ period: 'feb', cat: 1, set: 'all', splitCat: 1, budget: 3.0 },
    JSON.parse(localStorage.getItem('trip-state') || '{}'));
  const save = () => localStorage.setItem('trip-state', JSON.stringify(state));

  // ── tooltip ──
  function showTip(html, e) {
    tip.innerHTML = html; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  const hideTip = () => { tip.hidden = true; };
  function bindTips(root, getHtml) {
    root.querySelectorAll('[data-tip]').forEach(el => {
      el.addEventListener('mousemove', e => showTip(getHtml(el.dataset.tip), e));
      el.addEventListener('mouseleave', hideTip);
      el.addEventListener('touchstart', e => { const t = e.touches[0]; showTip(getHtml(el.dataset.tip), { clientX: t.clientX, clientY: t.clientY }); clearTimeout(el._tt); el._tt = setTimeout(hideTip, 2500); }, { passive: true });
    });
  }

  // ── navigáció ──
  const rerender = () => route();
  const PAGES = [
    { id: '', name: 'Utak', fn: () => Utak.render(main), main: true, uj: true },
    { id: 'ut', name: 'Utak', fn: id => Utak.render(main, id), uj: true },
    { id: 'jarat', name: 'Repülőjáratok', fn: () => Jaratok.render(main), main: true, uj: true },
    { id: 'costarica', name: 'Costa Rica', fn: () => CostaRica.render(main), main: true, uj: true },
    { id: 'merre', name: 'Miami után merre?', fn: id => Merre.render(main, id), main: true, uj: true },
    { id: 'melyik', name: 'Melyik út legyen?', fn: id => Melyik.render(main, id), main: true, uj: true },
    { id: 'hasonlit', name: 'Összehasonlítás', fn: () => Utak.compare(main), main: true, uj: true },
    { id: 'foglal', name: 'Foglalás', fn: () => Utak.booking(main), main: true, uj: true },
    { id: 'archivum', name: 'Régi kutatások', fn: viewArchive, uj: true },
    { id: 'ajanlasok', name: 'Korábbi ajánlások', fn: () => App.home(main, rerender), needs: true, hatter: true },
    { id: 'harom', name: 'Három út, egy döntés', fn: () => Harom.render(main), hatter: true },
    { id: 'negyes', name: 'Négy út egymás mellett', fn: () => Negyes.render(main), hatter: true },
    { id: 'azsia', name: 'Bangkok, Sri Lanka, Maldív', fn: () => Azsia.render(main), hatter: true },
    { id: 'vietnam', name: 'Bangkok + Vietnám', fn: () => Vietnam.render(main), hatter: true },
    { id: 'legolcsobb', name: 'Mi a legolcsóbb?', fn: () => Cheap.render(main), hatter: true },
    { id: 'foldgomb', name: 'Földgömb', fn: () => Foldgomb.render(main), needs: true, hatter: true },
    { id: 'osszehasonlitas', name: 'Korábbi összehasonlítás', fn: () => App.compare(main, rerender), needs: true, hatter: true },
    { id: 'epito', name: 'Útvonal-építő', fn: () => TripBuilder.render(main), hatter: true },
    { id: 'foglalas', name: 'Foglalás az építőből', fn: () => App.booking(main, rerender), needs: true, hatter: true },
    { id: 'celok', name: 'Úti célok', fn: () => App.dests(main), hatter: true },
    { id: 'harmas', name: 'Mindhárom ország egy útban', fn: () => Harmas.render(main), hatter: true },
    { id: 'attekintes', name: 'Részletes áttekintés (korábbi)', fn: viewHome, hatter: true },
    { id: 'arak', name: 'Ár-adatbázis', fn: viewPrices, hatter: true },
    { id: 'utitervek', name: 'Konkrét útitervek', fn: viewItins, hatter: true },
    { id: 'karib', name: 'Karibi szigetek', fn: viewCarib, hatter: true },
    { id: 'london', name: 'London mint kiindulópont', fn: viewLondon, hatter: true },
    { id: 'regio', name: 'Régiós kapcsolatok', fn: viewRegion, hatter: true },
    { id: 'linkek', name: 'Repjegy- és szálláslinkek', fn: viewLinks, hatter: true },
    { id: 'bontas', name: 'Repjegy vs. szállás', fn: viewSplit, hatter: true },
    { id: 'kombo', name: 'Kombinált utak', fn: viewCombos, hatter: true },
    { id: 'idozites', name: 'Időzítés és repülés', fn: viewTiming, hatter: true },
    { id: 'keret', name: 'Mit kaptok a keretért?', fn: viewBudget, hatter: true },
    { id: 'elmeny', name: 'Élmény és időjárás', fn: viewExperience, hatter: true },
    { id: 'teendok', name: 'Teendők és korlátok', fn: viewTodo, hatter: true },
  ];
  function buildNav() {
    let h = PAGES.filter(p => p.main).map(p => `<a class="nav-a big" href="#/${p.id}" data-r="/${p.id}">${p.name}</a>`).join('');
    $('#nav').innerHTML = h;
    if (!document.getElementById('menubtn')) {
      const b = document.createElement('button'); b.id = 'menubtn'; b.className = 'menubtn'; b.innerHTML = '☰ Menü';
      b.onclick = () => document.getElementById('side').classList.toggle('open');
      document.body.appendChild(b);
      const sc = document.createElement('div'); sc.id = 'scrim'; sc.onclick = () => document.getElementById('side').classList.remove('open'); document.body.appendChild(sc);
    }
  }
  // ── régi kutatások: a menüből kikerült, a lapok alján elérhető ──
  const inArchive = () => sessionStorage.getItem('archiv') === '1';
  function viewArchive() {
    sessionStorage.setItem('archiv', '1');
    main.innerHTML = `<div data-uj><h1>Régi kutatások</h1><p class="lede">Korábbi árak és járatok, itt már nem frissülnek. A friss árak az <a href="#/">Utak</a> oldalon vannak.</p><div class="ut-ar">${PAGES.filter(p => p.hatter).map(p => `<a href="#/${p.id}">${p.name}</a>`).join('')}</div></div>`;
  }
  // régi link vagy könyvjelző: az új megfelelőjére visz, hacsak nem a Régi kutatások felől jöttök
  const MOVED = { harom: '/', azsia: '/ut/sri-lanka-maldiv', harmas: '/ut/bangkok-sri-lanka-maldiv', vietnam: '/ut/bangkok-vietnam', negyes: '/hasonlit', osszehasonlitas: '/hasonlit', foglalas: '/foglal' };
  let firstRoute = true;
  function redirectOld() {
    const id = location.hash.replace(/^#\//, '').split(/[/?]/)[0], first = firstRoute; firstRoute = false;
    if (!first || inArchive() || /^(utitervek|celok)$/.test(id) || !PAGES.some(p => p.hatter && p.id === id)) return;
    history.replaceState(null, '', '#' + (MOVED[id] || '/'));
  }
  async function route() {
    redirectOld(); Utak.world('');
    hideTip();
    document.getElementById('side').classList.remove('open');
    let full = location.hash.replace(/^#/, '') || '/';
    const qi = full.indexOf('?');
    if (qi >= 0) { const q = full.slice(qi + 1), ut = full.slice(0, qi).match(/^\/ut\/([\w-]+)/); if (ut) Utak.applyTrip(ut[1], q); else if (/^\/costarica$/.test(full.slice(0, qi))) CRTerv.applyQuery(q); else if (/^\/jarat$/.test(full.slice(0, qi))) Jaratok.applyQuery(q); else if (!Utak.applyQuery(q)) App.applyQuery(q); history.replaceState(null, '', '#' + full.slice(0, qi)); full = full.slice(0, qi); }
    const path = full;
    const m = path.match(/^\/d\/(\w+)/);
    const sub = path.match(/^\/(\w+)\/([\w-]+)$/);
    const pid = m ? '/celok' : sub ? (sub[1] === 'ut' ? '/' : '/' + sub[1]) : path;
    document.querySelectorAll('.nav-a').forEach(a => a.classList.toggle('on', a.dataset.r === pid));
    window.scrollTo(0, 0);
    const pg = m ? null : PAGES.find(p => p.id === (sub ? sub[1] : path.slice(1))) || PAGES[0];
    if (!pg || !pg.uj) Utak.leave();
    if (pg && pg.needs && !TripBuilder.loaded()) {
      main.innerHTML = '<p class="lede">Betöltöm az árakat…</p>';
      try { await TripBuilder.load(); } catch (e) { main.innerHTML = `<h1>Az árak nem tölthetők be</h1><p class="lede">Az oldalt helyi szerverről (Inditas.bat) vagy az élő linkről nyissátok meg. (${e.message})</p>`; return; }
    }
    if (m && destById[m[1]]) viewDest(destById[m[1]]);
    else {
      pg.fn(sub && sub[2]);
      if (pg.hatter) main.insertAdjacentHTML('afterbegin', `<div class="hatter-note">Régi kutatás, az árak és a járatok régebbiek. Friss árak: <a href="#/">Utak</a> · <a href="#/archivum">Többi régi kutatás</a></div>`);
      if (sub) { const el = document.getElementById(sub[2]); if (el) setTimeout(() => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64), 30); }
    }
    if (pg && pg.uj) { const tb = document.getElementById('tripbar'); if (tb) tb.hidden = true; document.body.classList.remove('has-tripbar'); return; }
    if (TripBuilder.loaded()) App.bottom(); else TripBuilder.load().then(() => App.bottom()).catch(() => {});
  }

  const seg = (name, opts, cur) =>
    `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-${name}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const legendABC = () => `<div class="legend">${CATS.map((c, i) => `<span><i class="sw" style="background:${TIER_COL[i]}"></i>${c.short} – ${c.label}</span>`).join('')}</div>`;
  const destLink = (id, label) => id && destById[id] ? `<a href="#/d/${id}">${label}</a>` : label;

  // ═════════ ÁTTEKINTÉS ═════════
  // Döntéssegéd jelöltjei: [név, DB-sor, link, régió, strand, snorkel, természet, város, repülési kényelem, ár-érték, malária, miért, figyelmeztetés]
  const HELPER = [
    ['Sri Lanka + Maldív', 'Sri Lanka + Maldív', '#/utitervek/as-a', 'asia', 5, 5, 5, 2, 4, 5, 0, 'Elefántok, teaültetvények, vonatozás, majd maldív lagúna – a legjobb ár-élmény kombináció.'],
    ['Sri Lanka', 'Sri Lanka', '#/d/srilanka', 'asia', 4, 3, 5, 2, 3, 5, 0, 'Sokféle egzotikus élmény nagyon kis pénzből.'],
    ['Dél-Afrika', 'Dél-Afrika', '#/utitervek/af-c', 'africa', 3, 2, 5, 4, 4, 5, 0, 'Pingvinek, Table Mountain, autós körút, szinte jetlag nélkül.', 'Hideg óceán (15–20 °C) – nem strandnyaralás.'],
    ['Kenya + Zanzibár', 'Kenya + Zanzibár', '#/utitervek/af-b', 'africa', 5, 4, 5, 2, 3, 4, 1, 'Állatok és trópusi strand egy úton.', 'Malária; a szafari külön költség.'],
    ['Zanzibár', 'Zanzibár', '#/d/zanzibar', 'africa', 5, 4, 4, 2, 2, 4, 1, 'Fehér homok, Stone Town, teknősök.', 'Malária – utazásorvos kell.'],
    ['Mexikó', 'Mexikó', '#/d/mexiko', 'carib', 5, 5, 4, 2, 3, 5, 0, 'Cenoték, maja romok, sekély strand Isla Mujeresen, snorkel Cozumelen.'],
    ['Dominika (Bayahibe)', 'Dominikai K. (Bayahibe)', '#/d/dominika', 'carib', 4, 4, 4, 1, 3, 5, 0, 'Budapestről egy jeggyel (BA, 853 e Ft), kedvező szállásokkal.'],
    ['Saint Lucia + Barbados', 'Saint Lucia + Barbados', '#/utitervek/cb-a', 'carib', 5, 4, 5, 1, 3, 5, 0, 'A legjobb új karibi kombináció: vulkáni hegyek és vízesések, majd strand és teknősök.', 'Londoni kitérő vagy Bécs; a sorrend számít (Saint Luciával kezdve).'],
    ['Barbados', 'Barbados', '#/d/barbados', 'carib', 5, 4, 4, 1, 3, 4, 0, 'Kiegyensúlyozott családi nyaralás, december végére is erős.'],
    ['Saint Lucia', 'Saint Lucia', '#/d/saintlucia', 'carib', 4, 4, 5, 1, 3, 5, 0, 'Esőerdő, Pitonok, vízesések – felfedezős karibi út.'],
    ['Curaçao', 'Curaçao', '#/d/curacao', 'carib', 4, 5, 4, 2, 3, 5, 0, 'Autóval minden nap más öböl, partról elérhető snorkeling.'],
    ['Curaçao + Aruba', 'Curaçao + Aruba', '#/utitervek/am-c', 'carib', 5, 5, 3, 1, 3, 4, 0, 'Két karakteres sziget 30 perc repüléssel, nagyváros nélkül.'],
    ['Costa Rica', 'Costa Rica', '#/utitervek/cr', 'america', 4, 3, 5, 1, 2, 4, 0, 'Lajhárok, tukánok, vulkán – Olinak is különleges.', 'A leghosszabb repülés (15–17 óra).'],
    ['New York + Dominika', 'New York + Dominikai K.', '#/d/dominika', 'america', 4, 4, 4, 5, 3, 4, 0, '4 nap New York, utána Bayahibe – a legjobb ár-értékű amerikai-karibi út.'],
    ['New York + Mexikó', 'New York + Mexikó', '#/d/mexiko', 'america', 5, 5, 4, 5, 3, 4, 0, 'Nagyváros és a legváltozatosabb karibi part.'],
    ['Miami + Mexikó', 'Miami + Mexikó', '#/utitervek/am-b', 'america', 5, 5, 4, 4, 3, 4, 0, 'Ha Miami is kell: onnan ez a legjobb továbbutazás.'],
    ['New York + Miami + Dominika', 'New York + Miami + Dominikai K.', '#/utitervek/am-a', 'america', 4, 4, 4, 5, 2, 4, 0, 'Két nagyváros és Bayahibe egy úton.', 'Három állomás, két regionális repülés.'],
    ['Miami + Exuma', 'Miami + Exuma', '#/utitervek/am-d', 'america', 5, 4, 3, 4, 3, 2, 0, 'A bahamai álomstrand Miamival.', 'Drága – ár-értékben a mexikói/dominikai jobb.'],
  ].map(a => ({ name: a[0], row: DB.find(r => r.name === a[1]), href: a[2], region: a[3], beach: a[4], snorkel: a[5], nature: a[6], city: a[7], comfort: a[8], value: a[9], malaria: a[10], why: a[11], warn: a[12] }));
  const PRIO = [['beach', 'Strand'], ['snorkel', 'Snorkel'], ['nature', 'Természet, állatok'], ['city', 'Nagyváros is'], ['comfort', 'Kényelmes repülés'], ['value', 'Legjobb ár-érték']];
  const PRIO_TXT = { beach: 'strand', snorkel: 'snorkel', nature: 'természet', city: 'nagyváros', comfort: 'repülési kényelem', value: 'ár-érték' };

  function viewHome() {
    const h = state.helper = Object.assign({ region: 'all', period: 'feb', cat: 1, budget: 2.5, prio: 'value', nomal: 0 }, state.helper || {});
    const fmtT = t => t == null ? '–' : typeof t === 'number' ? dec(t, t * 10 % 1 ? 2 : 1) + ' M' : t;

    const helperHtml = () => {
      const res = HELPER.filter(x => x.row && (h.region === 'all' || x.region === h.region) && !(h.nomal && x.malaria)).map(x => {
        const arr = x.row[h.period];
        const p = arr ? (arr[h.cat] ?? arr[1]) : null;
        const onlyB = arr && arr[h.cat] == null;
        let score = null;
        if (p != null && p <= h.budget + 1e-9) score = x.value * 1 + x.comfort * 0.6 + x.beach * 0.4 + x.nature * 0.4 + x.snorkel * 0.3 + x[h.prio] * 2.2 + (h.budget - p) * 0.6;
        return { ...x, p, onlyB, score, arr };
      });
      const ok = res.filter(x => x.score != null).sort((a, b) => b.score - a.score);
      const over = res.filter(x => x.p != null && x.p > h.budget).sort((a, b) => a.p - b.p).slice(0, 3);
      const noData = res.filter(x => x.p == null).length;
      const reasons = x => {
        const r = [`${PRIO_TXT[h.prio]}: ${x[h.prio]}/5`];
        r.push(`${fmtT(x.p)} Ft${x.onlyB ? ' (B)' : ''} – ${h.budget - x.p < 0.05 ? 'pont a keretben' : dec((h.budget - x.p) * 1000, 0) + ' e Ft marad'}`);
        if (x.comfort >= 4) r.push('kényelmes repülés');
        if (x.value >= 5 && h.prio !== 'value') r.push('kiváló ár-érték');
        return r;
      };
      const top = ok.slice(0, 3), rest = ok.slice(3, 9);
      return `
        <div class="helper-out">
          ${top.length ? `<div class="grid g3">${top.map((x, i) => `
            <a class="pick ${i === 0 ? 'first' : ''}" href="${x.href}">
              <div class="pick-rank">${i === 0 ? 'Első választás' : i + 1 + '. választás'}</div>
              <h3>${x.name}</h3>
              <div class="pick-price">${fmtT(x.p)} Ft</div>
              <p>${x.why}</p>
              <ul>${reasons(x).map(t => `<li>${t}</li>`).join('')}</ul>
              ${x.warn ? `<div class="pick-warn">⚠ ${x.warn}</div>` : ''}
              <span class="pick-go">Részletek →</span>
            </a>`).join('')}</div>` : `<div class="warn">Ezzel a kerettel és szűréssel nincs találat. ${over.length ? 'A legközelebbiek: ' + over.map(x => `<a href="${x.href}">${x.name}</a> (${fmtT(x.p)} Ft)`).join(', ') + '.' : ''}</div>`}
          ${rest.length ? `<p class="sub" style="margin-top:14px"><b style="color:var(--ink)">Szintén szóba jön:</b> ${rest.map(x => `<a href="${x.href}">${x.name}</a> <span class="num">(${fmtT(x.p)})</span>`).join(' · ')}</p>` : ''}
          ${over.length && top.length ? `<p class="sub">Kicsivel a kereten felül: ${over.map(x => `<a href="${x.href}">${x.name}</a> (${fmtT(x.p)})`).join(' · ')}</p>` : ''}
          ${noData ? `<p class="note">${noData} lehetőséghez erre az időszakra nincs megalapozott ár (főleg december/január kombinációk) – ezek kimaradtak.</p>` : ''}
        </div>`;
    };

    main.innerHTML = `
      <div class="kicker">Téli egzotikus családi utazás · 2026/2027</div>
      <h1>Hová és mikor érdemes mennetek?</h1>
      <p class="lede">Hét kutatás, ${DB.length} útvonal, ${ITINS.length} konkrét útiterv és ${DESTS.length} úti cél egy helyen – azonos feltételekkel: 2 felnőtt + egy hároméves, 14 nap, Budapest, Bécs vagy London. Árak: 2026. november 28-i keresések.</p>

      <div class="callout sec" style="margin-top:22px;font-size:15.5px">
        <b>A lényeg egy bekezdésben:</b> februárban utazzatok – szinte mindenhol 0,3–1,5 M Ft-tal olcsóbb, mint december végén. Ha nem kell nagyváros, az Indiai-óceán a legjobb ár-érték: <a href="#/utitervek/as-a">Sri Lanka + Maldív</a> (kb. 1,7 M Ft) vagy Sri Lanka önmagában (1,3 M Ft) – a Maldív-szigetek nálunk csak Sri Lankával együtt. A Karib-térségben az új győztes a <a href="#/utitervek/cb-a">Saint Lucia + Barbados</a> (kb. 2,5 M Ft), mellette <a href="#/d/curacao">Curaçao</a> és <a href="#/d/mexiko">Mexikó</a>. Várossal: <a href="#/d/dominika">New York + Bayahibe</a>. Városoknál a külső övezet (Jersey City, Fort Lauderdale) szálláson akár a felét megspórolja. Miami és New York önmagában két hétre nem éri meg; Londonon át csak akkor, ha a jegy legalább 250–300 e Ft-tal olcsóbb.
      </div>

      <a class="sec card tb-cta" href="#/epito"><div><div class="kicker">Új · Útvonal-építő</div><b>Kedvenc városok + célok → az oldal összerakja és darabonként beárazza az útvonalakat</b><p class="sub" style="margin-top:4px">New York, Miami, Karib-térség, Sri Lanka, Maldív – hosszú távú jegy, regionális járatok, szállás, mind konkrét Booking-linkkel. Bármelyik elem cserélhető (pl. Mexikó → Costa Rica).</p></div><span class="btn">Megnyitás →</span></a>

      <div class="sec card helper" id="helper">
        <div class="sec-h"><div><h2>Döntéssegéd</h2><p class="sub">Állítsátok be, mi számít – a lista azonnal frissül. Repjegy + szállás, három főre.</p></div></div>
        <div class="controls">
          <div class="ctl">Irány ${seg('hr', [['all', 'Mindegy'], ['asia', 'Indiai-óceán'], ['carib', 'Karib-térség'], ['america', 'Amerika várossal'], ['africa', 'Afrika']], h.region)}</div>
        </div>
        <div class="controls">
          <div class="ctl">Mi a legfontosabb? ${seg('hp', PRIO, h.prio)}</div>
        </div>
        <div class="controls">
          <div class="ctl">Mikor ${seg('hpe', PERIODS.map(p => [p.id, p.label]), h.period)}</div>
          <div class="ctl">Szállás ${seg('hc', CATS.map(c => [c.id, c.label]), h.cat)}</div>
          <label class="ctl" style="cursor:pointer"><input type="checkbox" id="hnm" ${h.nomal ? 'checked' : ''} style="accent-color:var(--accent)"> malária nélkül</label>
        </div>
        <div class="controls" style="align-items:center">
          <div class="ctl" style="flex:1;min-width:260px">Keret <input type="range" id="hb" min="1" max="4.5" step="0.1" value="${h.budget}" style="flex:1"> <b style="color:var(--ink);font-size:16px;min-width:70px">${dec(h.budget, 1)} M Ft</b></div>
        </div>
        <div id="hout">${helperHtml()}</div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Három kérdés, ami eldönti</h2><p class="sub">Ha nem akartok csúszkázni – ez a gondolatmenet vezet el a legjobb opcióhoz</p></div></div>
        <div class="tree">
          <div class="tq"><b>1. Kell-e nagyvárosi élmény?</b>
            <div class="ta"><span class="pill ok">Igen</span> → <a href="#/d/dominika">New York + Bayahibe</a> (2,3 M), <a href="#/d/mexiko">New York + Mexikó</a> (2,5 M) vagy <a href="#/utitervek/am-b">Miami + Mexikó</a> (2,7 M). Mindkét város: <a href="#/utitervek/am-a">NY + Miami + Dominika</a> (2,8 M).</div>
            <div class="ta"><span class="pill">Nem</span> → tovább a 2. kérdésre.</div>
          </div>
          <div class="tq"><b>2. Indiai-óceán, Karib-térség vagy Afrika?</b>
            <div class="ta"><span class="pill ok">Indiai-óceán</span> → olcsóbb, melegebb víz, kevesebb időeltolódás: <a href="#/utitervek/as-a">Sri Lanka + Maldív</a> (1,7–1,8 M) vagy Sri Lanka önmagában (1,3 M).</div>
            <div class="ta"><span class="pill ok">Afrika</span> → természet és autós út: <a href="#/utitervek/af-c">Dél-Afrika</a> (1,7 M); állatok + strand: <a href="#/utitervek/af-b">Kenya + Zanzibár</a> (malária!).</div>
            <div class="ta"><span class="pill ok">Karib-térség</span> → tovább a 3. kérdésre.</div>
          </div>
          <div class="tq"><b>3. Strand és pihenés, vagy felfedezés?</b>
            <div class="ta"><span class="pill ok">Felfedezés</span> → <a href="#/utitervek/cb-a">Saint Lucia + Barbados</a> (2,5 M), <a href="#/d/curacao">Curaçao</a> (2,15 M), <a href="#/d/mexiko">Mexikó</a> (1,7 M), <a href="#/utitervek/cr">Costa Rica</a> (2,0 M).</div>
            <div class="ta"><span class="pill ok">Strand</span> → <a href="#/d/barbados">Barbados</a> (1,9 M), <a href="#/utitervek/am-c">Curaçao + Aruba</a> (2,8 M), <a href="#/d/dominika">Bayahibe</a> (1,65 M).</div>
          </div>
        </div>
        <p class="note">Februári, középkategóriás repjegy + szállás árak, három főre.</p>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Irányonként a győztes</h2></div></div>
        <div class="grid g3">${[
          ['Indiai-óceán', 'Sri Lanka + Maldív', 'as-a', 'Dhoani_view_of_Ukulhas.jpg', 'Alternatíva: Sri Lanka önmagában (1,3 M Ft).'],
          ['Karib-térség', 'Saint Lucia + Barbados', 'cb-a', 'Pitons-aerial.jpg', 'Alternatíva: Curaçao önállóan vagy Mexikó.'],
          ['Amerika várossal', 'New York + Bayahibe', null, 'Saona_Island_December_2020.jpg', 'Alternatíva: Miami + Mexikó.', '#/d/dominika', 'New York + Dominikai K.'],
          ['Afrika', 'Dél-Afrika', 'af-c', 'Boulders_Beach_Suedafrika.jpg', 'Alternatíva: Kenya + Zanzibár (malária, szafari külön).'],
        ].map(([dir, n, it, img, alt, href, dbn]) => {
          const i = it && ITINS.find(x => x.id === it);
          const pr = i ? i.totals : DB.find(r => r.name === dbn).feb;
          return `<a class="fcard" href="${href || '#/utitervek/' + it}"><div class="ph" style="background-image:url('${IMG(img, 700)}')"></div><div class="bd"><div class="rank">${dir}</div><h3>${n}</h3><div class="abc">${pr.map((v, k) => `<span><i>${CATS[k].short}</i>${fmtT(v)}</span>`).join('')}</div><p>${alt}</p></div></a>`;
        }).join('')}</div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Mennyiből mi jön ki?</h2><p class="sub">Február, középkategória, repjegy + szállás – a frissített ár-adatbázisból</p></div><a href="#/arak">→ Interaktív adatbázis</a></div>
        <div class="tiles" style="margin-top:0">${[[0, 1.6, 'legfeljebb 1,6 M Ft'], [1.6, 2.0, '1,6–2,0 M Ft'], [2.0, 2.5, '2,0–2,5 M Ft'], [2.5, 3.0, '2,5–3,0 M Ft'], [3.0, 9, '3 M Ft felett']].map(([lo, hi, lab]) => {
          const rs = DB.filter(r => r.feb && r.feb[1] != null && !/Korábbi/.test(r.note || '') && r.feb[1] > lo && r.feb[1] <= hi).sort((a, b) => a.feb[1] - b.feb[1]);
          return rs.length ? `<div class="tile"><div class="tile-l">${rs.length} útvonal</div><div class="tile-v" style="font-size:22px">${lab}</div><div class="tile-d">${rs.map(r => r.it ? `<a href="#/utitervek/${r.it}">${r.name}</a>` : `<a href="#/d/${r.id || r.dests[r.dests.length - 1]}">${r.name}</a>`).join(', ')}</div></div>` : '';
        }).join('')}</div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>A legfontosabb felismerések</h2></div></div>
        <div class="grid g3">
          <div class="callout"><b>Időzítés:</b> február a legolcsóbb szinte mindenhol (Curaçao −1,5 M, Costa Rica −1 M Ft középkategóriában). <a href="#/idozites">→</a></div>
          <div class="callout"><b>Miami ≠ úti cél:</b> olcsó jegy, de drága szállás – 3–5 napos kiindulópontnak jó. <a href="#/bontas">→</a></div>
          <div class="callout"><b>Regionális kapcsolat:</b> Curaçao + Aruba 148 e Ft, Bahamák + Curaçao 764 e Ft. Saint Lucia → Barbados 180 e, 40 perc. <a href="#/regio">→</a></div>
          <div class="callout"><b>A sorrend számít:</b> London → Saint Lucia → Barbados 1,22 M Ft, fordítva 2,13 M Ft. <a href="#/utitervek/cb-a">→</a></div>
          <div class="callout"><b>London:</b> a fő előny a közvetlen karibi járat, nem az ár; a kitérő 200–390 e Ft. December végén London–Cancún 927 e (Budapestről 1,67 M). <a href="#/london">→</a></div>
          <div class="callout"><b>New Yorkból kedden</b> akár félmillióval olcsóbb továbbrepülni a Karibra, mint szombaton. <a href="#/kombo">→</a></div>
        </div>
      </div>

      <div class="sec grid g2">
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Honnan induljatok?</h3>
          <table style="margin-top:6px"><tbody>${ORIGIN_STRATEGY.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table>
          <p class="note"><a href="#/london">→ London-kalkulátor</a></p>
        </div>
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Repülés kisgyerekkel</h3>
          <ul class="ticks" style="margin-top:8px">
            <li>Legkényelmesebb: <b>Maldív</b> (közvetlen, 9 óra) és <b>New York</b> (közvetlen, 9–10 óra).</li>
            <li>Ázsia felé stopoverrel (Doha, Dubai); Amerika felé a nagyváros legyen a stopover.</li>
            <li>Londonból közvetlen: Barbados, Saint Lucia, Cancún, Punta Cana, Nassau.</li>
            <li>Leghosszabb: Costa Rica (15–17 óra) és a Bahamák (15–18+ óra).</li>
          </ul>
        </div>
      </div>

      <div class="sec grid g2">
        <div class="warn"><b>Amit nem ajánlunk</b><ul>
          <li>Miami vagy New York önmagában, két hétre</li>
          <li><a href="#/utitervek/am-e">Miami + Bahamák + Curaçao</a> – drága regionális repülés</li>
          <li>London + Miami + Mexikó – a kitérő nem éri meg (1,65 vs. 1,79 M Ft)</li>
          <li>Barbados → Saint Lucia sorrend (910 e Ft-tal drágább)</li>
          <li>Három sziget két hét alatt – kisgyerekkel túl sok költözés</li>
        </ul></div>
        <div class="warn"><b>Amire figyelni kell</b><ul>
          <li>Kenya, Tanzánia, Zanzibár: malária – utazásorvos; szafari külön költség</li>
          <li>Miami külső övezeteinél (Fort Lauderdale, Doral) autóbérlés és parkolás is kell</li>
          <li>London: brit ETA mindhárom főre, reptérváltás, poggyász</li>
          <li>Fokváros: hideg óceán; Maldív helyi sziget: bikinis strand, hajómenetrend</li>
        </ul><p class="note" style="color:inherit"><a href="#/teendok">→ Teljes ellenőrzőlista</a></p></div>
      </div>

      <div class="sec card">
        <h3 style="font-family:var(--serif);font-weight:650">Hogyan tovább?</h3>
        <ol class="steps">
          <li><b>Döntsétek el az irányt</b> a döntéssegéddel vagy a három kérdéssel (Indiai-óceán / Karib / Amerika várossal / Afrika).</li>
          <li><b>Válasszatok 2–3 döntőst</b>, és nézzétek meg a <a href="#/utitervek">konkrét útitervüket</a> és a <a href="#/d/saintlucia">célpont-oldalakat</a> (képek, vlog).</li>
          <li><b>Rögzítsétek az időpontot</b> – február 9–23. körül a legjobbak az árak; New Yorknál a kedd–szerdai továbbrepülés.</li>
          <li><b>Előbb a repülőjegyet</b> foglaljátok (multi-city linkek), utána a szállásokat a pontos dátumokra (<a href="#/linkek">linkgyűjtemény</a>).</li>
          <li><b>Pipáljátok végig</b> a <a href="#/teendok">teendőlistát</a>: poggyász, ETA/ESTA, utasbiztosítás, utazásorvos.</li>
        </ol>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Az oldal részei</h2></div></div>
        <div class="grid g3">${[
          ['epito', 'Útvonal-építő', 'Kedvenc városok és célok alapján összerakott, darabonként beárazott útvonalak, cserélhető elemekkel.'],
          ['arak', 'Ár-adatbázis', `${DB.length} útvonal, 3 időszak, 3 szállásszint – szűrés régióra, típusra, keretre.`],
          ['utitervek', 'Konkrét útitervek', `${ITINS.length} kidolgozott út dátummal, járattal, szállásnévvel, linkekkel.`],
          ['karib', 'Karibi szigetek', 'Rangsor, árlista, snorkel- és családpontok, kombinációk – csak jó snorkelű, biztonságos szigetek.'],
          ['london', 'London mint kiindulópont', 'Kitérő-kalkulátor, londoni jegyek, indulási stratégia.'],
          ['regio', 'Régiós kapcsolatok', 'Térkép a karibi továbbrepülésekről.'],
          ['linkek', 'Repjegy- és szálláslinkek', 'Minden konkrét Booking-keresés egy helyen.'],
          ['bontas', 'Repjegy vs. szállás', 'Miért nem elég az olcsó repjegy.'],
          ['kombo', 'Kombinált utak', 'Két hét felosztása, Miami-döntés, New York → Karib.'],
          ['idozites', 'Időzítés és repülés', 'Február vs. december, repülési komfort.'],
          ['keret', 'Mit kaptok a keretért?', 'Keretkalkulátor a teljes nyaralásra.'],
          ['elmeny', 'Élmény és időjárás', 'Pontok, rangsorok, februári éghajlat.'],
          ['teendok', 'Teendők és korlátok', 'Kipipálható ellenőrzőlista.'],
        ].map(([id, t, d]) => `<a class="card guide" href="#/${id}"><b>${t} →</b><p class="sub" style="margin-top:4px">${d}</p></a>`).join('')}</div>
      </div>

      <details class="sec card">
        <summary style="cursor:pointer;font-weight:600">Összehasonlítási feltételek és szálláskategóriák</summary>
        <div class="grid g2" style="margin-top:14px">
          <ul class="ticks">
            <li>2 felnőtt és 1 hároméves gyerek, 14 nap, jellemzően 12–13 éjszaka</li>
            <li>Budapest, Bécs vagy London, az ár és a komfort alapján</li>
            <li>Lehetőleg legfeljebb egy átszállás irányonként, 1,5–4 órás csatlakozással</li>
            <li>Kombinált utaknál lehetőleg két fő szálláshely</li>
            <li>Repjegy + szállás árak: étkezés, transzfer, autó, szafari nélkül</li>
          </ul>
          <div>${CATS.map((c, i) => `<div style="display:flex;gap:10px;margin:0 0 10px"><i class="sw sq" style="background:${TIER_COL[i]};width:14px;height:14px;flex:none;margin-top:4px"></i><div><b>${c.short} – ${c.label}</b><br><span class="sub">${c.desc}</span></div></div>`).join('')}</div>
        </div>
      </details>

      <div class="sec">
        <div class="sec-h"><div><h2>Úti célok</h2><p class="sub">Képek, rövid bemutató, vlog, árak, szállások és linkek</p></div></div>
        <div class="grid g3">${DESTS.map(d => `<a class="fcard" href="#/d/${d.id}"><div class="ph" style="background-image:url('${IMG(d.hero, 600)}')"></div><div class="bd"><h3>${d.name}</h3><p>${d.tagline}</p></div></a>`).join('')}</div>
      </div>`;

    const upd = () => { save(); $('#hout').innerHTML = helperHtml(); };
    const bindSeg = (attr, key, num) => main.querySelectorAll(`[data-${attr}]`).forEach(b => b.onclick = () => {
      h[key] = num ? +b.dataset[attr] : b.dataset[attr];
      main.querySelectorAll(`[data-${attr}]`).forEach(x => x.classList.toggle('on', x === b));
      upd();
    });
    bindSeg('hr', 'region'); bindSeg('hp', 'prio'); bindSeg('hpe', 'period'); bindSeg('hc', 'cat', true);
    $('#hnm').onchange = e => { h.nomal = e.target.checked ? 1 : 0; upd(); };
    const hb = $('#hb'); hb.oninput = () => { h.budget = +hb.value; hb.nextElementSibling.textContent = dec(h.budget, 1) + ' M Ft'; upd(); };
  }

  // ═════════ ÁR-ÖSSZEHASONLÍTÁS ═════════
  function dotRange(rows, period, cat, maxV) {
    const minV = 0.5;
    const pct = v => ((v - minV) / (maxV - minV) * 100).toFixed(2) + '%';
    const ticks = []; for (let t = 1; t <= maxV; t += 1) ticks.push(t);
    const grid = ticks.map(t => `<div class="dr-grid" style="left:${pct(t)}"></div>`).join('');
    const body = rows.map((r, idx) => {
      if (r.group) return `<div class="dr-group">${r.group}</div>`;
      const v = r[period];
      const lab = `<div class="dr-lab">${r.id ? `<a href="#/d/${r.id}">${esc(r.name)}</a>` : esc(r.name)}${r.verified && period === 'feb' ? ' <small>✓</small>' : ''}</div>`;
      if (!v) return `<div class="dr-row" data-tip="${idx}">${lab}<div class="dr-track">${grid}<span class="dr-na">${r[period + 'Note'] || 'nincs megalapozott becslés'}</span></div></div>`;
      const nn = v.filter(x => x != null);
      const lo = Math.min(...nn), hi = Math.max(...nn);
      const dots = v.map((x, i) => i === cat || x == null ? '' : `<span class="dr-dot" style="left:${pct(x)};background:${TIER_COL[i]}"></span>`).join('')
        + (v[cat] != null ? `<span class="dr-dot sel" style="left:${pct(v[cat])};background:${TIER_COL[cat]}"></span>` : '');
      const val = v[cat] != null ? M(v[cat]) : `<span style="color:var(--muted);font-weight:500">csak B: ${M(v[1])}</span>`;
      return `<div class="dr-row" data-tip="${idx}">${lab}<div class="dr-track">${grid}
        <span class="dr-range" style="left:${pct(lo)};width:calc(${pct(hi)} - ${pct(lo)})"></span>${dots}
        <span class="dr-val" style="left:calc(${pct(hi)} + 12px)">${val}</span></div></div>`;
    }).join('');
    const axis = `<div class="dr-axis"><div></div><div class="dr-track">${ticks.map(t => `<span class="dr-tick" style="left:${pct(t)}">${t} M</span>`).join('')}</div></div>`;
    return `<div class="dr">${body}${axis}</div>`;
  }
  function viewPrices() {
    state.region = state.region || 'all'; state.maxB = state.maxB || 5;
    const render = () => {
      const { period, cat, set, region, maxB } = state;
      const val = (r, p) => r[p] ? (r[p][cat] != null ? r[p][cat] : r[p][1]) : null;
      const key = r => val(r, period) ?? 99;
      const pass = r => (region === 'all' || r.region === region) &&
        (set === 'all' || r.type === set) &&
        PERIODS.some(p => val(r, p.id) != null && val(r, p.id) <= maxB + 1e-9);
      const singles = PRICE_SINGLE.filter(pass).sort((a, b) => key(a) - key(b));
      const combos = PRICE_COMBO.filter(pass).sort((a, b) => key(a) - key(b));
      const n = singles.length + combos.length;
      let rows = [];
      if (singles.length) rows.push({ group: 'Önálló úti cél' }, ...singles);
      if (combos.length) rows.push({ group: 'Kombinált utak' }, ...combos);
      main.innerHTML = `
        <div class="kicker">Interaktív ár-adatbázis</div>
        <h1>Repülőjegy + szállás, azonos feltételekkel</h1>
        <p class="lede">${DB.length} útvonal, három időszak, három szálláskategória. Szűrjetek régióra, utazástípusra és maximális keretre. A sorrend mindig a kiválasztott időszak és kategória szerint rendeződik; a vonal a teljes A–C sávot mutatja.</p>
        <div class="sec card">
          <div class="controls">
            <div class="ctl">Régió ${seg('region', [['all', 'Mind'], ['america', 'Amerika'], ['asia', 'Ázsia'], ['africa', 'Afrika']], region)}</div>
            <div class="ctl">Típus ${seg('set', [['all', 'Mind'], ['single', 'Önálló'], ['combo', 'Kombinált']], set)}</div>
          </div>
          <div class="controls">
            <div class="ctl">Rendezés ${seg('period', PERIODS.map(p => [p.id, p.label]), period)}</div>
            <div class="ctl">Szállás ${seg('cat', CATS.map(c => [c.id, c.label]), cat)}</div>
          </div>
          <div class="controls" style="align-items:center">
            <div class="ctl" style="flex:1;min-width:260px">Max. keret <input type="range" id="maxb" min="1" max="5.5" step="0.1" value="${maxB}" style="flex:1"> <b style="color:var(--ink);font-size:15px;min-width:64px">${dec(maxB, 1)} M Ft</b></div>
            <div class="sub"><b style="color:var(--ink)">${n}</b> útvonal felel meg legalább egy időszakban</div>
          </div>
          ${legendABC()}
          <div style="margin-top:10px">${rows.length ? dotRange(rows, period, cat, 5.5) : '<p class="sub">Nincs a szűrésnek megfelelő útvonal.</p>'}</div>
          <p class="note">Millió Ft, három főre, 12–16 napra, repjeggyel és szállással – szafari, autóbérlés, étkezés, szigettranszfer nélkül. A B (közép) a frissített adatbázisból; az A és C a korábbi kutatásokból, illetve februárban a konkrét útitervek példáiból. ✓ = konkrétan ellenőrzött februári jegy vagy útiterv. „csak B” = a többi kategóriára nincs megalapozott becslés.</p>
          <details class="tv"><summary>Táblázatos nézet – mindhárom időszak</summary>${priceTable(rows)}</details>
        </div>
        <div class="sec warn"><b>Bahamák december végén:</b> Nassauban csak két 8+ értékelésű szállás volt, mindkettő 5 M Ft felett. Ez az adott időpont szűk kínálata, nem általános bahamai árszint.</div>`;
      main.querySelectorAll('[data-period]').forEach(b => b.onclick = () => { state.period = b.dataset.period; save(); render(); });
      main.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => { state.cat = +b.dataset.cat; save(); render(); });
      main.querySelectorAll('[data-set]').forEach(b => b.onclick = () => { state.set = b.dataset.set; save(); render(); });
      main.querySelectorAll('[data-region]').forEach(b => b.onclick = () => { state.region = b.dataset.region; save(); render(); });
      const mb = $('#maxb'); mb.oninput = () => { state.maxB = +mb.value; save(); render(); $('#maxb').focus(); };
      main.querySelectorAll('.dr-row').forEach(el => {
        const r = rows[el.dataset.tip];
        if (r && r.it) { el.style.cursor = 'pointer'; el.addEventListener('click', e => { if (!e.target.closest('a')) location.hash = '#/utitervek/' + r.it; }); }
      });
      bindTips(main, i => {
        const r = rows[i];
        const line = p => r[p] ? `<div class="tr"><span>${PERIODS.find(x => x.id === p).label}</span><span>${r[p].map(M).join(' / ')}</span></div>` : `<div class="tr"><span>${PERIODS.find(x => x.id === p).label}</span><span>${r[p + 'Note'] || '–'}</span></div>`;
        return `<b>${esc(r.name)}</b>${['dec', 'jan', 'feb'].map(line).join('')}<div class="tn">A / B / C, millió Ft${r.origin ? '<br>Febr. indulás: ' + r.origin : ''}${r.note ? '<br>' + r.note : ''}${r.it ? '<br>Kattints a konkrét útitervért →' : ''}</div>`;
      });
    };
    render();
  }
  function priceTable(rows) {
    const cell = (r, p) => r[p] ? r[p].map(M).join(' / ') : (r[p + 'Note'] || '–');
    return `<div class="tbl-wrap"><table><thead><tr><th>Úti cél</th>${PERIODS.map(p => `<th class="r">${p.long}</th>`).join('')}</tr></thead><tbody>
      ${rows.map(r => r.group ? `<tr><td colspan="4" style="font-weight:600;color:var(--muted)">${r.group}</td></tr>` : `<tr><td>${esc(r.name)}</td>${PERIODS.map(p => {
        const best = r[p.id] && PERIODS.every(q => !r[q.id] || r[q.id][1] >= r[p.id][1]);
        return `<td class="r ${best ? 'best' : ''}">${cell(r, p.id)}</td>`;
      }).join('')}</tr>`).join('')}
    </tbody></table></div><p class="note">Kiemelve: a középkategória szerinti legkedvezőbb időszak.</p>`;
  }

  // ═════════ KONKRÉT ÚTITERVEK ═════════
  const kFt = n => typeof n === 'number' ? n.toLocaleString('hu-HU').replace(/ /g, ' ') + ' e Ft' : n + ' e Ft';
  const priceStr = p => typeof p === 'number' ? Ft(p) : p + ' Ft';
  const stars = n => `<span class="dots" aria-label="${n}/5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
  function itinCard(it, c) {
    const v = VERDICT[it.verdict];
    const tot = t => t == null ? '–' : typeof t === 'number' ? dec(t, 2) + ' M Ft' : t + (String(t).includes('M') ? '' : ' M Ft');
    return `<article class="it-card" id="${it.id}">
      <div class="it-ph" style="background-image:url('${IMG(it.img, 900)}')"></div>
      <div class="it-bd">
        <div class="it-top"><span class="pill ${v[0]}">${v[1]}</span><span class="sub">${it.dates}</span></div>
        <h2>${it.name}</h2>
        <div class="itin">${it.nights.map(n => `<div style="flex:${n[1]}">${n[0]} · ${n[1]} éj</div>`).join('')}</div>
        <div class="it-flight"><div><div class="sub">Konkrét repülőjegy, 3 fő, minden szakasz</div><b class="num">${priceStr(it.flight.price)}</b> <span class="sub" style="display:inline">· ${it.flight.airline}</span></div>
          <a class="btn" href="${it.flight.url}" target="_blank" rel="noopener">Repülőjegyek ellenőrzése →</a></div>
        ${it.extraFlights ? `<ul class="clean fl-list" style="margin-top:6px">${it.extraFlights.map(f => `<li><a href="${f[2]}" target="_blank" rel="noopener">${f[0]}</a><span class="p">${Ft(f[1])}</span></li>`).join('')}</ul>` : ''}
        <div class="tbl-wrap" style="margin-top:12px"><table class="it-tbl"><thead><tr><th>Szállás</th>${CATS.map((k, i) => `<th class="${i === c ? 'selcol' : ''}">${k.short} – ${k.label}</th>`).join('')}</tr></thead><tbody>
          ${it.stays.map(([place, n, dest, arr]) => `<tr><td><a href="#/d/${dest}">${place}</a><br><span class="sub">${n} éj</span></td>${arr.map((s, i) => `<td class="${i === c ? 'selcol' : ''}">${!s ? '–' : s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>` : `<span class="sub" style="display:inline">${s.name}</span>`}${s ? `<div class="num" style="font-weight:600">${kFt(s.price)}</div>` : ''}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
        <div class="tot-tiles">${it.totals.map((t, i) => `<div class="tot ${i === c ? 'on' : ''}"><span>${CATS[i].label}</span><b>${tot(t)}</b></div>`).join('')}</div>
        <p class="sub" style="margin-top:4px">Repjegy + a fenti szállások, három főre. Étkezés, transzfer, autó, programok nélkül.</p>
        <p style="margin-top:12px"><b>Értékelés:</b> ${it.eval}</p>
        ${it.tip ? `<div class="callout"><b>Proaktív javaslat:</b> ${it.tip}</div>` : ''}
        ${it.variant ? `<div class="card" style="margin-top:12px;background:var(--surface-2);border:0"><b>${it.variant.title}</b><p class="sub" style="margin:4px 0 8px">${it.variant.text}</p>
          <ul class="clean fl-list"><li><a href="${it.variant.flight.url}" target="_blank" rel="noopener">Multi-city repülőjegy (Bécs – New York – Miami – Cancún – Bécs)</a><span class="p">${Ft(it.variant.flight.price)}</span></li>
          ${it.variant.stays.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name}</a><span class="p">${kFt(s.price)} / 7 éj</span></li>`).join('')}</ul></div>` : ''}
        ${it.links ? `<p class="note">${it.links.map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join(' · ')}</p>` : ''}
      </div>
    </article>`;
  }
  function viewItins() {
    state.itCat = state.itCat ?? 1; state.itRegion = state.itRegion || 'all';
    const render = () => {
      const c = state.itCat, rg = state.itRegion;
      const list = ITINS.filter(i => rg === 'all' || i.region === rg);
      main.innerHTML = `
        <div class="kicker">Konkrét útitervek</div>
        <h1>Dátummal, járattal, szállásnévvel, árral</h1>
        <p class="lede">Utazásszervezői gondolkodással összerakott kombinációk, 2027. február 9–23-ra. Minden repjegy- és szálláslink a pontos dátumra, két felnőttre és egy hároméves gyerekre beállított keresést nyit meg.</p>
        <div class="sec controls" style="position:sticky;top:0;z-index:5;background:var(--bg);padding:10px 0;margin-bottom:0">
          <div class="ctl">Régió ${seg('itr', [['all', 'Mind'], ['america', 'Amerika'], ['asia', 'Ázsia'], ['africa', 'Afrika']], rg)}</div>
          <div class="ctl">Kiemelt szállásszint ${seg('itc', CATS.map(k => [k.id, k.label]), c)}</div>
        </div>
        <div class="tiles" style="margin-top:6px">${list.map(i => `<a class="tile" href="#/utitervek/${i.id}" style="text-decoration:none;color:var(--ink)"><div class="tile-l">${VERDICT[i.verdict][1]}</div><div style="font-weight:600">${i.name}</div><div class="tile-v" style="font-size:22px">${typeof i.totals[c] === 'number' ? dec(i.totals[c], 2) + ' M' : (i.totals[c] || i.totals[1])}</div></a>`).join('')}</div>
        <div class="sec" style="display:grid;gap:22px">${list.map(i => itinCard(i, c)).join('')}</div>`;
      main.querySelectorAll('[data-itc]').forEach(b => b.onclick = () => { state.itCat = +b.dataset.itc; save(); render(); });
      main.querySelectorAll('[data-itr]').forEach(b => b.onclick = () => { state.itRegion = b.dataset.itr; save(); render(); });
    };
    render();
  }

  // ═════════ RÉGIÓS KAPCSOLATOK ═════════
  let leafletMap = null;
  function viewRegion() {
    state.node = state.node || 'MIA';
    const edges = REGIONAL.filter(r => MAP_NODES[r.a] && MAP_NODES[r.b]);
    const colOf = e => e.bad ? '#d03b3b' : e.good ? '#0e6e66' : '#6f6a5f';
    main.innerHTML = `
      <div class="kicker">Régiós kapcsolatok</div>
      <h1>Mit érdemes összekötni – és mit nem?</h1>
      <p class="lede">Egy olcsó Miami-jegyből nem következik, hogy két hétig ott nyaraljatok. Azt kell nézni, onnan hová olcsó továbbrepülni, ott mennyivel kedvezőbb a szállás, és hogyan jöttök haza. A földrajzi közelség mellett mindig a tényleges légi kapcsolat számít.</p>

      <div class="sec grid g2">${REGION_INSIGHTS.map(x => `<div class="card" style="padding:14px 16px"><span class="pill ${x.v === 'good' ? 'ok' : x.v === 'maybe' ? 'est' : 'no'}">${x.v === 'good' ? 'Logikus' : x.v === 'maybe' ? 'Feltételesen' : 'Nem éri meg'}</span> <b>${x.t}</b><p class="sub" style="margin-top:6px">${x.d}</p></div>`).join('')}</div>

      <div class="sec card">
        <div class="sec-h"><div><h2>Karib-térség és Amerika – térkép</h2><p class="sub">Kattints egy repülőtérre: a vonalakon a három főre talált egyirányú jegyár. Görgetéssel nagyíthatsz.</p></div>
        <div class="legend"><span><i class="sw sq" style="background:#0e6e66"></i>ajánlott kapcsolat</span><span><i class="sw sq" style="background:#6f6a5f"></i>kapcsolat</span><span><i class="sw sq" style="background:#d03b3b"></i>nem éri meg</span></div></div>
        <div class="map-wrap">
          <div id="lmap" class="lmap" role="region" aria-label="Regionális légi kapcsolatok térképe"></div>
          <div class="map-side" id="mapside"></div>
        </div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Mennyibe kerül a régión belüli továbbutazás?</h2><p class="sub">Egyirányú jegyek. Skyscanner: egy főre, indikatív havi minimum. Booking.com: konkrét dátumon, három főre.</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Útvonal</th><th class="r">Skyscanner / fő</th><th class="r">Booking / család</th><th>Jellemző repülés</th></tr></thead><tbody>
          ${REGIONAL.map(r => `<tr><td>${r.from} → ${r.to}${r.bad ? ' <span class="pill no">kerülendő</span>' : r.good ? ' <span class="pill ok">ajánlott</span>' : ''}</td><td class="r" data-nopp>${r.sky}</td><td class="r">${r.fam ? (r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.fam} e Ft</a>` : r.fam + ' e Ft') : '–'}</td><td>${r.time}${r.note ? ` <span class="sub" style="display:inline">(${r.note})</span>` : ''}</td></tr>`).join('')}
        </tbody></table>
        <p class="note">* Az indikatív minimum átszállásos járat. A havi árak eltérő dátumokra vonatkoznak, nem feltétlenül adhatók össze.</p></div>
      </div>

      <div class="sec callout"><b>A kutatás egyik legérdekesebb eredménye:</b> a Bahamák + Curaçao helyett inkább Curaçaót és Arubát érdemes összekötni. A regionális jegyen a vizsgált példákban több mint 600 ezer Ft a különbség (764 e vs. 148 e), és egy teljes utazással töltött napot is megspórolhattok. <a href="#/utitervek/am-c">→ Curaçao + Aruba útiterv</a></div>

      <div class="sec grid g2">
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Ázsia</h3>
          <ul class="ticks" style="margin-top:8px">
            <li>A Maldív-szigetek nálunk csak Sri Lankával együtt: nyitott jegy (oda Colombo, haza Malé) + Colombo → Malé közvetlen (171 e Ft).</li>
            <li>Colombo → Malé külön vásárolva a Skyscanneren 40–43 e Ft/fő körül is megjelent – érdemes összevetni a multi-city jeggyel (<a href="#/utitervek/as-a">Sri Lanka + Maldív</a>).</li>
          </ul>
        </div>
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Afrika – három utazástípus</h3>
          <table style="margin-top:6px"><tbody>${AFRICA_TYPES.map(a => `<tr><td>${a[0]}</td><td><b>${a[1]}</b></td></tr>`).join('')}</tbody></table>
        </div>
      </div>`;

    const side = $('#mapside');
    const renderSide = sel => {
      const conns = REGIONAL.filter(r => r.a === sel || r.b === sel);
      side.innerHTML = `<h3 style="font-family:var(--serif);font-weight:650">${MAP_NODES[sel].name}</h3>
        <p class="sub"><a href="#/d/${MAP_NODES[sel].dest}">Úti cél oldala →</a></p>
        <ul class="clean fl-list">${conns.length ? conns.map(r => `<li><span>${r.from} → ${r.to}<br><span class="sub">${r.time}${r.note ? ' · ' + r.note : ''}</span></span><span class="p">${r.fam ? (r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.fam} e Ft</a>` : r.fam + ' e Ft') : '–'}</span></li>`).join('') : '<li class="sub">Nincs árazott kapcsolat.</li>'}</ul>`;
    };

    if (!window.L) { // offline: nincs térképkönyvtár
      $('#lmap').innerHTML = '<p class="sub" style="padding:20px">A térkép betöltéséhez internetkapcsolat kell (Leaflet + térképcsempék). A kapcsolatok listája jobbra és lent a táblázatban látható.</p>';
      renderSide(state.node);
      $('#lmap').insertAdjacentHTML('beforeend', `<div style="padding:0 20px 20px">${Object.entries(MAP_NODES).map(([k, n]) => `<button class="nodebtn" data-n="${k}">${n.name}</button>`).join(' ')}</div>`);
      main.querySelectorAll('.nodebtn').forEach(b => b.onclick = () => { state.node = b.dataset.n; save(); renderSide(state.node); });
      return;
    }

    if (leafletMap) { leafletMap.remove(); leafletMap = null; }
    const map = leafletMap = L.map('lmap', { scrollWheelZoom: true, zoomSnap: 0.25, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 12,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    map.fitBounds(L.latLngBounds(Object.values(MAP_NODES).map(n => n.ll)), { padding: [36, 36] });

    const lines = edges.map(e => {
      const pl = L.polyline([MAP_NODES[e.a].ll, MAP_NODES[e.b].ll], { color: colOf(e), weight: 2, opacity: .35, dashArray: e.bad ? '7 6' : null }).addTo(map);
      pl.bindTooltip(`<b>${e.from} → ${e.to}</b><br>${e.fam ? e.fam + ' e Ft (3 fő, egy irány)' : 'nincs családi ár'}<br><span style="color:#777">${e.time}</span>`, { sticky: true });
      pl._edge = e;
      pl._price = null;
      return pl;
    });
    MAP_EXTRA_EDGES.forEach(([a, b, t]) => L.polyline([MAP_NODES[a].ll, MAP_NODES[b].ll], { color: '#0e6e66', weight: 2, opacity: .7, dashArray: '2 5' }).bindTooltip(t, { sticky: true }).addTo(map));

    const markers = {};
    Object.entries(MAP_NODES).forEach(([k, n]) => {
      const m = L.circleMarker(n.ll, { radius: n.hub ? 9 : 7, color: '#0e6e66', weight: 3, fillColor: '#fff', fillOpacity: 1 }).addTo(map);
      m.bindTooltip(n.name, { permanent: true, direction: n.lab || 'top', className: 'node-lab', offset: n.lab === 'left' ? [-8, 0] : n.lab === 'right' ? [8, 0] : n.lab === 'bottom' ? [0, 8] : [0, -8] });
      m.on('click', () => select(k));
      markers[k] = m;
    });

    function select(sel) {
      state.node = sel; save();
      Object.entries(markers).forEach(([k, m]) => m.setStyle({ fillColor: k === sel ? '#0e6e66' : '#fff', radius: (MAP_NODES[k].hub ? 9 : 7) + (k === sel ? 2 : 0) }));
      lines.forEach(pl => {
        const e = pl._edge, on = e.a === sel || e.b === sel;
        pl.setStyle({ weight: on ? 4 : 2, opacity: on ? 1 : .3 });
        if (on) pl.bringToFront();
        if (pl._price) { map.removeLayer(pl._price); pl._price = null; }
        if (on && e.fam) {
          const A = MAP_NODES[e.a].ll, B = MAP_NODES[e.b].ll;
          const [P, Q] = e.b === sel ? [B, A] : [A, B];
          const f = e.b === 'NAS' || e.a === 'NAS' ? 0.45 : 0.6; // rövid Miami–Nassau szakasz
          const pos = [P[0] + (Q[0] - P[0]) * f, P[1] + (Q[1] - P[1]) * f];
          pl._price = L.marker(pos, { interactive: false, icon: L.divIcon({ className: 'price-pin', html: `<span style="border-color:${colOf(e)}">${e.fam} e</span>`, iconSize: null }) }).addTo(map);
        }
      });
      renderSide(sel);
    }
    select(state.node);
    setTimeout(() => map.invalidateSize(), 60);
  }

  // ═════════ LINKGYŰJTEMÉNY ═════════
  function viewLinks() {
    const a = (txt, url) => `<a href="${url}" target="_blank" rel="noopener">${txt}</a>`;
    main.innerHTML = `
      <div class="kicker">Repjegy- és szálláslinkek</div>
      <h1>Minden konkrét keresés egy helyen</h1>
      <p class="lede">A linkek a Booking.com-on az adott időpontra, két felnőttre és egy hároméves gyerekre beállított keresést nyitják meg. Az árakat nem rögzítik – foglalás előtt a menetidőt, csatlakozást, poggyászt és szobafeltételeket ellenőrizni kell.</p>

      <div class="sec">
        <div class="sec-h"><div><h2>Önálló úti célok – repülőjegyek</h2><p class="sub">Retúr, három főre. Dec.: 2026. dec. 29. – jan. 12. · Jan.: jan. 5–19. · Febr.: jellemzően febr. 9–23.</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th>${PERIODS.map(p => `<th>${p.label}</th>`).join('')}</tr></thead><tbody>
          ${PERIOD_FLIGHTS.map(f => `<tr><td>${destLink(f.dest, f.name)}</td>${['dec', 'jan', 'feb'].map(p => `<td>${a(f[p][0], f[p][1])}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Önálló úti célok – konkrét szállások</h2><p class="sub">Februári keresések. A dátumokat a kiválasztott repülőjegyhez kell igazítani.</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Kedvező</th><th>Magasabb kategória</th></tr></thead><tbody>
          ${STAY_LINKS.map(s => `<tr><td>${destLink(s.dest, s.name)}</td><td>${a(s.lo.name, s.lo.url)}</td><td>${a(s.hi.name, s.hi.url)}</td></tr>`).join('')}
        </tbody></table></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Útitervek repülőjegyei</h2><p class="sub">Multi-city jegyek a konkrét útitervekhez</p></div><a href="#/utitervek">→ Útitervek szállásokkal</a></div>
        <div class="card"><ul class="clean fl-list">
          ${ITINS.map(i => `<li><span>${a(i.name, i.flight.url)}<br><span class="sub">${i.flight.airline} · ${i.dates}</span></span><span class="p">${priceStr(i.flight.price)}</span></li>`).join('')}
        </ul></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>További multi-city keresések</h2></div></div>
        <div class="card"><ul class="clean fl-list">${MULTI_FLIGHTS.map(f => `<li>${a(f.name, f.url)}<span class="p">${typeof f.price === 'number' ? Ft(f.price) : f.price + ' Ft'}</span></li>`).join('')}</ul></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Regionális egyirányú járatok</h2></div><a href="#/regio">→ Térképen</a></div>
        <div class="card"><ul class="clean fl-list">${REGIONAL.filter(r => r.url).map(r => `<li>${a(r.from + ' → ' + r.to, r.url)}<span class="p">${r.fam} e Ft</span></li>`).join('')}</ul></div>
      </div>`;
  }

  // ═════════ LONDON ═════════
  function viewLondon() {
    state.detour = state.detour || 150;
    const render = () => {
      const D = state.detour;
      const rows = LON_VS_VIE.filter(r => r.vie != null).map(r => ({ ...r, lonTot: r.lon + D, diff: r.vie - (r.lon + D) })).sort((a, b) => b.diff - a.diff);
      const max = Math.max(...rows.map(r => Math.max(r.vie, r.lonTot)));
      const win = rows.filter(r => r.diff > 0).length;
      main.innerHTML = `
        <div class="kicker">London mint kiindulópont</div>
        <h1>Megéri Londonon keresztül utazni?</h1>
        <p class="lede">Londonból sok olyan karibi és amerikai célra van közvetlen járat, ahová Budapestről vagy Bécsből csak átszállással lehet eljutni. A kérdés: a londoni jegy annyival olcsóbb-e, hogy a kitérő is megérje?</p>

        <div class="sec callout"><b>Röviden:</b> London legnagyobb előnye nem feltétlenül az ár, hanem a sokkal szélesebb közvetlen karibi járatkínálat. Februárban a 250 e Ft-os kitérővel együtt csak Curaçaónál és a Bahamáknál (átszállásos londoni jeggyel) jön ki megtakarítás; <b>december végén</b> viszont a közvetlen London–Cancún járat (927 e vs. 1,67 M Ft Budapestről) kifejezetten ígéretes. Miamira Budapestről van a legolcsóbb jegy (KLM, 661 e Ft).</div>

        <div class="sec card">
          <div class="sec-h"><div><h2>Kitérő-kalkulátor</h2><p class="sub">Bécsi jegy vs. londoni jegy + a londoni kitérő teljes költsége (Budapest–London, poggyász, szállás, transzfer, ETA), febr. 9–23., 3 fő</p></div></div>
          <div class="controls" style="align-items:center">
            <div class="ctl" style="flex:1;min-width:260px">Kitérő költsége <input type="range" id="det" min="150" max="400" step="10" value="${D}" style="flex:1"> <b style="color:var(--ink);font-size:15px;min-width:70px">${D} e Ft</b></div>
            <div class="sub">A kutatás becslése: ${DETOUR_TOTAL}. <b style="color:var(--ink)">${win}</b> célnál olcsóbb Londonon át.</div>
          </div>
          <div class="legend" style="margin-bottom:8px"><span><i class="sw sq" style="background:var(--s1)"></i>Bécsből</span><span><i class="sw sq" style="background:var(--s2)"></i>Londonból + kitérő</span></div>
          ${rows.map(r => `<div class="lv-row">
            <div class="lv-lab">${destLink(r.dest, r.name)}</div>
            <div class="lv-bars"><div class="lv-bar" style="width:${r.vie / max * 100}%;background:var(--s1)"></div><div class="lv-bar" style="width:${r.lonTot / max * 100}%;background:var(--s2)"></div></div>
            <div class="lv-res ${r.diff > 0 ? 'win' : ''}"><b>${r.diff > 0 ? r.diff + ' e megtakarítás' : -r.diff + ' e többlet'}</b><span>${r.vie} e vs. ${r.lonTot} e</span></div></div>`).join('')}
          <p class="note">A londoni ár a legolcsóbb talált februári jegy (Bahamák, Maldív: átszállásos). Bécsi összehasonlító árak a korábbi keresésekből, néhol eltérő februári dátumra.</p>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Londoni repülőjegyek – február 9–23.</h2><p class="sub">Retúr, economy, 2 felnőtt + 1 hároméves</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Londonból</th><th>Bécsből</th><th class="r">London előnye (kitérő nélkül)</th></tr></thead><tbody>
            ${LON_VS_VIE.map(r => `<tr><td>${destLink(r.dest, r.name)}</td><td><a href="${r.url}" target="_blank" rel="noopener">${r.lonTxt}</a></td><td>${r.vieTxt}${r.bud ? `<br><span class="sub">Budapest: ${r.bud} e Ft</span>` : ''}</td><td class="r">${r.vie == null ? (r.note || '–') : r.vie - r.lon > 0 ? `<b>${r.vie - r.lon} e Ft</b>` : 'nincs'}${r.note && r.vie != null ? `<br><span class="sub">${r.note}</span>` : ''}</td></tr>`).join('')}
          </tbody></table></div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Londonból időszakonként</h2><p class="sub">Retúr, 3 fő, ezer Ft – a linkek az adott dátumra mutatnak</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Dec. 29. – jan. 12.</th><th>Jan. 5–19.</th><th>Febr. 9–23.</th></tr></thead><tbody>
            ${LON_PERIODS.map(r => `<tr><td>${destLink(r.dest, r.name)}</td>${['dec', 'jan', 'feb'].map(p => `<td>${r[p] ? `<a href="${r.urls[p]}" target="_blank" rel="noopener">${r[p]}</a>` : '–'}</td>`).join('')}</tr>`).join('')}
          </tbody></table><p class="note">* átszállásos. A többi szigetes jegyet a kereső közvetlenként jelölte.</p></div>
        </div>

        <div class="sec grid g2">
          <div class="card">
            <h3 style="font-family:var(--serif);font-weight:650">Mennyibe kerül eljutni Londonba?</h3>
            <table style="margin-top:8px"><tbody>${DETOUR.map(d => `<tr><td>${d[2] ? `<a href="${d[2]}" target="_blank" rel="noopener">${d[0]}</a>` : d[0]}</td><td class="r">${d[1]}</td></tr>`).join('')}
            <tr><td><b>Teljes többletköltség</b></td><td class="r"><b>${DETOUR_TOTAL}</b></td></tr></tbody></table>
            <p class="note">Magyar útlevéllel brit ETA kellhet, a gyereknek is, ha átlépitek a határellenőrzést.</p>
          </div>
          <div class="card">
            <h3 style="font-family:var(--serif);font-weight:650">Budapestről egy jegyen (febr. 9–23.)</h3>
            <ul class="clean fl-list" style="margin-top:6px">${BUD_OFFERS.map(o => `<li><span><a href="${o.url}" target="_blank" rel="noopener">${o.name}</a> · ${o.airline}${o.note ? `<br><span class="sub">${o.note}</span>` : ''}</span><span class="p">${Ft(o.price)}</span></li>`).join('')}</ul>
            <p class="note">Mindhárom összesen két átszállással oda-vissza. Gyakran ez jobb, mint a külön londoni jegy.</p>
          </div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Egyben vett multi-city jegyek: Budapest, Bécs vagy London?</h2><p class="sub">Februári konkrét keresések, 3 fő, ezer Ft – mindegyik út Budapestre érkezik vissza. A bécsi minták febr. 9-i, a többi febr. 16-i indulásra.</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Útvonal</th><th class="r">Budapest</th><th class="r">Bécs</th><th class="r">London</th></tr></thead><tbody>
            ${ORIGIN_MC.map(r => { const m = Math.min(r[1], r[2], r[3]); return `<tr><td>${r[0]}</td>${[1, 2, 3].map(i => `<td class="r ${r[i] === m ? 'best' : ''}">${r[i].toLocaleString('hu-HU')} e</td>`).join('')}</tr>`; }).join('')}
          </tbody></table>
          <p class="note">Ez az egyben megvett multi-city jegy. Ennél olcsóbb a „hosszú távú jegy egyben + regionális külön” konstrukció – lásd az Ajánlások oldal friss rangsorát.</p></div>
        </div>

        <div class="sec card">
          <h3 style="font-family:var(--serif);font-weight:650">A londoni kitérő valódi többletköltsége (friss példa)</h3>
          <table style="margin-top:8px"><tbody>${LON_DETOUR2.map(r => `<tr><td>${r[2] ? `<a href="${r[2]}" target="_blank" rel="noopener">${r[0]}</a>` : r[0]}</td><td class="r">${r[1]}</td></tr>`).join('')}<tr><td><b>Tervezési összeg</b></td><td class="r"><b>120–180 e Ft</b></td></tr></tbody></table>
          <p class="note">A reptéri szállást a tényleges indulási reptérhez kell igazítani, és a brit belépési engedélyt (ETA) is ellenőrizni kell. Az olcsóbb londoni jegyek előnye a plusz utazással és szállással nagyrészt eltűnik – egyik utat sem érdemes automatikusan Londonon át szervezni.</p>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>London mint plusz állomás</h2></div></div>
          <div class="grid g3">${LON_COMBOS.map(c => `<div class="card"><span class="pill ${VERDICT[c.verdict][0]}">${VERDICT[c.verdict][1]}</span><h3 style="font-family:var(--serif);font-weight:650;margin-top:6px">${c.name}</h3><p class="sub" style="margin-top:6px">${c.text}</p><a class="btn" href="${c.url}" target="_blank" rel="noopener">${c.price} – keresés →</a></div>`).join('')}</div>
        </div>

        <div class="sec grid g2">
          <div>
            <div class="sec-h"><div><h2>Teljes ár a legjobb indulási ponttal</h2><p class="sub">Febr., repjegy + szállás, M Ft; Londonnál 250 e kitérővel</p></div></div>
            <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th>${CATS.map(c => `<th class="r">${c.short}</th>`).join('')}<th>Indulás</th></tr></thead><tbody>
              ${LON_TOTALS.map(r => `<tr><td>${destLink(r[1], r[0])}</td>${r[2].map(v => `<td class="r">${dec(v, 2)}</td>`).join('')}<td>${r[3]}</td></tr>`).join('')}
            </tbody></table><p class="note">* A dominikai szállásárak a rövidebb Bayahibe-mintákból extrapolálva.</p></div>
          </div>
          <div>
            <div class="sec-h"><div><h2>Honnan induljatok?</h2><p class="sub">Keresési stratégia régiónként</p></div></div>
            <div class="card tbl-wrap"><table><thead><tr><th>Régió</th><th>Elsődleges</th><th>Alternatíva</th></tr></thead><tbody>
              ${ORIGIN_STRATEGY.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('')}
            </tbody></table></div>
          </div>
        </div>`;
      const sl = $('#det'); sl.oninput = () => { state.detour = +sl.value; save(); render(); $('#det').focus(); };
    };
    render();
  }

  // ═════════ KARIBI SZIGETEK ═════════
  function viewCarib() {
    state.cbCat = state.cbCat ?? 1;
    const render = () => {
      const c = state.cbCat;
      const rows = CARIB_LIST.map(n => DB.find(r => r.name === n)).filter(Boolean).map(r => ({ r, v: r.feb && r.feb[c] != null ? r.feb[c] : null }))
        .sort((a, b) => (a.v ?? 99) - (b.v ?? 99));
      const max = Math.max(...rows.map(x => x.v || 0));
      const sc = n => `<span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
      main.innerHTML = `
        <div class="kicker">Karibi szigetek</div>
        <h1>Melyik karibi sziget – és melyikkel kötnétek össze?</h1>
        <p class="lede">A korábbi célok (Curaçao, Aruba, Bahamák, Dominika, Mexikó) mellé két új sziget került: Saint Lucia és Barbados (Antigua a gyengébb snorkel, Jamaica a biztonság miatt kimaradt). Különösen ígéretesek – akár jobb és olcsóbb nyaralás, mint egy Miami + Bahamák út.</p>

        <div class="sec">
          <div class="sec-h"><div><h2>Az új karibi rangsor</h2></div></div>
          <div class="grid g3">${CARIB_RANK.map((x, i) => `<a class="fcard" href="${x.href}"><div class="ph" style="background-image:url('${IMG(x.img, 700)}')"></div><div class="bd"><div class="rank">${i + 1}. · ${x.tag}</div><h3>${x.name}</h3><p>${x.why}</p></div></a>`).join('')}</div>
        </div>

        <div class="sec card">
          <div class="sec-h"><div><h2>Kibővített karibi árlista</h2><p class="sub">Februári indulás, Magyarországról vagy Bécsből szervezve, a londoni kitérővel együtt ahol indokolt. Repjegy + szállás, 3 fő.</p></div>
          <div class="ctl">${seg('cbc', CATS.map(k => [k.id, k.label]), c)}</div></div>
          ${rows.map(({ r, v }) => `<div class="hb-row" style="grid-template-columns:220px 1fr"><div style="font-size:14px">${r.it ? `<a href="#/utitervek/${r.it}">${r.name}</a>` : `<a href="#/d/${r.id || r.dests[r.dests.length - 1]}">${r.name}</a>`}${r.isl || r.name.includes('Saint Lucia') || r.name.includes('Barbados') ? ' <span class="pill ok" style="font-size:10px">új</span>' : ''}</div>
            <div>${v != null ? `<div class="hb-bar" style="width:${v / max * 80}%;background:${TIER_COL[c]}"><span class="hb-val">${dec(v, 2)} M Ft</span></div>` : `<span class="sub">nincs ${CATS[c].label.toLowerCase()} becslés (B: ${M(r.feb[1])})</span>`}</div></div>`).join('')}
          <p class="note">Az új szigeteknél az A és C érték becsült. A kombinált utak szállásösszegei a 14 éjszakás mintákból arányosítva.</p>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Melyik sziget milyen élményt ad?</h2><p class="sub">1–5 pont, szubjektív értékelés a családi szempontokra (nem hivatalos biztonsági minősítés)</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Strand</th><th>Snorkel</th><th>Természet</th><th>Család</th><th>Ár-érték</th></tr></thead><tbody>
            ${CARIB_SCORES.map(([n, id, ...s]) => `<tr><td>${destLink(id, n)}</td>${s.map(v => `<td>${sc(v)}</td>`).join('')}</tr>`).join('')}
          </tbody></table></div>
        </div>

        <div class="sec grid g2">
          <div>
            <div class="sec-h"><div><h2>Kombinációk</h2></div></div>
            <div class="card tbl-wrap"><table><tbody>${CARIB_COMBOS.map(([n, k, t, h]) => `<tr><td>${h ? `<a href="${h}">${n}</a>` : n}</td><td><span class="pill ${k}">${t}</span></td></tr>`).join('')}</tbody></table>
            <p class="note">Regionális jegyek (febr. 16., 3 fő, egy irány): Barbados → Saint Lucia 162 e Ft (40 perc).</p></div>
          </div>
          <div>
            <div class="sec-h"><div><h2>Honnan induljatok? (február)</h2><p class="sub">Retúr, 3 fő</p></div></div>
            <div class="card tbl-wrap"><table><thead><tr><th>Sziget</th><th class="r">Budapest</th><th class="r">Bécs</th><th class="r">London</th></tr></thead><tbody>
              ${ISLAND_ORIGINS.map(r => `<tr><td>${destLink(r[1], r[0])}</td><td class="r">${r[2]}</td><td class="r">${r[3]}</td><td class="r">${r[4]}</td></tr>`).join('')}
            </tbody></table><p class="note">* több átszállás. A 200–390 e Ft-os londoni kitérővel Barbadosra, Saint Luciára és Antiguára inkább Bécsből érdemes indulni, ha megfelelő a csatlakozás.</p></div>
          </div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Téli időjárás</h2></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th class="r">Nappal</th><th class="r">Tengervíz</th><th>Jelleg</th></tr></thead><tbody>
            ${[['Barbados', '28–30 °C', '26–28 °C', 'Meleg, viszonylag száraz'], ['Saint Lucia', '28–30 °C', '27 °C', 'Meleg, időnként záporos'], ['Curaçao', '29–31 °C', '26–27 °C', 'Meleg, szárazabb'], ['Bahamák', '24–27 °C', '23–25 °C', 'Változékonyabb'], ['Miami', '23–26 °C', '22–24 °C', 'Hidegfrontok is lehetnek']].map(w => `<tr><td>${w[0]}</td><td class="r">${w[1]}</td><td class="r">${w[2]}</td><td>${w[3]}</td></tr>`).join('')}
          </tbody></table></div>
        </div>`;
      main.querySelectorAll('[data-cbc]').forEach(b => b.onclick = () => { state.cbCat = +b.dataset.cbc; save(); render(); });
    };
    render();
  }

  // ═════════ REPJEGY VS SZÁLLÁS ═════════
  function viewSplit() {
    const stayBy = Object.fromEntries(STAY_BANDS.map(s => [s.name, s]));
    const mid = a => (a[0] + a[1]) / 2;
    const render = () => {
      const c = state.splitCat;
      const rows = SPLIT.map(s => ({ ...s, f: mid(s.flight), s: mid(stayBy[s.stay].c[c]), sr: stayBy[s.stay].c[c] }))
        .map(r => ({ ...r, t: r.f + r.s })).sort((a, b) => a.t - b.t);
      const max = Math.max(...rows.map(r => r.t));
      main.innerHTML = `
        <div class="kicker">Repjegy vs. szállás</div>
        <h1>Mennyi ebből a repülőjegy, és mennyi a szállás?</h1>
        <p class="lede">Hiába olcsóbb a Miamiba szóló repjegy, mint a Sri Lankára szóló – a szálláson akár egymillió forinttal többet költhettek.</p>
        <div class="sec card">
          <div class="controls"><div class="ctl">Szállás ${seg('sc', CATS.map(x => [x.id, x.label]), c)}</div>
          <div class="legend"><span><i class="sw sq" style="background:var(--s1)"></i>Repülőjegy</span><span><i class="sw sq" style="background:var(--s2)"></i>Szállás</span></div></div>
          ${rows.map((r, i) => `<div class="sb-row" data-tip="${i}"><div class="sb-lab">${esc(r.name)}</div>
            <div class="sb-bar"><div class="sb-seg" style="width:${r.f / max * 100}%;background:var(--s1)"></div><div class="sb-seg" style="width:${r.s / max * 100}%;background:var(--s2)"></div></div>
            <div class="sb-tot">${dec(r.t / 1000, 2)} M</div></div>`).join('')}
          <p class="note">Februári repjegysáv közepe + a szállássáv közepe (12–13 éj), három főre. Sávközepekből számolva, ezért kissé eltérhet az ár-összehasonlítás kerekített értékeitől.</p>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Reális repülőjegy-sávok</h2><p class="sub">Három főre, oda-vissza, ezer Ft. Több átszállásos fapados konstrukciók kiszűrve.</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th>${PERIODS.map(p => `<th class="r">${p.label}</th>`).join('')}</tr></thead><tbody>
            ${FLIGHT_BANDS.map(f => `<tr><td>${f.name}</td>${PERIODS.map(p => {
              const lo = Math.min(...PERIODS.map(q => f[q.id][0]));
              return `<td class="r ${f[p.id][0] === lo ? 'best' : ''}">${eFt(f[p.id][0])}–${eFt(f[p.id][1])}${f.est && f.est.includes(p.id) ? '*' : ''}</td>`;
            }).join('')}</tr>`).join('')}
          </tbody></table><p class="note">* Extrapolált becslés. Az átszállások számát ellenőrizték, de nem minden járat teljes menetidejét.</p></div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Szállássávok kategóriánként</h2><p class="sub">Februári Booking.com keresések, kb. 12–13 éjszakára, ezer Ft, az egész családnak</p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th>${CATS.map(x => `<th class="r">${x.short} – ${x.label}</th>`).join('')}</tr></thead><tbody>
            ${STAY_BANDS.map(s => `<tr><td>${s.name}</td>${s.c.map(r => `<td class="r">${eFt(r[0])}–${eFt(r[1])}</td>`).join('')}</tr>`).join('')}
          </tbody></table></div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Bécs vagy Budapest?</h2><p class="sub">Skyscanner indikatív februári minimumárak, <b>egy utasra</b></p></div></div>
          <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th class="r">Budapest</th><th class="r">Bécs</th></tr></thead><tbody>
            ${PER_PERSON.map(([n, b, v]) => `<tr><td>${n}</td><td class="r ${b && (!v || b < v) ? 'best' : ''}">${b ? Ft(b) : '–'}</td><td class="r ${v && (!b || v < b) ? 'best' : ''}">${v ? Ft(v) : '–'}</td></tr>`).join('')}
          </tbody></table>
          <p class="note">A gondolatjel azt jelenti, hogy a havi minimumajánlatok között nem volt megfelelő hosszúságú út – nem azt, hogy nincs járat. Sri Lankára és a Maldív-szigetekre érdemes Bécsből keresni; három jegynél a különbség jelentős, de a bécsi reptérre jutás és parkolás is pénz.</p></div>
        </div>`;
      main.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => { state.splitCat = +b.dataset.sc; save(); render(); });
      bindTips(main, i => { const r = rows[i]; return `<b>${r.name}</b><div class="tr"><span>Repjegy (febr.)</span><span>${eFt(r.flight[0])}–${eFt(r.flight[1])}</span></div><div class="tr"><span>Szállás (${CATS[c].label})</span><span>${eFt(r.sr[0])}–${eFt(r.sr[1])}</span></div><div class="tn">Ezer Ft, három főre</div>`; });
    };
    render();
  }

  // ═════════ KOMBINÁLT UTAK ═════════
  function viewCombos() {
    main.innerHTML = `
      <div class="kicker">Kombinált utak</div>
      <h1>Egy nagyváros + egy trópusi hely</h1>
      <p class="lede">Két hétre legfeljebb két fő szálláshely. New York + Miami + egy harmadik karibi sziget kombinációját hároméves gyerekkel nem érdemes erőltetni – túl sok idő menne el utazással.</p>

      <div class="sec">
        <div class="sec-h"><div><h2>Hogyan osztanám fel a két hetet?</h2></div></div>
        <div class="card">${SPLITS_2W.map(([n, a, x, b, y]) => `
          <div style="display:grid;grid-template-columns:180px 1fr;gap:12px;align-items:center;margin:6px 0">
            <div style="font-size:14px;font-weight:500">${n}</div>
            <div class="itin" style="margin:0"><div style="flex:${x}">${a} · ${x} éj</div><div style="flex:${y}">${b} · ${y} éj</div></div>
          </div>`).join('')}</div>
      </div>

      <div class="sec grid g2">
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Ázsia felé: stopoverrel</h3>
          <p class="sub" style="margin-top:6px">Két emészthető hosszúságú repülés, közte rendes alvással és akár egy kis városnézéssel (Doha, Dubai).</p>
        </div>
        <div class="card">
          <h3 style="font-family:var(--serif);font-weight:650">Amerika felé: a nagyváros legyen a stopover</h3>
          <p class="sub" style="margin-top:6px">Ne közvetlenül a hosszú transzatlanti repülés után szálljatok újabb gépre. Külön jegyes konstrukciónál hazafelé is legyen legalább egy éjszaka tartalék.</p>
        </div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Miami – megéri egyáltalán?</h2><p class="sub">Ha New York is érdekel, inkább onnan közvetlenül a Karib-térségbe, Miami kihagyásával.</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Kombináció</th><th>Ajánlanám?</th><th>Indok</th></tr></thead><tbody>
          ${MIAMI_DECISION.map(([n, k, a, w]) => `<tr><td>${n}</td><td><span class="pill ${k === 'yes' ? 'ok' : k === 'maybe' ? 'est' : ''}">${a}</span></td><td>${w}</td></tr>`).join('')}
        </tbody></table></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>New Yorkból közvetlenül a Karib-térségbe</h2><p class="sub">Közvetlen, egyirányú jegyek három főre – meglepően sokat számít, melyik nap repültök tovább</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Útvonal</th><th class="r">Febr. 13., szombat</th><th class="r">Febr. 16., kedd</th></tr></thead><tbody>
          ${NY_ONEWAY.map(([n, a, b]) => `<tr><td>${n}</td><td class="r">${eFt(a)} Ft</td><td class="r ${b ? 'best' : ''}">${b ? eFt(b) + ' Ft' : 'nincs találat'}</td></tr>`).join('')}
        </tbody></table>
        <p class="note">A New York-i tartózkodás hosszát nem érdemes mereven rögzíteni: két nappal tovább maradni is olcsóbb lehet, ha a következő jegyen félmilliót spóroltok.</p></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Konkrét multi-city repülőjegyek</h2><p class="sub">Februári keresések, három főre, minden szakasz. A linkek a Booking.com keresést nyitják meg.</p></div></div>
        <div class="card"><ul class="clean fl-list">
          ${MULTI_FLIGHTS.map(f => `<li><a href="${f.url}" target="_blank" rel="noopener">${f.name}</a><span class="p">${typeof f.price === 'number' ? Ft(f.price) : f.price + ' Ft'}</span></li>`).join('')}
        </ul>
        <p class="note">Az olcsóbb multi-city találatok némelyike a teljes út során három átszállást tartalmaz – a legolcsóbbat nem érdemes automatikusan választani.</p></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Kombinációk árai</h2></div><a href="#/arak">→ Interaktív összehasonlítás</a></div>
        <div class="card">${priceTable(PRICE_COMBO)}</div>
      </div>`;
  }

  // ═════════ IDŐZÍTÉS ═════════
  function viewTiming() {
    const max = Math.max(...SAVINGS.map(s => s[1]));
    main.innerHTML = `
      <div class="kicker">Időzítés és repülés</div>
      <h1>Február: lényegesen olcsóbb, ugyanolyan jó idő</h1>
      <p class="lede">Ha nem fontos a szilvesztert külföldön tölteni, a január vagy a február jóval jobb választás. Sri Lanka és Zanzibár esetében már január első hete is kedvező lehet.</p>

      <div class="sec card">
        <div class="sec-h"><div><h2>Mennyit nyertek a februári indulással?</h2><p class="sub">December végéhez képest, középkategóriás szállással, repjegy + szállás</p></div></div>
        ${SAVINGS.map(([n, v]) => `<div class="hb-row"><div style="font-size:14px">${n}</div><div><div class="hb-bar" style="width:${v / max * 82}%"><span class="hb-val">${eFt(v)} Ft</span></div></div></div>`).join('')}
        <p class="note">Becsült megtakarítás. Kivétel: Curaçao és Miami január elején még kicsit olcsóbb, mint februárban.</p>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Repülési komfort kisgyerekkel</h2><p class="sub">Javasolt útvonalak, jellemző menetidő átszállással együtt – nem garantált járatidők</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Logikus átszállás</th><th class="r">Menetidő</th><th>Komfort</th></tr></thead><tbody>
          ${COMFORT.map(c => `<tr><td>${destLink(c.dest, c.name)}</td><td>${c.via}</td><td class="r">${c.time}</td><td><span class="comfort" aria-hidden="true">${[1, 2, 3, 4].map(i => `<i class="${i <= c.level ? 'f' : ''}"></i>`).join('')}</span> ${COMFORT_LABEL[c.level]}</td></tr>`).join('')}
        </tbody></table>
        <p class="note">A közvetlen bécsi–maléi járat kb. kilencórás. Sri Lankára kb. tízórányi tényleges repülés kell, ehhez jön az átszállás. Costa Rica és Mexikó esetében már a repülési idő is meghaladhatja a 13 órát.</p></div>
      </div>

      <div class="sec callout"><b>Február vége is jó lehet:</b> Sri Lanka febr. 22. – márc. 8. között 802 e Ft-ért (vs. 942 e Ft febr. elején), Zanzibár 867 e Ft-ért – de ez utóbbi több átszállással; a kényelmesebb Ethiopian-opció 980 e Ft.</div>`;
  }

  // ═════════ KERET ═════════
  function viewBudget() {
    const render = () => {
      const X = state.budget;
      const minV = 1, maxV = 7;
      const pct = v => ((v - minV) / (maxV - minV) * 100).toFixed(2) + '%';
      const status = t => {
        let k = -1; t.forEach((r, i) => { if (r[0] <= X + 1e-9) k = i; });
        if (k < 0) return { k, html: `<b>Nem fér bele</b>${M(t[0][0])} Ft-tól`, out: true };
        const up = t[k][1];
        return { k, html: `<b>${TIER_NAMES[k]}</b>${X >= up ? (X - up < 0.05 ? 'pont belefér' : `+ ${dec((X - up) * 1000, 0)} e Ft tartalék`) : 'beleférhet'}` };
      };
      const rows = BUDGET_TIERS.map(b => ({ ...b, st: status(b.t) }));
      const fit = rows.filter(r => r.st.k >= 0).length;
      const ladIdx = BUDGET_PICKS.reduce((acc, p, i) => (p[0] <= X + 1e-9 ? i : acc), -1);
      const bandIdx = [1, 1.5, 2, 2.5, 3, 4, 5].reduce((acc, lo, i) => (lo <= X ? i : acc), 0);
      main.innerHTML = `
        <div class="kicker">Mit kaptok a keretért?</div>
        <h1>Nem 2–2,5 millió körül kell optimalizálni</h1>
        <p class="lede">Inkább azt érdemes nézni, hogy a keret emelésével milyen plusz élményt, szállásminőséget és kényelmet kaptok. Egy 3,5 milliós út is lehet jobb ár-érték arányú, mint egy 1,8 milliós, ha sokkal különlegesebb.</p>

        <div class="sec card">
          <div class="slider-box">
            <div><div class="sub">Teljes családi keret</div><div class="big-num">${dec(X, 1)} M Ft</div></div>
            <div><input type="range" id="bud" min="1" max="7" step="0.1" value="${X}" aria-label="Költségkeret millió forintban">
            <div class="ticks-row">${[1, 2, 3, 4, 5, 6, 7].map(t => `<span>${t} M</span>`).join('')}</div></div>
          </div>
          <p style="margin:14px 0 4px"><b>${fit} / ${rows.length}</b> útvonal jöhet szóba az alsó becslés alapján.</p>
          <div class="legend" style="margin:6px 0 10px">${TIER_NAMES.map((n, i) => `<span><i class="sw sq" style="background:${TIER_COL[i]}"></i>${n}</span>`).join('')}<span><i class="sw sq" style="background:var(--ink);width:3px"></i>a ti keretetek</span></div>
          <div class="bt-row" style="min-height:20px"><div></div><div class="bt-track" style="height:16px">${[1, 2, 3, 4, 5, 6, 7].map(t => `<span class="dr-tick" style="left:${pct(t)}">${t} M</span>`).join('')}</div><div></div></div>
          ${rows.map((r, i) => `<div class="bt-row" data-tip="${i}">
            <div style="font-size:14px;padding-left:8px">${esc(r.name)}</div>
            <div class="bt-track">${r.t.map((s, j) => `<div class="bt-seg s${j}" style="left:${pct(s[0])};width:calc(${pct(s[1])} - ${pct(s[0])} - 2px);background:${TIER_COL[j]}"></div>`).join('')}<div class="bt-line" style="left:${pct(X)}"></div></div>
            <div class="bt-res ${r.st.out ? 'out' : ''}">${r.st.html}</div></div>`).join('')}
          <p class="note">Teljes nyaralás: repjegy, szállás, étkezés, helyi közlekedés, biztosítás és néhány program, februári indulással, kb. két hétre. A felső ársávok kibővített becslések, nem ellenőrzött csomagárak.</p>
        </div>

        <div class="sec grid g2">
          <div>
            <div class="sec-h"><div><h2>Melyiket választanám?</h2><p class="sub">Keretenként első és második választás</p></div></div>
            <div class="ladder">${BUDGET_PICKS.map((p, i) => `<div class="lad ${i === ladIdx ? 'on' : ''}"><div class="k">${p[0] >= 6 ? '6 M+' : dec(p[0], p[0] % 1 ? 1 : 0) + ' M'}</div><div>${p[1]}</div><div class="s2">${p[2]}</div></div>`).join('')}</div>
            <p class="note">Frissített javaslat (repjegy + szállás, a konkrét útitervek alapján): ${BEST_BY_BUDGET.map(b => `<b>${b[0]}</b>: ${b[1]}`).join(' · ')}.</p>
          </div>
          <div>
            <div class="sec-h"><div><h2>Hol érdemes többet költeni?</h2><p class="sub">Mennyire nő az élmény a keret emelésével – nagyobbtól a kisebbig</p></div></div>
            <div class="card"><ol class="clean gain">${SPEND_GAIN.map(g => `<li>${g}</li>`).join('')}</ol>
            <p class="note">Sri Lankán kevés pénzből is van szép medencés szállás; Tanzániában a nagyobb keret új élményt nyit, pl. többnapos privát szafarit.</p></div>
          </div>
        </div>

        <div class="sec">
          <div class="sec-h"><div><h2>Milyen élmény fér bele az egyes sávokba?</h2></div></div>
          <div class="bands">${BUDGET_BANDS.map((b, i) => `<div class="band ${i === bandIdx ? 'on' : ''}" ${b.optimistic ? 'style="opacity:.85"' : ''}>
            <div class="rg">${b.range}</div><div class="tt">${b.title}</div><ul>${b.items.map(x => `<li>${x}</li>`).join('')}</ul>
            ${b.note ? `<p class="note">${b.note}</p>` : ''}${b.unverified ? '<p class="note"><span class="pill est">becslés</span> nincs dátumra ellenőrizve</p>' : ''}</div>`).join('')}</div>
        </div>`;
      const sl = $('#bud');
      sl.oninput = () => { state.budget = +sl.value; save(); render(); $('#bud').focus(); };
      bindTips(main, i => { const r = rows[i]; return `<b>${r.name}</b>${r.t.map((s, j) => `<div class="tr"><span>${TIER_NAMES[j]}</span><span>${M(s[0])}–${M(s[1])}</span></div>`).join('')}<div class="tn">Teljes nyaralás, millió Ft</div>`; });
    };
    render();
  }

  // ═════════ ÉLMÉNY ═════════
  function viewExperience() {
    const dots = n => `<span class="dots" aria-label="${n}/5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
    main.innerHTML = `
      <div class="kicker">Élmény és időjárás</div>
      <h1>Hol mit kaptok?</h1>
      <p class="lede">A Maldív-szigeteken, Curaçaón és Cozumelen a legjobb az esély a víz alatti élményre. Egy hároméves gyereknél viszont a nyugodt, sekély strand legalább annyira fontos, mint a korallzátony.</p>

      <div class="sec">
        <div class="sec-h"><div><h2>Utazási tanácsadói rangsor</h2><p class="sub">Költség, változatosság, kényelem hároméves gyerekkel, időjárás és közlekedés együtt</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Útvonal</th><th class="r">Középkat. célár</th><th>Változatosság</th><th>Utazási kényelem</th><th>Ár-érték</th></tr></thead><tbody>
          ${ADVISOR.map(([n, it, p, v, k, e, d]) => `<tr><td>${it ? `<a href="#/utitervek/${it}">${n}</a>` : destLink(d, n)}</td><td class="r">${p}</td><td>${dots(v)}</td><td>${dots(k)}</td><td>${dots(e)}</td></tr>`).join('')}
        </tbody></table><p class="note">* A szafari külön költség. Karibi szigetek részletes pontozása: <a href="#/karib">Karibi szigetek →</a></p></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Élménypontok</h2><p class="sub">A kutató saját értékelése a ti szempontjaitokra, ötfokú skálán</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th>Strand</th><th>Snorkel</th><th>Természet</th><th>Család</th></tr></thead><tbody>
          ${SCORES.map(([n, id, ...s]) => `<tr><td>${destLink(id, n)}</td>${s.map(v => `<td>${dots(v)} <span class="sub" style="display:inline">${v}</span></td>`).join('')}</tr>`).join('')}
        </tbody></table></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Februári éghajlat</h2><p class="sub">Jellemző tartományok, nem előrejelzés</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Úti cél</th><th class="r">Nappal</th><th class="r">Tengervíz</th><th>Jelleg</th></tr></thead><tbody>
          ${WEATHER.map(w => `<tr><td>${w[0]}</td><td class="r">${w[1]}</td><td class="r">${w[2]}</td><td>${w[3]}</td></tr>`).join('')}
        </tbody></table></div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Rangsorok</h2></div></div>
        <div class="grid g3">${RANKINGS.map(([t, l]) => `<div class="card rk"><h3 style="font-family:var(--serif);font-weight:650">${t}</h3><ol>${l.map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>
      </div>`;
  }

  // ═════════ TEENDŐK ═════════
  function viewTodo() {
    const done = JSON.parse(localStorage.getItem('trip-check') || '{}');
    main.innerHTML = `
      <div class="kicker">Teendők és korlátok</div>
      <h1>Mit kell még ellenőrizni?</h1>
      <p class="lede">A kipipált tételeket a böngésző megjegyzi.</p>
      <div class="sec card chk">${CHECKLIST.map((c, i) => `<label class="${done[i] ? 'done' : ''}"><input type="checkbox" data-i="${i}" ${done[i] ? 'checked' : ''}><span>${c}</span></label>`).join('')}</div>
      <div class="sec">
        <div class="sec-h"><div><h2>A kutatás korlátai</h2></div></div>
        <div class="card"><ul class="ticks">${LIMITS.map(l => `<li>${l}</li>`).join('')}</ul>
        <p class="note">Források: <a href="https://www.booking.com/" target="_blank" rel="noopener">Booking.com</a>, <a href="https://www.skyscanner.hu/" target="_blank" rel="noopener">Skyscanner</a>, 2026. november 28-i keresések. Több helyszínen időszakonként 10–30 szállást vizsgáltak. Képek: Wikimedia Commons. Videók: YouTube.</p></div>
      </div>`;
    main.querySelectorAll('input[type=checkbox]').forEach(cb => cb.onchange = () => {
      done[cb.dataset.i] = cb.checked; localStorage.setItem('trip-check', JSON.stringify(done));
      cb.parentElement.classList.toggle('done', cb.checked);
    });
  }

  // ═════════ ÚTI CÉL ═════════
  function viewDest(d) {
    const p = d.price && priceById[d.price];
    const bt = d.budget && BUDGET_TIERS.find(b => b.name === d.budget);
    const sc = d.scores && SCORES.find(s => s[1] === d.scores);
    const combos = PRICE_COMBO.filter(c => c.dests.includes(d.id));
    const yt = v => `https://www.youtube.com/watch?v=${v.id}`;
    const pf = PERIOD_FLIGHTS.find(f => f.dest === d.id);
    const its = ITINS.filter(i => i.stays.some(s => s[2] === d.id));
    const itStays = ITINS.flatMap(i => i.stays.filter(s => s[2] === d.id).map(s => [i, s[0], s[1], s[3]]));
    // önálló szálláslinkek hozzáfűzése (ha még nincs ilyen nevű)
    const sl = STAY_LINKS.find(s => s.dest === d.id);
    const stays = d.stays.slice();
    const parseK = str => {
      const s = str.split('/')[0].replace(/ /g, ' ');
      const num = parseFloat(s.replace(/[^\d,]/g, '').replace(',', '.'));
      return /M/.test(s) ? num * 1000 : /\be\b/.test(s) ? num : num / 1000;
    };
    if (sl) [sl.lo, sl.hi].forEach(s => {
      const [nm, pr] = s.name.split(' – ');
      const k = parseK(pr), w = nm.split(' ')[0];
      if (!stays.some(x => x.name.startsWith(w) && Math.abs(parseK(x.price) - k) / k < 0.02))
        stays.push({ name: nm, rating: null, price: pr.replace(' e ', ' e Ft ').replace(' M ', ' M Ft '), url: s.url, note: 'Februári minta' });
    });
    d = { ...d, stays };
    const facts = [];
    if (p && p.feb) facts.push([`${M(p.feb[0])} – ${M(p.feb[2])}`, 'Febr. repjegy + szállás']);
    if (bt) facts.push([`${M(bt.t[0][0])} – ${M(bt.t[2][1])}`, 'Teljes nyaralás (febr.)']);
    if (d.comfort) facts.push([d.comfort[1], 'Repülés · ' + d.comfort[0]]);
    if (d.weather) facts.push([d.weather[0], 'Nappal februárban'], [d.weather[1], 'Tengervíz']);

    main.innerHTML = `
      <div class="hero" style="background-image:url('${IMG(d.hero, 1600)}')">
        <div class="hero-in"><div class="kicker">${REGIONS.find(r => r.id === d.region).name}</div><h1>${d.name}</h1><p>${d.tagline}</p></div>
      </div>
      ${facts.length ? `<div class="facts">${facts.map(f => `<div class="fact"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>` : ''}

      ${BEST[d.id] ? (() => { const b = BEST[d.id]; const inB = ['mexiko','costarica','dominika','curacao','aruba','barbados','saintlucia','srilanka','maldiv','newyork','miami'].includes(d.id);
        return `<div class="sec card best">
          <div class="best-head"><div><div class="kicker">Így érdemes menni</div><h2>Mikor, honnan, hogyan – a legjobb konstrukció</h2></div>
            <div class="best-price"><span>Tipikus végösszeg</span><b>${b.price}</b><span>${b.priceNote}</span></div></div>
          <div class="best-grid">
            ${[['Mikor', b.when], ['Repülés', b.flight], ['Átszállás, továbbutazás', b.transfer], ['Hol aludjatok', b.stay], ['Legjobb kombináció', b.combo], ['Tipp', b.tip]].map(([t, v]) => `<div class="best-row"><div class="best-k">${t}</div><div class="best-v">${v}</div></div>`).join('')}
          </div>
          <p class="note">Repjegy + szállás, a teljes családra (3 fő). Étkezés, transzfer, autó, programok nélkül.${inB ? ' Saját változatot az <a href="#/epito">útvonal-építőben</a> rakhattok össze.' : ''}</p>
        </div>`; })() : ''}

      ${its.length ? `<div class="sec"><div class="sec-h"><div><h2>Útitervek ezzel a hellyel</h2><p class="sub">Repjegy + szállás A / B / C, február 9–23.</p></div><a href="#/epito">→ Saját változat az útvonal-építőben</a></div>
        <div class="grid g3">${its.map(i => `<a class="fcard" href="#/utitervek/${i.id}"><div class="ph" style="background-image:url('${IMG(i.img, 600)}')"></div><div class="bd"><span class="pill ${VERDICT[i.verdict][0]}">${VERDICT[i.verdict][1]}</span><h3>${i.name}</h3><div class="abc">${i.totals.map((t, k) => `<span><i>${CATS[k].short}</i>${t == null ? '–' : typeof t === 'number' ? dec(t, 2) + ' M' : t}</span>`).join('')}</div><p>${i.nights.map(n => n[0] + ' ' + n[1] + ' éj').join(' → ')}</p></div></a>`).join('')}</div></div>` : ''}

      ${d.cautions.length ? `<div class="sec riskbox"><b>🔺 Amire figyelni kell</b><ul>${d.cautions.map(c => `<li>${c}</li>`).join('')}</ul></div>` : ''}
      <div class="sec split">
        <div>
          <div class="kicker">Vlog</div>
          <div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${d.video.id}?rel=0" title="${esc(d.video.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
          <p class="vmeta"><b>${esc(d.video.title)}</b> · ${esc(d.video.ch)} · <a href="${yt(d.video)}" target="_blank" rel="noopener">megnyitás YouTube-on</a>
          ${d.alt ? `<br>Még egy jó videó: <a href="${yt(d.alt)}" target="_blank" rel="noopener">${esc(d.alt.title)}</a> (${esc(d.alt.ch)})` : ''}</p>
        </div>
        <div>
          <div class="kicker">A legjobb dolgok</div>
          <ul class="ticks">${d.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
          <div class="callout" style="margin-top:16px"><b>Hogyan tervezném?</b> ${d.plan}</div>
          ${d.itinerary ? `<div style="margin-top:14px"><div class="itin">${d.itinerary.map(it => `<div style="flex:${it[1]}" title="${it[2]}">${it[0]} · ${it[1]} éj</div>`).join('')}</div><p class="note" style="margin-top:4px">${d.itinerary.map(it => `${it[0]}: ${it[2]}`).join(' · ')}</p></div>` : ''}
        </div>
      </div>

      <div class="sec">
        <div class="sec-h"><div><h2>Képek</h2></div></div>
        <div class="gallery">${d.gallery.map(([f, c]) => `<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener"><figure><img loading="lazy" src="${IMG(f, 700)}" alt="${esc(c)}" onerror="this.closest('a').remove()"><figcaption>${c}</figcaption></figure></a>`).join('')}</div>
      </div>

      <details class="sec more"><summary>Részletes adatok: árak, járatok, szállások, linkek</summary>
      ${(p || bt || sc || combos.length) ? `<div class="sec">
        <div class="sec-h"><div><h2>Árak és pontok</h2></div><a href="#/arak">→ Összevetés a többivel</a></div>
        <div class="grid g2">
          ${p ? `<div class="card"><p style="font-weight:600;margin-bottom:6px">Repjegy + szállás, három főre</p><div class="tbl-wrap"><table><thead><tr><th>Időszak</th>${CATS.map(c => `<th class="r">${c.short}</th>`).join('')}</tr></thead><tbody>
            ${PERIODS.map(per => `<tr><td>${per.label}</td>${p[per.id] ? p[per.id].map(v => `<td class="r">${M(v)}</td>`).join('') : `<td colspan="3" class="r">${p[per.id + 'Note'] || '–'}</td>`}</tr>`).join('')}
          </tbody></table></div>${p.note ? `<p class="note">${p.note}</p>` : ''}</div>` : ''}
          ${bt ? `<div class="card"><p style="font-weight:600;margin-bottom:6px">Teljes nyaralás, februárban</p><table><tbody>${bt.t.map((s, j) => `<tr><td><i class="sw sq" style="background:${TIER_COL[j]};margin-right:8px"></i>${TIER_NAMES[j]}</td><td class="r">${M(s[0])} – ${M(s[1])} Ft</td></tr>`).join('')}</tbody></table><p class="note">Étkezéssel, helyi közlekedéssel, biztosítással, programokkal.</p></div>` : ''}
          ${sc ? `<div class="card"><p style="font-weight:600;margin-bottom:6px">Élménypontok</p><table><tbody>${['Strand', 'Snorkel', 'Természet', 'Család'].map((l, i) => `<tr><td>${l}</td><td><span class="dots">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= sc[i + 2] ? 'f' : ''}"></i>`).join('')}</span> ${sc[i + 2]}/5</td></tr>`).join('')}</tbody></table></div>` : ''}
          ${combos.length ? `<div class="card"><p style="font-weight:600;margin-bottom:6px">Kombinációkban (febr., A / B / C)</p><table><tbody>${combos.map(c => `<tr><td>${c.it ? `<a href="#/utitervek/${c.it}">${c.name}</a>` : c.name}${c.verified ? ' <small title="konkrétan ellenőrizve">✓</small>' : ''}</td><td class="r">${c.feb ? c.feb.map(M).join(' / ') : '–'}</td></tr>`).join('')}</tbody></table></div>` : ''}
        </div>
      </div>` : ''}

      ${d.flights.length ? `<div class="sec"><div class="sec-h"><div><h2>Talált repülőjegyek</h2><p class="sub">Három főre, oda-vissza (ha nincs másként jelölve)</p></div></div>
        <div class="card"><ul class="clean fl-list">${d.flights.map(f => `<li>${f.url ? `<a href="${f.url}" target="_blank" rel="noopener">${f.label}</a>` : f.label}<span class="p">${typeof f.price === 'number' ? Ft(f.price) : f.price + ' Ft'}</span></li>`).join('')}</ul></div></div>` : ''}

      ${pf ? `<div class="sec"><div class="sec-h"><div><h2>Repjegy-keresések időszakonként</h2><p class="sub">Retúr, három főre – a link a beállított keresést nyitja meg</p></div></div>
        <div class="grid g3">${PERIODS.map(p => `<a class="card" href="${pf[p.id][1]}" target="_blank" rel="noopener" style="text-decoration:none;color:var(--ink)"><div class="sub">${p.long}</div><div style="font-family:var(--serif);font-size:22px;font-weight:650">${pf[p.id][0]}</div><div style="color:var(--accent);font-size:13.5px;font-weight:500">Keresés megnyitása →</div></a>`).join('')}</div></div>` : ''}

      ${itStays.length ? `<div class="sec"><div class="sec-h"><div><h2>Szállások az útitervekből</h2><p class="sub">Pontos dátumokra lekérve, három szálláskategóriában</p></div></div>
        <div class="card tbl-wrap"><table class="it-tbl"><thead><tr><th>Hely / útiterv</th>${CATS.map(k => `<th>${k.short} – ${k.label}</th>`).join('')}</tr></thead><tbody>
        ${itStays.map(([it, place, n, arr]) => `<tr><td>${place}, ${n} éj<br><a class="sub" href="#/utitervek/${it.id}">${it.name}</a></td>${arr.map(s => `<td>${!s ? '–' : s.url ? `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>` : `<span class="sub" style="display:inline">${s.name}</span>`}${s ? `<div class="num" style="font-weight:600">${kFt(s.price)}</div>` : ''}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div></div>` : ''}

      ${d.stays.length || d.stayTable || d.nyStays ? `<div class="sec"><div class="sec-h"><div><h2>Szálláspéldák</h2><p class="sub">Booking.com, 2 felnőtt + 1 gyerek (3 év)</p></div></div>
        ${d.stays.length ? `<div class="stays">${d.stays.map(s => `<div class="stay"><div class="nm">${s.rating ? `<span class="rt">${s.rating}</span>` : ''}${s.name}</div>${s.note ? `<div class="sub">${s.note}</div>` : ''}<div class="pr">${s.price}</div>${s.url ? `<a class="lk" href="${s.url}" target="_blank" rel="noopener">Megnyitás a Booking.com-on →</a>` : ''}</div>`).join('')}</div>` : ''}
        ${d.nyStays ? `<div class="card tbl-wrap" style="margin-top:12px"><p style="font-weight:600;margin-bottom:6px">New York, 14 éjszaka, 8/10 felett</p><table><thead><tr><th>Időszak</th><th class="r">Kedvező</th><th class="r">Közép</th><th class="r">Felső közép</th><th class="r">Medián</th></tr></thead><tbody>${d.nyStays.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(v => `<td class="r">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : ''}
        ${d.stayTable ? `<div class="card tbl-wrap" style="margin-top:12px"><table><thead><tr><th>Helyszín</th><th class="r">Kedvező</th><th class="r">Középkategória</th></tr></thead><tbody>${d.stayTable.map(r => `<tr><td>${r[0]}</td><td class="r">${r[1]}</td><td class="r">${r[2]}</td></tr>`).join('')}</tbody></table></div>` : ''}
      </div>` : ''}

      ${d.periodStays ? `<div class="sec"><div class="sec-h"><div><h2>Szállások más időszakokra</h2><p class="sub">14 éjszakás minták, kedvező / közép / felső közép – a link a Booking.com-keresést nyitja meg</p></div></div>
        <div class="card tbl-wrap"><table><thead><tr><th>Időszak</th>${CATS.map(k => `<th>${k.label}</th>`).join('')}</tr></thead><tbody>
        ${[['dec', 'December vége', '2026-12-29', '2027-01-12'], ['jan', 'Január eleje', '2027-01-05', '2027-01-19']].map(([k, lab, ci, co]) => `<tr><td>${lab}</td>${d.periodStays[k].map(([n, p]) => `<td><a href="${BKS(n, d.periodStays.place, ci, co)}" target="_blank" rel="noopener">${n}</a><div class="num" style="font-weight:600">${p} Ft</div></td>`).join('')}</tr>`).join('')}
        </tbody></table></div></div>` : ''}

      ${d.costs ? `<div class="sec"><div class="sec-h"><div><h2>Költségbecslés</h2></div></div><div class="card"><table><tbody>${d.costs.map(c => `<tr><td>${c[0]}</td><td class="r">${c[1]}</td></tr>`).join('')}</tbody></table></div></div>` : ''}
      ${d.id === 'srilanka' ? slMaldivBudget() : ''}
      ${d.extra ? `<div class="sec card"><p style="margin:0">${d.extra}</p></div>` : ''}
      </details>
    `;
  }
  function slMaldivBudget() {
    const items = [['Repülőjegyek (Emirates multi-city)', 1136000], ['Sri Lanka-i szállások', 180000], ['Maldív-szigeteki szállás', 384000], ['Autós és hajós transzferek', 140000], ['Étkezés', 220000], ['Programok', 110000], ['Biztosítás, engedélyek, poggyásztartalék', 100000]];
    const tot = items.reduce((a, b) => a + b[1], 0);
    return `<div class="sec"><div class="sec-h"><div><h2>Példa: Sri Lanka + Maldív teljes költségvetés</h2><p class="sub">3 éj belső területek → 4 éj déli part → 6 éj Maldív-szigetek</p></div></div>
      <div class="card"><div class="itin"><div style="flex:3">Belső területek · 3 éj</div><div style="flex:4">Déli part · 4 éj</div><div style="flex:6">Maldív · 6 éj</div></div>
      <div class="sb-bar" style="height:18px;margin:14px 0 10px">${items.map((it, i) => `<div class="sb-seg" title="${it[0]}" style="width:${it[1] / tot * 100}%;background:${['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#6250d6'][i]}"></div>`).join('')}</div>
      <table><tbody>${items.map((it, i) => `<tr><td><i class="sw sq" style="background:${['#2a78d6', '#eb6834', '#1baf7a', '#eda100', '#e87ba4', '#008300', '#6250d6'][i]};margin-right:8px"></i>${it[0]}</td><td class="r">${Ft(it[1])}</td></tr>`).join('')}
      <tr><td><b>Becsült teljes költség</b></td><td class="r"><b>${Ft(tot)}</b></td></tr></tbody></table>
      <p class="note">Január és február időjárás szempontjából kiváló időszak a Maldív-szigetekre és Sri Lanka déli-nyugati partvidékére.</p></div></div>`;
  }

  buildNav();
  addEventListener('hashchange', route);
  route();
})();
