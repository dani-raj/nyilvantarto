/* Felnőttenkénti nézet: G.pp esetén minden családi forintösszeg a felét mutatja (2 felnőtt fizet, Oli nem osztó).
   A megjelenített szöveget alakítja át, így minden oldalra érvényes. Kivétel: [data-nopp] és a „/ fő”, „fejenként” jelölésű, már egy főre szóló árak. */
(() => {
  const NUM = '\\d{1,3}(?:[ \\u00a0\\u202f]\\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?';
  const RE = new RegExp(`(?<![\\d,.])((?:${NUM})(?:\\s?(?:[–-]|\\/)\\s?(?:${NUM}))*)(\\s?)(M Ft|M(?![A-Za-zÀ-ž])|millió Ft|e Ft|ezer Ft|e(?![A-Za-zÀ-ž])|Ft)`, 'g');
  const PER = /^[\s*]*(-tól\*?\s*)?(\/\s*fő|körül fejenként|fejenként|\/\s*felnőtt)/;
  const parse = s => +s.replace(/[ \u00a0\u202f]/g, '').replace(',', '.');
  const fmt = (v, unit, dec) => {
    if (/^M|millió/.test(unit)) return v.toLocaleString('hu-HU', { minimumFractionDigits: Number.isInteger(v) ? 0 : Math.max(dec, 2), maximumFractionDigits: Math.max(dec, 2) });
    if (dec && !Number.isInteger(v)) return v.toLocaleString('hu-HU', { maximumFractionDigits: dec + 1 });
    return Math.round(v).toLocaleString('hu-HU');
  };
  const conv = s => s.replace(RE, (all, nums, sp, unit, off, str) => {
    if (PER.test(str.slice(off + all.length))) return all;
    if (unit === 'e' && !/\d$/.test(nums)) return all;
    return nums.replace(new RegExp(NUM, 'g'), n => fmt(parse(n) / 2, unit, (n.split(',')[1] || '').length)) + sp + unit;
  });
  const orig = new WeakMap(), done = new WeakMap();
  const on = () => !!(window.G && G.pp);
  const skip = n => { const p = n.parentElement; return !p || p.closest('[data-nopp],script,style,textarea,#pp-toggle'); };
  function fix(t) {
    if (done.get(t) === t.data || skip(t)) return;
    orig.set(t, t.data);
    let c = conv(t.data);
    c = c.replace(/(?<!és )3 főre/g, '1 felnőttre');
    done.set(t, c); if (c !== t.data) t.data = c;
  }
  function walk(root) {
    if (root.nodeType === 3) return fix(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) if (/\d/.test(n.data)) fix(n);
  }
  let last = null;
  const mo = new MutationObserver(ms => { if (last !== on()) paint(); if (!on()) return; for (const m of ms) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(walk); } });
  mo.observe(document.body, { subtree: true, childList: true, characterData: true });

  const btn = document.createElement('div'); btn.id = 'pp-toggle'; btn.setAttribute('role', 'group'); btn.setAttribute('aria-label', 'Árak megjelenítése');
  const paint = () => {
    last = on();
    btn.innerHTML = `<button data-pp="0" aria-pressed="${!on()}" class="${on() ? '' : 'on'}">Család</button><button data-pp="1" aria-pressed="${on()}" class="${on() ? 'on' : ''}">1 felnőtt</button>`;
    document.documentElement.classList.toggle('pp-on', on());
  };
  btn.onclick = e => {
    const b = e.target.closest('[data-pp]'); if (!b || !window.G) return;
    G.pp = b.dataset.pp === '1'; localStorage.setItem('g', JSON.stringify(G)); paint();
    const y = scrollY; dispatchEvent(new HashChangeEvent('hashchange'));
    setTimeout(() => { if (on()) walk(document.body); scrollTo(0, y); }, 60);
  };
  document.body.appendChild(btn); paint();
  if (on()) walk(document.body);
  window.PP = { conv, on };
})();
