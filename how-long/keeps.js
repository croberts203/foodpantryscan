// Storage pages: works out a date from the chart times on the page, and filters the list. Nothing typed here is saved or sent.
const f = document.querySelector('.when');
if (f) {
  const sel = f.querySelector('select'), inp = f.querySelector('input'), out = f.querySelector('.out'), q = f.querySelector('.q');
  const day = d => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const nice = d => d.toLocaleDateString('en-US', {weekday:'short', month:'short', day:'numeric', ...(d.getFullYear() === new Date().getFullYear() ? {} : {year:'numeric'})});
  const run = () => {
    const o = sel.selectedOptions[0].dataset, now = day(new Date()); q.textContent = {bought:'When did you buy it?', opened:'When did you open it?', cooked:'When did you cook it?', 'put away':'When did you put it away?'}[o.from];
    inp.max = iso(now); if (!inp.value) { out.textContent = ''; return; }
    const [y, m, d] = inp.value.split('-').map(Number), start = new Date(y, m - 1, d, 12); if (start > now) { out.textContent = 'Pick today or an earlier day.'; return; }
    const at = n => new Date(y, m - 1, d + n, 12), a = at(+o.min), b = at(+o.max), one = o.min === o.max, cold = o.kind === 'cold', place = `in the ${o.in}`;
    out.innerHTML = now > b ? `<b class="past">Past the ${cold ? 'limit' : "chart’s time"} since ${nice(b)}.</b><br>${cold ? 'Throw it out, even if it looks and smells fine.' : o.kind === 'dairy' ? 'When in doubt, throw it out.' : 'It is past the usual time for good quality. Check it before you use it.'}`
      : `<b>${one ? `Use it by ${nice(b)}.` : now > a ? `Use it by ${nice(b)} at the latest.` : `Best by ${nice(a)}, and no later than ${nice(b)}.`}</b><br>That is for food kept ${place} the whole time.${o.z ? ' If you can’t get to it, freeze it before then.' : ''}`;
  };
  inp.value = iso(new Date()); sel.addEventListener('change', run); inp.addEventListener('input', run); f.addEventListener('submit', e => e.preventDefault()); f.hidden = false; run();
}
const find = document.querySelector('.find');
if (find) {
  const i = find.querySelector('input'), none = document.querySelector('.none'), secs = [...document.querySelectorAll('.kg')].filter(s => s.querySelector('.kl')); find.hidden = false;
  i.addEventListener('input', () => { const w = i.value.toLowerCase().trim().split(/\s+/).filter(Boolean).map(x => x.length > 3 ? x.replace(/s$/, '') : x); let n = 0;
    for (const s of secs) { let k = 0; for (const l of s.querySelectorAll('li')) { l.hidden = !w.every(x => l.dataset.w.includes(x)); if (!l.hidden) k++; } s.hidden = !k; n += k; }
    none.textContent = n ? '' : 'No chart covers that food by that name. Try a simpler word, such as fish or cheese.'; });
}
