const API = 'https://rkxzfzzjzrnkiyopbdke.supabase.co/functions/v1/pantry-newsletter';
const joined = v => { try { if (v) localStorage.setItem('fps-joined', '1'); return localStorage.getItem('fps-joined'); } catch { return null; } };
document.querySelectorAll('.join').forEach(s => {
  const f = s.querySelector('form'), got = s.querySelector('.got'), open = () => { [...s.children].forEach(c => c.hidden = c !== got); };
  if (joined()) open();
  f.addEventListener('submit', async e => { e.preventDefault(); const b = f.querySelector('button'), m = f.querySelector('.msg'), d = new FormData(f); m.textContent = ''; b.disabled = true; b.textContent = 'Joining…';
    try { const r = await fetch(API, {method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({action:'subscribe', email:d.get('email'), wish:d.get('wish'), company:d.get('company'), source:f.dataset.src})}), j = await r.json().catch(() => ({}));
      if (!r.ok) throw Error(j.error || 'That didn’t go through. Please try again.'); joined(1); open(); s.scrollIntoView({block:'center'}); }
    catch (x) { m.textContent = x instanceof TypeError ? 'No connection. Check your internet and try again.' : x.message; b.disabled = false; b.textContent = 'Join and get the printables'; } });
});
