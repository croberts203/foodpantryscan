// Storage times behind /how-long/. Every time is copied from one of these charts. Do not add a time that is not in one of them.
// Row: [what, starting from (bought|opened|cooked|put away), pantry, fridge, freezer, sources]. '-' = the chart says not to; '' = the chart gives no time.
const SRC = {
  FSG: ['FoodSafety.gov, Cold Food Storage Chart', 'https://www.foodsafety.gov/food-safety-charts/cold-food-storage-charts', 'FoodSafety.gov'],
  FDA: ['FDA, Refrigerator & Freezer Storage Chart (PDF)', 'https://fda.gov/media/74435/download', 'FDA'],
  CLF: ['Clemson Extension, Food Storage: Refrigerator & Freezer (HGIC 3522)', 'https://hgic.clemson.edu/factsheet/food-storage-refrigerator-freezer/', 'Clemson'],
  CLP: ['Clemson Extension, Food Storage: Pantry (HGIC 3525)', 'https://hgic.clemson.edu/factsheet/food-storage-pantry', 'Clemson'],
  NM: ['New Mexico State University, Storing Food Safely (Guide E-118)', 'https://pubs.nmsu.edu/_e/E118/', 'NMSU'],
  FSIS: ['USDA FSIS, Keep Food Safe! Food Safety Basics', 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/steps-keep-food-safe', 'USDA'],
};
const COOKED = ['Cooked meat or poultry', 'cooked', '', '3 to 4 days', '2 to 6 months', 'FSG'];
const LEFT = w => [w, 'cooked', '', '3 to 4 days', '', 'FSIS'];
// slug, name in a question, name on the list, group, kind (cold = safety limit, dairy, fresh = produce, shelf), foods in foods.js, short answer, rows, notes
const KEEPS = [
['chicken','raw chicken','Chicken','Meat and fish','cold','chickenbreast chickenthighs wholechicken cookedchicken','Raw chicken keeps 1 to 2 days in the fridge, whole or in pieces. Cooked chicken keeps 3 to 4 days.',[
 ['Raw pieces (breasts, thighs, wings)','bought','','1 to 2 days','9 months','FSG'],['Raw whole chicken','bought','','1 to 2 days','1 year','FSG'],['Raw ground chicken','bought','','1 to 2 days','3 to 4 months','FSG'],['Cooked chicken','cooked','','3 to 4 days','2 to 6 months','FSG'],['Chicken nuggets or patties','cooked','','3 to 4 days','1 to 3 months','FSG'],['Chicken salad','cooked','','3 to 4 days','-','FSG']],
 ['If dinner plans slip, freeze it on day one. Two days goes quickly.']],
['turkey','turkey','Turkey','Meat and fish','cold','groundturkey cookedturkey','Raw turkey keeps 1 to 2 days in the fridge. Cooked turkey keeps 3 to 4 days, and gravy only 1 to 2.',[
 ['Cooked turkey','cooked','','3 to 4 days','2 to 6 months','FSG'],['Gravy and meat broth','cooked','','1 to 2 days','2 to 3 months','FDA'],['Raw whole turkey','bought','','1 to 2 days','1 year','FSG'],['Raw turkey pieces','bought','','1 to 2 days','9 months','FSG'],['Raw ground turkey','bought','','1 to 2 days','3 to 4 months','FSG']],
 ['After a holiday meal, put the leftovers in shallow containers so they cool fast.']],
['ground-beef','ground beef','Ground beef','Meat and fish','cold','groundbeef','Raw ground beef keeps 1 to 2 days in the fridge and 3 to 4 months in the freezer.',[
 ['Raw ground beef or hamburger','bought','','1 to 2 days','3 to 4 months','FSG'],['Raw ground lamb, pork, veal or mixtures','bought','','1 to 2 days','3 to 4 months','FSG'],['Cooked ground beef','cooked','','3 to 4 days','2 to 6 months','FSG']],
 ['Ground meat has a shorter limit than steak: 1 to 2 days against 3 to 5.']],
['steak','steak','Steak and beef roasts','Meat and fish','cold','steak beefroast','Raw steaks and roasts keep 3 to 5 days in the fridge. Beef cut up for stew keeps only 1 to 2.',[
 ['Raw steaks','bought','','3 to 5 days','4 to 12 months','FSG'],['Raw roasts','bought','','3 to 5 days','4 to 12 months','FSG'],['Raw stew meat','bought','','1 to 2 days','3 to 4 months','FDA'],['Cooked steak or roast','cooked','','3 to 4 days','2 to 6 months','FSG']],
 ['Stew meat goes with ground meat on the FDA and Clemson charts, not with whole roasts.']],
['pork','pork chops','Pork chops and roasts','Meat and fish','cold','porkchops porkshoulder ribs','Raw pork chops and pork roasts keep 3 to 5 days in the fridge.',[
 ['Raw pork chops','bought','','3 to 5 days','4 to 12 months','FSG'],['Raw pork roast','bought','','3 to 5 days','4 to 12 months','FSG'],['Raw ground pork','bought','','1 to 2 days','3 to 4 months','FSG'],['Chops already stuffed','bought','','1 day','-','FDA'],['Cooked pork','cooked','','3 to 4 days','2 to 6 months','FSG']],
 ['The FDA chart gives a shorter freezer time for chops, 4 to 6 months.']],
['bacon','bacon','Bacon','Meat and fish','cold','bacon','Bacon keeps 1 week in the fridge and 1 month in the freezer.',[
 ['Bacon','bought','','1 week','1 month','FSG FDA']],['One month is short for a freezer, so date the package.']],
['sausage','sausage','Sausage','Meat and fish','cold','sausage italiansausage','Raw sausage keeps 1 to 2 days in the fridge. Fully cooked sausage keeps 1 week.',[
 ['Raw sausage','bought','','1 to 2 days','1 to 2 months','FSG'],['Fully cooked sausage','bought','','1 week','1 to 2 months','FSG'],['Smoked breakfast links or patties','bought','','7 days','1 to 2 months','FDA'],['Bought frozen, once cooked','cooked','','3 to 4 days','1 to 2 months from purchase','FSG']],
 ['Check the label to see whether yours is raw or fully cooked.']],
['ham','ham','Ham','Meat and fish','cold','ham','Sliced cooked ham keeps 3 to 5 days in the fridge. A whole cooked ham keeps 1 week.',[
 ['Cooked ham, slices, half or spiral cut','bought','','3 to 5 days','1 to 2 months','FSG'],['Cooked ham, whole, store wrapped','bought','','1 week','1 to 2 months','FSG'],['Fully cooked, vacuum sealed, unopened','bought','','2 weeks','1 to 2 months','FSG'],['Fresh ham, uncured and raw','bought','','3 to 5 days','6 months','FSG'],['Fresh ham, uncured, after cooking','cooked','','3 to 4 days','3 to 4 months','FSG'],['Country ham, cooked','cooked','','1 week','1 month','FSG'],['Shelf-stable canned ham, opened','opened','','3 to 4 days','1 to 2 months','FSG'],['Prosciutto, Parma or Serrano, cut','opened','','2 to 3 months','1 month','FSG']],
 ['For a sealed ham, the chart says 2 weeks or the use-by date.','The FDA chart is a day shorter for cooked slices: 3 to 4 days.']],
['lunch-meat','lunch meat','Lunch meat','Meat and fish','cold','lunchmeat','Lunch meat keeps 3 to 5 days once opened or sliced at the deli, and 2 weeks sealed.',[
 ['Opened, or sliced at the deli','opened','','3 to 5 days','1 to 2 months','FSG'],['Sealed package','bought','','2 weeks','1 to 2 months','FSG']],
 ['Deli-sliced meat counts as opened from the day you buy it.']],
['hot-dogs','hot dogs','Hot dogs','Meat and fish','cold','hotdogs','Hot dogs keep 1 week in the fridge once opened, and 2 weeks sealed.',[
 ['Opened package','opened','','1 week','1 to 2 months','FSG'],['Sealed package','bought','','2 weeks','1 to 2 months','FSG']],['After a cookout, throw out any that sat out more than 2 hours, or 1 hour if it was above 90°F.']],
['salmon','salmon','Salmon and other oily fish','Meat and fish','cold','salmon cannedsalmon','Raw salmon keeps 1 to 2 days in the fridge on the FDA chart. FoodSafety.gov allows up to 3.',[
 ['Raw salmon, mackerel, tuna, bluefish','bought','','1 to 2 days','2 to 3 months','FDA'],['Cooked fish','cooked','','3 to 4 days','4 to 6 months','FDA'],['Smoked fish','bought','','14 days','2 months','FDA'],['Canned seafood, opened and out of the can','opened','','3 to 4 days','2 months','FDA']],
 ['Oily fish loses quality in the freezer sooner than lean fish: 2 to 3 months against 6 to 8.']],
['white-fish','fresh fish','Cod, flounder and other lean fish','Meat and fish','cold','whitefish','Raw cod, flounder, halibut and other lean fish keep 1 to 2 days in the fridge.',[
 ['Raw lean fish','bought','','1 to 2 days','6 to 8 months','FDA'],['Cooked fish','cooked','','3 to 4 days','4 to 6 months','FDA'],['Smoked fish','bought','','14 days','2 months','FDA']],
 ['FoodSafety.gov lists 4 to 8 months in the freezer for pollock, ocean perch, rockfish and sea trout.']],
['shrimp','shrimp','Shrimp','Meat and fish','cold','shrimp','Cook raw shrimp within 1 to 2 days, the FDA chart says. FoodSafety.gov allows 3 to 5, so the shorter time is the careful one.',[
 ['Raw shrimp, FDA chart','bought','','1 to 2 days','3 to 6 months','FDA'],['Raw shrimp, FoodSafety.gov chart','bought','','3 to 5 days','6 to 18 months','FSG'],LEFT('Cooked shrimp, as leftovers')],
 ['Two government charts disagree here. We show both, and the date finder starts with the shorter one.']],
['eggs','eggs','Eggs','Dairy and eggs','cold','eggs','Raw eggs in the shell keep 3 to 5 weeks in the fridge. Hard-cooked eggs keep 1 week.',[
 ['Raw, in the shell','bought','','3 to 5 weeks','-','FSG'],['Hard-cooked','cooked','','1 week','-','FSG'],['Raw whites or yolks','opened','','2 to 4 days','12 months','FSG'],['Liquid egg substitute, opened','opened','','3 days','-','FSG'],['Quiche','cooked','','3 to 5 days','2 to 3 months','FSG'],['Egg casserole','cooked','','3 to 4 days','2 to 3 months','FSG'],['Egg salad','cooked','','3 to 4 days','-','FSG']],
 ['Keep them in the original carton in the coldest part of the fridge.','To freeze eggs, beat the yolks and whites together first. Never freeze them in the shell.']],
['milk','milk','Milk and buttermilk','Dairy and eggs','dairy','milk buttermilk evapmilk','Fresh milk keeps 5 to 7 days in the fridge.',[
 ['Fresh milk','bought','','5 to 7 days','-','CLF'],['Buttermilk','bought','','1 to 2 weeks','3 months','NM'],['Canned milk, opened','opened','','3 to 5 days','-','CLF']],
 ['New Mexico State gives milk 1 week, or a few days past the sell-by date.','Freezing milk changes its quality. Clemson does not recommend freezing milk or buttermilk.']],
['cream','heavy cream','Cream and sour cream','Dairy and eggs','dairy','cream sourcream','Charts differ on cream: 3 to 4 days at New Mexico State, up to 10 days at Clemson. Whipped cream keeps 1 day.',[
 ['Light or heavy cream, New Mexico State','bought','','3 to 4 days','4 months','NM'],['Unwhipped cream, Clemson','bought','','10 days','-','CLF'],['Whipped cream','opened','','1 day','2 months','CLF'],['Sour cream','bought','','4 weeks','-','CLF']],
 ['Cream that has been frozen may not whip. Use it for cooking.']],
['butter','butter','Butter','Dairy and eggs','dairy','butter margarine','Clemson gives butter 2 weeks in the fridge. New Mexico State gives it 1 to 2 months. It keeps 6 to 9 months in the freezer.',[
 ['Butter, Clemson','bought','','2 weeks','9 months','CLF'],['Butter, New Mexico State','bought','','1 to 2 months','6 to 9 months','NM']],
 ['Wrap it tightly. Keep only a 2-day supply in the butter keeper.']],
['yogurt','yogurt','Yogurt','Dairy and eggs','dairy','yogurt','Yogurt keeps 1 to 2 weeks in the fridge, or 7 days after its sell-by date.',[
 ['Yogurt','bought','','1 to 2 weeks','1 to 2 months','NM']],['Clemson counts 7 days after the sell-by date and does not recommend freezing it.']],
['cheese','cheese','Cheese','Dairy and eggs','dairy','cheddar swisscheese parmesan creamcheese cottagecheese ricotta','An opened block of hard cheese keeps about 1 month in the fridge. Soft cheeses such as ricotta keep 1 to 2 weeks.',[
 ['Hard cheese, opened','opened','','1 month','','NM'],['Hard cheese, sealed','bought','','3 to 6 months','6 months','NM'],['Cream cheese','bought','','2 weeks','-','NM'],['Ricotta','bought','','1 to 2 weeks','-','NM'],['Cottage cheese','bought','','2 weeks','-','NM'],['Cheese spread','bought','','3 to 4 weeks','-','CLF']],
 ['Hard cheese turns crumbly in the freezer, so grate it first.','For cottage cheese, Clemson is stricter: 7 days after the sell-by date.']],
['leftovers','leftovers','Leftovers, soup and pizza','Cooked food','cold','leftovers cookedchicken','Most leftovers keep 3 to 4 days in the fridge. Gravy keeps 1 to 2.',[
 COOKED,['Soup or stew','cooked','','3 to 4 days','2 to 3 months','FSG'],['Pizza','cooked','','3 to 4 days','1 to 2 months','FSG'],LEFT('Cooked rice, pasta and vegetables'),['Gravy and meat broth','cooked','','1 to 2 days','2 to 3 months','FDA'],['Egg, chicken, tuna, ham or macaroni salad','cooked','','3 to 4 days','-','FSG'],['Quiche','cooked','','3 to 5 days','2 to 3 months','FSG'],['Pumpkin or pecan pie','cooked','','3 to 4 days','1 to 2 months','FSG']],
 ['USDA gives most cooked leftovers 3 to 4 days, which covers dishes the charts do not list by name.']],
['bread','bread','Bread and rolls','Bread','shelf','bread buns','Bread keeps 3 to 7 days at room temperature. The fridge makes it go stale faster.',[
 ['Yeast bread','bought','3 to 7 days','3 to 7 days','6 to 12 months','CLF'],['Rolls, muffins and quick breads','bought','3 to 7 days','3 to 7 days','2 to 4 months','CLF'],['Pancakes and waffles','cooked','','3 to 7 days','1 to 2 months','CLF']],
 ['Freeze half the loaf when you buy it, and toast slices from frozen.','Clemson’s pantry sheet is shorter on freezing bread: 3 months.']],
['tortillas','flour tortillas','Flour tortillas','Bread','shelf','flourtortillas','Flour tortillas keep 3 months in the pantry or fridge and 6 months in the freezer.',[
 ['Flour tortillas','bought','3 months','3 months','6 months','NM']],['Once the package is open, keep them in the fridge.']],
['potatoes','potatoes','Potatoes and sweet potatoes','Produce','fresh','potatoes sweetpotatoes','Potatoes keep 1 week at room temperature, or 1 to 3 months somewhere cool, at 45 to 50°F.',[
 ['Potatoes, room temperature','bought','1 week','','','CLP'],['Potatoes, 45 to 50°F','bought','1 to 3 months','','','CLP'],['Sweet potatoes, room temperature','bought','1 week','','','CLP'],['Sweet potatoes, 60°F','bought','1 to 3 months','','','CLP'],LEFT('Cooked potatoes')],
 ['Don’t refrigerate fresh potatoes.']],
['onions','onions','Onions','Produce','fresh','onion greenonion','Dry onions keep 2 to 4 weeks at room temperature in a cool, airy spot. Green onions keep 3 to 5 days in the fridge.',[
 ['Dry onions, New Mexico State','bought','2 to 4 weeks','','','NM'],['Dry onions, Clemson','bought','1 to 3 months','','','CLP'],['Green onions','bought','','3 to 5 days','-','CLF']],['Keep dry onions dry and ventilated.']],
['carrots','carrots','Carrots and beets','Produce','fresh','carrots beets','Carrots and beets keep 2 weeks in the fridge.',[['Carrots','bought','','2 weeks','8 to 12 months','CLF'],['Beets','bought','','2 weeks','8 to 12 months','CLF']],[]],
['celery','celery','Celery','Produce','fresh','celery','Celery keeps 1 week in the fridge.',[['Celery','bought','','1 week','8 to 12 months','CLF']],['It may keep longer wrapped in a moist towel.']],
['lettuce','lettuce','Lettuce and salad greens','Produce','fresh','lettuce arugula','Lettuce and salad greens keep 1 week in the fridge.',[['Lettuce and salad greens','bought','','1 week','-','CLF']],['Clemson does not recommend freezing lettuce.']],
['broccoli','broccoli','Broccoli and cauliflower','Produce','fresh','broccoli cauliflower','Broccoli keeps 3 to 5 days in the fridge. Cauliflower keeps 1 week.',[['Broccoli','bought','','3 to 5 days','8 to 12 months','CLF'],['Cauliflower','bought','','1 week','8 to 12 months','CLF']],[]],
['mushrooms','mushrooms','Mushrooms','Produce','fresh','mushrooms','Mushrooms keep 2 to 7 days in the fridge.',[['Mushrooms','bought','','2 to 7 days','8 to 12 months','CLF']],['Don’t wash mushrooms before they go in the fridge.']],
['bell-peppers','bell peppers','Bell peppers and chilies','Produce','fresh','bellpepper jalapeno','Bell peppers and fresh chilies keep 1 week in the fridge.',[['Bell peppers','bought','','1 week','8 to 12 months','CLF'],['Chilies','bought','','1 week','8 to 12 months','CLF']],['Keep chile peppers in a paper bag in the fridge.']],
['tomatoes','tomatoes','Tomatoes','Produce','fresh','tomatoes','Tomatoes keep 1 week in the fridge.',[['Tomatoes','bought','','1 week','8 to 12 months','CLF']],[]],
['corn-on-the-cob','corn on the cob','Corn on the cob','Produce','fresh','freshcorn','Fresh corn keeps 1 to 2 days in the fridge, so buy it for tonight or tomorrow.',[['Corn on the cob','bought','','1 to 2 days','8 to 12 months','CLF']],[]],
['cabbage','cabbage','Cabbage','Produce','fresh','cabbage','Cabbage keeps 1 week in the fridge.',[['Cabbage','bought','','1 week','8 to 12 months','CLF']],[]],
['asparagus','asparagus','Asparagus','Produce','fresh','asparagus','Asparagus keeps 2 to 3 days in the fridge.',[['Asparagus','bought','','2 to 3 days','8 to 12 months','CLF']],[]],
['apples','apples','Apples','Produce','fresh','apples','Apples keep about 1 month in the fridge.',[['Apples','bought','','1 month','8 to 12 months','CLF']],['Don’t wash fruit before you store it.']],
['bananas','bananas','Bananas','Produce','fresh','bananas plantains','Bananas and plantains keep 3 days in the fridge and 8 to 12 months in the freezer.',[['Bananas and plantains','bought','','3 days','8 to 12 months','CLF']],[]],
['berries','berries','Berries and cherries','Produce','fresh','berries cherries','Fresh berries and cherries keep 2 to 3 days in the fridge.',[['Berries and cherries','bought','','2 to 3 days','8 to 12 months','CLF']],['Don’t wash fruit before you store it.']],
['lemons','lemons','Lemons, limes and oranges','Produce','fresh','lemon lime oranges','Lemons, limes, oranges and grapefruit keep 2 weeks in the fridge.',[['Lemons, limes, oranges, grapefruit','bought','','2 weeks','4 to 6 months','CLF']],[]],
['grapes','grapes','Grapes','Produce','fresh','grapes','Grapes keep 3 to 5 days in the fridge.',[['Grapes','bought','','3 to 5 days','8 to 12 months','CLF']],['Don’t wash fruit before you store it.']],
['peaches','peaches','Peaches, pears and plums','Produce','fresh','peaches pears','Peaches, pears, plums and nectarines keep 3 to 5 days in the fridge.',[['Peaches, pears, plums, nectarines, apricots','bought','','3 to 5 days','8 to 12 months','CLF']],['Don’t wash fruit before you store it.']],
['avocados','avocados','Avocados','Produce','fresh','avocado','Avocados keep 3 to 5 days in the fridge and 8 to 12 months in the freezer.',[['Avocados','bought','','3 to 5 days','8 to 12 months','CLF']],[]],
['rice','rice','Rice','Pantry','shelf','rice brownrice','Dry white rice keeps 1 year in a sealed container. Brown rice keeps 6 months, and cooked rice 3 to 4 days in the fridge.',[
 ['White rice, dry','bought','1 year','','','CLP'],['Brown rice, dry','bought','6 months','','','CLP'],['Wild rice, dry','bought','6 months','','','CLP'],LEFT('Cooked rice, as leftovers')],[]],
['pasta','pasta','Pasta','Pantry','shelf','pasta','Dry pasta keeps 1 to 2 years in the pantry. Cooked pasta keeps 3 to 4 days in the fridge.',[
 ['Dry pasta','bought','1 to 2 years','','','CLP'],LEFT('Cooked pasta, as leftovers'),['Macaroni salad','cooked','','3 to 4 days','-','FSG']],['Once a box is open, use it within a year.']],
['flour','flour','Flour','Pantry','shelf','flour wwflour','White flour keeps 10 to 15 months in a sealed container. Whole wheat flour keeps 3 months.',[
 ['White flour','bought','10 to 15 months','','','CLP'],['Whole wheat flour','bought','3 months','','','CLP'],['Cornmeal and grits','bought','12 months','','','CLP'],['Biscuit or cake mix','bought','6 months','','','CLP']],['Whole wheat flour is best in the fridge or freezer.']],
['sugar','sugar','Sugar and honey','Pantry','shelf','sugar brownsugar honey','Granulated sugar keeps indefinitely. Brown and powdered sugar are best within 18 months.',[
 ['Granulated sugar','bought','Indefinitely','','','CLP'],['Brown or powdered sugar','bought','18 months','','','CLP'],['Honey and syrups','bought','1 year','','','CLP']],['If honey crystallizes, warm the jar in a pan of hot water.']],
['peanut-butter','peanut butter','Peanut butter','Pantry','shelf','peanutbutter','Peanut butter keeps 3 to 4 months in the pantry.',[['Peanut butter','bought','3 to 4 months','','','CLP']],['Keeping it in the fridge makes it last longer and slows rancidity.']],
['cooking-oil','cooking oil','Olive and vegetable oil','Pantry','shelf','oliveoil vegoil','Olive oil keeps 6 months in the pantry. Vegetable oil keeps 1 year.',[['Olive oil','bought','6 months','','','CLP'],['Vegetable oil','bought','1 year','','','CLP'],['Shortening','bought','2 years','','','CLP']],['Keep oil somewhere cool, away from the stove.']],
['dried-beans','dried beans','Dried beans and peas','Pantry','shelf','driedbeans lentils','Dried beans and peas keep 1 year in a sealed container.',[['Dried beans and peas','bought','1 year','','','CLP'],LEFT('Cooked beans, as leftovers')],[]],
['canned-food','canned food','Canned food','Pantry','shelf','cannedtomatoes blackbeans tuna soup','Canned meats and vegetables keep 2 to 5 years. Canned fruit, juice, tomatoes and pickles keep 12 to 18 months.',[
 ['Canned meats and vegetables','bought','2 to 5 years','','','CLP'],['Canned fruit, juice, tomatoes, pickles','bought','12 to 18 months','','','CLP'],['Home-canned food','put away','1 year','','','CLP'],['Canned seafood, opened and out of the can','opened','','3 to 4 days','2 months','FDA'],['Shelf-stable canned ham, opened','opened','','3 to 4 days','1 to 2 months','FSG']],
 ['Those times are for a cool, dry pantry at 65 to 70°F.']],
['spices','spices','Spices and dried herbs','Pantry','shelf','paprika cumin cinnamon','Ground spices and dried herbs keep 2 to 3 years. Whole spices keep 4 to 5.',[
 ['Ground spices and herbs','bought','2 to 3 years','','','CLP'],['Whole spices','bought','4 to 5 years','','','CLP'],['Salt','bought','Indefinitely','','','CLP'],['Vinegar, Tabasco, Worcestershire sauce','bought','30 months','','','CLP']],['Store spices away from ovens and heating ducts.']],
];
module.exports = {SRC, KEEPS};
