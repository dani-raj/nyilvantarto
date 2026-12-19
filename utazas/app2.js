/* Új, döntésközpontú nézetek: közös beállítások, kezdőlap, összehasonlítás, foglalás, úti célok.
   Minden ár a TripBuilder motorból jön (egyetlen árforrás). */
window.G = Object.assign({ period: 'feb9', extra: 400000, origin: 'best', cat: 1, zNYC: 'jc', zMIA: 'ftl', budget: 2.5, pp: false, cityN: 4, family: true, nyTue: true, trip: null },
  JSON.parse(localStorage.getItem('g') || '{}'));
window.App = (() => {
  const saveG = () => localStorage.setItem('g', JSON.stringify(G));
  const TB = () => window.TripBuilder;
  const IMGs = (f, w) => IMG(f, w);
  const money = (n, short) => {
    if (n == null || isNaN(n)) return '–';
    const v = n;
    const s = (short || v >= 1e6) ? (v / 1e6).toLocaleString('hu-HU', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' M Ft' : Math.round(v / 1000).toLocaleString('hu-HU') + ' e Ft';
    return s;
  };
  const unit = () => G.pp ? '1 felnőttre (a családi ár fele)' : '3 főre összesen';
  const CATN = ['Kedvező', 'Közép', 'Felső közép'];
  const selectTrip = spec => { G.trip = TB().specKey(spec); saveG(); location.hash = '#/foglalas'; };
  const toBuilder = spec => {
    const t = JSON.parse(localStorage.getItem('tb') || '{}');
    t.sel = { cities: [...(spec.cities || [])], beaches: [...spec.beaches] }; t.focus = 1;
    localStorage.setItem('tb', JSON.stringify(t));
    if (location.hash === '#/epito') window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = '#/epito';
  };
  const seg = (name, opts, cur) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-${name}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const dots = n => `<span class="dots">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'f' : ''}"></i>`).join('')}</span>`;
  const loadTxt = r => `≈${r.load.hours} óra oda${r.load.stops != null ? ` · ${r.load.stops} átszállás összesen` : ''}${r.load.regionals ? ` · ${r.load.regionals} regionális repülés` : ''} · ${r.load.tz > 0 ? '+' : ''}${String(r.load.tz).replace('.', ',')} óra`;

  // ── közös beállítássáv ──
  function bar() {
    const z = TB().ZONES;
    const PER = { feb9: 'febr. 9–23.', feb16: 'febr. 16 – márc. 2.', jan: 'jan. 5–19.', dec: 'dec. 29 – jan. 12.' };
    const sum = `${PER[G.period]} · ${G.period === 'feb9' ? (G.origin === 'best' ? 'legolcsóbb indulás' : G.origin === 'VIE' ? 'Bécsből' : 'Budapestről') : 'Budapestről'} · ${CATN[G.cat]} szállás · keret ${G.budget.toLocaleString('hu-HU')} M · ${G.pp ? 'fejenként' : 'család'}`;
    return `<details class="gbar" ${localStorage.getItem('gbar-closed') === '0' ? 'open' : ''}>
      <summary><span class="gb-who">2 felnőtt + Oli (3 év)</span><span class="gb-sum">${sum}</span><span class="gb-edit">Beállítások</span></summary>
      <div class="gb-body">
        <div class="ctl">Időszak ${seg('gper', [['feb9', 'Febr. 9–23.'], ['feb16', 'Febr. 16 – márc. 2.'], ['jan', 'Jan. 5–19.'], ['dec', 'Szilveszter']], G.period)}</div>
        <div class="ctl">Indulás ${seg('go', [['best', 'Legolcsóbb'], ['VIE', 'Bécs'], ['BUD', 'Budapest']], G.origin)}</div>
        <div class="ctl">Szállás ${seg('gc', CATN.map((n, i) => [i, n]), G.cat)}</div>
        <div class="ctl">Ár ${seg('gp', [['0', 'Család'], ['1', '1 felnőtt']], G.pp ? '1' : '0')}</div>
        <div class="ctl">Kiegészítő költség <input type="range" id="gext" min="0" max="1000000" step="50000" value="${G.extra}"><b id="gextv">${Math.round(G.extra / 1000)} e Ft</b></div>
        <div class="ctl">Keret <input type="range" id="gbud" min="1" max="5" step="0.1" value="${G.budget}"><b id="gbudv">${G.budget.toLocaleString('hu-HU')} M Ft</b></div>
        <div class="ctl">New York szállás <select id="gzn">${z.NYC.map(([v, l]) => `<option value="${v}" ${v === G.zNYC ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <div class="ctl">Miami szállás <select id="gzm">${z.MIA.map(([v, l]) => `<option value="${v}" ${v === G.zMIA ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <p class="note" style="margin:0;flex-basis:100%">Árak: 2026. nov. 28–30-i Booking.com-keresések – foglalás előtt a linkeken ellenőrizzétek. <b>Febr. 9–23.</b>: moduláris mediánokból (minden úti cél). <b>Febr. 16 – márc. 2.</b>: konkrét, kiválasztott ajánlatok budapesti indulással (amerikai–karibi utak). <b>Január / szilveszter</b>: becsült végösszegek. A kiegészítő költség (étkezés, transzfer, poggyász, programok) szabadon állítható tartalék.</p>
      </div></details>`;
  }
  function bindBar(root, rerender) {
    const ch = () => { saveG(); rerender(); };
    root.querySelectorAll('[data-gper]').forEach(b => b.onclick = () => { G.period = b.dataset.gper; ch(); });
    const ext = root.querySelector('#gext');
    if (ext) { ext.oninput = () => { root.querySelector('#gextv').textContent = Math.round(+ext.value / 1000) + ' e Ft'; }; ext.onchange = () => { G.extra = +ext.value; ch(); }; }
    root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { G.origin = b.dataset.go; ch(); });
    root.querySelectorAll('[data-gc]').forEach(b => b.onclick = () => { G.cat = +b.dataset.gc; ch(); });
    root.querySelectorAll('[data-gp]').forEach(b => b.onclick = () => { G.pp = b.dataset.gp === '1'; ch(); });
    const bud = root.querySelector('#gbud');
    if (bud) { bud.oninput = () => { root.querySelector('#gbudv').textContent = (+bud.value).toLocaleString('hu-HU') + ' M Ft'; }; bud.onchange = () => { G.budget = +bud.value; ch(); }; }
    const zn = root.querySelector('#gzn'), zm = root.querySelector('#gzm');
    if (zn) zn.onchange = () => { G.zNYC = zn.value; ch(); };
    if (zm) zm.onchange = () => { G.zMIA = zm.value; ch(); };
    const det = root.querySelector('.gbar');
    if (det) det.addEventListener('toggle', () => localStorage.setItem('gbar-closed', det.open ? '0' : '1'));
  }

  // ── útvonalkártya (kezdőlap, összehasonlítás) ──
  function card(r, opt = {}) {
    const img = opt.img || (DESTS.find(d => d.id === TB().BEACHES[r.spec.beaches[0]].dest) || {}).hero;
    const over = r.total > G.budget * 1e6;
    return `<div class="rc ${opt.big ? 'big' : ''}" data-key="${TB().specKey(r.spec)}">
      ${img ? `<div class="rc-ph" style="background-image:url('${IMGs(img, 700)}')">${opt.dir ? `<span class="rc-dir">${opt.dir}</span>` : ''}</div>` : ''}
      <div class="rc-bd">
        <h3>${r.name}${r.warns.length ? ` <span class="unc" title="${r.warns.join(' · ').replace(/"/g, '')}">≈</span>` : ''}${r.risks.length ? ` <span class="risk" title="${r.risks.join(' · ')}">🔺</span>` : ''}</h3>
        <div class="rc-stops">${r.stops.map(s => `${TB().stopName(s.code)} ${s.nights} éj`).join(' → ')}</div>
        <div class="rc-price"><b>${money(r.total)}</b><span>repjegy + szállás · ${G.pp ? '1 felnőtt' : '3 fő'}${over ? ' · <em>a kereten felül</em>' : ''}</span></div>
        <div class="rc-grand">teljes, ${Math.round(G.extra / 1000)} e Ft kiegészítő költséggel: ~${money(r.grand, true)}</div>
        ${(() => { if (G.period !== 'feb9') return r.concrete ? '<div class="rc-hint">✓ konkrét ajánlat, budapesti indulással</div>' : ''; const a = TB().altPrice(r.spec, 'feb16'); return a && a.total < r.total - 30000 ? `<div class="rc-hint">Febr. 16-tól konkrét ajánlattal: <b>${money(a.total)}</b></div>` : ''; })()}
        <div class="rc-load">✈ ${loadTxt(r)}</div>
        <div class="rc-tags">${r.tags.map(t => `<span>${t}</span>`).join('')}</div>
        ${opt.why ? `<p class="rc-why">${opt.why}</p>` : ''}
        <div class="rc-act">${opt.compare ? `<label class="rc-cmp"><input type="checkbox" data-cmp="${TB().specKey(r.spec)}" ${opt.checked ? 'checked' : ''}> összevet</label>` : ''}
          <button class="btn ghost" data-det="${TB().specKey(r.spec)}">Részletek</button><button class="btn" data-pick="${TB().specKey(r.spec)}">Ezt választom</button></div>
      </div></div>`;
  }
  function bindCards(root) {
    root.querySelectorAll('[data-det]').forEach(b => b.onclick = () => toBuilder(TB().parseSpec(b.dataset.det)));
    root.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => selectTrip(TB().parseSpec(b.dataset.pick)));
  }

  // ═════════ KEZDŐLAP ═════════
  const PICKS = [
    { dir: 'Indiai-óceán', spec: { cities: [], beaches: ['CMB', 'MLE'] }, img: 'Dhoani_view_of_Ukulhas.jpg', why: 'A legjobb ár-élmény: elefántok, tea, vonatozás, majd maldív lagúna. Kevesebb időeltolódás, melegebb tenger.' },
    { dir: 'Karib-térség', spec: { cities: [], beaches: ['CUN'] }, img: 'Maya_ruins_at_Tulum_-_Palms_and_beach.jpg', why: 'Cenoték, maja romok, sekély strand Isla Mujeresen, kiváló snorkel Cozumelen – kedvező áron.' },
    { dir: 'Kelet-Afrika', spec: { cities: [], beaches: ['MBA'] }, img: 'Elephants_at_shimba.jpg', why: '3 napos privát Tsavo-szafari (elefántok, zsiráfok, zebrák), utána 10 nap Diani strand – szafarival együtt is 2 M alatt. 🔺 Malária: utazásorvos kell.' },
    { dir: 'Amerika várossal', spec: { cities: ['NYC'], beaches: ['CUN'] }, img: 'Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach,_New_York.jpg', why: 'A friss kutatás első helye: 3–4 nap New York (Jersey Cityből), közvetlen járat Cancúnba, utána bő egy hét Playa del Carmen – cenoték, teknősök, Cozumel.' },
  ];
  const ALSO = [{ cities: [], beaches: ['ZNZS'] }, { cities: [], beaches: ['JRO', 'ZNZ'] }, { cities: [], beaches: ['CMB'] }, { cities: [], beaches: ['PUJ'] }, { cities: ['NYC'], beaches: ['PUJ'] }, { cities: ['MIA'], beaches: ['CUN'] }, { cities: [], beaches: ['SJO'] }, { cities: [], beaches: ['CUR'] }, { cities: [], beaches: ['UVF', 'BGI'] }, { cities: ['NYC', 'MIA'], beaches: ['PUJ'] }];
  const WHYNOT = [
    ['Önálló Maldív', 'A Maldív-szigetek nálunk csak Sri Lankával együtt jön szóba – így több élményt ad ugyanazért a repülésért.'],
    ['Abu-Dzabi', 'A stopover kényelmes lenne, de csak az önálló maldív úthoz illett – kikerült.'],
    ['Antigua', 'Gyönyörű strandok, de gyengébb snorkel és drága decemberben-januárban.'],
    ['Jamaica', 'Közbiztonság és a 2025-ös hurrikán utáni helyreállítás miatt.'],
    ['Aruba önmagában', 'A Palm/Eagle Beach-i szállás nagyon drága (közép: ~3,7 M Ft az út) – Curaçao vagy Barbados jobb ár-érték.'],
    ['New York / Miami két hétre', 'Télen hideg, illetve drága és kevésbé egzotikus – 3–4 napos városi megállónak jók.'],
    ['Miami + Bahamák + Curaçao', 'Drága és fárasztó regionális repülés (Nassau → Curaçao 7+ óra, 764 e Ft).'],
  ];
  function home(main, rerender) {
    const picks = PICKS.map(p => ({ ...p, r: TB().price(p.spec) }));
    const also = ALSO.map(s => TB().price(s)).filter(r => !r.missing);
    main.innerHTML = bar() + `
      <div class="kicker">Téli családi utazás · 2026/27</div>
      <h1>Hová menjetek februárban?</h1>
      <p class="lede">Egy új, három megállós útvonal és négy ajánlás, a ti szempontjaitokra szabva. Minden ár konkrét Booking-keresésekből van összerakva, és a fenti beállítások szerint frissül.</p>
      <a class="sec card ng-home h3-home" href="#/harom"><span><b>Új: Három út, egy döntés</b><span class="sub">Sri Lanka + Maldív, Bangkok + Sri Lanka, Miami + Costa Rica – négy lépésben végigvezet, kb. 1,9–2,8 M Ft</span></span><span class="btn" style="background:#fff;color:#0e6e66">Indulás →</span></a>
      ${Harmas.homeCard()}
      <a class="sec card ng-home" href="#/vietnam"><span><b>Bangkok + Vietnám – négy terv</b><span class="sub">Bangkok, Phu Quoc és Hoi An 1,6–2,7 M Ft-ért, kalkulátorral és szállásokkal</span></span><span class="btn">Megnézem</span></a>
      <a class="sec card ng-home" href="#/azsia"><span><b>Bangkok, Sri Lanka, Maldív – öt terv</b><span class="sub">Kéthetes útvonalak 1,45–2,7 M Ft-ért, szálláslistával és költségkalkulátorral</span></span><span class="btn">Megnézem</span></a>
      <a class="sec card ng-home" href="#/negyes"><span><b>Sri Lanka, Bangkok, Costa Rica vagy Miami?</b><span class="sub">Négy út egymás mellett, budapesti, bécsi és londoni indulással, 302 szállással</span></span><span class="btn">Összevetem</span></a>
      <div class="sec rc-grid three">${picks.map(p => card(p.r, { big: true, dir: p.dir, img: p.img, why: p.why })).join('')}</div>
      <div class="sec card">
        <div class="sec-h"><div><h2>A legfrissebb amerikai–karibi rangsor</h2><p class="sub">Febr. 16 – márc. 2., budapesti indulás, konkrét repülőjegyekkel és szállásokkal (repjegy + szállás)</p></div></div>
        <ol class="frank">${FINAL_RANK.map(([k, why]) => { const r = TB().price(TB().parseSpec(k), G.cat, 'feb16'); return `<li><div><b>${r.name}</b> – <span class="num">${money(r.total)}</span><br><span class="sub">${why}</span></div><div class="frank-a"><button class="btn ghost" data-f16det="${k}">Részletek</button><button class="btn" data-f16="${k}">Ezt választom</button></div></li>`; }).join('')}</ol>
        <p class="note">A február második fele itt olcsóbb, mert a hosszú távú jegyet egyben, a közvetlen regionális járatokat külön veszitek meg. A szilveszteri New York egyértelműen drága – január 5-én már több százezer forint a különbség.</p>
      </div>
      <div class="sec">
        <div class="sec-h"><div><h2>Szintén erős</h2><p class="sub">Kattints a részletekért és a cseréhez</p></div><a href="#/osszehasonlitas">→ Minden útvonal összehasonlítva</a></div>
        <div class="also">${also.map(r => `<button class="also-i" data-det="${TB().specKey(r.spec)}"><b>${r.name}</b><span>${money(r.total)}</span></button>`).join('')}</div>
      </div>
      <div class="sec steps3">
        <a class="card" href="#/osszehasonlitas"><span class="n">1</span><b>Hasonlítsátok össze</b><p class="sub">Ár, utazási idő, élmény és kockázat egy helyen; 2–3 út egymás mellett.</p></a>
        <a class="card" href="#/epito"><span class="n">2</span><b>Rakjátok össze</b><p class="sub">Bármelyik elem cserélhető (pl. Mexikó → Costa Rica), napi idővonallal.</p></a>
        <a class="card" href="#/foglalas"><span class="n">3</span><b>Foglaljátok le</b><p class="sub">Sorrendben a jegyek, szállások és teendők – megosztható linkkel.</p></a>
      </div>
      <details class="sec card"><summary style="cursor:pointer;font-weight:600">Miért nem…? – amit tudatosan kihagytunk</summary>
        <table style="margin-top:10px"><tbody>${WHYNOT.map(([a, b]) => `<tr><td><b>${a}</b></td><td>${b}</td></tr>`).join('')}</tbody></table></details>
      <p class="note">A korábbi, részletes kutatási oldalak a menü „Háttér és módszertan” részében vannak.</p>`;
    bindBar(main, rerender); bindCards(main);
    main.querySelectorAll('[data-f16]').forEach(b => b.onclick = () => { G.period = 'feb16'; saveG(); selectTrip(TB().parseSpec(b.dataset.f16)); });
    main.querySelectorAll('[data-f16det]').forEach(b => b.onclick = () => { G.period = 'feb16'; saveG(); toBuilder(TB().parseSpec(b.dataset.f16det)); });
  }

  // ═════════ ÖSSZEHASONLÍTÁS ═════════
  function compare(main, rerender) {
    const cs = Object.assign({ region: 'all', sort: 'total', within: false, sel: [] }, JSON.parse(localStorage.getItem('cmp') || '{}'));
    const saveC = () => localStorage.setItem('cmp', JSON.stringify(cs));
    let list = TB().all();
    if (cs.region !== 'all') list = list.filter(r => r.region === cs.region);
    if (cs.within) list = list.filter(r => r.total <= G.budget * 1e6);
    const key = { total: r => r.total, grand: r => r.grand, load: r => r.load.hours + r.load.regionals * 2 + (r.load.stops || 0), beach: r => -r.exp[0], snorkel: r => -r.exp[1], nature: r => -r.exp[2] }[cs.sort];
    list.sort((a, b) => key(a) - key(b) || a.total - b.total);
    cs.sel = cs.sel.filter(k => TB().all().some(r => TB().specKey(r.spec) === k)).slice(0, 3);
    const selR = cs.sel.map(k => TB().price(TB().parseSpec(k)));
    main.innerHTML = bar() + `
      <div class="kicker">Összehasonlítás</div>
      <h1>Minden útvonal egy helyen</h1>
      <p class="lede">Ár, utazási terhelés, élmény és kockázat. Jelöljetek be 2–3 utat az egymás melletti összevetéshez.</p>
      <div class="sec controls">
        <div class="ctl">Irány ${seg('cr', [['all', 'Mind'], ['asia', 'Indiai-óceán'], ['karib', 'Karib & Közép-Amerika'], ['city', 'Várossal'], ['africa', 'Kelet-Afrika']], cs.region)}</div>
        <div class="ctl">Rendezés <select id="csort">${[['total', 'Repjegy + szállás'], ['grand', 'Teljes (helyi költséggel)'], ['load', 'Legkevesebb utazás'], ['beach', 'Strand'], ['snorkel', 'Snorkel'], ['nature', 'Természet']].map(([v, l]) => `<option value="${v}" ${v === cs.sort ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        <label class="ctl"><input type="checkbox" id="cwithin" ${cs.within ? 'checked' : ''}> csak a kereten belül (${G.budget.toLocaleString('hu-HU')} M Ft)</label>
      </div>
      ${selR.length >= 2 ? `<div class="sec card cmp-panel"><div class="sec-h" style="margin:0 0 8px"><h2>Egymás mellett</h2><button class="btn ghost" id="cclear">Törlés</button></div>
        <div class="tbl-wrap"><table class="cmp-t"><thead><tr><th></th>${selR.map(r => `<th>${r.name}</th>`).join('')}</tr></thead><tbody>
          ${[['Repjegy + szállás', r => `<b>${money(r.total)}</b>`], ['Teljes, helyi költséggel', r => '~' + money(r.grand, true)], ['Ebből repülés', r => money(r.flights, true)], ['Megállók', r => r.stops.map(s => `${TB().stopName(s.code)} ${s.nights} éj`).join(' → ')],
            ['Repülés oda', r => `≈${r.load.hours} óra`], ['Átszállás (hosszú távú)', r => r.load.stops ?? '–'], ['Regionális repülés', r => r.load.regionals], ['Időeltolódás', r => `${r.load.tz > 0 ? '+' : ''}${String(r.load.tz).replace('.', ',')} óra`],
            ['Strand', r => dots(r.exp[0])], ['Snorkel', r => dots(r.exp[1])], ['Természet', r => dots(r.exp[2])], ['🔺 Utazási szempont', r => r.risks.join('<br>') || '–'], ['≈ Bizonytalan ár', r => r.warns.length ? r.warns.length + ' tétel' : '–'], ['', r => `<button class="btn" data-pick="${TB().specKey(r.spec)}">Ezt választom</button>`]]
            .map(([l, f]) => `<tr><td class="sub">${l}</td>${selR.map(r => `<td>${f(r)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div></div>` : `<p class="note">Jelöljetek be legalább két utat az „összevet” jelölővel.</p>`}
      <div class="sec rc-grid">${list.map(r => card(r, { compare: true, checked: cs.sel.includes(TB().specKey(r.spec)) })).join('') || '<p class="sub">Nincs a szűrésnek megfelelő út.</p>'}</div>
      ${G.period !== 'feb9' ? `<p class="note">Ebben az időszakban csak az amerikai–karibi kombinációkra van adat; Sri Lanka és a többi úti cél a „Febr. 9–23.” időszakban látszik.</p>` : ''}
      ${['dec', 'jan'].includes(G.period) ? `<div class="sec card"><h3 style="font-family:var(--serif);font-weight:650">Szállásreferenciák erre az időszakra</h3><p class="sub">Városi szállás 4 éj, tengerparti 10 éj, 3 fő</p><div class="tbl-wrap"><table><thead><tr><th>Helyszín</th><th>Dec. 29-i indulás</th><th>Jan. 5-i indulás</th></tr></thead><tbody>${DECJAN_STAYS.map(r => `<tr><td>${r[0]}</td><td ${G.period === 'dec' ? 'class="selcol"' : ''}>${r[1]}</td><td ${G.period === 'jan' ? 'class="selcol"' : ''}>${r[2]}</td></tr>`).join('')}</tbody></table></div><p class="note">A szilveszteri New Jersey-i szállás több mint kétszer annyi lehet, mint egy héttel később.</p></div>` : ''}
      <p class="note">≈ = bizonytalan árelem (kis minta, hiányzó kategória) · 🔺 = utazási szempont (hosszú út, áramlat, hideg). A helyi költség durva becslés (étkezés, helyi közlekedés, programok, biztosítás).</p>`;
    bindBar(main, rerender); bindCards(main);
    main.querySelectorAll('[data-cr]').forEach(b => b.onclick = () => { cs.region = b.dataset.cr; saveC(); rerender(); });
    main.querySelector('#csort').onchange = e => { cs.sort = e.target.value; saveC(); rerender(); };
    main.querySelector('#cwithin').onchange = e => { cs.within = e.target.checked; saveC(); rerender(); };
    main.querySelectorAll('[data-cmp]').forEach(c => c.onchange = () => { const k = c.dataset.cmp; cs.sel = c.checked ? [...cs.sel.filter(x => x !== k), k].slice(-3) : cs.sel.filter(x => x !== k); saveC(); rerender(); });
    const cl = main.querySelector('#cclear'); if (cl) cl.onclick = () => { cs.sel = []; saveC(); rerender(); };
  }

  // ═════════ FOGLALÁS ═════════
  function booking(main, rerender) {
    if (!G.trip) {
      main.innerHTML = bar() + `<div class="kicker">Foglalási lépések</div><h1>Még nincs kiválasztott út</h1><p class="lede">Válasszatok egyet a kezdőlapon, az összehasonlításban vagy az útvonal-építőben („Ezt választom”), és itt sorrendben megkapjátok a foglalás lépéseit.</p><p><a class="btn" href="#/">Ajánlások</a> <a class="btn ghost" href="#/osszehasonlitas">Összehasonlítás</a></p>`;
      bindBar(main, rerender); return;
    }
    const spec = TB().parseSpec(G.trip), r = TB().price(spec), key = 'bk-' + G.trip;
    const done = JSON.parse(localStorage.getItem(key) || '{}');
    const codes = r.stops.map(s => s.code);
    const us = codes.includes('NYC') || codes.includes('MIA');
    const flights = r.parts.filter(p => p.kind === 'flight' || p.kind === 'regional'), stays = r.parts.filter(p => p.kind === 'stay'), safaris = r.parts.filter(p => p.kind === 'safari');
    const docs = [
      ['Útlevél mindhárom főre (Olinak is saját), az utazás után még legalább 6 hónapig érvényes', true],
      us ? ['ESTA (USA) mindhárom főre – a beutazás előtt legalább 72 órával', true] : null,
      ['Átszállási ország szabályai: Kanadán át (Air Canada) eTA, Londonon át esetleg brit ETA kell – a jegy átszállási pontjai szerint', true],
      codes.includes('CMB') ? ['Sri Lanka: elektronikus beutazási engedély (ETA) online', true] : null,
      codes.includes('MLE') ? ['Maldív-szigetek: ingyenes vízum érkezéskor + online utasnyilatkozat (indulás előtt)', true] : null,
      codes.includes('PUJ') ? ['Dominika: online be- és kilépési nyilatkozat (e-Ticket)', true] : null,
      codes.includes('CUN') ? ['Mexikó: digitális beutazási nyomtatvány (FMM)', true] : null,
      codes.some(c => ['MBA', 'NBO', 'NBOc', 'DIA1'].includes(c)) ? ['Kenya: elektronikus beutazási engedély (eTA) mindhárom főre', true] : null,
      codes.some(c => ['ZNZ', 'JRO', 'ARU'].includes(c)) ? ['Tanzánia / Zanzibár: vízum (e-Visa) és a kötelező zanzibári utasbiztosítás', true] : null,
      codes.includes('NBOc') && codes.some(c => ['ARU', 'ZNZ'].includes(c)) ? ['Kenyából Tanzániába: sárgaláz elleni oltási igazolás kellhet', true] : null,
      codes.some(c => ['MBA', 'ZNZ', 'JRO', 'ARU', 'NBOc', 'DIA1'].includes(c)) ? ['🔺 Malária: utazásorvosi konzultáció 4–6 héttel indulás előtt, a gyereknek külön megelőzés', true] : null,
    ].filter(Boolean);
    const onsite = [
      ['Reptéri transzferek minden állomáson (érkezés és továbbutazás)', true],
      codes.some(c => ['SJO', 'CUR', 'UVF'].includes(c)) || ['ftl', 'dor', 'msp'].includes(G.zMIA) && codes.includes('MIA') ? ['Autóbérlés (gyerekülés!) – a helyszínen nehéz nélküle', true] : null,
      codes.includes('MLE') ? ['Maldív hajótranszfer a helyi szigetre – a menetrendhez igazítva', true] : null,
      ['Utasbiztosítás a teljes családra (gyerek is)', true], ['Poggyászszabályok ellenőrzése minden jegynél (különösen a regionális légitársaságoknál)', true],
      ['Utazásorvosi tanács (oltások, gyerekpatika, napvédelem)', true],
    ].filter(Boolean);
    let n = 0;
    const item = (html, id) => `<label class="bk-i ${done[id] ? 'done' : ''}"><input type="checkbox" data-bk="${id}" ${done[id] ? 'checked' : ''}><div>${html}</div></label>`;
    const share = `${location.origin}${location.pathname}#/foglalas?trip=${encodeURIComponent(G.trip)}&p=${G.period}&o=${G.origin}&c=${G.cat}&zn=${G.zNYC}&zm=${G.zMIA}`;
    main.innerHTML = bar() + `
      <div class="kicker">Foglalási lépések</div>
      <h1>${r.name}</h1>
      <div class="bk-head card">
        <div><div class="sub">Repjegy + szállás · ${CATN[G.cat]} szállás · ${G.pp ? '1 felnőtt' : '3 fő'}</div><div class="bk-tot">${money(r.total)}</div><div class="sub">+ helyi költség ~${money(r.local, true)} → teljes ~${money(r.grand, true)}</div></div>
        <div class="bk-share"><button class="btn" id="bkshare">Link másolása</button><button class="btn ghost" id="bkedit">Módosítás az építőben</button><span class="sub" id="bkmsg"></span></div>
      </div>
      <div class="sec">${TB().timeline(r)}</div>
      <div class="sec bk-steps">
        ${r.missing ? `<div class="warn">Erre az útra a kiválasztott időszakban nincs adat. Váltsatok időszakot a beállítássávban.</div>` : ''}
        ${!r.missing && !r.parts.length ? `<div class="uncbox"><b>≈ Becsült végösszeg</b><p style="margin:6px 0 0">Erre az időszakra csak becsült végösszeg van (budapesti multi-city jegy + szállásmedián). Tételes jegy- és szálláslinkek a <b>febr. 16 – márc. 2.</b> időszaknál vannak – <button class="btn ghost" id="bk16">Átváltás február 16-ra</button></p></div>` : ''}
        ${r.tip ? `<div class="callout" style="margin-bottom:10px"><b>Tipp:</b> ${r.tip}</div>` : ''}
        <h2><span class="n">1</span> Repülőjegyek <span class="sub">– először ezt foglaljátok, a szállás dátumai ehhez igazodnak</span></h2>
        ${flights.map(p => item(`<b>${p.label}</b> – ${TB().ft(p.price)}<br><span class="sub">${p.sub}</span><br><a href="${p.url}" target="_blank" rel="noopener">Keresés megnyitása →</a>`, 'f' + (n++))).join('')}
        ${r.verify ? `<p class="note">Érdemes egyben is megnézni a teljes útvonalat – néha olcsóbb: <a href="${r.verify}" target="_blank" rel="noopener">multi-city keresés →</a></p>` : ''}
        <h2><span class="n">2</span> Szállások <span class="sub">– a pontos dátumokra beállított linkekkel</span></h2>
        ${safaris.length ? `<h2><span class="n">★</span> Szafari <span class="sub">– privát, kisgyerekkel rövidebb állatlesekkel; az életkori feltételeket egyeztessétek</span></h2>` + safaris.map(p => item(`<b>${p.label}</b> – kb. ${TB().ft(p.price)}<br><span class="sub">${p.sub}</span>${p.url ? `<br><a href="${p.url}" target="_blank" rel="noopener">Ajánlat és útiterv →</a>` : ''}`, 'sa' + (n++))).join('') : ''}
        ${stays.map(p => item(`<b>${p.label}</b> – kb. ${TB().ft(p.price)}<br><span class="sub">${p.sub}</span><div class="tb-ex">${(p.ex || []).map(e => `<a href="${e.url}" target="_blank" rel="noopener">${e.name}</a> <span class="sub">${e.rating} · ${TB().ft(e.pn)}/éj</span>`).join('<br>')}${(p.ex || []).length ? '<br>' : ''}<a class="sub" href="${p.search}" target="_blank" rel="noopener">${(p.ex || []).length ? 'Összes szállás ezekre a napokra →' : 'Szállás megnyitása →'}</a></div>`, 's' + (n++))).join('')}
        <h2><span class="n">3</span> Beutazás és dokumentumok <span class="sub">– az aktuális szabályt a hivatalos oldalon ellenőrizzétek</span></h2>
        ${docs.map(([t]) => item(t, 'd' + (n++))).join('')}
        <h2><span class="n">4</span> Helyszín, biztosítás, egészség</h2>
        ${onsite.map(([t]) => item(t, 'o' + (n++))).join('')}
      </div>
      ${r.risks.length ? `<div class="riskbox"><b>🔺 Utazási szempontok</b><ul>${r.risks.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}
      ${r.warns.length ? `<div class="uncbox"><b>≈ Bizonytalan árelemek</b><ul>${r.warns.map(w => `<li>${w}</li>`).join('')}</ul></div>` : ''}`;
    bindBar(main, rerender);
    main.querySelectorAll('[data-bk]').forEach(c => c.onchange = () => { done[c.dataset.bk] = c.checked; localStorage.setItem(key, JSON.stringify(done)); c.closest('label').classList.toggle('done', c.checked); });
    main.querySelector('#bkshare').onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(share) : Promise.reject()).then(() => main.querySelector('#bkmsg').textContent = 'Link a vágólapon – küldd el!').catch(() => { main.querySelector('#bkmsg').innerHTML = `<input value="${share}" style="width:100%" onclick="this.select()">`; }); };
    main.querySelector('#bkedit').onclick = () => toBuilder(spec);
    const b16 = main.querySelector('#bk16'); if (b16) b16.onclick = () => { G.period = 'feb16'; saveG(); rerender(); };
  }

  // ═════════ ÚTI CÉLOK ═════════
  function dests(main) {
    main.innerHTML = `<div class="kicker">Úti célok</div><h1>Minden hely egy pillantásra</h1><p class="lede">Képek, vlog, „Így érdemes menni” összefoglaló, szállások és linkek helyszínenként.</p>` +
      REGIONS.map(rg => { const ds = DESTS.filter(d => d.region === rg.id); return ds.length ? `<div class="sec"><h2 style="margin-bottom:12px">${rg.name}</h2><div class="grid g3">${ds.map(d => `<a class="fcard" href="#/d/${d.id}"><div class="ph" style="background-image:url('${IMGs(d.hero, 600)}')"></div><div class="bd"><h3>${d.name}</h3>${typeof BEST !== 'undefined' && BEST[d.id] && BEST[d.id].price !== '–' ? `<div class="pill ok" style="margin-bottom:6px">${BEST[d.id].price}</div>` : ''}<p>${d.tagline}</p></div></a>`).join('')}</div></div>` : ''; }).join('');
  }

  // Kiválasztott út sáv (minden oldal alján)
  function bottom() {
    let el = document.getElementById('tripbar');
    if (!el) { el = document.createElement('div'); el.id = 'tripbar'; document.body.appendChild(el); }
    const onBooking = location.hash.startsWith('#/foglalas');
    if (!G.trip || onBooking || !TB().loaded()) { el.hidden = true; document.body.classList.remove('has-tripbar'); return; }
    const r = TB().price(TB().parseSpec(G.trip));
    el.hidden = false; document.body.classList.add('has-tripbar');
    el.innerHTML = `<span>Kiválasztott út: <b>${r.name}</b> · ${money(r.total)}</span><a class="btn" href="#/foglalas">Foglalási lépések →</a><button class="tb-x" title="Kiválasztás törlése">×</button>`;
    el.querySelector('.tb-x').onclick = () => { G.trip = null; saveG(); bottom(); };
  }
  // Megosztott link paraméterei
  function applyQuery(q) {
    const p = new URLSearchParams(q);
    if (p.get('trip')) G.trip = p.get('trip');
    if (p.get('o')) G.origin = p.get('o');
    if (p.get('p')) G.period = p.get('p');
    if (p.get('c')) G.cat = +p.get('c');
    if (p.get('zn')) G.zNYC = p.get('zn');
    if (p.get('zm')) G.zMIA = p.get('zm');
    saveG();
  }

  return { money, unit, selectTrip, toBuilder, bar, bindBar, home, compare, booking, dests, bottom, applyQuery };
})();
