/* Costa Rica: külön pontozás (linkben küldhető) és útvonal-összeállító. Helyek: CostaRica.P, árak: CRA. */
window.CRTerv = (() => {
  const D = Object.assign({ en: '', r: {}, m: true, alt: 0, e: null }, (() => { try { return JSON.parse(localStorage.getItem('cr-pont') || '{}'); } catch { return {}; } })());
  const save = () => { try { localStorage.setItem('cr-pont', JSON.stringify(D)); } catch { /* privát mód: csak erre a megnyitásra marad meg */ } };
  const esc = t => String(t).replace(/[&<>"']/g, x => `&#${x.charCodeAt(0)};`);
  const P = () => CostaRica.P, by = id => P().find(p => p.id === id), H = () => Utak.help;
  const HATAR = { 'la-fortuna': [2, 5], monteverde: [2, 3], 'manuel-antonio': [2, 6], uvita: [2, 4], samara: [3, 7], guanacaste: [3, 7], karib: [3, 6], tortuguero: [2, 2] };
  const MAXUT = 5.5, ORA = h => (Math.round(h * 2) / 2).toLocaleString('hu-HU', { maximumFractionDigits: 1 });

  // ── pontok ──
  const me = () => D.r[D.en] || (D.r[D.en] = { t: 0, p: {} });
  const scorers = () => Object.keys(D.r).filter(n => Object.keys(D.r[n].p).length);
  const nm = n => n ? esc(n) : 'Te';
  const avg = id => { const l = scorers().map(n => D.r[n].p[id]).filter(Boolean); return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0; };
  const rate = (id, n) => { const m = me(); if (m.p[id] === n) delete m.p[id]; else m.p[id] = n; m.t = Date.now(); D.e = null; D.alt = 0; save(); };
  function rename(n) {
    n = String(n).trim().slice(0, 20); if (n === D.en) return;
    const old = D.r[D.en], had = Object.keys(D.r).find(k => k && k.toLowerCase() === n.toLowerCase());
    if (had) n = had;
    if (old && n) { const t = D.r[n]; D.r[n] = t ? { t: Date.now(), p: { ...t.p, ...old.p } } : old; delete D.r[D.en]; }
    D.en = n; save();
  }
  // link: [[név, idő, [pontok a helyek sorrendjében]], …]
  const enc = a => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(a)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = t => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), x => x.charCodeAt(0))));
  const link = () => `${location.origin}${location.pathname}#/costarica?pont=${enc(scorers().filter(Boolean).map(n => [n, D.r[n].t, P().map(p => D.r[n].p[p.id] || 0)]))}`;
  let jott = [];
  function applyQuery(q) {
    const s = new URLSearchParams(q).get('pont'); if (!s) return;
    try {
      const a = dec(s); if (!Array.isArray(a)) return;
      a.slice(0, 4).forEach(x => {
        if (!Array.isArray(x) || !Array.isArray(x[2])) return;
        const n = String(x[0]).trim().slice(0, 20), t = +x[1] || 0; if (!n || (Object.keys(D.r).length > 7 && !D.r[n])) return;
        const k = Object.keys(D.r).find(z => z && z.toLowerCase() === n.toLowerCase()) || n; if (D.r[k] && D.r[k].t >= t) return;
        const p = {}; P().forEach((h, i) => { const v = Math.round(+x[2][i]); if (v >= 1 && v <= 10) p[h.id] = v; });
        D.r[k] = { t, p }; if (k !== D.en) jott.push(k);
      });
      D.e = null; save();
    } catch { /* sérült link: a pontok nélkül nyílik meg */ }
  }

  // ── útvonal ──
  const leg = (a, b) => CRA.ut[a + ' ' + b] || CRA.ut[b + ' ' + a];
  const legs = l => { const s = ['R', ...l, 'R']; return s.slice(1).map((x, i) => leg(s[i], x)); };
  const ora = l => legs(l).reduce((n, x) => n + x[0], 0);
  const ossz = () => D.m ? 8 : 11;
  const jo = n => 1 - Math.exp(-n / 2.2);
  const perm = (a, k) => k ? a.flatMap(x => perm(a.filter(y => y !== x), k - 1).map(r => [x, ...r])) : [[]];
  function parts(l, n) { // éjszakák elosztása a helyek saját határai között
    if (!l.length) return n ? [] : [[]];
    const [lo, hi] = HATAR[l[0]], o = []; for (let i = lo; i <= Math.min(hi, n); i++) parts(l.slice(1), n - i).forEach(r => o.push([i, ...r])); return o;
  }
  function best(ks, must) {
    const ids = P().map(p => p.id).filter(id => avg(id) >= 4 || id === must); let b = null;
    ks.forEach(k => perm(ids, k).forEach(l => {
      if (must && !l.includes(must)) return; const g = legs(l); if (g.some(x => x[0] > MAXUT)) return;
      const cost = .35 * g.reduce((n, x) => n + x[0], 0) + (k > 2 ? .8 : 0) - (by(l[k - 1]).part ? .4 : 0);
      parts(l, ossz()).forEach(n => { const v = l.reduce((s, id, i) => s + avg(id) ** 2 / 10 * jo(n[i]), 0) - cost; if (!b || v > b.v) b = { v, l: l.map((id, i) => [id, n[i]]) }; });
    }));
    return b;
  }
  const rend = l => { const ids = l.map(x => x[0]); const o = perm(ids, ids.length).map(q => ({ q, h: ora(q) - (by(q[q.length - 1]).part ? .3 : 0) })).sort((a, b) => a.h - b.h)[0].q; return o.map(id => l.find(x => x[0] === id)); };
  const legNagy = (l, not) => l.filter(x => x[0] !== not).sort((a, b) => b[1] - a[1])[0];
  function edit(l, what, id) {
    l = l.map(x => [...x]);
    if (what === '+') { const f = legNagy(l, id); if (!f || f[1] < 2) return l; f[1]--; l.find(x => x[0] === id)[1]++; }
    if (what === '-') { const me = l.find(x => x[0] === id), t = l.filter(x => x[0] !== id).sort((a, b) => avg(b[0]) - avg(a[0]) || a[1] - b[1])[0]; if (!t || me[1] < 2) return l; me[1]--; t[1]++; }
    if (what === 'x') { if (l.length < 2) return l; let n = l.find(x => x[0] === id)[1]; l = l.filter(x => x[0] !== id); while (n--) l.slice().sort((a, b) => a[1] - b[1])[0][1]++; l = rend(l); }
    if (what === 'uj') { if (l.length > 3) return l; let n = 0; while (n < 2) { const f = legNagy(l); if (f[1] < 2) break; f[1]--; n++; } if (n) l = rend([...l, [id, n]]); }
    return l;
  }

  // ── ár: a meglévő út repjegye, reptéri éjei és helyi költsége + a kiválasztott helyek szállása + a sofőr különbsége ──
  const alap = () => H().of(D.m ? 'costa-rica-miami' : 'costa-rica', 'BUD', D.m ? 'mcr-ve' : 'mcr-af');
  const szallas = (id, n, t) => { const e = CRA.pontos[id + n], s = CRA.szallas[id][t]; return e ? e[t] : s[2] / s[3] * n; };
  const ISMERT = { 'la-fortuna4,manuel-antonio4': 'mcr-ve', 'la-fortuna3,monteverde2,manuel-antonio3': 'mcr-mv' }; // ezeknek saját, tételes oldaluk van
  const ismert = l => D.m && ISMERT[l.map(x => x.join('')).join()];
  function ar(l) {
    const is = ismert(l), r = is ? H().of('costa-rica-miami', 'BUD', is) : alap(), g = legs(l.map(x => x[0])), usd = g.reduce((n, x) => n + x[1], 0), t = Math.min(r.tt, 2);
    const stay = is ? r.stay : r.stops.filter(x => !/nat|beach/.test(x.s.k)).reduce((n, x) => n + x.o.p, 0) + l.reduce((n, x) => n + szallas(x[0], x[1], t), 0);
    const other = is ? r.other : r.other + (usd - CRA.alap) * CRA.usd;
    return { fl: r.fl, stay, other, total: r.fl + stay + other, sofor: usd * CRA.usd, becs: g.some(x => x[2]), t, h: g.reduce((n, x) => n + x[0], 0), tul: g.map((x, i) => [x[0], i]).filter(x => x[0] > MAXUT) };
  }
  const nap = (k, n) => { const d = new Date(Date.UTC(2027, 1, D.m ? 24 : 18) + (k + n) * 864e5); return d; };
  const iso = d => d.toISOString().slice(0, 10), hd = d => `${d.getUTCMonth() === 1 ? 'febr.' : 'márc.'} ${d.getUTCDate()}.`;
  const KESZ = [
    ['Vulkán, köderdő, tengerpart', [['la-fortuna', 3], ['monteverde', 2], ['manuel-antonio', 3]], 'A legváltozatosabb, eggyel több pakolással.'],
    ['Kevesebb pakolás', [['la-fortuna', 4], ['manuel-antonio', 4]], 'Két hosszabb megálló, több pihenés.'],
    ['A bálnafarokkal', [['la-fortuna', 3], ['manuel-antonio', 3], ['uvita', 2]], 'Két különböző part egymás közelében.'],
    ['Nyugodt víz', [['la-fortuna', 4], ['samara', 4]], 'Fürdéshez a legkényelmesebb, a legtöbb nappal.'],
    ['Karib-tenger', [['la-fortuna', 3], ['karib', 5]], 'A legzöldebb út, több eséllyel esőre.'],
  ];
  const strip = l => `<div class="ct-sv">${[['', 1, 'Reptér'], ...l.map(x => [x[0], x[1], by(x[0]).r]), ['', 1, 'Reptér']].map(x => `<i style="flex:${x[1]};${x[0] ? `background:${by(x[0]).c}` : ''}"><em>${x[1]}</em><small>${x[2]}</small></i>`).join('')}</div>`;

  // ── nézetek ──
  function ertek(id) {
    const v = me().p[id] || 0, m = scorers().filter(n => n !== D.en).map(n => [n, D.r[n].p[id]]).filter(x => x[1]);
    return `<b class="ce-t">Mennyire szeretnéd látni?</b><div class="ce-s ${v ? 'van' : ''}" role="group" aria-label="${by(id).n}, pont 1-től 10-ig">${[...Array(10)].map((_, i) => `<button data-pt="${i + 1}" class="${i < v ? 'on' : ''} ${i + 1 === v ? 'cs' : ''}" aria-pressed="${i + 1 === v}" aria-label="${i + 1} pont">${i + 1}</button>`).join('')}</div>
      <div class="ce-v"><span>kihagynám</span><span>mindenképp</span></div>${m.length ? `<p class="ce-m">${m.map(([n, s]) => v ? `${esc(n)}: <b>${s} pont</b>` : `${esc(n)} már pontozta`).join(' · ')}</p>` : ''}`;
  }
  function ki() {
    const nv = Object.keys(D.r).filter(Boolean);
    return `<div class="ck">${jott.length ? `<p class="ck-j"><b>${jott.map(esc).join(' és ')} pontjai megérkeztek.</b> Írd be a neved, és pontozz te is. A másik pontszámát akkor látod, ha már te is adtál.</p>` : ''}
      <label><span>A neved</span><input id="crnev" maxlength="20" value="${esc(D.en)}" autocomplete="given-name"></label>
      ${nv.length > 1 || (nv.length && !D.en) ? `<div class="ck-n"><span>Most pontoz:</span>${nv.map(n => `<button data-ki="${esc(n)}" class="${n === D.en ? 'on' : ''}" aria-pressed="${n === D.en}">${esc(n)}</button>`).join('')}</div>` : ''}
      ${D.en && nv.length < 4 ? '<button class="ck-u" data-ki="">Más is pontoz ezen a gépen</button>' : ''}</div>`;
  }
  // kinek mi tetszik: egy sor helyenként, az emberek pontjai ugyanazon a skálán
  function ketto() {
    const s = scorers(); if (s.length < 2) return '';
    const rows = P().map(p => ({ p, v: s.map(n => [n, D.r[n].p[p.id]]).filter(x => x[1]) })).filter(x => x.v.length && me().p[x.p.id]).sort((a, b) => avg(b.p.id) - avg(a.p.id));
    if (!rows.length) return '';
    return `<div class="ct-k"><h3>Miben értetek egyet?</h3><div class="ct-jl">${s.map((n, i) => `<span><i class="sz${i}"></i>${nm(n)}</span>`).join('')}</div>${rows.map(({ p, v }) => { const a = v.map(x => x[1]), d = Math.max(...a) - Math.min(...a); const t = v.length < 2 ? 'csak egyikőtök pontozta' : d >= 4 ? 'itt eltér a véleményetek' : Math.min(...a) >= 7 ? 'mindkettőtöknek tetszik' : ''; return `<div class="ct-kr"><b>${p.r}</b><span class="ct-sk">${v.map(([n, x], j) => `<i class="sz${s.indexOf(n)}" style="left:calc(${(x - 1) / 9 * 100}% - ${v.slice(0, j).filter(y => y[1] === x).length * 24}px)" title="${nm(n)}: ${x}">${x}</i>`).join('')}</span><em>${t}</em></div>`; }).join('')}</div>`;
  }
  function kimarad(l, be) {
    const h = ora(l.map(x => x[0]));
    return P().filter(p => avg(p.id) && !l.some(x => x[0] === p.id)).sort((a, b) => avg(b.id) - avg(a.id)).slice(0, 4).map(p => {
      const a = avg(p.id), n = `<b>${p.n}</b>${me().p[p.id] ? ` (${a.toLocaleString('hu-HU', { maximumFractionDigits: 1 })} pont)` : ''}: `; if (a < 4) return n + 'kevés pontot kapott.';
      const f = best([1, 2, 3], p.id); if (!f) return n + 'túl messze van a többi helytől, egy nap alatt több mint öt és fél órát kellene autózni.';
      const d = ora(f.l.map(x => x[0])) - h, ki = l.filter(x => !f.l.some(y => y[0] === x[0])).map(x => by(x[0]).r);
      return n + (ki.length ? `${ki.join(' és ')} helyére férne be` : 'a többi helyről venne el éjszakákat') + (d >= 1 ? `, és kb. ${ORA(Math.round(d))} órával több autózás lenne.` : '.');
    });
  }
  function terv() {
    const s = scorers(), db = P().filter(p => avg(p.id) >= 4).length, a = best([1, 2, 3]), k = a && a.l.length, b = a && (k > 2 ? best([1, 2]) : best([3])), van = D.e || a;
    const alts = a ? [[a, 'Ezt javasoljuk'], ...(b ? [[b, k > 2 ? 'Kevesebb pakolás' : 'Több hely']] : [])] : [], ai = Math.min(D.alt, alts.length - 1), l = D.e || (a && alts[ai][0].l);
    const fej = `<div class="ct-f"><div class="ct-sg" role="group" aria-label="Miamival vagy nélküle">${[[true, 'Miamival a végén'], [false, 'Csak Costa Rica']].map(([v, n]) => `<button data-m="${v ? 1 : 0}" class="${D.m === v ? 'on' : ''}" aria-pressed="${D.m === v}">${n}</button>`).join('')}</div>${s.length ? `<button class="ct-ks" data-kuld>${D.en ? 'Elküldöm a pontokat' : 'Pontok elküldése'}</button>` : ''}</div>`;
    let be = '';
    if (!van) be = `<div class="ct-ur"><b>${s.length ? db < 2 ? 'Még egy-két hely kell hozzá' : 'Ezek a helyek így nem adnak ki egy utat' : 'Itt áll össze az útvonalatok'}</b><p>${s.length ? db < 2 ? 'Adjatok legalább négy pontot legalább két helynek.' : 'Túl messze vannak egymástól, vagy túl kevés éjszaka jutna rájuk. Pontozzatok még egy helyet.' : 'Pontozzátok fent a helyeket, vagy induljatok ki egy kész ötletből.'}</p></div>`;
    else {
      const r = ar(l), h = H(), sh = h.sh; let c = 0;
      const st = l.map(([id, n], i) => { const p = by(id), z = CRA.szallas[id][r.t], ci = nap(c, 0), co = nap(c, n), g = legs(l.map(x => x[0]))[i]; c += n;
        const url = `https://www.booking.com/searchresults.hu.html?ss=${encodeURIComponent(z[0] + ', ' + p.bk)}&checkin=${iso(ci)}&checkout=${iso(co)}&group_adults=2&group_children=1&age=3&no_rooms=1&selected_currency=HUF`;
        return `<li style="--c:${p.c}"><img src="${IMG(p.im[0][0], 300)}" alt="" loading="lazy"><div class="ct-sn"><span>${hd(ci)} – ${hd(co)}</span><b>${p.n}</b><small>kb. ${ORA(g[0])} óra ${i ? 'az előző helyről' : 'a reptértől'}</small><a href="${url}" target="_blank" rel="noopener">${z[0]}${z[4] ? `, ${z[4]}` : ''} · <span>${h.ft(sh(szallas(id, n, r.t)))}</span></a></div><div class="ct-n"><button data-ed="-" data-id="${id}" aria-label="Eggyel kevesebb éj: ${p.n}" ${n < 2 || l.length < 2 ? 'disabled' : ''}>−</button><b>${n} éj</b><button data-ed="+" data-id="${id}" aria-label="Eggyel több éj: ${p.n}" ${l.length < 2 || !l.some(x => x[0] !== id && x[1] > 1) ? 'disabled' : ''}>+</button><button class="x" data-ed="x" data-id="${id}" aria-label="${p.n} kivétele" ${l.length < 2 ? 'disabled' : ''}>×</button></div></li>`; }).join('');
      const kesz = ismert(l), ki = D.e || !s.length ? [] : kimarad(l);
      const lab = i => ['R', ...l.map(x => x[0]), 'R'][i], nv = x => x === 'R' ? 'a reptér' : by(x).r;
      be = `${D.e ? `<p class="ct-sj">Átírt útvonal. ${a ? '<button data-vissza>Vissza a javaslathoz</button>' : ''}</p>` : alts.length > 1 ? `<div class="ct-a">${alts.map(([x, n], i) => { const q = ar(x.l); return `<button data-alt="${i}" class="${i === ai ? 'on' : ''}" aria-pressed="${i === ai}"><b>${n}</b><span>${x.l.map(y => `${by(y[0]).r} ${y[1]}`).join(' · ')}</span><small>kb. ${ORA(q.h)} óra autózás · ${h.m(sh(q.total))}</small></button>`; }).join('')}</div>` : ''}
        <div class="ct-m">${CostaRica.terkep(l)}<div><ol class="ct-l"><li class="r"><div class="ct-sn"><span>${hd(nap(-1, 0))} este</span><b>Alajuela, a reptér mellett</b></div><div class="ct-n"><b>1 éj</b></div></li>${st}<li class="r"><div class="ct-sn"><span>${hd(nap(ossz(), 0))}</span><b>Alajuela, a reptér mellett</b></div><div class="ct-n"><b>1 éj</b></div></li>${D.m ? `<li class="r"><div class="ct-sn"><span>${hd(nap(ossz() + 1, 0))} – ${hd(nap(ossz() + 4, 0))}</span><b>Miami Beach</b></div><div class="ct-n"><b>3 éj</b></div></li>` : ''}</ol>
          ${l.length < 4 ? `<div class="ct-uj"><span>Hozzáadnátok még valamit?</span>${P().filter(p => !l.some(x => x[0] === p.id)).map(p => `<button data-ed="uj" data-id="${p.id}">+ ${p.r}</button>`).join('')}</div>` : ''}</div></div>
        ${r.tul.map(([o, i]) => `<p class="ct-w">${nv(lab(i))[0].toUpperCase() + nv(lab(i)).slice(1)} és ${nv(lab(i + 1))} között kb. ${ORA(o)} óra az autóút. Ez egy napra Olival sok.</p>`).join('')}
        <div class="ct-p"><div><span>Az egész út, ${h.vx()}</span><strong>${h.ft(Math.round(sh(r.total) / 1000) * 1000)}</strong><span>Budapestről, ${D.m ? 'febr. 23. – márc. 9.' : 'febr. 17. – márc. 3.'}</span></div>
          <table><tbody><tr><td>Repülőjegyek</td><td>${h.ft(sh(r.fl))}</td></tr><tr><td>Szállás</td><td>${h.ft(sh(Math.round(r.stay)))}</td></tr><tr><td>Étkezés, sofőr, programok (becslés)</td><td>${h.ft(Math.round(sh(r.other) / 1000) * 1000)}</td></tr></tbody></table>
          <div class="ct-sg" role="group" aria-label="Szállás szintje">${['Kedvező', 'Kényelmes', 'Prémium'].map((n, i) => `<button data-sz="${i}" class="${i === r.t ? 'on' : ''}" aria-pressed="${i === r.t}">${n}</button>`).join('')}</div>
          <p>Kb. ${ORA(r.h)} óra autózás összesen, ebből a sofőr kb. ${h.ft(Math.round(sh(r.sofor) / 1000) * 1000)}${r.becs ? ', részben becsült szakaszárral' : ''}. A szállásárak a dec. 28-i Booking-keresés éjszakánkénti árából számolódnak, a pontosat a link mutatja.${l.some(x => x[0] === 'tortuguero') ? ' A tortugueroi csónak ára a helyi költségben van.' : ''}</p>
          ${`<a class="ct-go" href="#/ut/${D.m ? 'costa-rica-miami' : 'costa-rica'}${kesz ? `?valtozat=${kesz}` : ''}">${kesz ? 'Teljes napi terv és foglalás' : 'Repjegyek és reptéri szállás ehhez az úthoz'} →</a>`}</div>
        ${ki.length ? `<div class="ct-ki"><h3>Ami kimaradt</h3><ul>${ki.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}`;
    }
    const m0 = D.m; D.m = true;
    const kesz = KESZ.map((x, i) => { const q = ar(x[1]); return `<button data-kesz="${i}"><b>${x[0]}</b><span>${x[2]}</span>${strip(x[1])}<small>kb. ${ORA(q.h)} óra autózás</small><em>${H().m(H().sh(q.total))}</em></button>`; }).join(''); D.m = m0;
    return `${fej}${be}${ketto()}<h3 class="ct-h3">Kész ötletek, Miamival együtt</h3><div class="ct-q">${kesz}</div>`;
  }

  // ── bekötés ──
  function mount(main) {
    const t = main.querySelector('#crterv'), kb = main.querySelector('#crki'), bar = main.querySelector('.cr-bar');
    const draw = what => {
      if (what !== 'terv') { kb.innerHTML = ki(); main.querySelectorAll('[data-ert]').forEach(e => { e.innerHTML = ertek(e.dataset.ert); }); }
      t.innerHTML = terv(); const n = Object.keys(me().p).length;
      bar.querySelector('span').textContent = `${n} hely pontozva a nyolcból`; bar.classList.toggle('van', n > 0);
    };
    main.querySelector('.cr').addEventListener('change', e => { if (e.target.id === 'crnev') { rename(e.target.value); jott = []; draw(); } });
    main.querySelector('.cr').addEventListener('click', async e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset, cur = () => { const a = best([1, 2, 3]); if (D.e) return D.e; const k = a.l.length, z = D.alt ? (k > 2 ? best([1, 2]) : best([3])) : null; return (z || a).l; };
      const keep = sel => { const x = sel && main.querySelector(sel); if (x) x.focus({ preventScroll: true }); };
      if (d.pt) { const id = b.closest('[data-ert]').dataset.ert; rate(id, +d.pt); b.closest('[data-ert]').innerHTML = ertek(id); draw('terv'); keep(`[data-ert="${id}"] [data-pt="${d.pt}"]`); return; }
      if ('ki' in d) { if (!d.ki) { D.en = ''; delete D.r['']; } else if (!D.en) rename(d.ki); else D.en = d.ki; save(); draw(); if (!d.ki) keep('#crnev'); return; }
      if (d.m) { D.m = d.m === '1'; D.e = null; D.alt = 0; save(); draw('terv'); keep(`[data-m="${d.m}"]`); return; }
      if (d.alt) { D.alt = +d.alt; save(); draw('terv'); keep(`[data-alt="${d.alt}"]`); return; }
      if (d.ed) { D.e = edit(cur(), d.ed, d.id); save(); draw('terv'); keep(`[data-ed="${d.ed}"][data-id="${d.id}"]`); return; }
      if (d.sz) { Utak.S.tier = +d.sz; H().save(); draw('terv'); keep(`[data-sz="${d.sz}"]`); return; }
      if ('vissza' in d) { D.e = null; save(); draw('terv'); return; }
      if (d.kesz) { D.m = true; D.e = KESZ[+d.kesz][1].map(x => [...x]); save(); draw('terv'); main.querySelector('#utvonal').scrollIntoView({ behavior: 'smooth' }); return; }
      if ('kuld' in d) { if (!D.en) { const i = main.querySelector('#crnev'); i.scrollIntoView({ block: 'center' }); i.focus({ preventScroll: true }); H().toast('Előbb írd be a neved'); return; } await H().send(link(), 'Costa Rica: így pontoztam'); }
    });
    draw();
  }
  return { applyQuery, mount, best, ar, D };
})();
