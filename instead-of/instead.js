// "Use instead" pages: scales each swap to the amount a recipe needs, and hides swaps with an allergen. tools/build-instead.js uses the same amount wording.
// Amounts are in teaspoons (cup 48, tablespoon 3). Only the allergen choice is remembered, in this browser.
const EIGHTHS = {0:'', .125:'⅛', .25:'¼', .375:'⅜', .5:'½', .625:'⅝', .75:'¾', .875:'⅞'}, CUPS = [[48,''],[36,'¾'],[32,'⅔'],[24,'½'],[16,'⅓'],[12,'¼'],[0,'']];
const mix = n => { const w = Math.floor(n + 1e-9), f = Math.round((n - w) * 8) / 8; return f === 1 ? String(w + 1) : (w || '') + EIGHTHS[f]; };
function amt(t) {
  if (t < .0625) return 'a pinch';
  const step = t < 3 ? .125 : t < 12 ? .25 : .5; t = Math.max(step, Math.round(t / step) * step);
  let best = null, low = 9;
  for (const [c, w] of CUPS) {
    let r = t % 48; if (c === 48 ? r : c > r) continue; if (c !== 48) r -= c;
    const whole = Math.floor(t / 48), out = []; if (whole || (c && c !== 48)) out.push(`${whole || ''}${w} cup${whole > 1 || (whole === 1 && w) ? 's' : ''}`);
    if (r) { if (r % 1.5 === 0 && r >= 3) out.push(mix(r / 3) + ' Tbsp'); else { const b = Math.floor(r / 3), s = r - b * 3; if (b) out.push(b + ' Tbsp'); if (s) out.push(mix(s) + ' tsp'); } }
    const score = out.length + (r > 18 ? 2 : 0); if (score < low) { low = score; best = out; }
  }
  return best.join(' + ');
}
// One part of a swap: [amount, words, counted?, words when more than one]
const part = (p, k) => { const [n, w, one, many] = p; if (!n) return w; return one ? `${mix(Math.max(.25, Math.round(n * k * 4) / 4))} ${n * k > 1.1 ? many : w}` : `${amt(n * k)} ${w}`; };
if (typeof module !== 'undefined') module.exports = {amt, part, mix};
else {
  const form = document.querySelector('.calc'), KEY = 'skip-allergens', cards = [...document.querySelectorAll('.swap')];
  if (form) {
    const n = form.elements.n, u = form.elements.u, U = {cup:48, tbsp:3, tsp:1, egg:1}, base = +form.dataset.base, q = new URLSearchParams(location.search);
    const run = () => { const need = +n.value * U[u.value], k = need / base;
      for (const c of cards) { c.querySelector('.mix').innerHTML = JSON.parse(c.dataset.p).map(p => `<li>${part(p, k)}</li>`).join('');
        const l = c.querySelector('.less'); if (l) l.textContent = amt(+c.dataset.less * k); }
      document.querySelector('.for').textContent = u.value === 'egg' ? `${n.value} ${n.value === '1' ? 'egg' : 'eggs'}` : amt(need); };
    const uu = q.get('u'), nn = +q.get('n');
    if (nn && [...u.options].some(o => o.value === uu)) { u.value = uu; const o = [...n.options].reduce((a, b) => Math.abs(b.value - nn) < Math.abs(a.value - nn) ? b : a); if (Math.abs(o.value - nn) < .05) n.value = o.value; else if (nn < 100) { const x = new Option(mix(nn), nn); n.add(x); n.value = x.value; } }
    form.addEventListener('submit', e => e.preventDefault()); form.addEventListener('change', run); form.hidden = false; run();
  }
  const box = document.querySelector('.skip');
  if (box) {
    let off = new Set(); try { off = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
    const btns = [...box.querySelectorAll('button')], show = () => { let left = 0; for (const c of cards) { c.hidden = c.dataset.a.split(' ').some(a => a && off.has(a)); if (!c.hidden) left++; }
      for (const b of btns) b.setAttribute('aria-pressed', off.has(b.dataset.a)); const hid = cards.length - left;
      box.querySelector('[role=status]').textContent = !hid ? '' : left ? `Showing ${left} of ${cards.length}. Packaged foods vary, so still read every label.` : 'None of these swaps leaves that out.'; };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; off.has(b.dataset.a) ? off.delete(b.dataset.a) : off.add(b.dataset.a); try { localStorage.setItem(KEY, JSON.stringify([...off])); } catch {} show(); });
    box.hidden = false; show();
  }
  const find = document.querySelector('.find');
  if (find) { const i = find.querySelector('input'), none = document.querySelector('.none'), secs = [...document.querySelectorAll('.kg')].filter(s => s.querySelector('[data-w]')); find.hidden = false;
    i.addEventListener('input', () => { const w = i.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let n = 0; for (const s of secs) { let k = 0; for (const l of s.querySelectorAll('[data-w]')) { l.hidden = !w.every(x => l.dataset.w.includes(x)); if (!l.hidden) k++; } s.hidden = !k; n += k; } none.textContent = n ? '' : 'No chart here covers that by that name.'; }); }
}
