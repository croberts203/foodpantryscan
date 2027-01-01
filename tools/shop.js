// "Order what's hard to find" block on recipe pages: specialty pantry items and the tools the steps call for.
// Everyday groceries are left out on purpose. Used by tools/build-pages.js.
const TAG = 'cdrstudios-20';
// [ingredient pattern, label, Amazon search]
const FOOD = `instant dashi|Instant dashi|hondashi instant dashi
\\bmirin\\b|Mirin|mirin cooking wine
gochujang|Gochujang|gochujang korean chili paste
miso paste|Miso paste|miso paste
fish sauce|Fish sauce|fish sauce
oyster sauce|Oyster sauce|oyster sauce
hoisin|Hoisin sauce|hoisin sauce
red curry paste|Red curry paste|thai red curry paste
coconut milk|Coconut milk|canned coconut milk
garam masala|Garam masala|garam masala
berbere|Berbere spice|berbere spice
cajun seasoning|Cajun seasoning|cajun seasoning
curry powder|Curry powder|curry powder
\\bturmeric|Turmeric|ground turmeric
ground coriander|Ground coriander|ground coriander
ground allspice|Ground allspice|ground allspice
smoked paprika|Smoked paprika|smoked paprika
sesame oil|Toasted sesame oil|toasted sesame oil
sesame seeds|Sesame seeds|sesame seeds
nori|Nori seaweed|nori sheets
glass noodles|Glass noodles|glass noodles sweet potato or mung bean
rice noodles|Rice noodles|rice noodles
ramen noodles|Ramen noodles|dried ramen noodles
rice paper|Rice paper wrappers|rice paper wrappers
tahini|Tahini|tahini
masa harina|Masa harina|masa harina
chickpea flour|Chickpea flour|chickpea flour besan
rice flour|Rice flour|rice flour
almond flour|Almond flour|almond flour
semolina|Semolina|semolina flour
capers|Capers|nonpareil capers
ladyfingers|Ladyfingers|ladyfingers savoiardi
unsweetened coconut flakes|Unsweetened coconut|unsweetened coconut flakes
bulgur|Bulgur wheat|bulgur wheat
tamari|Gluten-free tamari|gluten free tamari
active dry yeast|Active dry yeast|active dry yeast
cocoa powder|Cocoa powder|unsweetened cocoa powder
vanilla extract|Vanilla extract|pure vanilla extract`.split('\n').map(l => { const p = l.split('|'), q = p.pop(), n = p.pop(); return [new RegExp(p.join('|'), 'i'), n, q]; });
const GEAR = [[/16[05]°|145°/, 'Instant-read thermometer', 'instant read meat thermometer'], [/deep[- ]fr|350°F oil|oil to 3\d\d°/i, 'Deep-fry thermometer', 'deep fry thermometer clip'], [/\bwok\b/i, 'Wok', 'carbon steel wok'],
  [/skewer/i, 'Skewers', 'metal kebab skewers'], [/muffin (tin|pan|cup)/i, 'Muffin tin', 'muffin tin 12 cup'], [/loaf pan/i, 'Loaf pan', 'loaf pan 9x5'], [/springform/i, 'Springform pan', 'springform pan 9 inch'], [/tart pan/i, 'Tart pan', 'tart pan removable bottom'],
  [/bundt/i, 'Bundt pan', 'bundt pan'], [/waffle (iron|maker)/i, 'Waffle iron', 'waffle iron'], [/steamer/i, 'Steamer basket', 'bamboo steamer basket'], [/roll (it|the dough|out|each)|roll(ed)? .{0,20}(thin|thick)/i, 'Rolling pin', 'rolling pin'], [/\bsieve\b|\bstrain/i, 'Fine-mesh strainer', 'fine mesh strainer'],
  [/baking dish/i, 'Baking dish', 'ceramic baking dish 9x13'], [/parchment/i, 'Parchment paper', 'parchment paper sheets'], [/piping bag/i, 'Piping bags', 'piping bags and tips'], [/ramekin/i, 'Ramekins', 'ramekins'], [/food processor/i, 'Food processor', 'food processor'], [/blender/i, 'Blender', 'blender'], [/skillet/i, 'Cast iron skillet', 'cast iron skillet 12 inch'], [/whisk/i, 'Whisk', 'balloon whisk stainless']];
const link = ([, n, q]) => `<li><a href="https://www.amazon.com/s?k=${encodeURIComponent(q).replace(/%20/g, '+')}&amp;tag=${TAG}" target="_blank" rel="sponsored nofollow noopener">${n} on Amazon</a></li>`;
// Amazon only credits apps it has approved, so inside a store app the links go out untagged (same rule as AMZ_TAG in app.js)
const UNTAG = `<script>(function(){var a=!!window.ReactNativeWebView;try{if(/^(android-app:\\/\\/(org\\.flytyingrecipes|com\\.grainandkerf)\\.|app-info:)/.test(document.referrer))sessionStorage.setItem("store_app","1");a=a||sessionStorage.getItem("store_app")==="1"}catch(e){}if(a)document.querySelectorAll('a[href*="amazon.com"]').forEach(function(x){x.href=x.href.replace(/&tag=[^&]*/,"")})})()</script>`;
module.exports = (ing, stepsHtml) => {
  const steps = stepsHtml.replace(/<[^>]+>/g, ' ');
  const f = FOOD.filter(x => ing.some(i => x[0].test(i))).slice(0, 5), g = GEAR.filter(x => x[0].test(steps)).slice(0, 3);
  if (!f.length && !g.length) return '';
  return `<!--shop--><h2>Order for this recipe</h2><p class="meta">Each link opens an Amazon search. These are paid links: as an Amazon Associate I earn from qualifying purchases.</p>${f.length ? `<h3>Pantry items</h3><ul>${f.map(link).join('')}</ul>` : ''}${g.length ? `<h3>Kitchen tools</h3><ul>${g.map(link).join('')}</ul>` : ''}${UNTAG}<!--/shop-->`;
};
