# Food Pantry Scan

Home pantry, shopping list and recipe app. Static files; everything a person adds stays in their own browser.

- `foods.js`: ingredients, storage times and allergens
- `recipes.js`, `recipes2.js`: recipes. Rows marked `usda` come from US government recipe collections (public domain)
- `pics.js`: dish pictures, drawn from each recipe's ingredients
- `photos.js`: photos from Wikimedia Commons, with photographer and license; each file keeps its own license. `ai/` holds pictures made with AI
- `nutrition.js`: USDA Standard Reference 28 values (public domain)
- Product lookups: Open Food Facts, Open Database License
- `zxing.min.js`: ZXing barcode reader, Apache 2.0
- `tools/build-pages.js`: after changing foods or recipes, run `node tools/build-pages.js` to refresh ingredients, allergens and times on the pages in `recipes/`. It does not create pages for new recipes
- Allergens come from the ingredients in `foods.js`. When a note or step names an allergen its ingredient does not carry, add it to `HIDDEN` or `ASIDE` at the end of `recipes.js`
- `how-long/`: storage-time pages, made by `node tools/build-keeps.js` from `tools/keeps-data.js`. Never edit the pages by hand. Every time must be copied from the chart named beside it. Run it after changing recipes too
- Order tab: links are plain Amazon searches. The Amazon Associates ID goes in `AMZ_TAG` near the end of `app.js`; the required disclosure appears by itself once it is set
- `cook-with/`: "What can I make with ..." pages, made by `node tools/build-cookwith.js` from the recipe pages. Never edit the pages by hand (`pick.js` is the only hand-written file). After changing recipes run, in this order: `build-pages.js`, `build-cookwith.js`, `build-keeps.js`, `build-instead.js`
- `instead-of/`: "What can I use instead of ..." pages, made by `node tools/build-instead.js` from `tools/instead-data.js`. Never edit the pages by hand (`instead.js` and `instead.css` are hand-written). Every amount must be copied from the chart named beside it. It also adds the "Out of something?" line to recipe pages and makes `map.js`, which the app uses
- `share.png`: the 1200x630 picture shown when the home page or a swap page is shared
- `tools/shop.js`: the "Order for this recipe" Amazon links on recipe pages, added by `build-pages.js`
