// Hides dishes that contain a chosen allergen. The choice is remembered in this browser only.
const box = document.querySelector('.skip'), cards = [...document.querySelectorAll('.dishes .dish')], KEY = 'skip-allergens';
let off = new Set(); try { off = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch {}
function show() {
  box.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', off.has(b.dataset.t)));
  let n = 0; for (const c of cards) { c.hidden = c.dataset.a.split(' ').some(t => off.has(t)); if (!c.hidden) n++; }
  box.querySelector('[role=status]').textContent = off.size ? `Showing ${n} of ${cards.length} dishes. Packaged foods vary, so still read every label.` : '';
}
box.addEventListener('click', e => { const t = e.target.dataset.t; if (!t) return; off.has(t) ? off.delete(t) : off.add(t); try { localStorage.setItem(KEY, JSON.stringify([...off])); } catch {} show(); });
box.hidden = false; show();
