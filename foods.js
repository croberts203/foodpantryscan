// Food catalog. One line per food:
// key|Name|aisle|usual place (P pantry, F fridge, Z freezer)|days in P|days in F|days in Z|days once opened|contains|may contain (check label)|other names|colour
// Storage days use the short end of the FoodSafety.gov, FDA, NMSU E-118 and Clemson HGIC charts; foods those charts do not list use a cautious estimate.
const FOOD_ROWS = `
chickenbreast|Chicken breast|Meat & fish|F||1|270||meat poultry||chicken,chicken breasts,chicken tenders,poultry|#f0c9a0
chickenthighs|Chicken thighs|Meat & fish|F||1|270||meat poultry||chicken thigh,drumsticks,chicken legs|#e6b483
wholechicken|Whole chicken|Meat & fish|F||1|365||meat poultry||roasting chicken|#dba46a
groundbeef|Ground beef|Meat & fish|F||1|90||meat beef red||hamburger,beef mince,ground chuck,beef patties|#9c4a35
groundturkey|Ground turkey|Meat & fish|F||1|90||meat poultry||turkey|#d9a98a
steak|Beef steak|Meat & fish|F||3|120||meat beef red||sirloin,flank steak,ribeye,beef|#8a3324
beefroast|Beef chuck roast|Meat & fish|F||3|120||meat beef red||chuck roast,stew beef,pot roast|#7a2f22
porkchops|Pork chops|Meat & fish|F||3|120||meat pork red||pork chop,pork loin,pork|#e8a993
porkshoulder|Pork shoulder|Meat & fish|F||3|120||meat pork red||pork butt|#cf8d76
bacon|Bacon|Meat & fish|F||7|30|7|meat pork red||bacon strips|#b5452f
sausage|Smoked sausage|Meat & fish|F||7|30|7|meat pork red|gluten milk soy|sausage,kielbasa,andouille,bratwurst|#a5432c
ham|Cooked ham|Meat & fish|F||3|30|3|meat pork red||sliced ham|#ee9d94
lunchmeat|Lunch meat|Meat & fish|F||14|30|3|meat|pork poultry beef gluten milk soy|deli meat,sliced turkey,salami,bologna|#e5a79a
hotdogs|Hot dogs|Meat & fish|F||14|30|7|meat|pork poultry beef gluten milk soy|hot dog,franks,wieners|#c65a43
salmon|Salmon|Meat & fish|F||1|60||fish||salmon fillets,salmon fillet|#f58a63
whitefish|White fish (cod, flounder, snapper)|Meat & fish|F||1|180||fish||cod,flounder,tilapia,snapper,grouper,halibut,fish fillets,fish,redfish,trout|#f3ead9
shrimp|Shrimp|Meat & fish|F||1|90||shell||prawns|#f79b7d
eggs|Eggs|Dairy & eggs|F||21|||egg||egg|#ffd257
milk|Milk|Dairy & eggs|F||7|||milk||whole milk,2% milk,skim milk,lowfat milk|#fbfaf3
buttermilk|Buttermilk|Dairy & eggs|F||7|||milk|||#f8f2df
cream|Heavy cream|Dairy & eggs|F||10||5|milk||whipping cream,half and half,creamer|#fff8e6
butter|Butter|Dairy & eggs|F||30|180||milk||salted butter,unsalted butter|#ffe07a
yogurt|Plain yogurt|Dairy & eggs|F||7|30|5|milk|meat|yoghurt,greek yogurt|#fdfbf4
sourcream|Sour cream|Dairy & eggs|F||14||7|milk|||#fdfaf0
cheddar|Cheddar cheese|Dairy & eggs|F||90|180|28|milk|meat|cheese,sharp cheddar,shredded cheese,colby,monterey jack|#f7a823
mozzarella|Mozzarella|Dairy & eggs|F||21|180|7|milk|meat|mozzarella cheese,string cheese|#fbf5e2
parmesan|Parmesan|Dairy & eggs|F||90|180|30|milk|meat|parmesan cheese,parmigiano,pecorino|#f3dc93
feta|Feta|Dairy & eggs|F||21|90|7|milk|meat|feta cheese|#fdf8ee
creamcheese|Cream cheese|Dairy & eggs|F||14||10|milk|||#fcf6e8
ricotta|Ricotta|Dairy & eggs|F||7||5|milk|meat|ricotta cheese|#fbf7ec
tofu|Firm tofu|Dairy & eggs|F||14|90|3|soy|gluten|tofu|#f3e8cc
oatmilk|Unsweetened oat milk|Dairy & eggs|F||14||7|starch|gluten|oat milk|#efe2c6
coconutmilk|Coconut milk (canned)|Canned & jarred|P|365|||4||nut|coconut milk,coconut cream|#fdfcf7
bread|Sandwich bread|Bakery|P|5|14|90||gluten starch|milk egg soy sesame nut|bread,white bread,wheat bread,loaf,baguette,sourdough|#d99a55
buns|Burger buns|Bakery|P|5|14|90||gluten starch|milk egg soy sesame|buns,rolls,hot dog buns,bagels,english muffins|#dba05d
flourtortillas|Flour tortillas|Bakery|P|7|60|180|21|gluten starch|milk soy|tortilla,tortillas,wraps|#eed7ab
corntortillas|Corn tortillas|Bakery|P|7|42|180|21|starch|gluten|corn tortilla,tostadas,taco shells|#f0c75e
pasta|Dry pasta|Dry goods|P|720|||365|gluten starch|egg|spaghetti,penne,macaroni,fettuccine,noodles,linguine,rotini|#f2cf73
gfpasta|Gluten-free pasta|Dry goods|P|365|||180|starch|gluten egg soy|gluten free pasta,rice pasta|#f3dd9c
lasagnanoodles|Lasagna noodles|Dry goods|P|720|||365|gluten starch|egg|lasagna|#efcb70
ramen|Ramen noodles|Dry goods|P|365||||gluten starch|egg soy milk|instant noodles,instant ramen|#f2d06b
rice|White rice|Dry goods|P|365|||365|starch||rice,jasmine rice,basmati rice,long grain rice|#fbf8ec
brownrice|Brown rice|Dry goods|P|180|||180|starch|||#c9a474
quinoa|Quinoa|Dry goods|P|365|||180|starch|gluten||#e0c48d
oats|Rolled oats|Dry goods|P|180|||180|starch|gluten|oatmeal,oats,quick oats|#dfc69b
cereal|Breakfast cereal|Dry goods|P|180|||60|starch|gluten milk nut peanut soy sugar|cereal,corn flakes,granola|#e3a94b
lentils|Dried lentils|Dry goods|P|365||||starch|gluten|lentils,red lentils,green lentils|#a4733c
driedbeans|Dried beans|Dry goods|P|365||||starch||navy beans,split peas,dry beans|#8f5a3c
breadcrumbs|Breadcrumbs|Dry goods|P|120|||120|gluten starch|milk egg soy sesame|panko,bread crumbs|#dcaa62
grits|Grits or cornmeal|Dry goods|P|365|||180|starch|gluten|grits,cornmeal,polenta|#f5d064
crackers|Crackers|Snacks|P|240|||14|gluten starch|milk soy sesame|saltines|#e8c284
chips|Tortilla chips|Snacks|P|60|||7|starch|gluten milk soy|chips,potato chips,corn chips|#f0bd4b
blackbeans|Black beans (canned)|Canned & jarred|P|730|||3|starch||black beans,black bean|#3d2a33
kidneybeans|Kidney beans (canned)|Canned & jarred|P|730|||3|starch||kidney beans,baked beans,beans|#7d2430
chickpeas|Chickpeas (canned)|Canned & jarred|P|730|||3|starch||chickpeas,garbanzo beans,garbanzos|#e3bb73
whitebeans|White beans (canned)|Canned & jarred|P|730|||3|starch||cannellini beans,great northern beans,white beans|#efe1c2
cannedtomatoes|Canned diced tomatoes|Canned & jarred|P|365|||5||||#d8402a
crushedtomatoes|Crushed tomatoes|Canned & jarred|P|365|||5|||tomato sauce,tomato puree|#c93522
tomatopaste|Tomato paste|Canned & jarred|P|365|||5||||#a92618
marinara|Marinara sauce|Canned & jarred|P|365|||5||milk sugar gluten|pasta sauce,spaghetti sauce|#c93a25
salsa|Salsa|Canned & jarred|P|365|||30||gluten sugar|picante|#cf3f2b
greenchiles|Canned green chiles|Canned & jarred|P|365|||5|||green chiles,green chilies|#8aa63a
cannedcorn|Corn (canned or frozen)|Canned & jarred|P|365||240|3|starch||corn,sweet corn,corn kernels|#ffcf33
tuna|Canned tuna|Canned & jarred|P|730|||3|fish|soy|tuna,tuna fish|#e3b7a1
soup|Canned soup|Canned & jarred|P|365|||3||gluten milk meat soy egg fish shell pork poultry beef|soup,chowder,stew,chili|#d98a3d
chickenbroth|Chicken broth|Canned & jarred|P|365|||3|meat poultry|gluten milk soy|chicken stock,broth,stock,bone broth,bouillon|#f0c667
beefbroth|Beef broth|Canned & jarred|P|365|||3|meat beef red|gluten milk soy|beef stock|#8c5a31
vegbroth|Vegetable broth|Canned & jarred|P|365|||3||gluten soy milk|vegetable stock|#e3a44f
olives|Olives|Canned & jarred|P|365|||14|||kalamata olives,green olives|#59603a
pickles|Pickles|Canned & jarred|P|365|||60|||dill pickles,relish|#9bb043
peanutbutter|Peanut butter|Canned & jarred|P|180|||60|peanut|nut sugar soy|creamy peanut butter|#c98a45
almondbutter|Almond butter|Canned & jarred|P|180|||60|nut|peanut sugar|cashew butter|#b57c4a
jam|Jam or jelly|Canned & jarred|P|180|||30|sugar||jelly,jam,preserves|#9c1f4b
tahini|Tahini|Canned & jarred|P|180|||120|sesame|nut peanut||#dcc08c
flour|All-purpose flour|Baking|P|180|365||180|gluten starch||flour,wheat flour,self rising flour|#fbf6ea
almondflour|Almond flour|Baking|P|90|180|365|60|nut|gluten||#f0deb9
sugar|Granulated sugar|Baking|P|540||||sugar||sugar,cane sugar|#ffffff
brownsugar|Brown sugar|Baking|P|540||||sugar|||#b9793e
powderedsugar|Powdered sugar|Baking|P|540||||sugar||icing sugar|#ffffff
honey|Honey|Baking|P|365||||sugar animal||honey|#f5a81c
maplesyrup|Maple syrup|Baking|P|365|||180|sugar||pancake syrup,syrup|#a85a1c
bakingpowder|Baking powder|Baking|P|180|||90||||#f7f5ee
bakingsoda|Baking soda|Baking|P|540|||180||||#f7f5ee
yeast|Active dry yeast|Baking|P|365|||120|||yeast|#cda66b
cornstarch|Cornstarch|Baking|P|540||||starch|||#ffffff
cocoa|Cocoa powder|Baking|P|540||||| milk gluten|cocoa,unsweetened cocoa|#5a3322
chocolatechips|Chocolate chips|Baking|P|540||||sugar|milk soy nut peanut gluten|chocolate,chocolate bar,candy|#4a281b
vanilla|Vanilla extract|Baking|P|1095||||alcohol|||#6b4428
oliveoil|Olive oil|Oils & condiments|P|180|||90|||olive oil,extra virgin olive oil|#c9b72e
vegoil|Vegetable oil|Oils & condiments|P|180|||120||soy|vegetable oil,canola oil,cooking oil,avocado oil,oil|#f3dc6a
sesameoil|Sesame oil|Oils & condiments|P|180|||180|sesame|||#b8791f
soysauce|Soy sauce|Oils & condiments|P|730|||180|soy gluten|alcohol||#3b1f17
tamari|Gluten-free tamari|Oils & condiments|P|730|||180|soy|gluten alcohol|tamari|#3b1f17
vinegar|Vinegar|Oils & condiments|P|730|||||| cider vinegar,apple cider vinegar,white vinegar,red wine vinegar,rice vinegar,balsamic vinegar|#e6d6b0
ketchup|Ketchup|Oils & condiments|P|365|||180|sugar||catsup|#cf2d1d
mustard|Dijon or yellow mustard|Oils & condiments|P|365|||365||alcohol gluten|mustard,dijon mustard|#e3b420
mayo|Mayonnaise|Oils & condiments|P|90|||60|egg|soy|mayonnaise,mayo|#fbf3d6
hotsauce|Hot sauce|Oils & condiments|P|365|||365|||sriracha,tabasco|#d23418
bbqsauce|Barbecue sauce|Oils & condiments|P|365|||120|sugar|gluten fish soy|bbq sauce|#7d2a18
worcestershire|Worcestershire sauce|Oils & condiments|P|365|||365|fish sugar|gluten soy||#4a2718
currypaste|Red curry paste|Oils & condiments|P|365|||30|shell|fish soy|curry paste,thai curry paste|#b8321c
salt|Salt|Spices|P|3650|||||||#ffffff
pepper|Black pepper|Spices|P|730|||||||#3a332f
chilipowder|Chili powder|Spices|P|730||||||chili seasoning,taco seasoning|#a33a1b
cumin|Ground cumin|Spices|P|730||||||cumin|#a87432
paprika|Smoked paprika|Spices|P|730||||||paprika|#bf3d1c
oregano|Dried oregano|Spices|P|365||||||oregano,basil,italian seasoning,dried basil|#73803e
thyme|Dried thyme|Spices|P|365||||||thyme|#7c8550
cinnamon|Cinnamon|Spices|P|730|||||||#9c5a2b
currypowder|Curry powder|Spices|P|730|||||gluten||#dda01e
turmeric|Turmeric|Spices|P|730|||||||#e59a12
garlicpowder|Garlic powder|Spices|P|730||||||onion powder|#eee0b8
redpepperflakes|Red pepper flakes|Spices|P|730||||||cayenne,crushed red pepper|#c43a1c
cajunseasoning|Cajun seasoning|Spices|P|730|||||gluten|cajun seasoning,creole seasoning,old bay|#b8461f
onion|Onions|Produce|P|14|||4|||onion,yellow onion,red onion,sweet onion,shallots|#d9b0c0
greenonion|Green onions|Produce|F||7|300||||scallions,green onion,chives|#7fb03c
garlic|Garlic|Produce|P|14||||||garlic cloves,minced garlic|#f6eede
ginger|Fresh ginger|Produce|F||14|180||||ginger|#dcb877
potatoes|Potatoes|Produce|P|7||||starch||potato,russet potatoes,red potatoes|#d8b06a
sweetpotatoes|Sweet potatoes|Produce|P|7||||starch||sweet potato,yams|#e8792b
carrots|Carrots|Produce|F||14|300||||carrot,baby carrots|#ff8a1f
celery|Celery|Produce|F||7|300||||celery stalks|#b5d06a
bellpepper|Bell peppers|Produce|F||4|180||||bell pepper,peppers,red pepper,green pepper|#e23b26
jalapeno|Jalapeños|Produce|F||7|365||||jalapeno,jalapenos,chile peppers|#4d8a2b
tomatoes|Tomatoes|Produce|P|3|5|240||||tomato,cherry tomatoes,grape tomatoes,roma tomatoes|#e8402a
lettuce|Lettuce|Produce|F||7|||||romaine,iceberg,salad mix,spring mix,salad|#97c24c
spinach|Spinach|Produce|F||3|300||||baby spinach,greens|#3f7d34
cabbage|Cabbage|Produce|F||14|300||||coleslaw mix|#bcd68a
broccoli|Broccoli|Produce|F||3|300||||broccoli florets|#4c8c3a
cauliflower|Cauliflower|Produce|F||3|300||||cauliflower rice,riced cauliflower|#f5efdc
greenbeans|Green beans|Produce|F||3|240||||string beans|#5f9a3a
zucchini|Zucchini|Produce|F||4|300||||yellow squash,squash|#8db04d
mushrooms|Mushrooms|Produce|F||3|300||||mushroom,baby bella|#c2a78c
cucumber|Cucumber|Produce|F||5|||||cucumbers|#7fb560
avocado|Avocados|Produce|P|3|3|||||avocado,guacamole|#a7bd4f
peas|Frozen peas|Frozen|Z|||240|||| peas,green peas|#7ebd4b
frozenveg|Frozen mixed vegetables|Frozen|Z|||240|||| mixed vegetables,stir fry vegetables,frozen vegetables|#8dbb4b
frozenberries|Frozen berries|Frozen|Z|||365|||| frozen blueberries,frozen strawberries,frozen fruit|#5a3b8c
icecream|Ice cream|Frozen|Z|||60||milk sugar|egg nut peanut gluten soy|ice cream,frozen yogurt|#fbe6e0
frozenpizza|Frozen pizza|Frozen|Z|||60||gluten milk starch|pork meat egg soy|pizza,frozen dinner,frozen meal|#e08a3a
lemon|Lemons|Produce|F|10|7|||||lemon,lemon juice|#ffe135
lime|Limes|Produce|F|10|7|||||lime,lime juice|#8fc93a
apples|Apples|Produce|F|21|28|240||||apple|#d9342b
bananas|Bananas|Produce|P|3|3|60||||banana|#ffdf3d
berries|Fresh berries|Produce|F||3|365||||strawberries,blueberries,raspberries,blackberries|#d32f4f
oranges|Oranges|Produce|F|10|14|||||orange,clementines,orange juice,juice|#ff9a1f
grapes|Grapes|Produce|F||5|240||||red grapes,green grapes|#7b3f8c
pears|Pears|Produce|F|3|5|||||pear,bartlett pears|#c9cf5a
peaches|Peaches, plums or nectarines|Produce|F|2|3|240||||peach,peaches,plum,plums,nectarine,nectarines,apricots|#f59a4a
mangoes|Mangoes|Produce|F|3|4|240||||mango|#f7a62b
pineapple|Pineapple|Produce|F|2|3|240|3|||pineapples|#f2cf3a
melon|Melon|Produce|F|5|5|240|3|||watermelon,cantaloupe,honeydew,melons|#f0645a
kiwi|Kiwi|Produce|F|3|5|||||kiwis,kiwifruit|#8fae3a
asparagus|Asparagus|Produce|F||3|240||||asparagus spears|#6d9a45
freshcorn|Corn on the cob|Produce|F||2|240||starch||ear corn,ears of corn|#ffd84a
radishes|Radishes|Produce|F||10|||||radish|#d93a5c
cilantro|Cilantro|Produce|F||5|||||coriander leaves|#4e9a3a
parsley|Parsley|Produce|F||5|||||fresh herbs|#3f8a37
freshbasil|Fresh basil|Produce|F||4|||||basil leaves|#3c8a3f
almonds|Almonds|Snacks|P|180|365|365|90|nut|peanut|nuts,cashews,mixed nuts,pistachios|#b9784a
walnuts|Walnuts or pecans|Snacks|P|180|365|365|90|nut|peanut|walnuts,pecans|#a9713f
peanuts|Peanuts|Snacks|P|180|||30|peanut|nut|roasted peanuts|#d9a25c
sesameseeds|Sesame seeds|Spices|P|180|365|365|90|sesame|||#efe0bd
raisins|Raisins or dried fruit|Snacks|P|270|||180|||raisins,dried cranberries,dried fruit,prunes|#5a2b3a
coffee|Coffee|Other|P|90|||30|||ground coffee,coffee beans|#4a2c1c
tea|Tea|Other|P|540||||||tea bags|#9c6b2e
ribs|Pork ribs|Meat & fish|F||3|120||meat pork red||spareribs,baby back ribs,pork ribs|#b5563c
chickenwings|Chicken wings|Meat & fish|F||1|270||meat poultry||wings,chicken wing|#e0a565
clams|Canned clams|Canned & jarred|P|365|||3|shell||clams,chopped clams|#e6d3b8
condensedmilk|Sweetened condensed milk|Canned & jarred|P|365|||4|milk sugar||condensed milk,sweetened condensed milk|#f5e4bd
blackeyedpeas|Black-eyed peas (canned)|Canned & jarred|P|730|||3|starch||black eyed peas,cowpeas|#d9c39a
nori|Nori seaweed|Dry goods|P|180|||60|||sushi seaweed,seaweed sheets,nori sheets|#24452f
masaharina|Masa harina|Baking|P|180|||120|starch|gluten|masa,corn masa flour|#eddca0
ricepaper|Rice paper wrappers|Dry goods|P|365|||180|starch|gluten|rice paper,spring roll wrappers|#f4f0e6
puffpastry|Frozen puff pastry|Frozen|Z||2|90||gluten starch|milk egg soy|puff pastry|#e8bf7a
phyllo|Frozen phyllo dough|Frozen|Z||5|90||gluten starch|milk egg soy|filo,fillo dough,phyllo|#efd9a4
wontonwrappers|Wonton or egg roll wrappers|Frozen|F||5|60||gluten starch|egg soy|wonton wrappers,dumpling wrappers,egg roll wrappers,gyoza wrappers|#f0e2bd
mascarpone|Mascarpone|Dairy & eggs|F|||30|5|milk|||#fbf4e2
mussels|Fresh mussels|Meat & fish|F||2|90||shell|fish|mussel|#3b3f52
squid|Squid (calamari)|Meat & fish|F||1|180||shell|fish|calamari,calamari rings|#ead9d6
marshmallows|Marshmallows|Baking|P|180|||21|meat pork sugar||marshmallow,mini marshmallows|#fbeef2
gelatin|Unflavored gelatin|Baking|P|720||||meat pork||gelatine,gelatin powder|#f0e6c8
ladyfingers|Ladyfingers|Bakery|P|120|||14|gluten egg starch|milk soy|lady fingers,savoiardi|#efcf95
chickpeaflour|Chickpea flour|Baking|P|180|||120|starch|gluten|besan,gram flour,garbanzo flour|#ecd489
riceflour|Rice flour|Baking|P|365|||180|starch|gluten|white rice flour|#f7f4ec
semolina|Semolina|Baking|P|240|||150|gluten starch||semolina flour,sooji,rava|#f1dca0
whitewine|Dry white wine|Other|P|365|||3|alcohol||wine|#f2e3a0
groundlamb|Ground lamb|Meat & fish|F||1|90||meat red||lamb mince|#a3523f
lamb|Lamb stew meat|Meat & fish|F||1|90||meat red||lamb,lamb shoulder,lamb chops,leg of lamb|#94402f
paneer|Paneer|Dairy & eggs|F||14|90|5|milk||paneer cheese|#fbf4e0
swisscheese|Swiss or Gruyère cheese|Dairy & eggs|F||90|180|28|milk|meat|swiss cheese,gruyere,gruyère,emmental|#f4d98a
miso|Miso paste|Oils & condiments|F||180||90|soy|gluten fish alcohol|miso,white miso,red miso|#c98d4b
fishsauce|Fish sauce|Oils & condiments|P|730|||180|fish|shell sugar gluten|nuoc mam,nam pla|#9c5a22
oystersauce|Oyster sauce|Oils & condiments|P|365|||90|shell sugar|gluten soy||#4a2a1a
mirin|Mirin|Oils & condiments|P|365|||90|alcohol sugar|||#e8c987
gochujang|Gochujang (Korean chili paste)|Oils & condiments|P|365|||180|soy gluten sugar starch|alcohol|korean chili paste|#b3261a
kimchi|Kimchi|Oils & condiments|F||60||30|fish shell|soy gluten sugar||#d8552e
sauerkraut|Sauerkraut|Canned & jarred|P|365|||30|||kraut|#e6dfae
capers|Capers|Canned & jarred|P|365|||60||||#6d7a3f
dashi|Instant dashi|Dry goods|P|365|||90|fish|soy gluten sugar milk|dashi powder,bonito flakes|#c9a26a
ricenoodles|Rice noodles|Dry goods|P|365|||180|starch|gluten|rice vermicelli,rice sticks,vermicelli|#f7f1e0
glassnoodles|Glass noodles|Dry goods|P|365|||180|starch||sweet potato noodles,cellophane noodles|#d9d3cc
bulgur|Bulgur wheat|Dry goods|P|180|||120|gluten starch||bulgur,couscous,cracked wheat|#c99a55
pita|Pita bread|Bakery|P|5|14|90||gluten starch|milk egg soy sesame|pita,flatbread,naan|#e6c48d
eggplant|Eggplant|Produce|F||4|240||||eggplants,aubergine|#5b2d5e
okra|Okra|Produce|F||2|240||||frozen okra|#6fa043
beansprouts|Bean sprouts|Produce|F||2|||||sprouts,mung bean sprouts|#f1ecd6
plantains|Plantains|Produce|P|4|4|60||starch||plantain|#e2b93a
leeks|Leeks|Produce|F||7|240||||leek|#a9cf7a
lemongrass|Lemongrass|Produce|F||10|180|||||#cfd98d
mint|Fresh mint|Produce|F||5|||||mint leaves|#4aa05a
dill|Fresh dill|Produce|F||5||||||#6fa050
garammasala|Garam masala|Spices|P|730|||||gluten||#9a6132
coriander|Ground coriander|Spices|P|730|||||||#c29a5b
allspice|Ground allspice|Spices|P|730|||||||#7a4a2c
berbere|Berbere spice|Spices|P|730|||||gluten||#b13f1d
bayleaf|Bay leaves|Spices|P|365||||||bay leaf|#7f8f5a
redwine|Dry red wine|Other|P|365|||3|alcohol||cooking wine|#6d1530
kale|Kale or collard greens|Produce|F||4|240||||kale,collard greens,collards|#3f6b35
brussels|Brussels sprouts|Produce|F||4|300||||brussel sprouts|#7fa04a
beets|Beets|Produce|F||14|240||||beet,beetroot|#8a1f4a
squash|Butternut squash|Produce|P|30|7|300||||winter squash,acorn squash,butternut|#e8963a
parsnips|Parsnips|Produce|F||14|240||||parsnip|#eadfb8
turnips|Turnips|Produce|F||14|240||||turnip,rutabaga|#e6d5dd
snowpeas|Snow or snap peas|Produce|F||3|240||||snow peas,snap peas,sugar snap peas|#6fae3f
fennel|Fennel|Produce|F||5|||||fennel bulb|#d9e5b5
arugula|Arugula|Produce|F||4|||||rocket|#4f8a3a
cherries|Cherries|Produce|F||4|240||||cherry|#8f1630
cranberries|Cranberries|Produce|F||21|300||||fresh cranberries|#b3172f
edamame|Shelled edamame|Frozen|Z||3|240||soy||edamame|#8fbf4d
cookedchicken|Cooked chicken|Meat & fish|F||3|60||meat poultry|gluten soy|rotisserie chicken,shredded chicken|#ecc79c
cookedturkey|Cooked turkey|Meat & fish|F||3|60||meat poultry||roast turkey,leftover turkey|#e6c3a0
italiansausage|Italian sausage|Meat & fish|F||1|30||meat pork red|gluten milk soy|italian sausage|#b56a55
crab|Canned crab meat|Canned & jarred|P|730|||3|shell||crab,crabmeat|#f3b9a0
cannedsalmon|Canned salmon|Canned & jarred|P|730|||3|fish||canned salmon,pink salmon|#ee9f85
pintobeans|Pinto beans (canned)|Canned & jarred|P|730|||3|starch||pinto beans|#b98262
refriedbeans|Refried beans (canned)|Canned & jarred|P|365|||3|starch|pork meat|refried beans|#a8704f
artichokes|Artichoke hearts|Canned & jarred|P|365|||5|||artichoke hearts,artichokes|#a9b46a
sundried|Sun-dried tomatoes in oil|Canned & jarred|P|365|||14|||sun-dried tomatoes,sundried tomatoes|#a8301f
pumpkin|Canned pumpkin|Canned & jarred|P|365|||4|||pumpkin,pumpkin puree|#e8842a
applesauce|Unsweetened applesauce|Canned & jarred|P|365|||7||sugar|applesauce|#ecd08a
creamsoup|Condensed cream soup|Canned & jarred|P|365|||3|milk gluten starch|soy meat|cream of mushroom soup|#e8d8b8
goatcheese|Goat cheese|Dairy & eggs|F||14|90|7|milk|meat|goat cheese,chevre|#fbf6ea
bluecheese|Blue cheese|Dairy & eggs|F||21|90|7|milk|meat gluten|blue cheese,gorgonzola|#e3e6ea
cottagecheese|Cottage cheese|Dairy & eggs|F||7||5|milk||cottage cheese|#fcf9f0
evapmilk|Evaporated milk|Canned & jarred|P|365|||4|milk||evaporated milk|#f6ecd4
drymilk|Nonfat dry milk|Baking|P|365|||90|milk||powdered milk,dry milk|#fbf6e6
margarine|Margarine|Dairy & eggs|F||60|180||milk|soy|margarine|#ffe48a
couscous|Couscous|Dry goods|P|365||||gluten starch||couscous|#ecd28c
barley|Pearled barley|Dry goods|P|365||||gluten starch||barley,pearl barley|#d6b98a
eggnoodles|Egg noodles|Dry goods|P|365||||gluten starch egg|soy|egg noodles|#f2d074
gnocchi|Potato gnocchi|Dry goods|P|120|||3|gluten starch|egg milk|gnocchi|#efdca0
tortellini|Cheese tortellini|Dairy & eggs|F||7|60|3|gluten starch egg milk|soy meat|tortellini,ravioli|#efcf80
naan|Naan bread|Bakery|P|4|7|90||gluten starch milk|egg soy|naan,flatbread|#e6bd84
wwflour|Whole wheat flour|Baking|P|90||240||gluten starch||whole wheat flour,wheat flour|#c79a63
grahamcrackers|Graham crackers|Snacks|P|180|||14|gluten starch sugar|milk soy|graham crackers|#cf9652
popcorn|Popcorn|Snacks|P|365||||starch||popcorn kernels|#fbeeb8
piecrust|Frozen pie crust|Frozen|Z||2|60||gluten starch|milk egg soy|pie crust,pie shell|#e2b878
coconutflakes|Unsweetened coconut flakes|Baking|P|180|||120||nut|shredded coconut,coconut flakes|#fbfaf2
cashews|Cashews|Snacks|P|90||270|30|nut|peanut|cashew|#eacb95
pumpkinseeds|Pumpkin seeds|Snacks|P|90||270|30||nut peanut|pepitas|#7d9355
sunflowerseeds|Sunflower seeds|Snacks|P|90||270|30||nut peanut|sunflower kernels|#b9ad93
chiaseeds|Chia seeds|Dry goods|P|365|||180|||chia|#54505a
dates|Dates|Dry goods|P|180|||90|||medjool dates|#6d3a22
driedcranberries|Dried cranberries|Dry goods|P|180|||90|sugar||craisins|#99182e
orangejuice|Orange juice|Other|F||7|240|7|||orange juice|#ffab2e
pesto|Basil pesto|Oils & condiments|F||7|120|5|milk nut|meat|pesto|#5f8f35
hoisin|Hoisin sauce|Oils & condiments|P|365|||180|soy gluten sugar|sesame|hoisin|#4a2018
basil|Dried basil|Spices|P|720||||||dried basil|#5d7a3f
rosemary|Dried rosemary|Spices|P|720||||||rosemary|#62764a
sage|Dried sage|Spices|P|720||||||sage|#8d9a75
nutmeg|Ground nutmeg|Spices|P|720||||||nutmeg|#99693f
groundginger|Ground ginger|Spices|P|720||||||ground ginger|#d2ac68
onionpowder|Onion powder|Spices|P|720||||||onion powder|#ecdcb4
cayenne|Cayenne pepper|Spices|P|720||||||cayenne|#c23a1c
driedparsley|Dried parsley|Spices|P|720||||||parsley flakes|#5b8145
otherpantry|Something else (shelf)|Other|P|180|||7|||| #cbbfd0
otherfridge|Something else (fridge)|Other|F||5|60|3|||| #cbbfd0
otherfrozen|Something else (freezer)|Other|Z|||60|2|||| #cbbfd0
leftovers|Cooked leftovers|Other|F||3|60||||leftovers|#cf9a5a
`;
const FOODS = {};
for (const row of FOOD_ROWS.trim().split('\n')) {
  const c = row.split('|').map(s => s.trim()), n = s => s ? +s : null, w = s => s ? s.split(/\s+/) : [];
  FOODS[c[0]] = {key:c[0], name:c[1], aisle:c[2], loc:c[3], days:{P:n(c[4]),F:n(c[5]),Z:n(c[6])}, open:n(c[7]), has:w(c[8]), may:w(c[9]), alias:c[10]?c[10].split(',').map(s=>s.trim()):[], color:c[11]||'#cbbfd0'};
}

