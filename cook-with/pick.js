// Cook-with pages: narrows the dishes by other foods on hand, time and allergens. Only the allergen choice is remembered, in this browser.
const box = document.querySelector('.pick'), secs = [...document.querySelectorAll('.cq')], cards = [...document.querySelectorAll('.cq .dish')];
const tidy = () => secs.forEach(s => s.hidden = ![...s.querySelectorAll('.dish')].some(c => !c.hidden));
if (box) {
  const KEY = 'skip-allergens', have = new Set(), btns = [...box.querySelectorAll('button')]; let off = new Set(), mins = 0;
  try { off = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
  const words = s => s ? s.split(' ') : [];
  const fits = (c, h, t) => [...h].every(x => words(c.dataset.f).includes(x)) && (!t || +c.dataset.m <= t) && !words(c.dataset.a).some(x => off.has(x));
  const show = () => {
    let n = 0; for (const c of cards) { c.hidden = !fits(c, have, mins); if (!c.hidden) n++; } tidy();
    for (const b of btns) { const {h, t, a} = b.dataset, on = h ? have.has(h) : t ? mins === +t : off.has(a); b.setAttribute('aria-pressed', on);
      if (h) b.disabled = !on && !cards.some(c => fits(c, new Set([...have, h]), mins)); }
    box.querySelector('[role=status]').textContent = !have.size && !mins && !off.size ? '' : (n ? `Showing ${n} of ${cards.length} dishes.` : 'No dish here fits all of that. Turn one choice off.') + (off.size ? ' Packaged foods vary, so still read every label.' : '');
  };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const {h, t, a} = b.dataset, flip = (s, x) => s.has(x) ? s.delete(x) : s.add(x);
    if (h) flip(have, h); else if (t) mins = mins === +t ? 0 : +t; else { flip(off, a); try { localStorage.setItem(KEY, JSON.stringify([...off])); } catch {} } show(); });
  box.hidden = false; show();
}
const find = document.querySelector('.find');
if (find) {
  const i = find.querySelector('input'), none = document.querySelector('.none'); find.hidden = false;
  i.addEventListener('input', () => { const w = i.value.toLowerCase().trim().split(/\s+/).filter(Boolean).map(x => x.length > 3 ? x.replace(/s$/, '') : x); let n = 0;
    for (const c of cards) { c.hidden = !w.every(x => c.dataset.w.includes(x)); if (!c.hidden) n++; } tidy(); none.textContent = n ? '' : 'No page for that food yet. The app can search every recipe for it.'; });
}
