// Makes the storage-time pages in how-long/ and lists them in sitemap.xml:  node tools/build-keeps.js
// Edit tools/keeps-data.js, never the pages. Each time must come from the chart named beside it.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), {SRC, KEEPS} = require('./keeps-data.js');
const c = vm.createContext({window:{}});
vm.runInContext(['foods.js','recipes2.js','recipes.js'].map(read).join('\n') + '\n;this.X = {FOODS, RECIPES};', c);
const {FOODS, RECIPES} = c.X, byId = new Map(RECIPES.map(r => [r.id.slice(2), r]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SITE = 'https://foodpantryscan.com', V = 1, header = read('recipes/index.html').match(/<header>[\s\S]*?<\/header>/)[0];

// Recipe pages with a real photo, and the photo's credit line, taken from the pages themselves.
const DISH = [];
for (const d of fs.readdirSync(path.join(root, 'recipes'))) {
  const f = path.join(root, 'recipes', d, 'index.html'); if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8'), id = (t.match(/href="\/#recipe\/([^"]+)"/) || [])[1], img = (t.match(/<meta property="og:image" content="([^"]+)"/) || [])[1], r = byId.get(id);
  if (!r || !/^https:\/\/upload\.wikimedia\.org\/.*\/960px-/.test(img)) continue;
  const cred = (t.match(/<summary>Photo credits<\/summary>[\s\S]*?<ul>(<li>[\s\S]*?<\/li>)/) || [])[1]; if (!cred) continue;
  DISH.push({slug:d, r, img, cred, meta:(t.match(/<p class="lead">([^<]+)<\/p>/) || [])[1] || ''});
}
// Storage pages whose cook-with page has another address; the rest share one.
const WITH = {steak:'beef', 'dried-beans':'lentils'}, withPage = s => { const x = WITH[s] || s; return fs.existsSync(path.join(root, 'cook-with', x, 'index.html')) ? x : ''; };
const used = new Map();
function dishes(k) {
  const keys = k[5].split(' '), word = k[1].replace(/^(raw|fresh|heavy|dried|cooking|canned) /, '').replace(/s$/, '').toLowerCase();
  const score = x => { const at = x.r.ing.findIndex(i => !i.opt && keys.includes(i.food)); if (at < 0) return -1; return (keys.includes(x.r.ing[at].food) ? 10 : 0) - at * 1.5 - keys.indexOf(x.r.ing[at].food) + (x.r.name.toLowerCase().includes(word) ? 8 : 0) - (used.get(x.slug) || 0) * 9; };
  const l = DISH.map(x => [score(x), x]).filter(x => x[0] >= 0).sort((a, b) => b[0] - a[0] || a[1].slug.localeCompare(b[1].slug)), out = [];
  for (const [, x] of l) { if (out.length === 4) break; if (out.some(o => o.r.cuisine === x.r.cuisine)) continue; out.push(x); used.set(x.slug, (used.get(x.slug) || 0) + 1); }
  return out;
}
const UNIT = {day:1, week:7, month:30, year:365};
function range(s) { const m = s.match(/^(\d+)(?: to (\d+))? (day|week|month|year)s?$/); return m && [+m[1] * UNIT[m[3]], +(m[2] || m[1]) * UNIT[m[3]]]; }
const cell = s => s === '-' ? 'Not advised' : s || '<span class="no">Not listed</span>';
const verb = q => /s$/.test(q) && q !== 'asparagus' ? 'do' : 'does', where = k => k[4] === 'shelf' ? '' : k[0] === 'potatoes' || k[0] === 'onions' ? '' : ' in the fridge';
const ask = k => `How long ${verb(k[1])} ${k[1]} last${where(k)}?`;
const head = (title, desc, url, img, extra = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Food Pantry Scan</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}"><meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${img}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffd23f"><link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@500;700;800&family=Figtree:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="/blog/blog.css?v=5"><link rel="stylesheet" href="/how-long/keeps.css?v=${V}">${extra}</head><body>\n${header}\n`;
const foot = creds => `\n<footer><p><a href="/">Open the pantry app</a> <a href="/instead-of/">What to use instead</a> <a href="/how-long/">How long food keeps</a> <a href="/cook-with/">Cook with what you have</a> <a href="/recipes/">Recipes by cuisine</a> <a href="/blog/">All posts</a> <a href="/privacy.html">Privacy</a></p>${creds.length ? `<details><summary>Photo credits</summary><p>Photos show similar dishes, are cropped, and come from Wikimedia Commons.</p><ul>${creds.join('')}</ul></details>` : ''}<p>Food Pantry Scan is made by CDR Studios.</p><p data-amazon-disclosure style="margin:14px auto 0;padding:0 16px;text-align:center;font-size:14px">As an Amazon Associate I earn from qualifying purchases.</p></footer><script src="/how-long/keeps.js?v=${V}"></script></body></html>`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const SAFE = {
  cold:['Keep the fridge at 40°F or below and the freezer at 0°F or below.', 'Put perishable food away within 2 hours, or 1 hour when it is above 90°F. Throw out anything left out longer.', 'Food held at 0°F stays safe. Freezer times are about taste and texture.'],
  dairy:['Keep the fridge at 40°F or below and the freezer at 0°F or below.', 'Put dairy away within 2 hours, or 1 hour when it is above 90°F. Throw out anything left out longer.', 'Food held at 0°F stays safe. Freezer times are about taste and texture.'],
  fresh:['Keep the fridge at 40°F or below and the freezer at 0°F or below.', 'Produce times are about quality. Your own fruit and vegetables may go sooner or later.', 'Put cooked or other perishable food away within 2 hours, or 1 hour when it is above 90°F.'],
  shelf:['Keep pantry food sealed and dry, away from ovens, hot water pipes and heating ducts.', 'Pantry food may still be safe past these times, but the quality drops.', 'Once it is cooked, put it in the fridge within 2 hours, or 1 hour when it is above 90°F.'],
};
const MEAT = ['<b>In the fridge:</b> slow and safe. You can refreeze it, cooked or not.', '<b>In cold water:</b> in a leak-proof bag, with the water changed every 30 minutes. Cook it right away.', '<b>In the microwave:</b> cook it right away.'];
const groups = [...new Set(KEEPS.map(k => k[3]))]; let n = 0;
for (const k of KEEPS) {
  const [slug, q, name, group, kind, keys, answer, rows, notes] = k, url = `/how-long/${slug}/`;
  for (const x of keys.split(' ')) if (!FOODS[x]) throw Error(`${slug}: no food called ${x}`);
  for (const r of rows) { if (r.length !== 6) throw Error(`${slug}: bad row ${r[0]}`); for (const s of r[5].split(' ')) if (!SRC[s]) throw Error(`${slug}: no source ${s}`); for (const v of r.slice(2, 5)) if (v && v !== '-' && !range(v) && !/^(Indefinitely|1 to 2 months from purchase)$/.test(v)) throw Error(`${slug}: cannot read "${v}"`); }
  const pantry = rows.some(r => r[2]), fridge = rows.some(r => r[3]), freezer = rows.some(r => r[4]), cols = [pantry && ['Pantry', 2], fridge && ['Fridge', 3], freezer && ['Freezer', 4]].filter(Boolean);
  const table = `<table class="keep"><thead><tr><th scope="col">Food</th>${cols.map(x => `<th scope="col">${x[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${esc(r[0])}<small>${r[5].split(' ').map(s => SRC[s][2]).join(', ')}</small></th>${cols.map(x => `<td>${cell(r[x[1]])}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const opts = rows.map(r => { const w = r[3] && range(r[3]) ? 3 : 2, d = r[w] && range(r[w]); return d && `<option data-min="${d[0]}" data-max="${d[1]}" data-from="${r[1]}" data-in="${w === 3 ? 'fridge' : 'pantry'}" data-kind="${kind !== 'dairy' && w === 3 && r[1] !== 'bought' ? 'cold' : kind}"${r[4] && r[4] !== '-' ? ' data-z="1"' : ''}>${esc(r[0])}</option>`; }).filter(Boolean);
  const tool = opts.length ? `<form class="when" hidden><h2>Find your date</h2><label>What do you have?<select>${opts.join('')}</select></label><label><span class="q">When did you buy it?</span><input type="date"></label><p class="out" role="status"></p></form>` : '';
  const ds = dishes(k), srcs = [...new Set(rows.flatMap(r => r[5].split(' ')).concat(/New Mexico/.test(notes) ? 'NM' : [], /Clemson/.test(notes) ? (kind === 'shelf' ? 'CLP' : 'CLF') : [], /FDA/.test(notes) ? 'FDA' : [], /FoodSafety/.test(notes) ? 'FSG' : [], 'FSIS'))];
  const others = KEEPS.filter(x => x[3] === group && x !== k).slice(0, 12), meat = group === 'Meat and fish';
  const crumbs = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'How long food keeps',item:SITE + '/how-long/'},{'@type':'ListItem',position:2,name,item:SITE + url}]};
  const img = ds[0] ? ds[0].img : SITE + '/icon-512.png';
  const html = head(ask(k), answer, url, img, ld(crumbs)) + `<main><article><p class="meta"><a href="/how-long/">How long food keeps</a> / ${esc(group)}</p><h1>${esc(ask(k))}</h1><p class="answer">${esc(answer)}</p>${table}${tool}<h2>Good to know</h2><ul>${[...notes, ...SAFE[kind]].map(x => `<li>${esc(x)}</li>`).join('')}</ul>${meat ? `<h2>Three safe ways to thaw it</h2><ul>${MEAT.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}<h2>Let the app watch the date</h2><p>Scan the barcode or type the food in. The app works out a replace-by date and puts the food on your shopping list when it runs low on time. It’s free, with no account.</p><p><a class="btn" href="/">Open the pantry app</a></p><h2>Sources</h2><ul>${srcs.map(s => `<li><a href="${SRC[s][1]}">${esc(SRC[s][0])}</a></li>`).join('')}</ul><p class="meta">Checked against these charts on December 28, 2026. If the package gives an earlier use-by date, go by the package. Always use the printed date for infant formula.</p></article>${ds.length ? `<section class="more"><h2>Use it up tonight</h2><div class="dishes">${ds.map(x => `<a class="dish" href="/recipes/${x.slug}/"><img src="${x.img.replace('/960px-', '/500px-')}" alt="" loading="lazy"><b>${esc(x.r.name)}</b><small>${x.meta}</small></a>`).join('')}</div>${withPage(slug) ? `<p><a class="btn" href="/cook-with/${withPage(slug)}/">What else can I make with it?</a></p>` : ''}</section>` : ''}${others.length ? `<section class="more"><h2>More: ${esc(group.toLowerCase())}</h2><p class="links">${others.map(x => `<a href="/how-long/${x[0]}/">${esc(x[2])}</a>`).join('')}</p></section>` : ''}</main>` + foot([...new Set(ds.map(x => x.cred))]);
  fs.mkdirSync(path.join(root, 'how-long', slug), {recursive:true}); fs.writeFileSync(path.join(root, 'how-long', slug, 'index.html'), html); n++;
}
for (const d of fs.readdirSync(path.join(root, 'how-long'), {withFileTypes:true})) if (d.isDirectory() && !KEEPS.some(k => k[0] === d.name)) throw Error('how-long/' + d.name + ' has no entry in keeps-data.js');
const lead = `Fridge, freezer and pantry times for ${n} kinds of food, from FDA, USDA, FoodSafety.gov and university charts.`;
fs.writeFileSync(path.join(root, 'how-long', 'index.html'), head('How long does food last? Fridge, freezer and pantry times', lead, '/how-long/', DISH.find(x => x.slug === 'chicken-noodle-soup').img) + `<main><div class="head"><h1>How long does food last?</h1><p class="lead">${lead}</p><label class="find" hidden>Find a food<input type="search" placeholder="Chicken, milk, rice…" autocomplete="off"></label><p class="none" role="status"></p></div>${groups.map(g => `<section class="kg"><h2>${esc(g)}</h2><ul class="kl">${KEEPS.filter(k => k[3] === g).map(k => `<li data-w="${esc((k[2] + ' ' + k[1] + ' ' + k[7].map(r => r[0]).join(' ') + ' ' + k[5].split(' ').flatMap(x => [FOODS[x].name, ...FOODS[x].alias]).join(' ')).toLowerCase())}"><a href="/how-long/${k[0]}/"><b>${esc(k[2])}</b><span>${esc(k[6])}</span></a></li>`).join('')}</ul></section>`).join('')}<section class="kg"><h2>Sources</h2><ul>${Object.values(SRC).map(s => `<li><a href="${s[1]}">${esc(s[0])}</a></li>`).join('')}</ul></section></main>` + foot([]));
const sm = path.join(root, 'sitemap.xml'), old = fs.readFileSync(sm, 'utf8').replace(/<url><loc>https:\/\/foodpantryscan\.com\/how-long\/[^<]*<\/loc><\/url>/g, '');
fs.writeFileSync(sm, old.replace('</urlset>', ['', ...KEEPS.map(k => k[0] + '/')].map(s => `<url><loc>${SITE}/how-long/${s}</loc></url>`).join('') + '</urlset>'));
// The app links a food to its page.
const map = {}; for (const k of KEEPS) for (const x of k[5].split(' ')) map[x] ??= k[0];
fs.writeFileSync(path.join(root, 'how-long', 'map.js'), `// Made by tools/build-keeps.js: which storage page covers which food.\nwindow.KEEPS = ${JSON.stringify(map)};\n`);
console.log(`${n} storage pages from ${DISH.length} recipe pages with photos.`);