// Produce sticker numbers (PLU codes). A leading 9 means organic.
const PLU_ROWS = `bananas:4011 Bananas,4186 Small bananas,4237 Ripe bananas;plantains:4235 Plantains
apples:4015 Red Delicious apples,4016 Large Red Delicious apples,4017 Granny Smith apples,4020 Golden Delicious apples,4129 Small Fuji apples,4131 Fuji apples,4133 Small Gala apples,4135 Gala apples,4128 Small Pink Lady apples,4130 Pink Lady apples,4152 McIntosh apples,3283 Honeycrisp apples
lemon:4033 Small lemons,4053 Lemons;lime:4048 Limes;oranges:4012 Navel oranges,4013 Small navel oranges,3107 Navel oranges,4055 Mandarins
avocado:4046 Small Hass avocados,4225 Hass avocados,4770 Extra large Hass avocados
tomatoes:4064 Tomatoes,4063 Small tomatoes,4087 Roma tomatoes,4664 Tomatoes on the vine,4796 Cherry tomatoes,4799 Greenhouse tomatoes,4798 Small greenhouse tomatoes,4778 Yellow tomatoes
bellpepper:4065 Green bell peppers,4681 Small green bell peppers,4088 Red bell peppers,4688 Red bell peppers,4689 Yellow bell peppers,4680 Yellow bell peppers,4682 Orange bell peppers,3121 Orange bell peppers;jalapeno:4693 Jalapeños,4709 Serrano peppers
onion:4093 Yellow onions,4665 Small yellow onions,4663 White onions,4082 Red onions,4159 Vidalia onions,4166 Sweet onions,4662 Shallots;greenonion:4068 Green onions;garlic:4608 Garlic;ginger:4612 Ginger;leeks:4629 Leeks
potatoes:4072 Russet potatoes,4073 Red potatoes,4083 White potatoes,4727 Yellow potatoes;sweetpotatoes:4074 Sweet potatoes,4091 Sweet potatoes,4816 Sweet potatoes,4817 Sweet potatoes
carrots:4562 Carrots,4094 Bunched carrots;celery:4070 Celery;broccoli:4060 Broccoli,4548 Broccoli crowns;cauliflower:4079 Cauliflower,4572 Large cauliflower;cabbage:4069 Green cabbage,4554 Red cabbage,4555 Savoy cabbage
cucumber:4062 Cucumbers,4593 English cucumbers;zucchini:4067 Zucchini,4782 Yellow squash;eggplant:4081 Eggplant;greenbeans:4066 Green beans;okra:4655 Okra
lettuce:4061 Iceberg lettuce,4640 Romaine lettuce,4075 Red leaf lettuce,4076 Green leaf lettuce;spinach:4090 Spinach;kale:4614 Collard greens,4627 Kale;mushrooms:4085 White mushrooms,4645 Mushrooms,4648 Cremini mushrooms,4650 Portabella mushrooms
cilantro:4889 Cilantro;parsley:4899 Parsley,4901 Italian parsley;freshbasil:4885 Basil;mint:4896 Mint;dill:4891 Dill;radishes:4089 Radishes;asparagus:4080 Asparagus;freshcorn:4077 White corn,4078 Yellow corn,4590 Corn
berries:4247 Strawberries,4250 Strawberries,4240 Blueberries,4054 Raspberries,4239 Blackberries;grapes:4022 Green grapes,4023 Red grapes;pears:4409 Bartlett pears,4416 Anjou pears,4026 Bosc pears
peaches:4037 Peaches,4038 Peaches,4044 Peaches,4036 Nectarines,4378 Nectarines,4039 Black plums,4040 Black plums,4042 Red plums,3302 Apricots;mangoes:4051 Mangoes,4959 Mangoes;pineapple:4029 Pineapple,4430 Pineapple;kiwi:4030 Kiwi
melon:4031 Seeded watermelon,4032 Seedless watermelon,4034 Honeydew,4049 Cantaloupe,4050 Cantaloupe`;
const PLU = {};
for (const g of PLU_ROWS.split(/[;\n]/)) { const [food, list] = g.trim().split(/:(.*)/); for (const x of list.split(',')) PLU[x.trim().slice(0, 4)] = {name:x.trim().slice(5), food}; }
const AISLES = ['Produce','Meat & fish','Dairy & eggs','Bakery','Canned & jarred','Dry goods','Baking','Oils & condiments','Spices','Frozen','Snacks','Other'];

