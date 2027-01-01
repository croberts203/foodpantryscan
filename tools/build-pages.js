// Refreshes the recipe web pages from the recipe data: ingredients, allergens, times, wording and the allergen filter on cuisine pages.
// Run from the site folder after changing foods.js or recipes.js:  node tools/build-pages.js
// Safe to run again: it replaces what it wrote before. It does not create pages for new recipes.
const fs = require('fs'), path = require('path'), vm = require('vm');
const shop = require('./shop.js');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const app = read('app.js').split('\n'), line = s => { const n = app.findIndex(l => l.startsWith(s)); if (n < 0) throw Error('app.js no longer has: ' + s); return n; };
const a0 = line('function amount('), amountSrc = app.slice(a0, line('const one = ') + 1).join('\n');
const c = vm.createContext({window:{}});
vm.runInContext(['foods.js','recipes2.js','recipes.js'].map(read).join('\n') + '\n' + [app[line('const FR = ')], app[line('function num(')], amountSrc].join('\n') + '\n;this.X = {FOODS, RECIPES, ALLERGENS, allergens, allergenHtml, amount, hrMin};', c);
const {RECIPES, ALLERGENS, allergens, allergenHtml, amount, hrMin} = c.X, byId = new Map(RECIPES.map(r => [r.id.slice(2), r]));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const swap = (t, re, to, what) => { if (!re.test(t)) throw Error('Pattern not found: ' + what); return t.replace(re, typeof to === 'function' ? to : () => to); };
const dirs = fs.readdirSync(path.join(root, 'recipes')).filter(d => fs.existsSync(path.join(root, 'recipes', d, 'index.html'))), idOf = {}; let n = 0, lists = 0;
for (const d of dirs) { const m = read(`recipes/${d}/index.html`).match(/href="\/#recipe\/([^"]+)"/); if (m) idOf[d] = m[1]; }
const chips = `<!--filter--><form class="skip" hidden aria-label="Leave out allergens"><p><b>Leave out dishes with</b></p><div>${ALLERGENS.map(([t, w]) => `<button type="button" aria-pressed="false" data-t="${t}">${w}</button>`).join('')}</div><p class="meta" role="status"></p></form><script src="/recipes/filter.js?v=1" defer></script><!--/filter-->`;
for (const d of dirs) {
  const f = path.join(root, 'recipes', d, 'index.html'), old = fs.readFileSync(f, 'utf8'); let t = old;
  t = t.replace(/\ba (?=[AEIO][a-z]+ (?:&(?:amp;)? \w+ )?recipe with)/g, 'an ').replace(/\/blog\/blog\.css\?v=\d+/, '/blog/blog.css?v=5');
  if (!t.includes('href="/cook-with/"')) t = t.replace('<a href="/recipes/">Recipes by cuisine</a>', '<a href="/cook-with/">Cook with what you have</a> <a href="/recipes/">Recipes by cuisine</a>');
  if (!t.includes('href="/how-long/"')) t = t.replace('<a href="/blog/">All posts</a>', '<a href="/how-long/">How long food keeps</a> <a href="/blog/">All posts</a>');
  if (!t.includes('<a href="/instead-of/">')) t = t.replace('<a href="/how-long/">How long food keeps</a>', '<a href="/instead-of/">What to use instead</a> <a href="/how-long/">How long food keeps</a>');
  t = t.replace(/<small>(\d+) min, serves/g, (_, m) => `<small>${hrMin(+m)}, serves`);
  const r = byId.get(idOf[d]);
  if (idOf[d]) {
    if (!r) throw Error('No recipe data for ' + d);
    const ing = r.ing.map(i => amount(i, 1) + (i.opt ? ' (optional)' : ''));
    t = swap(t, /(<h2>Ingredients<\/h2><ul>)[\s\S]*?<\/ul>/, (_, a) => a + ing.map(i => `<li>${esc(i)}</li>`).join('') + '</ul>', d + ' ingredients');
    t = swap(t, /"recipeIngredient":\[.*?\](?=,"recipeInstructions")/, '"recipeIngredient":' + JSON.stringify(ing).replace(/</g, '\\u003c'), d + ' data');
    t = t.replace(/<!--allergens-->[\s\S]*?<!--\/allergens-->/, '');
    t = swap(t, /<h2>Steps<\/h2>/, `<!--allergens--><h2>Allergens</h2>${allergenHtml(r)}<!--/allergens--><h2>Steps</h2>`, d + ' steps');
    t = t.replace(/<!--shop-->[\s\S]*?<!--\/shop-->/, '');
    t = swap(t, /(<h2>Steps<\/h2><ol>)([\s\S]*?)<\/ol>/, (m, _, st) => m + shop(ing, st), d + ' shop');
    t = t.replace(/(<img [^>]*?)alt="[^"]*"([^>]*class="hero")/, (_, a, b) => `${a}alt="${esc(r.name).replace(/"/g, '&quot;')}"${b}`); n++;
  } else if (/-food$/.test(d)) {
    t = t.replace(/<!--filter-->[\s\S]*?<!--\/filter-->/, '');
    t = t.replace(/<a class="dish"(?: data-a="[^"]*")? href="\/recipes\/([^"/]+)\/"/g, (_, s) => { const q = byId.get(idOf[s]); if (!q) throw Error('No data for card ' + s); const a = allergens(q); return `<a class="dish" data-a="${Object.keys({...a.has, ...a.opt}).join(' ')}" href="/recipes/${s}/"`; });
    t = swap(t, /<div class="dishes">/, chips + '<div class="dishes">', d + ' grid'); lists++;
  }
  if (t !== old) fs.writeFileSync(f, t);
}
console.log(`${n} recipe pages and ${lists} cuisine pages are up to date.`);
