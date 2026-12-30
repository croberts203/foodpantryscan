// Makes the "What can I make with ..." pages in cook-with/, links each recipe page to them, and lists them in sitemap.xml:
//   node tools/build-cookwith.js      Run it after tools/build-pages.js. Never edit the pages in cook-with/ by hand.
// It uses only dishes that already have their own page and picture. A dish is listed when the food is one of its first four ingredients or is in its name.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8'), {KEEPS} = require('./keeps-data.js');
const c = vm.createContext({window:{}});
vm.runInContext(['foods.js','recipes2.js','recipes.js'].map(read).join('\n') + '\n;this.X = {FOODS, RECIPES, ALLERGENS, allergens, hrMin};', c);
const {FOODS, RECIPES, ALLERGENS, allergens, hrMin} = c.X, byId = new Map(RECIPES.map(r => [r.id.slice(2), r]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SITE = 'https://foodpantryscan.com', V = 1, header = read('recipes/index.html').match(/<header>[\s\S]*?<\/header>/)[0];
// address | name in a question | name on the list | group | foods in foods.js | storage page | words that count when they are in a dish's name
const COOK = `
chicken|chicken|Chicken|Meat and fish|chickenbreast chickenthighs wholechicken chickenwings cookedchicken|chicken|chicken
ground-beef|ground beef|Ground beef|Meat and fish|groundbeef|ground-beef|
beef|steak or a beef roast|Steak and beef roasts|Meat and fish|steak beefroast|steak|beef steak
pork|pork|Pork|Meat and fish|porkchops porkshoulder ribs|pork|pork
bacon|bacon|Bacon|Meat and fish|bacon|bacon|bacon
ham|ham|Ham|Meat and fish|ham|ham|ham
sausage|sausage|Sausage|Meat and fish|sausage italiansausage|sausage|sausage
hot-dogs|hot dogs|Hot dogs|Meat and fish|hotdogs|hot-dogs|
lamb|lamb|Lamb|Meat and fish|lamb groundlamb||lamb
shrimp|shrimp|Shrimp|Meat and fish|shrimp|shrimp|shrimp
white-fish|cod, tilapia or other white fish|White fish|Meat and fish|whitefish|white-fish|fish
salmon|salmon|Salmon|Meat and fish|salmon cannedsalmon|salmon|salmon
canned-tuna|canned tuna|Canned tuna|Meat and fish|tuna|canned-food|tuna
clams-and-mussels|clams or mussels|Clams and mussels|Meat and fish|clams mussels||clam mussel
eggs|eggs|Eggs|Dairy, eggs and tofu|eggs|eggs|egg omelet frittata
cheese|cheese|Cheese|Dairy, eggs and tofu|cheddar mozzarella parmesan feta swisscheese ricotta creamcheese cottagecheese paneer goatcheese bluecheese|cheese|cheese
yogurt|yogurt|Yogurt|Dairy, eggs and tofu|yogurt|yogurt|yogurt
milk|milk|Milk|Dairy, eggs and tofu|milk|milk|milk
buttermilk|buttermilk|Buttermilk|Dairy, eggs and tofu|buttermilk|milk|buttermilk
cream|heavy cream|Heavy cream|Dairy, eggs and tofu|cream|cream|cream
tofu|tofu|Tofu|Dairy, eggs and tofu|tofu||tofu
rice|rice|Rice|Pantry|rice brownrice|rice|rice
pasta|pasta|Pasta|Pantry|pasta lasagnanoodles gfpasta|pasta|pasta spaghetti
rice-noodles|rice noodles|Rice noodles|Pantry|ricenoodles||
bread|leftover bread|Bread|Pantry|bread|bread|bread
tortillas|tortillas|Tortillas|Pantry|corntortillas flourtortillas|tortillas|
lentils|lentils|Lentils|Pantry|lentils|dried-beans|lentil
chickpeas|chickpeas|Chickpeas|Pantry|chickpeas|canned-food|chickpea
beans|canned beans|Canned beans|Pantry|blackbeans kidneybeans whitebeans pintobeans refriedbeans blackeyedpeas|canned-food|
cornmeal|cornmeal or grits|Cornmeal and grits|Pantry|grits masaharina||cornmeal cornbread grits
canned-tomatoes|canned tomatoes|Canned tomatoes|Pantry|crushedtomatoes cannedtomatoes|canned-food|
coconut-milk|coconut milk|Coconut milk|Pantry|coconutmilk||
puff-pastry-and-phyllo|puff pastry or phyllo|Puff pastry and phyllo|Pantry|puffpastry phyllo||
almonds|almonds|Almonds|Pantry|almonds almondflour||almond
walnuts-and-pecans|walnuts or pecans|Walnuts and pecans|Pantry|walnuts||walnut pecan
chocolate|chocolate chips or cocoa|Chocolate and cocoa|Pantry|chocolatechips cocoa||chocolate
potatoes|potatoes|Potatoes|Vegetables|potatoes|potatoes|potato
sweet-potatoes|sweet potatoes|Sweet potatoes|Vegetables|sweetpotatoes||
cabbage|cabbage|Cabbage|Vegetables|cabbage|cabbage|cabbage
carrots|carrots|Carrots|Vegetables|carrots|carrots|carrot
tomatoes|fresh tomatoes|Tomatoes|Vegetables|tomatoes|tomatoes|
spinach|spinach|Spinach|Vegetables|spinach||spinach
mushrooms|mushrooms|Mushrooms|Vegetables|mushrooms|mushrooms|mushroom
bell-peppers|bell peppers|Bell peppers|Vegetables|bellpepper|bell-peppers|
eggplant|eggplant|Eggplant|Vegetables|eggplant||eggplant
zucchini|zucchini|Zucchini|Vegetables|zucchini||zucchini
cucumbers|cucumbers|Cucumbers|Vegetables|cucumber||cucumber
broccoli|broccoli|Broccoli|Vegetables|broccoli|broccoli|broccoli
cauliflower|cauliflower|Cauliflower|Vegetables|cauliflower||cauliflower
green-beans|green beans|Green beans|Vegetables|greenbeans||
leeks|leeks|Leeks|Vegetables|leeks||leek
apples|apples|Apples|Fruit|apples|apples|apple
bananas|bananas|Bananas|Fruit|bananas|bananas|banana
berries|berries|Berries|Fruit|berries frozenberries|berries|berry strawberry blueberry raspberry
oranges|oranges|Oranges|Fruit|oranges orangejuice||orange
lemons|lemons|Lemons|Fruit|lemon|lemons|lemon
pineapple|pineapple|Pineapple|Fruit|pineapple||pineapple`.trim().split('\n').map(l => { const [slug, q, name, group, keys, keep, words] = l.split('|'); return {slug, q, name, group, keys:keys.split(' '), keep, words:words ? words.split(' ') : []}; });
for (const k of COOK) { for (const x of k.keys) if (!FOODS[x]) throw Error(`${k.slug}: no food called ${x}`); if (k.keep && !KEEPS.some(x => x[0] === k.keep)) throw Error(`${k.slug}: no storage page called ${k.keep}`); }

// Every dish with its own page: its picture and that picture's credit come from the page itself.
const DISH = [];
for (const d of fs.readdirSync(path.join(root, 'recipes'))) {
  const f = path.join(root, 'recipes', d, 'index.html'); if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8'), id = (t.match(/href="\/#recipe\/([^"]+)"/) || [])[1], r = byId.get(id); if (!r) continue;
  const src = (t.match(/<img src="([^"]+)"[^>]*class="hero"/) || t.match(/<img [^>]*class="hero"[^>]*src="([^"]+)"/) || [])[1]; if (!src) throw Error('No picture on ' + d);
  const ai = src.startsWith('/ai/'), cred = ai ? '' : (t.match(/<summary>Photo credits<\/summary>[\s\S]*?<ul>(<li>[\s\S]*?<\/li>)/) || [])[1]; if (!ai && !cred) throw Error('No photo credit on ' + d);
  const a = allergens(r), main = r.ing.filter(i => !i.opt && !['salt', 'pepper'].includes(i.food)), nm = ' ' + r.name.toLowerCase().replace(/[^a-z]+/g, ' ');
  DISH.push({slug:d, f, r, ai, cred, img:src.replace('/960px-', '/500px-'), a:ALLERGENS.map(x => x[0]).filter(x => a.has[x] || a.opt[x]), foods:new Set(main.map(i => i.food)),
    on:new Set(COOK.filter(k => main.slice(0, 4).some(i => k.keys.includes(i.food)) || (main.some(i => k.keys.includes(i.food)) && k.words.some(w => nm.includes(' ' + w)))).map(k => k.slug)),
    at:k => { const n = main.findIndex(i => k.keys.includes(i.food)); return n - (k.words.some(w => nm.includes(' ' + w)) ? 4 : 0); }});
}
const has = (x, k) => k.keys.some(y => x.foods.has(y)), low = s => s.charAt(0).toLowerCase() + s.slice(1);
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const head = (title, desc, url, img, extra = '') => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Food Pantry Scan</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}"><meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:image" content="${esc(img)}"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#ffd23f"><link rel="icon" href="/icon-192.png"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gabarito:wght@500;700;800&family=Figtree:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="/blog/blog.css?v=5"><link rel="stylesheet" href="/how-long/keeps.css?v=1">${extra}</head><body>\n${header}\n`;
const foot = (creds, ai) => `\n<footer><p><a href="/">Open the pantry app</a> <a href="/cook-with/">Cook with what you have</a> <a href="/recipes/">Recipes by cuisine</a> <a href="/instead-of/">What to use instead</a> <a href="/how-long/">How long food keeps</a> <a href="/blog/">All posts</a> <a href="/privacy.html">Privacy</a></p>${creds.length ? `<details><summary>Photo credits</summary><p>Photos show similar dishes, are cropped, and come from Wikimedia Commons.</p><ul>${creds.join('')}</ul></details>` : ''}${ai ? '<p>Some pictures on this page were made with AI to show the dish.</p>' : ''}<p>Food Pantry Scan is made by CDR Studios.</p><p data-amazon-disclosure style="margin:14px auto 0;padding:0 16px;text-align:center;font-size:14px">As an Amazon Associate I earn from qualifying purchases.</p></footer></body></html>`;
const abs = u => u.startsWith('/') ? SITE + u : u.replace('/500px-', '/960px-');
const out = path.join(root, 'cook-with'); fs.mkdirSync(out, {recursive:true});
const made = [];
for (const k of COOK) {
  const list = DISH.filter(x => x.on.has(k.slug)); if (list.length < 6) throw Error(`${k.slug} has only ${list.length} dishes`);
  const url = `/cook-with/${k.slug}/`, cui = new Map(); for (const x of list) (cui.get(x.r.cuisine) || cui.set(x.r.cuisine, []).get(x.r.cuisine)).push(x);
  const secs = [...cui].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])); for (const [, l] of secs) l.sort((a, b) => a.at(k) - b.at(k) || a.r.name.localeCompare(b.r.name));
  // Foods to narrow by: ones that split the list usefully, most common first.
  const also = COOK.filter(o => o !== k && !o.keys.some(x => k.keys.includes(x))).map(o => [o, list.filter(x => has(x, o)).length]).filter(([, n]) => n >= Math.max(2, list.length * .04) && n < list.length).sort((a, b) => b[1] - a[1]).slice(0, 14).map(x => x[0]);
  const keep = k.keep && KEEPS.find(x => x[0] === k.keep), top = secs[0][1].find(x => !x.ai) || list.find(x => !x.ai) || list[0], title = `What can I make with ${k.q}?`;
  const dish = x => `<a class="dish" data-a="${x.a.join(' ')}" data-m="${x.r.mins}" data-f="${also.filter(o => has(x, o)).map(o => o.slug).join(' ')}" href="/recipes/${x.slug}/"><img src="${x.img}" alt="" loading="lazy"><b>${esc(x.r.name)}</b><small>${hrMin(+x.r.mins)}, serves ${x.r.serves}</small></a>`;
  const desc = `${list.length} dishes with ${k.q} from ${secs.length === 1 ? 'one cuisine' : secs.length + ' cuisines'}, each with a picture, ingredients, allergens and steps. Narrow them by what else you have.`;
  const chip = (kind, v, w) => `<button type="button" aria-pressed="false" data-${kind}="${v}">${esc(w)}</button>`;
  const crumbs = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Cook with what you have',item:SITE + '/cook-with/'},{'@type':'ListItem',position:2,name:k.name,item:SITE + url}]};
  const items = {'@context':'https://schema.org','@type':'ItemList',name:title,numberOfItems:list.length,itemListElement:secs.flatMap(x => x[1]).map((x, n) => ({'@type':'ListItem',position:n + 1,url:`${SITE}/recipes/${x.slug}/`}))};
  const near = COOK.filter(o => o.group === k.group && o !== k);
  fs.mkdirSync(path.join(out, k.slug), {recursive:true});
  fs.writeFileSync(path.join(out, k.slug, 'index.html'), head(title, desc, url, abs(top.img), ld(crumbs) + ld(items)) + `<main><div class="head"><p class="meta"><a href="/cook-with/">Cook with what you have</a></p><h1>${esc(title)}</h1><p class="lead">${list.length} dishes from ${secs.length === 1 ? 'one cuisine' : secs.length + ' cuisines'}. Tap what else you have to narrow them down.</p></div>
<form class="skip pick" hidden>${also.length ? `<fieldset><legend>I also have</legend><div>${also.map(o => chip('h', o.slug, o.name)).join('')}</div></fieldset>` : ''}<fieldset><legend>I have this long</legend><div>${[[30, '30 min or less'], [60, '1 hour or less']].map(x => chip('t', ...x)).join('')}</div></fieldset><fieldset><legend>Leave out dishes with</legend><div>${ALLERGENS.map(x => chip('a', ...x)).join('')}</div></fieldset><p class="meta" role="status"></p></form>
${secs.map(([n, l]) => `<section class="cq"><h2>${esc(n)}</h2><div class="dishes">${l.map(dish).join('')}</div></section>`).join('\n')}
<section class="more"><h2>${keep ? `How long ${esc(low(keep[2]))} keeps` : 'Match it to your whole pantry'}</h2>${keep ? `<p>${esc(keep[6])} <a href="/how-long/${keep[0]}/">See the full chart and sources</a></p>` : ''}<p>The app checks every recipe against everything you have, your diet and your allergies. It’s free, with no account.</p><p><a class="btn" href="/#with/${k.keys[0]}">See more in the app</a></p></section>
<section class="more"><h2>More: ${esc(k.group.toLowerCase())}</h2><p class="links">${near.map(o => `<a href="/cook-with/${o.slug}/">${esc(o.name)}</a>`).join('')}</p></section>
<p class="meta">These recipes were written with AI help and have not all been cooked in a test kitchen, so check meat and fish with a thermometer. For an allergy, read every package label.</p></main><script src="/cook-with/pick.js?v=${V}"></script>` + foot([...new Set(list.map(x => x.cred).filter(Boolean))], list.some(x => x.ai)));
  made.push({k, n:list.length, top});
}
for (const d of fs.readdirSync(out, {withFileTypes:true})) if (d.isDirectory() && !COOK.some(k => k.slug === d.name)) throw Error('cook-with/' + d.name + ' is not in the list any more');
// Front page. No picture is used twice.
const seen = new Set(), face = m => { const l = DISH.filter(x => x.on.has(m.k.slug) && !x.ai && !seen.has(x.img)).sort((a, b) => a.at(m.k) - b.at(m.k) || a.r.name.localeCompare(b.r.name)); const x = l[0] || m.top; seen.add(x.img); return x; };
for (const m of made) m.face = face(m);
const groups = [...new Set(COOK.map(k => k.group))], lead = `Pick a food you want to use up. ${new Set(DISH.filter(x => x.on.size).map(x => x.slug)).size.toLocaleString('en-US')} dishes sorted by ${made.length} everyday foods.`;
fs.writeFileSync(path.join(out, 'index.html'), head('What can I make with what I have?', lead, '/cook-with/', abs(made[0].face.img)) + `<main><div class="head"><h1>What can I make with what I have?</h1><p class="lead">${lead}</p><label class="find" hidden>Find a food<input type="search" placeholder="Chicken, rice, eggs…" autocomplete="off"></label><p class="none" role="status"></p></div>
${groups.map(g => `<section class="cq"><h2>${esc(g)}</h2><div class="dishes">${made.filter(m => m.k.group === g).map(m => `<a class="dish" data-w="${esc((m.k.name + ' ' + m.k.q + ' ' + m.k.keys.flatMap(x => [FOODS[x].name, ...FOODS[x].alias]).join(' ')).toLowerCase())}" href="/cook-with/${m.k.slug}/"><img src="${m.face.img}" alt="" loading="lazy"><b>${esc(m.k.name)}</b><small>${m.n} dishes</small></a>`).join('')}</div></section>`).join('\n')}
<section class="more"><h2>Have a few things to use up?</h2><p>Add what you have to the app and it puts the recipes that use the most of it first. It’s free, with no account.</p><p><a class="btn" href="/">Open the pantry app</a></p></section></main><script src="/cook-with/pick.js?v=${V}"></script>` + foot([...new Set(made.map(m => m.face.cred).filter(Boolean))], made.some(m => m.face.ai)));
// Each recipe page links to the foods it uses, most important first.
let linked = 0;
for (const x of DISH) {
  const old = fs.readFileSync(x.f, 'utf8'), l = COOK.filter(k => x.on.has(k.slug)).sort((a, b) => x.at(a) - x.at(b)).slice(0, 4);
  let t = old.replace(/<!--with-->[\s\S]*?<!--\/with-->/, '');
  if (l.length) { if (!t.includes('<section class="more">')) throw Error('No place for links on ' + x.slug); t = t.replace('<section class="more">', () => `<!--with--><section class="more"><h2>More ways to use what you have</h2><p class="links">${l.map(k => `<a href="/cook-with/${k.slug}/">${esc(k.name)}</a>`).join('')}</p></section><!--/with--><section class="more">`); linked++; }
  t = t.replace(/\/blog\/blog\.css\?v=\d+/, '/blog/blog.css?v=5');
  if (t !== old) fs.writeFileSync(x.f, t);
}
const sm = path.join(root, 'sitemap.xml'), old = fs.readFileSync(sm, 'utf8').replace(/<url><loc>https:\/\/foodpantryscan\.com\/cook-with\/[^<]*<\/loc><\/url>/g, '');
fs.writeFileSync(sm, old.replace('</urlset>', ['', ...COOK.map(k => k.slug + '/')].map(s => `<url><loc>${SITE}/cook-with/${s}</loc></url>`).join('') + '</urlset>'));
console.log(`${made.length} cook-with pages, ${linked} of ${DISH.length} recipe pages linked.`); if (process.argv[2] === '-v') console.log(made.map(m => `${m.k.slug} ${m.n}`).join(', '));