// Diet rules. "no" hides a recipe containing any of these; "may" only asks for a label check.
const DIETS = [
  {id:'vegetarian', name:'Vegetarian', group:'Way of eating', no:['meat','fish','shell']},
  {id:'vegan', name:'Vegan', group:'Way of eating', no:['meat','fish','shell','milk','egg','animal']},
  {id:'pescatarian', name:'Pescatarian', group:'Way of eating', no:['meat']},
  {id:'lowcarb', name:'Low-carb (no grains, beans, potatoes or sugar)', group:'Way of eating', no:['starch','sugar']},
  {id:'nosugar', name:'No added sugar', group:'Way of eating', no:['sugar']},
  {id:'halal', name:'Halal', group:'Way of eating', no:['pork','alcohol'], cert:'halal'},
  {id:'kosher', name:'Kosher-style', group:'Way of eating', no:['pork','shell'], pair:['meat','milk'], cert:'kosher'},
  {id:'nopork', name:'No pork', group:'Way of eating', no:['pork']},
  {id:'nored', name:'No red meat', group:'Way of eating', no:['red','beef','pork']},
  {id:'noalcohol', name:'No alcohol', group:'Way of eating', no:['alcohol']},
  {id:'gluten', name:'Gluten or wheat', group:'Allergies and intolerances', no:['gluten']},
  {id:'milk', name:'Milk or lactose', group:'Allergies and intolerances', no:['milk']},
  {id:'egg', name:'Eggs', group:'Allergies and intolerances', no:['egg']},
  {id:'peanut', name:'Peanuts', group:'Allergies and intolerances', no:['peanut']},
  {id:'nut', name:'Tree nuts', group:'Allergies and intolerances', no:['nut']},
  {id:'soy', name:'Soy', group:'Allergies and intolerances', no:['soy']},
  {id:'fish', name:'Fish', group:'Allergies and intolerances', no:['fish']},
  {id:'shell', name:'Shellfish', group:'Allergies and intolerances', no:['shell']},
  {id:'sesame', name:'Sesame', group:'Allergies and intolerances', no:['sesame']},
];
const TAG_WORD = {gluten:'gluten or wheat',milk:'milk',egg:'egg',peanut:'peanut',nut:'tree nuts',soy:'soy',fish:'fish',shell:'shellfish',sesame:'sesame',meat:'meat or animal rennet',pork:'pork',beef:'beef',red:'red meat',poultry:'poultry',alcohol:'alcohol',sugar:'added sugar',starch:'starch',animal:'animal products'};
