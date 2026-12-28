// Real food photos from Wikimedia Commons, loaded from its servers. One per line: file|license|photographer|folder. Each is of a similar dish, matched by kind of dish and main ingredients.
const PHOTO_ROWS = String.raw`
Spaghetti_and_meatballs_1.jpg|BY 2.0|jeffreyw|7c
Spaghetti_and_meatballs_on_plate.jpg|BY 2.0|D. Laird|e6
Kofta_Curry_(cropped).JPG|CC0|Miansari66|e9
Kofta_Curry_(Spiced_Dumplings_in_Gravy).jpg|CC0|SristiAwasthi21|de
Albóndigas_con_Arroz_(Susy).jpg|BY 3.0|Tamorlan|2d
Tomato_keftedes.jpg|SA 4.0|ArticCynda|ac
Koofteh_tabrizi.jpg|SA 2.5|Fabienkhan|38
Liat_Portal_for_Foodie_Disorder_-_Scrambled_eggs_with_spinach.jpg|SA 4.0|HaJunkiyada|85
Scrambled_eggs_with_cucumbers.jpg|SA 4.0|Zhou Yuji1028|3a
Scrambled_eggs_with_chorizo,_cannelini_beans_and_cherry_tomatoes.jpg|SA 2.0|Alpha|5e
Hunan_cuisine,_stir-fried_tomato_with_eggs.jpg|BY 3.0|Huangdan2060|87
Menemen_in_a_sahan.jpg|SA 4.0|E4024|dd
Peynirli_menemen_in_a_sahan.jpg|SA 4.0|E4024|77
Spicy_egg_bhurji_@_the_eggfactory.jpg|BY 2.0|Praveen|06
Smashed_Avocado_On_Toast_(with_one_poached_egg)_-_Jonny's_2026-01-06.jpg|CC0|Andy Li|94
Tomato_and_basil_bruschetta_(4925749658).jpg|BY 2.0|Abi Porter|7e
Tomato_Bruschetta.jpg|BY 2.0|Michael_Spencer|d1
Peanut_butter_and_banana_on_toasted_homemade_bread_-_Massachusetts.jpg|CC0|Daderot|64
Mushrooms_On_Toast_-_North_Laine_Café_2025-09-08.jpg|CC0|Andy Li|85
Mushroom_on_Toast_-_The_Canopy_2025-06-08.jpg|CC0|Andy Li|49
Фритата_со_спанаќ_(02).jpg|SA 4.0|Deodora333|c0
Frittata2.jpg|BY 3.0|Dedda 71|8d
Bacon_Kale_Breakfast_Burrito_(8429773809).jpg|SA 2.0|Cajsa Lilliehook|77
Врап_со_пилешко_зелечук_и_кајгана.jpg|SA 4.0|Viktorija N. Ivanov|72
Mix_Gyros_(Chicken_&_Pork)_Pitta_Wrap_-_Montague_Gyros_2025-12-06.jpg|CC0|Andy Li|02
Falafel_&_Tzatziki_Wrap_-_Lavash.jpg|CC0|Andy Li|0f
Handmade_Chicken_Shawarma_Wrap_-_Lavash.jpg|CC0|Andy Li|5d
Beef_wrap_-_Sunbirds_2023-09-14.jpg|CC0|Andy Li|33
Muhumarra_w_foccacia_(3967177145).jpg|BY 2.0|Karen and Brad Emerson|81
Tzatziki1.jpg|PD|Eikonografos|b6
Muhammara.jpg|PD|Bazel|46
French_grated_carrot_salad_(cropped).jpg|BY 2.0 kr|건복맘|94
French_grated_carrot_salad.jpg|BY 2.0 kr|건복맘|d5
Red_Cabbage_&_Grapefruit_Salad_(8444492669).jpg|SA 2.0|Cajsa Lilliehook|a0
Apples,_Cabbage_and_Radish_Salad_(8493359771).jpg|SA 2.0|Cajsa Lilliehook|f2
Coleslaw_with_rocket_(arugula)_and_lemon_dressing.jpg|SA 3.0|Horacio Cambeiro|1e
Apple_Spice_Muffins_and_an_apple_(14888735409).jpg|BY 2.0|Personal Creations|22
Apple_Zucchini_Muffins_(12367641814).jpg|BY 2.0|Korona Lacasse|23
Apple_&_Cinnamon_Muffin_-_Muffin_Break_2026-05-30.jpg|CC0|Andy Li|10
Apple_Streusel_Muffins_(4671684388).jpg|SA 2.0|Katrin Gilger|ee
Cranberry-Mohn_Muffins_on_plate.jpg|SA 2.0|Katrin Morenz|84
Vegan_Orange_Cranberry_Muffins_(5385511880).jpg|SA 2.0|Veganbaking.net|f7
Banana_Muffins_(2512110693).jpg|SA 2.0|Mack Male|5b
Banana_muffins_(3473936544).jpg|BY 2.0|David Pursehouse|ce
Muffin_galore_-_WP_20130714_004_(9283926671).jpg|BY 2.0|N i c o l a|89
Coconut_Cookies.jpg|SA 4.0|Gaurav Dhwaj Khadka|ba
Coconut_cookies-.jpg|SA 4.0|Kanikatwl|07
Maple_spice_cookies_and_thumbprint_cookies.jpg|BY 2.0|kinggrl|78
شیرینی_اسکار.jpg|SA 4.0|Roozitaa|92
Sea_salt_peanut_butter_oatmeal_chocolate_chip_cookies_(6985490577).jpg|BY 2.0|kae71463|5e
Kekse_--_2021_--_9362.jpg|SA 4.0|Dietmar Rabich|6c
Koulourakia.jpg|BY 2.0|foodistablog|3f
Barazeq.jpg|SA 4.0|El Mono Español|94
Almond_cookies_(42274624115).jpg|BY 2.0|Joey Doll|73
Sausage_pizza.jpg|PD|Manlius|f7
B.B.Q._Chicken_Pizza_(26679384893).jpg|BY 2.0|Prayitno|e8
Potato_pizza_(2261273415).jpg|SA 2.0|stu_spivack|13
Kartoffelpizza_med_rosmarin_og_pinjekerner.jpg|SA 2.0|cyclonebill|28
Lahmacun.jpg|SA 3.0|Wikimedia Commons contributor|c7
Acılı_Lahmacun.jpg|SA 4.0|Garrett Ziegler|53
Pizza_(chicken_and_broccoli)_-_Massachusetts.jpg|CC0|Daderot|5a
Chicken_and_broccoli_pizza.jpg|BY 2.0|jeffreyw|22
Japanese_egg_sandwich_in_a_sandwich_case.jpg|SA 4.0|Quercus acuta|29
Egg_Salad_Sandwich.jpg|SA 4.0|Kiwima|9f
Club-Sandwich_Dorint_Neuss.jpg|SA 4.0|Benreis|ce
Fruit_sandwich_in_Da-cafe,_Tokyo_2022-06-29_as(1).jpg|BY 4.0|Araisyohei|48
Lamb_burger_(10257686745).jpg|BY 2.0|jeffreyw|9f
Moroccan_Grilled_Lamb_Burger.jpg|SA 2.0|Alpha|84
NCI_Visuals_Food_Hamburger.jpg|PD|Len Rizzi|62
Turkey_burger_with_baked_beans_and_potato_salad.jpg|BY 2.0|TheCulinaryGeek|b4
Salmon_burger.jpg|SA 2.0|Kyle Lam|24
Veggie_burger_and_chips_-_Salmon_and_Compass,_Pentonville,_London.jpg|SA 2.0|Ewan Munro|47
Etli_bezelye.jpg|SA 4.0|E4024|45
Irish_Beef_Stew_(34046928633).jpg|SA 2.0|A Healthier Michigan|d8
-2022-01-06_Bowl_of_Irish_Stew,_Trimingham,_Norfolk.JPG|SA 4.0|Kolforn|0e
Rogan_Josh_Kashmiri.jpg|BY 3.0|Spice Eats|67
Rogan_Josh.JPG|CC0|Miansari66|ee
Mattar_Keema.JPG|CC0|Miansari66|26
Spicy_Anda_Curry.jpg|SA 4.0|onlybestrecipes.com|12
Homemade_Egg_Curry.jpg|SA 4.0|Sharvarism|02
Bhindi_masala_(49657981033).jpg|SA 2.0|やましこ|c2
Vegetable_Korma_03.jpg|SA 4.0|Vis M|b7
Vegetable_korma_(3329167060).jpg|BY 2.0|Karen and Brad Emerson|15
Brinjal_rajma_masala.JPG|SA 4.0|Nithyasrm|ea
Rajma_Curry_–_Kerala_Style_(15728955029).jpg|BY 2.0|Yummy O Yummy|1e
Mmm..._potato_leek_soup_(5849815506).jpg|BY 2.0|jeffreyw|36
Potato,_Leek,_and_Celery_Root_Soup_-_12256974905.jpg|BY 2.0|Thriving Vegetarian|cf
Bowl_of_Cream_of_Mushroom_Soup.JPG|SA 4.0|Ceeseven|95
Fishchowder.jpg|BY 2.0|Nate Steiner|07
Apple_parsnip_soup_with_apple_relish.jpg|SA 2.0|stu_spivack|75
Parsnip_Pear_Soup_(11573464534).jpg|SA 2.0|Cajsa Lilliehook|21
Butternut_squash_soup_(5171665819).jpg|BY 2.0|Karen and Brad Emerson|62
Butternut_squash_orange_soup_(3868271491).jpg|BY 2.0|Karen and Brad Emerson|5f
Japchae_2.jpg|SA 2.0|Jordi Sanchez|11
Penne_on_plate_with_Arrabbiata_2025-02-12_02.jpg|CC0|Leonhard Lenz|cb
Pasta_Puttanesca.jpg|SA 4.0|Popo le Chien|ac
Fettuccine_ai_funghi_porcini.jpg|SA 4.0|Nicholas Gemini|9b
Gnocchi_Salsiccia_-_Giuseppes_2026-08-17.jpg|CC0|Andy Li|3b
Beef_chow_fun.jpg|BY 4.0|RightCowLeftCoast|9a
HK_SYP_西環_Sai_Ying_Pun_德輔道西_308_Des_Voeux_Road_West_食神麗宮酒家_Chinese_Banquet_Seafood_Restaurant_food_乾炒牛河_Dry-fried_beef_ho_fun_January_2026_N13P_03.jpg|CC0|EVOW Sahgyune Paiem KAASEI|da
Cobb_salad_-_Massachusetts_-_01.jpg|CC0|Daderot|3c
Salmon_Nicoise_Salad.jpg|BY 2.0|larryjh1234|f6
Salad_Niçoise_(8294892582).jpg|SA 2.0|Peter O'Connor|48
Authentic_Mapo_Tofu.jpg|SA 4.0|Sichuanfoodlover|73
Mapo_tofu_in_big_bowl.jpg|SA 4.0|Richard923888|2a
Mapo_Tofu_(8840681150).jpg|SA 2.0|pelican|c8
Stir-fry_spinach_with_tofu_-_Golden_white_jade_and_Green_Parrot_(菠菜炒豆腐_-_金鑲白玉板，紅嘴綠鸚哥)(2).jpg|SA 4.0|NeoBatfreak|d8
Kimchi_fried_rice.jpg|CC0|Sharon Ang|6a
Kimchi_fried_rice_1.jpg|BY 2.0|Stacy Spensley|1c
Lamb_kebabs_on_tamarisk_skewers_at_Gülhan_Restaurant,_Beijing_(20210402165927).jpg|SA 4.0|N509FZ|39
Lamb_Shish_Kebab_-_Istanbul_Grill,_Metairie,_Louisiana_23_March_2026.jpg|BY 4.0|Paul Lowry|f0
Creamy_mushroom_steak,_The_Gigiri_Courtyard,_2025_(01).jpg|SA 4.0|Bahnfrend|fb
Steack_sauce_au_madère.jpg|SA 2.0|_e.t|46
Tacos_de_(carne)_asada.jpg|SA 4.0|Alejandra Mendoza Santillán|e6
Cajun_Cauliflower_Tacos_-_The_Cow_Shed_2026-06-15.jpg|CC0|Andy Li|31
Fish_tacos_food_cabbage_tortillas.jpg|PD|Jon Sullivan|48
Wahoo's_Fish_Tacos_(5155597049).jpg|BY 2.0|Sean Loyless|02
Rice_with_Char_Siu_and_Meigan_Cai_Minced_Pork.jpg|SA 4.0|Neodymium+Nd|93
Azerbaijani_dolma_pepper_tomato.jpg|BY 3.0|Irada|08
Azerbaijan_dolma_ubergine_pepper.jpg|BY 3.0|Irada|8a
BerenjenaRellena-P1090963.JPG|SA 4.0|El Pantera|6f
Stuffed_zucchini_(12854173545).jpg|BY 2.0|Luca Nebuloni|f5
Barley_salad_-_Ensalada_de_cebada_-_Amanida_de_civada_(6797650378).jpg|BY 2.0|Lablascovegmenu|36
Red_Chard,_Mushrooms_&_Barley_(11808201736).jpg|SA 2.0|Cajsa Lilliehook|6e
Katowice_Strefa_Kultury_MCK_4.jpg|SA 4.0|Aliva Sahoo|15
Spicy_Black_Bean_Bulgur_Salad_-_Flickr_-_cajsa.lilliehook.png|SA 2.0|Cajsa Lilliehook|6e
Rice_salad_(3513765313).jpg|BY 2.0|Karen and Brad Emerson|4d
Bean_Rice_Salad.jpg|BY 2.0|Steven Depolo|e4
Lemon_Cake_-_Olea_2025-08-17.jpg|CC0|Andy Li|de
Lemon_Drizzle_Slice_-_Café_W_2025-12-26.jpg|CC0|Andy Li|b9
Orange_Cake_-_Olea_2025-08-17.jpg|CC0|Andy Li|b9
Apple_cake_with_vanilla_ice_cream_2.jpg|CC0|W.carter|a6
Julia's_Banana_and_Blueberry_Cake_with_walnuts.jpg|SA 2.0|Alpha|ec
Almond,_Lemon_&_Blueberry_Cake_-_Garden_Café_Brighton_2025-05-01.jpg|CC0|Andy Li|16
Ginger_Crumble_Loaf_Cake_-_Caffè_Nero_2025-10-16.jpg|CC0|Andy Li|88
Spiced_banana_bread_(49701073257).jpg|SA 2.0|やましこ|8b
Blackberry_Pear_Crumble_(4747800717).jpg|BY 2.0|Neil Conway|58
Blackberry_Pear_Crumble_(4748443374).jpg|BY 2.0|Neil Conway|10
Cherry_pie_with_crumble_topping,_July_2009.jpg|SA 2.0|Ginny|d6
Buttermilk_pancakes,_crème_fraiche,_berry_compote,_fresh_berries_&_maple_syrup_-_Malt_Cafe_2026-04-22.jpg|CC0|Andy Li|92
NY_breakfast_01.jpg|SA 4.0|Kritzolina|b3
Pancakes_with_Berries_(Unsplash).jpg|CC0|Herson Rodriguez|72
Fruit_Salad_Or_Fruit_Bowl.jpg|SA 4.0|Manjeshwari|2c
Fruit_salad_flanked_by_Sabre_flatware.jpg|BY 2.0|Dinner Series|3a
Chinesechickensalad.jpg|BY 2.0|phototram|0b
Citrus_Fennel_Avocado_Salad_with_Mint_Golden_Balsamic_Vinegar_(124972340).jpg|BY 2.0|Kari Sullivan|2f
Yogurt_parfait_cups_with_fruit_in_an_IGA_store,_Limoilou,_Quebec_City.jpg|SA 4.0|Wilfredor|e2
Mint_Tea_at_Moroccan_Soup_Bar.jpg|SA 2.0|Alpha|13
Smoked_and_sauteed_squash_and_zucchini_with_tomatoes.jpg|BY 2.0|Wesley Fryer|07
Honey_Maple_Glazed_Salmon_with_sweet_potato_and_corn_hash_Brussels_sprouts_and_corn_bread_-_The_Landing,_Marblehead_(43872530271).jpg|SA 2.0|Haydn Blackey|c2
Boston_Market_Bacon_Brussel_Sprouts_(39977132952).jpg|SA 2.0|Willis Lam|4e
Mixed_nuts_bowl.jpg|SA 3.0|Melchoir|1e
Mixed_nuts_small_tile.jpg|SA 3.0|Melchoir|a3
Catch_of_the_day_(5792693269).jpg|SA 2.0|Matt @ PEK|e8
Langostinos_a_la_plancha_sobre_un_plato_blanco.jpg|SA 4.0|JArribasphoto|a5
Noyo_River_Grill_-_2021-08-23_-_Sarah_Stierch_04.jpg|BY 4.0|Missvain|6d
Grilled_Tofu_Bars.jpg|SA 4.0|Robert Loescher|51
Grilled_tofu_with_steamed_chard_and_spicy_mango_sauce_(3252903983).jpg|BY 2.0|Karen and Brad Emerson|be
Arroz_con_pescado_en_la_TCO_Tacana_I_CIPTA.jpg|SA 4.0|Nick Kiho|3e
Fried_Rice_1_(Eggs_&_Vegetables).jpg|SA 4.0|Gary Dee|31
Homemade_fried_rice_at_home.jpg|SA 4.0|Geoffreyrabbit|f3
Egg_Fried_rice.jpg|SA 4.0|Anna Ekambaram|8e
Kasap_köfte_in_Ankara.jpg|SA 4.0|E4024|63
Salmon_patty_sandwich_(1).jpg|BY 2.0|jeffreyw|57
Salmon_patty_sandwich.jpg|BY 2.0|jeffreyw|66
Vegan_patties_with_potatoes_and_salad.jpg|BY 2.0|rusvaplauke|60
Parippu_Vada_aka_Paruppu_Vadai_-_Vada_made_with_Lentil.jpg|BY 2.0|Daniel Zemans|44
Shami_Kabab.JPG|PD|Miansari66|ca
Sausage_Breakfast_Casserole.jpg|SA 1.0|MarkTraceur|51
Finished_sausage_breakfast_casserole.jpg|SA 1.0|MarkTraceur|f8
Baked_potato_with_baked_beans_and_cheese_-_The_Verandah_2026-08-25.jpg|CC0|Andy Li|12
Baked_Beans_&_Mature_Cheddar_Jacket_-_Jonny's_2026-06-12.jpg|CC0|Andy Li|9b
Vegan_Stuffed_Roasted_Red_Peppers_(5908287385).jpg|BY 2.0|Lablascovegmenu|3c
German-style_sausages_at_restaurant_Rymy-Eetu.jpg|SA 4.0|JIP|7f
Oktoberfest_Bratwurst_from_restaurant_Sävel.jpg|SA 4.0|JIP|e5
Ice_Tea_(2571858493).jpg|BY 2.0|MzScarlett|5a
Iced_tea.jpg|PD|Renee Comet|bc
Carnitas_and_Black_Bean_Quesadilla,_Key_West_Florida_2022.jpg|BY 2.0|Cayobo|9d
Quesadilla_-_La_Casa_Restaurant_-_April_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|06
Quesadillas.jpg|SA 4.0|Kanikatwl|06
BakedZiti_2025-12-04.jpg|CC0|SpencerWMartin|82
Pumpkin_baked_ziti_(43178434001).jpg|BY 2.0|Joey Doll|65
Baked_chicken_steak_pasta_with_tomato_sauce.jpg|SA 2.0|Apeach316|63
Chicken_penne_alfredo.JPG|SA 3.0|BrokenSphere|de
Belgian_chocolate_waffles_(2026)_04.jpg|SA 4.0|Gpkp|b1
Oreo_dark_chocolate_waffles_(2026).jpg|SA 4.0|Gpkp|27
Waffles_with_maple_syrup_and_butter_on_a_white_plate.jpg|BY 2.0|TheCulinaryGeek|40
Energy_Balls_(Unsplash).jpg|CC0|Toa Heftiba|da
Nilupak_na_kamote_(mashed_sweet_potato)_-_Philippines.jpg|CC0|Obsidian Soul|f8
Mashed_Sweet_Potatoes_(140491569).jpeg|BY 3.0|J Doll|c9
Toasted_tomato,_avocado,_cucumber_and_hummus_sandwich_(4815088397).jpg|BY 2.0|Jennifer|3e
Beans_on_toast_-_Monty's_2025-12-05.jpg|CC0|Andy Li|7f
Beans_on_toast_-_Vios_2024-01-09.jpg|CC0|Andy Li|94
Pauline's_cheese_on_toast.png|SA 4.0|Fortuna Imperatrix Mundi|eb
Cheese-on-toast.JPG|SA 4.0|ProfDEH|75
Hot_peanut_butter_and_blackberry_jam_sandwich_on_homemade_toast_-_Massachusetts.jpg|CC0|Daderot|6c
Tuna_salad_sandwich.jpg|BY 2.0|jeffreyw|7f
Tuna_melt_toastie_-_Coffee_Club_2025-03-12.jpg|CC0|Andy Li|da
Pasta_with_tuna_&_vegetables_(5746832862).jpg|BY 2.0|Luca Nebuloni|3f
Pasta_with_Tuna_(4690354038).jpg|SA 2.0|Katrin Gilger|f3
Pasta_salad_with_spinach_and_garlic_bread.jpg|BY 2.0|jeffreyw|97
Pasta_with_pesto.jpg|SA 2.0|Paul Goyette|89
Pesto_Pasta_(Unsplash).jpg|CC0|Eaters Collective|61
Flickr_-_cyclonebill_-_Pasta_med_squash_og_pestosauce.jpg|SA 2.0|cyclonebill|d0
Cacio_e_pepe.jpg|SA 3.0|Popo le Chien|99
Spaghetti_cacio_e_pepe_(creamy_as_it_should_be).jpg|SA 4.0|Der Zahir|0d
Dan-dan_noodles,_Shanghai.jpg|SA 3.0|Steven G. Johnson|d2
Dandannoodles.jpg|SA 2.0|Alpha|44
Dandanmian_with_minced_pork_and_zhacai_at_Xinchuan_Noodles,_Xinjiekou_(20220810161310).jpg|SA 4.0|N509FZ|88
Pasta_primavera.jpg|BY 2.0|Jeremy Keith|dd
Pasta_primavera_(1)_(cropped).jpg|BY 2.0|Stacy Spensley|49
Spicy_Taco_Soup.jpg|SA 4.0|Crowdmarketinghub|a6
Spicy_tuna_rice_bowl_(35032450572).jpg|SA 2.0|pelican|cb
Steak_and_chips_at_The_Red_Lyon_in_Slinfold,_West_Sussex,_England_01.jpg|SA 4.0|Acabashi|03
Rump_steak_at_Woolshed.jpg|SA 4.0|JIP|fc
Tofu_and_cucumber_salad_(6023940883).jpg|BY 2.0|Karen and Brad Emerson|9b
Spicy_tofu_bento_(4880286653).jpg|BY 2.0|Karen and Brad Emerson|e8
Wurstsalat-1.jpg|SA 3.0|Rainer Z ...|d3
2019-11-12_02_46_46_A_Wawa_Turkey,_Apple_&_Cranberry_Wrap_(Turkey_breast_with_cranberry_dill_spread)_divided_into_two_pieces_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|b2
Vegan_Veggie_Wrap_with_Eggplant_Dip_(3309868881).jpg|BY 2.0|Vegan Feast Catering|ec
Vegan_Veggie_Wrap_with_Eggplant_Dip_(3310697872).jpg|BY 2.0|Vegan Feast Catering|4c
Guacamole_IMGP1303.jpg|SA 3.0|Nikodem Nijaki|3e
Homemade_pimento_cheese_spread_with_crackers.jpg|BY 2.0|jeffreyw|47
Pimento_cheese_in_the_Charlotte_airport.jpg|BY 2.0|Michael Coté|81
CrabDipAndFlatbread.jpg|SA 3.0|Imjustmatthew|a7
Pan_fried_Salmon_spread.JPG|SA 4.0|Debojyoti Saha|86
Vietnamese_coffee_with_milk_and_ice.jpg|SA 2.0|ePi.Longo|92
Vegetarian_Pizza.jpg|SA 4.0|Petar Milošević|7e
Veggie_pizza.jpg|BY 2.0|jeffreyw|e6
Coques_al_mercat_de_Xàbia.JPG|SA 4.0|Joanbanjo|ad
Sauteed_cabbage.jpg|SA 4.0|MaxixKatana|25
2016_USDA_Farmers_Market_(20160923-AMS-LSC-0166).jpg|PD|USDAgov|9a
2016_USDA_Farmers_Market_(20160923-AMS-LSC-0115).jpg|PD|USDAgov|aa
Funghi.champignon_cotti.JPG|SA 3.0|Roger469|43
Eggplant_borani_at_Naan_Kabob_in_Toronto.jpg|SA 4.0|Sdkb|45
Bowl_of_Popcorn_(Unsplash).jpg|CC0|Alex Munsell|c7
Oranges_and_popcorn_in_tajin.jpg|SA 4.0|Oredgieno|de
Кино_ужина._Пуканки.jpg|BY 4.0|Mihail Verbal|0d
Eating_Healthy_on_the_Run_Protein_Bites,_Roasted_Chickpeas_(35527731653).jpg|SA 2.0|A Healthier Michigan|38
Oyakodon_(Chicken_And_Egg_On_Rice).jpg|PD|Yamada Taro|70
Ginger_chicken_(3168342551).jpg|SA 2.0|Ginny|52
Shakshuka_011.jpg|SA 3.0|Gilabrand|6b
Roasted_veg_(8338370131).jpg|SA 2.0|Peter O'Connor|5f
Slow-baked_potatoes.jpg|BY 4.0|Capvideo|93
Картопля_по_селянські_у_горнятку.jpg|SA 4.0|Berser25|fa
Baked_macaroni_and_cheese.jpg|BY 2.0|Scott Veg|cc
Chicken_wrap_2.jpg|SA 4.0|HutheMeow|40
Fajitas_Wraps.JPG|CC0|Miansari66|4e
Avocado_Toast_and_Peanut_Butter_Toast_with_Strawberries_and_Bananas.jpg|BY 2.0|Tony Webster|d6
Brazilian_food_Vinagrete_2.jpg|CC0|Wilfredo Rodríguez|08
Vegetarian_tacos_at_Cabuche.jpg|BY 2.0|charlieontravel|ed
White_bowl_with_gazpacho.jpg|SA 4.0|E4024|b9
Tomato_soup_at_restaurant_Treffi_Pub.jpg|SA 4.0|JIP|d2
Kale,_Rutabaga_&_Fennel_Salad_(9078609941).jpg|SA 2.0|Cajsa Lilliehook|df
Kale_Salad_with_Mango_in_Lime_Vinaigrette_(4925146499).jpg|BY 2.0|Vegan Feast Catering|5d
Kale_&_Poached_Eggs_Salad_(8733071700).jpg|SA 2.0|Cajsa Lilliehook|22
Hot_cocoa_in_a_mug_with_a_hand_sprinkling_chili_pepper_flakes_onto_the_whipped_cream_(15852162626).jpg|BY 2.0|Personal Creations|f3
American_pot_roast,_plated_up.jpg|SA 4.0|Mark Miller|86
Pot_roast_1.jpg|SA 4.0|Mark Miller|84
Meatloaf_on_white_plate.jpg|CC0|Roundhere44|36
Meatloaf_(1).jpg|PD|Renee Comet|08
Spicy_orange_glazed_tofu_w_Israeli_couscous_and_ginger_glazed_carrots_(4260850655).jpg|BY 2.0|Karen and Brad Emerson|f4
Roasted_carrots_and_beets_in_lemon_ginger_glaze_(3805656296).jpg|BY 2.0|Karen and Brad Emerson|0d
Beetroot,_spinach,_rocket,_goat_cheese_and_pumpkin_seeds_salad.jpg|SA 4.0|Chris Olszewski|22
Carrot_&_Beet_Salad,_with_parsley,_lemon_zest_and_goat_cheese_(14358595378).jpg|BY 2.0|Ryan Snyder|90
Beet_and_plum_salad_2.jpg|SA 4.0|Sdkb|dc
Beet_and_plum_salad.jpg|SA 4.0|Sdkb|d6
Fried_okra.jpg|SA 4.0|Lahti213|d1
Stir-Fried-Okra-2008.jpg|SA 3.0|Kham Tran|38
Stir-fried_okra_with_Indian_spices_(2894973682).jpg|SA 2.0|pelican|d0
Fried_Okra_(1278119649).jpg|BY 2.0|rovingI|07
Roasted_Potato_Wedges_with_Shallots_and_Rosemary_(5706897999).jpg|BY 2.0|Rooey202|46
Forelle_Sachsenbaude.jpg|SA 4.0|Benreis|78
Rosemary_candied_nuts_(4360686934).jpg|BY 2.0|Lizi Beth|55
Studentenfutter_01.JPG|SA 3.0|Thogru|eb
Trail_Mix.JPG|SA 3.0|Papathanasiouk|26
Trail_Mix_Flamin'_Cajun_walnuts_sunflower_seeds_raisins_cajun_seasoning_peanuts_snack_treat_(27818931214).jpg|BY 2.0|Personal Creations|9e
Trail_Mix_Mountain_Man_dark_chocolate_chips_dried_cranberries_almonds_cashews_sunflower_seeds_snack_treat_(27818930504).jpg|BY 2.0|Personal Creations|b8
Pan-fried_white_fish_fillet_with_vegetables.jpg|SA 4.0|Armineaghayan|3e
Dorschfilet_Hafenliebe_Warnemünde.jpg|SA 4.0|Benreis|bf
Dorschfilet_Gemüse_Rostock.jpg|SA 4.0|Benreis|c3
Seabass_(levrek)_and_a_grilled_potato.jpg|SA 4.0|E4024|71
Picadillo_and_rice.jpg|SA 3.0|Cary Bass|e2
Arroz_blanco_con_picadillo_de_carne,_tomate_y_cebolla,_acompañado_de_rodajas_de_calabaza_hervida.jpg|SA 4.0|Horacio Cambeiro|12
Plato_de_arroz_con_carne_molida_guisada_y_calabaza_hervida,_servido_en_mesa_casera.jpg|SA 4.0|Horacio Cambeiro|4f
Keema_and_Rice.jpg|SA 4.0|Cyapoj|43
Keema_curry_(1114062801).jpg|SA 2.0|pelican|c0
Keema_curry_(296489989).jpg|SA 2.0|pelican|a1
Day_224-_Chicken_Larb_(7947748382).jpg|BY 2.0|Sodanie Chea|97
LaoFood_LarbNeua.JPG|SA 4.0|Jpatokal|4a
Larb_Nua_(5329148295).jpg|BY 2.0|Ryan Snyder|96
Larb_Gai_with_Rice_-_Mint_Thai_AUD12_(5799807438).jpg|SA 2.0|Alpha|22
DFC_0804_A_plate_of_steamed_white_rice_topped_with_a_runny_fried_egg_served_alongside_stir-fried_minced_chicken_with_basil_and_sliced_cucumber.jpg|SA 4.0|PattayaPatrol|8b
Nasi_Goreng_Jamur_Kuping.jpg|BY 4.0|Indonesiagood|ad
Nasi_Goreng_with_Prawn_-_Bali_2025-09-25.jpg|CC0|Andy Li|ac
Nasi_Goreng_(with_added_egg)_-_Roti_King_2026-02-21.jpg|CC0|Andy Li|ec
Singapore_Beef_Fried_Rice_by_Banej.jpg|SA 3.0|Banej|e1
Rice_bowl_topped_with_stir-fried_minced_chicken_and_scrambled_egg_(8911650712).jpg|SA 2.0|pelican|6f
Shakshuka1.jpg|BY 2.0|Joe Mahoney|26
Shakshuka_Dish.jpg|BY 4.0|Junbinhuang|e3
Shakshuka_(28310896066).jpg|BY 2.0|Luca Nebuloni|64
Shakshuka_(Unsplash).jpg|CC0|Jarosław Ceborski|f0
Shakshuka_(12149680454).jpg|BY 2.0|Jeremy Keith|5f
Israelsk_shakshuka_(21._oktober_2018).jpg|SA 3.0|Kjetil Ree|ea
Menemen_in_pan.jpg|SA 4.0|FakirNL|3f
Menemen_with_cheese.jpg|SA 4.0|E4024|b5
Menemen_(49657982813).jpg|SA 2.0|やましこ|30
Turkish_shakshuka_(Şakşuka).jpg|SA 4.0|E4024|e1
Meaty_Lasagna_8of8_(8736299782).jpg|BY 2.0|Breville USA|06
Lasagna_3.jpg|SA 4.0|HutheMeow|e3
Golden_Gate_Meat_Company_Lasagna_entree_(31889531012).jpg|SA 2.0|Willis Lam|8d
Lasagna_with_salad,_May_2011.jpg|BY 2.0|PoiseWinsTitles|fe
Gyro_meat_on_pita.jpg|BY 2.0|jeffreyw|62
Flickr_-_cyclonebill_-_Shawarma_(1).jpg|SA 2.0|cyclonebill|39
Bánh_mì_đậu_hũ.jpg|SA 4.0|Nguyentrongphu|e3
Chicken_roll_with_vegetables_&_goat_cheese_(5742199145).jpg|BY 2.0|Luca Nebuloni|96
Pico_de_Gallo_Homemade_2014.JPG|SA 4.0|Lord Laitinen|14
Mmm..._Pico_de_Gallo_(5923456035).jpg|BY 2.0|jeffreyw|33
Fresh_Salsa_2009_bg.jpg|PD|Jon Sullivan|5b
Chips_and_salsa.jpg|SA 2.0|stu_spivack|f5
Tortilla_Chips_and_Salsa_Grand_Beer_Terrace.jpg|SA 4.0|ウィ貴公子|6b
Mi_Pueblito_El_Centro_-_December_2022_-_Sarah_Stierch_01.jpg|BY 4.0|Missvain|bc
Bakersfield_–_November_2023_-_Sarah_Stierch_05.jpg|BY 4.0|Missvain|84
Vinaigrette_salad.jpg|SA 2.0|Oleg Brovko|cb
Vinegret.jpg|SA 2.5|Loyna|8d
Olive_Oil_And_Lemon_Vinaigrette_(140492133).jpeg|BY 3.0|J Doll|6f
Quesadilla_plate,_New_Orleans_November_2016.jpg|SA 2.0|pelican|74
Cherry_Popsicle_(20913582635).jpg|SA 2.0|Willis Lam|62
Why_are_math_textbooks_always_stressed?_(27529262657).jpg|SA 2.0|Willis Lam|bc
Bowl_of_watermelon_lime_sorbet_(4803357504).jpg|BY 2.0|Vegan Feast Catering|0d
Japanese_wedding_peach_sorbet_in_brown_bowl_(115244287).jpg|BY 2.0|ayako|59
Açai_naTigela_2.jpg|SA 4.0|Marcuskuhl|3f
Berries_Galore_Acai_Bowl_(30276166867).jpg|BY 2.0|Ella Olsson|6e
Acai_bowl_-_Açaí_na_tigela.jpg|BY 2.0|chahayes|e1
Mmmmmmm...._nom_nom.jpg|BY 2.0|Debs|87
Tacos_de_berenjena_negra_frita_(Solanum_melongena),_(España).jpg|BY 4.0|Juan Emilio Prades Bel|b6
Gazpacho_Cazuela_Barro.jpg|SA 2.0|Bocadorada|c0
Gazpacho_andaluz.jpg|SA 4.0|Juan Emilio Prades Bel|bc
Basil_and_Organic_Tomato_Soup.jpg|SA 3.0|SirNico|b9
Tomato_Basil_Bisque_-_12863421225.jpg|BY 2.0|Thriving Vegetarian|e7
Jolly_Holiday_Combo_-_28212938952.jpg|BY 2.0|HarshLight|e2
01_Mmm..._Apple_Crisp_with_Whipped_Cream.jpg|BY 2.0|jeffreyw|f7
The_Marx_Bros_Cafe_-_Berry_and_apple_crumble_(2527574312).jpg|BY 2.0|WordRidden|9b
Mousakas.jpg|SA 3.0|Dieter Mueller|d7
Moussaka_11.jpg|BY 2.0|Key West Wedding Photography|a0
Eggplant_Potato_Moussaka_(43128264982).jpg|BY 2.0|Joey Doll|fb
Shepherds_pie_-_The_Kew_Greenhouse_Cafe_2025-05-14.jpg|CC0|Andy Li|b0
Cottage_pie_pot.jpg|SA 4.0|CNEcija12345|bf
Homerton_College_-_Shepherd's_pie_(cropped).jpg|SA 3.0|Oxfordian Kissuth|52
Shepherds-pie---2023-11-02.jpg|BY 4.0|RuinDig/Yuki Uchida|19
Bermuda_(UK)_image_number_123_Shepherds_Pie_dinner_dish_at_restaurant.jpg|CC0|Tomwsulcer|a4
Typical_chinese_dish,_white_rice_unsalted_with_green_beans_and_ground_meat.jpg|SA 3.0|Maria Gabriela Fong|6b
Rice_pilaf.jpg|PD|Daniel Sone|2b
Spanish_rice_from_a_mix_(close_up).jpg|SA 4.0|Bodhi Peace|94
Couscous-1.jpg|SA 3.0|Rainer Zenz|a4
Jambalaya_(30750226186).jpg|SA 2.0|pelican|4f
Jambalaya_-_3315899200.jpg|BY 2.0|Arnold Gatilao|aa
Jambalaya_-_6775099540.jpg|BY 2.0|Mark Bonica|34
Jambalaya_-_7380019630.jpg|SA 2.0|Jon West|fe
Mmm..._jambalaya_-_14287665779.jpg|BY 2.0|jeffreyw|03
Chai_Latte_-_The_Flour_Pot_Bakery_2026-05-20.jpg|CC0|Andy Li|96
Chai_Latte_-_T_@_The_Dials_2024-02-26.jpg|CC0|Andy Li|b7
Chai_Latte_Composition_(39244770030).jpg|BY 2.0|Theo Crazzolara|fb
Chai_latte_at_Citadella_(17212842632).jpg|BY 2.0|Ruth Hartnup|be
Strawberry_milk_shake.jpg|PD|Renee Comet|cd
Spicy_Chicken_Shawarma_Roll.jpg|SA 4.0|Sannidhishetty|f7
Apple_Crisp.jpg|BY 4.0|Douglas Perkins|e3
Sautéed_Kale_with_Garlic_and_Shredded_Carrots_(7162154997).jpg|BY 2.0|Jennifer|b8
Saute_of_potato_and_spinach_(2288282740).jpg|SA 2.0|pelican|51
Chinese_broccoli_asian_dish.jpg|SA 4.0|Joditran|d1
Pak_kanaa_namman_hoi.jpg|SA 3.0|Takeaway|53
Beef_and_Broccoli.jpg|SA 2.0|Laurel F|a3
Wine-braised_leeks_(3388425107).jpg|BY 2.0|Karen and Brad Emerson|8c
Platano_frito.JPG|SA 4.0|Dtarazona|60
Tostones.JPG|SA 3.0|AMartiniouk|05
Corned_beef_hash_at_Lori's_Diner_(13859407895).jpg|BY 2.0|Ruth Hartnup|37
Hash_browns_with_eggs.jpg|BY 2.0|Neeta Lind|1e
Cucurbita_maxima_Stuffed_Red_Kuri_Squash.jpg|BY 2.0|Eugene Kim|66
Dinner_at_home_-_October_2023_-_Sarah_Stierch_02.jpg|BY 4.0|Missvain|c3
Chicken_quesadilla_-_La_Casa_Restaurant_-_August_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|48
2019-02-25_19_29_02_Chicken_quesadilla_at_the_Applebee's_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|f5
Los_Gallitos_-_October_2022_-_Sarah_Stierch_11.jpg|BY 4.0|Missvain|e6
Lindo_Mexico_II_-_October_31_2023_-_Sarah_Stierch_04.jpg|BY 4.0|Missvain|fc
Rio_Grande_Mexican_Restaurant_-_October_2023_-_Sarah_Stierch_08.jpg|BY 4.0|Missvain|e9
Turkey_Pepperoni_Sandwich_wraps.jpg|SA 4.0|Robert Loescher|28
20111012-FNCS-LSC-0225_-_Flickr_-_USDAgov.jpg|PD|USDAgov|41
Albacore_tuna_rice_wrap_(7000531264).jpg|SA 2.0|Jen Arrr|71
Shrimp_Boil.jpg|SA 3.0|A13ean|71
Paneer_Tikka_Shashlik_PK012.jpg|SA 4.0|PallaviKhale|8b
Fish_Tikka.JPG|CC0|Miansari66|c7
Cooking_stir_fry_beef,_Terrytown,_Louisiana,_February_2016_Skillet.jpg|SA 4.0|Infrogmation of New Orleans|a2
Vegetarian_Skewers_(5178292002).jpg|BY 2.0|Geoff Peters|a4
Pancit_bihon_3.jpg|BY 2.0|lynetao|9d
Pancit_Ilonggo_Style_-_12110747826.jpg|BY 2.0|pulaw|ef
Pasta_with_cold-smoked_salmon_and_peas_in_Loviisa.jpg|SA 4.0|JIP|f8
Pasta_e_ceci_(Anelli)_2.jpg|SA 4.0|Alice Wiegand|08
Tortiglioni_con_ceci.jpg|BY 2.0|Joey Doll|81
Cavatelli_con_peperoni_cruschi_e_ceci.jpg|BY 2.0|Kars Alfrink|2d
Plato_de_tallarines_verdes_Posceres_con_salsa_boloñesa_y_queso_rallado_en_Posadas,_Argentina.png|SA 3.0|Horacio Cambeiro|a4
SMOKED_SALMON_TOAST_-_17_GRAMS_2025-09-20.jpg|CC0|Andy Li|cb
Radishes_on_toast_(13889687953).jpg|BY 2.0|Suzette|71
Ice_Lemon_(48063167602).jpg|BY 2.0|Theo Crazzolara|ed
Homemade_Mint_Lemonade,Bangladesh.jpg|SA 4.0|Evening42|6e
Aleppo_drink_9810.jpg|SA 4.0|Dosseman|14
Sausage_and_peppers.jpg|BY 2.0|Chuck Falzone|54
Grilled_sausages_with_peppers_and_onions.jpg|BY 2.0|jeffreyw|a4
Collard_Greens_and_White_Bean_Soup.jpg|BY 2.0|Thriving Vegetarian|75
PotajeVigilia-2009-01.jpg|BY 3.0|Tamorlan|e4
PotajeVigilia-2009.jpg|BY 3.0|Tamorlan|d8
Ground_Beef_Crispy_Tacos.jpg|SA 4.0|BOSTON66|8a
Tacos_Americanos_Duros.jpg|SA 4.0|PapiPijuan|9e
Mexican_tacos_(9055162205).jpg|BY 2.0|Luca Nebuloni|de
Tofu_Taco.jpg|CC0|Roundhere44|4a
Tofu_Mushroom_Breakfast_Tacos_(2870900933).jpg|BY 2.0|Kari Sullivan|fc
Vegan_Tofu_Tacos_with_Chipotle_Lime_Ranch_(3308555430).jpg|BY 2.0|Vegan Feast Catering|5a
Owamni_5.jpg|CC0|Mx. Granger|9d
Mini_mushroom_and_cheddar_quiches,_2007.jpg|BY 2.0|Jessica Spengler|2c
Roasted_Cashew_Nuts_(52746470588).jpg|BY 2.0|Choo Yut Shing|86
Roasted_Cashew_Nuts_(53550391740).jpg|BY 2.0|Choo Yut Shing|84
Cashews_1314.jpg|PD|Khoule23|fd
2020-06-10_16_35_35_Roasted_salted_almonds_from_Giant_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|3c
Beans,_sweet_potato_and_sunflower_seeds_salad,_2024.jpg|SA 4.0|Chris Olszewski|6f
Quinoa,_Black_Bean,_and_Mango_Salad.png|BY 2.0|tomatoes and friends|1e
Stone_Hollow_Goat_Cheese_Salad_(7564868500).jpg|BY 2.0|Ralph Daily|1f
Pizza_with_mushrooms_and_zucchini.jpg|SA 4.0|Nicholas Gemini|17
Farmers_cheese_pizza_(5938184347).jpg|BY 2.0|Karen and Brad Emerson|1f
Tarte_flambée_alsacienne_514471722.jpg|BY 2.0|Lulu Durand|fb
Elsässer_Flammkuchen_in_Strasbourg_2.JPG|CC0|Brücke-Osteuropa|a7
Flammkuchen_with_grapes,_Johannisberg.jpg|CC0|Gerda Arendt|80
Einlaufsuppe_im_Teller-0372.jpg|SA 4.0|Raimond Spekking|1c
Egg_drop_soup_(1).jpg|BY 2.0|Masahiko OHKUBO|3f
BC_Seafood_and_corn_chowder,_consisting_of_salmon,_clams,_scallops,_shrimp,_potatoes,_leeks,_and_fresh_herbs.jpg|BY 2.0|ppacificvancouver|e3
Yayla_soup_from_Turkey_in_Ankara.jpg|SA 4.0|E4024|05
Cauliflower_curry.jpg|SA 3.0|RhinoMind|5a
Tofu_curry_with_rice.jpg|SA 4.0|Anna Korcheva|fb
Cauliflower_soup_at_a_sittning.jpg|SA 4.0|JIP|18
Cauliflower_cheese_side_dish.jpg|SA 2.0|Peter O'Connor|51
Lunch_of_polenta,_sausages_and_tomato_sauce.jpg|BY 2.0|Matt Squirrell|86
Grünkohl_mit_frischer_und_geräucherter_Kohlwurst.jpg|SA 4.0|Benreis|6b
Popsicle.jpg|SA 2.0|stu_spivack|59
Korean_stew-Kimchi_jjigae-01.jpg|SA 2.0|miyagawa|4c
Korean.cuisine-Kimchi_jjigae-03.jpg|BY 2.0|The Wong Family Pictures|da
FasolakiaPrasinaLadera.jpg|SA 2.5|Robert Kindermann|f5
Pizzeria_Bella_Italia_(Crépieux-la-Pape)_-_Gratin_de_cappelletti.jpg|CC0|Benoît Prieur|a8
Herb_scalloped_potatoes_(41367868820).jpg|BY 2.0|Joey Doll|ea
02022_Hungarian_stuffed_cabbage_rolls_in_pickled_cabbage_leaves_with_veal_and_deer_meat.jpg|SA 4.0|Silar|11
Scramble_Egg_with_Shrimps_with_Rice.jpg|BY 2.0|Stefan Magdalinski|0a
Frühstück_Rührei_Lachs.jpg|SA 4.0|Benreis|1a
Irish_Breakfast_Salmon_Scrambled_Eggs.JPG|BY 3.0|Benreis|56
Quiche_lorraine_04.jpg|CC0|Arnaud 25|5e
54._Quiche_lorraine.jpg|SA 4.0|Claude Humbert|0b
Hamburgers,_tofu,_poivron,_aubergine_grillés.jpg|SA 4.0|Arnaud 25|80
Crab_cake_sandwich.jpg|BY 2.0|jeffreyw|2b
(20240728)_Rotterdam_V11_Salmon_&_Crab_Cakes_with_buffalo_sauce.jpg|SA 4.0|Roy Zuo|8f
Vegan_Snickerdoodles.jpg|BY 2.0|Brisbane Falling|21
12-18-2017_Snickerdoodles_(7_of_25).jpg|BY 2.0|Wheeler Cowperthwaite|da
Butter_pecan_cookies.jpg|SA 2.0|Teresa Trimm|f9
Ghiradelli_Chocolate_Chip_Pecan_Cookies_(12997805614).jpg|SA 2.0|Sheila C.|b4
Russian_tea_cakes.jpg|BY 2.0|Maryanne Rodriguez|2d
Russian_teacakes_(8307560889).jpg|BY 2.0|Stacy Spensley|d8
Mashed_Cauliflower-627.jpg|BY 2.0|DC Central Kitchen|e6
Mashed_Parsnip_and_Cauliflower.jpg|SA 2.0|Laurel Fan|18
MOFOGNGOFNOFN.jpg|SA 4.0|Sen166|e0
Chocolate_Zucchini_Loaves_(42134825002).jpg|SA 2.0|daryl_mitchell|6d
Chocolate_Zucchini_Loaf_(16551562412).jpg|SA 2.0|daryl_mitchell|43
Vegan_Lemon_Cornmeal_Pancakes_(4744796520).jpg|SA 2.0|Veganbaking.net|1f
Tapenade_maison.JPG|SA 4.0|Marianne Casamance|9f
White_bean_dip_with_garlic_and_fresh_herbs.jpg|BY 2.0|Keith McDuffee|50
Cheesesteak_(19386149993).jpg|BY 2.0|jeffreyw|34
Cheesesteak_05_14_20.jpg|SA 4.0|17parkc|df
Crab_roll_-_Brighton_Smokehouse_2025-08-09.jpg|CC0|Andy Li|17
Peanut-Butter-Jelly-Sandwich.jpg|PD|Evan-Amos|a8
2020-05-05_00_08_06_Two_slices_of_Sara_Lee_white_whole_grain_bread,_one_covered_with_Welch's_concord_grape_jelly_and_the_other_covered_with_Jif_peanut_butter,_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|06
How_to_cook_green_beans.jpg|SA 4.0|E4024|46
Green_beans_with_olive_oil.jpg|SA 4.0|E4024|4a
Shakshuka6.jpg|BY 2.0|Ran Zwigenberg|82
Fish_and_Chips,_North_Berwick_Harbour,_October_2026.jpg|SA 4.0|BenTanXiaoMing|81
Chicken_enchiladas_at_Frida's_Mexican_Grill_-_May_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|45
Skillet_cornbread_(cropped).jpg|SA 3.0|Zankopedia|7a
Gambas_al_ajillo.jpg|BY 2.0|Javier Lastras|65
Shrimp_and_grits_at_the_Green_Goddess.jpg|BY 2.0|Jason Riedy|5c
Korean.food-Chapchae-01.jpg|SA 2.0|ayustety|e6
Japchaebokkeum_at_Okja_Restaurant,_Milan,_2022.jpg|SA 4.0|Chiyako92|bd
Bibimbap_6.jpg|BY 2.0|Chloe Lim|a1
Lomo-saltado-perudelights.jpg|SA 4.0|WikiHes|ca
Arepas_venezolanas.jpg|SA 4.0|Periodismodepaz|95
Steak_with_Chimichurri_Sauce_(13316517035).jpg|BY 2.0|Dominic Lockyer|f3
Paella_marinera_con_galeras_y_langostinos.jpg|BY 4.0|Juan Emilio Prades Bel|0e
Jerk_chicken_as_served_july_05.jpg|SA 3.0|Wikimedia Commons contributor|16
Ropa_Vieja_-_El_Siboney_Restaurant,_Key_West.jpg|SA 2.0|Haydn Blackey|06
Vietnamese_Pho.jpg|SA 4.0|Nowforever|49
Pho_ga_(noodle_soup_with_chicken),_Hanoi_(6945821707).jpg|BY 2.0|David McKelvey|10
Pho_Bo_by_Banh_&_Mee_in_Kirkgate_Market.jpg|CC0|Andy Li|45
Kao_Rad_Pad_Kra-pao_-_Unithai_2023-07-08.jpg|CC0|Andy Li|48
Bánh_mì.jpg|SA 2.0|Stu Spivack|19
Tom_Yum_mixed_with_clear_soup.jpg|CC0|Boonlert|8a
Tom_kha_gai2.jpg|BY 2.0|lydiajoy1|52
Cashewchickenphoto.jpg|SA 2.0|Simon Law|36
Sweet_and_Sour_Chicken_(28825811693).jpg|BY 2.0|vagueonthehow|4e
Gourmet_coq_au_vin.jpg|BY 2.0|Beck|5a
Pozole,_Mazatlán,_13_de_marzo_de_2023_02.jpg|CC0|El Nuevo Doge|61
Tortilla_Soup.jpg|SA 4.0|Wikiwrimo|9a
Tortilla_soup_(49461127193).jpg|BY 2.0|spurekar|6a
Fish_sinigang.jpg|SA 4.0|Copperhead02|8e
Sinigang_na_Baboy_with_Taro.jpg|SA 4.0|MarvinBikolano|86
The_Best_Sinigang_Cuisine.jpg|SA 4.0|Jessartcam|c3
Goat_caldereta_(Philippines)_02.jpg|CC0|Obsidian Soul|19
Arroz_Caldo,_Grape_Custard,_Fruits,_Virgin_Light.jpg|BY 2.0|George Parilla|6a
Jollof_rice_and_Dodo.jpg|SA 4.0|Skarfmacaronne|01
Fattoush_mixed-salad.jpg|SA 3.0|Arousing Appetites|93
Mujaddara.jpg|SA 3.0|Bazel|c9
ΣΟΥΒΛΑΚΙΑ_ΜΕ_ΨΩΜΙ.jpg|SA 4.0|Volk Number One|66
Avgolemono_-_Sarah_Stierch.jpg|BY 4.0|Missvain|a6
Liat_Portal_for_Foodie_Disorder_-_Homemade_minestrone_soup.jpg|SA 4.0|HaJunkiyada|ff
Risotto_Weihnachten_2020_13.jpg|SA 4.0|Burkhard Mücke|8a
Caprese_salad_in_hk.jpg|SA 4.0|Peachyeung316|e3
Caprese_Salad_and_Hot_Coffee.jpg|SA 4.0|Peachyeung316|93
Tony's_of_North_Beach_-_December_2022_-_Sarah_Stierch_05.jpg|BY 4.0|Missvain|51
Chicken_parmigiana_with_a_side_of_rigatoni_pasta.jpg|SA 4.0|Gatorfan252525|d8
Sauerbraten_with_potato_dumplings.jpg|PD|Jameres|83
Bratwurst_Sauerkraut_Becher_Bräu_Bayreuth.JPG|BY 3.0|Benreis|2f
Saumagen_Sauerkraut_Bratwurst_Homburg.jpg|BY 3.0|Benreis|91
Roulade.JPG|SA 3.0|Benreis|a9
Chicken_Tandoori_01.jpg|SA 4.0|Marajozkee|aa
Tandoori_chicken_Plate.jpg|BY 4.0|Sandhiya Rangasami|7e
Aloo_gobi.jpg|SA 2.0|Wikimedia Commons contributor|c8
Boneless_&_Rice_at_ABC_Kuninkaantie.jpg|SA 4.0|JIP|2f
Yakisoba_-_01.jpg|SA 4.0|Quercus acuta|01
Katsu-curry_002.jpg|CC0|Ocdp|9f
Mid-size_Gyudon_at_Sukiya,_CapitaMall_Taiyanggong_(20201021140649).jpg|SA 4.0|N509FZ|09
Feijoada_à_brasileira_-02.jpg|SA 4.0|Bradleyzm|70
فيجوادا_feijoada.jpg|SA 4.0|إيان|87
Flickr_stuart_spivack_173603796--Macaroni_and_cheese.jpg|SA 2.0|Stuart Spivack|9b
Chili_con_carne_with_pasta.jpg|SA 4.0|JIP|46
Chili_con_carne_(4431800858).jpg|SA 2.0|cyclonebill|29
Chicken_Noodle_Soup_US.jpg|SA 4.0|Nichijyou123|86
Pulled_Pork_Sandwich,_and_Caesar_Salad.jpg|SA 3.0|Michael J. Bennett|91
Okra_Fry.jpg|SA 4.0|Gaurav Dhwaj Khadka|33
Callaloo-GT.jpg|SA 4.0|GeoTrinity (Wikimedia Commons)|2d
Jamaican_rice_and_peas_1.jpg|SA 4.0|Xaymacan|2b
20240815_Falafel_Plate_Restaurant_The_Hummusapiens_Berlin_anagoria.jpg|SA 4.0|Anagoria|6a
Chicken_satay_on_banana_leaf_in_Java.jpg|SA 3.0|Gunawan Kartapranata|cc
Satay_in_Singapore_Airlines.jpg|SA 4.0|Jkr2255|17
Lasagne_-_stonesoup.jpg|BY 2.0|jules / stonesoup|ba
Mushroom_and_Leek_Risotto_(49535206656).jpg|BY 2.0|spurekar|ed
Spaghetti_alla_Carbonara_2.jpg|SA 4.0|Amin|50
Penne_Arrabbiata.jpg|SA 4.0|Petar Milošević|cd
2019-04-13_20_26_51_A_serving_of_eggplant_parmesan_and_spaghetti_at_the_Olive_Garden_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|d7
Caponata_(23791306323).jpg|BY 2.0|Luca Nebuloni|49
A_homemade_rosemary_focaccia_baked_in_the_United_States.jpg|SA 4.0|Gatorfan252525|0b
Arancini_002.jpg|PD|Wikimedia Commons contributor|ee
Capri_Italian_Restaurant_-_June_2022_-_Sarah_Stierch_11.jpg|BY 4.0|Missvain|e1
You've_barely_woken_up_and_@corriemc_already_pulled_this_huevos_rancheros_off_(8399262694).jpg|BY 2.0|Antonio Zugaldia|b4
Chilaquiles_Rojos.JPG|SA 3.0|Carlos t|44
Burrito_mit_Rindsfaschiertem,_Bohnen,_Mais,_Cheddar_und_Tomatensalsa_(IMG_20250120_130003).jpg|SA 4.0|Simon Legner|a9
Buffalo_Nachos_at_Buffalo_Bills_-_Flickr_-_pointnshoot.jpg|BY 2.0|pointnshoot|9f
Tres_leches_cake.jpg|SA 2.0|Wikimedia Commons contributor|ca
Amtrak_Signature_Railroad_French_Toast_and_Orange_Juice_-_2021-11-15_-_Sarah_Stierch_02.jpg|BY 4.0|Missvain|d4
Apple_pie_7.jpg|BY 4.0|Shisma|11
Pumpkin_Pie_Slice_(5076305261).jpg|BY 2.0|TheCulinaryGeek|d2
Pecan_pie,_November_2010.jpg|BY 2.0|Joe Hakim|be
Key_lime_pie_(8156981503).jpg|BY 2.0|Luca Nebuloni|fd
Mondays_at_Il_Forno_-_Cheesecake_with_strawberry_sauce.jpg|BY 2.0|Alex Dugger|9c
Chicken_pot_pie_-_Cambridge,_MA.jpg|CC0|Daderot|bc
Sloppy_Joe_"homemade".jpg|BY 2.0|Buck Blues|90
Buffalo_wings-01.jpg|BY 2.0|Clotee Pridgen Allochuku|51
Boston_Market_BBQ_Ribs_close_up_(27988017902).jpg|SA 2.0|Willis Lam|04
Quail_07_bg_041506.jpg|PD|Jon Sullivan|69
Hash_browns_on_white_plate.jpg|SA 3.0|Jason Zhang|5e
Traditional_Eggs_Benedict.jpg|SA 4.0|Mark Miller|24
Green_Bean_Casserole_Pie_(25949562480).jpg|BY 2.0|Stephanie Clifford|92
Katz's_Deli_-_Lunch.jpg|BY 2.0|Ernesto Andrade|8c
Mmm...meatball_sub_(5183008075).jpg|BY 2.0|jeffreyw|64
Stove_Top_stuffing_-_November_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|4c
Cranberry_sauce_for_roast_turkey.jpg|SA 4.0|Burkhard Mücke|6b
Fried_chicken_(25163375255).jpg|BY 2.0|T.Tseng|d8
Biscuits_and_gravy.jpg|BY 2.0|Dan4th Nicholas|7e
Chicken_and_waffles_with_peaches_and_cream.jpg|BY 2.0|arnold inuyaki|db
Flickr_wordridden_3397801155--Chicken_fried_steak.jpg|BY 2.0|Jessica|fa
ChickenDumplings.jpg|SA 3.0|Jonathunder|c6
Fried_catfish_at_Nubian_Queen_Lolas.jpg|SA 2.0|Kent Wang|a2
Fried_green_tomatoes.jpg|BY 2.0|ninjapoodles|a9
Fried_Green_Tomatoes_with_ranch_dressing.jpg|BY 2.0|City Foodsters|58
Authentic_Gullah_Hoppin_John.jpg|SA 4.0|Jclem4649|79
Peach_cobbler_(cropped).jpg|SA 3.0|Mark Pellegrini|fd
Sweet_potato_pie.jpg|BY 2.0|F_A|82
Shrimp_Po-Boy_from_Two_Jokers_Grill.jpg|BY 2.0|Prince Roy|32
Beignets_at_Pastis_(15057250578).jpg|BY 2.0|Jun Seita|9f
SF_Cioppino_08of9_(8736304814).jpg|BY 2.0|Breville USA|3c
Crêpe_Suzette_au_Citron.jpg|SA 4.0|Antilived|7f
01_Cheese_souffle.jpg|BY 2.0|Ruth Hartnup|ff
Gratin_dauphinois_p1040854.jpg|SA 3.0|David Monniaux|55
Croque-madame_at_cafe_kocsi.jpg|CC0|Kykk wiki|c4
Millats.jpg|SA 4.0|Alixeeeeee|2c
Tarte_Tatin_a_la_Michalak.jpg|SA 4.0|Shani Evenstein|e5
Vichyssoise_-_Citronelle.jpg|SA 2.0|stu_spivack|ec
20250903_Bouillabaisse_in_Khimki_(90108).jpg|BY 4.0|Sergey A.|62
Bangers_and_Mash_at_Murphy's_-_Stierch.jpg|BY 4.0|Missvain|a5
Toad_in_the_hole.jpg|PD|Robert Gibert|01
Full_English_breakfast_at_the_Chalet_Cafe,_Cowfold,_West_Sussex,_England.jpg|SA 4.0|Acabashi|c9
Scotch_Egg_open.JPG|PD|Greystripe|e8
R_Bistro_-_Dessert_-_Oct_2012_-_02.jpg|SA 2.0|Edsel Little|b4
Yorkshire_Pudding.jpg|BY 2.0|stef yau|f9
Cornish_pasty_-_cut.jpeg|SA 3.0|David Johnson|5b
Jamaican_patties_and_redstripe.jpg|SA 2.0|ritcharnd moskow|ef
Arroz-con-Pollo.jpg|SA 2.5|Kobako|39
Tostones_dominicanos.png|SA 4.0|Dreth1|52
Cubano_sandwich_(1).jpg|BY 2.0|jeffreyw|36
Pernil.1.jpg|SA 4.0|Ekem|56
Beef_and_corn_potstickers.jpg|CC0|Fumikas Sagisavas|f9
Wonton_soup_at_65_Huguosi_St_(20211221172925).jpg|SA 4.0|N509FZ|c6
Shanghai_Restaurant_-_August_2019_-_Stierch_02.jpg|BY 4.0|Missvain|da
Century_Egg,_Jellyfish,_Chicken_Congee_-_Wonton_House_Swanston_AUD8.90_(5049732373).jpg|SA 2.0|Alpha|fa
Scallion_bread.jpg|BY 2.0|T.Tseng|84
At_Long_Island_2023_269.jpg|SA 4.0|Mike Peel|88
Char_siu_pieces.jpg|PD|Michael|fa
Lumpia_Shanghai_Meal_(Taichung),_Feb_2025.jpg|SA 4.0|Ralff Nestor Nacor|41
Tinolalunch.jpg|BY 3.0|FoxLad|8e
Sizzling_Sisig_at_La_Herencia_Comida.jpg|SA 4.0|Ymirazudis|ca
Homemade_Flan.jpg|SA 2.5|Cary Bass|43
2015_0718_Käsespätzle_Sölden.jpg|SA 4.0|Takeaway|e2
Apfelstrudel_with_whipped_cream.jpg|SA 4.0|FakirNL|84
Philly_style_pretzel.JPG|CC0|Vinchenzo8|ad
Lebensmittel-SchlesischeWeißwurst1-Asio.jpg|SA 3.0|Asio otus|04
Spanikopita_Greek_dish.jpg|BY 3.0|Tanya Bakogiannis|23
Pastitsio_homemade.jpg|SA 4.0|Sam Bailey|16
Baklava_-_Turkish_special,_80-ply.JPEG|PD|Kultigin|8f
Gemistagreek.jpg|SA 2.0|Alpha|1e
Chicken_biryani_02-06-2015_(India).jpg|SA 4.0|Shivani shipra|b5
Mixed_vegetable_biryani_(side).JPG|SA 3.0|Daniele Pugliesi|0c
Samosa_from_indian_resto_warsaw_poland_IMG_20191001_171954_-_copy.jpg|SA 4.0|Oo91|93
Cheese_naan_and_Garlic_naan.jpg|BY 4.0|ノボホショコロトソ|0a
Okonomiyaki_001.jpg|BY 2.0|ume-y|59
Onigiri_002.jpg|CC0|Ocdp|45
Vegetable_Tempura,_Baton_Rouge,_December_2026.jpg|BY 4.0|Paul Lowry|6c
Chicken_karaage_003.jpg|CC0|Ocdp|e6
Gyoza_no_Antei_-_3.jpg|SA 4.0|Enming Yan|f3
California_Sushi_mit_Kaviar_(26545022496).jpg|BY 2.0|Tim Reckmann|db
Sukiyaki_01.jpg|BY 2.0|ajari|32
202408191835_IMG_1993.jpg|SA 4.0|ウィ貴公子|1d
Korean_Fried_Chicken_-_Eter.jpg|SA 4.0|Francesc Fort|e6
Empanada_-_Stu_Spivack.jpg|SA 2.0|stu_spivack|97
Pupusas_from_Grand_Central_Market_in_downtown_Los_Angeles,_October_2026.jpg|SA 4.0|Superraptor123|73
Ceviche_ecuador.JPG|BY 2.0|Rinaldo Wurglitsch|66
Milanesa.jpg|BY 2.0|Marcelo Teson|0c
Brigadeiro.jpg|SA 2.0|Mayra (Maych)|a4
Imam_bayıldı.jpg|SA 4.0|E4024|4b
Γαρίδες_σαγανάκι_IMG_20230425_212334.jpg|SA 4.0|C messier|7d
Egyptian_food_Koshary.jpg|SA 4.0|Dina Said|e9
كبيبة.jpg|SA 4.0|Fjmustak|f8
Omnia,_Park_Royal,_London_(3434493860).jpg|SA 2.0|Ewan Munro|fa
Kabsa_001.jpg|SA 3.0|Vengolis|de
Bobotie,_South_African_dish.jpg|SA 4.0|Olga Ernst|f1
Durban's_Famous_Mutton_Bunny_Chow.jpg|SA 4.0|Djreddy1985|83
Peri-Peri_Chicken_dish.jpg|SA 4.0|CNEcija12345|a5
Taberna_Che_-_Braves.jpg|SA 4.0|Francesc Fort|8a
Croquetas_de_jamón_-_lacestabar.jpg|BY 2.0|La Cesta Bar Restaurante|2c
Chocolate_con_churros_20180604_094957.jpg|SA 2.0|Jorge Castro Ruso|e3
Salmorejo_served_in_Seville,_Spain.png|CC0|Funknendai|3d
Thai_green_chicken_curry_and_roti.jpg|SA 3.0|Takeaway|e5
Mango_sticy_rice_(3859549574).jpg|BY 2.0|Dennis Wong|5d
Sommerruller_med_rejer_og_svinekød_(5674880455).jpg|SA 2.0|cyclonebill|de
Bun_cha_Hanoi.jpg|SA 4.0|Weetjesman|56
Ca_Phe_Sua_Da.jpg|BY 2.5|Clarin|ec
PenneAllaVodka.jpg|SA 2.0|Joseph O'Connell|82
2020-03-16_10_03_32_A_serving_of_jumbo_stuffed_shells_(made_with_Kraft_Mozzarella_Cheese,_Barilla_Jumbo_Shells,_Prego_Italian_Sauce,_Maggio_Ricotta_Cheese)_in_Ewing_Township,_Mercer_County,_New_Jersey.jpg|SA 4.0|Famartin|ee
Mmm..._Stuffed_manicotti_(6342222276).jpg|BY 2.0|jeffreyw|f5
Classic_Italian_Tiramisu-3_(29989504485).jpg|BY 2.0|Sharon Chen|e7
Panna_Cotta_with_fresh_berries_(detail).jpg|BY 2.0|Kimberly Vardeman|22
Cantuccini.jpg|SA 3.0|Schorle|2b
Vinoteca,_Smithfield,_London_(4485849609).jpg|SA 2.0|Ewan Munro|17
Tamale_pie_close-up_2.jpg|BY 2.0|Michelle Tribe|60
Queso_fundido_con_chorizo_-_Puebla.jpg|SA 4.0|MX|9e
Chile_Relleno_casserole.jpg|SA 4.0|Mint Corn|ba
Flautas_guacamole_tortillas.jpg|PD|Jon Sullivan|8b
Barbacoa_taco_at_Lucha_Sabina_-_July_2022_-_Sarah_Stierch.jpg|BY 4.0|Missvain|01
Carnitas_sope_-_Los_Molcajetes_Bar_&_Grill_(Montecito_Blvd.,_Santa_Rosa)_-_April_2023_-_Sarah_Stierch_01.jpg|BY 4.0|Missvain|af
Corn_dog_001.jpg|CC0|Ocdp|77
Monte_Cristo_Sandwich-1.jpg|SA 3.0|Visitor7|75
Finished_patty_melt,_cut_open.jpg|CC0|Valereee|a6
Mmm..._chili_cheese_sausage_dog_(8075525776).jpg|BY 2.0|jeffreyw|a1
Slider_sandwiches_(1).jpg|BY 2.0|jeffreyw|16
Deviled_eggs_closeup.jpg|SA 2.0|Michele Ursino|3a
Coconut_ambrosia_salad.jpg|SA 2.0|Marshall Astor|8c
Banana_foster_bread_pudding_01.jpg|SA 2.0|star5112|9b
2020-07-22_13_20_45_An_unwrapped_Kellogg's_Original_Rice_Krispies_Treats_in_the_Dulles_section_of_Sterling,_Loudoun_County,_Virginia.jpg|SA 4.0|Famartin|c1
Red_velvet_cake_slice.jpg|BY 2.0|Flickr user ~Twon~|13
Pound_cake_3.jpg|BY 3.0|Douglas Paul Perkins|ac
2-22-2025_Dutch_baby_pancake_(2_of_12).jpg|BY 2.0|Wheeler Cowperthwaite|64
Japanese-style_Strawberry_Shortcake_-_01.jpg|SA 4.0|Quercus acuta|3b
Cherry_pie_with_lattice,_February_2008.jpg|BY 2.0|Benny Mazur|49
Cupcakes,_chocolate_and_strawberry_flavour.jpg|SA 4.0|Marc-Lautenbacher|c6
Vanilla_milkshake_at_Lunchbox_Laboratories.jpg|BY 2.0|jencu|56
Glass_of_eggnog_with_cinnamon_32.jpg|BY 2.0|Wheeler Cowperthwaite|31
Trifle.jpg|PD|Ben|01
Eton_mess_at_Black_Horse_Inn,_Nuthurst_West_Sussex_England_1.jpg|SA 4.0|Acabashi|ae
Banoffeepie.jpg|BY 2.0|Glen MacLarty|ac
Mince_pies_on_a_plate.jpg|BY 3.0|christmasstockimages.com|30
-2017-03-16_Homemade_crumpets,_Trimingham.JPG|SA 4.0|Kolforn|8a
Cullen_Skink.JPG|SA 3.0|Metukkalihis|f6
11-28-2024_Beef_Wellington_-_011.jpg|BY 2.0|Wheeler Cowperthwaite|56
Sweet_Julep's_pralines_on_a_cutting_board.jpg|PD|gren|67
King_Cake_from_Coffee_Science,_New_Orleans,_January_2022_-_01.jpg|SA 4.0|Infrogmation of New Orleans|32
Low_country_boil.jpg|BY 2.0|Joy|56
Shrimp_Remoulade_at_Brigtsen's_Restaurant,_New_Orleans.jpg|SA 2.0|Navin75|bd
Brennan's_Bananas_Foster_-_2011.jpg|BY 2.0|Kimberly Vardeman|33
Johnnycake,_West_Indies_01.jpg|SA 4.0|Dqfn13|d2
Rum_cake.jpg|SA 2.0|Kent Wang|fc
FOOD_Doubles_2.jpg|SA 4.0|Grueslayer|3b
Dhalpuri_roti,_curry_chicken,_aloo_and_channa_from_Hi-Way_Roti_Shop_Nelson_Rd,_Freeport_Trinidad.jpg|BY 3.0|AFRICAN TIGRESS|aa
Red_braised_pork_(20141106191221).JPG|SA 4.0|N509FZ|4e
Ginger_Scallion_Red_Perch_(50-366)_(25058329532).jpg|SA 2.0|Tim Sackton|a1
Twice-cooked_Pork_回锅肉_(1648213963).jpg|SA 2.0|Alpha|61
HK_KT_觀塘_Kwun_Tong_協和街_115_Hip_Wo_Street_shop_佛卡夏餅店_Focaccia_Bakery_bread_December_2021_Px3.jpg|SA 4.0|Nalamszei SKYoza|95
Lamb_shumai_from_Cantonese_restaurant_in_Shenzhen.jpg|SA 4.0|Peachyeung316|07
Fried_Spring_Rolls_(54538849838).jpg|BY 2.0|Choo Yut Shing|83
Crevettes_poivre_et_sel_au_restaurant_le_Mandarin_à_Palaiseau_le_23_mai_2017.jpg|SA 3.0|Lionel Allorge|d0
Pancit_palabok.jpg|BY 2.0|bingbing|9a
Pork_tocino_with_eggs,_rice,_and_atchara_(typical_Filipino_breakfast).jpg|SA 4.0|Obsidian Soul|44
Ube_Turon.jpg|SA 4.0|Lokalpedia|b1
Halo_halo1.jpg|BY 2.0|bingbing|30
Lechon_Kawali_-_BRUHA_2024-05-23.jpg|CC0|Andy Li|28
Champorado.jpg|BY 2.0|Josh James|93
580Pastilas_Tortang_talong_02.jpg|CC0|Judgefloro|bc
Crème_brûlée_at_restaurant_in_Zushi.jpg|CC0|Syced|fc
Madeleines_de_Commercy.jpg|SA 2.5|Bernard Leprêtre|23
Mousse_au_Chocolat_2010_003.JPG|SA 3.0|Bin im Garten|3c
Éclair_au_chocolat_à_Tokyo.jpg|CC0|Syced|f9
Aunt_Linda's_profiteroles_and_chocolate_mousse,_with_chocolate-covered_strawberries.jpg|SA 2.0|Alpha|4b
Steak_frites_at_The_Bar_at_MacArthur_Place_in_Sonoma_-_Sarah_Stierch.jpg|BY 4.0|Missvain|a3
Moules_marinières_à_La_Rose_Blanche_(Bruxelles).jpg|CC0|Benoît Prieur|e0
Sole_meunière_-_Massachusetts.jpg|CC0|Daderot|0d
Pissaladière_02.jpg|SA 4.0|Arnaud 25|a5
Pot-au-feu_SAM_2724.JPG|SA 4.0|Muesse|f0
Gougères_boulangerie.jpg|SA 4.0|Thomon|29
Pig's_ear_(pastry)00.jpg|SA 4.0|Paul venter|da
Curryking-4612.jpg|SA 4.0|Superbass|bb
Jägerschnitzel_mit_Spätzle.jpg|SA 4.0|lieferheld.de|f5
2022-11-13_Königsberger_Klopse_Restaurant_Dicke_Paula_Berlin_anagoria.jpg|BY 3.0|Anagoria|c0
Rote_Grütze,_2018_(02).jpg|SA 4.0|Jocian|b5
Zwiebelkuchen_1.JPG|PD|Biezl|0e
Stollen-Dresdner_Christstollen.jpg|PD|Gürgi|44
Tiropita_Greek_dish.jpg|BY 3.0|Tanya Bakogiannis|8b
2019_Marin_Greek_Festival_-_Sarah_Stierch_11.jpg|BY 4.0|Missvain|fd
Galaktoboureko.jpg|BY 3.0|Badseed|7d
Briam.jpg|SA 4.0|Dianeira|52
Skordalia.jpg|SA 3.0|Amymoni|6a
Kleftiko.JPG|SA 3.0|Lord Mountbatten|49
Kanda_Bhaji.JPG|SA 4.0|Adityakerkar|39
Pakora_(6005558506).jpg|BY 2.0|Upendra Kanda|88
Masala_Dosa_and_Vada.jpg|SA 4.0|Gannu03|a4
Idli_Sambar_Food_by_Ms_Ujwala_Kasambe_DSCN9744_(3).jpg|SA 4.0|Dr. Raju Kasambe|37
Pav_Bhaji_at_Home.JPG|SA 4.0|Nundhaa|06
Aloo_paratha_served_with_daal,_curd_and_achar.jpg|SA 4.0|AjayDas|46
Chapati-1.jpg|CC0|safaritravelplus|91
Two_Gulab_Jamun_in_a_plate_01.jpg|SA 4.0|Suyash.dwivedi|58
Delicious_Gajar_Ka_Halwa.jpg|SA 4.0|Sharvarism|96
Malai_kofta.jpg|SA 4.0|Fatimahope|76
Masala_Dosa_with_Sambar_and_Chutney.jpg|SA 4.0|Vanshiikaa|5d
Upma_South_India.JPG|SA 4.0|Intodustin|09
Madras_chicken_curry_@_New_Delhi_@_Annecy_(31691503017).jpg|BY 2.0|Guilhem Vellut|de
Besan_ke_Ladoo.JPG|SA 4.0|Mdsmds0|8a
Chawanmushi_001.jpg|BY 2.0|Toukou Sousui 淙穂鶫箜|6e
Dorayaki_001_(3).jpg|SA 3.0|Ocdp|9c
Hayashi_rice_in_Kochi_Prefecture_01.jpg|BY 4.0|ノボホショコロトソ|b6
鳥焼き居酒屋_(39394233682).jpg|BY 2.0|極地狐|06
Shabu-shabu_Sapporo.jpg|CC0|漱石の猫|b0
Haemul-pajeon_3.jpg|SA 2.0|bryan...|39
Bossam_and_jokbal.jpg|CC0|Jungyeon Min|92
Budae_jjigae_being_prepared.jpg|SA 2.0|Xiaolongimnida|6f
Jjinmandu_(steamed_dumplings).jpg|SA 2.0 kr|국립국어원|7a
Korean.Banchan-Gyeran.jjim-01.jpg|SA 2.0|stuart_spivack|e9
Cuisine_Perú_Papa_a_la_Huancaína.jpg|SA 3.0|AgainErick|db
Causa_limeña_2023.jpg|PD|GORE Callao|17
Choripán_mariposa.jpg|BY 2.0|David|27
Lima_salchipapas_(cropped).jpg|PD|Jorge G. Mori|32
Bandeja_paisa_del_Chocolos_30062011.jpg|SA 3.0|Dtarazona|41
Pastel_de_choclo.jpg|SA 2.0|Paloma Baytelman|a4
Coxinha_de_Puerto_Iguazú,_Misiones,_Argentina.jpg|BY 3.0|Horacio Cambeiro|b6
Cachapa_Con_Queso_e_Mano.JPG|SA 3.0|jonathan de Almeida|95
Tequeños_vénézuéliens_à_Arepado_(Lyon),_avril_2019_(2).jpg|CC0|Benoît Prieur|4e
Çılbır_with_duck-fat_sautéed_Ramps_(14826584557).jpg|SA 2.0|Premshree Pillai|13
Adana_kebab.jpg|PD|Anatolianpride|55
Vegan_Spinach_Borek_-_Baker_Street_Coffee,_Brighton_2024-01-22.jpg|CC0|Andy Li|f4
MANTI_from_Turkey.jpg|SA 4.0|E4024|42
Μύδια_σαγανάκι_0801.jpg|SA 4.0|C messier|30
Ftayerbelefet.JPG|SA 3.0|Deed89|b7
Sfiha2.jpg|PD|Bazel|d2
Kinafa.jpg|PD|Bazel|34
طبخة_المقلوبة_Maqluba_(cropped).jpg|SA 4.0|Ramadan9044|83
Lavash_bread_Tahdig.png|SA 3.0|MRG90|ba
Chicken_kebab_with_zereshk_polo.jpg|SA 3.0|Ser Amantio di Nicolao|78
Moin_Moin.jpg|SA 3.0|Rka11111|24
AKARA.jpg|SA 4.0|Linason Blessing|3d
Waakye101.jpg|SA 4.0|Xibitgh|94
Puff_Puff_Making_series_6.jpg|SA 4.0|Dappasolomon001|0f
Ugali_Posho.jpg|CC0|safaritravelplus|66
East_African_Vegetable_(Sukuma_wiki).jpg|CC0|Nana Pearls|67
Githeri_Meal.jpg|CC0|safaritravelplus|c6
Pilau,_Samosa,Fried_Mutton_and_Kachumbari_(Mombasa_Island).JPG|SA 4.0|Napendakukula|2b
Malva_pudding_2.jpg|CC0|Valereee|66
Melkterk.jpg|BY 3.0|Rorypaul|48
Tibs_1.jpg|SA 4.0|Sofia.jahn|e9
بسطيلة_د_الدجاج.jpg|SA 4.0|إيان|3c
Princes_hot_chicken.jpg|SA 2.0|Sean Russell|d6
Humming_Bird_-_Sugardough_2025-08-27.jpg|CC0|Andy Li|8b
Buttermilk_Pie.jpg|BY 2.0|Ralph Daily|41
Sweet_Vegan_Corn_Tomatillo_Pudding_(4276798329).jpg|SA 2.0|Veganbaking.net|82
Food_in_Catalonia_06.jpg|SA 4.0|Kritzolina|49
Torrija_con_azúcar.jpg|BY 2.0|Javier Lastras|93
Ració_de_Calamars.jpg|SA 4.0|Francesc Fort|e1
2023_Sałatka_jarzynowa_(1).jpg|SA 4.0|Jacek Halicki|6f
Empanada_gallega_de_caballa_(1944px).jpg|CC0|Yoolian|e1
Polpette_in_umido_con_piselli.JPG|SA 3.0|Commons user|34
Tarta_de_Santiago-2010.jpg|SA 2.0|Manel Zaera|b6
Basque-style_cheesecake_in_Pepito,_Tokyo.jpg|SA 4.0|さえぼー|68
Marmitako.JPG|SA 2.5|Núria Pueyo|1b
Phla_nuea_makhuea_on.jpg|SA 3.0|Takeaway|c5
Khai_Jiao.jpg|BY 4.0|Vee Satayamas|c9
Gai_yang_Khuukam.JPG|SA 3.0|Nissy-KITAQ|4d
Kluai_buat_chi.jpg|SA 4.0|Susan Slater|71
Home-made_Thai_iced_milk_tea.jpg|BY 2.0|Vee Satayamas|7e
Kuai-tiao_rat_na_mu.JPG|SA 3.0|Takeaway|18
Bánh_xèo_with_pork_sausage_and_shrimp_served_with_various_garnishes.jpg|SA 4.0|Ser Amantio di Nicolao|e6
Cơm_tấm_SG_(cơm_sườn)_ng27th9n2020_(2).jpg|CC0|Phương Huy|5e
Cá_kho_cúng_đưa_Tết_2018_(1).jpg|PD|Phương Huy|78
Thịt_kho_hột_vịt.jpg|SA 4.0|Baoothersks|6c
Cha_gio_re.jpg|SA 2.0|Jame Healy|2c
Canh_chua_cá_lóc_ở_Thủy_Trúc_Quán,_đường_Nguyễn_Nhữ_Lãm_(3).jpg|PD|Phương Huy|43
Bun_thit_nuong.jpg|PD|Lưu Ly|47
Bucatini_(amatriciana_rossa).jpg|SA 2.0|stu_spivack|7a
Horchata_(24414538074).jpg|BY 2.0|Abdulla Al Muhairi|da
Tuna_casserole.JPG|SA 3.0|BrokenSphere|92
Crab_fried_rice.jpg|SA 4.0|Suiren2022|3f
Quick_fudge_-_six_squares.jpg|BY 2.0|Simon Cousins|c5
Petit_gâteau_with_vanilla_ice_cream_and_caramel_sauce,_São_Paulo.jpg|CC0|Wilfredor|36
DFC_6146_Grilled_pork_skewers_sizzling_to_perfection_at_a_street_food_stall_in_Klet_Kaeo_Sattahip_-_smoky_savory_bites_straight_off_the_grill.jpg|SA 4.0|PattayaPatrol|e4
Calzone_Tradition_+_poivrons.JPG|SA 3.0|Mario56|5e
Gallo_Pinto.jpg|BY 4.0|Gmasmcal|5a
KOCIS_Korea_Malbok_Samgyetang_03_(9493375058).jpg|SA 2.0|Korea.net|11
Korean_stew-Doenjang_jjigae-01.jpg|SA 2.0|Alpha|b4
Andazi.jpg|SA 3.0|Orrling|99
Glazed-Donut.jpg|PD|Evan-Amos|a5
Hummos_Fatteh.jpg|SA 4.0|رؤى شاهين|c0
Türkisches_Pide_mit_Hackfleisch_(hier_Sojahack_und_Paprika).jpg|SA 4.0|HeftigVegan|d3
Buñuelos_de_bacalao.jpg|SA 4.0|Avicentegil|d0
Mamoul_biscotti_libanesi.jpg|BY 2.0|fugzu|9e
Cannoli_siciliani_(7472226896).jpg|BY 2.0|mat's eye|de
Stracciatella_soup_example.jpg|CC0|Ll1324|38
At_New_York_City_2023_150.jpg|SA 4.0|Photograph by Mike Peel (www.mikepeel.ne|0d
Zeppole_stacked_on_a_plate.jpg|SA 2.0|Luca Sartoni|02
Pasta_Norma_Villa_Principe_di_Belmonte_Ispica_2017.jpg|SA 4.0|Muesse|61
Spaghetti_aglio_e_olio_(La_Mirada_Restaurant_Richardstraße_Berlin).jpg|SA 4.0|IgorCalzone1|82
Dungeness_crab_cake_at_Oso_-_Sarah_Stierch.jpg|BY 4.0|Missvain|a3
French_dip_sandwich_with_pickles_at_Circus_Circus_Reno_in_Reno,_Nevada.jpg|SA 2.0|Sam Craig|3a
Homemade_Cinnamon_rolls_03.jpg|BY 4.0|Pannet|61
Jalapeños_poppers_con_queso.jpg|SA 4.0|Horacio Cambeiro|b6
Shallo's_-_May_2024_-_Sarah_Stierch.jpg|BY 4.0|Missvain|c6
Flickr_pancakejess_677476794--Onion_rings.jpg|BY 2.0|Jess Sawrey|09
Baked_Chicken_à_la_King_Rice.JPG|SA 4.0|Ceeseven|55
Salisbury_steak_with_brown_sauce.jpg|BY 2.0|jeffreyw|67
Angel_food_cake_texture.jpg|SA 2.0|boviate|b2
A_bunch_of_whoopie_pies_(7551871496).jpg|BY 2.0|F_A|df
Vegetarian_s'mores_(3680344160).jpg|SA 2.0|Heather Katsoulis|24
A_funnel_cake_on_a_paper_plate.jpg|BY 2.0|Benny Mazur|d0
Monkey_bread_-_11566214325.jpg|BY 2.0|Mark Bonica|57
Bombe_Alaska_slice,_Shashlik_Restaurant,_Singapore.jpg|SA 4.0|Sgconlaw|28
Sopa_de_lima_yucateca_en_Mercado_Santa_Anita_de_Mérida_03.jpg|SA 4.0|Isaacvp|08
Cochinita_pibil,_Mazatlán,_22_de_marzo_de_2023.jpg|CC0|El Nuevo Doge|91
TostadasTinga.JPG|SA 4.0|AlejandroLinaresGarcia|4d
SALSA_VERDE.jpg|SA 2.5|No machine-readable author provided. JED|99
Esquites_at_Coyoacan_neighborhood_in_Mexico_City.jpg|SA 4.0|Jj saezdeo|24
Capirotada,_Postre.jpg|SA 4.0|Alejandro Lugo|81
Concha_(pan_dulce_mexicano)_02.JPG|SA 4.0|ProtoplasmaKid|bd
Sticky_toffee_pudding,_rum_butterscotch_sauce_and_vanilla_ice_cream_(v)_-_Post_House_Cafe,_Brighton_2024-01-28.jpg|CC0|Andy Li|b3
Victoria_Sponge_Cake.jpg|SA 4.0|Victoria Spongebob|1a
Steak_and_onion_pie.jpg|SA 2.0|Alpha|2e
Treacle_tart_-_Sugardough_2024-07-24.jpg|CC0|Andy Li|b1
Bakewell_Tart_(4202808440).jpg|BY 2.0|Arnold Gatilao|cf
Sausage-rolls.jpg|SA 3.0|Scjessey|86
Spotted_Dick_Wikimeet_London_2005.jpg|SA 2.0|Commons user|89
Commercial_Barmbrack.jpg|SA 4.0|Solo Beckett|78
FrenchToast.JPG|SA 3.0|Jonathunder|42
2019-02-22_Xiaolongbao_in_"Taste_Of_Shanghai"_restaurant,_Sydney,_Australia.jpg|SA 4.0|Maksym Kozlenko|35
Multi-flavor_egg_tarts.jpg|CC0|Fumikas Sagisavas|c8
Lions_head_meatballs_in_brown_sauce.jpg|SA 4.0|Jpatokal|c4
Xiang_Yuan,_New_Southgate,_London_(6946921290).jpg|SA 2.0|Ewan Munro|92
Soy_Sauce_Chicken.jpg|BY 2.0|Dennis Wong|07
Fried_sesame_balls_with_a_sweet_filling_(芝麻煎堆仔)_02.jpg|SA 4.0|Ecritures|29
Laziji_辣子鸡.jpg|CC0|Suginami|cd
Zhajiangmian_20180501.jpg|SA 4.0|Hal_0005|62
Hainanese_chicken_rice.jpg|BY 4.0|Misaochan|d4
Pinakbet.JPG|SA 3.0|BrokenSphere|4b
Menudo_(Philippines)_01.jpg|CC0|Obsidian Soul|07
Pandesal_Bread_Rolls.jpg|SA 4.0|Paul.hawke|c3
Ensaimada_DSCN0885.jpg|SA 2.0|Lisa Stevens|a7
Une_tartiflette_sortie_du_four.jpg|CC0|Benoît Prieur|0d
Two_croissants_on_a_plate_(7326367390).jpg|SA 2.0|Scott Dexter|34
CrepeSuzette_20220507_205653.jpg|SA 4.0|Ka23 13|10
French_macaroons.jpg|CC0|Shisma (talk)|43
Navarin_01.jpg|SA 4.0|Arnaud 25|ae
Choucroute_garnie_servie_au_restaurant_Stam,_à_Lyon_(mars_2023).jpg|SA 4.0|Sebleouf|f9
Galette_bretonne_01.jpg|SA 4.0|Arnaud 25|99
Paris-Brest_IMG_0876.JPG|SA 4.0|Deror_avi|50
Poulet_basquaise_01.jpg|SA 4.0|Arnaud 25|98
Bol_de_aligot..jpg|PD|Slastic|10
Barber_Foods_Chicken_Cordon_Bleu_(26145853992).jpg|SA 2.0|Willis Lam|1b
Maultaschensuppe.jpg|SA 3.0|Commons user|33
Reibekuchen_mit_Apfelmus.jpg|SA 4.0|Martin van Baal|c5
Schupfnudel_gross.jpg|SA 3.0|Kobako|5a
Bienenstich_Kulmbach_Schaller.jpg|SA 4.0|Benreis|d7
Linsensuppe.jpg|SA 4.0|Dr. Bernd Gross|c0
Gulasova_polevka.jpg|SA 4.0|Pastorius|02
Spargel_sauce_hollandaise.jpg|SA 3.0|Elya (talk)|1a
02023_1140_Kohlrouladen_mit_der_geriebenen_Kartoffel.jpg|SA 4.0|Silar|24
Berliner_Pfannkuchen_5.jpg|BY 4.0|Sebastian Koppehel|3a
Streusel_cake.jpg|CC0|Anja Osenberg|c4
Semmelknödel.jpg|SA 2.5|Kobako|b9
Kartoffelsalat.jpg|SA 2.5|Kobako|5e
Safeway_German_Chocolate_Cake_(18715098202).jpg|SA 2.0|Willis Lam|4e
Тюлень_и_тыква_(столовая)_1.jpg|SA 4.0|К.Артём.1|8c
Gurabija_(гурабија,Qurabiya;_Cuisine_of_Serbia).jpg|SA 4.0|Petar Milošević|5d
Melomakarona_(Greek_Xmas_Sweets).jpg|BY 2.0|Alexander Baxevanis|ee
Bougatsa.jpg|SA 2.5|Konstantinos Stampoulis (Geraki)|7a
Gigandes_plaki.jpg|PD|Hevesli|be
Σπανακόρυζο_Spanakorizo_(Las_Siete_Orillas_project)_(2).jpg|SA 4.0|El Mono Español|df
Jalebi_PK013.jpg|SA 4.0|PallaviKhale|55
Kadai_Paneer_(15913018051).jpg|BY 2.0|Yummy O Yummy|48
Chole_Bhature_6.jpg|SA 4.0|Gannu03|7c
Vada_Pav-Indian_street_food.JPG|SA 4.0|Rutvi Mistry|4e
Dhokla_6.jpg|SA 4.0|Yakshitha|68
Poha_(49790895152).jpg|BY 2.0|Ajay Suresh|e5
Puri_bhaji.jpg|SA 4.0|Fatimahope|cc
BHEL_PURI_PUNE_050.jpg|SA 4.0|Manoj2095|ca
Aesthetic_Medu_Vadai.jpg|SA 4.0|Thamizhpparithi Maari|c9
Uttapam_dosa.jpg|SA 4.0|Apoorva lakshmi|c4
Rasa_malai.jpg|SA 4.0|Subhransuphotography|45
Haleem_hyderabadi.jpg|SA 4.0|Chandu7299|31
নিহারী_হালিম.jpg|SA 4.0|Munni Akter Mim|81
North_India_food_(Naan_and_alu_mutter).jpg|SA 2.0|Connie Ma|bc
Chicken_65,_Kerala.jpg|SA 4.0|Vis M|3c
Ven_pongal_with_sambar_and_chutney.jpg|SA 4.0|Shafana jasmine|21
Shahi_Paneer_with_mint.jpg|BY 2.0|Om Yadav|92
Navratan_Korma_(Mughal_Kitchen).JPG|CC0|Miansari66|e2
Takoyaki_is_served;_November_2010.jpg|BY 2.0|gaku.|be
Katsudon_001.jpg|CC0|Ocdp|ad
Zaru_soba_by_spinachdip.jpg|SA 2.0|spinachdip|69
Tofu_and_yasai_agedashi_-_Massachusetts.jpg|CC0|Daderot|b8
Japanese_tonjiru_2014.jpg|SA 4.0|Kentin|52
Oden_(25570126098).jpg|SA 2.0|pelican|da
Matcha_tea_latte_with_rosetta_latte_art.jpg|SA 4.0|Irvan Ary Maulana|1f
Sake_chazuke_by_matsukawa1971.jpg|BY 2.0|matsukawa1971|b0
Kakiage_(mixed_vegetable_and_seafood_tempura)_(22925391864).jpg|SA 2.0|pelican|52
炭火焼き鳥_串かど_新宿本店_IMG_20220502_14.jpg|SA 4.0|経済特区|49
Ebi_Fry_003.jpg|CC0|Ocdp|29
Korokke.jpg|PD|Pieria(Uploader and Photographer)|a9
Hambagu_4.jpg|BY 4.0|Shisma|b3
Taiyaki_005.jpg|CC0|Ocdp|94
Melonpan.jpg|SA 3.0|Sakurai Midori|be
Daifuku_1.jpg|BY 2.5|No machine-readable author provided. Lyz|a5
Jin_Kichi,_Hampstead,_London_(3955079167).jpg|SA 2.0|Ewan Munro|15
Goya_champuru_(5848646244).jpg|SA 2.0|pelican|40
Hiyashi_chuka_002.jpg|CC0|Ocdp|d0
Vegan_Tan_Tan_-_Goemon_Ramen_Bar.jpg|CC0|Andy Li|d6
Souffe_pancakes_(76653).jpg|SA 4.0|Rhododendrites|09
Korean.snacks-Tteokbokki-08.jpg|BY 2.0|by jetalone (flickr)|56
Mul-naengmyeon_1.jpg|BY 2.0|chomjong|be
Korean_stew-Sundubu_jjigae-05.jpg|SA 2.0|by titanium22|33
Samgyeopsal_gui.jpg|SA 4.0|Kgw1226|7e
Jajangmyeon_by_KFoodaddict.jpg|BY 2.0|KFoodaddict|49
Dakgalbi_닭갈비_beeniru.jpg|SA 3.0|Beeniru|21
Korean.cuisine-Yukgaejang-02.jpg|SA 2.0|by avlxyz|7e
Korean.food-Andong-Jjimdakk.jpg|BY 2.0|ebifry|d6
Kongnamul-muchim.jpg|BY 4.0|Dr 방원장|aa
Jjamppong_20241006_001.jpg|SA 4.0|Mobius6|ab
Tteokguk_made_in_2018.jpeg|SA 4.0|아라|c2
Korean_noodles-Bibim_guksu-01.jpg|BY 2.0|Jun|50
Patbingsu_0a.jpg|SA 4.0|CYAN|60
Korean.noodle-Kalguksu-01.jpg|BY 2.0|by jslander|b8
Korean_corn_dog.jpg|SA 4.0|Aerous|eb
Cheesebread.jpg|SA 4.0|Murilo manzini|20
Anticuchos_on_a_skewer,_Raices_Peruvian_Cuisine.jpg|CC0|Ser Amantio di Nicolao|f7
Picarones_Fiesta_Chiclayo.jpg|SA 2.0|Luis Tamayo|d0
Chivito_Uruguayo_casero.jpg|SA 4.0|Diosverde|a1
Farofa_de_cebola.jpg|SA 4.0|Melsj|6e
Vegetarian_casado_at_Restaurante_La_Amistad,_Alajuela.jpg|SA 4.0|Grendelkhan|d0
Baleada_en_Copán.jpg|BY 2.0|Los viajes del Cangrejo|06
Provoleta_argentina.jpg|SA 4.0|Horacio Cambeiro|93
El_tremendo_chilenísimo_COMPLETO.JPG|SA 3.0|Rodolfo Ditzel Lacoa|95
Llapingachos._(40491622163).jpg|BY 2.0|young shanahan|a5
Salteñas_in_Urbarí_-_Santa_Cruz_de_la_Sierra,_Bolivia.jpg|SA 4.0|Ruditaly|f4
Iskender_kebab_on_plate.jpg|SA 2.0|Scott Dexter|c8
Kisir.jpg|SA 3.0|Noumenon|e6
Hünkarbeğendi.jpg|SA 4.0|E4024|e9
Firinda_sütlaç.jpg|SA 3.0|Sandstein|7c
Simit_(rectangular).jpg|SA 4.0|E4024|45
Gözleme.JPG|SA 3.0|Maderibeyza|d0
Cacik-1.jpg|SA 3.0|Rainer Zenz|23
Basboosa.jpg|SA 2.0|stu_spivack|82
Ful_Medames.JPG|CC0|Miansari66|b7
سدر_منسف_02.jpg|SA 4.0|Fjmustak|2c
Chicken_Mandi_Rice_during_Cooking.JPG|CC0|Miansari66|a7
Kabab1.jpg|SA 3.0|User:همان|c0
Making_Tahchin.jpg|SA 4.0|Roozitaa|9c
Ash_reshteh.jpg|SA 4.0|MRG90|cb
Halva_12-2015.jpg|SA 3.0|A.Savin|65
Mutabbel_1.JPG|SA 3.0|Dr. Bernd Gross|20
Red_Kubbeh_soup_with_pita,_pickled_cucumbers_and_hummus.jpg|SA 4.0|Maor X|fa
Mushakhan_Dish.jpg|SA 3.0|Kokaly|cb
Machboos.JPG|CC0|Miansari66|81
Jujeh_Kabob.JPG|SA 4.0|Fl4812a|d0
Mirza-Qasemi_dish.jpg|SA 3.0|Diako1971|2d
Egusi_soup_with_pounded_yam_and_assorted_meats.jpg|SA 4.0|Onyenachi64|3a
Injera_1.jpg|SA 2.0|Edsel Little|44
2018-02-03_Chicken_Piri-Piri,_Albufeira_(1).JPG|SA 4.0|Kolforn (Kolforn)|32
“Kelewele”_in_Ghana.jpg|SA 4.0|Edithobayaa1|5c
Kachumbari.jpg|SA 2.0|Charles Haynes|96
Vetkoek_with_mince-001.jpg|SA 3.0|NJR ZA|cd
Efo_riro.jpg|SA 4.0|Bukky658|6a
Fried_eggs_for_making_a_rolex.jpg|SA 4.0|Ssemmanda will|e0
Smen_msemmen.jpg|SA 3.0|Lucyin|8e
Sfenj_in_Marrakesh_Morocco.jpg|SA 4.0|Jc wik m001|9b
Buttermilk_Chess_Pie,_August_2009.jpg|BY 2.0|Kimberly Vardeman|c2
Succotash_SJTaylor_28Aug2020.jpg|SA 4.0|Ceuthophilus|f6
Préparation_d'une_tarte_à_la_tomate_(06)_-_sortie_du_four.jpg|CC0|Benoît Prieur|81
Praline_Connection_New_Orleans_Sept_2018_Fried_Okra.jpg|SA 4.0|Infrogmation of New Orleans|6b
Country_Captain.jpg|BY 2.0|Dan Costin|46
No_Fuss_Cornbread_Dressing_-_50495415866.jpg|CC0|Alabama Extension|6b
FRIED_PICKLES,_HONEY.jpg|BY 2.0|Belinda Hankins Miller|98
Ajo_blanco_(7310199262).jpg|SA 2.0|cyclonebill|14
"Fideuà",_plato_valenciano.jpg|SA 4.0|Juan Emilio Prades Bel|b1
Escalivada,_verduras_asadas.jpg|BY 4.0|Juan Emilio Prades Bel|45
Pimientos_de_Padron_Valencia_2026.jpg|SA 4.0|Cook And Drink|aa
Leite_frito,_Galicia_(Spain).jpg|BY 2.0|Javier Lastras|fc
Empanadillas.jpg|SA 2.0|Fernand0|92
Rabo_de_toro-Estofado_(01).JPG|SA 3.0|Tamorlan|48
Pollo_al_ajillo_(Panaderas).jpg|SA 3.0|Tamorlan|32
Bocadillo_de_calamares-2009.jpg|BY 3.0|Tamorlan|b0
Natilla,_postre_popular_de_la_gastronomia_española.jpg|SA 4.0|Juan Emilio Prades Bel|e2
ตำไทยไข่เค็ม_ส้มตำ_ตำถาด_Tumtaad_กระบี่_01.jpg|SA 4.0|Togsvfx|1c
Daging_Pad_Kra_Pao.jpg|SA 4.0|Mdsheth1986|f8
Nong's_Khao_Man_Gai,_Portland,_2026.jpg|SA 4.0|Another Believer|1f
JOH_8256_-_Lotus_of_Siam.jpg|SA 2.0|star5112|09
Mi_krop,_Bangkok,_2018-04-12_(2).jpg|CC0|Bitterschoko|bc
Boat_noodles.jpg|SA 2.0|Flickr user Alpha|7c
Thanin_market_tod_man_pla.jpg|SA 3.0|Takeaway|ec
Umm_Ali.JPG|CC0|Miansari66|9c
Sabich.jpg|SA 3.0|Gilabrand|f8
Mud_pie_with_chocolate_drizzle,_June_2009.jpg|SA 2.0|Fumiaki Yoshimatsu|32
Cao_lầu_Hội_An_(2024).jpg|BY 4.0|Chainwit.|4e
Mi_Quang_1A_Danang.jpg|SA 4.0|Jpatokal|df
Bún_riêu_đặc_biệt.jpg|SA 4.0|TarnishedPath|3b
Nem_Nuong_2018-07-29.jpg|CC0|Index Librorum Permissorum|94
Bánh_khọt_trên_khuôn.jpg|SA 2.0|Joshua Rappeneker|ba
Bánh_bao_3.jpg|SA 4.0|Baoothersks|5e
Fried_rice_in_home.jpg|SA 4.0|Peachyeung316|9b
Rau_muống_xào_tỏi.jpg|BY 2.0|Andy Wright|c5
Summer_roll.jpg|BY 2.0|Commons user|03
Nyama_choma_barbeque.jpg|CC0|safaritravelplus|ff
Enfrijoladas_con_queso.jpg|SA 4.0|Dahyana Yasada R. R.|6e
Pierogi_in_Warsaw,_2019.jpg|SA 4.0|Chris Olszewski|49
Bowl_of_borscht,_East_Village,_New_York_City,_October_2025.jpg|SA 4.0|NevinThompson|b0
Chicken_Kiev_Flickr.jpg|BY 2.0|Bev Sykes|48
Блины_на_скатерти.jpg|SA 4.0|Игорь Улитин|a8
Bigos_in_Kraków_(Rynek_Główny).jpg|BY 2.0|Alberto Racatumba|79
Golabki_jacek.jpg|PD|Jacaldinho1|24
Жур.JPG|SA 3.0|Шнапс|87
Pelmeni_at_White_Nights,_Beijing_(20201023131607).jpg|SA 4.0|N509FZ|b6
Soljanka_food_05.jpg|BY 4.0|Pannet|ab
Окрошка_Okroshka_05.jpg|SA 3.0|Nikkolo|3f
Салат_Оливье_03.jpg|SA 4.0|Pannet|89
Syrniki_with_fruits.jpg|SA 4.0|Off-shell|c9
Gâteau_feuilleté_russe_au_miel.jpg|SA 4.0|Ji-Elle|e9
2019-07-17_Khachapuri_(Adjaruli)_served_at_Georgian_Restaurant_in_Kyiv.jpg|SA 4.0|Maksym Kozlenko|dc
Khinkali_-_Batumi.jpg|SA 4.0|Francesc Fort|d5
Polu.jpg|SA 3.0|Mizu basyo at Japanese Wikipedia|8e
Lobio_with_nuts.jpg|BY 3.0|Georgian Recipes at Georgia About|ea
Kharcho_(563504347).jpg|BY 2.0|Eugene Kim|90
Sarmalute_mamaliguta.JPG|SA 2.5|User:Themightyquill|00
Kulesha1.JPG|SA 3.0|Kagor|8d
Pazarski_ćevapi_-_cevapcici_from_Novi_Pazar_(Serbia)_02.jpg|SA 4.0|Miomir Magdevski|cf
Meat_burek_(GAK_bakery,_Belgrade,_Serbia).jpg|SA 4.0|Petar Milošević|8a
Ajvar_(10844189665).jpg|BY 2.0|Ivana Sokolović|bd
Palatschinke.jpg|PD|User:Karl Gruber/Credits|b0
Hungarian_Lángos.jpg|SA 4.0|MichalPL|14
Dobos_cake_(Gerbeaud_Confectionery_Budapest_Hungary).jpg|BY 2.0|Savannah Grandfather|3f
Jahodové_a_broskvové_knedlíky_z_bramborovo_tvarohového_těsta_-_ochutnávka.jpg|SA 4.0|Pohled 111|6e
Svíčková_omáčka_20240818_130114.jpg|CC0|IMG 4512|90
Trdelník_roll.jpg|SA 3.0|Thibault Taillandier|8a
Potato_pancakes.jpg|SA 2.0|Photo made by Daniel Spils and uploaded|2b
2023_Kotlety_mielone.jpg|SA 4.0|Jacek Halicki|04
Gravlax,_Christmas_Eve_dinner_in_Brisbane,_Australia,_2024.jpg|SA 4.0|Chris Olszewski|d8
Janssons_frestelse.jpg|SA 3.0|No machine-readable author provided. And|5f
Smørrebrød_med_tatar_og_hønsesalat_(5485563164).jpg|SA 2.0|cyclonebill|fa
020230716_Frikadelle_mit_Gemüse_und_Kartoffeln.jpg|SA 4.0|Silar|84
Aebelskivers_in_New_Orleans.jpg|BY 2.0|edenpictures|d2
Dessert_Lefse.jpeg|BY 3.0|AndrewHorne|78
Karjalanpiirakka.png|SA 4.0|Tiia Monto|25
Cinnamon_roll_in_Stockholm.jpg|SA 4.0|Kritzolina|ad
Swedish_semla_on_a_plate_in_Tuntorp.jpg|SA 4.0|W.carter|78
Andersens_Pea_Soup.jpg|SA 4.0|Eric Polk|d3
Lohikeitto.jpg|SA 3.0|Tuijasal|b7
Risalamande,_a_Danish_Christmas_dessert.jpg|SA 4.0|Lorie Shaull|d9
Boerenkool_stamppot.jpg|SA 3.0|M.Minderhoud|50
Bitterballen_with_Dijon_mustard_-_Taproom_‘t_Blauwe_Theehuis_2024-11-26.jpg|CC0|Andy Li|84
Poffertjes-Melkhuis_(cropped).jpg|SA 4.0|Illustratedjc|6f
Stroopwafels_01.jpg|SA 3.0|Takeaway|9a
Waterzooi_(Fastaff).jpg|SA 3.0|Tamorlan|35
Carbonade_flamande_2.jpg|SA 4.0|Arnaud 25|43
Gaufre_de_Liège.001_-_Brussel.jpg|SA 4.0|Fernando Losada Rodríguez|d4
Swiss_cheese_fondue.JPG|CC0|Brücke-Osteuropa|6a
Zürcher_Geschnetzeltes_at_Zur_rote_Buech.jpg|SA 3.0|Jpatokal|ca
Wiener-Schnitzel02.jpg|SA 2.5|Kobako|ae
Tafelspitz.jpg|SA 2.5|RobertK|d7
Sachertorte-HotelSacher-2008.jpg|BY 2.0|mpellegr|75
Caldo_verde_(33228722492).jpg|BY 2.0|Pasquale Paolo Cardo|3a
Bacalhau_a_Bras.jpg|SA 3.0|Fpenteado at en.wikipedia|39
FrancesinhaNoPorto.jpg|SA 4.0|DgOlsen|33
Pastel_de_nata_septembre_2015.jpg|SA 3.0|Photo Claude TRUONG-NGOC|9c
Bifana_on_a_plate.jpg|SA 3.0|Alberto González|37
Arroz_de_marisco_in_Lisbon.jpg|SA 4.0|Kritzolina|19
Porto_L1180937_(24582482534).jpg|SA 2.0|tak.wing|36
Ameijoas_à_bulhão_Pato.jpg|SA 2.0|Mariana Aurelio|57
Matzo_Ball_Soup_-_If_the_soup_weren't_surrounding_it,_this_matzo_ball_would_float_away_(9382466258).jpg|BY 2.0|City Foodsters|e9
00_Potato_Latkes.jpg|BY 2.0|Mark Mitchell|55
Challah_Bread_Six_Braid_1.JPG|BY 3.0|Aviv Hod|09
Blackberry_Rugelach_(cropped).jpg|SA 2.0|Stu Spivack|a8
Kugel.jpg|SA 2.0|Stuart Spivack|9a
New_York_City_day_trip,_Dec_6,_2008_(3089399591)_(cropped).jpg|BY 2.0|Jazz Guy|37
Chocolate_Babka_-_31706252800.jpg|BY 2.0|Joy|f0
Bagel,_lox,_cream_cheese_and_Lox_collar_(24536458773).jpg|BY 2.0|T.Tseng|13
Hamantaschen,_strawberry.jpg|CC0|Eden Aviv|ef
Classic_Hanukkah_sufganiyot.JPG|CC0|Noam Furer|c3
Charoset&ingredients.jpg|BY 2.5|Yoninah|ce
Sweet_Potato_Pear_Tzimmes_(140491615).jpeg|BY 3.0|J Doll|55
Nasi_Goreng_Kampung.jpg|SA 4.0|Supardisahabu|46
Lamb_rendang.jpg|SA 2.0|Commons user|13
Gado_Gado_PTG_Gourmet_IITMandi_Nov17_D72_3256.jpg|SA 4.0|Timothy A. Gonsalves|e7
Thai_laksa_dish_at_Yim_Thai_Yeronga,_Queensland.jpg|SA 4.0|Chris Olszewski|31
Roti_canai_with_sauce.JPG|SA 3.0|BrokenSphere|4a
Nasi_Lemak,_Mamak,_Sydney.jpg|SA 3.0|Mw12310|62
Char_kway_teow_(kuetiau_goreng)_of_Dann_Char_Kuey_Teow_at_Permatang_Tok_Jaya,_SPU_20240915_183329.jpg|CC0|Wiki Farazi|c3
Chilli_crab-01.jpg|SA 2.0|Dekcuf|5e
Song_Fa_Bak_Kut_Teh,_New_Bridge_Rd,_Singapore_(2023)_06.jpg|BY 4.0|Chainwit.|fb
Mi_Goreng_GM.jpg|SA 3.0|Gunawan Kartapranata|f0
Soto_Ayam_home-made.JPG|SA 3.0|Gunawan Kartapranata|69
Ayam_penyet.JPG|SA 3.0|D.W. Fisher-Freberg|57
Pisang_Goreng.jpg|SA 4.0|Supardisahabu|0f
Kaya_toast_on_a_plate.jpg|SA 4.0|Pinklily08|ab
MartabakTelur.JPG|SA 3.0|Sakurai Midori|a2
Bakso_Indonesian_Meatball_Soup_from_Solo.jpg|CC0|Bajinra|6e
Fish_Amok_with_Rice.jpg|CC0|sharonang|2c
Lok_lak_at_Khmer_Cuisine_(2).jpg|SA 4.0|Turaids|36
IMG_Mohinga.JPG|SA 3.0|Wagaung|4e
Vegetable_Momos_-_Yak_Yeti_Yak_2025-07-23.jpg|CC0|Andy Li|52
Nepali_dal-bhat-tarkari.jpg|SA 4.0|Subhashish Panigrahi|60
Kottu_Roti_(mit_Meeresfrüchten).jpg|SA 4.0|Dankesie|fa
Sri_Lanka-Egg_hoppers.jpg|SA 3.0|Ji-Elle|b4
Pavlova_dessert.JPG|PD|Hazel Fowler|67
NZ_Lamington.jpg|PD|Spacekadet at English Wikipedia|23
Maple_whiskey_butter_tart_(6737833361).jpg|SA 2.0|Jen Arrr|6b
Poutine_from_Windsor,_ON.jpg|CC0|Antonydstevens|9c
Tourtière_gâteau_2.JPG|SA 3.0|Jibi44|f4
Nanaimo_Bars_-_flash.jpg|BY 2.0|Sheri Terris|eb
Tamales_out_of_the_back_of_a_car,_Shady_Hills,_Florida.jpg|BY 2.0|Richard Elzey|04
Mooncake.jpg|SA 3.0|Lybil BER|98
Crispy_Pata_at_La_Herencia_Comida.jpg|SA 4.0|Ymirazudis|76
Puto_Philippines_47.jpg|SA 4.0|Zarate123|b2
Two_rectangular_financiers.jpg|SA 3.0|Kikaineko|c5
Far_breton_03.jpg|SA 4.0|Arnaud 25|2f
Ujuvad_saarekesed.jpg|BY 2.0|Juhan Harm.|3d
Gâteau_basque_02.jpg|SA 4.0|Arnaud 25|ee
Cannele_(12559).jpg|SA 4.0|Rhododendrites|1a
Labskaus,_Binz_auf_Rügen.jpg|SA 4.0|Fino Munich|c3
Torte_Donauwelle.jpg|SA 4.0|Burkhard Mücke|86
Tacu_Tacu.jpg|SA 2.0|Suedehead|94
Dulce_de_leche_pot.jpg|SA 2.0|Kim Love|8a
Acılı_Ezme.jpg|SA 4.0|Garrett Ziegler|fa
Köfte-patates.jpg|SA 4.0|E4024|a0
Toum_(Lebanese_Garlic_Sauce).JPG|CC0|Miansari66|bf
Koeksisters.JPG|SA 3.0|User DO'Neil on en.wikipedia|88
Matoke_and_Chicken.jpg|SA 4.0|Krugen|e2
BBQ_brochettes_malgré_la_pluie.jpg|CC0|Benoît Prieur|3e
Funeralpotatoesdish.JPG|PD|GreenGlass1972|52
Bánh_cuốn_Thanh_Trì.jpg|PD|Casablanca1911 at vi.wikipedia|b2
Nồi_cháo_gà_ta_hầm_sâm_nhà_mình_ng7th11n2020_(1).jpg|SA 4.0|Phương Huy|7f
Sinh_tố_bơ.jpg|PD|Hoangkid (thảo luận)|a5
Farinata_and_Focaccia.jpg|SA 2.0|Girlie and Mr. Pants|7c
Eggplant_rollatini_(43178430021).jpg|BY 2.0|Joey Doll|b4
Clams_casino.jpg|BY 2.0|Photo by SheriW|0b
Crostata_alla_confettura_di_ciliegie.jpg|BY 2.0|fugzu|34
Pizzelle_in_a_loose_stack,_April_2010.jpg|BY 2.0|Steve Snodgrass|82
Amaretti_gobeirne.JPG|SA 3.0|Photograph by Greg O'Beirne|27
Tortellini_in_brodo_-_Bologna.jpg|SA 4.0|Desyman|c0
Risotto_alla_Milanese.JPG|SA 3.0|Number55|83
Seafood_Risotto.jpg|SA 4.0|Ceeseven|b1
Piadina_Sandwich_Breakfast_with_Salad_and_Tomatoes.jpg|CC0|Cristian Ungureanu|80
Bowl_of_Pigs_in_a_Blanket.jpg|CC0|Johnson524|cc
Twice_baked_potato.JPG|SA 3.0|Mark James Miller|9b
Honey-glazed_ham_on_cutting_board.jpg|SA 2.0|Rerun van Pelt|1e
Loco_moco_001.jpg|CC0|Ocdp|b4
Spam_musubi_001.jpg|CC0|Ocdp|fe
Açaí_bowl.jpg|SA 4.0|Oleg Yunakov|51
2026-06-29_09_12_31_Buttercream-frosted_sugar_cookies_in_Westampton_Township,_Burlington_County,_New_Jersey.jpg|SA 4.0|Famartin|21
Congealed_salad_cranberry.jpg|SA 3.0|Shadle|5c
Coconut_cream_pie_(4345671678).jpg|BY 2.0|Stacy Spensley|72
Frank_Fat's_banana_cream_pie.jpg|SA 3.0|Cullen328|64
Bread_Fairy_-_Lemon_Meringue_Pie_24.jpg|BY 2.0|claralieu|71
Slice_of_Boston_Cream_Pie_(30406097262).jpg|SA 2.0|Willis Lam|3b
Pineapple_Upside-Down_Cake_(8442873817).jpg|BY 2.0|Neil Conway|07
Popovers_(5479082587).jpg|BY 2.0|Karen and Brad Emerson|c9
Chipwich_ice_cream_sandwich.jpg|SA 4.0|Crave Better Foods, LLC, copyright owner|2d
Lyon_7e_-_Restaurant_Veronatuti_-_Orecchiette_con_le_cime_di_rapa_(plat_originaire_des_Pouilles).jpg|CC0|Romainbehar|6d
Pappardelle_with_beef_cheek_ragu_at_Osteria_Epoca_Restaurant,_Yeronga,_Queensland,_2022.jpg|SA 4.0|Kgbo|c6
Rigatoni_Alla_Gricia_5.jpg|BY 2.0|Key West Wedding Photography|94
Semifreddo_nocciola.jpg|SA 4.0|Daniele2399|b2
Thukpa,_Manali,_Himachal_Pradesh.JPG|SA 4.0|Amanbedi1|41
Sel_Roti_Nepal.jpg|SA 4.0|Janak Bhatta|e8
Meat_Chatamari.jpg|SA 4.0|Raunak Maskay|e9
Sri_lankan_chicken_curry.jpg|SA 4.0|Swarnamala Priyadarshani|55
Kiribath_(milk_rice).jpg|SA 4.0|AntanO|17
Chhwela.jpg|SA 4.0|Rajivkilanashrestha|67
BEETROOT_THORAN.JPG|SA 4.0|Sanjoykanneth|8d
Chicken_Parmigiana,_Bar_Apothecary,_2026_(02).jpg|SA 4.0|Bahnfrend|2f
Steak_and_cheese_pie_-_Napier,_New_Zealand.jpg|CC0|Daderot|1a
Wattleseed_Damper_(cropped).jpg|SA 4.0|Finbar.concaig|0f
Bagels-Montreal-REAL.jpg|PD|Garyperlman at English Wikipedia|8c
Pumpkin_Potato_Soup_(8399852127).jpg|SA 2.0|Cajsa Lilliehook from Portland|60
Pouding_Chômeur.png|CC0|TomMimo|c8
Largs_Bay_Kiosk_20251205-142102.jpg|CC0|RegionVisitor90|80
Zucchini_slice_(cropped).jpg|SA 4.0|Finbar.concaig|86
Hedgehog_Slice_20240730-135857.jpg|CC0|RegionVisitor90|eb
Bannock_3.JPG|CC0|Skorp|d9
2015_0330_Hutspot_karbonade.jpg|SA 4.0|Takeaway|2d
Moules_frites_wth_rose_and_pastis.JPG|PD|LittleGun|56
Gaufre_de_Brussel.001_-_Brussel.jpg|SA 4.0|Fernando Losada Rodríguez|9c
Oliebollen_food.jpg|PD|Steven Lek|c6
Apple_pie_36.jpg|BY 4.0|Shisma|b6
2021-10-13-Kibbeling-4943.jpg|SA 4.0|Superbass|88
Boterkoek.JPG|SA 3.0|JZ85|14
Uitsmijter_ham_kaas.jpg|SA 4.0|Weetjesman|b5
Cod_and_stoemp.jpg|SA 2.0|Simon Aughton|23
Tomate-crevettes.jpg|SA 4.0|Ibu|00
Hachee_1.jpeg|SA 2.0|FotoosVanRobin from Netherlands|d0
Boulets_à_la_liégeoise_2.jpg|SA 3.0|Marianne Casamance|e0
Zürcher_Geschnetzeltes_with_Rösti.jpg|SA 4.0|Armineaghayan|6e
Älplermagronen,_2010.jpg|SA 2.0|Katrin Gilger|a2
Backhendl_2.JPG|CC0|Brücke-Osteuropa|1e
Butterzopf.jpg|SA 3.0|User:Voyager|2b
Vanillekipferl_WMAT2017_02.jpg|SA 4.0|Weihnachtskekserl|aa
Quarkstrudel_02.jpg|SA 3.0 de|Schwäbin|69
Tiroler_Gröstl_Furtschaglhaus_2.jpg|SA 4.0|Benreis|0c
Kaspressknoedelsuppe.JPG|SA 3.0|SlartibErtfass der bertige|7c
Café_Sperl_08.jpg|SA 4.0|Geolina163|c7
Engadiner_Nusstorte2.jpg|BY 3.0|Alexander Klink|c3
Germknödel_Berggasthof_Lusen.jpg|SA 4.0|Benreis|84
Bacalhau_com_natas.jpg|CC0|Fpenteado|d5
Carne_de_porco_à_Alentejana.jpg|BY 2.0|Rui Ornelas|b8
Croquetes_de_Bacallar_-_La_Forca.jpg|SA 4.0|Francesc Fort|0a
Caldeirada_de_raia.jpg|PD|P. Lameiro|1c
Açorda_à_Alentejana.jpg|SA 2.0|Filipe Fortes|23
Queijada_e_bica,_La_Vie,_Funchal,_Madeira_-_IMG_20190530_180417.jpg|SA 4.0|Paulo SP/ Wikimedia|84
Risole2.jpg|PD|a Wikimedia Commons user|a2
Migas-alentejanas-ricardo.jpg|BY 2.0|ricardo from London|2e
Mozaik_pasta_2022.jpg|SA 4.0|Basak|62
Peixinhos_da_Horta,_Adega_Ribatejana,_Golegã_02.jpg|SA 4.0|GualdimG|3b
Bolo_do_caco_acabadinhos_de_cozer.jpg|SA 4.0|Ana Cake Design|17
Tray_of_slow-cooked_brisket_made_for_Passover.jpg|SA 4.0|Gatorfan252525|aa
Knishes_with_nigella_seed.jpg|SA 4.0|Newmila|33
Cholent_with_egg.jpg|SA 4.0|Newmila|d5
Gefilte_fish_topped_with_slices_of_carrot.jpg|SA 4.0|Mushki Brichta|05
Kreplach_soup_2.jpg|SA 2.0|Edsel Little|d8
Coconut_Macaroons_(5940136052).jpg|BY 2.0|NGI197|59
Matzah_brei_serving.jpg|SA 3.0|Yoninah|2c
Salad.jpg|BY 2.5|Gila Brand|04
Black_and_white_cookie_from_Trader_Joe's_01.jpg|BY 4.0|Mattsjc|1b
Pyttipanna.JPG|SA 3.0|Skivsamlare|91
Stor_räksmörgås_på_Mössebergsgården_2591.jpg|SA 3.0|Gunnar Creutz|aa
Får_i_kål.jpg|BY 3.0|Jarvin|40
Raggmunk_.jpg|SA 3.0|Traveler100|c4
Stegt_flæsk_med_persillesovs_2.jpg|BY 3.0|Nillerdk|c5
Kladdkaka-med-vispgradde.jpg|BY 2.0|Andreas Ivarsson|99
Princess_Cake.jpg|SA 4.0|Jin Zan|c6
Rote_Grütze_mit_Sahne-3.jpg|BY 2.0|Like_the_Grand_Canyon from Bochum|7f
Plokkfiskur.jpg|SA 4.0|Jasnaah|e3
Meat_soup.JPG|PD|SeppVei|25
Hassel_Back_Spuds-3.jpg|BY 2.0|jules|31
02_Chokladbollar.jpg|SA 2.0|Arild|34
Macaroni_casserole_straight_from_the_container.jpg|SA 4.0|JIP|fc
Brunede_kartofler,_2011_(02_retuschiert).jpg|SA 2.0|Comrade King (Jens Rost)|3a
Nasi_Kuning_Ibu_Sulastri.jpg|SA 3.0|Gunawan Kartapranata|5d
Popiah_2.jpg|SA 3.0|ProjectManhattan|78
Rojak_Buah_Sarawak.jpg|SA 4.0|CherylGarnet|43
Kalalapun_001.jpg|SA 4.0|Tim WikiPuluran - WikiBanua|21
Opor_Ayam_2.jpg|SA 4.0|Pitchrigi|5b
Sayur_lodeh,_nasi_impit_dengan_sambal_bilis.jpg|SA 4.0|Anarohana70|d8
IMG_Shanhkaukswè.JPG|SA 3.0|Photographer User:Wagaung.|3f
Singapore_style_Hokkien_mee.jpg|SA 4.0|Jpatokal|61
Perkedel_kentang_tanpa_daging.JPG|BY 3.0|Midori|b3
Cereal_prawns.jpg|SA 4.0|Zheng Zhou|ef
Bubur_Ayam_Cianjur_style.jpg|SA 4.0|Afrogindahood|4d
Slow_Cooker_Oxtail_Stew_with_Mashed_Potatoes_and_Brussels_Sprouts_-_7_4_2019_(47562493681).jpg|BY 2.0|CharmaineZoe's Marvelous Melange from England|59
Vaca_frita_at_cuba_nyc.jpg|BY 2.0|Anthony Quintano|af
MyPlate_gov_Cultural_Food_(20241025-USDA-FNS-UNK-0063).jpg|PD|USDAgov|af
Bergeron's_Boudin_and_Cajun_Meats_of_Shreveport_-_Boudin_Balls.jpg|BY 2.0|Shreveport-Bossier Convention and Tourist Bureau|f3
Biáng_Biáng_Miàn_noodles_with_its_Hanzi.jpg|BY 4.0|田纳西的雨|35
Shengjian_Mantou_on_a_Pan.jpg|SA 2.0|Luca Mascaro|ba
Jianbing_Unwrapped.jpg|SA 4.0|Haha169|4f
Majiang_liangpi.jpg|BY 4.0|Kent Wang|d8
Bistek_Tagalog-02.jpg|BY 2.0|Arnold Gatilao|cd
Pollo_en_mole_-_Mayo_2019.jpg|SA 4.0|MX|13
GORDITA.jpg|SA 2.5|JEDIKNIGHT1970|15
Huarache_de_queso.jpg|SA 4.0|Dahyana Yasada R. R.|97
Chiles_en_Nogada_estilo_Orizaba_01.jpg|SA 4.0|Isaacvp|88
La_Playa_-_November_2022_-_Sarah_Stierch_04.jpg|BY 4.0|Missvain|f1
Tlayuda_con_tasajo_y_chorizo.jpg|SA 4.0|WeltKonnte|89
Paneer_Butter_Masala_(2026).jpg|SA 4.0|Gpkp|83
Barfi-Diwali_sweet.jpg|SA 4.0|Afsana Samad|72
Kitsune_udon_in_Narita_Airport.jpg|SA 3.0|ノボホショコロトソ|32
Mitarashi_dango_001.jpg|CC0|Ocdp|06
Galbitang_갈비탕_beeniru.jpg|SA 3.0|Beeniru|a4
Hobakjeon_(aehobak_jeon).jpg|SA 4.0|Ityoppyawit|d1
Dubu-jorim.jpg|BY 4.0|세미짱|8c
Blanquette_de_veau_à_l'ancienne_04.jpg|SA 4.0|Arnaud 25|c3
Mille-feuille_20100916.jpg|SA 3.0|Georges Seguin (Okki)|6b
Tarte_au_Citron...mmmmmm.jpg|BY 2.0|Neil Piddock|ce
Kouign_Amann_sold_in_Tokyo_bakery.jpg|CC0|Syced|16
Hachis_parmentier_01.jpg|SA 4.0|Bycro|5b
Panettone_-_Nicolettone_2017_-_IMG_7085_(31752542285).jpg|BY 2.0|N i c o l a from Fiumicino (Rome), Italy|e6
Supplì_al_telefono.jpg|BY 2.0|Krista|bb
Arroz_negro_con_tinta_de_calamar_y_langostinos_en_paellera.jpg|SA 4.0|JArribasphoto|77
Verduras_del_cocido_madrileño.jpg|BY 2.0|Javier Lastras from España/Spain|5e
Fabada_con_compangu.jpg|SA 4.0|Amasuela, Luis Lafuente Agudín|5d
Pisto.jpg|SA 2.0|Boca Dorada|93
Roscón_de_Reyes_Magos.jpg|BY 4.0|Juan Emilio Prades Bel|18
Couscous_Royal_Marocain.JPG|SA 4.0|moncif ait ahmed|bf
Brik_photo_2_بريك.jpg|SA 4.0|Sami Mlouhi|6e
Indian_Samosa_by_clumsy_home_chef.jpg|SA 4.0|ClumsyHomeChef|ff
Fish_Pie.jpg|SA 3.0|Atelier Joly|6b
Home-made_Hot-Crossed-Buns.jpg|BY 4.0|Kmtextor|2f
Eccles_cake.jpg|SA 3.0|Sean Whitton (User:Xyrael)|5a
Welsh_cakes_(8772947062).jpg|SA 2.0|James Petts from London, England|31
Pabellón_Criollo.jpg|PD|Seamar31 at English Wikipedia|80
Alfajorartes.JPG|SA 3.0|קרלוס הגדול|ac
Humitas_turcas.jpg|SA 4.0|E4024|54
Quindim_-_San_Miguel-_2011.JPG|BY 3.0|Tamorlan|fd
Acarajé_2.jpg|SA 4.0|Melsj|39
Sopaipillas_made_in_Ankara.jpg|SA 4.0|E4024|79
CALDILLO_DE_CONGRIO.JPG|SA 4.0|LEALARANDA|f4
Tcheurek_arménien_-_détail.jpg|CC0|Combrian|66
Пирожки_02.jpg|SA 4.0|Pannet|5b
Салат_Сельдь_под_Шубой_01.jpg|SA 4.0|Pannet|7b
Cepelinai_2,_Vilnius,_Lithuania_-_Diliff.jpg|SA 3.0|Diliff|81
Šaltibarščiai_išsinešimui-Lithuania.JPG|SA 4.0|Bearas|86
Balatoni_halászlé_094_(4375940169).jpg|SA 2.0|János Korom Dr. from Wien, Austria|52
Zacuscă_bgiu.jpg|SA 3.0|Bogdan|6e
Mititei_or_mici.jpg|SA 4.0|Marcmiquel|d1
Papanași.jpg|BY 4.0|Josep Renalias Lohen11|6d
Bryndzové_halušky_so_slaninou.jpg|CC0|Gregory finster|ad
2023_Sernik_polski_(1).jpg|SA 4.0|Jacek Halicki|f2
Chopska.jpg|CC0|Popo le Chien|09
Вкусна_домашна_баница.JPG|SA 3.0|Sheku80|5d
Bulgarian_dish_01.jpg|SA 4.0|Kritzolina|bf
Satsivi_-_Batumi_València.jpg|SA 4.0|Francesc Fort|4d
Lagman_avec_salade_et_chou_fermenté,_restaurant_Boukhara,_Lyon_(2021).jpg|SA 4.0|Sebleouf|30
Chebureki_at_Pushkin_Literature_Restaurant,_Zhong_Guan_Cun_No.1_(20210714185521).jpg|SA 4.0|N509FZ|85
Singer_Café_-_Pierogi_IMG_3425.JPG|SA 3.0|Deror_avi|1c
Traditional_Viet_Pork_Sausage_Bánh_Mì,_Bánh_Mì_Bánh_Mì_Westfield_Carousel,_2026_(01).jpg|SA 4.0|Bahnfrend|d8
Bo_Kho_(cropped).jpg|BY 2.0|Jason Hutchens|48
Korean.food-Galbi-03.jpg|SA 2.0|ayustety (a flickr user)|46
Crab_Rangoon_appetizer,_Hong_Kong_Inn,_Springfield,_Missouri.jpg|SA 4.0|Ser Amantio di Nicolao|ba
Kashk_e_Baademjaan.jpg|SA 4.0|Sina Salimi|10
Aloo_Tikki_served_with_chutneys.jpg|SA 2.0|Raveesh Vyas|d1
Pani_Puri_Food_by_Ms_Ujwala_Kasambe_DSCN1250_(1).jpg|SA 4.0|Dr. Raju Kasambe|a9
Misal_Pav_from_Maharashtra.JPG|SA 4.0|Dheerajk88|94
Kadhi_Pakora.jpg|SA 4.0|Ams4wiki|67
Bisi_Bele_Bath_(South_Indian_kichdi).JPG|SA 4.0|Munegowda K C|af
Chettinad_Chicken_Fry-Home-AndhraPradesh-005.jpg|SA 4.0|M N Swarna|db
Kheer.jpg|SA 2.0|stu spivack|46
Kulfi_de_pistatxo.jpg|SA 4.0|Francesc Fort|33
Seekh_Kabab_2.JPG|CC0|Miansari66|32
Tilapia_macher_jhol-MB26.jpg|SA 4.0|Rajeeb Dutta|f5
Tonkotsu_Ramen_-_Goemon_Ramen_Bar_2023-06-06.jpg|CC0|Andy Li|b8
Kantofu_Inarizushi.jpg|SA 3.0|Ocdp|08
KushikatsuDaruma01.jpg|SA 3.0|Aiko99ann|f4
Shiruko(Zenzai)6.jpg|SA 3.0|Tomomarusan|46
Kinpira_gobou.jpg|BY 4.0|ノボホショコロトソ|54
Deulkkae-beoseot-sujebi.jpg|BY 4.0|Dr 방원장|8b
Korean.food-Gamjatang-01.jpg|BY 2.0|comicpie (a flickr user)|7e
Chicken_Cutlet_001.jpg|CC0|Ocdp|d1
3_Zuppa_inglese.jpg|SA 4.0|Lungoleno|6d
Torta_caprese_Naples.jpg|SA 4.0|Superchilum|47
Cannelloni_ready_to_eat_(504724484).jpg|BY 2.0|Francis Bijl from Groningen, Netherlands|8f
Empanadas_Chilenas.jpg|SA 4.0|Pia.Belenn|59
Miquiztlaxcalli.JPG|PD|Fluence|02
Bara_Brith.jpg|PD|Matthew R Dunn|32
Cawl_in_bowl.jpg|SA 4.0|Serenpop|71
Bread_and_butter_pudding.jpg|SA 4.0|NemesisAT|ae
British_apple_crumble_04.jpg|BY 4.0|Jonathan Harker|f2
Apple_cake.JPG|SA 3.0|Quasipodo|ee
Phở_bò_(39425047901).jpg|BY 2.0|Vinnie Cartabiano|38
Baingan_Ka_Bharta.JPG|SA 4.0|Zeel Patel|3a
Rajma_Chawal_from_India(1).jpg|SA 4.0|Barthateslisa|0f
Korean.food-Kimchijeon-02.jpg|SA 2.0|stuart_spivack|b8
Festival_(food)01.jpg|SA 4.0|EAT&ART TARO|fd
MISC_Bake_&_Shark.jpg|SA 4.0|Grueslayer|e1
Alcapurrias-many.jpg|BY 2.0|Dave Cook|c3
Koukouvagia.jpg|SA 3.0|Frente|95
Bifteki_mit_frittierten_Kartoffeln_und_Tsatsiki_(IMG_20250217_132109).jpg|SA 4.0|Simon Legner (User:simon04)|31
Λαχανοντολμάδες.jpg|SA 2.0|howtomakeitworkforyou.blogspot|57
Restaurant_Heliostasi_(Douliana)_-_Kolokithokeftedes_(courgette_or_zucchini_balls).jpg|CC0|Benoît Prieur|11
Tirokafteri.jpg|BY 2.0|Alexander Baxevanis|6e
DFC_4623_Sweet_and_savory_stir-fried_chicken_with_colorful_bell_peppers_onions_and_a_side_salad_-_a_perfect_Thai_comfort_meal_in_Pattaya.jpg|SA 4.0|PattayaPatrol|79
Khao_tom_pla_01.jpg|SA 3.0|Takeaway|fc
Produce_in_Borough_Market_2019_(Khanom_Khrok)_(1).jpg|SA 4.0|MOs810|82
Pad_Prik_King.jpg|BY 2.0|Neil Conway|f7
Wonton_noodles_at_Yunshan_Café,_Beijing_Guangdong_Hotel_(20240128125129).jpg|SA 4.0|N509FZ|45
Food_上海菜,_滬菜,_本幫菜,_上海,_中華人民共和國,_中國,_Shanghai,_People's_Republic_of_China,_PRC,_China_(30427507516).jpg|SA 2.0|bryan... from Taipei, Taiwan|75
Braised_Pork_Rice_Bowl_-_Noodles_Street_2025-10-15.jpg|CC0|Andy Li|b9
Gua_Bao_VLC_-_1.jpeg|SA 3.0|Coentor|02
Pot_roast_beef_noodle_soup_at_Master_Kong_Chef's_Table_Dongzhimen_Store_(20191214170043).jpg|SA 4.0|N509FZ|86
Pineapple_bun_from_Crown_Cafe.jpg|SA 4.0|Peachyeung316|11
盐官缸肉2.jpg|SA 4.0|三猎|0b
White_cut_chicken_at_Xiaoshaoxing,_Shanghai_(20191113183809).jpg|SA 4.0|N509FZ|fe
Youtiao.jpg|CC0|Popo le Chien|78
Mayishangshu.jpg|SA 3.0|Takoradee|fe
Disanxian.jpg|SA 4.0|Riverhugger|55
Koushuiji.jpg|SA 4.0|Liu Nan|a6
Bulalo_(Philippines).jpg|CC0|Obsidian Soul|66
Sinukmani.JPG|SA 4.0|Elmer nev valenzuela|f7
Palitaw_native_dish.jpg|SA 4.0|Vanjpadilla|94
Homemade_chicken_soup.JPG|SA 3.0|BrokenSphere|1b
Schweinshaxe_Chiang_Mai.JPG|SA 3.0|Takeaway|c0
Schweinebraten_Goldener_Adler_Mürsbach.jpg|SA 4.0|Benreis|03
1käsekuchenmitkirschenberlin.jpg|SA 4.0|Lear 21|6d
Ostfriesischer_Grünkohl_mit_duchwachsenem_Speck,_Mettwurst_und_Pinkel.jpg|SA 4.0|Matthias Süßen|04
Handgemachte_Zimtsterne_aus_Nürnberg_2026_-_03_(cropped).jpg|CC0|Sargoth|ac
Quarkbällchen_1.JPG|SA 4.0|Dr. Bernd Gross|86
Grüne_Soße,_Rüdesheim.jpg|CC0|Gerda Arendt|55
Pain_au_chocolat_-_Milfey_Patisserie_2026-09-30.jpg|CC0|Andy Li|b6
Brioche.jpg|SA 3.0|a Wikimedia Commons user|4a
Piperade_et_saumon.jpg|SA 4.0|Arnaud 25|de
Galette_des_rois_dllu.jpg|BY 4.0|Dllu|ab
Buche_de_Noel_(Yule_Log).jpg|SA 4.0|Mitantig|84
Chouquette_(cropped).jpg|CC0|The original uploader was Aerith at French Wikipedia.|78
Tarte_tropézienne_01.jpg|CC0|Arnaud 25|67
Baba_au_rhum_(2).jpg|SA 3.0 de|Dr. Bernd Gross|20
Gâteau_opéra_20171005_143324.jpg|SA 4.0|Wowo2008|98
Boerewors_roll_with_fries_-_African_Chow_2024-01-18.jpg|CC0|Andy Li|47
Ghanaian_Red-Red_cuisine_dish_food.jpg|BY 2.0|sshreeves|5d
Grilled_tilapia_with_banku.jpg|BY 2.0|sshreeves|bf
Mukimo_and_Kachumbari.jpg|SA 4.0|Jaymuiaphotography|9a
KatsuSando6515.jpg|PD|Fg2|a3
Curry_house_curry_pan.jpg|SA 4.0|CurryTime7-24|52
Hiya-yakko_003.jpg|CC0|Ocdp|eb
Spinach_Goma-ae_001.jpg|CC0|Ocdp|4d
Japanese_Caramel_Custard_Pudding,_Purin,_Flan.jpg|SA 4.0|Clairenguyen23|c9
Anpan_002.jpg|CC0|Ocdp|9e
Nabe_Kansai_style.jpg|SA 3.0|Toki-ho and Ananda|9c
Okonomiyaki_in_Hiroshima_02.jpg|BY 4.0|ノボホショコロトソ|2a
Gyeran-mari_3.jpg|BY 4.0|Asadal|b7
Tangsuyuk.jpg|CC0|최광모|b1
Kong-guksu.jpg|BY 2.0|lazy fri13th|a8
Jokbal_dish_served_on_a_metal_plate.jpg|CC0|Bykim2012|39
Songpyeon_송편_01.jpg|SA 2.0|travel oriented|49
Yakgwa_1.jpg|BY 2.0|Hyeon-Jeong Suk|ef
Mandu-guk_1.jpg|BY 2.0|lazy fri13th|fe
Aloo_matar.jpg|SA 4.0|Neha Sonal|22
Lachha-paratha.jpg|SA 2.0|Sonia Goyal|41
Mysore_pak.jpg|SA 2.0|Charles Haynes|ff
Thepla_main.jpg|SA 4.0|Rocky231293|74
Khandvi_(10497367994).jpg|SA 2.0|Devika|6e
Baati_with_Dal.JPG|SA 4.0|Vsigamany|05
Keema_Matar_Salan.jpg|SA 4.0|Fatimahope|34
Papdi_Chaat_Plate.jpg|SA 4.0|Raghavendra|3f
Curd_Rice.jpg|SA 4.0|Sudharshan Shanmugasundaram|58
Malpua_(dessert).jpg|SA 4.0|Camak0912|7e
Sweet_Modak_3.jpg|SA 4.0|Yakshitha|91
Shahi_tukda_or_toast.JPG|SA 4.0|Hartej.hundal|75
Pesarattu_with_ginger_pickel.JPG|SA 4.0|NAVYA|5f
Rava_Idli_(6005561226).jpg|BY 2.0|Upendra Kanda|b4
Hủ_tiếu_Nam_Vang.jpg|BY 2.0|SauceSupreme|04
Banh_Canh_with_Pork_Knuckle,_Pork_Blood_Jelly,_Prawn_Cakes_in_Tomato_and_Crab_Soup_-_Hoa_Tran_AUD9_(3999697937).jpg|SA 2.0|Alpha from Melbourne, Australia|ba
Vitello_tonnato_2015.jpg|BY 3.0|Xocolatl|62
Pasta_al_Forno_02.jpg|SA 3.0|Blues 1911|b7
Panforte.jpg|PD|Lucarelli|36
Struffoli2.JPG|PD|Steve-081|44
Meat_balls_in_tomatoes_sauce_(9368881060).jpg|BY 2.0|Luca Nebuloni from Milan, Italy|40
Risi-e-Bisi.jpg|SA 2.0|Charles Haynes from Hobart, Australia|7a
Tortillitas_de_gambas.jpg|BY 2.0|Evan Bench from paris, france|d5
Sarsuela.jpg|SA 2.0|TeRe. B|51
Buñuelos_-_juantiagues.jpg|SA 2.0|Juan Mejuto|6a
CASTELLDANS_-_menjar_típic_-_Coca_de_recapte.jpg|SA 4.0|Ramon Flix Pere|f2
Roast_beef_(10098413)_(cropped).jpg|BY 2.0|Jeremy Keith from Brighton & Hove, United Kingdom|98
Lobscouse,_Lobby,_Scouse.jpg|CC0|Valereee|5c
Summer_Pudding-3.jpg|BY 2.0|Summer Pudding|0b
YorkShireParkin.jpg|SA 2.0|Spider.Dog|4b
Kleeja_in_Unayzah_Misukaf_-1.jpg|SA 4.0|Slayym|63
Ghorabiyeh.JPG|SA 3.0|Alborz Fallah|cd
Turkish_muhallebi.jpg|SA 4.0|E4024|99
Hummus_Fatteh_with_Meat.jpg|BY 4.0|روتانا|9c
Sambousek_(4009290205).jpg|SA 2.0|Charles Haynes from Hobart, Australia|3e
Grilled_Halloumi.jpg|BY 3.0|Hmioannou|30
Aushak.jpg|BY 2.0|Arnold Gatilao|82
Afghan_Bolani.jpg|CC0|Miansari66|41
Healthy_Gnocchi_Buddha_Bowl_-_49859053553.jpg|SA 2.0|FitTasteTic|41
Healthy_Gnocchi_Buddha_Bowl.jpg|SA 2.0|FitTasteTic|28
Healthy_Potato_Carrot_Stew.jpg|SA 2.0|FitTasteTic|4a
Healthy_Banana_Bread_Piece.jpg|SA 2.0|FitTasteTic|73
10_minute_Recipe_for_a_Healthy_Garden_Salad_-_49859886512.jpg|SA 2.0|FitTasteTic|a9
10_minute_Recipe_for_a_Healthy_Garden_Salad.jpg|SA 2.0|FitTasteTic|a2
Healthy_Curry_Coleslaw.jpg|SA 2.0|FitTasteTic|71
Healthy_Curry_Coleslaw_-_49859577236.jpg|SA 2.0|FitTasteTic|66
Healthy_Bean_Salad_-_49859605286.jpg|SA 2.0|FitTasteTic|ea
Healthy_Bean_Salad.jpg|SA 2.0|FitTasteTic|8a
Blueberry_Smoothie.jpg|SA 2.0|FitTasteTic|a8
Healthy_Spaghetti_bolognese_-_49859910097.jpg|SA 2.0|FitTasteTic|11
Healthy_Spaghetti_bolognese.jpg|SA 2.0|FitTasteTic|97
Chicken_breast_on_Vegetables.jpg|SA 2.0|FitTasteTic|28
Oven_baked_vegetables.jpg|SA 2.0|FitTasteTic|e7
Oven_baked_vegetables_with_Chicken_Skewers.jpg|SA 2.0|FitTasteTic|c4
Chicken_with_Potato_and_Broccoli_-_49859597536.jpg|SA 2.0|FitTasteTic|dd
Chicken_with_Potato_and_Broccoli_-_49859059368.jpg|SA 2.0|FitTasteTic|fc
Healthy_Oatmeal_with_Berries_-_49859913257.jpg|SA 2.0|FitTasteTic|4c
Healthy_Cereal_with_Berries.jpg|SA 2.0|FitTasteTic|80
Healthy_Kebab_Bowl_-_49859890547.jpg|SA 2.0|FitTasteTic|15
Healthy_Kebab_Bowl.jpg|SA 2.0|FitTasteTic|32
Oriental_Couscous_Salad.jpg|SA 2.0|FitTasteTic|5f
Healthy_Pizza.jpg|SA 2.0|FitTasteTic|28
Healthy_self_made_Pizza.jpg|SA 2.0|FitTasteTic|e1
Tasty_Pizza-Bread_-_49859623986.jpg|SA 2.0|FitTasteTic|ec
Healthy_Chicken_fricassee.jpg|SA 2.0|FitTasteTic|71
Vegan_Buddha_Bowl.jpg|SA 2.0|FitTasteTic|f9
Healthy_Vegetable_Bowl_-_49859923397.jpg|SA 2.0|FitTasteTic|9d
Chicken_breast_on_Spinach.jpg|SA 2.0|FitTasteTic|4f
Healthy_Coconut_Cake.jpg|SA 2.0|FitTasteTic|ce
Healthy_Coconut_Cake_-_49859034313.jpg|SA 2.0|FitTasteTic|17
Healthy_Ice_Cream.jpg|SA 2.0|FitTasteTic|56
Healthy_Apple-Yoghurt_cake.jpg|SA 2.0|FitTasteTic|91
Light_fruity_Lamb's_salad.jpg|SA 2.0|FitTasteTic|9b
Light_fruity_Lamb's_salad_-_49859915532.jpg|SA 2.0|FitTasteTic|e1
Healthy_Potato_Salad,_high_in_Protein.jpg|SA 2.0|FitTasteTic|e4
Low-Carb_Cauliflower_Salad.jpg|SA 2.0|FitTasteTic|61
Baked_Fish_with_Tomatoes_and_Salad.jpg|SA 2.0|FitTasteTic|1e
Asian_Chicken_with_Broccoli_on_Salad.jpg|SA 2.0|FitTasteTic|ec
Asian_Chicken_with_Broccoli.jpg|SA 2.0|FitTasteTic|bc
Low-Carb_Chicken_and_Rice.jpg|SA 2.0|FitTasteTic|aa
Low-Carb_Chicken_and_Rice_-_49859901677.jpg|SA 2.0|FitTasteTic|82
Healthy_Chicken_and_Vegetables_Stir_Fry.jpg|SA 2.0|FitTasteTic|5c
Healthy_Chicken_and_Vegetables_Stir_Fry_-_49859055253.jpg|SA 2.0|FitTasteTic|c0
Healthy_Chili_with_Chicken_and_Pumpkin.jpg|SA 2.0|FitTasteTic|ed
Healthy_Chili_with_Chicken_and_Pumpkin_-_49859899547.jpg|SA 2.0|FitTasteTic|e4
Red_Cabbage_with_Potato_and_Chicken.jpg|SA 2.0|FitTasteTic|11
Healthy_Red_Cabbage_with_Potato_and_Chicken.jpg|SA 2.0|FitTasteTic|9c
Low-Carb_Chocolate_Cake.jpg|SA 2.0|FitTasteTic|0a
Low-Carb_Chocolate_Cake_-_49859089373.jpg|SA 2.0|FitTasteTic|33
Low-Carb_Rice_Pudding.jpg|SA 2.0|FitTasteTic|ef
Low-Carb_Rice_Pudding_-_49859049078.jpg|SA 2.0|FitTasteTic|49
Low-Carb_Fried_Rice_with_carrots.jpg|SA 2.0|FitTasteTic|0c
Low-Carb_Fried_Rice_with_carrots_-_49859574966.jpg|SA 2.0|FitTasteTic|eb
Healthy_Banana_Pancakes.jpg|SA 2.0|FitTasteTic|81
Healthy_English_Breakfast.jpg|SA 2.0|FitTasteTic|6c
Vegan_Quinoa_Bowl_(44040185371).jpg|BY 2.0|Ella Olsson|ed
Lentil_veggie_bowl_(43991864202).jpg|BY 2.0|Ella Olsson|90
Mushroom_Salmon_Dish_(46757285321).jpg|BY 2.0|Ella Olsson|ef
Chocolate_Oatmeal_(44739341295).jpg|BY 2.0|Ella Olsson|2c
Lemon_ginger_vegetable_quinoa_(31138224017).jpg|BY 2.0|Ella Olsson|37
Vegan_Lemon_Curd_(48839115308).jpg|BY 2.0|Ella Olsson|7a
Autumn_bowl_(28891291277).jpg|BY 2.0|Ella Olsson|b9
Meal_prep_recipe_(45165261135).jpg|BY 2.0|Ella Olsson|06
Meal_prep_glass_container_(45165270525).jpg|BY 2.0|Ella Olsson|4a
Coconut_truffles_(48839663172).jpg|BY 2.0|Ella Olsson|44
Wild_Rich_Vegan_Dish_(29103289497).jpg|BY 2.0|Ella Olsson|03
Healthy_salad_bowl_(42231145040).jpg|BY 2.0|Ella Olsson|47
Mini_Truffle_Cups_(43134406005).jpg|BY 2.0|Ella Olsson|76
Brownie_dessert_(43110731564).jpg|BY 2.0|Ella Olsson|df
Comptoir_veggie_(29957823328).jpg|BY 2.0|Ella Olsson|ed
Breakfast_chocolate_banana_bowl_(29957860108).jpg|BY 2.0|Ella Olsson|57
Banana_Oatmeal_Breakfast_Bowl_(44302857265).jpg|BY 2.0|Ella Olsson|1f
Chocolate_Oatmeal_+_Fruits_(30863438117).jpg|BY 2.0|Ella Olsson|89
Dates_&_Nuts_(31752661288).jpg|BY 2.0|Ella Olsson|f9
Meal_Prep_(44260861320).jpg|BY 2.0|Ella Olsson|2a
Tomato_soup,_plant-based_(44040252791).jpg|BY 2.0|Ella Olsson|8c
Vegan_dish_(30297497498).jpg|BY 2.0|Ella Olsson|dc
Zucchini_(43779428842).jpg|BY 2.0|Ella Olsson|9b
Beans_bowl_(43110762724).jpg|BY 2.0|Ella Olsson|c1
Peanut_butter_bowl_(43110725204).jpg|BY 2.0|Ella Olsson|34
Healthy_veggie_bowl_(44116205882).jpg|BY 2.0|Ella Olsson|e0
Kabocha_Lentil_Salad_(45603480082).jpg|BY 2.0|Ella Olsson|a0
Cilantro_black_bean_fajitas_lunch_(31138228297).jpg|BY 2.0|Ella Olsson|b7
Easy_vegan_pho_(48839662497).jpg|BY 2.0|Ella Olsson|66
Pasta_tofu_dish_(46757280821).jpg|BY 2.0|Ella Olsson|f6
Breakfast_Fruit_Oatmeal_(45842057685).jpg|BY 2.0|Ella Olsson|49
Fig_oatmeal_breakfast_(42231074260).jpg|BY 2.0|Ella Olsson|20
Peach_oatmeal_breakfast_(42019032550).jpg|BY 2.0|Ella Olsson|6b
Matcha_breakfast_bowl_(43779468972).jpg|BY 2.0|Ella Olsson|f0
Acai_bowl_(43779425762).jpg|BY 2.0|Ella Olsson|19
Avocado_chocolate_mousse_(48839488586).jpg|BY 2.0|Ella Olsson|3a
Coconut_flour_raspberry_brownies_(48839663467).jpg|BY 2.0|Ella Olsson|b7
Vegan_Lasagna_made_w_zucchini_(42356067310).jpg|BY 2.0|Ella Olsson|15
Food_cutlery_and_beer_(Unsplash).jpg|CC0|Unsplash|e8
Adam_Jaime_2016-08-04_(Unsplash).jpg|CC0|Unsplash|9c
Brooke_Lark_2017-03-27_(Unsplash).jpg|CC0|Unsplash|3a
Chocolate_Cake_(Unsplash).jpg|CC0|Unsplash|d8
Millennial_Pink_Pancakes_(Unsplash).jpg|CC0|Unsplash|26
Homemade_Banana_Pancakes_(Unsplash).jpg|CC0|Unsplash|ac
Vegetable_Salad_(Unsplash).jpg|CC0|Unsplash|81
Salad_for_dinner_(Unsplash).jpg|CC0|Unsplash|47
Burger_and_a_Salad_(Unsplash).jpg|CC0|Unsplash|c3
Quiche_and_Salad_(Unsplash).jpg|CC0|Unsplash|9c
Fresh_Salad_(Unsplash).jpg|CC0|Unsplash|0f
Budapest,_Hungary_(Unsplash_oNsoDBAxybs).jpg|CC0|Unsplash|b6
Meat_Stew_(Unsplash).jpg|CC0|Unsplash|7d
Lunch_(Unsplash).jpg|CC0|Unsplash|6a
Plate_of_Pasta_(Unsplash).jpg|CC0|Unsplash|e2
The_temptress_(Unsplash).jpg|CC0|Unsplash|06
Gluten_free_Gnocchi_(Unsplash).jpg|CC0|Unsplash|18
Fruity_breakfast_(Unsplash).jpg|CC0|Unsplash|bc
Healthy_breakfast_(Unsplash).jpg|CC0|Unsplash|9d
Bowl_of_Cereal_(Unsplash).jpg|CC0|Unsplash|46
Relaxing_Breakfast_(Unsplash).jpg|CC0|Unsplash|e5
Sugary_Breakfast_(Unsplash).jpg|CC0|Unsplash|7a
Pancake_Breakfast_(Unsplash).jpg|CC0|Unsplash|e7
Breakfast_at_Dawn_(Unsplash).jpg|CC0|Unsplash|06
Smoothie_bowlin_(Unsplash).jpg|CC0|Unsplash|37
Pho_for_Dinner_(Unsplash).jpg|CC0|Unsplash|3c
Fish_for_Lunch_(Unsplash).jpg|CC0|Unsplash|e3
A_well_garnished_pizza_(Unsplash).jpg|CC0|Unsplash|1b
Chia_jars_with_bleuberries_(Unsplash).jpg|CC0|Unsplash|aa
Healthy_Meal_Prep_(Unsplash).jpg|CC0|Unsplash|e0
Sambazon_2016_(Unsplash).jpg|CC0|Unsplash|1d
Cookies_for_a_Treat_(Unsplash).jpg|CC0|Unsplash|bb
Fresh_Baked_Brownies_(Unsplash).jpg|CC0|Unsplash|d4
Steaming_egg_meal_(Unsplash).jpg|CC0|Unsplash|f4
How_Do_You_Like_Your_Eggs_In_The_Morning_(Unsplash).jpg|CC0|Unsplash|d6
Pancakes_(Unsplash).jpg|CC0|Unsplash|43
Pancakes_(Unsplash_CKipn7XSyEU).jpg|CC0|Unsplash|3b
L'ETO,_London,_United_Kingdom_(Unsplash).jpg|CC0|Unsplash|37
Favourite_Winter_drink_(Unsplash).jpg|CC0|Unsplash|99
Frothy_coffee_(Unsplash).jpg|CC0|Unsplash|6a
The_top_of_foamy_drink_(Unsplash).jpg|CC0|Unsplash|e2
Brigitte_Tohm_2017_(Unsplash).jpg|CC0|Unsplash|13
Refreshing_Drink_(Unsplash).jpg|CC0|Unsplash|bd
Coconut_Drink_(Unsplash).jpg|CC0|Unsplash|20
Coffee_Station,_Olsztyn,_Poland_(Unsplash_iQISyMFR0RM).jpg|CC0|Unsplash|ee
Margherita_PIzza_(Unsplash).jpg|CC0|Unsplash|3a
Cel_Lisboa_2016_(Unsplash).jpg|CC0|Unsplash|f6
Pizza_for_High-End_Italian_Restaurant_(Unsplash).jpg|CC0|Unsplash|64
Fried_Sandwich_(Unsplash).jpg|CC0|Unsplash|6f
Burgers_and_Fries_(Unsplash).jpg|CC0|Unsplash|b9
Bacon_Burgers_(Unsplash).jpg|CC0|Unsplash|53
Fresh_Bread_and_Butter_(Unsplash).jpg|CC0|Unsplash|c4
Fresh_Rustic_Bread_(Unsplash).jpg|CC0|Unsplash|61
Lemon_and_lavender_Bread_(Unsplash).jpg|CC0|Unsplash|7e
Coffee_and_coffee_cake_(Unsplash).jpg|CC0|Unsplash|4d
Carrot_Cake_Cupcake_(Unsplash).jpg|CC0|Unsplash|e6
Honey_Cake_(Unsplash).jpg|CC0|Unsplash|31
Deli_Sandwich_(Unsplash).jpg|CC0|Unsplash|d6
Italian_Sandwich_(Unsplash).jpg|CC0|Unsplash|9c
Sandwich_and_Sides_(Unsplash).jpg|CC0|Unsplash|50
A_Kollam_grilled_cheese_(Unsplash).jpg|CC0|Unsplash|15
Club-sandwich2.jpg|CC0|Unsplash|bd
Lan_Jie_Famous_Curry_Noodles_(Unsplash).jpg|CC0|Unsplash|dc
Noodle_Dish_(Unsplash).jpg|CC0|Unsplash|45
Noodle_Bowl_for_Lunch_(Unsplash).jpg|CC0|Unsplash|79
Lausanne,_Switzerland_(Unsplash).jpg|CC0|Unsplash|81
Eggs_Benedict_(Unsplash).jpg|CC0|Unsplash|f3
Moroccan_food-Chicken_tagine_with_preserved_lemons_and_olives-01.jpg|BY 2.0|Foodista|8a
Moroccan_food-Chicken_tagine_with_preserved_lemons_and_olives-02.jpg|BY 2.0|Foodista|e5
Photo_of_Beet_Greens_&_Fresh_Baby_Corn_In_Fiery_Red_Meat_Chili_(3992368414).jpg|BY 2.0|Foodista|e2
Roasted_asparagus_with_strawberries-836789.jpg|CC0|domeckopol|a7
Plated_grilled_fish.jpg|CC0|pompi|7a
Brownie-dessert-cake-sweet-45202.jpg|CC0|johnkamatsos4|af
Roast_pork_with_vegetables_and_fried_rice.jpg|SA 4.0|Stevenliuyi|69
Cooked_soybeans_on_plate.jpg|CC0|rawpixel|cc
Mmm..._Grilled_steak_for_the_win_-_Flickr_-_jeffreyw.jpg|BY 2.0|jeffreyw|14
Mmm..._Tacos.jpg|BY 2.0|jeffreyw|27
Orange_chicken_(4363046795).jpg|BY 2.0|jeffreyw|ac
Orange_chicken_with_fried_rice_(6248047264).jpg|BY 2.0|jeffreyw|fc
Honey_chicken_wings_(6630284309).jpg|BY 2.0|jeffreyw|d7
Chicken_fajitas.jpg|BY 2.0|jeffreyw|cf
Chicken_in_wine_sauce_over_couscous.jpg|BY 2.0|jeffreyw|19
Lemongrass_chicken_soup_(4428214852).jpg|BY 2.0|jeffreyw|d9
Grilled_chicken_tacos.jpg|BY 2.0|jeffreyw|c8
Mmm..._Chicken_noodle_soup_(6364178931).jpg|BY 2.0|jeffreyw|02
Mmm...chicken_noodle_soup_(4797686690).jpg|BY 2.0|jeffreyw|85
Mmm..._chicken_noodle_soup_(4196159918).jpg|BY 2.0|jeffreyw|2d
Sesame_oil_chicken_(4849352485).jpg|BY 2.0|jeffreyw|ad
Mmm..._chicken_gumbo_with_Andouille_and_tasso_(6751505711).jpg|BY 2.0|jeffreyw|b0
Mmm...grilled_chicken_with_spinach,_tomato,_and_spicy_mayo_(4869968574).jpg|BY 2.0|jeffreyw|ee
Chicken_Tacos.jpg|BY 2.0|jeffreyw|47
Chicken_lo_mein_(10715374483).jpg|BY 2.0|jeffreyw|49
Mmm..._tomato_soup_(5402725437).jpg|BY 2.0|jeffreyw|c4
Mmm..._scratch_built_tomato_soup_(5857023220).jpg|BY 2.0|jeffreyw|6c
Veggie_beef_soup_(10563889645).jpg|BY 2.0|jeffreyw|5f
Beef_barley_soup_(15439896429).jpg|BY 2.0|jeffreyw|81
Chicken_rice_soup_(15904843314).jpg|BY 2.0|jeffreyw|9e
Mmm..._turkey_soup_(5219221176).jpg|BY 2.0|jeffreyw|2e
Mmm..._meatball_soup_(6170168515).jpg|BY 2.0|jeffreyw|38
Mmm..._French_onion_soup_(4669587391).jpg|BY 2.0|jeffreyw|f7
Mmm..._split_pea_soup_(4380273400).jpg|BY 2.0|jeffreyw|cd
Shrimp_sandwich.jpg|BY 2.0|jeffreyw|75
Shrimp_ramen_in_garlic_chili_paste_(4838883909).jpg|BY 2.0|jeffreyw|25
Mmm..._spicy_shrimp_ramen_(6802589509).jpg|BY 2.0|jeffreyw|51
Mmm..._Shrimp_Etouffee.jpg|BY 2.0|jeffreyw|96
Mmm...Shrimp_Etouffee.jpg|BY 2.0|jeffreyw|4c
Shrimp_fried_rice_(8354053447).jpg|BY 2.0|jeffreyw|02
Shrimp_(4410054560).jpg|BY 2.0|jeffreyw|e2
Shrimp_and_broccoli_stir_fry_(8374790146).jpg|BY 2.0|jeffreyw|ed
Shrimp-asparagus_stir_fry_(4768616585).jpg|BY 2.0|jeffreyw|86
Noodles_with_shrimp_and_pea_pods_(4927871966).jpg|BY 2.0|jeffreyw|51
Sesame_linguine_with_shrimp_and_peppers_(4999957608).jpg|BY 2.0|jeffreyw|ab
Broccoli_beef_(5457397534).jpg|BY 2.0|jeffreyw|2b
Beef_stew_(15707525894).jpg|BY 2.0|jeffreyw|f9
Beef_stew_(13073820024).jpg|BY 2.0|jeffreyw|7d
Beef_stew_(10651525206).jpg|BY 2.0|jeffreyw|d6
Beef_Bourguignon_(5376623256).jpg|BY 2.0|jeffreyw|5a
Beef_Stroganoff_sorta.jpg|BY 2.0|jeffreyw|4d
Pork_ramen_flavored_with_sambal_oelek.jpg|BY 2.0|jeffreyw|d9
Pork_lo_mein_(6023224149).jpg|BY 2.0|jeffreyw|3a
Spicy_pork_noodles_(5796447405).jpg|BY 2.0|jeffreyw|3b
Pasta_salad_with_cherry_tomatoes.jpg|BY 2.0|jeffreyw|cd
Mmm..._pretty_summer_salad_(6005733739).jpg|BY 2.0|jeffreyw|2e
Tossed_salad_with_toppings.jpg|BY 2.0|jeffreyw|e7
Red_beans_and_rice_(9452196444).jpg|BY 2.0|jeffreyw|e2
Ham_fried_rice_(4847061219).jpg|BY 2.0|jeffreyw|7b
Saffron_rice_(4768617101).jpg|BY 2.0|jeffreyw|28
Coq_au_vin_served_atop_rice.jpg|BY 2.0|jeffreyw|19
Mmm..._elicoidali_pasta_(13257080663).jpg|BY 2.0|jeffreyw|16
Cherry_tomatoes_on_pasta_(14530170849).jpg|BY 2.0|jeffreyw|90
Pasta_with_meat_sauce_and_mushrooms_(13134926073).jpg|BY 2.0|jeffreyw|55
Bacon_cheddar_jalapeno_corn_bread_(6086516713).jpg|BY 2.0|jeffreyw|b6
Pita_bread_pizza.jpg|BY 2.0|jeffreyw|b3
Mmm..._BLT_&_A_(5748966330).jpg|BY 2.0|jeffreyw|df
Honey_Garlic_Cauliflower_Bites_-_Cadillac_Farmers_Market_(28915434070).jpg|SA 2.0|A Healthier Michigan|0e
Korean_Beef_Bulgogi_Rice_Bowl_(34817154336).jpg|SA 2.0|A Healthier Michigan|a2
Grilled_Asparagus_-_Grand_Rapids_Fulton_Street_Farmers_Market_(29096307492).jpg|SA 2.0|A Healthier Michigan|7f
Lime_Cilantro_Grilled_Watermelon_(34046926643).jpg|SA 2.0|A Healthier Michigan|c0
Cedar_Plank_Halibut_(34470709820).jpg|SA 2.0|A Healthier Michigan|a8
Grilled_Rosemary-Mustard_Pork_with_Peaches_(36199680911).jpg|SA 2.0|A Healthier Michigan|33
Fajita_Shrimp_Foil_Pack_(34046931793).jpg|SA 2.0|A Healthier Michigan|92
Watermelon,_Jicama,_and_Cucumber_Salad_(36335880395).jpg|SA 2.0|A Healthier Michigan|fe
Grilled_Curry_Chicken_and_Mango_Canteloupe_Slaw_(37002693003).jpg|SA 2.0|A Healthier Michigan|17
Seven_Layer_Mediterranean_Dip_(36336207395).jpg|SA 2.0|A Healthier Michigan|97
Campfire_Baked_Apples_(35527442203).jpg|SA 2.0|A Healthier Michigan|bc
Asian_Chicken_and_Veggie_Stir_Fry_(36963101024).jpg|SA 2.0|A Healthier Michigan|7d
Slow_Cooker_Butternut_Squash,_Chicken_and_Quinoa_Soup_(37624377956).jpg|SA 2.0|A Healthier Michigan|af
Roasted_Carrot_and_Apple_Soup_(29364253570).jpg|SA 2.0|A Healthier Michigan|cc
Red_Quinoa_Bean_Salad_(37673753941).jpg|SA 2.0|A Healthier Michigan|82
Cucumber_Strawberry_Salad_with_Soft_Parade_Vinaigrette_(34046932413).jpg|SA 2.0|A Healthier Michigan|39
Red,_White_and_Blue_Quinoa_Fruit_Salad_(36335906195).jpg|SA 2.0|A Healthier Michigan|25
Indian_Butter_Chicken_(34725291651).jpg|SA 2.0|A Healthier Michigan|42
Watermelon_Agua_Fusion_-_Cadillac_Farmers_Market_(28915582890).jpg|SA 2.0|A Healthier Michigan|41
Slow_Cooker_Pineapple_Chicken_over_Zoodles_(34046925623).jpg|SA 2.0|A Healthier Michigan|bc
Beet_and_blue_cheese_salad_-_2021-11-20_-_Sarah_Stierch.jpg|BY 4.0|Missvain|31
Thanksgiving_salad_-_November_2022_-_Sarah_Stierch.jpg|BY 4.0|Missvain|9c
Cattlemens_Petaluma_-_June_2022_-_Sarah_Stierch_13.jpg|BY 4.0|Missvain|1c
L'Ardoise_Bistro_-_2021-09-16_-_Sarah_Stierch_07.jpg|BY 4.0|Missvain|b0
The_Shore_Room_-_June_2019_-_Stierch_05.jpg|BY 4.0|Missvain|53
Honeynut_squash_soup_-_2021-11-20_-_Sarah_Stierch.jpg|BY 4.0|Missvain|b2
Napoli_Villa_–_November_8_2023_-_Sarah_Stierch_02.jpg|BY 4.0|Missvain|90
Rock_Sea's_steak_frites_-_February_2023_-_Sarah_Stierch_08.jpg|BY 4.0|Missvain|75
Amtrak_Signature_Flat_Iron_Steak_on_the_California_Zephyr_-_June_2022_-_Sarah_Stierch.jpg|BY 4.0|Missvain|ca
Applebee's_(Ukiah,_California)_-_April_2023_-_Sarah_Stierch_03.jpg|BY 4.0|Missvain|26
02023_0153_Roasted_Chicken,_Cucumber_Salad_and_Potatoes.jpg|SA 4.0|Silar|02
Roasted_Chicken_Dinner_Plate,_Broccoli,_Demi_Glace.jpg|SA 3.0|Michael J. Bennett|1b
Grilled_Chicken_Breast_with_Sauteed_Vegetables.jpg|SA 4.0|Sarkar Sayantan|17
Pan_grilled_chicken_Breast.jpg|SA 4.0|Sarkar Sayantan|f5
Chicken_piccata.jpg|BY 2.0|Parkerman & Christie|16
Chicken_marsala_11.jpg|SA 2.5|Mark Pellegrini|fa
Longhorn_Cowboy_Pork_Chops_.jpg|CC0|Bonnachoven|5f
Pork_chops_served.jpg|SA 2.0|Wikimedia Commons|64
The_pork_schnitzel_at_the_Figlmuller_restaurant_in_Vienna,_Austria.jpg|SA 4.0|TravelPhotosNL|82
Beef_Steak_on_Sizzling_Plate.jpg|SA 4.0|Ceeseven|9d
Chuck_Eye_Steak,_Baton_Rouge.jpg|BY 4.0|Paul Lowry|97
Steak_with_shitaki_mushrooms.jpg|PD|Jon Sullivan|f4
Roasted_potatoes_chicken.jpg|BY 4.0|P1898|92
Roasted_Brussels_Sprouts_with_Kumquats.jpg|SA 2.0|Kelly Sue|5b
Plated_roasted_cauliflower_10.jpg|BY 2.0|Wheeler Cowperthwaite|16
Greek_Briam_–_Traditional_Oven-Roasted_Vegetables.jpg|SA 4.0|Christin568|f5
2021-02-23_20_32_58_Herb-grilled_salmon,_asparagus_and_broccoli_at_the_Olive_Garden_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|08
Steckenroth,_salmon_on_baked_vegetables.jpg|CC0|Gerda Arendt|a6
Stir_fried_chicken_with_satay_sauce_-_Stir_Fry_by_CK_2025-04-06.jpg|CC0|Andy Li|51
Kung_Pao_chicken_(western_version)_-1.jpg|PD|Alexander Marks|a7
Kung-pao-shanghai.jpg|SA 3.0|Steven G. Johnson|c2
Beef_and_broccoli_stir_fry_closeup.jpg|BY 2.0|Joy|86
Broccoli_beef_in_hoisin_sauce_(4667228610).jpg|BY 2.0|jeffreyw|0c
菠萝咕噜肉.jpg|SA 3.0|Walter Grassroot|b7
Sweet_and_sour_pork_with_spring_rolls_(4365585735).jpg|BY 2.0|jeffreyw|c6
Stir-fried_ginger_pork_(8486598866).jpg|BY 2.0|Ruth Hartnup|5a
Jamaican_stir_fry_veg.jpg|SA 4.0|Xaymacan|b4
Spicy_Pork_Bulgogi,_L'Arbre_de_Sel,_Montparnasse,_Paris_002.jpg|BY 2.0|Guilhem Vellut|d2
Chicken_Teriyaki_Nairobi_Kenya_May19_R1600852.jpg|SA 4.0|Timothy A. Gonsalves|9d
Simple_vegetable_soup_2009.jpg|SA 2.0|Scott Teresi|2a
Tomato_soup,_Turkish_style.jpg|SA 4.0|E4024|b5
Minestrone_soup.jpg|SA 2.0|Katrin Morenz|32
Cream_of_potato_soup.jpg|BY 2.0|jeffreyw|4e
Cauliflower_and_potato_soup_-_T_@_Hove_2023-10-22.jpg|CC0|Andy Li|21
Cream_of_broccoli_soup.jpg|SA 2.0|Alpha|68
A_bowl_of_bean_soup_soup_made_using_a_tiktok_recipe.jpg|BY 4.0|Sleepytimecat|e5
Senate_bean_soup_-_01.jpg|SA 2.0|Stuart Spivack|38
Black_Bean_Soup_(140491813).jpeg|BY 3.0|J Doll|38
Bowl_of_lentil_soup_with_green_and_red_lentils.jpg|SA 4.0|Whoisjohngalt|ee
Sweet_potato,_kale_and_sausage_soup_(11120085684).jpg|BY 2.0|Ruth Hartnup|c3
Chowder.jpg|BY 2.0|jeffreyw|c8
Miso_Soup_001.jpg|CC0|Ocdp|e8
Miso_Soup_1.JPG|CC0|Brücke-Osteuropa|78
Beef_pho_(4356148828).jpg|SA 2.0|pelican|f3
Beef_Pho_(M)_-_Milk_No_Sugar.jpg|CC0|Andy Li|1a
Corn_cream_soup.jpg|CC0|Fumikas Sagisavas|32
Крем_супа_од_тиквички_3.jpg|SA 4.0|MadMona|2b
Asparagus_soup_(spargelsuppe).jpg|SA 4.0|Petar Milošević|ff
Hippocrates_soup.jpg|SA 4.0|Petar Milošević|d3
Chicken_curry_Trivandrum.jpg|CC0|Abhilashsnair|b7
Chicken_makhani.jpg|SA 2.0|stu_spivack|3c
Butter_Chicken,_City_Grill_Kottayam.jpg|SA 4.0|Vis M|fb
Thai_red_curry_(49692016398).jpg|BY 2.0|spurekar|10
Kaeng_phet_mu.jpg|SA 3.0|Takeaway|29
Mixed_vegetable_curry_2.jpg|SA 4.0|Dolon Prova|b3
Vegetable_curry_(3587163023).jpg|SA 2.0|pelican|2c
Shrimp_curry_(388030262).jpg|SA 2.0|pelican|44
Chana_masala_(5727362126).jpg|BY 2.0|Johan Bichel Lindegaard|93
Simple_chana_masala.jpg|SA 4.0|Billjones94|e3
Chana_masala_gravy.JPG|SA 4.0|Seena.ge|7f
Dal_curry_(4465754997).jpg|BY 2.0|David Pursehouse|d4
Chana_Dal_Curry.jpg|SA 4.0|Ravi Talwar|50
Dal_Palak_Spinach_and_lentil_curry_(15914333462).jpg|BY 2.0|Yummy O Yummy|47
Palak_Paneer_(Cottage_cheese_in_spinach_gravy).jpg|SA 4.0|DreamyFlutura11|8d
Yummy_Palak_Paneer.jpg|SA 4.0|Akash128|da
Meen_curry_2.JPG|SA 2.5|Kalakki|7b
Beef_curry_rice_003.jpg|CC0|Ocdp|3b
Cultivated_hamburger,_2013.jpg|BY 4.0|Mosa Meat|9d
Cheeseburger.jpg|PD|Renee Comet|4d
Veggie_Burger_(24835249468).jpg|SA 2.0|Zimt Zauberstab|c0
Veggie_burger_on_plate_(Unsplash).jpg|CC0|Markus Spiske|81
Spaghetti_with_a_minimalist_heirloom_tomato_and_basil_sauce.jpg|BY 2.0|naotakem|c6
Spaghetti_Bolognese_-_Figaros,_Brighton_2023-10-06.jpg|CC0|Andy Li|ae
Spaghetti_bolognese_pasta.jpg|SA 4.0|Amin|aa
Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg|SA 4.0|Triplec85|8d
Penne_with_eggplant_and_basil_in_yogurt-tomato_sauce.jpg|SA 4.0|Petar Milošević|3c
Pesto_Pasta_Salad.jpg|BY 2.0|Whitney|3d
Espaguetis_carbonara.jpg|SA 4.0|Javier Somoza|33
Monte_Bianco_pasta_(31714137984).jpg|BY 2.0|Ruth Hartnup|7b
Pasta_with_cream_sauce_bacon_and_mushroom.jpg|SA 4.0|Geoffreyrabbit|03
Egyptian_food_Pasta_with_Shrimp.jpg|SA 4.0|Dina Said|fa
Creamy_Mozzarella_Shrimp_Pasta.jpg|SA 4.0|Crowdmarketinghub|6f
Good_Meat_Cultivated_Chicken_pasta_dish.jpg|SA 4.0|Jpatokal|c7
Fettuccine_Alfredo_Chicken.jpg|SA 4.0|Akshat S. Chaturvedi|fe
Chicken-alfredo.jpg|SA 4.0|Darubrub|19
Pasta_salad_closeup.JPG|SA 3.0|Brynn|e1
Pasta_salad_with_olives_and_caper_berries.jpg|BY 2.0|jeffreyw|b8
Macaroni_salad_closeup.jpg|SA 4.0|Bodhi Peace|f1
Macaroni_and_cheese_(2)_(cropped).jpg|SA 2.0|Sumeet Jain|8f
Tortellini.jpg|SA 3.0|Algont|d5
Gnocchi_alla_sorrentina.jpg|BY 3.0|Davide Zambelli|ba
Prawn_Stir_Fry_Egg_Noodles_with_Dark_Soy_sauce_-_Tookta's_Thai_Food.jpg|CC0|Andy Li|7f
Fried_Sliced_noodles_2.jpg|SA 4.0|我乃野云鹤|b1
Phat_Thai_kung_Chang_Khien_street_stall.jpg|SA 3.0|Takeaway|39
Lo_mein_07.jpg|BY 2.0|Wheeler Cowperthwaite|24
Lo_mein_13.jpg|BY 2.0|Wheeler Cowperthwaite|43
Baked_Ziti_(13966884849).jpg|BY 2.0|Prayitno|6c
Tacos_with_chicken_breast.jpg|SA 4.0|Lauren Stephan|29
Chicken_Tacos_(2382785084).jpg|BY 2.0|Glen Edelson|fe
Tacos_de_aguja_(costilla)_con_nopales.jpg|SA 4.0|Alejandra Mendoza Santillan|30
Vegetables_and_Black_Bean_Tacos_(7212559656).jpg|BY 2.0|Jennifer|45
Tacos_en_Asadero_Acatlán_de_Juárez_05.jpg|SA 4.0|ProtoplasmaKid|c1
Tacos_al_Pastor_2.jpg|BY 2.0|Ari Helminen|a1
(El_Flaco)_Al_Pastor_Tacos.jpg|BY 2.0|City Foodsters|d1
Shrimp_tacos_-_El_Dorado_Kitchen_-_Sarah_Stierch.jpg|BY 4.0|Missvain|03
Kimchi_fried_rice_2.jpg|BY 2.0|Stacy Spensley|c5
Eggs_and_Green_peppers_fried_rice_(9123923411).jpg|SA 2.0|Kakei.R|fe
Bowl_of_homemade_shrimp_fried_rice_-_Forsythe_0.jpg|BY 4.0|Forssa01|57
Bangladeshi_Polao_1.jpg|SA 4.0|Rocky Masum|e0
Spanish_rice_from_a_mix.jpg|SA 4.0|Bodhi Peace|98
Mexican_rice_144235.jpg|SA 2.0|Ralf Peter Reimann|0e
Jollof_(Jollof-_Rice).jpg|SA 4.0|DromoTetteh|0d
Biryani_of_Lahore.jpg|SA 4.0|Muhammad Umair Mirza|cf
Grilled_plated_salmon_fillet.jpg|CC0|DanaTentis|f1
02021_0922_(2)_Baked_salmon_and_chips.jpg|SA 4.0|Silar|e1
Salmon_Teriyaki.jpg|SA 3.0|Calvin Marquess|72
Brachsenfilet_Katoffelsalat_Sonne_Bischberg.jpg|SA 4.0|Benreis|d9
Baked_salmon_with_dill_and_lemon.jpg|SA 3.0|MOs810|40
Zander_gebacken_Kötzersdorf_Landgasthaus_Busch.jpg|BY 3.0|Benreis|3d
Ham_and_scrambled_eggs.jpg|SA 2.0|stu_spivack|ab
Frittata_04.jpg|BY 2.0|Key West Wedding Photography|7a
Frittata_02.jpg|BY 2.0|Key West Wedding Photography|4d
Tortilla_de_papas_(estilo_sabor_argentino).jpg|SA 4.0|Horacio Cambeiro|4c
Tortilla_de_papas_(estilo_argentino).jpg|SA 4.0|Horacio Cambeiro|81
Tortilla_Española.jpg|SA 4.0|Juan Emilio Prades Bel|b1
Muesli.jpg|SA 2.5|VirtualSteve|c0
Oatmeal_porridge_1-minute_with_additional_ingredients.jpg|SA 4.0|UserTwoSix|d8
Oatmeal_porridge_with_müsli_at_night.jpg|SA 4.0|JIP|ba
Pancake_stack_with_honey_2.jpg|BY 4.0|Shisma|5a
Pancake_stack_with_honey.jpg|BY 4.0|Shisma|1b
Pancake_stack_4.jpg|BY 4.0|Shisma|85
Kiwi_Smoothie.jpg|CC0|rawpixel.com|0c
Banana,_Berries_&_Buttermilk_(4389522814).jpg|SA 2.0|Katrin Gilger|60
Mango_lassi_and_Nepalese_milk_tea_at_restaurant_Everest_Dine.jpg|SA 4.0|JIP|57
Mango_Lassi.jpg|SA 4.0|Ayshamarjana|3b
Coffee_and_mango_lassi_at_restaurant_South_Asian_Street_Food.jpg|SA 4.0|JIP|18
Avocado_toast_in_Stockholm,_Sweden.jpg|SA 4.0|Jami430|6c
Bruschetta_at_The_Bar_at_MacArthur_Place_-_Sarah_Stierch.jpg|BY 4.0|Missvain|81
Bruschetta_caprese.jpg|SA 4.0|Arnaud 25|e6
Grilled_Cheese_Sandwich_(16938984390).jpg|SA 2.0|Willis Lam|3c
Classic_Grilled_Cheese_Sandwich_(25791331763).jpg|SA 2.0|Willis Lam|25
Grilled_cheese_sandwich_on_white_plate.jpg|SA 3.0|Senator2029|e2
Tuna_salad_sandwich_(1).jpg|BY 2.0|jeffreyw|6c
Mmm..._tuna_salad_on_rye.jpg|BY 2.0|jeffreyw|79
Chicken_sandwich.jpg|SA 3.0|Tmannya|0a
Mmm..._BLT_for_me!_(5487341380).jpg|BY 2.0|jeffreyw|b7
Panini_(Mozzarella,_Pesto_&_Tomato)_-_Dyke_Road_Park_Cafe.jpg|CC0|Andy Li|d2
Panini_(Spinach,_mushrooms_&_fresh_tomato)_-_Breakfast_At_Tiffany's_Brighton_2023-11-23.jpg|CC0|Andy Li|ee
Panini_broodje_2.jpg|SA 4.0|Jari Asselman|09
Ham_and_cheese_sandwich.jpg|BY 2.0|jeffreyw|e4
Falafel_&Tzatziki_Wrap_-_Lavash.jpg|CC0|Andy Li|00
Falafel_&_Hummus_Wrap_-_Lavash_2024-08-19.jpg|CC0|Andy Li|36
Slow_Cooker_Asian_Chicken_Lettuce_Wraps_(36167537862).jpg|SA 2.0|A Healthier Michigan|be
Lettuce_Wraps_(4104199855).jpg|BY 2.0|Vegan Feast Catering|63
Shish-kebab-MCB.jpg|BY 3.0|MCB|f9
Shish_kabob_(2386650003).jpg|BY 2.0|Glen Edelson|66
Dak-kkochi_4.jpg|BY 2.0|cattan2011|13
Korean_spicy_chicken_skewers_(6325410086).jpg|BY 2.0|Chloe Lim|60
Satay_(7233134962).jpg|BY 2.0|LeonardKong|84
Yakitori_-_Tora.jpg|SA 4.0|Francesc Fort|e0
Restaurant_du_col_d'Osquich_-_Shrimps.jpg|PD|Tangopaso|c2
Souvlakiplate.jpg|BY 3.0|Cifo Buscemi|98
Сувлаки.jpg|SA 4.0|Pannet|aa
Margherita_Originale.JPG|SA 3.0|Mario56|d4
Margherita_Pizza_of_The_Point_Pizza_and_Point.jpg|SA 4.0|Peachyeung316|bd
Pizza_Margherita_ピザ・マルゲリータ.jpg|BY 4.0|ノボホショコロトソ|08
Vegetable_pizza_food.jpg|BY 4.0|Waran R Samay|95
Kale_Pizza_from_Basil_Pizza_&_Wine_Bar.jpg|BY 2.0|David Berkowitz|ad
Slow-cooked_stuffed_peppers.jpg|BY 2.0|William Andrus|90
Peppers_stuffed_with_minced_meat_with_tomato_sauce_in_Poznan.jpg|SA 4.0|MOs810|9d
Stuffed_Peppers_Florentine.jpg|CC0|Roundhere44|57
Greek_salad_and_Tzatziki.jpg|SA 4.0|Paasikivi|1b
DSC04477trfguyh.jpg|SA 4.0|Khaled|7d
Greek_salad_(5178297958).jpg|BY 2.0|Geoff Peters|24
Caesar_Salad_from_Tony_Roma_Restaurant-_March_2024_02.jpg|SA 4.0|Banej|b4
Caesar-salad.jpg|SA 3.0|Telluride|85
Mixed_Green_Salad_(15977106804).jpg|BY 2.0|Prayitno|3f
Fresh_salad_with_arugula,_cabbage_and_tomato_in_a_glass_bowl.jpg|SA 3.0|Horacio Cambeiro|70
Chicken_salad_with_eggs.jpg|SA 4.0|T. Bjornstad|5c
Shrimp_Cobb_salad_-_Massachusetts.jpg|CC0|Daderot|d1
Flickr_-_cyclonebill_-_Tabbouleh.jpg|SA 2.0|cyclonebill|ba
Quinoa_Salad_(5045982815).jpg|BY 2.0|Geoff Peters|dc
Quinoa_Salad_(140491457).jpeg|BY 3.0|J Doll|9a
Couscous_and_lentil_salad_(3658113458).jpg|BY 2.0|Karen and Brad Emerson|b9
Oriental_Couscous_Salad_-_49859609511.jpg|SA 2.0|FitTasteTic|e6
Bean_salad.jpg|CC0|PPD|30
Baja_Bean_Salad_(8254245560).jpg|SA 2.0|Cajsa Lilliehook|18
Bean_and_corn_salad,_with_peppers_etc._-_San_Francisco.jpg|CC0|Daderot|a9
Colourful_bean_salad.jpg|SA 2.0|Paul Goyette|82
Lentil_salad_(29308018298).jpg|BY 2.0|Joey Doll|9f
Colorful_healthy_Chickpea_Salad_-_49859083608.jpg|SA 2.0|FitTasteTic|fb
Chick_pea_salad_(5045986717).jpg|BY 2.0|Geoff Peters|0f
Multi-colored_potato_salad.jpg|BY 2.0|Stacy Spensley|52
Potato_salad_with_egg_and_mayonnaise.jpg|PD|Zeamays|04
Bowl'o'Coleslaw_modified.jpg|SA 2.0|Wikimedia Commons|de
Gurkensalat_Potsdam.jpg|SA 4.0|Benreis|4c
Asian_Cucumber_Salad.jpg|CC0|Thegreatmutata|b4
Tomato-onion_salad_in_Ankara.jpg|SA 4.0|E4024|79
Caprese_salad_in_homemade.jpg|BY 2.0|spiralmushroom|5a
Nest_of_Carrot_Salad,_by_LadyofProcrastination.jpg|SA 2.0|Melinda|49
Korean-style_carrot.jpg|SA 4.0|Off-shell|cb
Kale_&_ChickPea_Salad_(8425128977).jpg|SA 2.0|Cajsa Lilliehook|83
Fruktsallad_(Fruit_salad).jpg|SA 3.0|dnm|74
Fruit_salad_with_ice.jpg|SA 4.0|Halima Waziri|12
French_Salade_nicoise_(4520629066).jpg|SA 2.0|Katrin Gilger|f7
Salade_nicoise.jpg|SA 4.0|Canterel|b0
2015_06_07_001_Salatteller.jpg|SA 4.0|Friedrich Haag|25
Poke_bowl_-_Cambridge,_MA.jpg|CC0|Daderot|e6
Korean.food-Bibimbap-02.jpg|SA 2.0|abex|f5
Bibimbap_at_Micun_Bibimbap,_CapitaMall_Crystal_(20211212122041).jpg|SA 4.0|N509FZ|8f
Gyuu-don_001.jpg|CC0|Ocdp|45
MashedPotatoes.jpg|PD|Renee Comet|39
Garlic_Wasabi_Red_Skin_Mashed_Potatoes_-_11974272144.jpg|BY 2.0|Thriving Vegetarian|c5
Willi's_Seafood_&_Raw_Bar_-_March_2025_-_Sarah_Stierch_01.jpg|CC0|Missvain|f8
Prinzessbohnen_Butter_Schweinsbach.jpg|SA 4.0|Benreis|f5
Birds_Eye_Steamfresh_Super_Sweet_Corn_-_November_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|9b
Ratatouille.jpg|BY 2.0|Marcus Guimarães|27
Hummus_from_The_Nile.jpg|SA 2.0|Paul Goyette|5c
Hummus_with_Olive_Oil.jpg|BY 4.0|TechnoKittyCat|e8
Guacamole_IMGP1271.jpg|SA 3.0|Nikodem Nijaki|64
Lindo_Mexico_II_-_November_3_2023_-_Sarah_Stierch_02.jpg|BY 4.0|Missvain|7a
Tzatziki_IMGP1480.jpg|SA 3.0|Nikodem Nijaki|22
Tzatziki_meze_or_appetizer,_also_used_as_a_sauce.jpg|SA 3.0|Nikodem Nijaki|cf
Baba_ganoush-Jordanie.jpg|SA 4.0|Ji-Elle|86
White_bean_dip_with_garnish.jpg|BY 2.0|Didriks|c8
Black_bean_dip.jpg|SA 2.0|Ginny|63
Spinach_Dip_and_Raw_Vegetables_(49164480716).jpg|CC0|Alabama Extension|5f
Plain_vanilla_muffin_in_Tuntorp.jpg|SA 4.0|W.carter|e3
Muffins_02.jpg|SA 4.0|Bycro|69
Vegan_Blueberry_Muffins_(4972870642).jpg|SA 2.0|Veganbaking.net|6e
ChatGPT_blueberry_muffins_-_March_2025_-_Sarah_Stierch.jpg|CC0|Missvain|b1
Cornbread_2.jpg|BY 4.0|EvanProdromou|2d
Солени_мафини_со_сирење.jpg|SA 4.0|Viktorija N. Ivanov|f4
Banana_bread_slices.jpg|BY 4.0|Shisma|55
Banana_bread_3.jpg|BY 4.0|Shisma|ea
Pumpkin_Walnut_Bread.jpg|SA 4.0|Cphackm|0f
Apple_and_berry_crumble_with_vanilla_ice_cream_-_Fish_Market_-_New_Street_-_London_2025-02-14.jpg|SA 2.0|Haydn Blackey|16
Peach_Cobbler_2.jpg|CC0|Lisafern|33
Oatmeal_Cookies_with_orange_zest,_golden_raisins,_and_chocolate_chips.jpg|BY 2.0|Paul Martin|09
High_Fiber_Oatmeal_Raisin_Chocolate_Chip_Cookies_on_a_plate.jpg|BY 2.0|Joe Foodie|78
Peanut_butter_cookies,_September_2009.jpg|BY 2.0|Janet Hudson|24
Vegan_Ginger_Snap_Cookies_(6113556713).jpg|SA 2.0|Veganbaking.net|b5
Shortbread_fingers.jpg|SA 2.5|Dave souza|d4
Granola_bars.jpg|CC0|LironOmri12|97
Granola_Landscape_(4423948642).jpg|BY 2.0|Jeremy Bronson|67
Chuuuuuuskiiii!!.jpg|SA 4.0|Arshita Singhal|4c
Beef_stew_2.jpg|SA 4.0|3steph14|75
Beef_stew_Kurofunetei.jpg|SA 4.0|さえぼー|84
02021_1020_(2)_Goulash_soup_of_Poland.jpg|SA 4.0|Silar|cb
Bœuf_bourguignon_06.JPG|SA 4.0|Arnaud 25|b3
African_Chicken_Peanut_Stew_(37673757141).jpg|SA 2.0|A Healthier Michigan|e8
Bowl_of_chili.jpg|SA 2.5|Carstor|50
Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg|SA 4.0|Timothy A. Gonsalves|87
Gumbo-_Stu_Spivak.jpg|SA 2.0|stu_spivack|51
Ragoût_de_Porc_(Pork_Stew).jpg|SA 3.0|Hoyabird8|68
Vegetable_and_pork_stew_(2236622960).jpg|SA 2.0|pelican|ab
Chicken_adobo.jpg|BY 2.0|dbgg1979|38
Argentine_Red_Bean_Stew_with_Chorizo_and_Bacon_(91617).jpg|SA 3.0|Horacio Cambeiro|38
Falafel_(49728839526).jpg|SA 2.0|やましこ|25
Potato_pancakes_Hungarian_style,_Brisbane,_2024.jpg|SA 4.0|Kgbo|cf
A_plate_of_red_sauce_pasta.jpg|SA 4.0|Rocky Masum|48
RotisserieChicken.jpg|BY 3.0|Joe Schneid|3d
Chocolate_truffle_-_Delacre.jpg|SA 3.0|M0tty|c1
shish-tawook.webp|AI|AI|f9
gochujang-turkey-soft-tortillas-with-crunchy-cabbage.webp|AI|AI|6f
cajun-shrimp-sausage-and-corn.webp|AI|AI|6d
chimichurri-style-turkey-and-rice-bake-with-squash.webp|AI|AI|ed
goat-cheese-and-honey-toast.webp|AI|AI|bb
tuna-and-white-bean-dip.webp|AI|AI|d6
three-bean-vegetable-chili.webp|AI|AI|9e
eggs-baked-in-proven-al-herb-tomatoes-with-fennel.webp|AI|AI|b5
korean-beef-lettuce-wraps.webp|AI|AI|2d
buttermilk-ranch-style-chicken-stuffed-sweet-potatoes-with-peas.webp|AI|AI|7d
tofu-and-pepper-quesadillas.webp|AI|AI|b3
spinach-with-chickpeas-and-paprika.webp|AI|AI|88
moqueca-fish-stew.webp|AI|AI|3a
tuna-and-onion-pita-pizza.webp|AI|AI|13
sausage-stuffed-zucchini.webp|AI|AI|e7
eggs-baked-in-tuscan-style-mushrooms-with-fennel.webp|AI|AI|86
smoky-paprika-chickpea-stuffed-baked-potatoes-with-mushrooms.webp|AI|AI|01
lemon-oregano-bulgur-with-feta.webp|AI|AI|d2
hot-n-spicy-seasoning.webp|AI|AI|fd
roasted-cabbage-wedges.webp|AI|AI|0f
salmon-chowder.webp|AI|AI|8a
curried-pea-egg-muffins.webp|AI|AI|70
miso-ginger-tuna-patties-with-sweet-potatoes.webp|AI|AI|62
coffee-granita-style-pops.webp|AI|AI|5f
kimchi-flatbread.webp|AI|AI|49
berbere-chickpea-stuffed-sweet-potatoes.webp|AI|AI|3a
pork-chops-with-apples.webp|AI|AI|c7
seared-steak-with-garlic-mushrooms.webp|AI|AI|8a
island-curry-turkey-naan-with-tomato-and-cucumber.webp|AI|AI|f2
green-spaghetti-peruvian-style.webp|AI|AI|43
eggs-baked-in-paprika-cream-peppers-with-carrots.webp|AI|AI|c9
herb-roasted-turnips.webp|AI|AI|7f
cajun-turkey-rolls-with-cabbage.webp|AI|AI|21
italian-stuffed-peppers.webp|AI|AI|1b
eggs-baked-in-olive-and-caper-artichokes-with-fennel.webp|AI|AI|7b
cherry-chocolate-baked-oatmeal.webp|AI|AI|7f
crispy-tofu-stir-fry.webp|AI|AI|32
apple-and-cheddar-flatbread.webp|AI|AI|8d
cod-with-sausage-and-potatoes-spanish-style.webp|AI|AI|68
lemon-oregano-tuna-patties-with-potatoes.webp|AI|AI|41
chili-lime-chicken-stuffed-sweet-potatoes-with-peppers.webp|AI|AI|c3
potato-and-chorizo-style-turkey-hash-with-eggs.webp|AI|AI|1c
miso-salmon-and-cabbage-soup.webp|AI|AI|3f
falafel-style-chickpea-tacos.webp|AI|AI|c9
white-beans-with-greens.webp|AI|AI|ce
brussels-sprouts-and-ham-bowls.webp|AI|AI|05
tomato-basil-barley-skillet-with-eggs-and-eggplant.webp|AI|AI|a1
pizza-style-quesadillas.webp|AI|AI|03
shawarma-spiced-chicken-stuffed-sweet-potatoes-with-tomatoes.webp|AI|AI|48
cottage-cheese-and-peach-bowl.webp|AI|AI|88
beef-kafta.webp|AI|AI|4b
lemongrass-chicken-noodle-bowls.webp|AI|AI|b8
lamb-and-mint-quesadillas.webp|AI|AI|60
lamb-curry-with-yogurt.webp|AI|AI|32
turkey-and-sage-frittata.webp|AI|AI|f5
salmon-and-cream-cheese-wraps.webp|AI|AI|b8
peach-yogurt-pops.webp|AI|AI|99
chicken-souvlaki.webp|AI|AI|de
mango-and-lime-ricotta-toast.webp|AI|AI|a9
cajun-glazed-celery.webp|AI|AI|38
barley-and-mushroom-bowls.webp|AI|AI|7f
asparagus-and-egg-flatbread.webp|AI|AI|46
hoisin-ginger-turkey-soft-tortillas-with-crunchy-cabbage.webp|AI|AI|62
chickpea-stuffed-sweet-potatoes.webp|AI|AI|07
chili-lime-turkey-soft-tortillas-with-cabbage.webp|AI|AI|db
sour-tamarind-style-shrimp-soup.webp|AI|AI|8e
salmon-tacos-with-avocado.webp|AI|AI|ac
pear-in-orange-sauce.webp|AI|AI|94
edamame-and-corn-salad.webp|AI|AI|5b
steak-and-onion-quesadillas.webp|AI|AI|42
thai-yellow-curry-with-potatoes.webp|AI|AI|d3
mustard-thyme-chicken-stuffed-sweet-potatoes-with-peas.webp|AI|AI|d8
chickpeas-with-spinach-seville-style.webp|AI|AI|6b
black-pepper-and-lime-turkey-rolls-with-cucumber.webp|AI|AI|ee
barley-with-leeks-and-parsley.webp|AI|AI|70
eggs-baked-in-gochujang-mushrooms-with-carrots.webp|AI|AI|be
black-forest-style-baked-oatmeal.webp|AI|AI|3a
pear-and-ricotta-toast.webp|AI|AI|97
vegetable-gumbo-with-greens.webp|AI|AI|41
olive-and-caper-white-bean-tray-bake-with-cauliflower-and-tomatoes.webp|AI|AI|26
pasta-with-tomatoes-and-basil.webp|AI|AI|9e
vietnamese-shrimp-lettuce-wraps.webp|AI|AI|b9
feather-rolls.webp|AI|AI|c1
tuna-burgers.webp|AI|AI|8f
orange-cream-pops.webp|AI|AI|48
cottage-cheese-and-pineapple-bowl.webp|AI|AI|52
cajun-shrimp-stuffed-peppers.webp|AI|AI|62
yogurt-mint-drink-ayran-style.webp|AI|AI|77
tuna-and-cucumber-toast.webp|AI|AI|fa
pork-and-pinto-bean-stew.webp|AI|AI|3b
frozen-banana-cocoa-cream.webp|AI|AI|84
paneer-fried-rice.webp|AI|AI|b1
cherry-and-peach-salad.webp|AI|AI|69
honey-garlic-brown-rice-skillet-with-eggs-and-broccoli.webp|AI|AI|ca
stir-fried-cabbage-with-turmeric-and-peas.webp|AI|AI|36
vegetable-egg-bake-with-kimchi.webp|AI|AI|86
stuffed-baked-potatoes.webp|AI|AI|73
tofu-and-mushroom-lettuce-wraps.webp|AI|AI|0e
green-chile-turkey-patties-with-corn.webp|AI|AI|1c
snap-peas-with-ginger.webp|AI|AI|1a
steak-onion-and-pepper-quesadillas.webp|AI|AI|95
cherry-chocolate-chip-soft-serve.webp|AI|AI|47
mustard-paprika-bulgur-skillet-with-eggs-and-parsnips.webp|AI|AI|e7
berbere-couscous-skillet-with-eggs-and-green-beans.webp|AI|AI|7d
kimchi-and-egg-toast.webp|AI|AI|a5
kale-chips.webp|AI|AI|3c
black-pepper-and-oyster-sauce-turkey-rolls-with-crunchy-cabbage.webp|AI|AI|d6
buffalo-chicken-stuffed-sweet-potatoes-with-peppers.webp|AI|AI|1a
orange-carrot-cooler.webp|AI|AI|e9
buffalo-chicken-dip-cold.webp|AI|AI|a4
teriyaki-salmon-skewers.webp|AI|AI|ff
curried-chickpea-stuffed-potatoes.webp|AI|AI|fc
eggs-baked-in-buttermilk-ranch-style-peas-with-carrots.webp|AI|AI|30
senegalese-lemon-onion-chicken.webp|AI|AI|b3
vietnamese-shaking-beef.webp|AI|AI|ed
giniling-ground-beef-hash.webp|AI|AI|a2
eggs-baked-in-smoky-paprika-mushrooms-with-green-beans.webp|AI|AI|12
sausage-and-apple-stuffed-squash.webp|AI|AI|93
fasolada-bean-soup.webp|AI|AI|c1
peaches-with-basil-and-lemon.webp|AI|AI|fb
pina-colada-pops.webp|AI|AI|08
tuscan-style-chicken-stuffed-sweet-potatoes-with-mushrooms.webp|AI|AI|af
roasted-radishes-with-dill.webp|AI|AI|e1
baked-salmon-with-lemon.webp|AI|AI|d1
chimichurri-style-lamb-patties-with-corn.webp|AI|AI|ca
shrimp-and-corn-quesadillas.webp|AI|AI|1a
vegetable-yakisoba.webp|AI|AI|dd
peach-and-graham-parfait.webp|AI|AI|2f
eggs-baked-in-mustard-thyme-asparagus-with-carrots.webp|AI|AI|5c
peanut-and-sweet-potato-pasta.webp|AI|AI|01
lemon-oregano-turkey-pitas-with-cabbage.webp|AI|AI|ea
gochujang-cauliflower-bowls.webp|AI|AI|ae
orange-and-peach-cooler-sangria-style.webp|AI|AI|70
mushroom-and-turkey-egg-muffins.webp|AI|AI|2c
cuban-picadillo.webp|AI|AI|65
buffalo-chicken-stuffed-potatoes.webp|AI|AI|74
paneer-and-pepper-sheet-pan.webp|AI|AI|35
tuna-and-olive-toast.webp|AI|AI|5b
beef-quesadillas.webp|AI|AI|cf
chimichurri-style-beef-and-rice-bake-with-carrots.webp|AI|AI|03
shrimp-creole.webp|AI|AI|2d
peanut-shrimp-lettuce-wraps.webp|AI|AI|26
white-bean-and-tahini-pita.webp|AI|AI|0f
smoky-salmon-dip.webp|AI|AI|d5
island-curry-chicken-stuffed-sweet-potatoes-with-tomatoes.webp|AI|AI|a1
paneer-naan-pizza.webp|AI|AI|a4
tofu-satay-style-skewers.webp|AI|AI|9a
seasoned-bean-sprouts.webp|AI|AI|cd
rice-stuffed-peppers-with-paprika.webp|AI|AI|4a
sheet-pan-chicken-and-vegetables.webp|AI|AI|e3
barbecue-chicken-stuffed-sweet-potatoes.webp|AI|AI|03
lemongrass-turkey-soft-tortillas-with-crunchy-cabbage.webp|AI|AI|19
red-lentil-dal.webp|AI|AI|d6
eggs-baked-in-thai-red-curry-mushrooms-with-squash.webp|AI|AI|f1
vegetable-fried-rice.webp|AI|AI|0e
street-corn-style-toast.webp|AI|AI|25
turmeric-and-cumin-chickpea-stuffed-baked-potatoes-with-spinach.webp|AI|AI|63
mustard-paprika-glazed-parsnips.webp|AI|AI|af
smoky-pepper-turkey-pitas-with-cabbage.webp|AI|AI|68
dirty-rice.webp|AI|AI|f4
black-bean-and-corn-stir-fry.webp|AI|AI|f6
greek-chicken-bowls.webp|AI|AI|0b
tuna-tacos.webp|AI|AI|f7
chimichurri-style-turkey-patties-with-potatoes.webp|AI|AI|f9
cheddar-and-pickle-sandwich.webp|AI|AI|5e
paneer-and-spinach-rice-bowls.webp|AI|AI|5e
banana-chocolate-chip-baked-oatmeal.webp|AI|AI|13
german-potato-soup.webp|AI|AI|5d
island-curry-chickpea-tray-bake-with-squash-and-tomatoes.webp|AI|AI|b5
pancit-noodles.webp|AI|AI|7b
eggs-baked-in-jerk-spiced-pineapple-with-cabbage.webp|AI|AI|5f
chili-lime-brown-rice-skillet-with-eggs-and-potatoes.webp|AI|AI|39
sweet-and-hot-walnuts.webp|AI|AI|c5
pork-with-orange-and-garlic.webp|AI|AI|ba
tuna-and-tomato-quesadillas.webp|AI|AI|2c
thai-red-curry-shrimp.webp|AI|AI|47
chili-popcorn.webp|AI|AI|93
shrimp-quesadillas.webp|AI|AI|48
coconut-chickpea-curry.webp|AI|AI|74
couscous-with-almonds-and-parsley.webp|AI|AI|05
paprika-cream-chicken-stuffed-sweet-potatoes-with-mushrooms.webp|AI|AI|6e
breakfast-for-dinner-sausage-tacos.webp|AI|AI|c3
paneer-and-spinach-quesadillas.webp|AI|AI|42
citrus-mojo-turkey-soft-tortillas-with-tomato-and-cucumber.webp|AI|AI|ac
beet-and-coconut-curry.webp|AI|AI|6a
shrimp-boil-style-sheet-pan.webp|AI|AI|95
carrot-and-cream-cheese-sandwich.webp|AI|AI|f7
pimento-style-cheese-pasta.webp|AI|AI|a5
tomato-basil-chicken-stuffed-sweet-potatoes-with-mushrooms.webp|AI|AI|ee
mashed-pea-and-mint-toast.webp|AI|AI|a6
thai-red-curry-turkey-soft-tortillas-with-crunchy-cabbage.webp|AI|AI|8c
eggs-baked-in-shawarma-spiced-peppers-with-eggplant.webp|AI|AI|28
jerk-spiced-chicken-stuffed-sweet-potatoes-with-corn.webp|AI|AI|ba
crunchy-soy-edamame.webp|AI|AI|92
tortilla-pizzas-with-black-beans.webp|AI|AI|b6
berry-tofu-smoothie.webp|AI|AI|1b
tahini-and-date-toast.webp|AI|AI|55
chicken-grape-and-brown-rice-salad.webp|AI|AI|80
eggs-baked-in-smoky-tomato-and-thyme-corn-with-green-beans.webp|AI|AI|02
thai-red-curry-salmon.webp|AI|AI|0d
teriyaki-salmon.webp|AI|AI|60
couscous-with-olives-and-sun-dried-tomatoes.webp|AI|AI|ba
worcestershire-and-thyme-barley-skillet-with-eggs-and-potatoes.webp|AI|AI|b4
chickpea-tacos.webp|AI|AI|13
whole-wheat-soda-scones.webp|AI|AI|d3
paneer-and-pepper-stir-fry.webp|AI|AI|9d
blackened-fish-tacos.webp|AI|AI|ce
mapo-style-tofu.webp|AI|AI|5e
thai-peanut-turkey-rolls-with-crunchy-cabbage.webp|AI|AI|4f
thyme-and-pepper-walnuts.webp|AI|AI|d8
peruvian-creamy-chicken.webp|AI|AI|91
pork-with-celery-and-lemon.webp|AI|AI|90
eggs-baked-in-tomato-basil-mushrooms-with-fennel.webp|AI|AI|6f
ethiopian-spiced-red-lentils.webp|AI|AI|42
vegetable-coconut-curry-thai-style.webp|AI|AI|f8
citrus-vegetables.webp|AI|AI|17
gochujang-tofu-lettuce-wraps.webp|AI|AI|9d
avocado-lime-pops.webp|AI|AI|77
peanut-butter-banana-smoothie-usda-kitchen.webp|AI|AI|a5
moroccan-spiced-chicken-stuffed-sweet-potatoes-with-peppers.webp|AI|AI|a8
chimichurri-style-bulgur-skillet-with-eggs-and-potatoes.webp|AI|AI|1b
zucchini-ribbon-salad.webp|AI|AI|24
chicken-and-shrimp-pancit-with-cabbage.webp|AI|AI|a0
salmon-and-spinach-coconut-curry.webp|AI|AI|7e
ricotta-honey-and-peach-toast.webp|AI|AI|c3
worcestershire-and-thyme-glazed-parsnips.webp|AI|AI|26
smoky-paprika-chicken-stuffed-sweet-potatoes-with-peas.webp|AI|AI|70
thai-red-curry-chickpea-tray-bake-with-squash-and-snap-peas.webp|AI|AI|94
buffalo-turkey-patties-with-carrots.webp|AI|AI|df
spicy-korean-chicken-stew.webp|AI|AI|9a
salted-mint-and-cumin-lassi-style-cooler.webp|AI|AI|9e
bulgogi-style-turkey-rolls-with-cucumber.webp|AI|AI|29
cauliflower-and-breadcrumb-pasta.webp|AI|AI|7e
worcestershire-walnuts.webp|AI|AI|fe
jerk-chicken-stuffed-sweet-potatoes.webp|AI|AI|77
edamame-and-miso-toast.webp|AI|AI|0b
cajun-shrimp-and-pepper-quesadillas.webp|AI|AI|91
honey-garlic-turkey-patties-with-carrots.webp|AI|AI|fa
eggs-baked-in-smoky-pepper-zucchini-with-carrots.webp|AI|AI|9f
brown-rice-with-cranberries-and-pecans.webp|AI|AI|81
kale-and-walnut-pasta.webp|AI|AI|2b
lemon-oregano-chicken-stuffed-baked-potatoes-with-tomatoes.webp|AI|AI|ab
peas-with-mint.webp|AI|AI|91
blackened-catfish-style-potato-hash.webp|AI|AI|e1
kiwi-pops.webp|AI|AI|ed
chili-lime-tuna-patties-with-potatoes.webp|AI|AI|d4
tuna-melt-quesadillas.webp|AI|AI|a3
eggs-baked-in-worcestershire-and-thyme-mushrooms-with-leeks.webp|AI|AI|93
mushroom-and-pea-curry.webp|AI|AI|cd
herb-packed-egg-bake-kuku-style.webp|AI|AI|af
maple-mustard-barley-skillet-with-eggs-and-parsnips.webp|AI|AI|a7
caramel-pork-and-eggs.webp|AI|AI|d0
chimichurri-style-chicken-stuffed-sweet-potatoes-with-corn.webp|AI|AI|f2
berbere-chicken-stuffed-sweet-potatoes-with-tomatoes.webp|AI|AI|c9
garlic-butter-shrimp.webp|AI|AI|32
lemongrass-tofu.webp|AI|AI|34
`;
const PHOTO_FAR = new Set(["caramel-sauce","couscous-salad-with-chickpeas","turkey-and-barley-salad","tuna-noodle-casserole","barley-with-cabbage-and-bacon","turkey-sausage-style-scramble","chorizo-style-turkey-scramble","pumpkin-parfait","lemon-dill-salmon-skewers","cajun-sausage-and-rice-stuffed-peppers","worcestershire-and-thyme-chicken-stuffed-sweet-potatoes-with-peas","honey-garlic-chicken-stuffed-sweet-potatoes-with-asparagus","teriyaki-brown-rice-skillet-with-eggs-and-broccoli","shawarma-spiced-couscous-skillet-with-eggs-and-cauliflower","mustard-thyme-bulgur-skillet-with-eggs-and-fennel","eggs-baked-in-chimichurri-style-peppers-with-carrots","maple-mustard-turkey-rolls-with-cabbage","maple-mustard-glazed-parsnips","peach-basil-lemonade","honey-garlic-beef-patties-with-snap-peas"]);
const PHOTO_OF = {"oven-fish-and-chips":476,"chicken-enchiladas":477,"creamy-coleslaw":1958,"skillet-cornbread":478,"garlic-shrimp-in-olive-oil":479,"shrimp-and-grits":480,"beef-and-mushroom-japchae":93,"beef-japchae":481,"japchae-glass-noodles":482,"vegetable-japchae":482,"bibimbap-with-mushrooms-and-spinach":483,"bibimbap":1972,"lomo-saltado":484,"black-bean-arepas":485,"steak-with-chimichurri":486,"skillet-paella-with-chicken-and-shrimp":487,"jerk-style-chicken":488,"ropa-vieja":489,"quick-chicken-pho":490,"chicken-pho":491,"vietnamese-beef-noodle-soup":492,"beef-pho":1400,"thai-basil-chicken-rice-bowls":493,"thai-basil-chicken":493,"ham-banh-mi-style-sandwich":494,"hot-and-sour-shrimp-soup-thai-style":495,"coconut-chicken-soup":496,"shrimp-pad-thai":1857,"cashew-chicken":497,"chicken-with-cashews-and-celery":497,"kung-pao-chicken":1784,"kung-pao-style-chicken-bowls":1783,"sweet-and-sour-chicken-skillet":498,"coq-au-vin":499,"pozole-style-pork-and-corn-soup":500,"tortilla-soup-with-chicken":501,"chicken-tortilla-soup":502,"fish-sinigang":503,"pork-sinigang":504,"sinigang-style-shrimp-soup":505,"beef-caldereta-with-peppers-and-olives":506,"arroz-caldo":507,"jollof-rice":508,"fattoush":509,"mujadara-lentils-and-rice":510,"pork-souvlaki-with-pita":511,"avgolemono-chicken-soup":512,"pasta-e-fagioli":1795,"zucchini-tomato-and-pasta-soup":513,"rice-with-lemon-and-parmesan":514,"homemade-pizza":1927,"caprese-salad-with-arugula":515,"caprese-salad-with-balsamic-style-vinegar":516,"chicken-parmesan-pasta-bake":517,"chicken-parmesan-skillet":518,"sauerbraten-style-beef":519,"sausage-with-sauerkraut-and-apples":520,"sausages-with-apples-and-sauerkraut":521,"beef-rouladen":522,"tandoori-style-chicken":523,"tandoori-chicken-tikka":524,"aloo-gobi":525,"teriyaki-chicken-bowls":526,"pork-yakisoba":527,"chicken-katsu-style-curry":528,"gyudon-beef-bowl":1974,"beef-and-onion-gyudon-style":529,"feijoada":530,"weeknight-feijoada":531,"creole-jambalaya":356,"glazed-meatloaf":260,"stovetop-mac-and-cheese":532,"cincinnati-style-chili":533,"weeknight-beef-chili":534,"chicken-noodle-soup":535,"slow-cooker-pulled-pork":536,"spicy-okra":537,"spiced-roasted-okra":269,"callaloo-style-spinach-and-coconut-soup":538,"rice-and-peas":539,"falafel-spiced-bowls":540,"chicken-satay-style-skewers":541,"chicken-satay-with-peanut-sauce":542,"beef-bulgogi":1735,"classic-lasagna":543,"mushroom-risotto":544,"spaghetti-carbonara":545,"penne-all-arrabbiata":546,"eggplant-parmesan":547,"caponata":548,"rosemary-focaccia":549,"baked-arancini":550,"linguine-with-clams":551,"huevos-rancheros":552,"chilaquiles-rojos":553,"beef-and-bean-burritos":554,"loaded-beef-nachos":555,"tres-leches-cake":556,"french-toast":557,"apple-pie":558,"pumpkin-pie":559,"maple-pecan-pie":560,"key-lime-pie":561,"new-york-cheesecake":562,"chicken-pot-pie":563,"sloppy-joes":564,"buffalo-wings":565,"oven-barbecue-ribs":566,"new-england-clam-chowder":567,"crispy-hash-browns":568,"eggs-benedict":569,"green-bean-casserole":570,"reuben-sandwich":571,"meatball-sub":572,"thanksgiving-bread-stuffing":573,"cranberry-sauce":574,"buttermilk-fried-chicken":575,"biscuits-and-sausage-gravy":576,"chicken-and-waffles":577,"chicken-fried-steak-with-cream-gravy":578,"chicken-and-dumplings":579,"southern-fried-catfish":580,"fried-green-tomatoes":581,"hush-puppies":582,"hoppin-john":583,"peach-cobbler":584,"sweet-potato-pie":585,"fried-shrimp-po-boy":586,"beignets":587,"fish-and-shrimp-cioppino":588,"cr-pes-with-lemon-and-sugar":589,"cheese-souffl-":590,"potato-gratin-dauphinois":591,"croque-madame":592,"cherry-clafoutis":593,"apple-tarte-tatin":594,"vichyssoise":595,"bouillabaisse":596,"bangers-and-mash-with-onion-gravy":597,"cottage-pie":346,"toad-in-the-hole":598,"full-english-breakfast":599,"baked-scotch-eggs":600,"kedgeree":601,"yorkshire-puddings":602,"cornish-pasties":603,"jamaican-beef-patties":604,"arroz-con-pollo":605,"tostones-with-garlic-sauce":606,"mofongo":462,"cuban-sandwich":607,"pernil-roast-pork":608,"pork-and-cabbage-potstickers":609,"wonton-soup":610,"baked-egg-rolls":611,"chicken-congee":612,"scallion-pancakes":613,"egg-foo-young":614,"char-siu-roast-pork":615,"lumpiang-shanghai":616,"chicken-tinola":617,"pork-sisig":618,"leche-flan":619,"k-sesp-tzle":620,"apple-strudel":621,"soft-pretzels":622,"german-potato-salad-with-bacon":623,"spanakopita":624,"pastitsio":625,"baklava":626,"gemista-stuffed-tomatoes-and-peppers":627,"chicken-biryani":628,"vegetable-biryani":629,"baked-potato-and-pea-samosas":630,"homemade-garlic-naan":631,"okonomiyaki":632,"tuna-mayo-onigiri":633,"shrimp-and-vegetable-tempura":634,"chicken-karaage":635,"pork-gyoza":636,"california-rolls":637,"beef-sukiyaki":638,"kimbap":639,"korean-fried-chicken":640,"baked-beef-empanadas":641,"bean-and-cheese-pupusas":642,"cooked-shrimp-ceviche":643,"beef-milanesa":644,"brigadeiros":645,"imam-bayildi":646,"shrimp-saganaki":647,"koshari":648,"baked-kibbeh":649,"manakish-with-herbs-and-sesame":650,"chicken-kabsa":651,"bobotie":652,"bunny-chow":653,"peri-peri-chicken":654,"patatas-bravas":655,"ham-croquetas":656,"churros-with-chocolate-sauce":657,"salmorejo":658,"thai-green-curry-with-chicken":659,"mango-sticky-rice":660,"fresh-summer-rolls-with-shrimp":661,"b-n-ch-grilled-pork-with-noodles":662,"vietnamese-iced-coffee":663,"salade-ni-oise":102,"misir-wat":1824,"thai-fish-cakes":453,"saag-aloo":444,"fettuccine-alfredo":1848,"penne-alla-vodka":664,"spinach-and-ricotta-stuffed-shells":665,"cheese-manicotti":666,"pasta-primavera":210,"gnocchi-alla-sorrentina":1854,"tiramisu":667,"vanilla-panna-cotta-with-berries":668,"almond-biscotti":669,"affogato":670,"tamale-pie":671,"queso-fundido-with-sausage":672,"baked-chiles-rellenos":673,"crispy-chicken-flautas":674,"slow-cooked-beef-barbacoa":675,"bean-and-beef-sopes":676,"corn-dogs":677,"monte-cristo-sandwich":678,"patty-melt":679,"chili-cheese-dogs":680,"cheeseburger-sliders":681,"deviled-eggs":682,"ambrosia-salad":683,"bread-pudding-with-vanilla-sauce":684,"crispy-rice-cereal-treats":685,"red-velvet-cake":686,"classic-pound-cake":687,"dutch-baby-pancake":688,"strawberry-shortcake":689,"cherry-pie":690,"chocolate-cupcakes-with-chocolate-frosting":691,"classic-vanilla-milkshake":692,"cooked-eggnog":693,"berry-trifle":694,"eton-mess":695,"banoffee-pie":696,"little-mince-pies":697,"homemade-crumpets":698,"cullen-skink":699,"beef-wellington":700,"pecan-pralines":701,"king-cake":702,"low-country-shrimp-boil":703,"shrimp-remoulade":704,"bananas-foster-without-the-flames":705,"fried-johnny-cakes":706,"caribbean-rum-cake":707,"trinidad-doubles":708,"chicken-curry-roti":709,"hong-shao-rou-red-braised-pork":710,"steamed-fish-with-ginger-and-scallion":711,"twice-cooked-pork":712,"baked-char-siu-buns":713,"pork-and-shrimp-shumai":714,"crispy-vegetable-spring-rolls":715,"salt-and-pepper-shrimp":716,"pancit-palabok":717,"pork-tocino":718,"turon-banana-rolls":719,"halo-halo":720,"lechon-kawali":721,"champorado-chocolate-rice-porridge":722,"tortang-talong-eggplant-omelet":723,"cr-me-br-l-e":724,"lemon-madeleines":725,"dark-chocolate-mousse":726,"chocolate-clairs":727,"profiteroles-with-chocolate-sauce":728,"steak-frites":729,"moules-marini-res":730,"sole-meuni-re":731,"pissaladi-re-onion-tart":732,"pot-au-feu":733,"goug-res-cheese-puffs":734,"sugar-palmiers":735,"currywurst":736,"j-gerschnitzel":737,"k-nigsberger-klopse-meatballs":738,"rote-gr-tze-red-berry-pudding":739,"zwiebelkuchen-onion-and-bacon-tart":740,"stollen-christmas-bread":741,"tiropita-cheese-pie":742,"loukoumades-honey-puffs":743,"galaktoboureko-custard-pie":744,"briam-roasted-vegetables":745,"skordalia-garlic-potato-dip":746,"lamb-kleftiko":747,"pork-gyros-with-tzatziki":312,"onion-bhajis":748,"mixed-vegetable-pakoras":749,"masala-dosa":750,"steamed-idli":751,"pav-bhaji":752,"aloo-paratha":753,"chapati":754,"gulab-jamun":755,"carrot-halwa":756,"malai-kofta":757,"sambar":758,"vegetable-upma":759,"chicken-madras":760,"besan-ladoo":761,"chawanmushi-savory-custard":762,"dorayaki-pancakes-with-sweet-beans":763,"hayashi-rice":764,"tamagoyaki-rolled-omelet":765,"shabu-shabu":766,"haemul-pajeon-seafood-pancake":767,"bossam-boiled-pork-wraps":768,"budae-jjigae-army-stew":769,"mandu-korean-dumplings":770,"gyeran-jjim-steamed-eggs":771,"papa-a-la-huanca-na":772,"causa-potato-terrine-with-tuna":773,"chorip-n-with-chimichurri":774,"salchipapas":775,"bandeja-paisa":776,"pastel-de-choclo":777,"coxinha-chicken-croquettes":778,"cachapas-corn-pancakes-with-cheese":779,"teque-os-cheese-sticks":780,"-lb-r-turkish-eggs-with-yogurt":781,"adana-kebab":782,"b-rek-with-cheese-and-spinach":783,"manti-dumplings-with-yogurt":784,"mussels-saganaki":785,"spinach-fatayer":786,"sfiha-open-meat-pies":787,"knafeh-cheese-pastry":788,"maqluba-upside-down-rice":789,"tahdig-crispy-persian-rice":790,"zereshk-polo-ba-morgh":791,"moin-moin-bean-pudding":792,"akara-bean-fritters":793,"waakye-rice-and-beans":794,"puff-puff":795,"ugali":796,"sukuma-wiki":797,"githeri-corn-and-beans":798,"swahili-beef-pilau":799,"malva-pudding":800,"milk-tart-melktert":801,"ethiopian-beef-tibs":802,"chicken-bastilla":803,"nashville-hot-chicken":804,"hummingbird-cake":805,"buttermilk-pie":806,"southern-corn-pudding":807,"crema-catalana":808,"torrijas":809,"calamares-fritos":810,"ensaladilla-rusa":811,"empanada-gallega-with-tuna":812,"spanish-meatballs-in-tomato-sauce":813,"tarta-de-santiago-almond-cake":814,"basque-burnt-cheesecake":815,"marmitako-tuna-and-potato-stew":816,"nam-tok-beef-salad":817,"khai-jiao-thai-omelet":818,"gai-yang-grilled-chicken":819,"bananas-in-coconut-milk":820,"thai-iced-tea":821,"rad-na-noodles-with-gravy":822,"b-nh-x-o-crispy-pancakes":823,"c-m-t-m-grilled-pork-chops-with-broken-rice":824,"c-kho-caramelized-fish":825,"th-t-kho-pork-and-eggs":826,"ch-gi-fried-spring-rolls":827,"canh-chua-sour-fish-soup":828,"b-n-th-t-n-ng-noodle-bowls":829,"bucatini-all-amatriciana":830,"horchata":831,"classic-tuna-noodle-casserole":832,"crab-fried-rice-khao-pad-pu":833,"easy-chocolate-fudge":834,"no-churn-vanilla-ice-cream":835,"moo-ping-grilled-pork-skewers":836,"sausage-and-mozzarella-calzones":837,"gallo-pinto":838,"samgyetang-ginseng-style-chicken-soup":839,"doenjang-jjigae":840,"mandazi":841,"glazed-baked-donuts":842,"chicken-fatteh":843,"turkish-pide-with-ground-lamb":844,"codfish-fritters":845,"maamoul-date-cookies":846,"oven-braised-beef-brisket":257,"alcohol-free-sangria":1642,"gomen-spiced-collards":797,"sicilian-cannoli":847,"stracciatella-egg-and-spinach-soup":848,"ricotta-ravioli-with-tomato-sauce":849,"zeppole-italian-doughnuts":850,"pasta-alla-norma":851,"spaghetti-aglio-e-olio":852,"maryland-crab-cakes":853,"philly-cheesesteaks":468,"french-dip-sandwiches":854,"snickerdoodles":455,"cinnamon-rolls-with-icing":855,"baked-jalape-o-poppers":856,"loaded-potato-skins":857,"crispy-onion-rings":858,"chicken-la-king":859,"salisbury-steak-with-mushroom-gravy":860,"angel-food-cake":861,"chocolate-whoopie-pies":862,"oven-s-mores":863,"funnel-cakes":864,"monkey-bread":865,"baked-alaska":866,"sopa-de-lima":867,"cochinita-pibil":868,"tostadas-de-tinga":869,"salsa-verde":870,"esquites-corn-in-a-cup":871,"capirotada-bread-pudding":872,"conchas-pan-dulce":873,"sticky-toffee-pudding":874,"victoria-sponge":875,"steak-pie":876,"treacle-tart":877,"bakewell-tart":878,"sausage-rolls":879,"spotted-dick-with-custard":880,"barmbrack-irish-tea-bread":881,"pain-perdu":882,"xiaolongbao-soup-dumplings":883,"hong-kong-egg-tarts":884,"lion-s-head-meatballs":885,"dry-fried-green-beans":886,"soy-sauce-chicken":887,"jian-dui-sesame-balls":888,"laziji-chongqing-chili-chicken":889,"zhajiangmian-noodles-with-bean-sauce":890,"hainanese-chicken-rice":891,"pinakbet-vegetable-stew":892,"filipino-menudo":893,"pandesal":894,"ensaymada":895,"tartiflette":896,"all-butter-croissants":897,"cr-pes-suzette-without-the-flames":898,"french-macarons":899,"navarin-of-lamb":900,"choucroute-garnie":901,"galettes-bretonnes-butter-cookies":902,"paris-brest":903,"poulet-basquaise":904,"aligot-cheesy-mashed-potatoes":905,"chicken-cordon-bleu":906,"maultaschen-in-broth":907,"reibekuchen-with-applesauce":908,"sweet-schupfnudeln-potato-noodles":909,"bienenstich-bee-sting-cake":910,"linsensuppe-lentil-and-sausage-soup":911,"gulaschsuppe":912,"spargel-with-hollandaise":913,"kohlrouladen-cabbage-rolls":914,"berliner-jam-doughnuts":915,"cherry-streuselkuchen-crumb-cake":916,"semmelkn-del-bread-dumplings":917,"schw-bischer-kartoffelsalat-warm-potato-salad":918,"german-chocolate-cake":919,"dolmades-stuffed-grape-leaves-with-rice":920,"kourabiedes-almond-snow-cookies":921,"melomakarona-honey-cookies":922,"bougatsa-custard-pie":923,"gigantes-plaki-baked-giant-beans":924,"spanakorizo-spinach-rice":925,"koulourakia-easter-cookies":51,"jalebi":926,"kadai-paneer":927,"chole-bhature":928,"vada-pav":929,"dhokla":930,"poha-flattened-rice-with-peanuts":931,"puri-bhaji":932,"bhel-puri":933,"medu-vada-lentil-doughnuts":934,"vegetable-uttapam":935,"rasmalai":936,"haleem-slow-cooked-beef-and-grains":937,"nihari-beef-stew":938,"jeera-aloo-cumin-potatoes":939,"chicken-65":940,"ven-pongal-savory-rice-and-lentils":941,"shahi-paneer":942,"navratan-korma":943,"takoyaki-style-squid-balls":944,"katsudon":945,"zaru-soba-cold-noodles":946,"agedashi-tofu":947,"tonjiru-pork-miso-soup":948,"oden-winter-hot-pot":949,"green-tea-latte":950,"ochazuke-tea-over-rice":951,"kakiage-vegetable-tempura":952,"tsukune-chicken-meatball-skewers":953,"ebi-fry-breaded-shrimp":954,"korokke-potato-croquettes":955,"hambagu-steak":956,"taiyaki-style-filled-pancakes":957,"melonpan":958,"daifuku-mochi":959,"nasu-dengaku-miso-eggplant":960,"champuru-stir-fry-with-zucchini":961,"hiyashi-chuka-cold-ramen":962,"tantanmen-spicy-sesame-ramen":963,"souffl-pancakes-with-berries":964,"tteokbokki-spicy-rice-cakes":965,"mul-naengmyeon-cold-noodles-in-broth":966,"sundubu-jjigae-soft-tofu-stew":967,"samgyeopsal-grilled-pork-belly":968,"jajangmyeon-black-bean-noodles":969,"dakgalbi-spicy-stir-fried-chicken":970,"yukgaejang-spicy-beef-soup":971,"jjimdak-braised-soy-chicken":972,"kongnamul-muchim-seasoned-bean-sprouts":973,"jjamppong-spicy-seafood-noodle-soup":974,"tteokguk-rice-cake-soup":975,"bibim-guksu-spicy-cold-noodles":976,"patbingsu-shaved-ice-with-red-beans":977,"kalguksu-knife-cut-noodle-soup":978,"korean-corn-dogs":979,"dakkochi-chicken-skewers":1921,"p-o-de-queijo-cheese-puffs":980,"anticuchos-beef-skewers":981,"picarones-pumpkin-doughnuts":982,"chivito-steak-sandwich":983,"farofa-toasted-crumbs-with-bacon":984,"casado-costa-rican-lunch-plate":985,"baleadas":986,"provoleta-grilled-cheese-with-oregano":987,"completo-chilean-hot-dogs":988,"llapingachos-potato-and-cheese-patties":989,"salte-as-bolivian-empanadas":990,"iskender-kebab":991,"k-s-r-turkish-bulgur-salad":992,"h-nkar-be-endi-lamb-over-creamy-eggplant":993,"f-r-n-s-tla-baked-rice-pudding":994,"simit-sesame-bread-rings":995,"g-zleme-with-spinach-and-feta":996,"cac-k-yogurt-and-cucumber":997,"revani-semolina-syrup-cake":998,"ful-medames":999,"mansaf-lamb-in-yogurt-sauce":1000,"chicken-mandi":1001,"kebab-koobideh":1002,"tahchin-saffron-rice-cake-with-chicken":1003,"ash-reshteh-noodle-and-bean-soup":1004,"tahini-halva":1005,"mutabbal-smoky-eggplant-dip":1006,"kubbeh-in-beet-soup":1007,"musakhan-sumac-chicken":1008,"chicken-machboos":1009,"jujeh-kabab-saffron-chicken":1010,"mirza-ghasemi-eggplant-and-egg":1011,"egusi-soup":1012,"quick-injera-style-flatbreads":1013,"piri-piri-chicken":1014,"kelewele-spicy-fried-plantains":1015,"kachumbari-tomato-and-onion-salad":1016,"vetkoek-fried-bread":1017,"efo-riro-spinach-stew":1018,"rolex-ugandan-egg-and-chapati-wrap":1019,"msemen-moroccan-square-pancakes":1020,"sfenj-moroccan-doughnuts":1021,"southern-chess-pie":1022,"succotash-with-shrimp":1023,"southern-tomato-pie":1024,"crispy-fried-okra":1025,"country-captain-chicken":1026,"cornbread-dressing":1027,"fried-pickle-spears":1028,"ajo-blanco-almond-soup":1029,"fideu-seafood-noodles":1030,"escalivada-roasted-vegetables":1031,"blistered-green-peppers-padr-n-style":1032,"leche-frita-fried-milk":1033,"empanadillas-de-at-n":1034,"rabo-de-toro-style-braised-beef":1035,"pollo-al-ajillo-garlic-chicken":1036,"bocadillo-de-calamares":1037,"natillas-spanish-custard":1038,"som-tam-green-papaya-salad":1039,"pad-kra-pao-basil-beef-with-fried-egg":1040,"khao-man-gai-chicken-and-rice":1041,"yum-woon-sen-glass-noodle-salad":1042,"mee-krob-crispy-noodles":1043,"thai-boat-noodle-soup":1044,"tod-mun-pla-thai-fish-cakes":1045,"umm-ali-bread-pudding":1046,"sabich-eggplant-and-egg-pita":1047,"mississippi-mud-pie":1048,"ph-g-chicken-noodle-soup":490,"cao-l-u-pork-noodles":1049,"m-qu-ng-turmeric-noodles":1050,"b-nh-flan-with-coffee-caramel":619,"b-n-ri-u-crab-and-tomato-noodle-soup":1051,"nem-n-ng-pork-skewers":1052,"b-nh-kh-t-mini-savory-pancakes":1053,"b-nh-bao-steamed-pork-buns":1054,"c-m-chi-n-fried-rice":1055,"stir-fried-greens-with-garlic-rau-mu-ng-x-o-t-i":1056,"g-i-cu-n-shrimp-and-pork-summer-rolls":1057,"nyama-choma-grilled-lamb":1058,"enfrijoladas":1059,"potato-and-cheese-pierogi-with-bacon":1060,"beef-borscht":1061,"chicken-kiev":1062,"blini-thin-pancakes":1063,"bigos-hunter-s-stew":1064,"go-bki-cabbage-rolls":1065,"-urek-sour-rye-soup":1066,"pelmeni-meat-dumplings":1067,"solyanka-sausage-and-pickle-soup":1068,"okroshka-cold-summer-soup":1069,"olivier-potato-salad":1070,"syrniki-cheese-pancakes":1071,"medovik-honey-cake":1072,"adjarian-khachapuri-cheese-boats":1073,"khinkali-georgian-soup-dumplings":1074,"lamb-plov":1075,"lobio-georgian-bean-stew":1076,"kharcho-beef-and-rice-soup":1077,"sarmale-with-polenta":1078,"m-m-lig-with-cheese-and-bacon":1079,"-evapi-grilled-sausages":1080,"cheese-burek":1081,"ajvar-roasted-pepper-spread":1082,"palacsinta-with-chocolate":1083,"l-ngos-fried-bread":1084,"dobos-torte":1085,"ovocn-knedl-ky-fruit-dumplings":1086,"sv-kov-beef-in-cream-sauce":1087,"trdeln-k-chimney-cakes":1088,"draniki-potato-pancakes":1089,"kotlety-pan-fried-meat-patties":1090,"gravlax-with-mustard-sauce":1091,"janssons-frestelse-potato-gratin":1092,"sm-rrebr-d-open-sandwiches":1093,"frikadeller-with-parsley-potatoes":1094,"-bleskiver-pancake-balls":1095,"potato-lefse":1096,"karelian-pies-with-egg-butter":1097,"kanelbullar-cinnamon-buns":1098,"semlor-cream-buns":1099,"-rtsoppa-yellow-pea-soup":1100,"lohikeitto-salmon-soup":1101,"risalamande-rice-pudding-with-cherries":1102,"boerenkool-stamppot-kale-mash":1103,"bitterballen-beef-croquettes":1104,"poffertjes-mini-pancakes":1105,"stroopwafels":1106,"chicken-waterzooi":1107,"carbonade-flamande-beef-stew":1108,"li-ge-waffles":1109,"cheese-fondue":1110,"z-rcher-geschnetzeltes-with-r-sti":1111,"wiener-schnitzel":1112,"tafelspitz-boiled-beef":1113,"sachertorte":1114,"caldo-verde":1115,"bacalhau-br-s":1116,"francesinha-sandwich":1117,"past-is-de-nata-custard-tarts":1118,"bifanas-garlic-pork-sandwiches":1119,"arroz-de-marisco-seafood-rice":1120,"arroz-doce-cinnamon-rice-pudding":1121,"am-ijoas-bulh-o-pato-clams":1122,"matzo-ball-soup":1123,"latkes-with-applesauce":1124,"challah-bread":1125,"rugelach":1126,"savory-noodle-kugel":1127,"cheese-blintzes-with-cherries":1128,"chocolate-babka":1129,"bagels-with-lox-and-cream-cheese":1130,"hamantaschen":1131,"sufganiyot-jelly-doughnuts":1132,"charoset-with-apples-and-walnuts":1133,"tzimmes-with-carrots-and-sweet-potatoes":1134,"nasi-goreng-with-fried-egg":1135,"beef-rendang":1136,"gado-gado-with-peanut-sauce":1137,"laksa-coconut-curry-noodle-soup":1138,"roti-canai-with-dal":1139,"nasi-lemak-coconut-rice-plate":1140,"char-kway-teow-stir-fried-noodles":1141,"singapore-chilli-crab":1142,"bak-kut-teh-pork-rib-soup":1143,"mie-goreng-fried-noodles":1144,"soto-ayam-turmeric-chicken-soup":1145,"ayam-penyet-smashed-fried-chicken":1146,"pisang-goreng-banana-fritters":1147,"kaya-toast-with-coconut-jam":1148,"martabak-stuffed-pancake":1149,"bakso-meatball-noodle-soup":1150,"fish-amok-steamed-coconut-curry":1151,"lok-lak-beef-with-lime-pepper-sauce":1152,"mohinga-burmese-fish-noodle-soup":1153,"momo-dumplings-with-tomato-chutney":1154,"dal-bhat-with-vegetable-curry":1155,"kottu-roti-with-chicken":1156,"hoppers-with-egg":1157,"pavlova-with-kiwi-and-strawberries":1158,"lamingtons":1159,"canadian-butter-tarts":1160,"poutine":1161,"tourti-re-meat-pie":1162,"nanaimo-bars":1163,"pork-tamales":1164,"mooncakes-with-sweet-bean-filling":1165,"crispy-pata-style-pork":1166,"puto-cheese-steamed-cakes":1167,"french-financiers":1168,"far-breton-prune-custard-cake":1169,"-le-flottante-floating-islands":1170,"g-teau-basque":1171,"canel-s-de-bordeaux":1172,"labskaus-sailor-s-hash":1173,"donauwelle-cherry-and-chocolate-cake":1174,"tacu-tacu-rice-and-bean-cakes":1175,"dulce-de-leche":1176,"ac-l-ezme-spicy-tomato-salad":1177,"k-fte-with-fries":1178,"toum-garlic-sauce":1179,"koeksisters-syrup-soaked-braids":1180,"matoke-stewed-green-bananas":1181,"moroccan-beef-brochettes":1182,"cheesy-hash-brown-casserole":1183,"b-nh-cu-n-steamed-rice-rolls":1184,"ch-o-g-chicken-rice-porridge":1185,"avocado-smoothie-sinh-t-b-":1186,"farinata-chickpea-flatbread":1187,"eggplant-rollatini":1188,"clams-casino":1189,"crostata-with-jam":1190,"pizzelle-waffle-cookies":1191,"amaretti-cookies":1192,"tortellini-in-brodo":1193,"risotto-alla-milanese":1194,"seafood-risotto":1195,"piadina-flatbread-sandwiches":1196,"pigs-in-a-blanket":1197,"twice-baked-potatoes":1198,"brown-sugar-glazed-ham":1199,"loco-moco":1200,"spam-musubi":1201,"a-a-bowls":1202,"frosted-sugar-cookies":1203,"molded-berry-gelatin-salad":1204,"coconut-cream-pie":1205,"banana-cream-pie":1206,"lemon-meringue-pie":1207,"boston-cream-pie":1208,"pineapple-upside-down-cake":1209,"popovers":1210,"chocolate-chip-cookie-ice-cream-sandwiches":1211,"orecchiette-with-broccoli-and-sausage":1212,"pappardelle-with-beef-rag-":1213,"pasta-alla-gricia":1214,"vanilla-semifreddo-with-chocolate-sauce":1215,"mediterranean-seven-layer-dip":1743,"thukpa-noodle-soup":1216,"sel-roti-sweet-rice-rings":1217,"chatamari-rice-crepes-with-spiced-beef":1218,"sri-lankan-chicken-curry":1219,"kiribath-coconut-milk-rice":1220,"choila-spiced-grilled-chicken":1221,"beet-and-coconut-stir-fry":1222,"chicken-parmi-with-chips-and-salad":1223,"steak-and-cheese-pies":1224,"damper-bread-with-golden-butter":1225,"montreal-style-bagels":1226,"pumpkin-and-potato-soup":1227,"pouding-ch-meur-maple-pudding-cake":1228,"vanilla-slice":1229,"zucchini-slice-with-bacon":1230,"hedgehog-slice":1231,"skillet-bannock":1232,"hutspot-with-pork-chops":1233,"moules-frites":1234,"brussels-waffles":1235,"oliebollen":1236,"dutch-appeltaart":1237,"kibbeling-fried-cod-bites":1238,"boterkoek-dutch-butter-cake":1239,"uitsmijter-fried-egg-and-ham-toasts":1240,"stoemp-vegetable-mash-with-baked-cod":1241,"tomatoes-stuffed-with-shrimp":1242,"hachee-beef-and-onion-stew-with-mash":1243,"boulets-la-li-geoise":1244,"potato-r-sti":1245,"-lplermagronen-alpine-macaroni":1246,"backhendl-austrian-fried-chicken":1247,"viennese-potato-salad":918,"bircherm-esli-with-banana":1889,"zopf-braided-butter-bread":1248,"vanillekipferl-almond-crescents":1249,"topfenstrudel-cheese-strudel":1250,"tiroler-gr-stl-potato-and-bacon-hash":1251,"kaspresskn-del-cheese-dumplings-in-broth":1252,"frittatensuppe-pancake-strip-soup":1253,"engadine-walnut-tart":1254,"germkn-del-plum-jam-dumplings":1255,"bacalhau-com-natas-creamy-cod-bake":1256,"pork-and-clams-alentejo-style":1257,"frango-piri-piri-grilled-chicken":1014,"past-is-de-bacalhau-cod-fritters":1258,"caldeirada-fish-stew":1259,"a-orda-garlic-bread-soup-with-egg":1260,"queijadas-cheese-tarts":1261,"riss-is-de-camar-o-shrimp-turnovers":1262,"pudim-flan":619,"migas-with-fried-pork":1263,"salame-de-chocolate":1264,"peixinhos-da-horta-fried-green-beans":1265,"bolo-do-caco-sweet-potato-flatbread":1266,"holiday-brisket-with-onions":1267,"potato-knishes":1268,"cholent-beef-bean-and-barley-stew":1269,"gefilte-fish":1270,"kreplach-dumplings-in-chicken-soup":1271,"coconut-macaroons":1272,"matzah-brei":1273,"israeli-chopped-salad":1274,"black-and-white-cookies":1275,"pytt-i-panna-swedish-hash":1276,"r-ksm-rg-s-shrimp-sandwich":1277,"fiskesuppe-creamy-fish-soup":1101,"f-rik-l-lamb-and-cabbage-stew":1278,"raggmunk-potato-pancakes-with-bacon":1279,"stegt-fl-sk-with-parsley-sauce":1280,"kladdkaka-sticky-chocolate-cake":1281,"prinsesst-rta-princess-cake":1282,"r-dgr-d-berry-pudding-with-cream":1283,"plokkfiskur-icelandic-fish-gratin":1284,"kj-ts-pa-icelandic-lamb-soup":1285,"hasselback-potatoes":1286,"chokladbollar-no-bake-chocolate-balls":1287,"makaronilaatikko-finnish-macaroni-bake":1288,"brunede-kartofler-caramel-potatoes":1289,"nasi-kuning-turmeric-rice-with-chili-chicken":1290,"popiah-fresh-spring-rolls":1291,"rojak-fruit-and-vegetable-salad":1292,"klepon-coconut-rice-balls":1293,"opor-ayam-chicken-in-coconut-milk":1294,"sayur-lodeh-vegetable-coconut-curry":1295,"lao-pork-larb-with-rice":288,"shan-noodles-with-chicken":1296,"hokkien-mee-braised-noodles":1297,"perkedel-potato-patties":1298,"cereal-prawns":1299,"bubur-ayam-chicken-rice-porridge":1300,"slow-cooker-oxtail-stew-with-mash":1301,"vaca-frita-crispy-shredded-beef":1302,"arroz-con-gandules-with-chicken":1303,"fried-boudin-balls":1304,"sweet-and-sour-pork-with-pineapple":1787,"biang-biang-noodles-with-pork-and-tomato":1305,"sheng-jian-bao-pan-fried-pork-buns":1306,"jianbing-egg-crepes":1307,"liangpi-cold-noodles-with-sesame-sauce":1308,"bistek-tagalog-steak-and-onions":1309,"chicken-mole-poblano":1310,"gorditas-stuffed-with-beef":1311,"huaraches-with-beans-and-cheese":1312,"chiles-en-nogada":1313,"camarones-a-la-diabla":1314,"tlayudas-with-beef-and-chorizo":1315,"paneer-butter-masala":1316,"milk-barfi":1317,"kitsune-udon":1318,"mitarashi-dango-rice-dumplings":1319,"galbitang-beef-rib-soup":1320,"hobakjeon-zucchini-pancakes":1321,"dubu-jorim-spicy-braised-tofu":1322,"blanquette-de-veau-creamy-veal-stew":1323,"mille-feuille":1324,"tarte-au-citron":1325,"kouign-amann":1326,"hachis-parmentier":1327,"panettone":1328,"suppl-rice-croquettes":1329,"arroz-negro-with-shrimp":1330,"cocido-madrile-o-chickpea-and-meat-stew":1331,"fabada-asturiana-bean-stew":1332,"pisto-manchego-with-fried-egg":1333,"ensaimada-from-mallorca":895,"rosc-n-de-reyes":1334,"couscous-royal-with-chicken-and-lamb":1335,"brik-with-tuna-and-egg":1336,"beef-sambusa":1337,"creamy-fish-pie-with-peas":1338,"hot-cross-buns":1339,"eccles-cakes":1340,"welsh-cakes":1341,"pabell-n-criollo":1342,"alfajores-with-dulce-de-leche":1343,"humitas-fresh-corn-tamales":1344,"quindim-coconut-custards":1345,"acaraj-black-eyed-pea-fritters-with-shrimp":1346,"sopaipillas-pumpkin-fry-breads":1347,"caldillo-de-congrio-chilean-fish-stew":1348,"tsoureki-sweet-braided-bread":1349,"baked-pirozhki-with-beef-and-onion":1350,"shuba-layered-beet-and-fish-salad":1351,"cepelinai-potato-dumplings-with-pork":1352,"-altibar-iai-cold-beet-soup":1353,"hal-szl-hungarian-fisherman-s-soup":1354,"zacusc-eggplant-and-pepper-spread":1355,"mititei-grilled-sausages-with-mustard":1356,"papana-i-cheese-doughnuts-with-berries":1357,"bryndzov-halu-ky-potato-dumplings-with-bacon":1358,"sernik-polish-cheesecake-with-raisins":1359,"shopska-salad":1360,"banitsa-cheese-pastry":1361,"tarator-cold-cucumber-soup":1362,"satsivi-chicken-in-walnut-sauce":1363,"lagman-fried-noodles-with-lamb":1364,"chebureki-fried-meat-turnovers":1365,"vareniki-with-cabbage-and-mushrooms":1366,"pork-b-nh-m-":1367,"b-kho-beef-stew":1368,"galbi-grilled-short-ribs":1369,"crab-rangoon":1370,"kashk-e-bademjan-eggplant-dip":1371,"aloo-tikki-potato-patties":1372,"pani-puri":1373,"misal-pav-spicy-bean-curry-with-rolls":1374,"kadhi-pakora-yogurt-curry-with-fritters":1375,"bisi-bele-bath-spiced-lentil-rice":1376,"chettinad-chicken-fry":1377,"semiya-payasam-milk-pudding":1378,"pistachio-style-kulfi":1379,"seekh-kebab":1380,"macher-jhol-bengali-fish-curry":1381,"tonkotsu-style-ramen":1382,"inarizushi-stuffed-tofu-pouches":1383,"kushikatsu-fried-skewers":1384,"zenzai-red-bean-soup-with-mochi":1385,"kinpira-carrot-and-parsnip-stir-fry":1386,"sujebi-hand-torn-noodle-soup":1387,"gamjatang-pork-bone-and-potato-stew":1388,"chicken-katsu-with-cabbage":1389,"zuppa-inglese-custard-trifle":1390,"torta-caprese-flourless-chocolate-cake":1391,"cannelloni-with-spinach-and-beef":1392,"empanadas-de-pino":1393,"pan-de-muerto":1394,"bara-brith-welsh-tea-loaf":1395,"cawl-welsh-lamb-and-vegetable-soup":1396,"bread-and-butter-pudding-with-custard":1397,"british-apple-crumble":1398,"german-apple-cake":1399,"baingan-bharta":1401,"rajma":1402,"kimchi-pancakes":1403,"jamaican-festival-dumplings":1404,"trinidad-bake-and-fish-sandwich":1405,"alcapurrias-beef-stuffed-fritters":1406,"dakos-cretan-bread-salad":1407,"bifteki-feta-stuffed-burgers":1408,"lahanodolmades-cabbage-rolls-in-lemon-sauce":1409,"kolokithokeftedes-zucchini-fritters":1410,"tyrokafteri-spicy-feta-dip":1411,"gai-pad-med-mamuang-cashew-chicken":1412,"khao-tom-pla-thai-rice-soup-with-fish":1413,"khanom-krok-coconut-pancakes":1414,"pad-prik-king-tofu-with-green-beans":1415,"hong-kong-wonton-noodle-soup":1416,"scallion-oil-noodles":1417,"lu-rou-fan-braised-pork-over-rice":1418,"gua-bao-pork-buns":1419,"taiwanese-beef-noodle-soup":1420,"hong-kong-pineapple-buns":1421,"dongpo-pork":1422,"white-cut-chicken-with-ginger-scallion-sauce":1423,"youtiao-fried-dough-sticks":1424,"ants-climbing-a-tree-glass-noodles":1425,"di-san-xian-potato-eggplant-and-pepper-stir-fry":1426,"saliva-chicken-in-chili-oil":1427,"bulalo-beef-shank-soup":1428,"biko-sticky-rice-cake":1429,"palitaw-rice-cakes-with-coconut-and-sesame":1430,"sopas-creamy-chicken-macaroni-soup":1431,"schweinshaxe-style-crispy-pork-with-mustard":1432,"schweinebraten-roast-pork-with-gravy":1433,"k-sekuchen-with-cherries":1434,"gr-nkohl-kale-with-sausage-and-potatoes":1435,"zimtsterne-cinnamon-stars":1436,"quarkb-llchen-little-cheese-doughnuts":1437,"frankfurt-green-sauce-with-eggs-and-potatoes":1438,"pain-au-chocolat":1439,"brioche":1440,"piperade-with-salmon":1441,"galette-des-rois":1442,"b-che-de-no-l-yule-log":1443,"chouquettes-sugar-puffs":1444,"tarte-trop-zienne-cream-filled-brioche":1445,"baba-soaked-cakes-with-whipped-cream":1446,"op-ra-cake":1447,"boerewors-rolls-with-fries":1448,"red-red-bean-stew-with-fried-plantains":1449,"grilled-tilapia-with-banku":1450,"mukimo-with-grilled-beef-and-kachumbari":1451,"katsu-sando-pork-cutlet-sandwich":1452,"curry-bread-kare-pan":1453,"hiyayakko-chilled-tofu":1454,"spinach-gomaae-with-sesame-dressing":1455,"purin-japanese-custard-pudding":1456,"anpan-sweet-red-bean-buns":1457,"nabe-chicken-and-vegetable-hot-pot":1458,"hiroshima-okonomiyaki-with-noodles":1459,"gyeran-mari-rolled-omelet":1460,"tangsuyuk-korean-sweet-and-sour-pork":1461,"kong-guksu-cold-soy-milk-noodles":1462,"jokbal-style-braised-pork":1463,"songpyeon-half-moon-rice-cakes":1464,"yakgwa-honey-ginger-cookies":1465,"manduguk-dumpling-soup":1466,"aloo-matar-potatoes-and-peas":1467,"lachha-paratha-layered-flatbread":1468,"mysore-pak":1469,"thepla-spiced-flatbreads":1470,"khandvi-chickpea-rolls":1471,"dal-baati-baked-wheat-balls-with-lentils":1472,"keema-matar-ground-meat-with-peas":1473,"papdi-chaat":1474,"curd-rice-with-pomegranate-and-cashews":1475,"malpua-pancakes-in-syrup":1476,"modak-sweet-coconut-dumplings":1477,"shahi-tukda-bread-in-saffron-milk":1478,"pesarattu-mung-bean-crepes":1479,"rava-idli-steamed-semolina-cakes":1480,"h-ti-u-nam-vang-pork-and-shrimp-noodles":1481,"b-nh-canh-thick-noodle-soup-with-pork":1482,"vitello-tonnato":1483,"pasta-al-forno-with-little-meatballs":1484,"panforte":1485,"struffoli-honey-balls":1486,"polpette-al-sugo":1487,"risi-e-bisi-venetian-rice-and-peas":1488,"tortillitas-de-camarones-shrimp-fritters":1489,"zarzuela-de-mariscos-seafood-stew":1490,"bu-uelos-de-viento":1491,"coca-de-recapte-vegetable-flatbread":1492,"roast-beef-and-yorkshire-puddings":1493,"scouse-liverpool-beef-stew":1494,"summer-pudding":1495,"yorkshire-parkin-ginger-cake":1496,"kleicha-date-cookies":1497,"ghraybeh-butter-cookies":1498,"muhallebi-milk-pudding":1499,"hummus-fatteh-with-spiced-beef":1500,"sambousek-cheese-turnovers":1501,"halloumi-and-herb-fritters":1502,"aushak-leek-dumplings-with-meat-sauce":1503,"bolani-potato-and-leek-flatbreads":1504,"gluten-free-mushroom-pasta":96,"baked-ziti":180,"white-beans-with-greens":2071,"pan-fried-fish-with-grits":158,"red-beans-and-rice":1724,"roasted-broccoli-with-garlic":242,"spiced-roasted-chickpeas":238,"vegetable-yakisoba":2153,"vegetable-coconut-curry-thai-style":2241,"french-onion-soup":1699,"ratatouille":1980,"ethiopian-spiced-red-lentils":2240,"potato-pancakes":2023,"moqueca-fish-stew":2039,"boxty-irish-potato-pancakes":2023,"breakfast-burrito-with-salsa":22,"chicken-salad-and-peach-sandwich":1908,"corn-and-bean-medley":1514,"cornmeal-pancakes-usda-kitchen":465,"garden-pasta-salad":1562,"homestyle-biscuits":1991,"potato-cakes":2023,"scalloped-potatoes":444,"turkey-stuffed-cabbage":445,"veggie-burgers":71,"mushroom-and-bok-style-greens-stir-fry":1558,"cabbage-and-carrot-stir-fry":1558,"miso-eggplant-and-peppers":1558,"mushroom-saltado":1558,"cauliflower-and-pea-curry":433,"goan-style-fish-curry":1829,"eggplant-and-tomato-curry":83,"okra-curry":80,"tofu-tikka-style-curry":434,"thai-red-curry-tofu":434,"thai-squash-and-spinach-curry":1816,"red-curry-pork-and-green-beans":1817,"red-curry-fish":1829,"japanese-style-vegetable-curry":82,"coconut-fish-curry-with-peppers-island-style":1829,"sweet-potato-and-peanut-curry":81,"east-african-fish-in-coconut":1829,"hamburger-vegetable-soup":1698,"new-england-style-fish-chowder":88,"stuffed-pepper-soup":1698,"crab-and-corn-soup":1809,"gnocchi-and-spinach-soup":90,"beef-taco-soup":1698,"white-bean-chicken-chili-soup":1682,"turkey-and-pinto-bean-soup":1698,"spiced-lamb-and-chickpea-soup":1698,"lentils-with-sausage-spanish-style":1507,"fish-and-potato-soup-basque-style":88,"proven-al-fish-soup":88,"hot-and-sour-tofu-soup":1590,"pork-cabbage-and-glass-noodle-soup":1718,"pork-and-root-vegetable-miso-soup":1718,"vietnamese-sour-fish-soup":88,"potato-and-zucchini-gochujang-stew":1590,"lentil-and-frankfurter-soup":1507,"german-green-bean-soup":1804,"beef-and-cabbage-soup-german-style":1698,"scottish-style-barley-broth-with-lamb":1698,"irish-bacon-and-cabbage-soup":1804,"smoked-style-fish-and-potato-soup":88,"peruvian-style-quinoa-soup":1747,"red-bean-and-sausage-soup":1799,"tuscan-lentil-stew":1563,"italian-fish-stew":1705,"turkish-style-green-lentil-stew":1563,"chicken-with-chorizo-style-sausage-and-chickpeas":1688,"chicken-sausage-and-okra-stew":1688,"creole-fish-court-bouillon-style":1829,"brazilian-style-black-bean-and-pork-stew":2021,"chipotle-style-cauliflower-tacos":114,"potato-and-cheese-tacos":250,"peppers-and-onion-fajita-tacos":413,"curried-cauliflower-tacos":114,"chicken-and-pepper-quesadillas":379,"turkey-and-green-chile-quesadillas":379,"pesto-chicken-quesadillas":379,"greek-chicken-quesadillas":379,"barbecue-chicken-quesadillas":379,"buffalo-chicken-quesadillas":379,"turkey-cranberry-quesadillas":379,"steak-burrito-bowls":1974,"tuna-and-avocado-rice-bowls":212,"shrimp-and-cucumber-rice-bowls":155,"gochujang-salmon-bowls":1564,"vietnamese-pork-rice-bowls":117,"vietnamese-shrimp-noodle-bowls":155,"coconut-lime-shrimp-bowls":155,"greek-shrimp-bowls":155,"greek-salmon-bowls":1564,"roasted-eggplant-and-white-bean-bowls":1585,"tuna-and-white-bean-quinoa-bowls":212,"jerk-salmon-bowls":1564,"steak-and-roasted-broccoli-bowls":1974,"salmon-and-sweet-potato-bowls":1564,"egg-and-kale-breakfast-bowls":255,"blackened-shrimp-and-corn-bowls":155,"sesame-beef-and-broccoli-bowls":1974,"barley-and-roasted-pepper-salad":122,"bulgur-and-artichoke-salad":124,"apple-and-barley-salad":122,"butternut-squash-and-couscous-salad":1947,"asparagus-and-pea-barley-salad":122,"moroccan-carrot-and-couscous-salad":1572,"curried-rice-and-lentil-salad":126,"curried-quinoa-salad-with-mango":422,"turmeric-rice-salad-with-peas":126,"coconut-lime-rice-salad":126,"rice-salad-with-ham-and-peppers":126,"salmon-salad-with-dill":101,"shrimp-and-avocado-salad":1943,"tofu-crunch-salad":215,"fajita-steak-salad":214,"sesame-tofu-and-cabbage-salad":215,"seared-salmon-salad-with-sesame":101,"thai-beef-salad":214,"thai-mango-salad-with-shrimp":1943,"vietnamese-beef-and-herb-salad":214,"salmon-ni-oise-style-salad":101,"pineapple-and-shrimp-salad":1943,"potato-and-frankfurter-salad-on-greens":217,"chimichurri-steak-salad":214,"salmon-and-asparagus-pasta":394,"artichoke-and-olive-pasta":95,"pasta-with-arugula-and-lemon":205,"pasta-with-brussels-sprouts-and-bacon":1841,"pasta-with-fennel-and-sausage":97,"pumpkin-pasta-with-sage":1614,"pasta-with-crab-and-lemon":205,"mac-and-cheese-with-broccoli":1852,"greek-pasta-with-spinach-and-feta":200,"cajun-shrimp-and-sausage-pasta":1711,"blackened-salmon-pasta":394,"chipotle-style-black-bean-pasta":1513,"pork-and-cabbage-noodles":1719,"soy-butter-salmon-pasta":394,"drunken-style-noodles-with-tofu":1591,"pasta-with-leeks-and-goat-cheese":203,"curried-cauliflower-pasta":1664,"cabbage-and-noodle-skillet":1856,"collards-and-bacon-pasta":1841,"bulgur-pilaf-with-tomato":352,"rice-with-chickpeas-and-cumin":354,"bulgur-with-walnuts-and-herbs":352,"black-beans-and-rice-costa-rican-style":1724,"barley-with-mustard-and-herbs":352,"beef-and-broccoli-fried-rice":296,"pork-and-cabbage-fried-rice":295,"tofu-fried-rice":216,"salmon-fried-rice":295,"pineapple-and-black-bean-fried-rice":1724,"sausage-and-pepper-scramble":9,"shrimp-and-egg-scramble-cantonese-style":446,"miso-and-scallion-eggs":1666,"kimchi-scramble":1666,"garlic-shrimp-scramble":446,"andouille-style-sausage-scramble":9,"asparagus-and-goat-cheese-frittata":21,"sweet-potato-and-kale-frittata":21,"smoked-style-salmon-and-dill-frittata":448,"cauliflower-and-cheddar-frittata":21,"caprese-frittata":21,"artichoke-and-sun-dried-tomato-frittata":21,"pea-and-ricotta-frittata":21,"greek-olive-and-tomato-frittata":21,"black-bean-and-corn-frittata":21,"leek-and-goat-cheese-frittata":21,"chickpea-and-spinach-egg-bake":20,"crab-and-corn-frittata":21,"zucchini-and-basil-egg-muffins":416,"black-bean-and-salsa-egg-muffins":416,"green-chile-egg-muffins":416,"bacon-squash-and-apple-hash":1601,"paprika-potatoes-with-sausage-and-eggs":174,"chocolate-cherry-overnight-oats":1597,"chocolate-chip-overnight-oats":1597,"chocolate-chip-pancakes":1605,"double-chocolate-pancakes":1605,"classic-waffles":186,"buttermilk-waffles":186,"pumpkin-waffles":186,"cheddar-and-scallion-waffles":186,"orange-cream-smoothie":1595,"banana-and-cocoa-vitamina":256,"apple-pie-yogurt-bowl":1618,"grape-and-pecan-yogurt-bowl":1618,"black-forest-style-parfait":1597,"pear-and-walnut-yogurt-bowl":1618,"yogurt-with-honey-and-walnuts":1618,"tropical-yogurt-bowl":1596,"mango-cashew-yogurt-bowl":1618,"yogurt-with-dates-and-tahini":1618,"chicken-salad-sandwich":1908,"chicken-salad-with-grapes-and-pecans":1908,"turkey-and-avocado-sandwich":1908,"chickpea-salad-sandwich":190,"cucumber-and-cream-cheese-sandwich":190,"tofu-egg-style-salad-sandwich":314,"crab-salad-sandwich":470,"curried-chicken-salad-sandwich":1908,"curried-chickpea-sandwich":190,"tomato-mozzarella-and-pesto-sandwich":1910,"greek-chicken-pita":1908,"greek-salad-pita-with-chickpeas":190,"chicken-banh-mi-style-sandwich":1908,"tofu-banh-mi-style-sandwich":314,"black-bean-and-avocado-sandwich":190,"chicken-torta-style-sandwich":1908,"coronation-style-chicken-sandwich":1908,"ham-and-apple-wraps":385,"tuna-and-avocado-wraps":386,"thai-peanut-tofu-wraps":314,"shrimp-and-mango-wraps":1740,"kimchi-and-egg-wraps":385,"vietnamese-style-shrimp-wraps":1740,"italian-ham-wraps":385,"tuna-olive-and-white-bean-wraps":386,"lentil-and-mushroom-burgers":71,"tofu-burgers":451,"tofu-and-kimchi-burgers":451,"cajun-crab-cake-sandwiches":452,"maple-mustard-pork-chops-and-brussels-sprouts":1739,"steak-bites-and-potatoes":390,"pork-chops-with-apples-and-squash":1739,"roasted-vegetable-and-chickpea-sheet-pan":238,"greek-pork-chops-and-peppers":1739,"sheet-pan-steak-fajitas":390,"cauliflower-and-pinto-sheet-pan":436,"curried-cauliflower-and-chickpeas":238,"pork-chops-cabbage-and-apples":1739,"shrimp-skewers-with-coriander":1924,"sausage-and-pepper-skewers":404,"red-curry-shrimp-skewers":1924,"fish-tikka":389,"jerk-shrimp-skewers":1924,"chili-lime-shrimp-skewers":1924,"cajun-shrimp-and-sausage-skewers":404,"sausage-and-pepper-flatbread":54,"broccoli-and-cheddar-flatbread":228,"pear-and-blue-cheese-flatbread":1627,"almond-butter-and-berry-toast":248,"cream-cheese-and-berry-toast":248,"apple-and-peanut-butter-toast":248,"cottage-cheese-and-berry-toast":248,"egg-and-spinach-toast":1633,"cucumber-and-feta-toast":190,"hummus-style-toast-with-egg":1576,"radish-and-cream-cheese-toast":400,"banana-and-coconut-toast":248,"tuna-and-white-bean-stuffed-potatoes":171,"black-bean-stuffed-sweet-potatoes":171,"couscous-stuffed-peppers":172,"black-bean-lettuce-wraps":1917,"roasted-butternut-squash-with-sage":1601,"roasted-mushrooms-with-thyme":233,"roasted-broccoli-with-parmesan":242,"roasted-tomatoes-with-basil":148,"roasted-fennel-with-parmesan":372,"roasted-peppers-with-capers":242,"roasted-broccoli-with-soy-and-sesame":242,"roasted-leeks-with-mustard":372,"honey-roasted-parsnips":1734,"red-curry-roasted-squash":1601,"garlic-saut-ed-spinach":1977,"buttered-corn-with-scallions":1979,"shaved-brussels-sprouts-with-almonds":150,"creamed-spinach":1977,"mushrooms-with-garlic-and-parsley":233,"kale-with-raisins-and-walnuts":367,"zucchini-with-basil-and-parmesan":148,"sesame-spinach":1977,"curried-corn-and-peas":1979,"buttered-leeks-and-peas":372,"mashed-plantains-with-garlic":462,"pea-and-bacon-salad":1723,"sweet-potato-salad":421,"french-carrot-salad":1964,"potato-salad-with-bacon":1956,"radish-and-dill-salad":34,"moroccan-style-carrot-salad":1964,"baba-ganoush":1987,"roasted-pepper-and-walnut-dip":320,"blue-cheese-dip":320,"whole-wheat-honey-muffins":42,"corn-muffins":1991,"spinach-and-feta-muffins":1991,"sun-dried-tomato-and-parmesan-muffins":1991,"pear-and-ginger-crisp":366,"maple-pear-crisp":366,"pineapple-coconut-crisp":366,"mango-and-lime-crisp":366,"pear-crumble":366,"pumpkin-cookies":2005,"banana-oat-cookies":1631,"maple-pecan-cookies":456,"tahini-cookies":455,"pumpkin-spice-bites":187,"peanut-butter-and-jelly-bites":187,"banana-bread-bites":187,"tahini-date-bites":187,"chocolate-banana-pops":439,"coconut-mango-sorbet":330,"pineapple-soft-serve":334,"berry-sorbet":1537,"mango-lime-pops":2009,"mango-yogurt-pops-kulfi-style":2009,"peach-and-berry-salad":1750,"moroccan-style-orange-salad":145,"one-pot-berbere-rice-with-white-fish-and-green-beans":158,"one-pot-west-african-peanut-rice-with-tofu-and-okra":216,"one-pot-jerk-spiced-rice-with-white-fish-and-cabbage":158,"one-pot-jerk-spiced-rice-with-tofu-and-plantains":216,"one-pot-island-curry-rice-with-tofu-and-squash":216,"one-pot-adobo-style-rice-with-white-fish-and-cabbage":158,"one-pot-ginger-and-coconut-rice-with-white-fish-and-eggplant":158,"one-pot-ginger-and-coconut-rice-with-tofu-and-okra":216,"one-pot-lemongrass-rice-with-white-fish-and-broccoli":158,"one-pot-lemongrass-rice-with-tofu-and-cabbage":216,"one-pot-black-pepper-and-lime-rice-with-tofu-and-cabbage":216,"one-pot-thai-peanut-rice-with-white-fish-and-sweet-potatoes":158,"one-pot-teriyaki-rice-with-white-fish-and-cabbage":158,"one-pot-teriyaki-rice-with-tofu-and-green-beans":216,"one-pot-miso-ginger-rice-with-white-fish-and-cabbage":158,"one-pot-miso-ginger-rice-with-tofu-and-eggplant":216,"one-pot-gochujang-rice-with-tofu-and-carrots":216,"one-pot-bulgogi-style-rice-with-tofu-and-cabbage":216,"one-pot-hoisin-ginger-rice-with-white-fish-and-eggplant":158,"one-pot-black-pepper-and-oyster-sauce-rice-with-white-fish-and-carrots":158,"one-pot-black-pepper-and-oyster-sauce-rice-with-tofu-and-cabbage":216,"one-pot-turmeric-and-cumin-rice-with-tofu-and-cabbage":216,"one-pot-herb-and-turmeric-rice-with-white-fish-and-squash":158,"one-pot-lemon-oregano-rice-with-white-fish-and-eggplant":158,"one-pot-tomato-and-cinnamon-rice-with-white-fish-and-okra":158,"one-pot-tomato-basil-rice-with-white-fish-and-fennel":158,"one-pot-smoky-pepper-rice-with-white-fish-and-cauliflower":158,"one-pot-smoky-pepper-rice-with-tofu-and-squash":216,"one-pot-smoky-paprika-rice-with-white-fish-and-cauliflower":158,"one-pot-mustard-paprika-rice-with-white-fish-and-potatoes":158,"one-pot-worcestershire-and-thyme-rice-with-white-fish-and-turnips":158,"one-pot-cajun-rice-with-white-fish-and-celery":158,"one-pot-chili-lime-rice-with-white-fish-and-potatoes":158,"one-pot-green-chile-rice-with-white-fish-and-cauliflower":158,"one-pot-citrus-mojo-rice-with-white-fish-and-plantains":158,"one-pot-buffalo-rice-with-tofu-and-carrots":216,"one-pot-honey-garlic-rice-with-white-fish-and-brussels-sprouts":158,"ginger-and-coconut-tofu-noodle-soup-with-squash":1590,"ginger-and-coconut-pork-chops-noodle-soup-with-eggplant":1718,"lemongrass-tofu-noodle-soup-with-carrots":1590,"lemongrass-pork-chops-noodle-soup-with-green-beans":1718,"black-pepper-and-lime-pork-chops-noodle-soup-with-eggplant":1718,"thai-peanut-pork-chops-noodle-soup-with-broccoli":1718,"thai-peanut-tofu-noodle-soup-with-sweet-potatoes":1590,"teriyaki-tofu-noodle-soup-with-cabbage":1590,"gochujang-tofu-noodle-soup-with-cabbage":1590,"gochujang-pork-chops-noodle-soup-with-broccoli":1718,"bulgogi-style-pork-chops-noodle-soup-with-broccoli":1718,"hoisin-ginger-pork-chops-noodle-soup-with-cabbage":1718,"black-pepper-and-oyster-sauce-pork-chops-noodle-soup-with-broccoli":1718,"black-pepper-and-oyster-sauce-tofu-noodle-soup-with-cabbage":1590,"tikka-spiced-tofu-noodle-soup-with-cauliflower":1590,"turmeric-and-cumin-tofu-noodle-soup-with-eggplant":1590,"berbere-lentil-pot-with-cabbage-and-carrots":1563,"berbere-lentil-pot-with-potatoes-and-peppers":1563,"turmeric-and-cumin-lentil-pot-with-cauliflower-and-cabbage":1563,"turmeric-and-cumin-lentil-pot-with-potatoes-and-spinach":1563,"herb-and-turmeric-lentil-pot-with-potatoes-and-tomatoes":1563,"grilled-moroccan-spiced-shrimp-with-zucchini":154,"grilled-moroccan-spiced-salmon-with-peppers-and-corn":225,"grilled-berbere-shrimp-with-tomatoes-and-cucumber":154,"grilled-berbere-salmon-with-zucchini":225,"grilled-jerk-spiced-salmon-with-pineapple":225,"grilled-adobo-style-shrimp-with-mango-and-tomatoes":154,"grilled-ginger-and-coconut-salmon-with-zucchini":225,"grilled-lemongrass-shrimp-with-cabbage-and-carrots":154,"grilled-lemongrass-salmon-with-cucumber-and-bean-sprouts":225,"grilled-black-pepper-and-lime-salmon-with-zucchini":225,"grilled-thai-red-curry-salmon-with-cabbage-and-carrots":225,"grilled-teriyaki-shrimp-with-cucumber-and-carrots":154,"grilled-miso-ginger-shrimp-with-zucchini":154,"grilled-gochujang-shrimp-with-zucchini":154,"grilled-gochujang-salmon-with-cucumber":225,"grilled-bulgogi-style-salmon-with-zucchini":225,"grilled-turmeric-and-cumin-shrimp-with-peppers-and-corn":154,"grilled-shawarma-spiced-shrimp-with-peppers-and-corn":154,"grilled-herb-and-turmeric-shrimp-with-zucchini":154,"grilled-herb-and-turmeric-salmon-with-peppers-and-corn":225,"grilled-lemon-oregano-shrimp-with-tomatoes-and-cucumber":154,"grilled-lemon-oregano-salmon-with-lettuce-and-cucumber":225,"grilled-tomato-and-cinnamon-shrimp-with-tomatoes-and-cucumber":154,"grilled-tomato-basil-shrimp-with-zucchini":154,"grilled-olive-and-caper-shrimp-with-zucchini":154,"grilled-smoky-pepper-shrimp-with-tomatoes-and-cucumber":154,"grilled-smoky-pepper-salmon-with-zucchini":225,"grilled-smoky-paprika-salmon-with-zucchini":225,"grilled-proven-al-herb-shrimp-with-fennel-and-arugula":154,"grilled-mustard-paprika-salmon-with-mushrooms":225,"grilled-worcestershire-and-thyme-salmon-with-peppers-and-corn":225,"grilled-barbecue-shrimp-with-zucchini":154,"grilled-chili-lime-shrimp-with-corn-and-tomatoes":154,"grilled-chili-lime-salmon-with-cabbage":225,"grilled-green-chile-salmon-with-zucchini":225,"grilled-chimichurri-style-shrimp-with-peppers-and-corn":154,"grilled-maple-mustard-shrimp-with-cabbage":154,"grilled-buffalo-shrimp-with-peppers-and-corn":154,"grilled-honey-garlic-shrimp-with-cabbage":154,"grilled-honey-garlic-salmon-with-peppers-and-corn":225,"herb-and-turmeric-lentil-and-bulgur-bake-with-potatoes":180,"lemon-oregano-white-bean-and-rice-bake-with-green-beans":180,"smoky-paprika-chickpea-and-rice-bake-with-green-beans":180,"worcestershire-and-thyme-white-bean-and-rice-bake-with-leeks":180,"cajun-kidney-bean-and-rice-bake-with-okra":180,"chili-lime-black-bean-and-quinoa-bake-with-squash":180,"green-chile-pinto-bean-and-rice-bake-with-squash":180,"chimichurri-style-chicken-and-rice-bake-with-potatoes":182,"maple-mustard-white-bean-and-quinoa-bake-with-carrots":180,"moroccan-spiced-chickpea-stuffed-baked-potatoes-with-zucchini":121,"smoky-tomato-and-thyme-kidney-bean-stuffed-baked-potatoes-with-corn":171,"jerk-spiced-black-bean-stuffed-baked-potatoes-with-mushrooms":171,"thai-peanut-chickpea-stuffed-baked-potatoes-with-peppers":172,"shawarma-spiced-chickpea-stuffed-baked-potatoes-with-zucchini":121,"mustard-paprika-white-bean-stuffed-baked-potatoes-with-peas":171,"paprika-cream-white-bean-stuffed-baked-potatoes-with-peas":171,"barbecue-pinto-bean-stuffed-baked-potatoes-with-corn":171,"citrus-mojo-black-bean-stuffed-baked-potatoes-with-corn":171,"maple-mustard-white-bean-stuffed-baked-potatoes-with-mushrooms":171,"honey-garlic-white-bean-stuffed-baked-potatoes-with-snap-peas":171,"moroccan-spiced-chickpea-tray-bake-with-squash-and-zucchini":1584,"ginger-and-coconut-chickpea-tray-bake-with-green-beans-and-peppers":242,"lemongrass-white-bean-tray-bake-with-green-beans-and-peppers":242,"teriyaki-white-bean-tray-bake-with-cabbage-and-mushrooms":233,"hoisin-ginger-white-bean-tray-bake-with-cabbage-and-peppers":242,"black-pepper-and-oyster-sauce-chickpea-tray-bake-with-cabbage-and-mushrooms":233,"lemon-oregano-white-bean-tray-bake-with-green-beans-and-peppers":242,"chimichurri-style-white-bean-tray-bake-with-cauliflower-and-peppers":242,"moroccan-spiced-couscous-skillet-with-chickpeas-and-sweet-potatoes":354,"island-curry-brown-rice-skillet-with-eggs-and-cauliflower":353,"adobo-style-quinoa-skillet-with-white-beans-and-cabbage":1724,"lemongrass-quinoa-skillet-with-white-beans-and-broccoli":1724,"black-pepper-and-lime-brown-rice-skillet-with-eggs-and-green-beans":352,"miso-ginger-barley-skillet-with-eggs-and-broccoli":295,"gochujang-quinoa-skillet-with-white-beans-and-broccoli":1724,"bulgogi-style-brown-rice-skillet-with-eggs-and-cabbage":107,"hoisin-ginger-brown-rice-skillet-with-eggs-and-broccoli":295,"shawarma-spiced-bulgur-skillet-with-chickpeas-and-eggplant":354,"tomato-basil-bulgur-skillet-with-white-beans-and-fennel":1724,"tuscan-style-barley-skillet-with-white-beans-and-potatoes":1724,"olive-and-caper-couscous-skillet-with-white-beans-and-potatoes":1724,"smoky-paprika-quinoa-skillet-with-chickpeas-and-green-beans":354,"mustard-thyme-barley-skillet-with-white-beans-and-leeks":1724,"mustard-paprika-barley-skillet-with-white-beans-and-cabbage":1724,"paprika-cream-barley-skillet-with-white-beans-and-cabbage":1724,"worcestershire-and-thyme-bulgur-skillet-with-white-beans-and-carrots":1724,"cajun-quinoa-skillet-with-kidney-beans-and-sweet-potatoes":1724,"barbecue-brown-rice-skillet-with-eggs-and-cabbage":295,"buttermilk-ranch-style-brown-rice-skillet-with-eggs-and-potatoes":295,"chili-lime-quinoa-skillet-with-black-beans-and-sweet-potatoes":1724,"green-chile-quinoa-skillet-with-pinto-beans-and-cabbage":1724,"maple-mustard-quinoa-skillet-with-white-beans-and-sweet-potatoes":1724,"buffalo-brown-rice-skillet-with-eggs-and-celery":295,"eggs-baked-in-moroccan-spiced-peppers-with-sweet-potatoes":299,"eggs-baked-in-island-curry-spinach-with-squash":299,"eggs-baked-in-tikka-spiced-peas-with-potatoes":299,"eggs-baked-in-chili-lime-peppers-with-cauliflower":299,"eggs-baked-in-green-chile-zucchini-with-squash":299,"moroccan-spiced-tofu-pitas-with-lettuce-and-tomato":314,"moroccan-spiced-shrimp-pitas-with-cabbage":1740,"island-curry-steak-naan-with-cabbage":27,"adobo-style-steak-soft-tortillas-with-cucumber":27,"adobo-style-tofu-soft-tortillas-with-crunchy-cabbage":314,"lemongrass-tofu-soft-tortillas-with-crunchy-cabbage":314,"lemongrass-shrimp-soft-tortillas-with-cucumber":1740,"black-pepper-and-lime-shrimp-rolls-with-crunchy-cabbage":1740,"thai-red-curry-steak-soft-tortillas-with-crunchy-cabbage":27,"thai-peanut-steak-rolls-with-crunchy-cabbage":27,"teriyaki-steak-soft-tortillas-with-cucumber":27,"teriyaki-tofu-soft-tortillas-with-crunchy-cabbage":314,"miso-ginger-steak-rolls-with-crunchy-cabbage":27,"miso-ginger-tofu-rolls-with-cucumber":314,"miso-ginger-shrimp-rolls-with-crunchy-cabbage":1740,"gochujang-tofu-soft-tortillas-with-crunchy-cabbage":314,"gochujang-shrimp-soft-tortillas-with-cucumber":1740,"bulgogi-style-shrimp-rolls-with-crunchy-cabbage":1740,"hoisin-ginger-steak-soft-tortillas-with-crunchy-cabbage":27,"black-pepper-and-oyster-sauce-steak-rolls-with-crunchy-cabbage":27,"shawarma-spiced-tofu-pitas-with-tomato-and-cucumber":314,"shawarma-spiced-shrimp-pitas-with-lettuce-and-tomato":1740,"lemon-oregano-shrimp-pitas-with-tomato-and-cucumber":1740,"tomato-basil-shrimp-pitas-with-lettuce-and-tomato":1740,"olive-and-caper-steak-pitas-with-tomato-and-cucumber":27,"olive-and-caper-shrimp-pitas-with-lettuce-and-tomato":1740,"smoky-pepper-shrimp-pitas-with-tomato-and-cucumber":1740,"cajun-steak-rolls-with-cabbage":27,"barbecue-steak-rolls-with-lettuce-and-tomato":27,"barbecue-shrimp-rolls-with-cabbage":1740,"chili-lime-shrimp-soft-tortillas-with-tomato-and-cucumber":1740,"citrus-mojo-steak-soft-tortillas-with-cabbage":27,"chimichurri-style-steak-soft-tortillas-with-lettuce-and-tomato":27,"chimichurri-style-shrimp-soft-tortillas-with-cabbage":1740,"maple-mustard-shrimp-rolls-with-cabbage":1740,"buffalo-turkey-rolls-with-lettuce-and-tomato":384,"honey-garlic-tofu-rolls-with-cabbage":314,"honey-garlic-shrimp-rolls-with-lettuce-and-tomato":1740,"smooth-ginger-and-coconut-mushroom-soup":87,"smooth-gochujang-mushroom-soup":87,"smooth-tuscan-style-fennel-soup":435,"smooth-smoky-paprika-mushroom-soup":87,"smooth-mustard-thyme-fennel-soup":435,"smooth-proven-al-herb-fennel-soup":435,"smooth-worcestershire-and-thyme-mushroom-soup":87,"smooth-chili-lime-corn-soup":1809,"smooth-green-chile-corn-soup":1809,"smooth-citrus-mojo-corn-soup":1809,"smooth-maple-mustard-mushroom-soup":87,"smooth-apple-and-sage-mushroom-soup":87,"moroccan-spiced-glazed-squash":1601,"island-curry-glazed-squash":1601,"ginger-and-coconut-glazed-squash":1601,"thai-red-curry-glazed-squash":1601,"lemon-oregano-glazed-fennel":372,"tomato-basil-glazed-fennel":372,"tuscan-style-fennel":372,"olive-and-caper-glazed-fennel":372,"mustard-thyme-leeks":372,"mustard-thyme-fennel":372,"proven-al-herb-glazed-fennel":372,"worcestershire-and-thyme-glazed-leeks":372,"chili-lime-glazed-squash":1601,"green-chile-squash":1601,"chimichurri-style-squash":1601,"maple-mustard-glazed-brussels-sprouts":150,"apple-and-sage-glazed-squash":1601,"apple-and-sage-glazed-brussels-sprouts":150,"buffalo-glazed-celery":1734,"polenta-almond-cake":130,"plum-style-cherry-cake":1535,"victoria-style-jam-cake":1535,"buttermilk-pound-style-cake":1535,"cape-style-jam-pudding-cake":1535,"shortbread-fingers":1535,"whole-wheat-honey-biscuits":42,"buttermilk-biscuits":1991,"black-pepper-and-ham-biscuits":1991,"treacle-style-brown-sugar-scones":1991,"feta-and-oregano-scones":1991,"parmesan-and-basil-biscuits":1991,"sun-dried-tomato-scones":1991,"rosemary-biscuits":1991,"goat-cheese-and-thyme-scones":1991,"swiss-cheese-and-chive-style-scones":1991,"onion-and-cheese-scones":1991,"turmeric-and-cumin-scones":1991,"butterscotch-style-pudding":1567,"peanut-butter-pudding":1567,"lemon-pudding":1567,"orange-vanilla-pudding":1567,"mango-pudding":1567,"coconut-rice-pudding-with-mango":1556,"coconut-pudding-with-toasted-peanuts":1567,"pineapple-coconut-pudding":1567,"coffee-cream-pudding":1567,"vanilla-pudding-with-cherries":1567,"jam-rice-pudding":1556,"ginger-custard-style-pudding":1567,"grits-pudding-with-peaches":1594,"peanut-coconut-pudding":1567,"sesame-milk-pudding":1567,"sweet-pumpkin-rice-porridge-hobakjuk-style":1557,"coconut-milk-pudding":1567,"vegan-hot-chocolate":256,"hot-spiced-apple-cider-style-drink":362,"cucumber-lemon-cooler":401,"grape-cooler-with-lime":1752,"cranberry-orange-cooler":364,"orange-ginger-cooler":401,"pineapple-agua-fresca":1752,"cucumber-lime-agua-fresca":1752,"ginger-pineapple-cooler":1752,"hot-brown-sugar-and-lime-drink-aguapanela-style":1752,"lemon-granita-style-slush":401,"hot-tsokolate":256,"pear-lemonade":1644,"warm-spiced-apple-and-orange-drink":362,"peach-ginger-cooler":401,"pumpkin-baked-oatmeal":366,"peanut-butter-banana-baked-oatmeal":366,"carrot-cake-baked-oatmeal":366,"pear-ginger-baked-oatmeal":366,"zucchini-bread-baked-oatmeal":366,"peanut-butter-and-jam-baked-oatmeal":366,"raisin-cinnamon-baked-oatmeal":366,"almond-butter-date-baked-oatmeal":366,"pineapple-coconut-baked-oatmeal":366,"mango-coconut-baked-oatmeal":366,"sweet-potato-baked-oatmeal":366,"maple-cinnamon-walnuts":273,"barbecue-chickpeas":238,"garlic-parmesan-chickpeas":238,"chili-lime-chickpeas":238,"masala-chickpeas":238,"lemon-oregano-chickpeas":238,"oregano-and-lemon-almonds":420,"cumin-and-coriander-style-chickpeas":238,"cajun-chickpeas":238,"smoked-paprika-almonds":420,"berbere-chickpeas":238,"vegetable-pad-thai":1591,"pasta-with-chorizo-style-sausage-and-peppers":97,"pumpkin-sage-pasta":1614,"peanut-noodles-with-cabbage-west-african-style":1856,"vegetable-pho-with-tofu":1590,"sour-fish-soup-canh-chua":88,"shoyu-ramen-with-pork":1718,"spicy-tofu-and-mushroom-soup":1590,"hot-and-sour-soup":1590,"lentil-and-sausage-soup-german-style":1507,"pea-and-ham-soup":90,"fish-chowder-irish-style":88,"greek-fish-soup":88,"pepper-soup-with-fish":88,"fish-tea-style-soup":88,"mexican-meatball-style-soup-albondigas":1698,"peruvian-quinoa-soup":1747,"mulligatawny":1682,"corn-and-crab-soup":1809,"red-bean-soup":1799,"brunswick-style-stew-soup":1682,"taco-soup-with-turkey":1698,"white-chicken-chili-soup":1682,"fish-soup-with-fennel-and-tomato":88,"picadillo-cuban-style":77,"brown-stew-fish":1829,"okra-and-tomato-stew-with-corn":80,"moqueca":1829,"carne-con-papas":77,"fish-stew-with-fennel-and-tomato":1829,"shrimp-and-white-bean-stew":1705,"fish-curry-with-mustard":1829,"bhindi-masala":80,"bicol-express-style-pork":1817,"singapore-style-curry-potatoes":81,"chicken-torta-style-melt":1908,"cajun-shrimp-melt":1701,"turkey-spinach-and-white-bean-sandwich":1908,"chicken-and-grape-salad-sandwich":1908,"shrimp-salad-sandwich":1701,"smashed-chickpea-salad-sandwich":190,"almond-butter-and-berry-sandwich":65,"coronation-chicken-sandwich":1908,"prawn-style-shrimp-mayonnaise-sandwich":1701,"ham-artichoke-and-arugula-sandwich":1659,"tuna-ni-oise-sandwich-pan-bagnat-style":196,"ham-and-butter-baguette-style-sandwich":1659,"chicken-and-dijon-sandwich":1908,"roasted-pepper-and-chickpea-sandwich":190,"crispy-style-chicken-burgers-with-slaw":1648,"lentil-and-walnut-burgers":71,"cajun-chicken-burgers":1648,"banana-chocolate-chip-pancakes":1605,"chocolate-pancakes-with-berries":1604,"classic-waffles-with-butter-and-syrup":186,"sausage-and-pepper-pizza":54,"four-cheese-pizza":1647,"broccoli-and-cheddar-pizza":228,"kale-and-garlic-pizza":228,"taco-pizza":59,"chorizo-style-sausage-and-pepper-pizza":54,"chickpea-and-vegetable-flatbread":227,"curried-cauliflower-and-chickpea-tacos":114,"buffalo-cauliflower-tacos":114,"steak-and-blue-cheese-wraps":27,"bacon-egg-and-cheddar-breakfast-burritos":22,"shrimp-and-avocado-burritos":1740,"bulgogi-wraps-with-lettuce":27,"jerk-shrimp-wraps":1740,"unagi-style-glazed-salmon-bowls":1564,"tuna-and-avocado-bowls":212,"beef-bulgogi-bowls-with-cucumber":1974,"spicy-pork-bowls":117,"tuna-mayo-rice-bowls":212,"shrimp-and-mango-bowls":155,"steak-and-sweet-potato-bowls":1974,"steak-fajita-bowls":1974,"lentil-and-roasted-cauliflower-bowls":1563,"vermicelli-style-beef-noodle-bowls-bun-bo":1974,"sweet-and-savory-pork-rice-bowls":117,"thai-shrimp-and-pineapple-bowls":155,"jerk-salmon-and-mango-bowls":1564,"chimichurri-steak-and-quinoa-bowls":1974,"berbere-lentil-and-cabbage-bowls":1563,"tapsilog-style-beef-and-egg-bowls":1972,"char-siu-style-pork-bowls":117,"beef-and-broccoli-rice-bowls":1974,"salmon-and-bulgur-bowls":1564,"blackened-style-shrimp-bowls":155,"taco-salad-with-steak":214,"salmon-and-asparagus-salad":101,"green-mango-style-salad-with-shrimp":1943,"beef-and-herb-salad":214,"tofu-and-cucumber-salad":215,"salmon-salad-with-miso-dressing":101,"beef-and-lettuce-salad-korean-style":214,"smashed-cucumber-and-tofu-salad":215,"sausage-and-cheese-salad-wurstsalat-style":217,"jerk-shrimp-salad":1943,"salmon-and-potato-salad-with-arugula":101,"cajun-shrimp-salad":1943,"mustard-pork-chops-and-potatoes":1739,"barbecue-pork-chops-and-sweet-potatoes":1739,"mojo-pork-and-sweet-potatoes":1739,"eggplant-with-garlic-sauce":1558,"shrimp-souvlaki":1924,"shrimp-tikka":1924,"chipotle-style-shrimp-skewers":1924,"barbecue-shrimp-skewers":1924,"berbere-shrimp-skewers":1924,"shrimp-and-paprika-skewers":1924,"corn-and-tomato-frittata":21,"asparagus-and-parmesan-frittata":21,"zucchini-mint-and-feta-frittata":21,"black-bean-and-green-chile-frittata":21,"corn-zucchini-and-chile-frittata":21,"eggplant-and-tomato-frittata":21,"beet-and-goat-cheese-frittata":21,"pea-mint-and-cheddar-frittata":21,"smoky-sausage-and-potato-scramble":9,"chive-style-scallion-and-egg-stir-fry":1666,"machaca-style-beef-and-egg-scramble":13,"paneer-and-egg-bhurji":13,"sausage-and-spinach-scramble":9,"mushroom-and-thyme-scramble":1666,"cajun-sausage-scramble":9,"cream-cheese-and-cucumber-toast":190,"ham-and-mustard-tartine":1530,"feta-cucumber-and-dill-toast":190,"tzatziki-style-yogurt-and-tomato-toast":15,"miso-butter-and-egg-toast":1666,"mushrooms-on-toast":19,"peach-and-almond-parfait":1618,"cherry-chocolate-parfait":1597,"pumpkin-pie-parfait":1618,"grape-and-almond-parfait":1618,"pineapple-coconut-parfait":1596,"yogurt-with-cherries-and-almonds":1618,"mango-shrikhand-style-parfait":1618,"yogurt-with-dates-and-almonds":1618,"chocolate-cinnamon-yogurt-bowl":1597,"pineapple-mango-and-coconut-yogurt-bowl":1596,"peach-and-walnut-yogurt-bowl":1618,"pear-and-honey-yogurt-bowl":1618,"orange-and-peanut-yogurt-bowl":1618,"mango-and-peanut-yogurt-bowl":1618,"baba-ghanoush":1987,"labneh-style-yogurt-with-mint":29,"whipped-feta-with-honey":29,"cucumber-raita-with-mint":1985,"edamame-hummus":221,"zucchini-and-parmesan-ribbon-salad":1962,"bulgur-chickpea-and-cucumber-salad":124,"couscous-date-and-almond-salad":1947,"bulgur-spinach-and-feta-salad":124,"rice-corn-and-avocado-salad":126,"brown-rice-edamame-and-carrot-salad":1532,"rice-salad-with-tuna-and-olives":102,"rice-salad-with-peppers-and-egg":126,"couscous-with-chickpeas-and-carrots":1572,"couscous-orange-and-olive-salad":1947,"barley-chickpea-and-pepper-salad":122,"barley-pea-and-mint-salad":122,"apple-grape-and-walnut-salad":142,"pineapple-berry-and-mint-salad":1750,"mango-pineapple-and-coconut-salad":142,"orange-date-and-mint-salad":145,"mango-pineapple-and-peanut-salad":142,"sun-dried-tomato-and-basil-muffins":1991,"coconut-and-cranberry-cookies":46,"oatmeal-cranberry-cookies":1631,"cinnamon-chocolate-cookies":49,"chocolate-and-orange-cookies":49,"coconut-and-pineapple-cookies":46,"coconut-and-cashew-cookies":46,"sesame-cookies":52,"peach-lemonade":176,"pineapple-and-orange-punch":176,"chicken-and-avocado-quesadillas":379,"turkey-and-apple-quesadillas":379,"broccoli-and-chicken-quesadillas":379,"kimchi-and-chicken-quesadillas":379,"jerk-chicken-and-mango-quesadillas":379,"sweet-potatoes-stuffed-with-pinto-beans":171,"peppers-stuffed-with-bulgur-and-chickpeas":172,"eggplant-stuffed-with-lentils":120,"eggplant-stuffed-with-rice-and-mozzarella":120,"peppers-stuffed-with-couscous-and-mozzarella":172,"peppers-stuffed-with-curried-lentils":172,"peppers-stuffed-with-quinoa-and-feta":172,"beef-shawarma-wraps":27,"steak-and-black-bean-burritos":27,"peanut-steak-wraps":27,"hoisin-beef-wraps":27,"chimichurri-steak-wraps":27,"garlic-mushroom-and-egg-toast":19,"garlic-mushrooms-on-toast-with-parsley":19,"mushroom-and-garlic-toast-champi-ones-style":19,"tomato-garlic-and-olive-oil-toast-with-egg":16,"labneh-style-yogurt-and-tomato-toast":15,"tomato-and-mayonnaise-toast":15,"sausage-tomato-and-cheddar-scramble":9,"sausage-and-onion-scramble":9,"eggplant-and-tomato-stew-zaalouk-style":83,"okra-corn-and-tomato-stew-with-rice":80,"okra-and-coconut-curry":80,"zucchini-oatmeal-cookies":1631,"carrot-cake-style-cookies":1631,"sweet-potato-oat-cookies":1631,"sesame-and-honey-cookies-barazek-style":52,"peanut-cookies":53,"almond-and-nutmeg-cookies":53,"almond-cookies":53,"coffee-muffins":1991,"goat-cheese-and-thyme-muffins":1991,"bacon-and-scallion-biscuits":1991,"feta-and-dill-scones":1991,"parmesan-and-rosemary-scones":1991,"orange-milk-pudding":1567,"coconut-pudding-with-corn-maja-blanca-style":1567,"coconut-pudding-with-mango":1567,"mango-and-coconut-milk-ice-pops":2009,"mango-kulfi-style-pops":2009,"sausage-and-mushroom-pasta":97,"sausage-and-kale-pasta":97,"pasta-with-asparagus-and-peas":209,"pasta-with-spinach-dill-and-feta":200,"noodles-with-sausage-and-mushrooms":97,"cajun-sausage-pasta":97,"rasta-style-pepper-pasta":210,"sausage-and-tomato-pasta":97,"lemongrass-tofu-noodle-soup":1590,"okra-soup-with-fish":88,"black-bean-soup-with-sausage":1799,"fish-soup-with-coconut":88,"turkey-and-sausage-gumbo-soup":1688,"white-bean-and-sausage-soup-louisiana-style":1799,"shrimp-and-chickpea-stew":1705,"ground-beef-giniling":77,"fish-braised-with-pineapple":1829,"tofu-and-tomato-stew":104,"fish-and-tomato-stew-with-thyme-thieboudienne-style":1829,"lentil-and-sweet-potato-wat":1563,"fish-and-potato-stew-cazuela-style":1829,"fish-courtbouillon":1829,"turkey-and-sausage-gumbo":1688,"fish-potato-and-olive-stew":1829,"pork-with-potatoes-and-paprika":1739,"pork-chops-with-eggplant-and-tomato":1739,"pork-chops-with-apples-and-potatoes":1739,"pork-chops-with-parsnips-and-apple":1739,"pork-chops-with-green-beans-and-corn":1739,"pork-with-potatoes-and-lemon":1739,"lentil-and-feta-burgers":71,"lentil-and-cumin-burgers":71,"turkey-club-with-bacon-and-egg":64,"avocado-cucumber-and-tomato-sandwich":190,"chicken-and-pineapple-salad-sandwich":1908,"cajun-chicken-salad-sandwich":1908,"chicken-and-tzatziki-style-sandwich":1908,"mint-and-cucumber-sandwich":190,"chicken-avocado-and-salsa-sandwich":1908,"curried-chicken-and-mango-sandwich":1908,"pizza-with-sausage-and-onions":54,"potato-and-sausage-pizza":54,"three-meat-pizza":54,"tomato-and-garlic-flatbread":227,"cajun-sausage-pizza":54,"sausage-and-cheddar-pizza":54,"shrimp-and-lemongrass-skewers":1924,"shrimp-and-cilantro-skewers":1924,"shrimp-zucchini-and-lemon-skewers":1924,"shrimp-skewers-with-lime-and-chile":1924,"jerk-shrimp-and-mango-skewers":1924,"shrimp-and-lemongrass-rice-bowls":155,"pork-and-noodle-bowls-bun-thit-style":117,"pork-adobo-rice-bowls":117,"beef-tapa-style-bowls-with-tomato":1974,"salmon-pea-and-potato-bowls":1564,"tuna-white-bean-and-pepper-bowls":212,"shrimp-and-black-bean-bowls":1589,"cajun-salmon-bowls":1564,"barbecue-pork-bowls":117,"lentil-tomato-and-feta-bowls":1563,"shrimp-quinoa-and-feta-bowls":155,"lamb-and-bulgur-bowls":1974,"salmon-and-quinoa-bowls-with-dill":1564,"lentil-and-rice-bowls-with-yogurt":1563,"tandoori-style-salmon-bowls":1564,"beef-and-basil-rice-bowls":1974,"beef-and-kimchi-bowls":1974,"coconut-shrimp-bowls":155,"pork-and-pineapple-rice-bowls":117,"steak-and-quinoa-bowls-with-corn":1974,"coconut-waffles":186,"bacon-waffles":186,"mango-and-coconut-waffles":186,"cinnamon-waffles-churro-style":186,"chocolate-ricotta-pancakes":1605,"peanut-noodles":1616,"tuna-white-bean-salad":102,"beef-pot-roast":258,"quinoa-chickpea-salad":1581,"hummus-and-vegetables":1981,"breakfast-tacos":1589,"stuffed-baked-potatoes":2123,"cauliflower-fried-rice-with-egg":1870,"zucchini-pizza-boats":121,"roasted-carrots-with-cumin":262,"guacamole":221,"sesame-cucumber-salad":1959,"kimchi-stew-with-pork-and-tofu":440,"lemongrass-chicken-noodle-bowls":2078,"chana-masala":1822,"palak-paneer":1827,"lamb-curry-with-yogurt":2080,"egg-drop-soup":430,"sour-tamarind-style-shrimp-soup":2092,"filipino-garlic-fried-rice":1872,"tuna-ni-oise-salad":102,"chickpeas-with-spinach-seville-style":2099,"moussaka":343,"fried-sweet-plantains":373,"chicken-and-sausage-gumbo":1688,"german-braised-red-cabbage":230,"colcannon":1975,"jeera-rice":1872,"black-bean-burgers-usda-kitchen":1833,"candied-yams":231,"chickpeas-and-spinach-saut-":408,"eve-s-tasty-turkey-tetrazzini":183,"french-spinach-frittata":20,"julia-s-saut-ed-steamed-collards":370,"kale-salad-with-yogurt-dressing":253,"peanut-butter-n-fruit-wich":471,"rice-pudding":1556,"spinach-tomatoes-and-corn":1979,"vegetarian-spaghetti-sauce":1505,"vinaigrette-salad-dressing":325,"five-vegetable-stir-fry":1790,"lamb-and-spinach-curry-saag-style":76,"lamb-rogan-josh-style-curry":75,"paneer-and-pea-curry":1828,"paneer-butter-style-curry":1827,"mixed-vegetable-korma":81,"cabbage-and-potato-curry":1818,"vegetable-barley-soup":1793,"cabbage-soup":1793,"italian-wedding-style-soup":1697,"lasagna-style-soup":1698,"mexican-style-vegetable-soup":1810,"lime-shrimp-soup":1702,"yogurt-and-rice-soup-with-mint":432,"sausage-and-chickpea-soup-spanish-style":407,"french-green-bean-and-ham-soup":1804,"ginger-shrimp-and-cabbage-soup":1702,"coconut-shrimp-soup":1702,"corn-and-shrimp-soup-creole-style":1702,"smoky-pork-and-corn-chili":2018,"pork-ragu-over-polenta":2019,"pork-chili-verde":2018,"spanish-pork-and-pepper-stew":2019,"pork-and-sauerkraut-stew":2018,"red-braised-pork":2019,"filipino-pork-and-pineapple-stew":2018,"shrimp-tacos-with-cabbage":1868,"pork-and-pineapple-tacos-al-pastor-style":1866,"zucchini-and-corn-tacos":250,"lentil-walnut-tacos":1589,"tofu-tacos-sofritas-style":412,"eggplant-tacos":415,"kimchi-pork-tacos":1867,"gochujang-tofu-tacos":414,"jerk-shrimp-tacos-with-mango":1868,"shrimp-burrito-bowls":1589,"tofu-burrito-bowls":1570,"cauliflower-and-pinto-bowls":1589,"pork-carnitas-style-bowls":1589,"salmon-rice-bowls":1971,"smoked-sausage-and-greens-bowls":438,"chimichurri-steak-bowls":1589,"cuban-style-pork-bowls":1589,"sausage-and-pepper-polenta-bowls":437,"sausage-cabbage-and-barley-bowls":437,"jeweled-couscous":1963,"tahini-lentil-salad":1588,"herbed-bulgur-with-dates":1944,"brown-rice-and-cucumber-sesame-salad":1562,"thai-style-rice-salad":126,"bean-rice-and-tuna-salad-italian-style":127,"smoky-chickpea-and-bulgur-salad":1944,"lentil-salad-with-mustard-dressing":1953,"kale-salad-with-cranberries":253,"steak-salad-with-blue-cheese":214,"broccoli-and-bacon-salad":1573,"fennel-and-orange-salad":145,"white-bean-and-tuna-salad-on-arugula":102,"bistro-salad-with-bacon-and-egg":255,"tuna-egg-and-tomato-salad-spanish-style":1968,"pasta-with-garlic-and-oil":204,"pasta-with-tuna-and-capers":198,"pasta-with-olives-and-capers":95,"tomato-and-white-bean-pasta":1513,"butternut-squash-and-sage-pasta":204,"broccoli-and-garlic-pasta":204,"sun-dried-tomato-and-spinach-pasta":94,"ricotta-and-pea-pasta-with-mint":209,"tuna-pea-pasta":198,"hoisin-chicken-noodles":2024,"peanut-noodles-with-cucumber":1616,"edamame-and-ginger-noodles":1616,"kimchi-and-tuna-pasta":198,"peanut-rice-noodles-with-vegetables":1664,"pad-see-ew-style-chicken-noodles":1846,"tuna-pasta-filipino-style":199,"chicken-and-mustard-cream-pasta":2024,"pasta-with-herb-butter":204,"tikka-masala-style-pasta":1846,"mushroom-and-noodle-skillet-german-style":96,"creamy-avocado-pasta":203,"baked-penne-with-sausage-and-spinach":169,"pesto-chicken-pasta-bake":183,"turkey-tetrazzini-style-bake":183,"chicken-broccoli-and-pasta-bake":183,"buffalo-chicken-pasta-bake":183,"green-chile-chicken-pasta-bake":183,"chicken-and-mushroom-pasta-gratin":183,"cajun-sausage-pasta-bake":169,"pulled-chicken-and-pimento-style-pasta-bake":183,"classic-macaroni-salad":1721,"chicken-and-grape-pasta-salad":2024,"tuna-macaroni-salad":198,"tuna-and-olive-pasta-salad":199,"green-rice-with-spinach":1872,"cilantro-lime-rice":1872,"green-chile-rice":1872,"mexican-quinoa-with-corn":1583,"lemon-dill-rice":1558,"greek-spinach-rice":1872,"cumin-rice":1558,"tomato-pulao":1872,"coconut-thyme-rice":1558,"pumpkin-rice":1872,"pineapple-rice":1558,"ginger-scallion-rice":1872,"coconut-lime-rice":1558,"rice-with-bean-sprouts":1872,"pecan-rice":1558,"couscous-with-carrots-and-raisins":1583,"peanut-and-spinach-rice":1872,"rice-with-corn-peruvian-style":1558,"quinoa-with-peas-and-mint":1562,"rice-and-peas-venetian-style":1872,"barley-with-tomato-and-basil":1527,"sweet-potato-and-black-bean-scramble":1561,"black-bean-and-salsa-scramble":1561,"curried-cauliflower-and-egg-scramble":1666,"scrambled-eggs-with-asparagus-and-ham":1666,"cajun-crab-scramble":1666,"plantain-and-egg-scramble":1666,"vietnamese-herb-eggs":13,"broccoli-and-cheddar-frittata":1887,"zucchini-and-parmesan-frittata":1887,"sausage-and-pepper-frittata":1884,"spinach-feta-and-dill-frittata":20,"cajun-sausage-frittata":1885,"spinach-and-cheddar-egg-muffins":416,"broccoli-and-swiss-egg-muffins":450,"kale-and-feta-egg-muffins":416,"pizza-style-egg-muffins":1884,"greek-egg-muffins":416,"turkey-and-potato-hash":240,"mushroom-and-spinach-hash-with-eggs":376,"brussels-sprout-and-sausage-hash":174,"italian-sausage-and-pepper-hash":404,"potato-and-frankfurter-hash":174,"apple-pie-overnight-oats":1523,"pumpkin-overnight-oats":1524,"carrot-cake-overnight-oats":1523,"mocha-overnight-oats":1579,"peach-cobbler-overnight-oats":1524,"almond-joy-style-overnight-oats":1579,"oat-milk-and-almond-butter-overnight-oats":1523,"pear-and-ginger-overnight-oats":1524,"pina-colada-overnight-oats":1523,"honey-and-walnut-overnight-oats":1524,"date-and-tahini-overnight-oats":1523,"mango-lassi-overnight-oats":1524,"orange-and-almond-overnight-oats":1523,"coconut-milk-and-mango-overnight-oats":1524,"muesli-with-apple-and-raisins":1523,"zucchini-pancakes-savory":1894,"applesauce-pancakes":1604,"zucchini-and-scallion-pancakes-korean-style":1894,"apple-and-raisin-pancakes-german-style":1604,"chocolate-cherry-smoothie":256,"coffee-banana-smoothie":1640,"beet-and-berry-smoothie":364,"oat-milk-green-smoothie":363,"oat-milk-peanut-butter-smoothie":363,"coconut-pineapple-green-smoothie":1643,"kiwi-and-pepita-yogurt-bowl":1628,"turkey-melt":1689,"barbecue-chicken-melt":1689,"turkey-cranberry-melt":1689,"buffalo-chicken-melt":1689,"fried-egg-and-cheddar-sandwich":62,"caprese-panini":1660,"pesto-chicken-panini":1689,"zucchini-and-ricotta-panini":1660,"tomato-arugula-and-goat-cheese-panini":1660,"egg-salad-sandwich":63,"turkey-apple-and-cheddar-sandwich":1689,"tuna-and-white-bean-sandwich":196,"turkey-club-style-sandwich":64,"black-bean-burgers":1833,"beet-and-black-bean-burgers":1833,"sweet-potato-and-white-bean-burgers":1833,"chickpea-and-carrot-burgers":1834,"quinoa-and-black-bean-burgers":1833,"white-bean-and-basil-burgers":1833,"spicy-bean-and-corn-burgers":1833,"falafel-style-burgers":1834,"chickpea-and-spinach-masala-burgers":1834,"black-bean-island-burgers-with-mango":71,"spiced-chickpeas-and-carrots-with-tahini":238,"eggplant-and-chickpea-sheet-pan":307,"moroccan-spiced-salmon-and-carrots":1781,"greek-pork-skewers":1925,"maple-pork-and-peach-skewers":1926,"vegetable-kebabs":391,"paneer-tikka":388,"filipino-style-barbecue-pork-skewers":1925,"paprika-pork-skewers":1926,"white-pizza-with-spinach":228,"pesto-chicken-flatbread":55,"potato-and-rosemary-flatbread":57,"zucchini-and-ricotta-flatbread":425,"barbecue-chicken-flatbread":61,"cheeseburger-flatbread":58,"refried-bean-tostada-pizzas":1929,"taco-flatbread":58,"spinach-and-feta-flatbread":228,"spiced-lamb-flatbread":59,"zucchini-and-feta-flatbread-with-mint":425,"curried-chicken-naan-pizza":55,"hoisin-chicken-flatbread":61,"thai-peanut-chicken-flatbread":55,"bacon-and-onion-flatbread-flammkuchen-style":426,"peanut-butter-banana-toast":17,"salmon-and-cream-cheese-toast":399,"avocado-corn-and-bacon-toast":1900,"white-bean-and-rosemary-toast":191,"ricotta-and-pesto-toast":1902,"chickpea-and-olive-toast":1576,"tomato-rubbed-toast":16,"spiced-chickpea-toast":1576,"broccoli-cheddar-stuffed-potatoes":378,"ham-and-broccoli-stuffed-potatoes":378,"kale-and-cranberry-stuffed-squash":377,"greek-stuffed-zucchini":118,"taco-stuffed-potatoes":119,"quinoa-stuffed-zucchini":121,"potatoes-stuffed-with-sauerkraut-and-ham":170,"hoisin-chicken-lettuce-wraps":1916,"buffalo-chicken-lettuce-wraps":288,"jerk-chicken-lettuce-wraps":1916,"roasted-cauliflower-with-paprika":1778,"roasted-green-beans-with-garlic":1978,"roasted-root-vegetables":242,"roasted-zucchini-with-parmesan":1584,"roasted-cauliflower-with-pesto":1778,"roasted-eggplant-with-oregano":335,"roasted-zucchini-with-feta-and-mint":1584,"roasted-cauliflower-with-tahini":1734,"roasted-carrots-with-cumin-yogurt":262,"curry-roasted-cauliflower":1778,"miso-roasted-squash":1734,"soy-roasted-mushrooms":233,"cumin-lime-roasted-carrots":262,"baked-plantains":374,"berbere-roasted-carrots-and-parsnips":262,"moroccan-spiced-roasted-beets":266,"cajun-roasted-okra":267,"creamed-corn-with-peppers":1606,"white-beans-and-kale":1514,"vinegar-cabbage-stir-fry":230,"spiced-cabbage-with-peas":230,"brazilian-style-garlic-collards":367,"braised-cabbage-with-apple":230,"mashed-sweet-potatoes-with-maple":189,"mashed-cauliflower-with-parmesan":460,"mashed-butternut-squash":189,"parsnip-mash":461,"coconut-mashed-sweet-potatoes":189,"brussels-sprout-slaw":35,"classic-potato-salad":255,"cucumber-and-dill-salad-with-sour-cream":1959,"cucumber-salad-with-peanuts":1959,"spicy-cucumber-salad":1562,"cucumber-raita":1959,"potato-and-green-bean-salad":421,"cajun-potato-salad":1957,"roasted-pepper-and-tuna-salad":102,"classic-hummus":1981,"roasted-pepper-hummus":1981,"beet-hummus":1981,"olive-tapenade":466,"whipped-feta-dip":320,"pumpkin-yogurt-dip":320,"curry-yogurt-dip":320,"edamame-dip":221,"pimento-style-cheese":222,"pinto-and-corn-cowboy-caviar":1988,"mint-and-cilantro-yogurt-dip":320,"banana-nut-muffins":43,"pumpkin-muffins":38,"double-chocolate-muffins":44,"oatmeal-raisin-muffins":41,"peanut-butter-chocolate-chip-muffins":44,"zucchini-muffins":37,"chocolate-chip-muffins":44,"cheddar-and-scallion-muffins":1996,"pear-and-ginger-muffins":37,"mocha-chip-muffins":44,"sweet-potato-muffins":38,"lemon-ricotta-muffins":40,"tahini-and-honey-muffins":42,"peach-crisp":2001,"snickerdoodle-style-cookies":454,"cranberry-orange-cookies":50,"coconut-cookies":46,"thumbprint-jam-cookies":48,"oat-and-jam-bars":2008,"cashew-spice-cookies":455,"shortbread-style-cookies":50,"peanut-and-sesame-cookies":52,"coconut-lime-bars":1535,"almond-cranberry-bites":277,"carrot-cake-bites":187,"lemon-coconut-bites":187,"gingerbread-bites":187,"orange-and-almond-date-bites":1580,"coconut-lime-cashew-bites":187,"watermelon-lime-pops":327,"peanut-butter-banana-soft-serve":330,"peach-frozen-yogurt":334,"orange-and-date-salad":33,"creamy-mango-and-pineapple-salad":33,"slow-cooker-jerk-spiced-pulled-pork-with-okra-and-black-beans":2019,"slow-cooker-island-curry-pulled-pork-with-carrots-and-potatoes":2018,"slow-cooker-adobo-style-pulled-pork-with-potatoes-and-carrots":2019,"slow-cooker-ginger-and-coconut-pulled-pork-with-squash-and-eggplant":2018,"slow-cooker-lemongrass-pulled-pork-with-cabbage-and-carrots":2019,"slow-cooker-black-pepper-and-lime-pulled-pork-with-cabbage-and-white-beans":2018,"slow-cooker-thai-red-curry-pulled-pork-with-eggplant-and-broccoli":2019,"slow-cooker-thai-peanut-pulled-pork-with-sweet-potatoes-and-chickpeas":2018,"slow-cooker-teriyaki-pulled-pork-with-cabbage-and-broccoli":2019,"slow-cooker-miso-ginger-pulled-pork-with-cabbage-and-white-beans":2018,"slow-cooker-gochujang-pulled-pork-with-cabbage-and-sweet-potatoes":2019,"slow-cooker-bulgogi-style-pulled-pork-with-potatoes-and-white-beans":2018,"slow-cooker-hoisin-ginger-pulled-pork-with-green-beans-and-broccoli":2019,"slow-cooker-black-pepper-and-oyster-sauce-pulled-pork-with-green-beans-and-white-beans":2018,"slow-cooker-tomato-basil-pulled-pork-with-broccoli-and-white-beans":2019,"slow-cooker-tuscan-style-pulled-pork-with-cauliflower-and-potatoes":2018,"slow-cooker-olive-and-caper-pulled-pork-with-fennel-and-white-beans":2019,"slow-cooker-mustard-thyme-pulled-pork-with-fennel-and-white-beans":2018,"slow-cooker-proven-al-herb-pulled-pork-with-green-beans-and-eggplant":2019,"slow-cooker-mustard-paprika-pulled-pork-with-potatoes-and-white-beans":2018,"slow-cooker-paprika-cream-pulled-pork-with-potatoes-and-green-beans":2019,"slow-cooker-cajun-pulled-pork-with-sweet-potatoes-and-kidney-beans":2018,"slow-cooker-barbecue-pulled-pork-with-green-beans-and-sweet-potatoes":2019,"slow-cooker-buttermilk-ranch-style-pulled-pork-with-carrots-and-white-beans":2018,"slow-cooker-chili-lime-pulled-pork-with-sweet-potatoes-and-squash":2019,"slow-cooker-citrus-mojo-pulled-pork-with-squash-and-black-beans":2018,"slow-cooker-chimichurri-style-pulled-pork-with-squash-and-potatoes":2019,"slow-cooker-maple-mustard-pulled-pork-with-carrots-and-sweet-potatoes":2018,"slow-cooker-apple-and-sage-pulled-pork-with-brussels-sprouts-and-white-beans":2019,"slow-cooker-honey-garlic-pulled-pork-with-green-beans-and-broccoli":2018,"one-pot-smoky-tomato-and-thyme-rice-with-white-fish-and-green-beans":1875,"one-pot-smoky-tomato-and-thyme-rice-with-tofu-and-cabbage":1875,"one-pot-tikka-spiced-rice-with-white-fish-and-potatoes":1875,"one-pot-tikka-spiced-rice-with-tofu-and-carrots":1875,"jerk-spiced-salmon-foil-packets-with-pineapple-and-corn":1564,"island-curry-salmon-foil-packets-with-peppers-and-carrots":225,"ginger-and-coconut-salmon-foil-packets-with-mushrooms-and-peppers":1564,"lemongrass-salmon-foil-packets-with-snap-peas-and-cabbage":1564,"thai-red-curry-salmon-foil-packets-with-snap-peas-and-peppers":1564,"teriyaki-salmon-foil-packets-with-mushrooms-and-cabbage":1564,"gochujang-salmon-foil-packets-with-spinach-and-cabbage":225,"hoisin-ginger-salmon-foil-packets-with-snap-peas-and-green-beans":225,"proven-al-herb-salmon-foil-packets-with-zucchini-and-green-beans":1564,"mustard-paprika-salmon-foil-packets-with-sauerkraut-and-parsnips":225,"barbecue-salmon-foil-packets-with-corn-and-green-beans":1564,"thai-red-curry-pork-chops-noodle-soup-with-squash":1662,"thai-peanut-shrimp-noodle-soup-with-cabbage":1703,"teriyaki-shrimp-noodle-soup-with-carrots":1702,"miso-ginger-shrimp-noodle-soup-with-sweet-potatoes":1703,"hoisin-ginger-shrimp-noodle-soup-with-eggplant":1702,"black-pepper-and-oyster-sauce-shrimp-noodle-soup-with-carrots":1703,"tikka-spiced-shrimp-noodle-soup-with-sweet-potatoes":1702,"turmeric-and-cumin-shrimp-noodle-soup-with-potatoes":1703,"herb-and-turmeric-lentil-pot-with-eggplant-and-carrots":83,"grilled-berbere-tofu-with-peppers-and-corn":156,"grilled-west-african-peanut-tofu-with-zucchini":157,"grilled-smoky-tomato-and-thyme-salmon-with-tomatoes-and-cucumber":153,"grilled-smoky-tomato-and-thyme-tofu-with-zucchini":156,"grilled-jerk-spiced-tofu-with-corn-and-cabbage":157,"grilled-island-curry-tofu-with-tomatoes-and-cucumber":156,"grilled-ginger-and-coconut-tofu-with-mango-and-tomatoes":157,"grilled-black-pepper-and-lime-tofu-with-cucumber-and-bean-sprouts":156,"grilled-thai-red-curry-tofu-with-zucchini":157,"grilled-thai-peanut-tofu-with-cabbage-and-carrots":156,"grilled-bulgogi-style-tofu-with-cucumber":157,"grilled-hoisin-ginger-salmon-with-asparagus":153,"grilled-hoisin-ginger-tofu-with-zucchini":156,"grilled-black-pepper-and-oyster-sauce-tofu-with-asparagus":157,"grilled-tikka-spiced-salmon-with-tomatoes-and-cucumber":153,"grilled-tikka-spiced-tofu-with-zucchini":156,"grilled-turmeric-and-cumin-tofu-with-tomatoes-and-cucumber":157,"grilled-smoky-pepper-tofu-with-peppers-and-corn":156,"grilled-mustard-thyme-salmon-with-asparagus":153,"grilled-cajun-salmon-with-tomatoes-and-cucumber":153,"grilled-citrus-mojo-salmon-with-corn-and-tomatoes":153,"grilled-maple-mustard-salmon-with-peppers-and-corn":149,"grilled-buffalo-tofu-with-cabbage":157,"moroccan-spiced-turkey-patties-with-zucchini":162,"moroccan-spiced-salmon-patties-with-peppers":163,"berbere-beef-patties-with-cabbage":167,"berbere-lamb-patties-with-carrots":162,"smoky-tomato-and-thyme-beef-patties-with-cabbage":167,"smoky-tomato-and-thyme-lamb-patties-with-peppers":162,"smoky-tomato-and-thyme-turkey-patties-with-corn":167,"jerk-spiced-lamb-patties-with-corn":162,"jerk-spiced-turkey-patties-with-sweet-potatoes":167,"island-curry-lamb-patties-with-spinach":162,"island-curry-turkey-patties-with-potatoes":167,"island-curry-salmon-patties-with-carrots":164,"adobo-style-white-bean-patties-with-mushrooms":165,"adobo-style-beef-patties-with-spinach":162,"adobo-style-turkey-patties-with-peppers":167,"lemongrass-turkey-patties-with-carrots":162,"lemongrass-salmon-patties-with-cabbage":163,"lemongrass-white-bean-patties-with-snap-peas":165,"black-pepper-and-lime-turkey-patties-with-carrots":167,"black-pepper-and-lime-salmon-patties-with-cabbage":164,"teriyaki-white-bean-patties-with-peppers":165,"teriyaki-beef-patties-with-carrots":162,"miso-ginger-beef-patties-with-spinach":167,"miso-ginger-turkey-patties-with-cabbage":162,"gochujang-turkey-patties-with-cabbage":167,"gochujang-salmon-patties-with-carrots":163,"bulgogi-style-turkey-patties-with-mushrooms":162,"bulgogi-style-white-bean-patties-with-peppers":165,"bulgogi-style-beef-patties-with-carrots":167,"hoisin-ginger-salmon-patties-with-snap-peas":164,"hoisin-ginger-white-bean-patties-with-mushrooms":165,"hoisin-ginger-beef-patties-with-peppers":162,"black-pepper-and-oyster-sauce-white-bean-patties-with-peppers":166,"black-pepper-and-oyster-sauce-beef-patties-with-carrots":167,"tikka-spiced-turkey-patties-with-peppers":162,"tikka-spiced-salmon-patties-with-peas":163,"turmeric-and-cumin-salmon-patties-with-potatoes":164,"turmeric-and-cumin-beef-patties-with-spinach":167,"shawarma-spiced-beef-patties-with-zucchini":162,"herb-and-turmeric-beef-patties-with-spinach":167,"herb-and-turmeric-lamb-patties-with-potatoes":162,"lemon-oregano-white-bean-patties-with-peppers":165,"lemon-oregano-lamb-patties-with-zucchini":167,"tomato-and-cinnamon-lamb-patties-with-potatoes":162,"tomato-and-cinnamon-turkey-patties-with-zucchini":167,"tomato-basil-turkey-patties-with-zucchini":162,"tomato-basil-salmon-patties-with-mushrooms":163,"tomato-basil-white-bean-patties-with-peppers":166,"olive-and-caper-white-bean-patties-with-zucchini":165,"olive-and-caper-beef-patties-with-potatoes":167,"smoky-pepper-beef-patties-with-carrots":162,"smoky-pepper-lamb-patties-with-zucchini":167,"smoky-paprika-lamb-patties-with-mushrooms":162,"smoky-paprika-turkey-patties-with-peas":167,"proven-al-herb-turkey-patties-with-zucchini":162,"proven-al-herb-salmon-patties-with-peppers":164,"mustard-paprika-salmon-patties-with-peas":163,"mustard-paprika-white-bean-patties-with-cabbage":166,"mustard-paprika-beef-patties-with-potatoes":167,"paprika-cream-white-bean-patties-with-peas":165,"paprika-cream-beef-patties-with-potatoes":162,"paprika-cream-lamb-patties-with-carrots":167,"worcestershire-and-thyme-beef-patties-with-carrots":162,"worcestershire-and-thyme-lamb-patties-with-potatoes":167,"cajun-lamb-patties-with-sweet-potatoes":162,"cajun-turkey-patties-with-peppers":167,"barbecue-turkey-patties-with-potatoes":162,"barbecue-pinto-bean-patties-with-corn":166,"barbecue-beef-patties-with-peppers":167,"chili-lime-black-bean-patties-with-zucchini":165,"chili-lime-beef-patties-with-sweet-potatoes":162,"green-chile-beef-patties-with-potatoes":167,"citrus-mojo-salmon-patties-with-sweet-potatoes":164,"maple-mustard-salmon-patties-with-spinach":163,"honey-garlic-white-bean-patties-with-peppers":166,"tikka-spiced-chicken-and-rice-bake-with-carrots":182,"shawarma-spiced-chicken-and-bulgur-bake-with-cauliflower":182,"lemon-oregano-chicken-and-bulgur-bake-with-eggplant":182,"tomato-and-cinnamon-chicken-and-rice-bake-with-okra":183,"tomato-basil-chicken-and-pasta-bake-with-fennel":182,"tuscan-style-chicken-and-pasta-bake-with-potatoes":183,"olive-and-caper-smoked-sausage-and-couscous-bake-with-cauliflower":169,"smoky-pepper-chicken-and-bulgur-bake-with-carrots":182,"smoky-paprika-smoked-sausage-and-rice-bake-with-potatoes":169,"smoky-paprika-chicken-and-rice-bake-with-cauliflower":183,"mustard-thyme-chicken-and-rice-bake-with-carrots":182,"proven-al-herb-chicken-and-noodle-bake-with-eggplant":183,"mustard-paprika-smoked-sausage-and-noodle-bake-with-carrots":169,"paprika-cream-smoked-sausage-and-noodle-bake-with-carrots":168,"worcestershire-and-thyme-smoked-sausage-and-barley-bake-with-carrots":169,"worcestershire-and-thyme-chicken-and-barley-bake-with-parsnips":182,"cajun-chicken-and-pasta-bake-with-celery":183,"barbecue-chicken-and-rice-bake-with-sweet-potatoes":182,"buttermilk-ranch-style-chicken-and-rice-bake-with-potatoes":183,"buttermilk-ranch-style-smoked-sausage-and-rice-bake-with-broccoli":168,"chili-lime-smoked-sausage-and-rice-bake-with-cauliflower":169,"green-chile-smoked-sausage-and-rice-bake-with-potatoes":168,"green-chile-chicken-and-quinoa-bake-with-cauliflower":182,"maple-mustard-smoked-sausage-and-pasta-bake-with-brussels-sprouts":169,"apple-and-sage-smoked-sausage-and-brown-rice-bake-with-squash":168,"apple-and-sage-chicken-and-quinoa-bake-with-sweet-potatoes":183,"buffalo-chickpea-and-brown-rice-bake-with-cauliflower":436,"buffalo-chicken-and-pasta-bake-with-celery":183,"west-african-peanut-beef-stuffed-baked-potatoes-with-tomatoes":118,"west-african-peanut-turkey-stuffed-sweet-potatoes-with-spinach":119,"thai-red-curry-beef-stuffed-baked-potatoes-with-mushrooms":118,"thai-red-curry-turkey-stuffed-sweet-potatoes-with-snap-peas":119,"thai-peanut-turkey-stuffed-sweet-potatoes-with-snap-peas":118,"gochujang-beef-stuffed-baked-potatoes-with-spinach":119,"gochujang-turkey-stuffed-sweet-potatoes-with-zucchini":118,"turmeric-and-cumin-turkey-stuffed-sweet-potatoes-with-tomatoes":119,"tomato-and-cinnamon-turkey-stuffed-sweet-potatoes-with-spinach":118,"tuscan-style-beef-stuffed-baked-potatoes-with-asparagus":119,"olive-and-caper-beef-stuffed-baked-potatoes-with-zucchini":118,"olive-and-caper-turkey-stuffed-sweet-potatoes-with-tomatoes":119,"mustard-thyme-beef-stuffed-baked-potatoes-with-mushrooms":118,"proven-al-herb-beef-stuffed-baked-potatoes-with-zucchini":119,"proven-al-herb-turkey-stuffed-sweet-potatoes-with-tomatoes":118,"mustard-paprika-turkey-stuffed-sweet-potatoes-with-mushrooms":119,"worcestershire-and-thyme-beef-stuffed-baked-potatoes-with-mushrooms":118,"cajun-beef-stuffed-baked-potatoes-with-corn":119,"cajun-turkey-stuffed-sweet-potatoes-with-tomatoes":118,"barbecue-turkey-stuffed-sweet-potatoes-with-zucchini":119,"chili-lime-beef-stuffed-baked-potatoes-with-zucchini":118,"green-chile-beef-stuffed-baked-potatoes-with-spinach":119,"green-chile-turkey-stuffed-sweet-potatoes-with-corn":118,"chimichurri-style-white-bean-stuffed-baked-potatoes-with-peppers":171,"maple-mustard-turkey-stuffed-sweet-potatoes-with-asparagus":119,"buffalo-turkey-stuffed-baked-potatoes-with-spinach":118,"berbere-chickpea-tray-bake-with-carrots-and-peppers":262,"adobo-style-white-bean-tray-bake-with-carrots-and-mushrooms":262,"miso-ginger-chickpea-tray-bake-with-cabbage-and-asparagus":1670,"tomato-basil-white-bean-tray-bake-with-fennel-and-peppers":242,"proven-al-herb-white-bean-tray-bake-with-fennel-and-peppers":242,"maple-mustard-chickpea-tray-bake-with-carrots-and-mushrooms":233,"honey-garlic-white-bean-tray-bake-with-green-beans-and-asparagus":1736,"berbere-bulgur-skillet-with-shrimp-and-cabbage":1706,"west-african-peanut-quinoa-skillet-with-black-beans-and-eggplant":1566,"island-curry-quinoa-skillet-with-chickpeas-and-potatoes":353,"island-curry-brown-rice-skillet-with-shrimp-and-squash":1706,"adobo-style-brown-rice-skillet-with-shrimp-and-potatoes":294,"black-pepper-and-lime-brown-rice-skillet-with-shrimp-and-cabbage":1706,"thai-red-curry-quinoa-skillet-with-chickpeas-and-sweet-potatoes":353,"thai-red-curry-brown-rice-skillet-with-shrimp-and-eggplant":294,"thai-peanut-brown-rice-skillet-with-shrimp-and-sweet-potatoes":1706,"miso-ginger-quinoa-skillet-with-white-beans-and-sweet-potatoes":1566,"miso-ginger-barley-skillet-with-shrimp-and-cabbage":294,"gochujang-brown-rice-skillet-with-shrimp-and-cabbage":294,"bulgogi-style-brown-rice-skillet-with-shrimp-and-potatoes":294,"hoisin-ginger-quinoa-skillet-with-white-beans-and-cabbage":1566,"black-pepper-and-oyster-sauce-brown-rice-skillet-with-eggs-and-cabbage":352,"black-pepper-and-oyster-sauce-quinoa-skillet-with-white-beans-and-broccoli":352,"tikka-spiced-brown-rice-skillet-with-shrimp-and-cauliflower":1706,"herb-and-turmeric-brown-rice-skillet-with-eggs-and-squash":353,"lemon-oregano-bulgur-skillet-with-shrimp-and-potatoes":294,"tomato-and-cinnamon-barley-skillet-with-shrimp-and-potatoes":1706,"tuscan-style-quinoa-skillet-with-eggs-and-broccoli":1583,"tuscan-style-quinoa-skillet-with-shrimp-and-fennel":294,"olive-and-caper-bulgur-skillet-with-shrimp-and-eggplant":1706,"smoky-pepper-couscous-skillet-with-shrimp-and-squash":294,"smoky-paprika-brown-rice-skillet-with-eggs-and-potatoes":159,"mustard-thyme-bulgur-skillet-with-shrimp-and-carrots":1706,"proven-al-herb-quinoa-skillet-with-white-beans-and-potatoes":352,"proven-al-herb-brown-rice-skillet-with-shrimp-and-eggplant":294,"barbecue-brown-rice-skillet-with-shrimp-and-potatoes":1706,"chili-lime-brown-rice-skillet-with-shrimp-and-cauliflower":1706,"green-chile-brown-rice-skillet-with-shrimp-and-potatoes":1706,"citrus-mojo-brown-rice-skillet-with-shrimp-and-squash":1706,"maple-mustard-barley-skillet-with-shrimp-and-brussels-sprouts":294,"apple-and-sage-bulgur-skillet-with-eggs-and-squash":159,"apple-and-sage-barley-skillet-with-white-beans-and-brussels-sprouts":123,"buffalo-brown-rice-skillet-with-shrimp-and-broccoli":294,"smooth-ginger-and-coconut-squash-soup":91,"smooth-miso-ginger-broccoli-soup":90,"smooth-miso-ginger-asparagus-soup":90,"smooth-herb-and-turmeric-pea-soup":90,"smooth-tuscan-style-broccoli-soup":90,"smooth-smoky-pepper-squash-soup":92,"smooth-smoky-pepper-zucchini-soup":90,"smooth-proven-al-herb-zucchini-soup":90,"smooth-buttermilk-ranch-style-corn-soup":1582,"smooth-chili-lime-squash-soup":91,"smooth-citrus-mojo-squash-soup":92,"smooth-apple-and-sage-squash-soup":91,"moroccan-spiced-glazed-carrots":262,"berbere-wilted-cabbage":230,"berbere-glazed-carrots":262,"west-african-peanut-wilted-cabbage":230,"west-african-peanut-glazed-eggplant":335,"smoky-tomato-and-thyme-glazed-carrots":262,"smoky-tomato-and-thyme-wilted-cabbage":230,"jerk-spiced-wilted-cabbage":230,"jerk-spiced-glazed-plantains":373,"island-curry-glazed-carrots":262,"island-curry-glazed-cauliflower":433,"adobo-style-glazed-carrots":262,"ginger-and-coconut-glazed-eggplant":335,"lemongrass-glazed-carrots":262,"lemongrass-glazed-broccoli":369,"lemongrass-wilted-cabbage":230,"thai-red-curry-glazed-eggplant":335,"thai-red-curry-glazed-broccoli":369,"miso-ginger-wilted-cabbage":230,"miso-ginger-glazed-eggplant":335,"miso-ginger-glazed-broccoli":370,"bulgogi-style-glazed-carrots":262,"bulgogi-style-wilted-cabbage":230,"bulgogi-style-glazed-broccoli":369,"hoisin-ginger-glazed-broccoli":370,"black-pepper-and-oyster-sauce-glazed-broccoli":369,"tikka-spiced-glazed-cauliflower":433,"tikka-spiced-glazed-carrots":262,"turmeric-and-cumin-glazed-cauliflower":433,"turmeric-and-cumin-wilted-cabbage":230,"turmeric-and-cumin-glazed-eggplant":335,"shawarma-spiced-glazed-cauliflower":433,"shawarma-spiced-glazed-eggplant":335,"shawarma-spiced-glazed-carrots":262,"herb-and-turmeric-glazed-eggplant":335,"herb-and-turmeric-glazed-carrots":262,"lemon-oregano-glazed-eggplant":335,"tomato-and-cinnamon-glazed-eggplant":335,"tomato-basil-glazed-eggplant":307,"tuscan-style-broccoli":370,"olive-and-caper-glazed-eggplant":335,"olive-and-caper-glazed-cauliflower":433,"smoky-pepper-glazed-eggplant":307,"smoky-pepper-glazed-carrots":262,"smoky-pepper-glazed-cauliflower":433,"smoky-paprika-glazed-cauliflower":433,"smoky-paprika-glazed-eggplant":335,"mustard-thyme-carrots":262,"proven-al-herb-glazed-eggplant":307,"mustard-paprika-wilted-cabbage":1606,"mustard-paprika-glazed-carrots":262,"paprika-cream-carrots":262,"paprika-cream-wilted-cabbage":230,"worcestershire-and-thyme-glazed-carrots":262,"barbecue-wilted-cabbage":1606,"buttermilk-ranch-style-carrots":262,"buttermilk-ranch-style-broccoli":369,"chili-lime-glazed-cauliflower":433,"green-chile-cauliflower":433,"green-chile-wilted-cabbage":230,"citrus-mojo-glazed-plantains":374,"chimichurri-style-carrots":1601,"chimichurri-style-cauliflower":433,"maple-mustard-glazed-carrots":262,"buffalo-glazed-cauliflower":1734,"honey-garlic-glazed-brussels-sprouts":150,"peanut-butter-snack-cake":1536,"almond-and-pear-cake":130,"orange-almond-cake":130,"date-cake-with-ginger":134,"coconut-semolina-style-cake":1535,"corn-cake-pan-de-elote-style":1995,"sticky-date-cake":134,"almond-cake-santiago-style":130,"black-bean-brownies":1672,"coconut-blondies":1535,"raspberry-style-jam-oat-bars":2008,"flapjack-oat-bars":1656,"bakewell-style-jam-bars":1632,"oat-and-cherry-crumble-bars":2008,"honey-almond-bars":130,"island-curry-egg-salad-with-spinach-and-corn":1602,"lemongrass-tuna-salad-with-lettuce-and-cucumber":102,"black-pepper-and-lime-egg-salad-with-lettuce-and-cucumber":1607,"black-pepper-and-lime-tuna-salad-with-cabbage-and-peppers":102,"teriyaki-tuna-salad-with-cabbage-and-peppers":102,"miso-ginger-egg-salad-with-lettuce-and-cucumber":255,"miso-ginger-tuna-salad-with-cabbage-and-peppers":102,"gochujang-tuna-salad-with-cabbage-and-peppers":102,"bulgogi-style-egg-salad-with-snap-peas-and-cucumber":255,"black-pepper-and-oyster-sauce-tuna-salad-with-cabbage-and-peppers":102,"turmeric-and-cumin-tuna-salad-with-cabbage-and-cucumber":102,"shawarma-spiced-tuna-salad-with-cabbage-and-cucumber":102,"herb-and-turmeric-tuna-salad-with-cabbage-and-cucumber":102,"lemon-oregano-tuna-salad-with-cabbage-and-cucumber":1969,"tomato-basil-tuna-salad-with-cabbage-and-cucumber":102,"olive-and-caper-tuna-salad-with-cabbage-and-cucumber":1969,"smoky-pepper-tuna-salad-with-cabbage-and-cucumber":102,"smoky-paprika-tuna-salad-with-cabbage-and-cucumber":1969,"mustard-thyme-tuna-salad-with-potatoes-and-cucumber":102,"proven-al-herb-tuna-salad-with-potatoes-and-cucumber":1969,"mustard-paprika-tuna-salad-with-potatoes-and-cucumber":102,"worcestershire-and-thyme-tuna-salad-with-potatoes-and-cucumber":1969,"cajun-egg-salad-with-spinach-and-corn":1602,"cajun-tuna-salad-with-lettuce-and-cucumber":102,"buttermilk-ranch-style-egg-salad-with-spinach-and-corn":1602,"buttermilk-ranch-style-tuna-salad-with-lettuce-and-cucumber":1969,"chili-lime-egg-salad-with-spinach-and-corn":255,"chili-lime-tuna-salad-with-lettuce-and-cucumber":102,"green-chile-egg-salad-with-spinach-and-corn":1602,"green-chile-tuna-salad-with-lettuce-and-cucumber":1969,"citrus-mojo-tuna-salad-with-lettuce-and-cucumber":102,"citrus-mojo-egg-salad-with-spinach-and-corn":255,"chimichurri-style-egg-salad-with-spinach-and-corn":1602,"chimichurri-style-tuna-salad-with-lettuce-and-cucumber":1969,"maple-mustard-egg-salad-with-spinach-and-corn":255,"maple-mustard-tuna-salad-with-lettuce-and-cucumber":102,"honey-garlic-egg-salad-with-spinach-and-corn":1602,"honey-garlic-tuna-salad-with-lettuce-and-cucumber":1969,"seeded-whole-wheat-bread":1651,"chocolate-zucchini-bread":463,"brown-soda-bread-loaf":1652,"maple-oat-scones":42,"pumpkin-scones":38,"chocolate-chip-scones":44,"garlic-cheddar-drop-biscuits":1996,"pear-ginger-scones":37,"banana-walnut-scones":43,"sweet-potato-biscuits":38,"cornmeal-honey-biscuits":42,"raisin-scones":41,"cheddar-and-mustard-scones":1996,"cheddar-and-green-onion-scones":1996,"cherry-scones":41,"oat-and-date-scones":41,"lemon-yogurt-scones":40,"olive-and-feta-biscuits":43,"green-chile-cheddar-biscuits":1996,"coconut-scones":40,"ginger-coconut-biscuits":40,"cajun-cheddar-biscuits":1996,"dark-chocolate-pudding":1577,"maple-walnut-pudding":1620,"mocha-pudding":1577,"vegan-chocolate-pudding":1577,"chocolate-peanut-butter-pudding":1577,"cherry-chocolate-pudding":1577,"cinnamon-rice-pudding":1556,"rice-pudding-arroz-con-leche":1556,"mexican-chocolate-pudding":1577,"cinnamon-cornmeal-pudding-atole-style":1556,"coconut-rice-kheer":1620,"coconut-pudding-maja-style":1596,"chocolate-rice-porridge-champorado":1597,"cornmeal-pudding-with-coconut":1556,"coconut-pudding-tembleque-style":1557,"milk-pudding-with-walnuts-muhallebi-style":1620,"tahini-chocolate-pudding":1577,"date-rice-pudding":1556,"honey-walnut-pudding":1620,"chocolate-hazelnut-style-almond-pudding":1597,"creamy-lemon-rice-pudding":1556,"chocolate-cream-pots":1577,"vanilla-cream-with-peaches":1594,"rice-pudding-with-apples-and-cinnamon":1556,"coconut-rice-pudding-with-dates":1556,"classic-hot-chocolate":256,"peanut-butter-hot-chocolate":256,"berry-lemonade":364,"cherry-limeade":176,"iced-mocha":1640,"kiwi-apple-cooler":1595,"watermelon-style-agua-fresca":1752,"ginger-lime-cooler":401,"lime-cooler-chanh-style":401,"pineapple-mint-cooler":403,"mint-lemonade-limonana":402,"island-ginger-cooler":401,"coconut-pineapple-cooler":1643,"hot-cocoa-tea":256,"thick-hot-chocolate":256,"hot-chocolate-cioccolata-calda":256,"lime-cooler-calamansi-style":401,"hot-spiced-cherry-drink":362,"hot-chocolate-chocolat-chaud":256,"peach-almond-baked-oatmeal":2001,"peach-cobbler-baked-oatmeal":2001,"rosemary-almonds":420,"chili-lime-peanuts":151,"soy-glazed-almonds":420,"gochujang-peanuts":152,"spiced-walnuts-with-honey":273,"berbere-peanuts":151,"garlic-peanuts-adobong-mani-style":152,"candied-cinnamon-almonds":420,"pasta-puttanesca-with-tuna":199,"spaghetti-with-white-beans-and-spinach":1513,"cacio-e-pepe-style-spaghetti":204,"penne-with-asparagus-ham-and-cream":1843,"pasta-with-roasted-peppers-and-goat-cheese":210,"pad-see-ew-with-chicken":1846,"chicken-pad-thai":2024,"pork-lo-mein":1720,"vegetable-lo-mein":1663,"spicy-pork-noodles-with-cabbage":1720,"pancit-with-pork-and-green-beans":1720,"lemongrass-chicken-noodles-with-herbs":1846,"chicken-paprikash-noodles":2024,"chipotle-style-chicken-pasta":1846,"fideo-style-pasta-with-tomato":94,"tuna-noodle-skillet":198,"tikka-style-chicken-pasta":2024,"pasta-with-tuna-lemon-and-capers":198,"miso-ramen-with-corn":1697,"tom-yum-with-shrimp":1702,"cream-of-mushroom-soup-with-thyme":89,"west-african-peanut-soup":89,"cape-style-butternut-soup":92,"shrimp-bisque-style-soup":1703,"chicken-and-andouille-style-gumbo-soup":1688,"peanut-soup-virginia-style":89,"menudo-style-pork":2019,"pork-and-pineapple-hamonado-style":2018,"braised-pork-with-eggs":2019,"smothered-pork-chops-stew":2018,"pork-and-hominy-style-corn-stew":2019,"chile-colorado":2018,"chile-verde":2019,"red-cooked-pork":2018,"braised-pork-with-ginger-moo-palo-style":2019,"lamb-rogan-josh":76,"matar-paneer":1828,"egg-curry":78,"vegetable-korma":82,"panang-style-beef-curry":75,"vegetable-curry-rice":1819,"egg-and-tomato-curry-east-african-style":79,"beef-curry-with-sweet-potato":76,"barbecue-pulled-chicken-sandwiches":1689,"turkey-pesto-and-swiss-melt":1689,"chicken-parmesan-sandwich":1689,"eggplant-and-mozzarella-panini":1660,"jerk-chicken-melt":1689,"california-club-sandwich":64,"egg-and-cress-style-sandwich":62,"tuna-white-bean-and-olive-sandwich":196,"egg-salad-sandwich-tamago-sando-style":63,"fruit-and-cream-sandwich-sando-style":65,"greek-chicken-salad-sandwich":1689,"black-bean-and-corn-burgers":71,"caprese-chicken-burgers":1689,"chickpea-masala-burgers":1834,"falafel-burgers":1834,"gingerbread-pancakes":1894,"chocolate-waffles":184,"whole-wheat-waffles-with-peaches":1621,"cr-pe-style-thin-pancakes-with-jam":1604,"savory-thin-pancakes-with-ham-and-swiss":1894,"apple-pancakes-german-style":1604,"fluffy-torn-pancake-kaiserschmarrn-style":1894,"coconut-pancakes-bibingka-style":1604,"potato-and-rosemary-pizza":57,"barbecue-chicken-and-corn-pizza":61,"goat-cheese-and-jam-flatbread":1627,"lamb-and-tomato-flatbread-lahmacun-style":58,"pepper-and-onion-coca-style-flatbread":229,"carnitas-style-pork-tacos":1866,"al-pastor-style-pork-tacos":1866,"shrimp-tacos-with-cabbage-slaw":1868,"lemongrass-pork-tacos":1867,"cajun-shrimp-and-corn-tacos":1868,"egg-spinach-and-feta-breakfast-wraps":22,"salmon-poke-style-bowls-cooked":1971,"carnitas-style-pork-bowls":1589,"cuban-style-mojo-pork-bowls":117,"white-bean-and-artichoke-bowls":1581,"steak-and-blue-cheese-salad":1611,"greek-salad-with-shrimp":1935,"arugula-and-parmesan-salad":1611,"tuna-and-white-bean-arugula-salad":102,"salade-lyonnaise-style":1607,"cucumber-and-radish-salad":1562,"tuna-egg-and-pepper-salad":1968,"german-cucumber-salad-with-dill":1959,"hearts-of-palm-style-artichoke-and-avocado-salad":1505,"moroccan-carrot-and-orange-salad":1964,"tuna-olive-and-tomato-salad":1969,"barbecue-salmon-and-corn-sheet-pan":225,"salmon-with-zucchini-and-pesto":1564,"miso-salmon-and-green-beans":225,"hoisin-salmon-and-snap-peas":1564,"pineapple-fried-rice-with-cashews":1558,"pork-satay":1925,"lemongrass-pork-skewers":1926,"gochujang-pork-skewers":1925,"pork-barbecue-skewers":1926,"jerk-pork-and-pineapple-skewers":1925,"pinchos-morunos-spiced-pork-skewers":1926,"sausage-and-spinach-frittata":1885,"mushroom-and-ricotta-frittata":1609,"spinach-dill-and-feta-frittata":20,"spanish-pepper-and-ham-omelet":1887,"zucchini-and-corn-scramble-with-cumin":8,"avocado-and-salsa-scramble":13,"kimchi-and-bacon-scramble":1883,"peanut-butter-and-mixed-berry-toast":195,"corn-and-avocado-toast":1900,"white-bean-and-rosemary-crostini":192,"chickpea-and-cucumber-toast":1576,"kimchi-and-avocado-toast":1900,"masala-chickpea-toast":1576,"avocado-and-mango-toast":1900,"chocolate-banana-smoothie":256,"spicy-hummus-with-cayenne":1981,"spicy-feta-dip-tirokafteri-style":320,"guacamole-with-corn":221,"mango-guacamole":221,"ricotta-and-basil-dip":29,"curried-lentil-dip":28,"mango-chutney-style-yogurt-dip":320,"pimento-cheese":223,"peanut-dipping-sauce":221,"spiced-carrot-dip":28,"avocado-and-cilantro-sauce":221,"cheese-and-paprika-spread-obatzda-style":222,"cucumber-and-yogurt-salad":1562,"celery-and-mustard-remoulade-style-slaw":35,"curtido":1606,"lentil-cucumber-and-tomato-salad":1588,"rice-and-herb-salad-with-peanuts":126,"brown-rice-and-cucumber-salad-with-ginger":1960,"barley-and-kimchi-salad":122,"lentil-and-pepper-salad":1953,"quinoa-and-black-bean-stuffed-peppers":172,"bacon-and-cheddar-stuffed-potatoes":170,"rice-and-ham-stuffed-peppers":172,"citrus-and-kiwi-salad":142,"berry-and-orange-macedonia":1750,"chocolate-zucchini-muffins":44,"pumpkin-chocolate-chip-muffins":44,"coconut-chocolate-muffins":44,"cherry-chocolate-muffins":44,"orange-almond-muffins":40,"olive-and-feta-muffins":43,"zucchini-and-parmesan-muffins":37,"cheddar-and-leek-muffins":1996,"masala-chai-muffins":38,"chai-spiced-cookies":2005,"jam-drop-cookies":48,"peach-and-walnut-crisp":2001,"peach-and-ginger-crisp":2001,"orange-and-almond-cake":128,"orange-and-cherry-punch":176,"ginger-and-lime-cooler":401,"pineapple-and-ginger-cooler":401,"lemongrass-and-lime-cooler":401,"lime-and-coconut-cooler-limonada-de-coco":1643,"mushroom-and-swiss-stuffed-potatoes":170,"buttery-corn-and-cheddar-stuffed-potatoes":170,"jacket-potatoes-with-leeks-and-cheddar":378,"potatoes-stuffed-with-feta-and-olives":170,"zucchini-stuffed-with-rice-and-herbs":121,"zucchini-stuffed-with-corn-and-cheddar":1599,"kale-egg-and-cheddar-breakfast-wraps":22,"avocado-chickpea-and-lemon-toast":1576,"peanut-butter-and-banana-toast-with-honey":17,"barbecue-white-beans-on-toast":191,"tomato-olive-and-caper-bruschetta":16,"white-beans-and-tomato-on-toast":192,"beans-on-toast":191,"beans-on-toast-with-egg":192,"cheese-on-toast-with-worcestershire-and-tomato":1902,"dakos-style-tomato-and-feta-toast":1902,"avocado-corn-and-feta-toast":1900,"spiced-chickpeas-on-toast":1576,"masala-beans-on-toast":191,"swiss-and-mustard-toast":193,"berbere-beans-on-toast":192,"spiced-beans-and-tomato-on-toast":191,"zucchini-and-egg-stir-fry":8,"sausage-tomato-and-bean-scramble":9,"zucchini-scallion-and-egg-scramble-with-fish-sauce":8,"kale-and-sausage-frittata":1884,"spinach-and-ricotta-frittata":20,"spinach-and-sun-dried-tomato-frittata":20,"spinach-and-goat-cheese-frittata":20,"onion-and-thyme-frittata":1887,"spinach-corn-and-chile-frittata":20,"spinach-artichoke-and-feta-frittata":20,"spinach-tomato-and-berbere-frittata":20,"corn-and-spinach-frittata-with-cumin":20,"lamb-and-spinach-curry":75,"lamb-korma":76,"beef-and-tomato-curry":75,"cauliflower-and-potato-korma":81,"lamb-curry-cape-malay-style":76,"lamb-and-turmeric-curry-with-yogurt":75,"beef-curry-with-apple-and-raisins":76,"egg-and-coconut-curry-with-lemongrass":78,"sunflower-seed-oatmeal-cookies":2002,"jam-topped-cookies-thumbprint-style":48,"coconut-and-lemon-cookies":50,"walnut-and-date-cookies":456,"pineapple-jam-cookies":48,"cornstarch-jam-cookies-alfajor-style":48,"honey-and-almond-cookies":51,"coffee-and-coconut-cookies":46,"banana-chocolate-chip-muffins":44,"chocolate-berry-muffins":44,"coconut-and-lime-muffins":40,"lemon-muffins-magdalenas-style":40,"yogurt-and-honey-muffins":42,"cherry-chocolate-chip-muffins":44,"orange-and-ginger-muffins":40,"chocolate-and-orange-muffins":44,"olive-tomato-and-basil-muffins":43,"chocolate-and-cinnamon-muffins":44,"pear-and-chocolate-muffins":44,"date-sponge-sticky-toffee-style":134,"coconut-and-jam-traybake":1535,"cherry-crumb-style-cake":1656,"coconut-lime-cake":1535,"coconut-cake":130,"peach-brown-sugar-cake":130,"peach-and-almond-crumble":2001,"honey-and-oat-scones":42,"buttermilk-biscuits-with-honey":42,"cheddar-and-jalape-o-biscuits":1996,"coconut-scones-with-lime":40,"date-and-walnut-scones":41,"chocolate-pudding-with-peanut-butter":1597,"chocolate-pudding-with-berries":1577,"coffee-and-chocolate-pudding":1597,"cinnamon-chocolate-pudding-with-bananas":1577,"berry-and-lime-paletas":329,"spaghetti-with-zucchini-nerano-style":210,"tuna-tomato-and-olive-pasta":199,"tuna-and-zucchini-pasta":198,"mushroom-marsala-style-pasta":1615,"spaghetti-with-garlic-lemon-and-parmesan":204,"chicken-leek-and-mustard-pasta":1846,"pasta-with-tuna-olives-and-feta":199,"fideos-style-pasta-with-tuna-and-peppers":198,"pasta-with-peppers-olives-and-capers":95,"egg-and-spinach-japchae":200,"spaghetti-with-spicy-tomato-and-peppers-west-african-style":94,"tuna-corn-and-cheddar-pasta":198,"broccoli-and-cheddar-soup":1798,"cream-of-celery-soup":89,"white-bean-and-sausage-soup":1799,"shrimp-and-squash-soup":1702,"butternut-squash-and-coconut-soup":91,"lentil-tomato-and-lamb-soup":1625,"shrimp-and-corn-soup":1703,"potato-and-shrimp-soup":1702,"shrimp-and-coconut-soup":1703,"pork-goulash-with-peppers":2018,"pork-and-white-bean-stew":2019,"salmon-with-green-beans-and-lemongrass":1564,"salmon-with-corn-and-avocado":1564,"coconut-lime-salmon-and-peppers":1564,"pinto-bean-burgers-with-salsa":1833,"spiced-bean-burgers-with-sweet-potato":1833,"cajun-red-bean-burgers":1833,"white-bean-and-spinach-burgers":71,"chickpea-and-spinach-burgers":1834,"black-bean-and-avocado-burgers":71,"egg-salad-with-pickles-sandwich":62,"egg-mayonnaise-and-scallion-sandwich":63,"egg-salad-with-mustard-and-dill-sandwich":62,"egg-and-pickle-relish-sandwich":63,"egg-banh-mi-style-sandwich":62,"cajun-egg-salad-sandwich":63,"chicken-pesto-and-tomato-sandwich":1689,"tuna-chickpea-and-lemon-sandwich":196,"turkey-pesto-and-arugula-sandwich":1689,"egg-and-mustard-sandwich-with-herbs":62,"chicken-apple-and-swiss-sandwich":1689,"curried-egg-sandwich":63,"barbecue-turkey-and-cheddar-melt":1689,"chicken-and-broccoli-melt":1689,"chicken-and-cilantro-melt":1689,"chicken-and-berbere-melt":1689,"jerk-chicken-and-cheddar-toastie":1908,"cajun-chicken-melt":1689,"zucchini-and-feta-panini":1660,"chicken-olive-and-feta-panini":1908,"chicken-and-feta-panini":1689,"zucchini-and-mozzarella-panini":1912,"turkey-and-green-chile-melt":1908,"chicken-and-mushroom-melt-with-swiss":1689,"pork-and-black-bean-tacos":1867,"pork-and-green-chile-tacos":1866,"pork-and-mango-tacos":1867,"pork-and-pineapple-tacos":1867,"hoisin-pork-tacos":1867,"chicken-bacon-and-ranch-style-pizza":55,"barbecue-chicken-and-onion-pizza":61,"spiced-beef-flatbread":59,"beef-and-pepper-flatbread":58,"lamb-and-feta-flatbread":59,"potato-and-leek-flatbread":56,"chicken-and-salsa-pizza":55,"cajun-chicken-pizza":61,"chicken-artichoke-and-feta-pizza":55,"chicken-and-corn-pizza":61,"berbere-lamb-flatbread":58,"pork-and-onion-skewers-with-paprika":1925,"pork-and-pineapple-skewers-with-cumin":1926,"barbecue-pork-skewers":1925,"beef-and-black-bean-bowls":1589,"teriyaki-salmon-bowls":1971,"tofu-taco-bowls":1589,"peanut-butter-and-chocolate-waffles":185,"orange-waffles-with-honey":1621,"cornmeal-waffles":186,"pancakes-with-cherries":1894,"cajun-roasted-cauliflower":1778,"turmeric-roasted-cauliflower":1778,"roasted-green-beans-with-peanut-and-lime":1978,"roasted-zucchini-and-tomatoes":148,"coconut-chickpea-curry":2205,"red-lentil-dal":2179,"black-bean-tacos":1589,"blackened-fish-tacos":2233,"crispy-tofu-stir-fry":2063,"thai-red-curry-shrimp":2202,"turkey-lettuce-wraps":290,"turkey-meatloaf":259,"overnight-oats":1524,"berry-smoothie":364,"bacon-and-egg-skillet":8,"sweet-potato-black-bean-bowls":1589,"chocolate-chip-cookies":49,"tofu-miso-soup":1805,"vietnamese-shaking-beef":2141,"lemongrass-tofu":2282,"quiche-with-bacon-and-swiss":449,"chicken-souvlaki":2084,"tabbouleh":1944,"shish-tawook":2027,"shrimp-creole":2167,"shrimp-touff-e":1704,"chickpea-dip":1982,"classic-macaroni-and-cheese":245,"elaine-s-green-mash-potatoes":188,"harvest-vegetable-salad":1610,"lemon-potatoes":244,"red-beans-and-rice-usda-kitchen":1823,"red-potato-salad":1541,"seared-greens":367,"spanish-rice":353,"stir-fried-beef":1785,"tomato-basil-soup-usda-kitchen":252,"turkey-meatloaf-usda-kitchen":259,"beef-and-pepper-stir-fry":1712,"beef-with-snow-peas":1712,"ginger-beef-with-carrots":1712,"sweet-and-sour-tofu":104,"miso-butter-mushroom-and-beef-stir-fry":1712,"teriyaki-tofu-and-vegetables":103,"gochujang-tofu-stir-fry":104,"beef-and-zucchini-korean-style":1712,"thai-basil-tofu":103,"peanut-tofu-stir-fry":104,"lemongrass-beef-and-beans":1712,"lime-pepper-steak-and-onions":1712,"bicol-style-chili-beans":103,"steak-and-mushroom-stir-fry":1712,"beef-vindaloo-style-curry":75,"turkey-keema-with-peas":286,"lamb-keema-with-potatoes":287,"coconut-shrimp-curry":1705,"butternut-squash-and-lentil-curry":1824,"spinach-dal":1826,"coconut-red-lentil-dal":1824,"tomato-lentil-dal":1825,"black-eyed-style-white-bean-curry":1585,"thai-pumpkin-curry-with-shrimp":1704,"thai-red-curry-beef-and-potato":76,"red-curry-turkey-and-eggplant":286,"japanese-style-beef-curry":1830,"curried-shrimp-and-pineapple":1704,"pumpkin-and-black-bean-curry-island-style":1823,"cape-style-beef-curry-with-raisins":287,"kenyan-style-coconut-beans":1823,"ethiopian-style-potatoes-carrots-and-cabbage":1818,"squash-and-green-beans-in-coconut-ginataan-style":1704,"broccoli-cheddar-soup":1798,"ham-and-white-bean-soup":1760,"split-style-lentil-and-ham-soup":1700,"smoked-sausage-and-kale-soup":1507,"zucchini-and-corn-soup":1810,"italian-sausage-and-tortellini-soup":1803,"sausage-bean-and-kale-soup":1799,"greek-chickpea-and-spinach-soup":408,"red-lentil-and-lemon-soup":1700,"chickpea-and-couscous-soup":407,"spanish-garlic-and-white-bean-soup":1760,"miso-mushroom-soup-with-tofu":1806,"sauerkraut-and-sausage-soup":1507,"tunisian-chickpea-soup":408,"brazilian-style-kale-and-sausage-soup":1803,"peruvian-style-shrimp-chowder":431,"lentil-chili":211,"cincinnati-style-chili-over-pasta":1669,"chicken-cassoulet-style-stew":1688,"white-bean-and-vegetable-cassoulet":1585,"sausage-and-pepper-stew":2021,"pinto-bean-and-corn-stew":1674,"greek-green-bean-stew":442,"persian-style-herb-and-bean-stew":74,"iraqi-style-white-bean-stew":1674,"south-african-bean-and-corn-stew":1674,"white-beans-with-sausage-spanish-style":2021,"white-beans-and-rice-louisiana-style":1674,"crab-and-shrimp-stew":1704,"haitian-style-bean-and-coconut-stew":1724,"argentine-style-lentil-stew":1507,"chilean-style-bean-corn-and-squash-stew":1674,"puerto-rican-style-beans":1674,"sausage-and-lentil-stew":1507,"chicken-street-tacos":1862,"steak-tacos-with-onion-and-cilantro":1865,"sweet-potato-and-black-bean-tacos":1589,"chicken-and-corn-tacos":1683,"pinto-bean-and-cabbage-tacos":1864,"fish-tacos-with-mango":116,"korean-beef-tacos":113,"jerk-chicken-tacos":1683,"caribbean-black-bean-and-plantain-tacos":1589,"barbecue-chicken-tacos":1683,"catfish-style-blackened-tacos":1758,"pulled-turkey-barbecue-tacos":1683,"thai-peanut-chicken-tacos":1862,"tandoori-chicken-tacos":1862,"philly-steak-tacos":1865,"turkey-taco-bowls":285,"miso-tofu-bowls":261,"edamame-and-mushroom-bowls":1532,"kimchi-and-egg-rice-bowls":1973,"tofu-noodle-bowls-with-herbs":261,"thai-peanut-tofu-bowls":261,"greek-chickpea-bowls":1569,"roasted-vegetable-and-hummus-style-bowls":1569,"roasted-squash-and-chickpea-bowls":354,"curried-chickpea-bowls":1569,"spiced-cauliflower-and-chickpea-bowls":1569,"plantain-and-black-bean-bowls":1589,"berbere-sweet-potato-bowls":354,"hoisin-tofu-bowls":261,"brown-rice-and-white-bean-salad":125,"greek-picnic-couscous-salad":1948,"spiced-bulgur-and-chickpea-salad":1944,"coconut-quinoa-and-mango-salad":1748,"spinach-salad-with-bacon-and-egg":1540,"strawberry-spinach-salad":1749,"roasted-squash-and-kale-salad":253,"egg-and-potato-salad-on-greens":1957,"mexican-street-corn-salad":1723,"edamame-and-avocado-salad":1960,"spiced-chickpea-and-spinach-salad":1572,"pasta-with-peas-and-ham":209,"creamy-mushroom-pasta":1615,"lemon-ricotta-pasta-with-spinach":203,"pasta-with-zucchini-and-basil":210,"chickpea-pasta-with-rosemary":395,"steak-and-mushroom-pasta":98,"garlic-sesame-noodles":205,"gochujang-butter-noodles":205,"garlic-butter-noodles-vietnamese-american-style":204,"filipino-style-sweet-spaghetti":1516,"pasta-with-chickpeas-and-browned-onions":396,"harissa-style-chickpea-pasta":397,"spinach-and-ricotta-pasta-bake":443,"mushroom-and-white-bean-pasta-bake":245,"three-cheese-pasta-bake":443,"ham-and-pea-pasta-bake":245,"black-bean-and-pepper-pasta-bake":443,"greek-spinach-and-feta-pasta-bake":245,"ham-and-leek-pasta-gratin":443,"ham-and-cabbage-noodle-bake":245,"egg-macaroni-salad":1851,"artichoke-and-white-bean-pasta-salad":1513,"southwest-pasta-salad":200,"curried-pasta-salad":200,"garlic-herb-rice":352,"barley-and-mushroom-pilaf":293,"lemon-pepper-rice":352,"vegetable-pulao":1558,"mushroom-rice-japanese-style":293,"mushroom-dirty-rice":293,"rice-pilaf-with-thyme-and-leeks":352,"broccoli-cheddar-scramble":305,"salmon-and-cream-cheese-scramble":447,"cottage-cheese-scramble-with-scallions":306,"asparagus-and-goat-cheese-scramble":305,"cream-cheese-and-scallion-scramble":306,"eggs-with-garlic-greens":7,"chickpea-and-egg-scramble":10,"soft-herb-eggs-with-goat-cheese":1666,"bacon-and-leek-frittata":449,"mushroom-and-swiss-frittata":450,"brussels-sprout-and-bacon-frittata":449,"potato-and-rosemary-frittata":1886,"green-chile-and-potato-frittata":1888,"ham-and-green-bean-frittata":449,"potato-and-pepper-egg-bake":1886,"collard-and-ham-frittata":449,"potato-and-bacon-farmer-s-egg-bake":1888,"ham-and-pepper-egg-muffins":449,"bacon-and-tomato-egg-muffins":450,"leek-and-ham-egg-muffins":449,"steak-and-potato-hash":375,"southwest-potato-hash":244,"bubble-and-squeak":1776,"chocolate-banana-oatmeal":1565,"black-forest-style-cherry-oatmeal":1565,"mango-coconut-overnight-oats":1628,"kiwi-and-lime-overnight-oats":1628,"pumpkin-pancakes":1892,"oatmeal-raisin-pancakes":140,"sweet-potato-pancakes":1892,"pear-and-ginger-pancakes":1892,"banana-oat-waffles":1623,"corn-and-cheddar-griddle-cakes":465,"coconut-pancakes":1892,"watermelon-mint-smoothie":403,"apple-pie-smoothie":1639,"pina-colada-smoothie":1643,"mango-pineapple-smoothie":1899,"mint-and-cucumber-lassi":1638,"honey-date-and-yogurt-smoothie":1641,"peach-and-basil-smoothie":1638,"chocolate-strawberry-yogurt-bowl":332,"cranberry-almond-yogurt-bowl":331,"savory-yogurt-with-cucumber-and-olives":1985,"philly-style-steak-melt":469,"croque-style-ham-and-swiss":1659,"tuna-salad-sandwich":1906,"peanut-butter-banana-sandwich":472,"hard-boiled-egg-and-tomato-sandwich":62,"tuna-and-olive-sandwich-italian-style":196,"egg-and-cucumber-pita":63,"ham-radish-and-cream-cheese-sandwich":1659,"deviled-ham-sandwich":1659,"cajun-crab-and-egg-salad-sandwich":62,"egg-and-black-bean-burritos":25,"classic-beef-burgers":1608,"salmon-burgers":70,"canned-salmon-patties-on-buns":70,"korean-style-beef-burgers":68,"teriyaki-style-burgers-with-pineapple":1649,"miso-salmon-burgers":70,"kofta-style-beef-burgers-in-pita":68,"grape-jelly-party-meatballs":6,"honey-garlic-meatballs":4,"hoisin-turkey-meatballs":4,"gochujang-beef-meatballs":4,"teriyaki-turkey-meatballs":4,"vietnamese-ginger-mint-turkey-meatballs":4,"jerk-turkey-meatballs-with-pineapple":4,"cajun-turkey-meatballs":6,"sausage-and-pepper-sheet-pan":404,"sausage-apple-and-brussels-sprout-sheet-pan":174,"kielbasa-and-cabbage-sheet-pan":174,"tofu-broccoli-and-sweet-potato-sheet-pan":156,"italian-sausage-and-vegetables":404,"gnocchi-tomato-and-mozzarella-sheet-pan":1854,"gnocchi-and-broccoli-sheet-pan":1854,"greek-chickpeas-and-eggplant":307,"chili-lime-salmon-with-sweet-potatoes":149,"hoisin-salmon-and-broccoli":1780,"gochujang-tofu-and-brussels-sprouts":157,"miso-salmon-and-squash":149,"miso-glazed-tofu-and-eggplant":156,"peanut-tofu-and-peppers":157,"frankfurters-potatoes-and-cabbage-sheet-pan":173,"sausages-with-parsnips-and-apples":174,"greek-chicken-kebabs-with-zucchini":1520,"yogurt-marinated-chicken-kebabs":1920,"barbecue-chicken-and-pineapple-skewers":1921,"honey-mustard-chicken-skewers":1520,"jerk-chicken-and-pineapple-skewers":1920,"peri-peri-style-chicken-skewers":1921,"rosemary-chicken-skewers":1520,"caprese-style-chicken-skewers":1920,"eggplant-and-ricotta-pita-pizza":425,"artichoke-and-olive-pita-pizza":1930,"buffalo-chicken-flatbread":60,"greek-pita-pizza":1645,"potato-onion-and-bacon-flatbread":427,"jerk-chicken-and-pineapple-flatbread":60,"avocado-toast-with-egg":14,"avocado-toast-with-tomato":15,"cottage-cheese-and-tomato-toast":1902,"mushroom-toast-with-goat-cheese":18,"tomato-and-basil-bruschetta":15,"black-bean-and-avocado-toast":192,"avocado-egg-and-lime-toast":14,"chili-style-stuffed-potatoes":171,"eggplant-stuffed-with-beef":1933,"spinach-and-feta-stuffed-potatoes":378,"vegetarian-stuffed-peppers-with-black-beans":1934,"lamb-stuffed-eggplant":1933,"thai-basil-turkey-lettuce-wraps":290,"lemongrass-beef-lettuce-wraps":290,"taco-lettuce-wraps":290,"greek-lamb-lettuce-wraps":290,"barbecue-turkey-lettuce-wraps":290,"roasted-brussels-sprouts-with-maple":150,"honey-roasted-carrots":1734,"roasted-brussels-sprouts-with-bacon":150,"roasted-asparagus-with-parmesan":1670,"roasted-okra-and-tomatoes":267,"roasted-eggplant-with-yogurt":234,"chili-lime-roasted-cauliflower":436,"honey-glazed-carrots":1734,"greens-with-oyster-sauce":367,"collard-greens-with-vinegar":367,"maque-choux-style-corn":148,"collards-with-peanuts-and-tomato":370,"ethiopian-style-greens":367,"steamed-cabbage-with-thyme-jamaican-style":1606,"greens-in-coconut-milk":369,"classic-mashed-potatoes":188,"garlic-mashed-potatoes":188,"sour-cream-and-scallion-mashed-potatoes":1976,"cheddar-mashed-potatoes":188,"buttermilk-mashed-potatoes":1975,"olive-oil-mashed-potatoes":1976,"white-bean-mash-with-rosemary":467,"carrot-and-turnip-mash":461,"mashed-potatoes-with-leeks":188,"miso-mashed-potatoes":1975,"mashed-potatoes-with-goat-cheese":1976,"broccoli-slaw":35,"cilantro-lime-slaw":35,"mango-slaw":35,"garlicky-smashed-cucumbers":1960,"tomato-and-onion-salad":1961,"chickpea-and-herb-salad":1955,"carrot-salad-with-lemon-and-cumin":31,"tzatziki":1986,"black-bean-dip":1989,"pico-de-gallo":317,"ranch-style-yogurt-dip":1986,"spinach-artichoke-dip-cold":224,"peanut-butter-yogurt-fruit-dip":221,"blueberry-muffins":1993,"peach-muffins":39,"cherry-almond-muffins":41,"maple-walnut-muffins":37,"banana-oat-muffins":39,"applesauce-muffins":39,"banana-chocolate-chip-loaf":464,"cheddar-jalapeno-corn-muffins":1992,"mango-and-yogurt-muffins":42,"double-chocolate-cookies":49,"almond-flour-chocolate-chip-cookies":49,"pecan-wedding-style-cookies":458,"almond-and-orange-cookies":51,"cinnamon-almond-cookies":454,"ginger-oat-cookies":1631,"peanut-butter-oat-bites":1574,"cinnamon-raisin-bites":274,"trail-mix-bites":1574,"mocha-bites":1574,"chocolate-peanut-butter-bites":1574,"sunflower-date-bites":1574,"coconut-cashew-and-date-bites":1580,"berry-yogurt-pops":328,"berry-frozen-yogurt":334,"berry-cheesecake-style-bark":132,"yogurt-bark-with-honey-and-walnuts":1656,"one-pot-moroccan-spiced-rice-with-shrimp-and-squash":1726,"one-pot-berbere-rice-with-shrimp-and-carrots":1726,"one-pot-island-curry-rice-with-shrimp-and-cauliflower":1726,"one-pot-adobo-style-rice-with-shrimp-and-green-beans":294,"one-pot-black-pepper-and-lime-rice-with-shrimp-and-green-beans":1726,"one-pot-thai-red-curry-rice-with-shrimp-and-broccoli":294,"one-pot-thai-peanut-rice-with-shrimp-and-carrots":1706,"one-pot-gochujang-rice-with-shrimp-and-broccoli":1726,"one-pot-bulgogi-style-rice-with-shrimp-and-potatoes":294,"one-pot-hoisin-ginger-rice-with-shrimp-and-cabbage":1726,"one-pot-turmeric-and-cumin-rice-with-shrimp-and-eggplant":1726,"one-pot-shawarma-spiced-rice-with-shrimp-and-carrots":1726,"one-pot-herb-and-turmeric-rice-with-shrimp-and-carrots":1726,"one-pot-tomato-and-cinnamon-rice-with-shrimp-and-potatoes":294,"one-pot-tomato-basil-rice-with-shrimp-and-broccoli":294,"one-pot-olive-and-caper-rice-with-shrimp-and-fennel":294,"one-pot-proven-al-herb-rice-with-shrimp-and-green-beans":294,"one-pot-cajun-rice-with-shrimp-and-sweet-potatoes":1726,"one-pot-barbecue-rice-with-shrimp-and-green-beans":294,"one-pot-citrus-mojo-rice-with-shrimp-and-squash":1706,"one-pot-chimichurri-style-rice-with-shrimp-and-squash":1726,"one-pot-maple-mustard-rice-with-shrimp-and-brussels-sprouts":294,"smoky-tomato-and-thyme-salmon-foil-packets-with-corn-and-tomatoes":153,"adobo-style-salmon-foil-packets-with-peppers-and-potatoes":1781,"thai-peanut-salmon-foil-packets-with-spinach-and-sweet-potatoes":149,"bulgogi-style-salmon-foil-packets-with-mushrooms-and-broccoli":1780,"tikka-spiced-salmon-foil-packets-with-spinach-and-peppers":1781,"lemon-oregano-salmon-foil-packets-with-peppers-and-potatoes":1781,"olive-and-caper-smoked-sausage-foil-packets-with-zucchini-and-tomatoes":174,"smoky-paprika-smoked-sausage-foil-packets-with-peppers-and-mushrooms":404,"smoky-paprika-salmon-foil-packets-with-peas-and-potatoes":1781,"worcestershire-and-thyme-smoked-sausage-foil-packets-with-mushrooms-and-spinach":174,"chili-lime-smoked-sausage-foil-packets-with-peppers-and-potatoes":173,"citrus-mojo-salmon-foil-packets-with-corn-and-squash":149,"maple-mustard-smoked-sausage-foil-packets-with-asparagus-and-sweet-potatoes":174,"apple-and-sage-smoked-sausage-foil-packets-with-spinach-and-cabbage":174,"buffalo-smoked-sausage-foil-packets-with-corn-and-carrots":174,"buffalo-salmon-foil-packets-with-peppers-and-broccoli":1780,"honey-garlic-salmon-foil-packets-with-peppers-and-brussels-sprouts":149,"ginger-and-coconut-turkey-noodle-soup-with-green-beans":206,"lemongrass-turkey-noodle-soup-with-cabbage":206,"black-pepper-and-lime-turkey-noodle-soup-with-cabbage":206,"thai-red-curry-turkey-noodle-soup-with-eggplant":206,"thai-red-curry-shrimp-noodle-soup-with-sweet-potatoes":1662,"miso-ginger-tofu-noodle-soup-with-cabbage":1805,"miso-ginger-turkey-noodle-soup-with-broccoli":206,"gochujang-turkey-noodle-soup-with-sweet-potatoes":206,"bulgogi-style-turkey-noodle-soup-with-cabbage":206,"hoisin-ginger-turkey-noodle-soup-with-broccoli":206,"tikka-spiced-turkey-noodle-soup-with-potatoes":206,"turmeric-and-cumin-turkey-noodle-soup-with-cauliflower":206,"moroccan-spiced-white-bean-pot-with-sweet-potatoes-and-squash":1674,"island-curry-white-bean-pot-with-squash-and-carrots":1585,"adobo-style-white-bean-pot-with-carrots-and-peppers":1585,"lemongrass-white-bean-pot-with-carrots-and-broccoli":1585,"lemongrass-white-bean-pot-with-cabbage-and-mushrooms":1674,"black-pepper-and-lime-white-bean-pot-with-carrots-and-cabbage":1585,"thai-red-curry-white-bean-pot-with-squash-and-broccoli":1674,"thai-peanut-white-bean-pot-with-carrots-and-cabbage":1585,"miso-ginger-white-bean-pot-with-sweet-potatoes-and-cabbage":1674,"gochujang-white-bean-pot-with-cabbage-and-carrots":1585,"gochujang-white-bean-pot-with-sweet-potatoes-and-spinach":1674,"tikka-spiced-white-bean-pot-with-potatoes-and-carrots":1585,"tomato-basil-white-bean-pot-with-cauliflower-and-peppers":1674,"tuscan-style-white-bean-pot-with-potatoes-and-fennel":1674,"tuscan-style-white-bean-pot-with-cauliflower-and-asparagus":1674,"olive-and-caper-white-bean-pot-with-cauliflower-and-zucchini":1674,"smoky-pepper-white-bean-pot-with-carrots-and-cauliflower":1585,"mustard-thyme-white-bean-pot-with-leeks-and-carrots":1585,"mustard-thyme-white-bean-pot-with-potatoes-and-peas":1674,"mustard-paprika-white-bean-pot-with-cabbage-and-potatoes":1674,"mustard-paprika-white-bean-pot-with-carrots-and-peas":1585,"paprika-cream-white-bean-pot-with-potatoes-and-carrots":1585,"worcestershire-and-thyme-white-bean-pot-with-carrots-and-leeks":1585,"worcestershire-and-thyme-white-bean-pot-with-parsnips-and-spinach":1674,"barbecue-pinto-bean-pot-with-sweet-potatoes-and-cabbage":1724,"green-chile-pinto-bean-pot-with-potatoes-and-squash":1724,"green-chile-pinto-bean-pot-with-cauliflower-and-spinach":1674,"chimichurri-style-white-bean-pot-with-potatoes-and-carrots":1585,"chimichurri-style-white-bean-pot-with-squash-and-corn":1674,"maple-mustard-white-bean-pot-with-sweet-potatoes-and-brussels-sprouts":1674,"maple-mustard-white-bean-pot-with-carrots-and-asparagus":1585,"apple-and-sage-white-bean-pot-with-squash-and-brussels-sprouts":1674,"apple-and-sage-white-bean-pot-with-sweet-potatoes-and-peas":1674,"proven-al-herb-white-bean-patties-with-potatoes":2023,"maple-mustard-white-bean-patties-with-sweet-potatoes":2023,"tikka-spiced-chickpea-and-rice-bake-with-potatoes":1860,"paprika-cream-white-bean-and-noodle-bake-with-green-beans":443,"apple-and-sage-white-bean-and-pasta-bake-with-brussels-sprouts":245,"tikka-spiced-turkey-stuffed-sweet-potatoes-with-peas":1933,"tomato-and-cinnamon-chickpea-stuffed-baked-potatoes-with-zucchini":121,"buttermilk-ranch-style-white-bean-stuffed-baked-potatoes-with-corn":171,"moroccan-spiced-tofu-tray-bake-with-sweet-potatoes-and-tomatoes":261,"smoky-tomato-and-thyme-tofu-tray-bake-with-green-beans-and-tomatoes":156,"jerk-spiced-tofu-tray-bake-with-cabbage-and-corn":157,"adobo-style-tofu-tray-bake-with-green-beans-and-peppers":156,"lemongrass-tofu-tray-bake-with-cabbage-and-snap-peas":157,"thai-red-curry-tofu-tray-bake-with-sweet-potatoes-and-mushrooms":156,"thai-peanut-tofu-tray-bake-with-cabbage-and-peppers":157,"teriyaki-tofu-tray-bake-with-carrots-and-peppers":261,"hoisin-ginger-tofu-tray-bake-with-eggplant-and-mushrooms":156,"black-pepper-and-oyster-sauce-tofu-tray-bake-with-carrots-and-asparagus":261,"shawarma-spiced-tofu-tray-bake-with-carrots-and-tomatoes":261,"herb-and-turmeric-tofu-tray-bake-with-carrots-and-tomatoes":261,"tomato-basil-smoked-sausage-tray-bake-with-broccoli-and-mushrooms":404,"olive-and-caper-smoked-sausage-tray-bake-with-fennel-and-zucchini":173,"proven-al-herb-smoked-sausage-tray-bake-with-potatoes-and-tomatoes":173,"barbecue-smoked-sausage-tray-bake-with-cabbage-and-zucchini":174,"chili-lime-smoked-sausage-tray-bake-with-squash-and-corn":404,"chimichurri-style-smoked-sausage-tray-bake-with-squash-and-tomatoes":174,"maple-mustard-smoked-sausage-tray-bake-with-brussels-sprouts-and-asparagus":404,"honey-garlic-tofu-tray-bake-with-carrots-and-snap-peas":261,"teriyaki-quinoa-skillet-with-white-beans-and-carrots":1566,"black-pepper-and-oyster-sauce-brown-rice-skillet-with-shrimp-and-green-beans":1726,"tikka-spiced-quinoa-skillet-with-chickpeas-and-sweet-potatoes":1566,"turmeric-and-cumin-brown-rice-skillet-with-shrimp-and-eggplant":1706,"turmeric-and-cumin-brown-rice-skillet-with-eggs-and-cabbage":159,"herb-and-turmeric-quinoa-skillet-with-shrimp-and-eggplant":1726,"lemon-oregano-couscous-skillet-with-white-beans-and-fennel":1527,"buttermilk-ranch-style-quinoa-skillet-with-white-beans-and-carrots":1583,"chimichurri-style-quinoa-skillet-with-white-beans-and-carrots":1583,"honey-garlic-quinoa-skillet-with-white-beans-and-carrots":1583,"eggs-baked-in-lemon-oregano-tomatoes-with-green-beans":305,"jerk-spiced-chickpeas-naan-with-tomato-and-cucumber":1914,"tikka-spiced-chickpeas-naan-with-tomato-and-cucumber":1915,"shawarma-spiced-chickpeas-pitas-with-cabbage":1914,"lemon-oregano-chickpeas-pitas-with-lettuce-and-tomato":1915,"tomato-basil-chickpeas-pitas-with-cabbage":25,"olive-and-caper-chickpeas-pitas-with-cabbage":1914,"smoky-pepper-chickpeas-pitas-with-lettuce-and-tomato":1915,"smoky-paprika-chickpeas-pitas-with-tomato-and-cucumber":1914,"smooth-island-curry-potato-soup":85,"smooth-thai-red-curry-squash-soup":1662,"smooth-turmeric-and-cumin-potato-soup":85,"smooth-lemon-oregano-zucchini-soup":1582,"smooth-smoky-paprika-potato-soup":85,"smooth-paprika-cream-mushroom-soup":89,"smooth-paprika-cream-pea-soup":89,"smooth-worcestershire-and-thyme-potato-soup":85,"smooth-green-chile-potato-soup":435,"smooth-chimichurri-style-potato-soup":85,"berbere-glazed-potatoes":244,"island-curry-glazed-potatoes":244,"adobo-style-glazed-potatoes":244,"black-pepper-and-lime-glazed-carrots":1734,"black-pepper-and-lime-wilted-cabbage":230,"black-pepper-and-lime-glazed-eggplant":335,"thai-peanut-glazed-broccoli":370,"thai-peanut-glazed-carrots":1734,"thai-peanut-wilted-cabbage":230,"teriyaki-glazed-broccoli":369,"teriyaki-glazed-carrots":1734,"teriyaki-wilted-cabbage":1606,"gochujang-wilted-cabbage":230,"gochujang-glazed-carrots":1734,"gochujang-glazed-broccoli":370,"hoisin-ginger-wilted-cabbage":369,"hoisin-ginger-glazed-eggplant":335,"black-pepper-and-oyster-sauce-glazed-carrots":369,"black-pepper-and-oyster-sauce-wilted-cabbage":369,"tikka-spiced-glazed-potatoes":271,"turmeric-and-cumin-glazed-potatoes":244,"herb-and-turmeric-glazed-potatoes":271,"lemon-oregano-glazed-potatoes":244,"tomato-and-cinnamon-glazed-potatoes":271,"tomato-basil-glazed-cauliflower":436,"tuscan-style-potatoes":271,"tuscan-style-cauliflower":436,"olive-and-caper-glazed-potatoes":244,"smoky-paprika-glazed-potatoes":244,"mustard-thyme-potatoes":271,"mustard-paprika-glazed-potatoes":244,"paprika-cream-potatoes":271,"barbecue-glazed-potatoes":244,"buttermilk-ranch-style-potatoes":271,"chili-lime-glazed-potatoes":244,"green-chile-potatoes":271,"chimichurri-style-potatoes":244,"buffalo-glazed-carrots":1734,"buffalo-glazed-broccoli":370,"honey-garlic-glazed-broccoli":370,"honey-garlic-glazed-carrots":1601,"applesauce-spice-cake":134,"carrot-snack-cake":1632,"carrot-cake-with-coconut-and-raisins":1535,"blueberry-buttermilk-cake":133,"vanilla-sheet-cake":129,"maple-walnut-cake":134,"pear-ginger-cake":134,"cherry-almond-cake":1632,"vegan-banana-cake":135,"whole-wheat-blueberry-cake":132,"date-and-walnut-cake":1632,"mango-coconut-cake":129,"olive-oil-orange-cake":128,"ricotta-lemon-cake":128,"rosemary-olive-oil-cake":128,"french-yogurt-cake":128,"apple-cake-french-style":131,"walnut-cake-french-style":134,"greek-yogurt-honey-cake":128,"pineapple-coconut-cake":1535,"sweet-potato-pudding-cake-island-style":135,"banana-ginger-cake":135,"spiced-ginger-cake-jamaican-style":134,"gingerbread-cake":1656,"hazelnut-style-almond-coffee-cake":130,"lemon-drizzle-cake":128,"coffee-walnut-cake":1632,"parsnip-spice-cake":134,"hummingbird-snack-cake":1632,"coconut-cashew-cake":1535,"banana-coconut-cake-filipino-style":135,"ginger-honey-cake":134,"peanut-banana-cake":1536,"coconut-cornmeal-cake":1995,"date-oat-squares":2008,"chewy-ginger-molasses-style-bars":134,"cinnamon-sugar-cookie-bars":1656,"coconut-ginger-bars":130,"pineapple-oat-bars":129,"tahini-date-bars":1656,"pecan-style-walnut-bars":1632,"berbere-egg-salad-with-arugula-and-tomatoes":1941,"smoky-tomato-and-thyme-egg-salad-with-spinach-and-carrots":1607,"adobo-style-egg-salad-with-lettuce-and-cucumber":1607,"thai-red-curry-chickpea-salad-with-lettuce-and-cucumber":1955,"thai-red-curry-egg-salad-with-cabbage-and-peppers":1606,"teriyaki-egg-salad-with-lettuce-and-cucumber":1607,"gochujang-egg-salad-with-lettuce-and-cucumber":1607,"black-pepper-and-oyster-sauce-egg-salad-with-lettuce-and-cucumber":255,"turmeric-and-cumin-egg-salad-with-arugula-and-tomatoes":1941,"shawarma-spiced-egg-salad-with-arugula-and-tomatoes":1941,"herb-and-turmeric-lentil-salad-with-spinach-and-carrots":1588,"olive-and-caper-egg-salad-with-arugula-and-tomatoes":1602,"smoky-paprika-egg-salad-with-arugula-and-tomatoes":255,"mustard-thyme-egg-salad-with-spinach-and-carrots":1607,"proven-al-herb-egg-salad-with-spinach-and-carrots":1602,"mustard-paprika-egg-salad-with-spinach-and-carrots":1607,"worcestershire-and-thyme-egg-salad-with-spinach-and-carrots":255,"barbecue-egg-salad-with-cabbage-and-peppers":1606,"chocolate-cinnamon-loaf":463,"blueberry-scones":1994,"cheddar-bacon-biscuits":1731,"strawberry-style-berry-biscuits":1993,"corn-and-jalape-o-scones":1992,"vanilla-pudding-with-berries":1523,"banana-pudding-cups":1595,"pumpkin-pudding":1557,"maple-barley-pudding":1620,"apple-pie-quinoa-pudding":1620,"almond-rice-kheer":1593,"greek-rice-pudding-rizogalo":1556,"catalan-style-orange-cinnamon-pudding":1557,"watermelon-style-melon-mint-cooler":403,"hot-vanilla-milk":1639,"mango-chili-style-agua-fresca":1897,"hot-chocolate-with-cinnamon-and-chile":256,"strawberry-style-berry-agua-fresca":364,"golden-coconut-turmeric-drink":363,"iced-lemon-coffee":226,"hot-ginger-honey-tea":175,"hot-ginger-milk":1641,"cocoa-dusted-almonds":2026,"buffalo-cashews":417,"black-pepper-and-sea-salt-cashews":418,"masala-cashews":419,"sesame-cashews":417,"cajun-peanuts":276,"lemon-ricotta-pasta-with-peas":209,"beef-chow-fun":99,"miso-butter-corn-noodles":205,"pancit-bihon-with-chicken":392,"stir-fried-rice-noodles-with-beef-and-bean-sprouts":98,"pasta-with-ham-and-peas-in-cream":209,"leek-and-mushroom-pasta":1615,"bacon-and-pea-pasta":209,"spaghetti-with-roasted-garlic-and-spinach":204,"tallarines-verdes-spinach-pesto-pasta":202,"beef-tallarin-saltado":93,"miso-soup-with-tofu-and-mushrooms":1806,"tuscan-sausage-and-potato-soup":1803,"zucchini-and-basil-soup":1693,"garlic-soup-sopa-de-ajo":429,"chickpea-and-spinach-soup-spanish-style":407,"greek-bean-soup-fasolada":1800,"lentil-soup-fakes-style":1700,"turkish-red-lentil-soup":1700,"butternut-squash-and-apple-soup":92,"lasagna-soup":2017,"fabada-style-beans-with-sausage":2021,"cod-with-chickpeas-and-spinach":408,"lentils-with-sausage-swabian-style":1507,"sausage-and-bean-casserole-british-style":2021,"shrimp-and-okra-gumbo":1704,"crawfish-touff-e-style-shrimp":1704,"cassoulet-style-bean-and-sausage-stew":1688,"lentil-and-sausage-stew-umbrian-style":1507,"lamb-keema-with-peas":286,"shrimp-masala":1820,"dal-makhani-style-lentils":1823,"red-lentil-dal-tadka":1825,"turkey-keema":287,"shrimp-and-pineapple-red-curry":1820,"beef-curry-rice":1830,"curry-shrimp":1704,"durban-style-beef-curry":75,"laing-style-greens-in-coconut":1820,"hong-kong-style-curry-beef":76,"croque-monsieur":1658,"feta-spinach-and-olive-panini":1660,"ham-apple-and-cheddar-sandwich":1913,"egg-and-avocado-salad-sandwich":63,"curried-tuna-sandwich":1907,"ham-and-mustard-sandwich":1659,"tomato-bread-with-ham-pan-con-tomate-style":1733,"classic-hamburgers-with-onion":1608,"salmon-burgers-with-dill":70,"guacamole-bacon-burgers":68,"island-beef-burgers-with-pineapple":1649,"kofta-spiced-beef-burgers":68,"gochujang-beef-burgers":68,"banh-mi-style-beef-burgers":68,"frikadellen-style-burgers":68,"paprika-beef-burgers-with-peppers":1608,"chimichurri-beef-burgers":1649,"cinnamon-roll-style-pancakes":140,"zucchini-bread-pancakes":1636,"yogurt-pancakes-with-cherries":140,"banana-walnut-waffles":1623,"corn-and-green-chile-pancakes":465,"pineapple-coconut-pancakes":1892,"pizza-with-arugula-and-parmesan":1627,"white-pizza-with-ricotta-and-spinach":228,"pesto-and-tomato-pizza":228,"eggplant-and-mozzarella-pizza":425,"zucchini-and-goat-cheese-pizza":425,"greek-chicken-pizza":60,"spinach-feta-and-olive-pizza":1931,"tikka-chicken-pizza":60,"mushroom-and-leek-flatbread":1732,"jerk-chicken-and-pineapple-pizza":60,"baja-style-fish-tacos":115,"chicken-tinga-tacos":1683,"black-bean-and-avocado-tacos":1589,"kimchi-beef-tacos":113,"gochujang-chicken-tacos":1690,"jerk-fish-tacos-with-mango":116,"tandoori-style-chicken-tacos":1862,"barbecue-chicken-tacos-with-slaw":1862,"steak-and-pepper-fajita-tacos":1865,"chimichurri-steak-tacos":113,"adobo-chicken-tacos":1683,"peanut-chicken-tacos":1862,"vegetable-burritos":219,"sweet-potato-and-black-bean-burritos":219,"chickpea-and-kale-buddha-bowls":1569,"fajita-vegetable-bowls":1570,"peanut-tofu-rice-bowls":261,"chickpea-and-spinach-masala-bowls":1569,"curried-tofu-bowls":216,"barbecue-tofu-and-cabbage-bowls":216,"mixed-berry-spinach-salad":1749,"orange-olive-and-onion-salad":1573,"tomato-and-onion-salad-chilean-style":1961,"kachumber-salad-with-chickpeas":1955,"smoked-sausage-with-sweet-potatoes-and-kale":173,"maple-salmon-and-brussels-sprouts":149,"sausage-fennel-and-potatoes":173,"greek-salmon-and-vegetables":1781,"chicken-black-bean-and-corn-sheet-pan":1534,"curried-salmon-and-potatoes":1781,"gochujang-salmon-and-broccoli":1780,"cajun-salmon-and-corn":1781,"shrimp-peppers-and-chickpeas":1709,"sausages-potatoes-and-parsnips":173,"salmon-ni-oise-sheet-pan":1781,"moroccan-style-salmon-and-carrots":1781,"kung-pao-tofu":104,"mongolian-style-beef":1712,"mapo-style-tofu-with-turkey":105,"tomato-and-beef-stir-fry":1712,"cumin-beef-with-onions":1712,"cashew-tofu-with-peppers":103,"beef-bulgogi-with-mushrooms":1786,"kimchi-and-tofu-stir-fry":104,"shaking-beef-bo-luc-lac":1712,"lemongrass-tofu-with-peppers":103,"lemongrass-beef-with-onions":1785,"pepper-steak-jamaican-style":1786,"black-bean-and-corn-fried-rice":1870,"hariyali-style-green-chicken-skewers":1921,"chicken-inasal-style-skewers":1520,"chili-lime-chicken-skewers":1920,"ranch-style-chicken-and-zucchini-skewers":1921,"chimichurri-chicken-skewers":1520,"rosemary-chicken-and-mushroom-skewers":1920,"cajun-chicken-skewers":1921,"chicken-zucchini-and-tomato-skewers":1520,"ginger-and-mint-turkey-meatballs":6,"hoisin-beef-meatballs":4,"ginger-scallion-turkey-meatballs":4,"sweet-and-sour-turkey-meatballs":4,"broccoli-bacon-and-cheddar-frittata":450,"ham-and-swiss-frittata":449,"masala-frittata-with-peas":1886,"ham-pepper-and-onion-scramble":1883,"eggs-with-spinach-and-yogurt":1634,"ricotta-and-basil-scramble":306,"asparagus-and-parmesan-scramble":1666,"artichoke-and-olive-scramble":305,"avocado-and-tomato-toast":190,"avocado-bacon-and-tomato-toast":15,"ricotta-and-tomato-toast":1902,"mushroom-and-parmesan-crostini":19,"pesto-and-mozzarella-toast":193,"roasted-pepper-and-goat-cheese-toast":1902,"pimento-style-cheddar-toast":194,"avocado-and-radish-toast-with-lime":400,"chocolate-cherry-oatmeal":1565,"chocolate-peanut-butter-oatmeal":1565,"banana-and-cocoa-oatmeal":1565,"cranberry-orange-parfait":331,"mango-and-oat-parfait-float-style":1629,"cherry-and-oat-yogurt-bowl":1629,"peach-vanilla-smoothie":1638,"avocado-and-milk-shake-filipino-style":1639,"orange-date-and-almond-smoothie":1641,"muhammara-style-pepper-walnut-dip":30,"chunky-guacamole":1984,"spinach-and-artichoke-dip":224,"cottage-cheese-and-herb-dip":222,"cream-cheese-and-scallion-dip":222,"peanut-butter-yogurt-dip":29,"beet-and-yogurt-dip":1986,"romesco-style-pepper-almond-dip":30,"corn-and-avocado-slaw":35,"cucumber-sunomono-with-sesame":1960,"cabbage-and-coconut-slaw":35,"broccoli-olive-and-feta-slaw":1936,"lentil-salad-with-goat-cheese":423,"bulgur-artichoke-and-tomato-salad":1944,"rice-corn-and-tomato-salad":1581,"gemista-style-rice-stuffed-peppers":1934,"eggplant-stuffed-with-lamb-papoutsakia-style":1933,"turkey-and-mozzarella-stuffed-zucchini":1933,"coffee-cake-style-cinnamon-muffins":39,"morning-glory-style-muffins":1655,"peanut-butter-banana-muffins":42,"pear-and-almond-muffins":37,"peach-and-cinnamon-oat-muffins":39,"orange-and-date-muffins":41,"raisin-and-orange-muffins":41,"spiced-corn-and-pea-muffins":38,"cherry-and-oat-muffins":39,"peanut-butter-chocolate-chip-cookies":49,"pumpkin-chocolate-chip-cookies":49,"banana-chocolate-chip-cookies":49,"cherry-chocolate-cookies":49,"almond-and-lemon-cookies":50,"honey-and-walnut-cookies":456,"orange-and-sesame-cookies":52,"tahini-and-chocolate-chip-cookies":49,"spiced-almond-cookies":2005,"ginger-coconut-cookies":454,"peanut-and-coconut-cookies":53,"orange-and-date-cookies":51,"mixed-berry-snack-cake":133,"peach-snack-cake-with-almonds":130,"banana-and-nutmeg-cake":135,"ginger-spice-cake":134,"orange-yogurt-cake":130,"cherry-and-almond-cake":1632,"mango-snack-cake":129,"coffee-and-walnut-cake":1632,"coconut-and-cashew-cake":1535,"cinnamon-hot-chocolate":256,"melon-and-lime-cooler":1752,"mango-agua-fresca":1898,"iced-coffee-with-condensed-style-milk":360,"chili-bean-stuffed-potatoes":171,"barbecue-bean-stuffed-potatoes":171,"jacket-potatoes-with-beans-and-cheddar":171,"eggplant-stuffed-with-beef-and-tomato-karniyarik-style":119,"zucchini-stuffed-with-beef-and-parmesan":1933,"eggplant-stuffed-with-beef-berenjenas-rellenas":119,"mushroom-and-black-bean-burritos":25,"eggplant-and-white-bean-wraps":219,"mushroom-spinach-and-mozzarella-wraps":219,"koofteh-style-meatballs-with-herbs":6,"beef-meatballs-with-chickpeas-and-tomato":2,"meatballs-with-almonds-and-paprika":6,"meatballs-in-green-chile-sauce":4,"coconut-lime-turkey-meatballs":4,"miso-ginger-turkey-meatballs":4,"bulgogi-style-meatballs":1,"meatballs-with-soy-and-pineapple":4,"bola-bola-style-meatball-noodle-bowls":6,"meatballs-with-mushrooms-and-red-wine":1,"beef-meatballs-with-ginger-and-noodles":6,"avocado-egg-and-tomato-toast":14,"avocado-feta-and-radish-toast":400,"bruschetta-with-tomato-onion-and-garlic":1901,"mushroom-and-ricotta-toast":18,"kimchi-and-cheddar-toast":194,"spinach-and-mushroom-scramble-with-thyme":7,"spinach-and-mushroom-frittata":1609,"spinach-and-onion-masala-omelet":1887,"okra-and-shrimp-stew-with-coconut":1704,"lamb-curry-with-potatoes":75,"keema-aloo":77,"beef-keema-with-peas-and-tomato":286,"egg-curry-with-potatoes":79,"okra-and-potato-curry":1818,"eggplant-and-potato-curry":83,"curry-beef-and-potatoes":76,"mince-curry-with-peas":287,"mince-and-pea-curry-with-potatoes":77,"beef-and-potato-curry-with-coconut":75,"coffee-chocolate-chip-cookies":49,"cranberry-orange-oatmeal-cookies":50,"shortbread-style-butter-cookies":51,"lemon-shortbread-style-cookies":2006,"oat-and-coconut-cookies-anzac-style":45,"ginger-almond-cookies":454,"coconut-and-orange-cookies":46,"coconut-lime-and-ginger-cookies":454,"oat-and-coconut-cookies":45,"cashew-and-ginger-cookies":454,"chocolate-walnut-cookies":457,"walnut-cookies":456,"banana-walnut-muffins":37,"carrot-walnut-muffins":1655,"cinnamon-sugar-muffins":39,"sweet-potato-and-cinnamon-muffins":39,"raisin-oat-muffins":39,"applesauce-and-oat-muffins":37,"lemon-and-raisin-muffins":41,"honey-and-oat-muffins":39,"mango-and-lime-muffins":43,"banana-and-coconut-milk-muffins":40,"orange-and-olive-oil-muffins":40,"peanut-butter-and-banana-muffins-with-honey":42,"corn-and-cheese-muffins-pan-de-elote-style":1992,"cornmeal-and-berry-muffins":1994,"date-orange-and-almond-muffins":41,"orange-and-coconut-muffins":40,"banana-chocolate-chip-bread":464,"banana-and-chocolate-loaf":463,"chocolate-banana-and-cinnamon-loaf":464,"vanilla-snack-cake":129,"oatmeal-raisin-cake":2008,"sticky-ginger-cake":1656,"almond-and-orange-cake-santiago-style":130,"coconut-yogurt-cake":1535,"pineapple-and-ginger-cake":129,"pineapple-and-vanilla-cake":129,"banana-cake-with-coconut":135,"banana-and-coconut-milk-cake":135,"coffee-cake-with-coconut-milk":130,"coconut-and-orange-cake-basbousa-style":1535,"buttermilk-vanilla-cake":129,"pineapple-cake-g-teau-style":1632,"pear-and-almond-cake":1632,"yogurt-cake-g-teau-au-yaourt-style":128,"chai-spiced-cake":134,"almond-and-lemon-cake":128,"raisin-scones-with-orange":41,"ham-and-cheddar-scones":1731,"peach-scones":39,"milk-pudding-with-almonds-muhallebi-style":1593,"coconut-pudding-with-bananas":1595,"mixed-berry-frozen-yogurt-with-honey":334,"berry-lemonade-pops":327,"berry-and-banana-soft-serve":330,"kiwi-and-berry-pops":328,"orange-and-berry-pops":327,"penne-with-spicy-tomato-and-olives":94,"pasta-with-mushrooms-thyme-and-goat-cheese":1615,"pasta-with-vegetables-and-rosemary":210,"sweet-filipino-spaghetti":1600,"beef-and-lemongrass-noodles":98,"garlic-butter-noodles":204,"beef-pad-see-ew":98,"noodles-with-mushrooms-rahmschwammerl-style":1614,"potato-soup-with-sausage-kartoffelsuppe":1507,"white-bean-soup-with-bacon":1800,"pea-soup-with-sausage":1507,"lentil-soup-with-vegetables-lentejas":1700,"vegetable-and-rice-soup":1793,"squash-soup-with-corn-crema-de-zapallo":91,"quinoa-and-bean-soup":1760,"potato-and-cheese-soup-locro-de-papa":435,"corn-and-tomato-soup-with-sausage":2017,"white-bean-and-ham-soup":1800,"sweet-potato-and-bacon-soup":86,"roasted-pepper-and-lentil-soup":1802,"chickpea-pasta-and-spinach-soup":407,"chickpea-soup-with-lemon-revithia":408,"lentil-soup-with-coconut":1700,"sausage-stew-with-lentils":438,"chickpea-and-sausage-stew-cocido-style":437,"lentil-and-sausage-stew-lentejas-guisadas":1507,"sausage-and-white-bean-stew":2021,"sausages-with-potatoes-and-cabbage":173,"salmon-with-potatoes-and-dill":1781,"sausages-with-carrots-and-onions":174,"cajun-sausage-potatoes-and-peppers":404,"tandoori-style-salmon-and-cauliflower":1781,"beef-and-olive-burgers":1608,"beef-burgers-with-pineapple-and-soy":1649,"beef-burgers-with-peanut-sauce":68,"beef-burgers-with-avocado-and-corn":68,"tuna-apple-and-celery-sandwich":196,"chicken-bacon-and-avocado-sandwich":64,"ham-and-pimento-cheddar-sandwich":1658,"tuna-and-cucumber-sandwich":1907,"chicken-bacon-and-lettuce-sandwich":64,"ham-pickle-and-mustard-sandwich":1913,"tuna-tomato-and-olive-sandwich":196,"egg-cucumber-and-tahini-sandwich":62,"tuna-and-corn-sandwich":1907,"avocado-egg-and-cilantro-sandwich":63,"spiced-tuna-and-tomato-sandwich":196,"roasted-pepper-and-goat-cheese-panini":1912,"steak-and-black-bean-tacos":113,"steak-and-avocado-tacos":113,"fish-tacos-with-avocado":1758,"fish-tacos-with-pineapple":115,"black-bean-and-plantain-tacos":1589,"beef-and-onion-bistek-style-tacos":1865,"steak-and-herb-tacos":1863,"fish-tacos-with-herbs":116,"cajun-steak-tacos":113,"steak-and-corn-tacos":1863,"fish-tacos-with-corn":1758,"bulgogi-tacos-with-cabbage":113,"fish-tacos-with-olives-and-tomato":115,"shawarma-style-chicken-tacos":1690,"tandoori-style-fish-tacos":116,"barbecue-fish-tacos":1758,"peri-peri-style-chicken-tacos":1683,"hoisin-steak-tacos":1863,"greek-style-beef-tacos":113,"eggplant-pepper-and-feta-flatbread":229,"jerk-chicken-pizza-with-peppers":60,"chicken-and-paprika-skewers-with-lemon":1920,"chicken-and-lemongrass-skewers":1921,"barbecue-chicken-and-peach-skewers":1520,"chicken-lemon-and-rosemary-skewers":1920,"chicken-and-pepper-souvlaki":1921,"chicken-skewers-with-cumin-and-yogurt":1520,"tandoori-style-chicken-and-onion-skewers":1920,"chicken-skewers-with-coconut-and-curry":1921,"chicken-miso-skewers":1520,"jerk-chicken-and-pepper-skewers":1920,"hoisin-chicken-skewers":1921,"chicken-and-lime-skewers-with-cumin":1520,"tofu-and-herb-noodle-bowls":261,"chickpea-and-pepper-rice-bowls":1569,"peanut-tofu-and-sweet-potato-bowls":216,"chickpea-and-couscous-bowls":354,"black-bean-plantain-and-peanut-bowls":1570,"cajun-tofu-bowls":216,"chickpea-and-beet-bowls":1569,"tofu-gochujang-bowls":261,"jerk-tofu-and-pineapple-bowls":216,"egg-and-quinoa-breakfast-bowls":1602,"apple-walnut-pancakes":1636,"oat-waffles-with-banana":1621,"mango-pancakes":1892,"banana-and-coconut-waffles":1623,"banana-and-cocoa-pancakes":1560,"date-and-walnut-pancakes":1636,"chocolate-oatmeal-champorado-style":1565,"roasted-eggplant-with-scallion-and-fish-sauce":307,"roasted-cauliflower-with-feta":436,"parmesan-roasted-brussels-sprouts":150,"roasted-brussels-sprouts-with-cranberries":1777,"pasta-with-tomatoes-and-basil":2107,"beef-tacos":409,"beef-and-broccoli":371,"vegetable-fried-rice":2181,"garlic-butter-shrimp":2281,"tuna-melt":197,"pork-chops-with-apples":2053,"sausage-peppers-and-onions":405,"falafel-spiced-chickpea-patties":2022,"vegetable-frittata":1609,"buttermilk-pancakes":140,"creamy-potato-and-onion-soup":85,"lentil-vegetable-soup":1802,"vinegar-coleslaw":1964,"green-beans-with-almonds":473,"garlic-green-beans":474,"spanish-potato-omelet":1888,"cuban-black-beans":211,"vegetable-gumbo-with-greens":2105,"moroccan-lentil-and-chickpea-soup":1700,"shepherd-s-pie":348,"baked-pork-chops":1770,"cucumber-yogurt-and-herb-dip":1985,"curtido-salvadore-o-cabbage-salad-":1964,"frosted-cake":1554,"greek-pork-chops":1771,"lentil-barley-soup":1802,"spanish-frittata":1886,"summer-vegetable-spaghetti":1729,"tofu-with-broccoli":106,"tofu-with-green-beans-and-garlic":106,"moo-shu-style-pork":1719,"chickpea-and-potato-curry":1821,"sweet-potato-and-chickpea-curry":1821,"kidney-bean-curry-rajma-style":84,"trinidad-style-chickpea-and-potato-curry":1821,"turkey-and-rice-soup":1696,"chicken-and-corn-chowder":1696,"corn-and-potato-chowder":435,"bacon-potato-and-cabbage-soup":86,"turkey-chili-soup-with-corn":2015,"chicken-and-wild-mushroom-soup":1696,"chicken-and-kale-soup-with-quinoa":1686,"creamy-chicken-gnocchi-soup":1686,"lemon-chicken-and-orzo-style-soup":1686,"greek-lentil-soup":1700,"lentil-and-spinach-soup":1802,"potato-and-leek-soup-with-thyme":1812,"chicken-and-corn-egg-drop-soup":1682,"chicken-udon-style-noodle-soup":1686,"rice-porridge-with-chicken":1696,"soft-tofu-soup-with-kimchi":441,"leek-and-potato-soup-with-cheddar":1812,"chicken-and-sweet-potato-soup-island-style":1686,"cuban-style-white-bean-and-ham-soup":1760,"colombian-style-chicken-potato-and-corn-soup":1746,"filipino-ginger-chicken-soup":1682,"filipino-macaroni-chicken-soup":1686,"collard-and-white-bean-soup-with-ham":406,"chicken-and-rice-soup-southern-style":1696,"brunswick-style-stew":1746,"chicken-and-okra-soup":1696,"turkey-and-white-bean-chili":2015,"turkey-pumpkin-chili":2015,"chili-with-sweet-potato-and-black-beans":211,"bacon-and-bean-chili":2015,"jamaican-stew-peas-with-beef":257,"black-bean-and-collard-stew":211,"mushroom-tacos":413,"refried-bean-and-egg-tacos":250,"spinach-and-mushroom-tacos":415,"pulled-chicken-tacos-with-green-chiles":1680,"buffalo-chicken-tacos":1861,"turkey-and-cranberry-tacos":1861,"sweet-potato-and-quinoa-bowls":1589,"korean-beef-bowls":285,"thai-turkey-larb-style-bowls":285,"greek-turkey-bowls":285,"beef-kofta-style-bowls":285,"lamb-and-couscous-bowls":283,"turkey-sweet-potato-and-kale-bowls":284,"harvest-bowls-with-squash-and-apple":1568,"beet-and-goat-cheese-grain-bowls":1568,"black-bean-and-kale-quinoa-bowls":1589,"quinoa-tabbouleh":1581,"lentil-and-feta-salad":1953,"greek-barley-salad":1527,"avocado-and-quinoa-salad":1581,"broccoli-quinoa-salad":1945,"peruvian-style-quinoa-and-corn-salad":1945,"pinto-bean-and-rice-salad":127,"apple-walnut-salad":1754,"peach-and-mozzarella-salad":423,"spinach-feta-and-strawberry-salad":1723,"date-and-almond-salad":1539,"goat-cheese-salad-with-walnuts":423,"orange-and-olive-salad":33,"avocado-and-mango-salad-island-style":1610,"german-cucumber-and-dill-salad":1573,"penne-with-tomato-cream-sauce":1728,"spicy-tomato-penne":1842,"chicken-pesto-pasta":183,"tortellini-with-peas-and-bacon":1853,"pasta-with-fresh-tomatoes-and-feta":1729,"gluten-free-pasta-with-broccoli-and-chicken":1846,"buffalo-chicken-pasta":1847,"barbecue-chicken-pasta":183,"creamy-green-chile-chicken-pasta":1847,"miso-butter-mushroom-noodles":205,"pasta-with-sausage-and-chickpeas":395,"pumpkin-and-sage-pasta-bake":181,"baked-mac-and-cheese-with-cauliflower":436,"broccoli-cheddar-pasta-salad":1722,"tortellini-salad":1850,"greek-yogurt-pasta-salad-with-cucumber":200,"sesame-noodle-salad":1721,"peanut-noodle-salad":1721,"filipino-style-chicken-macaroni-salad":183,"deviled-egg-pasta-salad":200,"mushroom-rice-pilaf":293,"tomato-and-feta-rice":1542,"carrot-rice-with-cinnamon":1876,"dill-and-pea-rice":1873,"coconut-rice-with-cashews":1873,"lemon-rice-with-peanuts":1876,"cajun-corn-and-pepper-rice":1587,"turkey-fried-rice":282,"pineapple-fried-rice-with-shrimp":1871,"crab-fried-rice":1870,"miso-and-corn-fried-rice":295,"southwest-fried-rice":1587,"ham-and-cheddar-scramble":1883,"kale-and-garlic-scramble":1634,"potato-and-bacon-scramble":306,"huevos-a-la-mexicana":13,"green-chile-and-cheese-scramble":13,"stir-fried-eggs-with-tomato":10,"spiced-egg-bhurji":13,"eggplant-and-egg-scramble":10,"turkish-style-eggs-with-peppers-and-tomato":11,"pimento-style-cheese-scramble":11,"colombian-style-eggs-with-scallion-and-tomato":10,"corn-and-cheese-scramble":1666,"masala-vegetable-frittata":1888,"sweet-potato-and-kale-hash-with-eggs":232,"beet-and-potato-hash-with-eggs":376,"curried-potato-and-pea-hash":271,"potato-hash-with-feta-and-olives":244,"peanut-butter-banana-overnight-oats":333,"peanut-butter-and-jam-overnight-oats":1524,"cranberry-orange-overnight-oats":332,"apple-cinnamon-pancakes":140,"carrot-cake-pancakes":1636,"peach-pancakes":140,"green-spinach-smoothie":1638,"kale-and-apple-smoothie":1639,"peach-smoothie":1641,"pumpkin-pie-smoothie":1639,"almond-butter-and-date-smoothie":1639,"walnut-banana-smoothie":1639,"banana-nutmeg-smoothie-island-style":1595,"coconut-mango-smoothie":1643,"date-and-tahini-smoothie":1639,"lime-and-mango-smoothie":1899,"avocado-shake":1643,"tuna-and-cheddar-melt-with-pickles":197,"cheddar-and-onion-toastie":1613,"blt":1909,"avocado-egg-salad-sandwich":62,"black-bean-and-corn-wraps":25,"chickpea-and-feta-wraps":1915,"hummus-style-chickpea-wraps":385,"curried-chickpea-and-mango-wraps":1914,"turkey-zucchini-burgers":69,"hoisin-turkey-burgers":69,"curried-turkey-burgers":69,"vietnamese-style-turkey-burgers":69,"lamb-and-mint-burgers":67,"thai-peanut-turkey-burgers":69,"baked-italian-meatballs-with-marinara":0,"turkey-spinach-meatballs":0,"turkey-ricotta-meatballs":1,"zucchini-turkey-meatballs":0,"mushroom-beef-meatballs":0,"greek-lamb-meatballs":0,"greek-turkey-meatballs-with-lemon":0,"barbecue-meatballs":5,"swedish-style-meatballs":3,"buffalo-turkey-meatballs":0,"meatballs-in-tomato-chile-sauce":2,"beef-meatballs-in-spiced-tomato-sauce":2,"meatballs-in-paprika-tomato-sauce":2,"moroccan-style-meatballs":2,"meatballs-in-caper-cream-sauce":3,"beet-carrot-and-white-bean-sheet-pan":264,"greek-shrimp-and-vegetables":155,"sheet-pan-shrimp-fajitas":1709,"jerk-shrimp-and-plantain-sheet-pan":1709,"honey-garlic-pork-chops":1673,"pork-chops-with-peach-pan-sauce":1770,"cranberry-pork-chops":1771,"smothered-pork-chops":1673,"cherry-pork-chops":1770,"pork-chops-with-cabbage-and-apple":1771,"pork-chops-with-peppers-and-vinegar":1673,"pork-chops-with-leeks-and-mustard":1770,"pork-chops-with-oregano-and-lemon":1771,"green-chile-pork-chops":1673,"garam-masala-pork-chops-with-peas":1770,"ginger-soy-pork-chops":1771,"jerk-pork-chops-with-pineapple":1673,"mojo-style-pork-chops":1770,"pork-with-peppers-and-paprika":1771,"pork-chops-with-mustard-and-onions":1673,"pork-chops-with-sauerkraut-and-apple":1770,"pepper-jelly-style-pork-chops":1771,"pineapple-soy-pork-chops":1673,"steak-kebabs-with-allspice":1919,"steak-and-mushroom-kebabs":1919,"yakitori-style-chicken":1923,"gochujang-chicken-skewers":1923,"bulgogi-style-beef-skewers":110,"lemongrass-beef-skewers":1919,"peanut-spiced-beef-skewers-suya-style":1919,"beef-skewers-with-vinegar-and-cumin-anticucho-style":1918,"mushroom-and-goat-cheese-flatbread":1732,"breakfast-pizza":428,"peach-and-goat-cheese-flatbread":1646,"ham-and-leek-flatbread":428,"classic-stuffed-peppers":1932,"turkey-and-quinoa-stuffed-peppers":1933,"greek-stuffed-peppers-with-lamb":1932,"taco-stuffed-peppers":1932,"roasted-beets-with-goat-cheese":265,"gochujang-roasted-brussels-sprouts":150,"green-beans-with-bacon":442,"miso-butter-green-beans":473,"green-beans-with-cumin-and-coconut":474,"fried-cabbage-with-bacon":1511,"green-beans-with-ham":442,"apple-slaw":34,"peanut-slaw":35,"fennel-and-apple-slaw":34,"pineapple-slaw":34,"mustard-slaw":1964,"tomato-corn-and-avocado-salad":1587,"white-bean-and-rosemary-dip":467,"sun-dried-tomato-and-white-bean-dip":467,"pesto-white-bean-dip":467,"avocado-yogurt-dip":1983,"crab-dip-cold":224,"carrot-raisin-muffins":1655,"lemon-berry-muffins":1993,"cherry-almond-crisp":136,"oatmeal-raisin-cookies":2002,"gingerbread-style-cookies":2005,"peanut-butter-oat-bars":1536,"strawberry-yogurt-bark":132,"creamy-fruit-salad":143,"autumn-fruit-salad":143,"melon-with-lime-and-chili":1737,"tropical-fruit-salad":143,"slow-cooker-west-african-peanut-beef-with-eggplant-and-black-beans":258,"slow-cooker-island-curry-lamb-with-cauliflower-and-chickpeas":76,"slow-cooker-turmeric-and-cumin-lamb-with-eggplant-and-lentils":75,"slow-cooker-tomato-and-cinnamon-chicken-with-okra-and-chickpeas":1549,"slow-cooker-tuscan-style-beef-with-fennel-and-white-beans":257,"slow-cooker-proven-al-herb-beef-with-fennel-and-white-beans":258,"slow-cooker-worcestershire-and-thyme-beef-with-turnips-and-white-beans":257,"slow-cooker-barbecue-beef-with-cabbage-and-pinto-beans":258,"slow-cooker-chili-lime-lamb-with-cauliflower-and-black-beans":76,"slow-cooker-chimichurri-style-lamb-with-cauliflower-and-white-beans":75,"slow-cooker-buffalo-chicken-with-celery-and-chickpeas":1668,"one-pot-moroccan-spiced-rice-with-turkey-and-cauliflower":282,"one-pot-berbere-rice-with-turkey-and-potatoes":282,"one-pot-west-african-peanut-rice-with-turkey-and-eggplant":282,"one-pot-adobo-style-rice-with-turkey-and-carrots":282,"one-pot-ginger-and-coconut-rice-with-turkey-and-green-beans":282,"one-pot-thai-red-curry-rice-with-turkey-and-sweet-potatoes":285,"one-pot-thai-peanut-rice-with-turkey-and-cabbage":283,"one-pot-teriyaki-rice-with-turkey-and-carrots":284,"one-pot-hoisin-ginger-rice-with-turkey-and-green-beans":282,"one-pot-black-pepper-and-oyster-sauce-rice-with-turkey-and-green-beans":285,"one-pot-shawarma-spiced-rice-with-turkey-and-sweet-potatoes":283,"one-pot-herb-and-turmeric-rice-with-turkey-and-potatoes":284,"one-pot-lemon-oregano-rice-with-turkey-and-green-beans":282,"one-pot-olive-and-caper-rice-with-turkey-and-potatoes":285,"one-pot-smoky-pepper-rice-with-turkey-and-carrots":283,"one-pot-smoky-paprika-rice-with-turkey-and-green-beans":284,"one-pot-paprika-cream-rice-with-turkey-and-carrots":282,"one-pot-worcestershire-and-thyme-rice-with-turkey-and-parsnips":285,"one-pot-chili-lime-rice-with-turkey-and-squash":283,"one-pot-green-chile-rice-with-turkey-and-squash":284,"one-pot-maple-mustard-rice-with-turkey-and-parsnips":282,"one-pot-buffalo-rice-with-turkey-and-celery":285,"one-pot-honey-garlic-rice-with-turkey-and-green-beans":283,"moroccan-spiced-salmon-foil-packets-with-zucchini-and-squash":149,"moroccan-spiced-shrimp-foil-packets-with-tomatoes-and-carrots":1709,"berbere-shrimp-foil-packets-with-tomatoes-and-green-beans":1709,"island-curry-shrimp-foil-packets-with-tomatoes-and-potatoes":155,"adobo-style-shrimp-foil-packets-with-mushrooms-and-carrots":1709,"lemongrass-shrimp-foil-packets-with-mushrooms-and-carrots":1709,"black-pepper-and-lime-shrimp-foil-packets-with-mushrooms-and-green-beans":1709,"thai-red-curry-shrimp-foil-packets-with-peppers-and-broccoli":1709,"teriyaki-shrimp-foil-packets-with-peppers-and-broccoli":1740,"miso-ginger-shrimp-foil-packets-with-spinach-and-broccoli":1709,"gochujang-shrimp-foil-packets-with-zucchini-and-sweet-potatoes":155,"bulgogi-style-shrimp-foil-packets-with-bean-sprouts-and-carrots":1709,"hoisin-ginger-shrimp-foil-packets-with-peppers-and-broccoli":1740,"black-pepper-and-oyster-sauce-shrimp-foil-packets-with-mushrooms-and-cabbage":1709,"tikka-spiced-shrimp-foil-packets-with-peppers-and-carrots":1740,"turmeric-and-cumin-salmon-foil-packets-with-tomatoes-and-spinach":153,"shawarma-spiced-salmon-foil-packets-with-tomatoes-and-carrots":153,"shawarma-spiced-shrimp-foil-packets-with-zucchini-and-tomatoes":155,"herb-and-turmeric-shrimp-foil-packets-with-spinach-and-squash":1709,"lemon-oregano-shrimp-foil-packets-with-zucchini-and-tomatoes":155,"tomato-and-cinnamon-shrimp-foil-packets-with-spinach-and-zucchini":155,"tomato-basil-salmon-foil-packets-with-mushrooms-and-broccoli":153,"olive-and-caper-shrimp-foil-packets-with-artichokes-and-potatoes":1709,"smoky-pepper-salmon-foil-packets-with-zucchini-and-squash":149,"proven-al-herb-shrimp-foil-packets-with-peppers-and-zucchini":155,"cajun-salmon-foil-packets-with-corn-and-sweet-potatoes":149,"barbecue-shrimp-foil-packets-with-zucchini-and-sweet-potatoes":155,"chimichurri-style-salmon-foil-packets-with-tomatoes-and-squash":149,"maple-mustard-shrimp-foil-packets-with-spinach-and-parsnips":1709,"black-pepper-and-lime-chicken-noodle-soup-with-green-beans":1682,"teriyaki-chicken-noodle-soup-with-broccoli":1746,"bulgogi-style-chicken-noodle-soup-with-potatoes":1682,"west-african-peanut-black-bean-pot-with-sweet-potatoes-and-okra":211,"west-african-peanut-kidney-bean-pot-with-okra-and-cabbage":84,"west-african-peanut-black-bean-pot-with-cabbage-and-tomatoes":211,"smoky-tomato-and-thyme-kidney-bean-pot-with-cabbage-and-tomatoes":84,"jerk-spiced-black-bean-pot-with-sweet-potatoes-and-cabbage":211,"jerk-spiced-kidney-bean-pot-with-cabbage-and-plantains":84,"jerk-spiced-black-bean-pot-with-plantains-and-corn":211,"ginger-and-coconut-white-bean-pot-with-eggplant-and-peppers":83,"black-pepper-and-lime-white-bean-pot-with-eggplant-and-spinach":83,"miso-ginger-white-bean-pot-with-eggplant-and-asparagus":83,"shawarma-spiced-white-bean-pot-with-eggplant-and-carrots":83,"lemon-oregano-white-bean-pot-with-eggplant-and-peppers":83,"tomato-basil-white-bean-pot-with-eggplant-and-fennel":83,"olive-and-caper-white-bean-pot-with-eggplant-and-fennel":83,"proven-al-herb-white-bean-pot-with-eggplant-and-fennel":83,"cajun-kidney-bean-pot-with-okra-and-celery":84,"chili-lime-black-bean-pot-with-sweet-potatoes-and-cauliflower":211,"chili-lime-black-bean-pot-with-squash-and-zucchini":211,"green-chile-black-bean-pot-with-squash-and-cauliflower":211,"citrus-mojo-black-bean-pot-with-sweet-potatoes-and-plantains":211,"grilled-ginger-and-coconut-pork-chops-with-tomatoes-and-cucumber":1770,"grilled-lemongrass-pork-chops-with-zucchini":1771,"grilled-black-pepper-and-lime-pork-chops-with-cabbage-and-carrots":1673,"grilled-miso-ginger-pork-chops-with-cucumber-and-carrots":1673,"grilled-gochujang-pork-chops-with-zucchini":1770,"grilled-bulgogi-style-pork-chops-with-zucchini":1771,"grilled-lemon-oregano-pork-chops-with-zucchini":1770,"grilled-tomato-basil-pork-chops-with-arugula-and-tomatoes":1771,"grilled-olive-and-caper-pork-chops-with-peppers-and-corn":1673,"grilled-smoky-paprika-pork-chops-with-tomatoes-and-cucumber":1770,"grilled-worcestershire-and-thyme-pork-chops-with-zucchini":1771,"grilled-chili-lime-pork-chops-with-zucchini":1673,"grilled-green-chile-pork-chops-with-corn":1770,"grilled-maple-mustard-pork-chops-with-zucchini":1771,"grilled-honey-garlic-pork-chops-with-zucchini":1673,"moroccan-spiced-chickpea-patties-with-carrots":2022,"berbere-chickpea-patties-with-peppers":2022,"tikka-spiced-chickpea-patties-with-spinach":2022,"turmeric-and-cumin-chickpea-patties-with-peas":2022,"shawarma-spiced-chickpea-patties-with-peppers":2022,"tomato-and-cinnamon-chickpea-patties-with-peppers":2022,"buffalo-chickpea-patties-with-corn":2022,"smoky-pepper-chickpea-and-quinoa-bake-with-eggplant":345,"mustard-thyme-white-bean-and-noodle-bake-with-leeks":443,"berbere-beef-stuffed-baked-potatoes-with-peppers":1933,"smoky-tomato-and-thyme-turkey-stuffed-sweet-potatoes-with-peppers":1933,"island-curry-beef-stuffed-baked-potatoes-with-peppers":1932,"tikka-spiced-beef-stuffed-baked-potatoes-with-peppers":1933,"lemon-oregano-turkey-stuffed-sweet-potatoes-with-peppers":1932,"tomato-basil-white-bean-stuffed-baked-potatoes-with-zucchini":171,"smoky-pepper-turkey-stuffed-sweet-potatoes-with-peppers":1932,"smoky-pepper-chickpea-stuffed-baked-potatoes-with-zucchini":170,"citrus-mojo-turkey-stuffed-sweet-potatoes-with-peppers":118,"moroccan-spiced-bulgur-skillet-with-eggs-and-carrots":159,"lemongrass-brown-rice-skillet-with-eggs-and-carrots":159,"black-pepper-and-lime-quinoa-skillet-with-white-beans-and-carrots":1583,"thai-peanut-brown-rice-skillet-with-eggs-and-carrots":161,"chili-lime-chickpeas-soft-tortillas-with-lettuce-and-tomato":1915,"green-chile-chickpeas-soft-tortillas-with-tomato-and-cucumber":25,"maple-mustard-chickpeas-rolls-with-lettuce-and-tomato":385,"buffalo-chickpeas-rolls-with-cabbage":1914,"honey-garlic-chickpeas-rolls-with-cabbage":1915,"smooth-jerk-spiced-pepper-soup":336,"smooth-island-curry-carrot-soup":336,"smooth-turmeric-and-cumin-cauliflower-soup":85,"smooth-shawarma-spiced-cauliflower-soup":89,"smooth-herb-and-turmeric-potato-soup":435,"smooth-lemon-oregano-potato-soup":86,"smooth-tomato-and-cinnamon-pepper-soup":252,"smooth-mustard-thyme-carrot-soup":336,"smooth-cajun-pepper-soup":252,"smooth-chimichurri-style-pepper-soup":339,"moroccan-spiced-glazed-sweet-potatoes":231,"berbere-glazed-green-beans":473,"west-african-peanut-glazed-sweet-potatoes":232,"smoky-tomato-and-thyme-glazed-green-beans":474,"jerk-spiced-glazed-sweet-potatoes":231,"adobo-style-glazed-green-beans":442,"ginger-and-coconut-glazed-green-beans":473,"lemongrass-glazed-green-beans":474,"thai-red-curry-glazed-sweet-potatoes":232,"miso-ginger-glazed-sweet-potatoes":231,"shawarma-spiced-glazed-sweet-potatoes":232,"lemon-oregano-glazed-green-beans":442,"tomato-and-cinnamon-glazed-green-beans":473,"smoky-paprika-glazed-green-beans":474,"proven-al-herb-glazed-green-beans":442,"paprika-cream-green-beans":473,"cajun-glazed-green-beans":474,"cajun-glazed-sweet-potatoes":231,"barbecue-glazed-sweet-potatoes":232,"barbecue-glazed-green-beans":442,"chili-lime-glazed-sweet-potatoes":231,"citrus-mojo-glazed-sweet-potatoes":232,"citrus-mojo-glazed-green-beans":473,"maple-mustard-glazed-sweet-potatoes":231,"apple-and-sage-glazed-sweet-potatoes":232,"one-bowl-chocolate-cake":1603,"pumpkin-snack-cake":135,"zucchini-chocolate-cake":1554,"sweet-potato-spice-cake":135,"peach-cinnamon-cake":130,"lemon-yogurt-cake":128,"vegan-chocolate-cake":1603,"vegan-apple-cake":131,"almond-flour-chocolate-cake":1555,"almond-flour-lemon-cake":128,"almond-flour-pumpkin-cake":135,"beet-chocolate-cake":1554,"walnut-cinnamon-cake-karidopita-style":134,"mexican-chocolate-cinnamon-cake":1555,"pecan-style-walnut-coffee-cake":1632,"mango-yogurt-cake":129,"banana-cinnamon-cake-brazilian-style":135,"carrot-cake-with-chocolate-brazilian-style":1603,"lemon-oat-bars":128,"zucchini-cocoa-brownies":1554,"cinnamon-chocolate-brownies-mexican-style":1555,"sweet-potato-spice-bars":135,"walnut-honey-bars-baklava-style":1656,"sweet-cornmeal-lemon-bars":128,"moroccan-spiced-chickpea-salad-with-spinach-and-carrots":1572,"berbere-lentil-salad-with-spinach-and-carrots":1588,"tikka-spiced-egg-salad-with-cucumber-and-tomatoes":1940,"turmeric-and-cumin-lentil-salad-with-spinach-and-carrots":1953,"shawarma-spiced-chickpea-salad-with-spinach-and-carrots":1572,"smoky-paprika-chickpea-salad-with-spinach-and-carrots":1572,"date-and-cinnamon-scones":38,"maple-oat-latte":361,"peach-iced-tea":175,"arnold-style-half-tea-half-lemonade":175,"iced-coconut-coffee":226,"mango-lime-cooler":1897,"passion-style-orange-mango-cooler":1899,"hot-pear-and-ginger-tea":175,"iced-honey-ginger-tea":1642,"melon-and-mint-slush":403,"sweet-iced-tea":175,"mocha-style-cocoa-cashew-granola":1579,"ranch-style-popcorn":235,"cinnamon-sugar-popcorn":236,"parmesan-rosemary-popcorn":237,"chili-lime-popcorn":235,"curry-popcorn":236,"soy-sesame-popcorn":237,"coconut-curry-cashews":418,"shawarma-style-popcorn":235,"cajun-popcorn":236,"smoked-paprika-popcorn":237,"herb-and-lemon-popcorn":235,"barbecue-popcorn":236,"penne-alla-norma":1728,"penne-with-chicken-and-broccoli":1846,"pasta-with-tomato-cream":1842,"chicken-chow-mein":1691,"beef-stroganoff-with-egg-noodles":1717,"lemon-chicken-pasta":1847,"eggplant-and-feta-pasta":1839,"kimchi-jjigae-with-tofu":440,"chicken-and-rice-soup-dakgomtang-style":1696,"tom-kha-with-chicken":1682,"thai-pumpkin-coconut-soup":1662,"chicken-and-corn-soup":1746,"pasta-e-ceci":1692,"soupe-au-pistou":1760,"carrot-and-ginger-soup-french-style":336,"split-pea-style-lentil-soup-with-ham":1700,"cock-a-leekie":1746,"roasted-parsnip-curried-soup":85,"harira":1802,"ethiopian-style-lentil-soup":1793,"black-bean-soup-cuban-style":1801,"jamaican-red-pea-soup":1801,"caldo-de-pollo":1686,"ajiaco-style-chicken-and-potato-soup":1682,"brazilian-black-bean-soup":1801,"sancocho-style-chicken-soup":1746,"sopas-creamy-macaroni-soup":1686,"spinach-and-lentil-soup-indian-style":1700,"curried-cauliflower-soup":89,"kale-and-bean-soup":406,"turkey-and-wild-style-rice-soup":1696,"chicken-pot-pie-soup":1686,"fennel-and-white-bean-soup":1760,"chickpea-and-lemon-soup":407,"chakalaka-style-bean-stew":84,"red-beans-with-sausage":2021,"pabellon-style-shredded-beef":257,"frijoles-charros":84,"ghormeh-sabzi-style-lamb":76,"gheimeh-style-beef-and-split-lentil-stew":258,"sloppy-style-turkey-chili":2015,"white-bean-turkey-chili":2015,"pumpkin-and-chickpea-curry":1816,"curried-chickpeas-and-potatoes-channa-aloo":1821,"tuna-and-cheddar-melt-with-tomato":197,"tuna-and-artichoke-panini":197,"goat-cheese-and-honey-toastie":1613,"cheddar-and-pickle-toastie":1613,"tuna-and-corn-toastie":197,"turkey-burgers-with-cranberry":69,"chili-lime-turkey-burgers-with-avocado":69,"longganisa-style-turkey-burgers":69,"barbecue-turkey-burgers-with-slaw":69,"lamb-burgers-with-mint-yogurt":67,"berbere-beef-burgers":67,"moroccan-lamb-burgers":67,"blueberry-waffles":1637,"buttermilk-waffles-with-berries":1637,"sweet-potato-pancakes-with-walnut":1636,"margherita-pizza-on-naan":1928,"chicken-fajita-tacos":1680,"greek-style-chicken-tacos":1690,"falafel-style-chickpea-wraps":1914,"curry-chickpea-and-potato-wraps":1915,"roasted-vegetable-and-feta-wraps":219,"lentil-and-tahini-wraps":220,"soboro-turkey-and-egg-bowls":1735,"greek-meatball-style-turkey-bowls":284,"beef-kofta-bowls":1533,"arugula-squash-and-cranberry-salad":1755,"corn-tomato-and-avocado-salad":1587,"goat-cheese-and-walnut-salad":423,"beet-and-apple-salad":323,"green-mango-and-tomato-salad-ensalada-style":1961,"pork-chops-with-berry-sauce":1770,"honey-mustard-pork-chops-with-apples":1771,"pork-chops-with-dates":1673,"j-ger-style-pork-with-mushrooms":1739,"pork-chops-with-fennel-and-tomato":1770,"pork-milanese-style":1771,"pork-chops-with-tomatoes-and-feta":1673,"pork-chops-with-corn-and-tomatoes":1739,"cajun-pork-chops-with-peppers":1770,"pork-chops-with-peach-and-mustard-glaze":1739,"pork-chops-with-apple-and-sage":1771,"pork-with-orange-and-cumin-mojo-style":1673,"salt-and-pepper-style-pork-chops":1770,"ginger-pork-with-onions":1771,"tonkatsu-style-pork-chops":1673,"gochujang-pork-chops-with-onions":1739,"pork-with-garlic-and-pepper":1770,"lemongrass-pork-chops":1771,"sweet-ginger-pork":1673,"greek-shrimp-with-tomatoes-and-feta":155,"red-curry-shrimp-and-green-beans":1709,"beef-with-broccoli-and-mushrooms":371,"tofu-with-broccoli-and-peanuts":106,"prik-king-style-green-beans-and-tofu":106,"beef-and-broccoli-filipino-style":371,"teriyaki-beef-and-broccoli":371,"thai-crab-fried-rice":295,"thai-basil-fried-rice-with-shrimp":1871,"garlic-butter-fried-rice":295,"curried-vegetable-and-cashew-fried-rice":353,"lamb-souvlaki":1919,"beef-shish-kebabs":1918,"lamb-shish-kebabs":1918,"garam-masala-lamb-skewers":110,"beef-satay":110,"chicken-and-scallion-yakitori":1923,"steak-yakitori":110,"soy-garlic-beef-and-scallion-skewers":110,"teriyaki-steak-and-pineapple-skewers":109,"jerk-steak-skewers":1918,"anticucho-style-beef-skewers":110,"churrasco-style-garlic-beef-skewers":109,"suya-style-beef-skewers":1919,"spaghetti-and-meatballs":1,"turkey-parmesan-meatballs":0,"beef-and-ricotta-meatballs-with-polenta":6,"keftedes-with-yogurt":5,"lamb-meatballs-with-cumin-and-tomato":2,"chipotle-style-turkey-meatballs":2,"peanut-turkey-meatballs":3,"k-nigsberger-style-meatballs-with-capers":3,"cranberry-turkey-meatballs":5,"mushroom-gravy-meatballs":3,"berbere-lamb-meatballs":2,"moroccan-meatballs-with-tomato-and-couscous":2,"beef-meatballs-with-mustard-cream":3,"ham-pepper-and-onion-frittata":449,"spanish-potato-and-onion-omelet":1886,"zucchini-and-corn-scramble":8,"broccoli-and-ham-scramble":1883,"zucchini-dill-and-feta-scramble":8,"tomato-and-egg-stir-fry":10,"egg-bhurji-with-peas":13,"perico-tomato-and-scallion-eggs":10,"eggplant-and-egg-scramble-torta-style":10,"ham-corn-and-cheddar-scramble":305,"berbere-egg-and-tomato-scramble":11,"callaloo-style-spinach-and-egg-scramble":7,"chocolate-cinnamon-oatmeal":1565,"green-apple-and-spinach-smoothie":1638,"cherry-almond-smoothie":176,"pumpkin-banana-smoothie":1639,"carrot-orange-smoothie":1641,"avocado-and-banana-smoothie":1595,"oat-and-apple-smoothie":363,"banana-nutmeg-smoothie":1638,"banana-date-smoothie":1639,"pineapple-cucumber-smoothie":1641,"avocado-and-coconut-smoothie":1643,"banana-peanut-smoothie":1595,"crab-and-cream-cheese-dip":224,"chickpea-and-herb-dip":1981,"corn-and-cheddar-dip":223,"spicy-white-bean-dip":467,"cranberry-walnut-slaw":1958,"barbecue-style-corn-slaw":1958,"pear-and-celery-slaw":34,"mango-and-cabbage-slaw":33,"quick-spicy-cabbage-slaw":33,"soy-and-vinegar-cabbage-slaw":33,"apple-and-sauerkraut-slaw":34,"cabbage-carrot-and-lemon-slaw":35,"red-cabbage-and-lemon-slaw":33,"tahini-cabbage-slaw":33,"mango-and-pepper-slaw":1606,"vinegar-slaw-carolina-style":33,"cajun-slaw":1958,"orange-and-fennel-slaw":145,"tabbouleh-with-mint":1944,"barley-mushroom-and-kale-salad":123,"quinoa-berry-and-spinach-salad":1750,"quinoa-squash-and-pumpkin-seed-salad":1945,"barley-caprese-salad":1527,"barley-white-bean-and-arugula-salad":125,"quinoa-and-pineapple-salad":1945,"quinoa-and-avocado-salad":1581,"quinoa-corn-and-feta-salad":1750,"barley-and-beet-salad-with-apple":324,"turkey-and-rice-stuffed-peppers":1932,"beef-and-rice-stuffed-zucchini":1932,"lamb-and-rice-stuffed-peppers":1932,"beef-and-cheddar-stuffed-peppers":1932,"creamy-fruit-salad-filipino-style":143,"blueberry-oat-muffins":1994,"berry-and-lemon-muffins":1993,"banana-blueberry-muffins":1994,"apple-walnut-muffins":36,"corn-and-green-chile-muffins":1992,"mango-coconut-muffins":43,"ham-and-swiss-muffins":450,"apple-cinnamon-cookies":455,"ginger-biscuits":2005,"raisin-and-oat-biscuits":2002,"date-and-cinnamon-cookies":53,"cinnamon-and-raisin-cookies":455,"cherry-crumble-streusel-style":137,"cinnamon-walnut-coffee-cake":134,"chocolate-cherry-cake":1603,"chocolate-cinnamon-cake":1555,"date-and-orange-cake":130,"ginger-lemon-tea":147,"banana-lassi":1638,"iced-tea-with-milk-thai-style":1642,"sweet-peach-tea":175,"sweet-tea-with-lemon":176,"peppers-stuffed-with-beef-and-raisins":118,"falafel-style-wraps-with-cabbage":25,"vegetable-gyro-style-wraps":219,"curried-lentil-and-vegetable-wraps":385,"meatballs-in-marinara-with-mozzarella":0,"turkey-and-spinach-meatballs-with-spaghetti":1,"soutzoukakia-cumin-meatballs-in-tomato":2,"lamb-meatballs-with-yogurt-and-mint":5,"meatballs-with-peas-in-tomato-sauce":2,"meatballs-in-mustard-and-onion-gravy":3,"meatballs-with-onion-soup-flavors":0,"meatballs-with-onion-gravy-and-mash":3,"barbecue-turkey-meatballs-with-corn":5,"cheddar-stuffed-style-meatballs":6,"cream-gravy-meatballs":3,"peanut-sauce-meatballs":6,"meatballs-in-cilantro-tomato-sauce":2,"lamb-meatballs-with-olives-and-tomato":2,"bruschetta-with-mozzarella-and-tomato":193,"tomato-basil-and-feta-bruschetta":1901,"menemen-with-peppers-and-onion":11,"egg-bhurji-with-onion-and-tomato":13,"coriander-and-green-pepper-egg-bhurji":11,"tomato-ginger-and-egg-scramble":10,"tomato-onion-and-cilantro-scramble":13,"tomato-and-garlic-scramble-with-paprika":1666,"tomato-onion-and-egg-scramble-west-african-style":10,"tomato-onion-and-egg-scramble-filipino-style":1666,"tomato-basil-and-egg-scramble-with-fish-sauce":10,"tomato-corn-and-egg-scramble":13,"spinach-and-bacon-frittata":450,"ham-onion-and-potato-farmer-s-omelet":1888,"lamb-and-chickpea-stew":75,"kidney-bean-and-tomato-stew-with-ginger":84,"kidney-bean-and-peanut-stew":84,"beef-and-pinto-bean-stew":257,"kidney-bean-and-sausage-stew":2021,"beef-and-bean-stew-with-rosemary":258,"kidney-beans-with-squash":84,"chickpea-potato-and-spinach-curry":1821,"kidney-bean-curry-with-coconut":84,"curried-eggplant-and-chickpeas":1822,"kidney-bean-and-coconut-curry-maharagwe-style":84,"red-curry-eggs-with-eggplant":78,"peanut-butter-oatmeal-chocolate-chip-cookies":2003,"walnut-and-orange-cookies":456,"oatmeal-cinnamon-cookies":53,"date-and-walnut-oat-cookies":456,"blueberry-almond-muffins":1993,"zucchini-and-apple-muffins":36,"peach-and-almond-muffins":39,"banana-coconut-and-nutmeg-muffins-with-raisins":41,"honey-orange-and-walnut-muffins":37,"sweet-potato-and-coconut-muffins":42,"banana-and-cinnamon-muffins":38,"cajun-corn-and-cheddar-muffins":1992,"mango-and-coconut-milk-muffins":43,"chocolate-zucchini-cake":1554,"chocolate-banana-cake":1603,"coffee-chocolate-cake":1554,"apple-and-raisin-cake":131,"chocolate-and-orange-traybake":1603,"light-chocolate-cake":1554,"chocolate-cherry-cake-black-forest-style":1603,"chocolate-and-almond-cake-caprese-style":1672,"orange-and-ginger-cake":130,"sweet-potato-and-coconut-cake":1535,"walnut-and-date-cake":1632,"chocolate-and-coffee-cinnamon-cake":1555,"chocolate-and-pear-cake":1554,"honey-and-vanilla-sponge-castella-style":129,"lemon-and-blueberry-scones":1994,"berry-crumble-bars":133,"coffee-brownies":1603,"apple-cinnamon-blondies":1538,"pumpkin-blondies":135,"cinnamon-brownies":1555,"tahini-brownies":1554,"orange-chocolate-brownies":1603,"cherry-chocolate-brownies":1554,"penne-with-tomato-basil-and-garlic":202,"pasta-with-mushrooms-and-peas":1614,"chicken-and-vegetable-soup-with-thyme":1686,"cabbage-and-potato-soup":435,"pumpkin-soup-with-ginger":92,"mushroom-and-potato-soup":86,"chicken-sotanghon-soup":1686,"corn-soup-with-chicken-suam-na-mais-style":1682,"chicken-and-glass-noodle-soup-mien-ga":1746,"chicken-and-rice-soup-with-tomato":1696,"chickpea-and-vegetable-soup-moroccan-style":1793,"carrot-soup-with-cumin":336,"chicken-and-rice-soup-aguadito":1696,"chicken-gumbo-soup":1696,"chicken-corn-and-potato-chowder":1682,"lentil-and-spinach-soup-with-lemon":1802,"barley-tomato-and-mushroom-soup":252,"chicken-and-vegetable-soup-with-dill":1686,"chicken-and-pumpkin-soup":1746,"cabbage-and-sausage-stew":1507,"potato-and-sausage-stew-riojana-style":438,"shrimp-and-corn-stew-chupe-style":387,"sausage-corn-and-potato-stew":437,"eggplant-zucchini-and-white-bean-stew":83,"pork-with-apples-and-paprika":1739,"pork-chops-with-mushrooms-and-garlic":1770,"pork-steak-with-onions":1771,"pork-chops-with-garlic-and-pepper":1673,"pork-chops-with-mustard-cream":1739,"pork-chops-with-cabbage-and-bacon":1770,"pork-chops-with-onion-gravy":1771,"pork-chops-with-curry-and-apple":1673,"pork-chops-with-cumin-and-corn":1739,"pork-with-pineapple-and-cumin":1770,"creole-mustard-style-pork-chops":1771,"blackened-style-pork-chops":1673,"pork-chops-with-apples-and-onions":1739,"pork-chops-with-creamy-corn":1770,"pork-chops-with-peppers-and-capers":1771,"pork-chops-with-lemon-and-oregano":1673,"pork-chops-with-lime-and-thyme":1739,"shrimp-with-tomatoes-and-garlic":155,"shrimp-with-asparagus-and-fish-sauce":1709,"berbere-salmon-and-sweet-potatoes":149,"salmon-with-okra-and-tomatoes":153,"salmon-with-eggplant-and-tomatoes":153,"shrimp-with-zucchini-and-olives":155,"jerk-shrimp-and-pineapple":1740,"turkey-burgers-with-paprika-and-peppers":69,"turkey-adobo-style-burgers":69,"turkey-burgers-with-lemongrass":69,"turkey-burgers-with-cilantro-and-lime":69,"lamb-and-cumin-burgers-with-tahini":67,"lamb-and-garam-masala-burgers":67,"peanut-butter-and-berry-sandwich":471,"ham-and-tomato-sandwich":1909,"muffuletta-style-sandwich":1657,"cheddar-and-apple-toastie":1613,"tuna-and-pepper-melt":197,"tuna-and-corn-melt":197,"cajun-tuna-melt":197,"potato-masala-toastie":1613,"goat-cheese-and-tomato-toastie":1903,"pinto-bean-and-cheddar-tacos":250,"chicken-ranch-style-tacos":1690,"black-bean-and-corn-tacos":1589,"cajun-chicken-tacos":1680,"pizza-with-zucchini-and-parmesan":425,"pizza-with-olives-capers-and-tomato":228,"tomato-olive-and-feta-flatbread":1645,"ham-and-swiss-flatbread":428,"steak-and-pepper-skewers-with-paprika":1918,"chicken-barbecue-skewers":1923,"steak-and-pineapple-skewers-with-soy":110,"steak-and-mushroom-skewers":109,"chicken-peanut-skewers":1922,"lamb-skewers-with-cumin-and-paprika":110,"beef-skewers-with-berbere":1919,"steak-and-onion-skewers-with-cumin":1919,"cajun-steak-skewers":1919,"steak-tomato-and-onion-skewers":1919,"steak-souvlaki":109,"steak-kebabs-with-cumin-and-tomato":1919,"turkish-style-lamb-and-pepper-kebabs":1918,"steak-tikka-skewers":110,"beef-and-scallion-teriyaki-skewers":109,"gochujang-steak-skewers":110,"soy-sesame-chicken-skewers":1923,"steak-and-potato-skewers":109,"cumin-lamb-skewers-xinjiang-style":110,"turkey-and-sweet-potato-bowls":1533,"pumpkin-walnut-pancakes":1636,"brussels-sprouts-with-mustard":1777,"roasted-zucchini-peppers-and-tomatoes":148,"three-bean-vegetable-chili":2033,"smash-burgers":1832,"spaghetti-with-meat-sauce":1516,"minestrone":1795,"banana-oat-pancakes":140,"baked-apples-with-oats":341,"berry-oat-crisp":342,"flourless-peanut-butter-cookies":50,"gazpacho":337,"fasolada-bean-soup":2145,"pork-schnitzel":1772,"german-potato-soup":2194,"irish-soda-bread":1508,"chicken-and-spanish-rice":1547,"overnight-oatmeal-with-berries":332,"ratatouille-usda-kitchen":307,"roasted-potatoes":243,"shrimp-and-snap-pea-stir-fry":1710,"garlic-shrimp-and-broccoli":1708,"shrimp-with-asparagus-and-mushrooms":1726,"spicy-shrimp-and-cabbage":1710,"thai-cashew-shrimp":1704,"lemongrass-shrimp":1704,"curried-shrimp-and-cauliflower-stir-fry":1710,"jerk-spiced-shrimp-stir-fry":1704,"chicken-and-lentil-dhansak-style-curry":1667,"curry-house-chicken-balti-style":1668,"black-bean-soup":1801,"tomato-and-basil-tortellini-soup":338,"greek-vegetable-and-white-bean-soup":1760,"vegetable-soup-with-pesto-pistou-style":1795,"tomato-egg-soup":430,"beef-and-spinach-noodle-soup":1695,"coconut-curry-noodle-soup-with-chicken":1662,"korean-style-beef-and-radish-soup":1695,"west-african-chicken-and-peanut-soup":2014,"senegalese-style-sweet-potato-and-peanut-soup":85,"filipino-beef-and-corn-soup":1694,"quinoa-and-three-bean-chili":84,"buffalo-chicken-chili":1550,"butternut-squash-and-black-bean-chili":211,"greek-chickpea-stew":408,"moroccan-vegetable-tagine":354,"ghanaian-style-chickpea-and-peanut-stew":407,"berbere-chickpea-stew":408,"spanish-chickpea-and-spinach-stew":407,"brunswick-chicken-stew":1550,"ground-turkey-tacos":1676,"beef-and-potato-tacos":1676,"cheeseburger-tacos":1676,"turkey-bibimbap-style-bowls":1533,"brown-rice-and-pinto-bean-salad":125,"cranberry-walnut-quinoa-salad":1946,"blueberry-quinoa-salad":1750,"pesto-barley-salad":1611,"caprese-couscous-salad":1527,"brazilian-style-rice-and-black-bean-salad":127,"pineapple-and-black-bean-rice-salad":127,"antipasto-salad":1970,"pesto-pasta-with-green-beans-and-potatoes":201,"eggplant-and-tomato-pasta":1728,"shrimp-scampi-style-pasta":1711,"chicken-alfredo-style-pasta":1848,"gluten-free-lemon-shrimp-pasta":1711,"creamy-turkey-and-mushroom-pasta":1848,"cajun-chicken-pasta":1848,"beef-and-pepper-chow-mein-style-noodles":1858,"thai-basil-beef-noodles":1859,"pasta-with-yogurt-and-spiced-beef":1517,"rasta-style-pasta-with-jerk-chicken":1848,"coconut-shrimp-pasta-island-style":1711,"blt-pasta-salad":1721,"asparagus-and-lemon-pasta-salad":205,"chickpea-and-feta-pasta-salad":396,"roasted-pepper-and-arugula-pasta-salad":210,"shrimp-and-dill-pasta-salad":1710,"quinoa-pilaf-with-carrots-and-almonds":1583,"mexican-style-tomato-rice":1874,"turmeric-rice-with-raisins":1876,"red-rice-with-bacon":1874,"creole-tomato-rice":1874,"curried-rice-with-peas-south-african-style":1876,"shrimp-fried-rice":1871,"ginger-mushroom-fried-rice":293,"spinach-and-mushroom-scramble":1634,"western-scramble":306,"spinach-and-feta-scramble":7,"callaloo-style-greens-and-eggs":1634,"ham-potato-and-swiss-frittata":449,"jerk-sweet-potato-and-black-bean-hash":1519,"peaches-and-cream-oatmeal":1594,"cheddar-and-egg-savory-oatmeal":1619,"savory-oatmeal-with-mushrooms-and-parmesan":1619,"spinach-and-parmesan-oatmeal-with-egg":1619,"savory-miso-oatmeal-with-egg":1619,"banana-bread-overnight-oats":333,"mixed-berry-chia-overnight-oats":331,"whole-wheat-pancakes":1893,"cornmeal-pancakes":465,"avocado-berry-smoothie":364,"carrot-and-orange-smoothie":1898,"grape-and-kiwi-smoothie":1895,"pear-and-ginger-smoothie":1644,"cottage-cheese-berry-smoothie":364,"triple-berry-chia-smoothie":364,"mango-lassi":1897,"avocado-and-lime-smoothie":1641,"rainbow-vegetable-wraps":220,"southwest-chicken-wraps":23,"mushroom-swiss-burgers":1832,"barbecue-cheddar-burgers":1832,"blue-cheese-burgers":1831,"pizza-burgers":1832,"jalapeno-cheddar-burgers":1608,"jerk-turkey-burgers-with-pineapple":67,"beef-burgers-with-sauerkraut-and-mustard":1649,"coconut-curry-turkey-meatballs":3,"lamb-kofta-meatballs-with-yogurt":5,"salmon-and-asparagus-sheet-pan":1781,"cod-with-potatoes-and-green-beans":272,"fish-with-tomatoes-and-capers":280,"paprika-chicken-chickpeas-and-peppers":1548,"proven-al-fish-and-vegetables":280,"margherita-naan-pizza":1645,"welsh-rarebit-style-toast":194,"garlic-roasted-potatoes":243,"oven-potato-wedges":243,"greek-lemon-potatoes":444,"roasted-potatoes-with-turmeric-and-cumin":243,"roasted-potatoes-with-bacon-and-onion":444,"roast-potatoes-with-sage-and-onion":243,"paprika-potatoes-bravas-style":444,"sesame-cabbage-slaw":33,"carrot-and-radish-slaw":32,"lentil-and-tomato-side-salad":1588,"cucumber-and-tomato-salad-with-ginger":1961,"apple-cinnamon-muffins":36,"cranberry-orange-muffins":40,"ham-and-cheddar-muffins":450,"strawberry-banana-muffins":42,"apple-crisp":341,"blueberry-crisp":342,"mixed-berry-crisp":342,"strawberry-crisp":342,"almond-flour-berry-crisp":342,"orange-cranberry-pear-crisp":342,"oatmeal-chocolate-chip-cookies":2003,"peanut-butter-chocolate-yogurt-bark":1672,"berry-and-melon-salad":1737,"waldorf-style-fruit-salad":143,"mango-and-melon-salad-with-ginger":1737,"fruit-chaat-style-salad":1966,"salpicon-style-fruit-cup":1967,"slow-cooker-moroccan-spiced-chicken-with-cauliflower-and-chickpeas":1549,"slow-cooker-berbere-chicken-with-green-beans-and-lentils":1667,"slow-cooker-smoky-tomato-and-thyme-chicken-with-green-beans-and-kidney-beans":1550,"slow-cooker-smoky-tomato-and-thyme-lamb-with-plantains-and-kidney-beans":2012,"slow-cooker-jerk-spiced-chicken-with-cabbage-and-black-beans":1550,"slow-cooker-adobo-style-beef-with-cabbage-and-white-beans":1612,"slow-cooker-ginger-and-coconut-chicken-with-green-beans-and-white-beans":1550,"slow-cooker-lemongrass-chicken-with-broccoli-and-white-beans":1550,"slow-cooker-black-pepper-and-lime-chicken-with-green-beans-and-white-beans":1550,"slow-cooker-thai-red-curry-chicken-with-squash-and-chickpeas":1551,"slow-cooker-miso-ginger-chicken-with-broccoli-and-white-beans":1550,"slow-cooker-hoisin-ginger-beef-with-cabbage-and-white-beans":1612,"slow-cooker-tikka-spiced-chicken-with-potatoes-and-chickpeas":1549,"slow-cooker-tikka-spiced-beef-with-sweet-potatoes-and-chickpeas":2012,"slow-cooker-turmeric-and-cumin-chicken-with-cabbage-and-lentils":1668,"slow-cooker-shawarma-spiced-beef-with-eggplant-and-chickpeas":2012,"slow-cooker-shawarma-spiced-chicken-with-sweet-potatoes-and-chickpeas":1668,"slow-cooker-tomato-basil-chicken-with-fennel-and-white-beans":1550,"slow-cooker-tuscan-style-lamb-with-broccoli-and-white-beans":1714,"slow-cooker-smoky-pepper-lamb-with-squash-and-chickpeas":76,"slow-cooker-smoky-paprika-chicken-with-green-beans-and-chickpeas":1667,"slow-cooker-smoky-paprika-beef-with-eggplant-and-chickpeas":2012,"slow-cooker-mustard-paprika-chicken-with-parsnips-and-white-beans":1550,"slow-cooker-paprika-cream-chicken-with-cabbage-and-white-beans":1550,"slow-cooker-worcestershire-and-thyme-chicken-with-leeks-and-white-beans":1549,"slow-cooker-chili-lime-chicken-with-potatoes-and-black-beans":1550,"slow-cooker-green-chile-beef-with-cabbage-and-pinto-beans":75,"slow-cooker-citrus-mojo-chicken-with-plantains-and-black-beans":1550,"slow-cooker-maple-mustard-chicken-with-brussels-sprouts-and-white-beans":1549,"one-pot-olive-and-caper-rice-with-smoked-sausage-and-cauliflower":355,"one-pot-proven-al-herb-rice-with-smoked-sausage-and-potatoes":358,"one-pot-mustard-paprika-rice-with-smoked-sausage-and-parsnips":357,"one-pot-paprika-cream-rice-with-smoked-sausage-and-cabbage":355,"one-pot-worcestershire-and-thyme-rice-with-smoked-sausage-and-leeks":357,"one-pot-barbecue-rice-with-smoked-sausage-and-potatoes":356,"one-pot-chili-lime-rice-with-smoked-sausage-and-cauliflower":355,"one-pot-chimichurri-style-rice-with-smoked-sausage-and-cauliflower":357,"one-pot-maple-mustard-rice-with-smoked-sausage-and-carrots":355,"one-pot-honey-garlic-rice-with-smoked-sausage-and-carrots":357,"berbere-white-fish-foil-packets-with-peppers-and-cabbage":281,"smoky-tomato-and-thyme-white-fish-foil-packets-with-peppers-and-cabbage":280,"jerk-spiced-white-fish-foil-packets-with-peppers-and-pineapple":280,"adobo-style-white-fish-foil-packets-with-spinach-and-cabbage":279,"ginger-and-coconut-white-fish-foil-packets-with-spinach-and-mushrooms":279,"black-pepper-and-lime-white-fish-foil-packets-with-spinach-and-carrots":278,"thai-red-curry-white-fish-foil-packets-with-mushrooms-and-sweet-potatoes":279,"thai-peanut-white-fish-foil-packets-with-peppers-and-cabbage":280,"miso-ginger-white-fish-foil-packets-with-asparagus-and-sweet-potatoes":279,"gochujang-white-fish-foil-packets-with-mushrooms-and-broccoli":278,"black-pepper-and-oyster-sauce-white-fish-foil-packets-with-peppers-and-broccoli":278,"tikka-spiced-white-fish-foil-packets-with-peas-and-sweet-potatoes":272,"turmeric-and-cumin-white-fish-foil-packets-with-peas-and-potatoes":281,"herb-and-turmeric-white-fish-foil-packets-with-tomatoes-and-peas":272,"lemon-oregano-white-fish-foil-packets-with-tomatoes-and-fennel":281,"tomato-and-cinnamon-white-fish-foil-packets-with-zucchini-and-green-beans":279,"tomato-basil-white-fish-foil-packets-with-zucchini-and-mushrooms":279,"smoky-pepper-white-fish-foil-packets-with-peppers-and-zucchini":272,"smoky-paprika-white-fish-foil-packets-with-mushrooms-and-peas":279,"mustard-paprika-white-fish-foil-packets-with-mushrooms-and-carrots":278,"worcestershire-and-thyme-white-fish-foil-packets-with-spinach-and-potatoes":281,"cajun-white-fish-foil-packets-with-peppers-and-green-beans":272,"chili-lime-shrimp-foil-packets-with-corn-and-squash":387,"chili-lime-white-fish-foil-packets-with-zucchini-and-sweet-potatoes":279,"citrus-mojo-white-fish-foil-packets-with-peppers-and-green-beans":280,"chimichurri-style-shrimp-foil-packets-with-corn-and-potatoes":387,"honey-garlic-white-fish-foil-packets-with-asparagus-and-green-beans":279,"lemongrass-steak-noodle-soup-with-broccoli":1807,"thai-red-curry-chicken-noodle-soup-with-broccoli":1662,"thai-peanut-chicken-noodle-soup-with-carrots":2014,"teriyaki-steak-noodle-soup-with-green-beans":1695,"miso-ginger-steak-noodle-soup-with-eggplant":1695,"moroccan-spiced-chickpea-pot-with-carrots-and-sweet-potatoes":354,"moroccan-spiced-chickpea-pot-with-squash-and-tomatoes":1821,"berbere-chickpea-pot-with-carrots-and-potatoes":354,"island-curry-chickpea-pot-with-potatoes-and-squash":1822,"island-curry-chickpea-pot-with-carrots-and-tomatoes":354,"lemongrass-chickpea-pot-with-broccoli-and-cabbage":408,"thai-red-curry-chickpea-pot-with-broccoli-and-snap-peas":1821,"thai-peanut-chickpea-pot-with-broccoli-and-carrots":354,"thai-peanut-chickpea-pot-with-cabbage-and-snap-peas":1822,"gochujang-chickpea-pot-with-carrots-and-sweet-potatoes":354,"tikka-spiced-chickpea-pot-with-cauliflower-and-potatoes":407,"tikka-spiced-chickpea-pot-with-carrots-and-spinach":408,"turmeric-and-cumin-chickpea-pot-with-cabbage-and-potatoes":1822,"shawarma-spiced-chickpea-pot-with-carrots-and-zucchini":1822,"herb-and-turmeric-chickpea-pot-with-carrots-and-potatoes":407,"tomato-basil-chickpea-pot-with-fennel-and-cauliflower":1821,"tuscan-style-chickpea-pot-with-fennel-and-cauliflower":408,"olive-and-caper-chickpea-pot-with-fennel-and-cauliflower":1821,"smoky-pepper-chickpea-pot-with-cauliflower-and-spinach":407,"smoky-paprika-chickpea-pot-with-cauliflower-and-peas":408,"mustard-thyme-chickpea-pot-with-carrots-and-potatoes":354,"mustard-paprika-chickpea-pot-with-potatoes-and-carrots":354,"worcestershire-and-thyme-chickpea-pot-with-leeks-and-parsnips":1821,"chili-lime-kidney-bean-pot-with-cauliflower-and-squash":84,"chimichurri-style-chickpea-pot-with-carrots-and-squash":354,"maple-mustard-chickpea-pot-with-brussels-sprouts-and-carrots":407,"apple-and-sage-chickpea-pot-with-brussels-sprouts-and-sweet-potatoes":408,"tikka-spiced-turkey-and-rice-bake-with-cauliflower":308,"shawarma-spiced-turkey-and-bulgur-bake-with-carrots":309,"herb-and-turmeric-turkey-and-rice-bake-with-carrots":310,"tomato-and-cinnamon-beef-and-bulgur-bake-with-green-beans":311,"tomato-basil-beef-and-rice-bake-with-cauliflower":350,"tuscan-style-turkey-and-rice-bake-with-cauliflower":308,"olive-and-caper-turkey-and-bulgur-bake-with-fennel":309,"smoky-pepper-beef-and-couscous-bake-with-cauliflower":310,"proven-al-herb-beef-and-rice-bake-with-fennel":311,"cajun-beef-and-rice-bake-with-green-beans":350,"barbecue-turkey-and-rice-bake-with-green-beans":308,"buffalo-turkey-and-quinoa-bake-with-carrots":309,"moroccan-spiced-couscous-skillet-with-chicken-and-cauliflower":1547,"west-african-peanut-brown-rice-skillet-with-chicken-and-sweet-potatoes":1546,"adobo-style-quinoa-skillet-with-chicken-and-green-beans":1559,"lemongrass-quinoa-skillet-with-chicken-and-green-beans":1559,"thai-red-curry-quinoa-skillet-with-chicken-and-squash":1547,"thai-peanut-quinoa-skillet-with-chicken-and-broccoli":1559,"teriyaki-quinoa-skillet-with-chicken-and-green-beans":1559,"hoisin-ginger-quinoa-skillet-with-chicken-and-eggplant":1559,"tikka-spiced-quinoa-skillet-with-chicken-and-potatoes":1547,"turmeric-and-cumin-quinoa-skillet-with-chicken-and-cauliflower":1559,"shawarma-spiced-bulgur-skillet-with-chicken-and-sweet-potatoes":1547,"lemon-oregano-couscous-skillet-with-chicken-and-green-beans":291,"tomato-and-cinnamon-bulgur-skillet-with-chicken-and-eggplant":291,"tomato-basil-bulgur-skillet-with-chicken-and-broccoli":288,"olive-and-caper-couscous-skillet-with-chicken-and-fennel":1546,"smoky-pepper-bulgur-skillet-with-chicken-and-eggplant":291,"smoky-pepper-couscous-skillet-with-eggs-and-carrots":159,"smoky-paprika-quinoa-skillet-with-chicken-and-eggplant":1559,"proven-al-herb-quinoa-skillet-with-chicken-and-fennel":1559,"mustard-paprika-bulgur-skillet-with-chicken-and-potatoes":288,"paprika-cream-barley-skillet-with-eggs-and-carrots":123,"worcestershire-and-thyme-bulgur-skillet-with-chicken-and-turnips":291,"barbecue-quinoa-skillet-with-chicken-and-sweet-potatoes":1559,"green-chile-quinoa-skillet-with-chicken-and-squash":1559,"citrus-mojo-quinoa-skillet-with-chicken-and-sweet-potatoes":1546,"chimichurri-style-quinoa-skillet-with-chicken-and-cauliflower":1547,"apple-and-sage-barley-skillet-with-chicken-and-cabbage":288,"buffalo-quinoa-skillet-with-chicken-and-cauliflower":1559,"honey-garlic-quinoa-skillet-with-chicken-and-brussels-sprouts":1547,"eggs-baked-in-gochujang-zucchini-with-cabbage":241,"eggs-baked-in-herb-and-turmeric-peas-with-eggplant":301,"eggs-baked-in-herb-and-turmeric-spinach-with-carrots":303,"eggs-baked-in-mustard-thyme-mushrooms-with-leeks":304,"eggs-baked-in-proven-al-herb-zucchini-with-eggplant":475,"eggs-baked-in-mustard-paprika-mushrooms-with-cabbage":241,"eggs-baked-in-paprika-cream-mushrooms-with-potatoes":301,"eggs-baked-in-worcestershire-and-thyme-peas-with-carrots":303,"smooth-moroccan-spiced-squash-soup":1759,"smooth-berbere-potato-soup":1794,"smooth-jerk-spiced-sweet-potato-soup":91,"smooth-thai-peanut-pepper-soup":339,"smooth-gochujang-sweet-potato-soup":92,"smooth-shawarma-spiced-sweet-potato-soup":91,"smooth-tomato-and-cinnamon-zucchini-soup":252,"smooth-cajun-sweet-potato-soup":92,"smooth-buttermilk-ranch-style-carrot-soup":336,"smooth-maple-mustard-carrot-soup":336,"west-african-peanut-glazed-okra":268,"jerk-spiced-glazed-okra":270,"ginger-and-coconut-glazed-okra":268,"thai-peanut-glazed-sweet-potatoes":231,"gochujang-glazed-sweet-potatoes":232,"hoisin-ginger-glazed-green-beans":474,"black-pepper-and-oyster-sauce-glazed-green-beans":442,"tomato-and-cinnamon-glazed-okra":269,"cajun-glazed-okra":270,"honey-garlic-glazed-green-beans":473,"banana-chocolate-chip-cake":1672,"cranberry-orange-cake":132,"coffee-chocolate-chip-cake":1672,"oatmeal-cake-with-coconut-topping":2007,"ricotta-berry-cake":133,"pear-and-chocolate-cake-italian-style":1598,"irish-apple-cake":131,"fudgy-cocoa-brownies":1672,"walnut-brownies":1575,"peanut-butter-swirl-brownies":1603,"almond-flour-brownies":1598,"classic-blondies":1672,"cranberry-walnut-blondies":132,"pumpkin-chocolate-chip-bars":1555,"banana-oat-bars":1598,"apple-cinnamon-oat-bars":1538,"trail-mix-cookie-bars":1672,"vegan-peanut-butter-bars":1598,"mocha-brownies":1672,"almond-chocolate-bars-torta-caprese-style":1598,"fig-style-date-and-orange-bars":2008,"date-and-walnut-flapjacks":2007,"peanut-coconut-bars":1536,"gingerbread-bars-with-almonds":1656,"moroccan-spiced-egg-salad-with-arugula-and-tomatoes":1539,"berbere-chicken-salad-with-cabbage-and-cucumber":1525,"smoky-tomato-and-thyme-chicken-salad-with-cabbage-and-cucumber":1526,"thai-peanut-chickpea-salad-with-cabbage-and-carrots":1572,"tikka-spiced-chicken-salad-with-arugula-and-tomatoes":144,"tikka-spiced-chickpea-salad-with-cabbage-and-cucumber":1955,"herb-and-turmeric-egg-salad-with-arugula-and-tomatoes":1539,"smoky-pepper-chickpea-salad-with-spinach-and-carrots":1572,"mustard-thyme-chicken-salad-with-green-beans-and-potatoes":1510,"proven-al-herb-chicken-salad-with-green-beans-and-potatoes":1939,"mustard-paprika-chicken-salad-with-green-beans-and-potatoes":144,"worcestershire-and-thyme-chicken-salad-with-green-beans-and-potatoes":1510,"buffalo-chicken-salad-with-cabbage-and-peppers":1525,"cheddar-and-green-onion-bread":1998,"maple-oat-bread":1508,"cherry-almond-bread":1651,"pesto-parmesan-bread":1652,"olive-and-rosemary-bread":1998,"sun-dried-tomato-and-feta-bread":1508,"tomato-basil-and-mozzarella-bread":1651,"leek-style-onion-and-swiss-bread":1652,"feta-dill-and-spinach-bread":1998,"olive-and-feta-bread":1508,"buttermilk-cornmeal-loaf":1651,"jalape-o-cheddar-corn-loaf":1652,"green-chile-and-corn-bread":1998,"cheddar-and-mustard-loaf":1508,"oat-and-honey-soda-bread":1651,"apple-and-cheddar-loaf":1652,"ham-and-onion-bread":1998,"mealie-style-sweet-corn-bread":1508,"olive-and-mint-bread":1651,"olive-and-manchego-style-cheddar-bread":1652,"cheese-and-corn-bread-sopa-paraguaya-style":1998,"jam-bread":1508,"cranberry-orange-scones":41,"apple-cinnamon-scones":36,"mint-iced-tea":402,"golden-turmeric-milk":362,"iced-basil-lime-tea":147,"hot-date-and-cinnamon-milk":360,"moroccan-style-hot-mint-tea":402,"brazilian-style-lime-cooler":401,"melon-milk-cooler":1644,"chocolate-chip-granola":1579,"ginger-spice-granola":1619,"olive-oil-cocoa-almond-granola":1565,"blueberry-lemon-baked-oatmeal":342,"cranberry-orange-baked-oatmeal":342,"vegan-apple-baked-oatmeal":341,"vegan-berry-baked-oatmeal":342,"ricotta-berry-baked-oatmeal":136,"berry-jam-baked-oatmeal":137,"trail-mix-with-cranberries":275,"jerk-spiced-cashews":419,"coconut-ginger-popcorn":1571,"fettuccine-with-chicken-and-mushrooms":1847,"bucatini-style-spaghetti-with-bacon-and-tomato":94,"sun-dried-tomato-chicken-pasta":1848,"drunken-noodles-with-beef":1858,"beef-yakisoba":1859,"shrimp-yakisoba":1711,"turkey-and-mushroom-stroganoff":1517,"shrimp-and-garlic-pasta-gambas-style":1707,"pasta-with-chickpeas-and-rosemary":397,"bun-bo-hue-style-beef-soup":1808,"beef-and-turnip-soup":1695,"tomato-basil-soup":338,"goulash-soup":1695,"caldo-gallego-style-bean-and-greens-soup":406,"senegalese-chicken-and-peanut-soup":2014,"pumpkin-soup-haitian-joumou-style":1625,"locro-style-squash-and-corn-soup":1760,"beef-sinigang":1694,"nilaga-style-beef-and-cabbage-soup":1694,"tomato-rasam-style-soup":339,"loaded-baked-potato-soup":1796,"vegetable-beef-soup":1807,"asparagus-and-potato-soup":1811,"tomato-and-bulgur-soup":339,"brunswick-stew":1668,"three-bean-chili":211,"sweet-potato-and-black-bean-chili":84,"ham-and-tomato-hot-sandwich-bikini-style":1733,"classic-blt-with-avocado":1733,"mushroom-and-swiss-burgers":1832,"green-chile-cheeseburgers":68,"italian-style-beef-burgers-with-mozzarella":1831,"jerk-turkey-burgers-with-mango":67,"beef-burgers-with-sauerkraut":1608,"pimento-cheese-style-burgers":1649,"beef-and-cheddar-burgers-with-worcestershire":1832,"beef-burgers-with-goat-cheese-and-thyme":68,"peach-cornmeal-griddle-cakes":465,"pizza-with-mushrooms-and-thyme":1732,"pepper-and-olive-pizza":229,"beef-tacos-with-cheddar-and-lettuce":1676,"tofu-and-edamame-buddha-bowls":1532,"shirazi-salad":1961,"peach-and-arugula-salad":423,"shrimp-with-peas-and-ginger":1710,"shrimp-with-cashews":1704,"sweet-and-sour-shrimp-thai-style":1708,"shrimp-with-pineapple-and-basil":1710,"honey-sesame-shrimp-and-broccoli":1708,"yangzhou-style-fried-rice":1871,"garlic-fried-rice-sinangag":107,"shrimp-and-pineapple-fried-rice-vietnamese-style":1871,"lamb-meatballs-with-feta":5,"beef-kofta-meatballs-with-tahini":5,"red-curry-turkey-meatballs":3,"turkey-spinach-and-feta-meatballs":5,"bacon-and-avocado-scramble":1883,"molletes-with-beans-and-cheddar":193,"beans-and-cheddar-on-toast":194,"porridge-with-apple-and-raisins":1619,"peanut-butter-and-berry-smoothie":364,"kiwi-and-spinach-smoothie":1895,"grape-and-berry-smoothie":364,"pineapple-coconut-smoothie":1643,"mango-turmeric-smoothie":1898,"ginger-mango-and-orange-smoothie":1897,"refried-bean-and-cheddar-dip":223,"blue-cheese-slaw":1958,"kale-and-carrot-slaw":253,"radish-and-cabbage-slaw":34,"cabbage-and-mint-slaw":1963,"ginger-sesame-slaw":1566,"carrot-and-date-slaw":31,"pineapple-cabbage-slaw":34,"yogurt-slaw":1541,"cheddar-and-apple-slaw":1958,"carrot-and-raisin-slaw-with-cumin":32,"atchara-style-carrot-and-pepper-slaw":1566,"quinoa-cranberry-and-walnut-salad":1946,"quinoa-apple-and-almond-salad":1945,"lentil-and-beet-salad":266,"quinoa-and-peanut-salad":1566,"couscous-cucumber-and-feta-salad":1527,"fruit-with-honey-yogurt":143,"fruit-chaat":1966,"apple-and-raisin-muffins":36,"trail-mix-cookies":457,"orange-and-cinnamon-cookies":51,"miso-and-peanut-butter-cookies":50,"mixed-berry-and-almond-crisp":342,"apple-and-pear-crisp":1744,"mixed-berry-walnut-crisp":136,"pear-and-berry-crumble":137,"apple-and-date-crisp":341,"apple-and-raisin-crumble":1744,"lemon-blueberry-cake":133,"chocolate-peanut-butter-cake":1554,"sweet-potato-walnut-cake":135,"berry-mint-lemonade":402,"berry-lassi":364,"malai-style-turkey-kofta":2,"lamb-kofta-with-coconut":5,"curry-beef-meatballs":3,"cheddar-and-tomato-toast":193,"black-beans-and-cheddar-on-toast":191,"spinach-and-parmesan-scramble":7,"spinach-goat-cheese-and-egg-scramble":1634,"spinach-and-potato-omelet":1886,"eggplant-and-kidney-bean-masala":84,"chole-style-chickpeas-with-okra":1822,"okra-and-tomato-stew-with-chickpeas":1821,"eggplant-and-kidney-bean-curry":1823,"orange-oatmeal-raisin-cookies":2002,"almond-chocolate-chip-cookies":457,"almond-and-cinnamon-cookies-polvoron-style":459,"jam-cookies-with-cinnamon-and-almonds-linzer-style":47,"peanut-butter-and-coconut-cookies":46,"peanut-butter-and-jam-cookies":48,"apple-cinnamon-oat-muffins":36,"cranberry-almond-muffins":1993,"orange-and-cranberry-muffins":1994,"bacon-and-cheddar-muffins":449,"ginger-and-pineapple-muffins":37,"pineapple-and-cream-cheese-muffins":37,"apple-and-vanilla-muffins":36,"raisin-soda-style-bread":1651,"blueberry-coffee-cake":132,"berry-almond-cake":133,"cranberry-orange-snack-cake":132,"lemon-blueberry-traybake":133,"apple-and-lemon-cake":131,"orange-and-cinnamon-cake":134,"cherry-peach-crisp":136,"apple-oat-crisp-with-raisins":341,"pear-cranberry-crisp":342,"berry-crumble-with-orange":137,"apple-and-ginger-crumble":1538,"berry-and-walnut-crisp":342,"apple-and-coconut-crisp":1744,"berry-orange-and-almond-crumble":136,"apple-and-ginger-crumble-with-coconut":341,"cranberry-walnut-scones":1993,"cherry-almond-brownies":1575,"almond-brownies":1575,"walnut-and-coffee-brownies":1575,"meat-sauce-with-bell-peppers":1600,"pasta-with-beef-and-olives":1516,"pancit-with-beef-and-cabbage":1858,"curry-style-noodles-with-beef":1859,"spaghetti-with-berbere-beef-sauce":1600,"spaghetti-with-beef-and-corn":1516,"keema-pasta-with-peas":1600,"pasta-with-yogurt-beef-and-mint":1517,"goulash-american-style":1516,"leek-potato-and-bacon-soup":1812,"parsnip-and-apple-soup":89,"tomato-and-lentil-soup":339,"beef-and-noodle-soup-mami-style":1808,"beef-and-tomato-noodle-soup":1625,"sweet-potato-and-peanut-soup":90,"spicy-black-bean-and-corn-soup":1801,"ham-and-potato-soup":1796,"chickpea-and-sweet-potato-stew":354,"barbecue-style-beef-and-bean-stew":1694,"chicken-and-lentil-stew-dhansak-style":1551,"cajun-shrimp-corn-and-potatoes":387,"tomato-and-cheddar-burgers":1831,"burgers-with-onions-and-swiss":1608,"blue-cheese-beef-burgers":1649,"beef-burgers-with-beets-and-cheddar":1832,"turkey-burgers-with-berbere":67,"cajun-beef-burgers-with-cheddar":68,"ham-cheddar-and-tomato-sandwich":1733,"ham-pepper-and-egg-sandwich":63,"spinach-and-feta-toastie":1904,"beef-and-potato-tacos-picadillo-style":1676,"taco-night-beef-tacos-with-corn":410,"pizza-with-tomatoes-garlic-and-basil":1645,"goat-cheese-tomato-and-thyme-flatbread":1647,"orange-and-sesame-pancakes":1893,"sweet-potato-and-ginger-pancakes":1893,"coconut-and-mango-pancakes":1893,"porridge-with-dates-and-orange":1619,"peanut-butter-and-honey-oatmeal":1619,"roasted-eggplant-and-zucchini-with-basil":1779,"grilled-chicken-salad":1939,"teriyaki-salmon":2227,"caramel-pork-and-eggs":2278,"thai-yellow-curry-with-potatoes":2097,"moroccan-chicken-tagine":1667,"dirty-rice":2186,"chicken-spanish-rice":1547,"mango-shake":1898,"peach-apple-crisp":1538,"very-berry-smoothie":364,"hoisin-pork-and-cabbage":1719,"turkey-and-green-bean-stir-fry":351,"pork-and-asparagus-stir-fry":1789,"ginger-pork-stir-fry-shogayaki-style":1791,"spicy-pork-and-kimchi-stir-fry":1791,"vietnamese-turkey-and-green-beans":351,"filipino-green-beans-and-pork":1788,"honey-garlic-pork-and-broccoli":1789,"sesame-turkey-and-vegetables":351,"chicken-and-spinach-curry":1531,"chicken-korma":1668,"coconut-chicken-curry":1668,"thai-red-curry-chicken":1531,"japanese-style-chicken-curry":1531,"jamaican-style-curry-chicken":1531,"ethiopian-style-chicken-stew":1814,"filipino-style-chicken-curry":1531,"coronation-style-chicken-curry":1813,"beef-and-barley-soup":1695,"egg-noodle-and-turkey-soup":1685,"cauliflower-chowder":1797,"tuscan-white-bean-and-kale-soup":1760,"coconut-sweet-potato-soup":1662,"caribbean-pumpkin-and-black-bean-soup":1801,"eggplant-and-chickpea-stew":83,"thai-peanut-quinoa-salad":1562,"lentil-and-goat-cheese-salad":423,"pear-and-goat-cheese-salad":1539,"turkey-cranberry-salad":144,"buffalo-chicken-salad":1510,"caesar-style-salad-with-chickpea-crunch":1938,"chicken-caesar-style-salad":1525,"thai-chicken-and-cabbage-salad":1526,"vietnamese-chicken-and-cabbage-salad":1526,"chicken-shawarma-salad":1939,"curried-chicken-salad-on-greens":144,"paprika-chicken-and-corn-salad":1942,"gluten-free-pasta-with-turkey-and-spinach":398,"greek-shrimp-and-tomato-pasta":1845,"shrimp-and-vegetable-lo-mein":1855,"coconut-curry-noodles-with-shrimp":1855,"toasted-noodle-style-pasta-with-shrimp":1855,"baked-pasta-with-eggplant":345,"ham-and-pea-pasta-salad":209,"thai-noodle-salad-with-shrimp":1855,"saffron-style-yellow-rice":353,"spanish-rice-with-tomatoes-and-paprika":1875,"garlic-fried-rice-with-sausage-and-egg":356,"jerk-chicken-fried-rice":1547,"bacon-and-brussels-sprout-fried-rice":160,"ham-and-cabbage-hash":368,"coconut-pineapple-oatmeal":1594,"scottish-style-porridge-with-cream-and-honey":1617,"blueberry-lemon-overnight-oats":332,"strawberry-cheesecake-overnight-oats":332,"yogurt-pancakes":1893,"sweet-corn-pancakes":465,"blueberry-oat-smoothie":363,"turmeric-and-mango-smoothie":1897,"strawberry-and-oat-licuado":364,"banana-and-peanut-butter-yogurt-bowl":333,"classic-grilled-cheese":340,"grilled-cheese-with-tomato":340,"apple-cheddar-grilled-cheese":340,"peach-and-cheddar-grilled-cheese":340,"green-chile-grilled-cheese":340,"kimchi-grilled-cheese":1905,"pimento-style-grilled-cheese":340,"ham-and-swiss-sandwich":1659,"buffalo-chicken-wraps":23,"chicken-apple-and-walnut-wraps":23,"chicken-and-rice-burritos":26,"greek-chicken-wraps":313,"thai-peanut-chicken-wraps":23,"sesame-chicken-wraps":23,"curried-chicken-wraps":23,"chicken-pesto-wraps":315,"turkey-burgers-with-cheddar":1608,"turkey-and-apple-burgers":69,"pesto-turkey-burgers":1831,"taco-turkey-burgers":1649,"cajun-turkey-burgers":1831,"kofta-in-curry-sauce":2,"loaded-sweet-potato-and-black-bean-sheet-pan":1519,"maple-glazed-salmon":1878,"pecan-crusted-salmon":1879,"barbecue-salmon":1756,"salmon-with-corn-and-peppers":1878,"miso-baked-salmon":1879,"red-curry-baked-salmon":1879,"gochujang-baked-salmon":1879,"jerk-salmon-with-pineapple":1756,"salmon-with-coriander-and-mint-yogurt":1878,"salmon-with-mustard-and-thyme-crust":1756,"chicken-with-kale-and-white-beans":1665,"ham-and-pineapple-pita-pizza":1927,"zucchini-bread-loaf":1654,"coconut-pineapple-muffins":37,"apple-pecan-crisp":1744,"peach-and-blueberry-crisp":137,"peanut-butter-cookies":51,"date-and-walnut-bars":1632,"chocolate-chip-cookie-bars":1575,"rainbow-fruit-salad":1967,"chili-lime-fruit-cups":143,"slow-cooker-moroccan-spiced-beef-with-sweet-potatoes-and-chickpeas":76,"slow-cooker-west-african-peanut-chicken-with-okra-and-black-beans":2014,"slow-cooker-island-curry-beef-with-squash-and-chickpeas":75,"slow-cooker-adobo-style-chicken-with-green-beans-and-white-beans":2020,"slow-cooker-thai-red-curry-beef-with-sweet-potatoes-and-chickpeas":76,"slow-cooker-teriyaki-chicken-with-green-beans-and-white-beans":2020,"slow-cooker-gochujang-beef-with-broccoli-and-white-beans":1612,"slow-cooker-bulgogi-style-chicken-with-cabbage-and-white-beans":2020,"slow-cooker-hoisin-ginger-chicken-with-eggplant-and-white-beans":2020,"slow-cooker-black-pepper-and-oyster-sauce-chicken-with-cabbage-and-white-beans":2020,"slow-cooker-herb-and-turmeric-chicken-with-squash-and-lentils":1668,"slow-cooker-lemon-oregano-chicken-with-green-beans-and-white-beans":1667,"slow-cooker-olive-and-caper-chicken-with-potatoes-and-white-beans":1667,"slow-cooker-smoky-pepper-chicken-with-carrots-and-chickpeas":1549,"slow-cooker-cajun-chicken-with-celery-and-kidney-beans":1550,"slow-cooker-green-chile-chicken-with-squash-and-pinto-beans":1550,"slow-cooker-honey-garlic-chicken-with-brussels-sprouts-and-white-beans":2020,"one-pot-moroccan-spiced-rice-with-chicken-and-sweet-potatoes":291,"one-pot-west-african-peanut-rice-with-chicken-and-cabbage":1547,"one-pot-jerk-spiced-rice-with-chicken-and-okra":288,"one-pot-island-curry-rice-with-chicken-and-carrots":1531,"one-pot-lemongrass-rice-with-chicken-and-green-beans":291,"one-pot-black-pepper-and-lime-rice-with-chicken-and-eggplant":288,"one-pot-thai-red-curry-rice-with-chicken-and-squash":1547,"one-pot-miso-ginger-rice-with-chicken-and-broccoli":291,"one-pot-gochujang-rice-with-chicken-and-sweet-potatoes":288,"one-pot-bulgogi-style-rice-with-chicken-and-broccoli":1547,"one-pot-turmeric-and-cumin-rice-with-chicken-and-potatoes":1546,"one-pot-shawarma-spiced-rice-with-chicken-and-eggplant":1546,"one-pot-lemon-oregano-rice-with-chicken-and-fennel":1547,"one-pot-tomato-and-cinnamon-rice-with-chicken-and-green-beans":1547,"one-pot-tomato-basil-rice-with-chicken-and-cauliflower":291,"one-pot-smoky-paprika-rice-with-chicken-and-eggplant":1531,"one-pot-proven-al-herb-rice-with-chicken-and-fennel":288,"one-pot-mustard-paprika-rice-with-chicken-and-carrots":1531,"one-pot-paprika-cream-rice-with-chicken-and-green-beans":1547,"one-pot-cajun-rice-with-chicken-and-green-beans":291,"one-pot-barbecue-rice-with-chicken-and-cabbage":288,"one-pot-green-chile-rice-with-chicken-and-cabbage":291,"one-pot-citrus-mojo-rice-with-chicken-and-green-beans":1546,"one-pot-chimichurri-style-rice-with-chicken-and-carrots":1546,"one-pot-buffalo-rice-with-chicken-and-broccoli":288,"ginger-and-coconut-chicken-noodle-soup-with-okra":1684,"black-pepper-and-lime-steak-noodle-soup-with-carrots":1625,"gochujang-steak-noodle-soup-with-carrots":72,"bulgogi-style-steak-noodle-soup-with-carrots":72,"hoisin-ginger-chicken-noodle-soup-with-green-beans":1684,"black-pepper-and-oyster-sauce-chicken-noodle-soup-with-green-beans":1684,"tikka-spiced-chicken-noodle-soup-with-carrots":1685,"turmeric-and-cumin-chicken-noodle-soup-with-cabbage":1684,"adobo-style-white-bean-pot-with-potatoes-and-green-beans":474,"ginger-and-coconut-white-bean-pot-with-squash-and-green-beans":442,"black-pepper-and-lime-chickpea-pot-with-cabbage-and-eggplant":1822,"thai-red-curry-chickpea-pot-with-eggplant-and-squash":407,"miso-ginger-chickpea-pot-with-cabbage-and-eggplant":408,"shawarma-spiced-chickpea-pot-with-cauliflower-and-eggplant":1822,"lemon-oregano-white-bean-pot-with-potatoes-and-green-beans":473,"tomato-and-cinnamon-chickpea-pot-with-eggplant-and-okra":1821,"tomato-and-cinnamon-white-bean-pot-with-okra-and-green-beans":474,"smoky-pepper-chickpea-pot-with-eggplant-and-carrots":354,"smoky-paprika-white-bean-pot-with-green-beans-and-cauliflower":442,"proven-al-herb-white-bean-pot-with-green-beans-and-peppers":473,"paprika-cream-white-bean-pot-with-green-beans-and-peas":474,"barbecue-pinto-bean-pot-with-green-beans-and-zucchini":442,"tomato-and-cinnamon-chickpea-and-pasta-bake-with-eggplant":345,"shawarma-spiced-chickpea-tray-bake-with-sweet-potatoes-and-peppers":231,"berbere-couscous-skillet-with-chicken-and-carrots":1559,"gochujang-quinoa-skillet-with-chicken-and-carrots":1559,"herb-and-turmeric-brown-rice-skillet-with-chicken-and-carrots":1531,"paprika-cream-bulgur-skillet-with-chicken-and-potatoes":1531,"buttermilk-ranch-style-quinoa-skillet-with-chicken-and-green-beans":1559,"eggs-baked-in-moroccan-spiced-zucchini-with-carrots":299,"eggs-baked-in-berbere-spinach-with-cabbage":299,"eggs-baked-in-smoky-tomato-and-thyme-peppers-with-carrots":304,"eggs-baked-in-jerk-spiced-peppers-with-sweet-potatoes":475,"eggs-baked-in-thai-red-curry-peppers-with-eggplant":241,"eggs-baked-in-turmeric-and-cumin-peas-with-cauliflower":299,"eggs-baked-in-shawarma-spiced-tomatoes-with-cauliflower":301,"eggs-baked-in-olive-and-caper-tomatoes-with-eggplant":303,"eggs-baked-in-smoky-paprika-peppers-with-potatoes":304,"eggs-baked-in-chili-lime-corn-with-sweet-potatoes":299,"eggs-baked-in-green-chile-corn-with-potatoes":299,"eggs-baked-in-chimichurri-style-tomatoes-with-potatoes":475,"moroccan-spiced-chicken-breast-pitas-with-tomato-and-cucumber":247,"adobo-style-chicken-breast-soft-tortillas-with-crunchy-cabbage":247,"thai-red-curry-chicken-breast-soft-tortillas-with-cucumber":247,"teriyaki-chicken-breast-soft-tortillas-with-crunchy-cabbage":247,"hoisin-ginger-chicken-breast-soft-tortillas-with-cucumber":23,"tomato-basil-chicken-breast-pitas-with-tomato-and-cucumber":313,"smoky-paprika-chicken-breast-pitas-with-cabbage":247,"citrus-mojo-chicken-breast-soft-tortillas-with-lettuce-and-tomato":315,"chimichurri-style-chicken-breast-soft-tortillas-with-tomato-and-cucumber":313,"smooth-moroccan-spiced-carrot-soup":1793,"smooth-berbere-carrot-soup":91,"smooth-west-african-peanut-sweet-potato-soup":92,"smooth-smoky-tomato-and-thyme-corn-soup":339,"smooth-thai-red-curry-sweet-potato-soup":1662,"smooth-thai-peanut-carrot-soup":336,"smooth-tikka-spiced-cauliflower-soup":1794,"smooth-tikka-spiced-carrot-soup":91,"olive-oil-and-apple-cake":131,"moroccan-spiced-chicken-salad-with-cucumber-and-tomatoes":1510,"jerk-spiced-chicken-salad-with-lettuce-and-corn":1525,"island-curry-chickpea-salad-with-cabbage-and-peppers":1955,"island-curry-chicken-salad-with-lettuce-and-cucumber":1939,"adobo-style-chicken-salad-with-cabbage-and-peppers":1544,"lemongrass-chicken-salad-with-cabbage-and-carrots":1526,"black-pepper-and-lime-chicken-salad-with-cabbage-and-carrots":1526,"thai-red-curry-chicken-salad-with-cabbage-and-carrots":1526,"thai-peanut-chicken-salad-with-cabbage-and-peppers":1544,"miso-ginger-chicken-salad-with-cabbage-and-carrots":1526,"bulgogi-style-chicken-salad-with-cabbage-and-peppers":1544,"hoisin-ginger-chicken-salad-with-snap-peas-and-cucumber":1544,"turmeric-and-cumin-chicken-salad-with-cucumber-and-tomatoes":144,"shawarma-spiced-chicken-salad-with-cucumber-and-tomatoes":1510,"herb-and-turmeric-chicken-salad-with-cucumber-and-tomatoes":1525,"lemon-oregano-egg-salad-with-arugula-and-tomatoes":1611,"tomato-basil-egg-salad-with-arugula-and-tomatoes":1611,"olive-and-caper-chicken-salad-with-cucumber-and-tomatoes":1939,"smoky-pepper-egg-salad-with-arugula-and-tomatoes":1611,"smoky-paprika-chicken-salad-with-cucumber-and-tomatoes":1509,"cajun-chicken-salad-with-lettuce-and-corn":144,"barbecue-chicken-salad-with-lettuce-and-cucumber":1510,"buttermilk-ranch-style-chicken-salad-with-lettuce-and-corn":1525,"chili-lime-chicken-salad-with-lettuce-and-corn":1939,"green-chile-chicken-salad-with-lettuce-and-corn":1509,"citrus-mojo-chicken-salad-with-lettuce-and-corn":144,"chimichurri-style-chicken-salad-with-lettuce-and-corn":1510,"maple-mustard-chicken-salad-with-lettuce-and-corn":1525,"applesauce-oat-bread":1654,"carrot-raisin-bread":1654,"bacon-cheddar-bread":1731,"ham-and-olive-cake-sal-":1731,"walnut-and-goat-cheese-bread":1652,"peach-bread":1654,"tea-style-fruit-loaf":1654,"coconut-bread":1654,"pineapple-bread":1998,"orange-and-almond-bread":1508,"banana-coconut-pudding-che-chuoi-style":1578,"berry-sweet-tea":364,"pumpkin-spice-granola":1557,"seeds-only-granola":1890,"raisin-cinnamon-granola":1557,"tahini-date-granola":1890,"apple-walnut-baked-oatmeal":341,"party-cereal-mix":274,"curry-cereal-mix":276,"pasta-with-cherry-tomatoes-and-mozzarella":1729,"singapore-style-curry-noodles":1707,"shrimp-and-feta-pasta":1845,"cajun-shrimp-alfredo-style-pasta":1845,"khao-soi-style-chicken-noodle-soup":1684,"ribollita-style-bean-and-kale-soup":1760,"potato-and-bacon-soup":1812,"scotch-broth-with-lamb":1695,"cream-of-carrot-soup-with-coriander":92,"barley-and-lamb-soup":1695,"caldo-de-res-style-beef-soup":1625,"beef-barley-soup":1695,"broccoli-cheddar-soup-with-carrots":336,"pumpkin-black-bean-soup":1801,"chickpea-and-eggplant-stew":83,"chicken-vindaloo":1814,"chicken-jalfrezi":1813,"mango-chicken-curry":1668,"green-bean-and-chicken-red-curry":1551,"jamaican-curry-chicken":1813,"cape-malay-style-chicken-curry":1668,"kuku-paka":1668,"ca-ri-ga-chicken-curry":1531,"apple-and-swiss-grilled-cheese":1613,"kimchi-grilled-cheese-with-scallions":1903,"buffalo-turkey-burgers-with-blue-cheese":69,"beef-and-feta-burgers":66,"drop-scones-with-honey":1622,"ham-and-artichoke-pizza":428,"hawaiian-pizza":1927,"buffalo-chicken-wraps-with-celery":23,"teriyaki-chicken-wraps":23,"turkey-and-grape-salad":1939,"greek-village-salad-with-chicken":1935,"caesar-salad-with-chicken":1509,"fattoush-with-chicken":144,"vietnamese-chicken-and-cabbage-salad-goi-ga":1526,"chicken-and-corn-salad-mexican-style":1510,"tandoori-style-chicken-salad":1525,"blackened-style-chicken-salad":1939,"buttermilk-ranch-chicken-salad":1509,"chickpea-and-beet-salad":323,"chicken-with-chickpeas-tomatoes-and-feta":1767,"brown-sugar-salmon":1878,"honey-garlic-salmon":1879,"cranberry-walnut-salmon":1879,"salmon-with-almonds-and-orange":1756,"salmon-with-sweet-chili-style-glaze":1879,"salmon-with-lemongrass-and-ginger":1879,"hoisin-baked-salmon":1878,"teriyaki-baked-salmon":1879,"soy-and-sesame-salmon":1879,"salmon-with-avocado-and-lime":1877,"green-beans-with-pork":1788,"thai-basil-pork":1789,"thai-cabbage-and-pork-stir-fry":1788,"spicy-pork-jeyuk-bokkeum":1791,"pork-and-bean-sprout-stir-fry":1789,"adobong-style-green-beans-with-pork":1788,"ham-and-corn-fried-rice":295,"kofta-curry-with-turkey":2,"lamb-kofta-curry":2,"mango-and-coconut-oatmeal":1619,"porridge-with-honey-and-berries":1617,"peanut-butter-banana-parfait":331,"mixed-berry-banana-smoothie":364,"blueberry-spinach-smoothie":1515,"mango-chile-lime-smoothie":1898,"mango-and-banana-shake":1897,"creamy-red-cabbage-slaw":1958,"peanut-cabbage-slaw":1963,"pickled-carrot-and-cucumber-slaw":32,"warm-bacon-and-cabbage-slaw":1512,"carrot-and-mustard-style-slaw-with-peanuts":31,"tomato-and-cabbage-slaw":1505,"melon-mango-and-lime-fruit-cups":1737,"cranberry-walnut-muffins":37,"bacon-cheddar-and-corn-muffins":1731,"chocolate-chip-walnut-cookies":457,"oatmeal-peanut-butter-cookies":53,"apple-walnut-crisp":1538,"peach-blueberry-crisp":342,"cherry-and-berry-crumble":138,"apple-walnut-cake":131,"walnut-and-cinnamon-yogurt-cake":1656,"chicken-and-tahini-wraps":23,"eggplant-and-chickpea-wraps":25,"chicken-mozzarella-and-tomato-wraps":315,"peanut-chicken-and-sweet-potato-wraps":23,"gochujang-chicken-wraps-with-cucumber":246,"classic-peanut-butter-cookies":2004,"vanilla-walnut-crescents-style-cookies":458,"sesame-and-peanut-butter-cookies":52,"apple-and-berry-muffins":36,"apple-date-and-cinnamon-muffins":36,"tea-and-raisin-loaf":1654,"pineapple-coconut-bread":1535,"mango-bread":1651,"orange-and-yogurt-loaf":1652,"spiced-walnut-and-apple-cake":131,"apple-almond-crisp":1744,"apple-honey-and-walnut-crumble":341,"peanut-and-chocolate-chip-blondies":1575,"pasta-alla-genovese-with-pesto-and-peas":201,"beef-and-pepper-noodles":1858,"bacon-tomato-and-spinach-pasta":1729,"beef-and-vegetable-broth-with-barley":1695,"lentil-and-ham-soup-with-leeks":1563,"cream-of-cauliflower-and-cheddar-soup":1797,"tomato-and-pepper-soup":339,"beef-and-corn-soup-sancocho-de-res":1694,"okra-corn-and-tomato-soup":251,"black-bean-and-pumpkin-soup":1801,"beef-soup-with-corn-and-potato":1694,"salmon-with-peppers-and-olives":1756,"salmon-with-coconut-and-ginger":1878,"salmon-with-lime-and-honey":1879,"salmon-with-oat-crust":1877,"salmon-with-peanut-and-ginger":1756,"salmon-with-cilantro-and-lime":1878,"creole-salmon-with-peppers":1877,"salmon-with-peach-salsa":1756,"salmon-with-pineapple-and-thyme":1878,"maple-mustard-salmon":1877,"orange-glazed-salmon":1879,"pesto-salmon":1756,"cheddar-and-onion-turkey-burgers":69,"spinach-and-swiss-turkey-burgers":69,"turkey-burgers-with-sauerkraut":69,"lamb-burgers-with-mint-and-peas":67,"turkey-burgers-with-sun-dried-tomatoes":69,"turkey-burgers-with-salsa":69,"egg-bacon-and-lettuce-sandwich":1661,"ham-mozzarella-and-basil-sandwich":1657,"mushroom-and-cheddar-grilled-cheese":1904,"egg-and-cheddar-toastie":62,"spiced-egg-and-tomato-toastie":63,"pimento-grilled-cheese":1905,"ham-and-pepper-flatbread":1529,"barbecue-bacon-and-onion-pizza":426,"carrot-cake-style-pancakes":1893,"orange-pancakes-with-honey":140,"orange-and-cinnamon-pancakes":1560,"honey-orange-and-yogurt-pancakes":1622,"almond-and-orange-pancakes":1636,"berry-and-vanilla-oatmeal":1617,"mango-and-berry-oatmeal":1617,"coconut-and-ginger-oatmeal":1594,"mango-coconut-and-nutmeg-oatmeal":1596,"butter-style-chicken-curry":1815,"shakshuka":300,"giniling-ground-beef-hash":2142,"cuban-picadillo":2161,"apple-coffee-cake":1654,"winter-crisp":1538,"thai-basil-beef":351,"thai-pineapple-pork":1787,"moroccan-carrot-and-chickpea-soup":1793,"curried-chickpea-quesadillas":178,"black-bean-and-corn-quinoa-salad":1748,"mango-and-black-bean-rice-salad":127,"kale-and-quinoa-salad":1946,"beet-and-barley-salad":263,"sesame-edamame-quinoa-salad":1562,"chinese-style-chicken-salad":1510,"ginger-dressing-salad":1960,"chopped-cucumber-and-tomato-salad":1940,"green-bean-and-tomato-salad":1940,"watermelon-and-feta-salad":1741,"beef-and-mushroom-ragu":1730,"gnocchi-with-tomato-and-mozzarella":1854,"tortellini-with-pesto-and-tomatoes":201,"cheeseburger-macaroni-skillet":1836,"chili-mac":1836,"greek-lamb-pasta":1836,"taco-pasta":1730,"avocado-and-corn-pasta-salad":1721,"edamame-fried-rice":1870,"gochujang-vegetable-fried-rice":1870,"tortilla-chip-scramble-migas-style":12,"tomato-and-basil-scramble":305,"pesto-scramble":306,"greek-scramble-with-feta-and-olives":12,"corned-style-beef-hash":289,"corned-style-beef-and-potato-filipino-style":289,"pumpkin-spice-oatmeal":1557,"oatmeal-raisin-cookie-style-oatmeal":1890,"applesauce-oatmeal":1557,"almond-butter-and-berry-oatmeal":1624,"oat-milk-berry-oatmeal":1624,"date-and-tahini-oatmeal":1890,"banana-walnut-pancakes":1560,"peanut-butter-pancakes":1892,"oat-milk-banana-pancakes":140,"banana-pancakes-caribbean-style":1622,"orange-and-ricotta-pancakes":1635,"strawberry-banana-smoothie":1896,"raspberry-lemon-smoothie":1896,"mushroom-swiss-melt":340,"pear-blue-cheese-and-walnut-melt":1613,"black-bean-torta-style-melt":1660,"chicken-caesar-style-wraps":218,"turkey-and-cheddar-wraps":218,"turkey-bacon-and-avocado-wraps":218,"barbecue-chicken-wraps":26,"turkey-cranberry-wraps":218,"hoisin-turkey-wraps":218,"jerk-style-chicken-wraps-with-mango":26,"bacon-cheeseburgers":1831,"greek-lamb-burgers":66,"greek-turkey-burgers-with-spinach":66,"honey-mustard-salmon":1881,"roasted-sweet-potatoes-with-chili":232,"oven-sweet-potato-fries":231,"jerk-roasted-sweet-potatoes":232,"pecan-roasted-sweet-potatoes":231,"okra-and-tomatoes":267,"three-bean-salad":125,"beet-and-apple-slaw":324,"cranberry-walnut-loaf":132,"banana-coconut-loaf":1508,"date-and-walnut-loaf":1998,"raisin-and-orange-loaf":1651,"slow-cooker-thai-peanut-chicken-with-carrots-and-chickpeas":1549,"slow-cooker-gochujang-chicken-with-carrots-and-white-beans":1549,"slow-cooker-tomato-and-cinnamon-lamb-with-potatoes-and-chickpeas":74,"slow-cooker-mustard-thyme-chicken-with-carrots-and-white-beans":1549,"slow-cooker-proven-al-herb-lamb-with-potatoes-and-white-beans":74,"slow-cooker-barbecue-lamb-with-potatoes-and-pinto-beans":74,"one-pot-smoky-tomato-and-thyme-rice-with-chicken-and-plantains":1546,"one-pot-tikka-spiced-rice-with-chicken-and-sweet-potatoes":291,"smoky-tomato-and-thyme-kidney-bean-pot-with-carrots-and-green-beans":1724,"smoky-tomato-and-thyme-black-bean-pot-with-green-beans-and-cabbage":211,"cajun-black-bean-pot-with-celery-and-green-beans":211,"cajun-kidney-bean-pot-with-green-beans-and-tomatoes":84,"barbecue-black-bean-pot-with-cabbage-and-green-beans":211,"citrus-mojo-kidney-bean-pot-with-plantains-and-green-beans":84,"citrus-mojo-black-bean-pot-with-green-beans-and-tomatoes":211,"grilled-citrus-mojo-chicken-with-black-beans-and-peppers":1518,"shawarma-spiced-beef-and-rice-bake-with-eggplant":344,"herb-and-turmeric-beef-and-bulgur-bake-with-eggplant":343,"tomato-basil-white-bean-and-pasta-bake-with-eggplant":1728,"olive-and-caper-beef-and-quinoa-bake-with-eggplant":344,"chili-lime-turkey-and-rice-bake-with-sweet-potatoes":310,"maple-mustard-turkey-and-brown-rice-bake-with-sweet-potatoes":311,"bulgogi-style-quinoa-skillet-with-chicken-and-carrots":1559,"eggs-baked-in-berbere-tomatoes-with-carrots":299,"eggs-baked-in-island-curry-peppers-with-potatoes":241,"eggs-baked-in-tikka-spiced-peppers-with-cauliflower":301,"eggs-baked-in-turmeric-and-cumin-tomatoes-with-cabbage":303,"eggs-baked-in-citrus-mojo-peppers-with-sweet-potatoes":304,"island-curry-chicken-breast-naan-with-lettuce-and-tomato":365,"black-pepper-and-lime-chicken-breast-rolls-with-crunchy-cabbage":365,"thai-peanut-chicken-breast-rolls-with-cucumber":365,"bulgogi-style-chicken-breast-rolls-with-crunchy-cabbage":365,"black-pepper-and-oyster-sauce-chicken-breast-rolls-with-cucumber":365,"buffalo-chicken-breast-rolls-with-cabbage":365,"teriyaki-chicken-salad-with-cabbage-and-carrots":1526,"gochujang-chicken-salad-with-cabbage-and-carrots":1526,"black-pepper-and-oyster-sauce-chicken-salad-with-cabbage-and-carrots":1526,"lemon-oregano-chicken-salad-with-cucumber-and-tomatoes":1937,"tomato-basil-chicken-salad-with-cucumber-and-tomatoes":1937,"smoky-pepper-chicken-salad-with-cucumber-and-tomatoes":144,"honey-garlic-chicken-salad-with-lettuce-and-corn":1544,"pear-walnut-bread":1654,"cranberry-orange-bread":132,"strawberry-style-berry-yogurt-bread":132,"sticky-date-and-walnut-tea-loaf":1652,"spiced-honey-bread":1651,"date-and-sesame-bread":1651,"iced-milk-tea-thai-style":1641,"iced-milk-tea-hong-kong-style":1641,"iced-frothy-coffee-freddo-style":1640,"honey-peanut-cereal-mix":277,"lamb-ragu-pasta":1836,"rigatoni-with-beef-and-mushrooms":1730,"pancit-canton-with-shrimp":393,"turkey-taco-spaghetti":1730,"chicken-saag":1815,"persian-style-turmeric-chicken":1751,"grilled-cheese-with-roasted-peppers":1903,"spinach-and-feta-grilled-cheese":1904,"ham-and-mozzarella-panini":1912,"bacon-cheeseburgers-with-pickles":1650,"barbecue-bacon-burgers":1650,"breakfast-burgers":1650,"turkey-burgers-with-feta-and-olives":66,"orange-ricotta-pancakes":1635,"coconut-banana-pancakes":1892,"spiced-banana-pancakes-with-coconut":1560,"yogurt-pancakes-with-honey-and-walnuts":1893,"chicken-caesar-style-wraps-with-bacon":218,"barbecue-chicken-and-corn-wraps":26,"hoisin-turkey-wraps-with-cucumber":218,"turkey-pesto-and-mozzarella-wraps":313,"berbere-chicken-wraps":24,"cajun-chicken-and-slaw-wraps":24,"coronation-turkey-wraps":218,"thai-peanut-chicken-salad":1526,"edamame-cabbage-and-carrot-salad-with-ginger":1532,"chinese-chicken-salad":1526,"cumin-chicken-with-carrots-and-chickpeas":1548,"salmon-with-leeks-and-mustard-cream":1757,"salmon-with-tomatoes-and-basil":153,"turkey-cabbage-and-carrot-stir-fry":1533,"vegetable-egg-fried-rice":161,"cajun-shrimp-and-sausage-fried-rice":359,"peanut-and-cabbage-fried-rice":1870,"tomato-and-feta-scramble-strapatsada-style":305,"menemen-with-feta":11,"apple-cranberry-oatmeal":1557,"oatmeal-with-peaches-and-cinnamon":1594,"cherry-and-cinnamon-oatmeal":1890,"banana-and-coconut-parfait":333,"banana-and-peanut-yogurt-bowl":331,"mango-berry-smoothie":364,"mango-coconut-smoothie":1643,"quinoa-greek-salad":1935,"quinoa-black-bean-and-corn-salad":1748,"rice-black-bean-and-mango-salad":127,"chocolate-berry-cake":1598,"iced-coffee-with-vanilla":1640,"turkey-and-coleslaw-wraps":218,"turkey-cucumber-and-cream-cheese-wraps":218,"chicken-and-ranch-style-yogurt-wraps":218,"jerk-chicken-and-cabbage-wraps":26,"menemen-with-mozzarella":306,"tomato-mint-and-feta-scramble":12,"walnut-chocolate-chunk-oatmeal-cookies":2003,"classic-banana-bread":1508,"zucchini-walnut-bread":1998,"apple-cinnamon-bread":1654,"carrot-walnut-bread":1654,"ginger-loaf":1654,"sweet-potato-and-ginger-loaf":135,"apple-raisin-and-spice-loaf":1654,"spiced-honey-loaf":1651,"spiced-carrot-and-coconut-loaf":1654,"coconut-and-banana-pudding-with-peanuts":1578,"beef-ragu-with-carrots":1600,"pasta-with-beef-cinnamon-and-tomato-makaronia-me-kima":1836,"pancit-with-shrimp-and-green-beans":393,"beef-and-bean-sprout-noodles":1859,"cajun-beef-and-pepper-pasta":1837,"chipotle-style-beef-pasta":1838,"beef-and-cheddar-skillet-pasta":1516,"tomato-soup-with-rice":251,"tomato-and-bulgur-soup-with-feta":1692,"salmon-with-tomatoes-capers-and-basil":153,"dijon-and-herb-salmon":1881,"bacon-burgers-with-peach":1650,"ham-and-leek-toastie":1905,"black-bean-and-cheddar-melt":340,"pizza-with-spinach-and-mushrooms":1732,"ham-corn-and-olive-pizza":1930,"banana-nutmeg-pancakes":1622,"orange-and-cinnamon-oatmeal":1557,"porridge-with-pear-and-cinnamon":1890,"sheet-pan-chicken-and-vegetables":2176,"cheese-quesadillas":179,"baked-salmon-with-lemon":2150,"kimchi-fried-rice":108,"chicken-tikka-masala":1751,"chicken-stew":1549,"fresh-tomato-salsa":317,"pasta-bolognese":398,"pear-quesadillas":380,"tasty-chicken-and-veggie-packets":1548,"sweet-potato-and-black-bean-soup":1795,"chicken-stew-with-root-vegetables":1549,"chicken-with-mustard-and-leeks":2016,"chicken-cacciatore":1667,"chicken-tinga-style-stew":2016,"chicken-with-olives-and-lemon":1667,"trinidad-style-stew-chicken":2016,"dominican-style-braised-chicken":1667,"colombian-style-chicken-stew":1551,"chicken-paprika-stew":2016,"chicken-and-leek-stew":1727,"breakfast-quesadillas":381,"bacon-and-egg-quesadillas":326,"caprese-quesadillas":326,"ham-and-apple-quesadillas":382,"broccoli-cheddar-quesadillas":383,"pear-and-blue-cheese-quesadillas":178,"ham-and-swiss-quesadillas":179,"kimchi-quesadillas":380,"greek-quinoa-salad":1935,"cobb-salad":100,"chef-salad":100,"barbecue-chicken-salad":1951,"panzanella-bread-salad":1940,"southwest-chicken-salad":1951,"kachumber-salad":1940,"avocado-corn-and-tomato-salad":1587,"turkey-bolognese":398,"gnocchi-with-spinach-and-mushrooms":1506,"dan-dan-style-noodles-with-turkey":207,"gochujang-beef-noodles":207,"lemongrass-turkey-noodles":207,"italian-pasta-salad":1849,"greek-pasta-salad":1849,"ham-and-egg-fried-rice":1725,"thai-basil-fried-rice-with-chicken":292,"java-style-yellow-fried-rice":353,"curried-fried-rice-with-peas-and-cashews":159,"leftover-turkey-fried-rice":297,"bacon-tomato-and-cheddar-scramble":305,"cottage-cheese-pancakes":1604,"ricotta-and-berry-bowl":332,"spinach-and-goat-cheese-melt":1911,"spinach-and-feta-melt":1613,"honey-mustard-chicken-and-potatoes":1552,"chicken-sweet-potato-and-broccoli-sheet-pan":240,"barbecue-chicken-and-corn-sheet-pan":1534,"rosemary-chicken-and-root-vegetables":1665,"cranberry-chicken-with-squash":1534,"chicken-with-fennel-and-potatoes":1665,"balsamic-style-chicken-and-vegetables":1534,"greek-chicken-and-potatoes":1553,"sheet-pan-chicken-fajitas":240,"shawarma-chicken-and-cauliflower":1665,"tandoori-style-chicken-and-vegetables":1534,"gochujang-chicken-and-sweet-potatoes":240,"red-curry-chicken-and-squash":1665,"jerk-chicken-pineapple-and-sweet-potato":1534,"cajun-chicken-and-okra":1665,"berbere-chicken-and-carrots":1549,"peri-peri-style-chicken-and-potatoes":1552,"mustard-chicken-and-carrots-french-style":1549,"thyme-chicken-with-turnips-and-parsnips":1548,"blackened-chicken-and-okra-with-corn":1553,"pecan-chicken-with-green-beans":1534,"chimichurri-chicken-and-potatoes":1552,"lemongrass-chicken-and-carrots":1549,"dill-yogurt-salmon":1881,"pesto-baked-salmon":1877,"salmon-with-cucumber-yogurt":1881,"corn-salsa":249,"strawberry-salsa":319,"mango-salsa":317,"pineapple-salsa":321,"kiwi-salsa":317,"banana-bread-loaf":1508,"pumpkin-bread-loaf":135,"lemon-yogurt-loaf":1653,"pecan-sweet-potato-loaf":1652,"watermelon-cucumber-and-feta-cups":1741,"slow-cooker-moroccan-spiced-chicken-with-carrots-and-squash":1551,"slow-cooker-berbere-chicken-with-potatoes-and-cabbage":1667,"slow-cooker-smoky-tomato-and-thyme-chicken-with-carrots-and-cabbage":1727,"slow-cooker-jerk-spiced-chicken-with-sweet-potatoes-and-plantains":2016,"slow-cooker-island-curry-chicken-with-potatoes-and-carrots":1727,"slow-cooker-ginger-and-coconut-chicken-with-eggplant-and-squash":1551,"slow-cooker-lemongrass-chicken-with-carrots-and-cabbage":1727,"slow-cooker-black-pepper-and-lime-chicken-with-eggplant-and-carrots":1549,"slow-cooker-thai-red-curry-chicken-with-broccoli-and-eggplant":1681,"slow-cooker-miso-ginger-chicken-with-eggplant-and-sweet-potatoes":1668,"slow-cooker-tikka-spiced-chicken-with-carrots-and-cauliflower":1727,"slow-cooker-turmeric-and-cumin-chicken-with-cauliflower-and-potatoes":1668,"slow-cooker-shawarma-spiced-chicken-with-cauliflower-and-carrots":1668,"slow-cooker-herb-and-turmeric-chicken-with-potatoes-and-eggplant":1668,"slow-cooker-lemon-oregano-chicken-with-eggplant-and-potatoes":1681,"slow-cooker-tomato-and-cinnamon-chicken-with-eggplant-and-green-beans":2016,"slow-cooker-tomato-basil-chicken-with-eggplant-and-cauliflower":1551,"slow-cooker-tuscan-style-chicken-with-potatoes-and-cauliflower":2016,"slow-cooker-smoky-pepper-chicken-with-eggplant-and-cauliflower":1667,"slow-cooker-smoky-paprika-chicken-with-cauliflower-and-potatoes":1667,"slow-cooker-mustard-thyme-chicken-with-leeks-and-potatoes":1681,"slow-cooker-proven-al-herb-chicken-with-eggplant-and-green-beans":1667,"slow-cooker-paprika-cream-chicken-with-green-beans-and-potatoes":1551,"slow-cooker-worcestershire-and-thyme-chicken-with-parsnips-and-potatoes":2016,"slow-cooker-cajun-chicken-with-okra-and-green-beans":1667,"slow-cooker-barbecue-chicken-with-sweet-potatoes-and-green-beans":1681,"slow-cooker-buttermilk-ranch-style-chicken-with-potatoes-and-broccoli":1667,"slow-cooker-buttermilk-ranch-style-chicken-with-broccoli-and-potatoes":1667,"slow-cooker-chili-lime-chicken-with-squash-and-sweet-potatoes":1551,"slow-cooker-green-chile-chicken-with-cauliflower-and-potatoes":2016,"slow-cooker-citrus-mojo-chicken-with-sweet-potatoes-and-green-beans":1681,"slow-cooker-chimichurri-style-chicken-with-potatoes-and-squash":1746,"slow-cooker-maple-mustard-chicken-with-sweet-potatoes-and-carrots":1549,"slow-cooker-apple-and-sage-chicken-with-squash-and-sweet-potatoes":1551,"slow-cooker-apple-and-sage-chicken-with-sweet-potatoes-and-squash":1551,"slow-cooker-buffalo-chicken-with-cauliflower-and-carrots":1727,"moroccan-spiced-chicken-breast-foil-packets-with-peppers-and-tomatoes":240,"berbere-chicken-breast-foil-packets-with-spinach-and-potatoes":1553,"west-african-peanut-chicken-breast-foil-packets-with-spinach-and-cabbage":1534,"smoky-tomato-and-thyme-chicken-breast-foil-packets-with-tomatoes-and-carrots":1548,"jerk-spiced-chicken-breast-foil-packets-with-corn-and-sweet-potatoes":1665,"island-curry-chicken-breast-foil-packets-with-spinach-and-tomatoes":1534,"ginger-and-coconut-chicken-breast-foil-packets-with-peppers-and-squash":240,"lemongrass-chicken-breast-foil-packets-with-peppers-and-green-beans":1548,"black-pepper-and-lime-chicken-breast-foil-packets-with-bean-sprouts-and-mushrooms":1665,"miso-ginger-chicken-breast-foil-packets-with-mushrooms-and-spinach":1534,"turmeric-and-cumin-chicken-breast-foil-packets-with-spinach-and-peas":1534,"shawarma-spiced-chicken-breast-foil-packets-with-peppers-and-sweet-potatoes":240,"herb-and-turmeric-chicken-breast-foil-packets-with-peas-and-potatoes":1552,"tomato-and-cinnamon-chicken-breast-foil-packets-with-peppers-and-potatoes":1553,"tomato-basil-chicken-breast-foil-packets-with-peppers-and-zucchini":1548,"olive-and-caper-chicken-breast-foil-packets-with-tomatoes-and-artichokes":1665,"smoky-pepper-chicken-breast-foil-packets-with-spinach-and-peppers":1534,"proven-al-herb-chicken-breast-foil-packets-with-tomatoes-and-potatoes":1552,"mustard-paprika-chicken-breast-foil-packets-with-peas-and-cabbage":1553,"worcestershire-and-thyme-chicken-breast-foil-packets-with-peas-and-parsnips":1665,"cajun-chicken-breast-foil-packets-with-tomatoes-and-peppers":240,"barbecue-chicken-breast-foil-packets-with-peppers-and-potatoes":1552,"citrus-mojo-chicken-breast-foil-packets-with-tomatoes-and-sweet-potatoes":1553,"chimichurri-style-chicken-breast-foil-packets-with-peppers-and-corn":1548,"maple-mustard-chicken-breast-foil-packets-with-mushrooms-and-carrots":1548,"apple-and-sage-chicken-breast-foil-packets-with-mushrooms-and-sweet-potatoes":1665,"buffalo-chicken-breast-foil-packets-with-spinach-and-corn":1534,"adobo-style-chickpea-pot-with-green-beans-and-carrots":407,"tomato-and-cinnamon-chickpea-pot-with-green-beans-and-spinach":408,"smoky-paprika-chickpea-pot-with-potatoes-and-green-beans":473,"proven-al-herb-chickpea-pot-with-fennel-and-green-beans":474,"paprika-cream-chickpea-pot-with-carrots-and-green-beans":442,"moroccan-spiced-chicken-tray-bake-with-cauliflower-and-peppers":240,"smoky-tomato-and-thyme-chicken-tray-bake-with-cabbage-and-peppers":1552,"island-curry-chicken-tray-bake-with-carrots-and-peppers":1548,"lemongrass-chicken-tray-bake-with-broccoli-and-mushrooms":240,"thai-red-curry-chicken-tray-bake-with-broccoli-and-peppers":240,"miso-ginger-chicken-tray-bake-with-eggplant-and-mushrooms":1553,"shawarma-spiced-chicken-tray-bake-with-eggplant-and-zucchini":1520,"lemon-oregano-chicken-tray-bake-with-eggplant-and-zucchini":1665,"tomato-basil-chicken-tray-bake-with-cauliflower-and-zucchini":1552,"proven-al-herb-chicken-tray-bake-with-green-beans-and-zucchini":1665,"barbecue-chicken-tray-bake-with-green-beans-and-corn":1553,"chili-lime-chicken-tray-bake-with-cauliflower-and-zucchini":1520,"chimichurri-style-chicken-tray-bake-with-carrots-and-corn":1548,"eggs-baked-in-lemon-oregano-zucchini-with-potatoes":298,"eggs-baked-in-tomato-and-cinnamon-zucchini-with-eggplant":298,"eggs-baked-in-tomato-basil-zucchini-with-eggplant":298,"eggs-baked-in-tuscan-style-spinach-with-potatoes":475,"eggs-baked-in-buttermilk-ranch-style-corn-with-potatoes":298,"jerk-spiced-chicken-breast-naan-with-cabbage":26,"tikka-spiced-chicken-breast-naan-with-cabbage":24,"cajun-chicken-breast-rolls-with-lettuce-and-tomato":24,"barbecue-chicken-breast-rolls-with-cabbage":26,"green-chile-chicken-breast-soft-tortillas-with-cabbage":1680,"smooth-tomato-basil-fennel-soup":1692,"buffalo-chickpea-salad-with-lettuce-and-cucumber":1954,"peanut-butter-banana-bread":1508,"vegan-pumpkin-bread":1998,"sweet-potato-pecan-style-bread":1654,"banana-peanut-bread":1997,"coconut-banana-bread":1508,"pumpkin-spice-latte":1640,"peanut-butter-granola":1891,"cranberry-orange-granola":1891,"spaghetti-with-turkey-bolognese":398,"dan-dan-style-noodles":207,"cumin-lamb-noodles":207,"jollof-style-chicken-stew":1668,"doro-wat-style-chicken":1667,"chicken-tagine-with-olives-and-lemon":1681,"trinidad-stew-chicken":2016,"afritada":1549,"caramel-style-chicken-with-ginger":1668,"chicken-with-almonds-pepitoria-style":1681,"chicken-chilindr-n":2016,"chicken-fricassee-german-style":1667,"chicken-sauce-piquante":1727,"seco-de-pollo":1549,"aji-de-gallina-style-chicken":1668,"tinga-de-pollo":1551,"chicken-kapama":2016,"fesenjan-style-chicken":1681,"chicken-with-peaches":1681,"blanquette-style-chicken":1727,"chicken-basquaise":1549,"peperonata-with-chicken":1668,"cream-stew":1727,"grilled-ham-and-swiss-with-mustard":1660,"italian-deli-sandwich":1657,"chicken-gyro-style-wraps":24,"chicken-and-hummus-style-bowls":288,"lentil-and-beet-salad-with-feta":265,"artichoke-and-white-bean-salad":125,"melon-feta-and-mint-salad":1741,"buffalo-chicken-and-cauliflower-sheet-pan":1552,"dill-and-garlic-chicken-with-potatoes":1553,"garlic-parmesan-chicken-and-broccoli":240,"lemon-pepper-chicken-and-asparagus":1520,"italian-chicken-and-potatoes":1665,"greek-chicken-lemon-and-potatoes":1552,"hoisin-chicken-and-green-beans":1534,"jerk-chicken-plantains-and-peppers":1548,"paprika-chicken-and-potatoes":1553,"chicken-with-herbs-and-root-vegetables":1520,"berbere-chicken-and-squash":1534,"walnut-chicken-and-green-beans":1665,"lemon-butter-salmon":1877,"garlic-parmesan-salmon":1877,"salmon-with-artichokes-and-lemon":1877,"salmon-with-feta-and-dill":1881,"salmon-with-walnuts-and-herbs":1877,"salmon-with-ginger-and-turmeric":1881,"cajun-salmon-with-lemon":1877,"salmon-with-peas-and-dill":1881,"salmon-with-mustard-and-dill":1881,"thai-chicken-and-tomato-fried-rice":292,"chicken-ketchup-fried-rice-omurice-style":297,"egg-masala-fried-rice":1873,"bacon-and-egg-fried-rice":1725,"teriyaki-chicken-and-pineapple-fried-rice":292,"peanut-butter-and-apple-oatmeal":1586,"blueberry-coconut-oatmeal":1630,"green-tea-and-banana-smoothie":1641,"milky-tea-with-honey":1640,"ham-and-pineapple-quesadillas":381,"zucchini-tomato-and-feta-scramble":306,"banana-blueberry-bread":132,"sweet-potato-bread":1654,"buttermilk-lemon-bread":1653,"pumpkin-and-ginger-bread":134,"date-and-orange-loaf":134,"lemon-and-olive-oil-loaf":1653,"spiced-honey-and-orange-loaf-pain-d-pices-style":1651,"apple-and-cherry-crumble":1744,"zucchini-tomato-and-basil-pasta":1835,"turkey-and-herb-noodles":208,"turkey-basil-noodles":207,"minced-beef-noodles-zhajiang-style":208,"spicy-sesame-noodles-with-turkey":207,"noodles-with-ground-beef-and-cabbage":208,"chickpea-and-tomato-soup-with-cumin":252,"zucchini-tomato-and-basil-soup":1760,"white-bean-tomato-and-kale-soup":1760,"chicken-and-vegetable-stew-with-dill":1549,"chicken-stew-with-bacon-and-potatoes":1727,"chicken-barley-and-leek-stew":1549,"chicken-and-potato-stew":1551,"chicken-and-squash-in-coconut":1551,"chicken-and-lemongrass-stew":1727,"chicken-and-corn-stew":2016,"chicken-creole":1668,"chicken-and-vegetable-stew-with-corn":1549,"smothered-chicken-and-onions":2016,"chicken-with-tomatoes-and-olives":1667,"chicken-fricassee-cuban-style":1667,"chicken-and-hominy-style-corn-stew":1681,"chicken-with-potatoes-and-paprika":1552,"chicken-with-leeks-and-potatoes":1553,"peri-peri-style-chicken-and-peppers":240,"chicken-with-carrots-and-olives":1548,"chicken-with-corn-and-peppers":240,"cajun-chicken-and-sweet-potatoes":1520,"chicken-with-artichokes-and-potatoes":1552,"chicken-with-zucchini-and-feta":1534,"jerk-chicken-and-sweet-potatoes":1665,"chicken-with-sweet-potatoes-and-lime":1553,"salmon-with-tahini-and-herbs":1877,"ham-pineapple-and-pepper-pizza":1529,"mustard-roasted-potatoes-and-carrots":243,"miso-roasted-sweet-potatoes":232,"classic-roast-chicken":2025,"spicy-korean-chicken-stew":2256,"chicken-adobo":2020,"west-african-peanut-stew":2014,"fish-with-spinach":1671,"red-bean-quesadilla":177,"italian-lentil-and-tomato-soup":251,"brown-stew-chicken":2020,"korean-braised-chicken-with-sweet-potato":2020,"braised-chicken-and-mushrooms":2020,"filipino-chicken-and-tomato-stew":1727,"spinach-and-mushroom-quesadillas":382,"black-bean-and-corn-quesadillas":250,"sweet-potato-and-black-bean-quesadillas":250,"zucchini-and-corn-quesadillas":383,"refried-bean-quesadillas":177,"cauliflower-quesadillas":178,"spinach-and-feta-quesadillas":179,"jerk-chicken-bowls":1570,"paprika-chicken-and-chickpea-bowls":1518,"greek-chicken-salad":1970,"turkey-and-zucchini-pasta-bake":350,"barbecue-beef-pasta-bake":308,"taco-pasta-bake":309,"greek-pasta-bake-with-lamb":310,"bacon-ranch-style-pasta-salad":1721,"caprese-pasta-salad":1722,"vietnamese-style-tomato-fried-rice":297,"pear-and-ginger-oatmeal":1620,"mango-cashew-oatmeal":1620,"blueberry-pancakes":1604,"chicken-shawarma-style-wraps":24,"soy-ginger-chicken-and-green-beans":1545,"adobo-style-chicken-and-potatoes":1545,"lemon-garlic-baked-cod":1880,"crispy-breadcrumb-cod":1882,"baked-fish-with-creamed-style-spinach":1671,"parmesan-crusted-fish":1880,"baked-fish-with-tomatoes-and-olives":1738,"fish-with-artichokes-and-capers":1671,"greek-baked-fish-with-feta":1738,"chili-lime-baked-fish":1738,"baked-fish-with-salsa":1738,"soy-ginger-cod":1882,"coconut-lime-fish":1738,"mustard-and-turmeric-fish":1880,"fish-with-peppers-and-onions-escovitch-style":280,"cajun-baked-fish":1671,"fish-with-tahini-sauce":1671,"baked-fish-with-peppers-and-paprika":1671,"fish-with-fennel-and-tomato":1882,"moroccan-style-baked-fish":1880,"fish-with-avocado-and-lime-salsa":1738,"bacon-corn-and-tomato-flatbread":1528,"gochujang-roasted-sweet-potatoes":231,"pinto-bean-and-tomato-salad":125,"white-bean-salad":125,"peach-salsa":322,"slow-cooker-west-african-peanut-chicken-with-cabbage-and-sweet-potatoes":2014,"slow-cooker-adobo-style-chicken-with-carrots-and-potatoes":2020,"slow-cooker-teriyaki-chicken-with-broccoli-and-cabbage":2020,"slow-cooker-gochujang-chicken-with-sweet-potatoes-and-cabbage":2020,"slow-cooker-bulgogi-style-chicken-with-carrots-and-broccoli":1549,"slow-cooker-hoisin-ginger-chicken-with-broccoli-and-green-beans":2020,"slow-cooker-black-pepper-and-oyster-sauce-chicken-with-carrots-and-broccoli":1727,"slow-cooker-honey-garlic-chicken-with-broccoli-and-green-beans":2020,"thai-peanut-chicken-breast-foil-packets-with-snap-peas-and-broccoli":1545,"teriyaki-chicken-breast-foil-packets-with-snap-peas-and-green-beans":1545,"bulgogi-style-chicken-breast-foil-packets-with-peppers-and-potatoes":1545,"hoisin-ginger-chicken-breast-foil-packets-with-mushrooms-and-peppers":1545,"black-pepper-and-oyster-sauce-chicken-breast-foil-packets-with-asparagus-and-carrots":1545,"honey-garlic-chicken-breast-foil-packets-with-snap-peas-and-broccoli":1545,"ginger-and-coconut-chickpea-pot-with-green-beans-and-eggplant":473,"lemon-oregano-chickpea-pot-with-green-beans-and-eggplant":474,"tuscan-style-beef-and-pasta-bake-with-fennel":311,"proven-al-herb-turkey-and-noodle-bake-with-green-beans":350,"mustard-paprika-beef-and-noodle-bake-with-cabbage":308,"barbecue-beef-and-pasta-bake-with-cabbage":309,"buttermilk-ranch-style-turkey-and-pasta-bake-with-carrots":310,"thai-peanut-chicken-tray-bake-with-carrots-and-snap-peas":1545,"teriyaki-chicken-tray-bake-with-green-beans-and-snap-peas":1545,"hoisin-ginger-chicken-tray-bake-with-green-beans-and-snap-peas":1545,"black-pepper-and-oyster-sauce-chicken-tray-bake-with-green-beans-and-peppers":1545,"honey-garlic-chicken-tray-bake-with-brussels-sprouts-and-peppers":1545,"eggs-baked-in-smoky-pepper-peppers-with-eggplant":241,"smooth-smoky-tomato-and-thyme-carrot-soup":338,"smooth-tomato-basil-broccoli-soup":1692,"smoky-tomato-and-thyme-kidney-bean-salad-with-cucumber-and-tomatoes":1950,"lemongrass-white-bean-salad-with-snap-peas-and-cucumber":125,"black-pepper-and-lime-white-bean-salad-with-snap-peas-and-cucumber":125,"miso-ginger-white-bean-salad-with-snap-peas-and-cucumber":125,"lemon-oregano-white-bean-salad-with-spinach-and-carrots":125,"tomato-basil-white-bean-salad-with-spinach-and-carrots":125,"olive-and-caper-white-bean-salad-with-spinach-and-carrots":125,"mustard-thyme-white-bean-salad-with-lettuce-and-tomatoes":1952,"proven-al-herb-white-bean-salad-with-lettuce-and-tomatoes":1950,"mustard-paprika-white-bean-salad-with-lettuce-and-tomatoes":1952,"worcestershire-and-thyme-white-bean-salad-with-lettuce-and-tomatoes":1950,"lemon-blueberry-bread":132,"pumpkin-cranberry-bread":132,"vegan-banana-walnut-bread":1997,"banana-ginger-bread":1508,"hot-masala-chai":1640,"maple-walnut-granola":1578,"apple-cinnamon-granola":1891,"coconut-cashew-granola":1578,"golden-turmeric-granola":1557,"olive-oil-and-honey-granola":1890,"red-pepper-and-tomato-soup":1692,"chicken-adobo-with-potatoes":2020,"three-cup-style-chicken":2020,"dakdoritang":1727,"blueberry-lemon-pancakes":139,"breakfast-bacon-and-tomato-pizza":1528,"chicken-fajita-wraps":1680,"chicken-shawarma-wraps":315,"chicken-kathi-roll-style-wraps":24,"jerk-chicken-and-plantain-bowls":291,"cajun-chicken-and-red-bean-bowls":1518,"beet-apple-and-cheddar-salad":265,"teriyaki-chicken-and-pineapple":1545,"peanut-chicken-and-sweet-potatoes":1545,"adobo-glazed-chicken-and-green-beans":1545,"baked-fish-with-corn-and-tomatoes":1738,"fish-with-butter-lemon-and-capers":1671,"fish-with-tomatoes-and-thyme-proven-al-style":280,"fish-with-zucchini-and-parmesan":1882,"fish-with-tomatoes-onions-and-parsley-plaki-style":1671,"cod-with-peppers-and-paprika":280,"fish-baked-with-coconut-and-curry":1738,"fish-with-lime-garlic-and-chiles":1738,"fish-with-ginger-and-scallion":278,"miso-cod":281,"fish-with-mango-and-lime":1880,"coconut-crusted-fish":1882,"fish-veracruz-style":279,"fish-with-creole-tomatoes":280,"cheddar-topped-cod":272,"chermoula-style-fish":281,"peri-peri-style-fish":1880,"fish-with-coconut-and-peppers":1738,"fish-with-ginger-and-soy":1882,"salmon-with-olives-and-tomatoes":153,"fish-with-fennel-and-lemon":1671,"chicken-and-corn-fried-rice":292,"arroz-chaufa-with-chicken":297,"peach-and-brown-sugar-oatmeal":1620,"black-bean-and-mango-salsa":1989,"black-bean-and-pepper-quesadillas":250,"mushroom-and-green-chile-quesadillas":380,"zucchini-corn-and-cheddar-quesadillas":381,"refried-bean-and-jalape-o-quesadillas":177,"poblano-style-pepper-and-onion-quesadillas":382,"sweet-potato-and-kale-quesadillas":383,"spinach-and-black-bean-quesadillas":250,"bacon-egg-and-potato-quesadillas":178,"spinach-olive-and-feta-quesadillas":179,"ham-and-roasted-pepper-quesadillas":177,"spinach-tomato-and-cheddar-scramble":12,"banana-walnut-bread":1997,"pumpkin-walnut-bread":1999,"banana-nutmeg-and-raisin-bread":1508,"bow-ties-with-pesto-and-tomatoes":1840,"carrot-leek-and-lentil-soup":1700,"chicken-peanut-and-spinach-stew":2014,"chicken-and-sweet-potato-stew":2020,"chicken-with-pineapple-and-peppers":1548,"fish-with-potatoes-and-garlic":272,"fish-with-tomato-and-onion-sarsiado-style":280,"fish-with-ginger-and-tomato":1738,"fish-with-mushrooms-and-cream":1671,"fish-with-bacon-and-onions-finkenwerder-style":1671,"fish-with-leeks-and-peas":278,"fish-with-peppers-and-thyme":280,"fish-with-corn-and-peppers":280,"fish-with-artichokes-and-olives":281,"jerk-baked-fish":279,"pesto-baked-fish":278,"bacon-and-apple-grilled-cheese":1903,"pizza-with-ham-and-mushrooms":1732,"vegetable-pizza-with-peppers-and-mushrooms":424,"cheddar-ham-and-tomato-pizza":1528,"lemon-and-berry-pancakes-with-yogurt":141,"mango-and-banana-oatmeal":1624,"porridge-with-banana-and-honey":1624,"greek-salad-with-chicken":1525,"texas-style-chili-without-beans":2011,"chicken-fried-rice":1531,"kimchi-and-bacon-fried-rice":108,"peanut-butter-and-jelly-oatmeal":1586,"cranberry-orange-oatmeal":1593,"cherry-almond-oatmeal":1593,"lemon-ricotta-pancakes":1604,"berry-crunch-parfait":332,"ham-and-cheddar-melt":1904,"pizza-grilled-cheese":1905,"sauerkraut-and-swiss-melt-with-ham":1912,"almond-crusted-fish":1671,"tandoori-style-baked-fish":1543,"steak-with-onions-and-worcestershire":112,"steak-pizzaiola":213,"steak-ranchero-style":112,"creole-steak":213,"apple-cranberry-crisp":341,"apple-and-berry-crumble":2000,"slow-cooker-berbere-lamb-with-carrots-and-lentils":73,"slow-cooker-thai-peanut-chicken-with-broccoli-and-cabbage":2014,"slow-cooker-herb-and-turmeric-lamb-with-carrots-and-lentils":1713,"slow-cooker-chimichurri-style-beef-with-carrots-and-white-beans":257,"grilled-island-curry-steak-with-peppers-and-corn":112,"grilled-adobo-style-steak-with-zucchini":213,"grilled-thai-peanut-steak-with-mango-and-peppers":112,"grilled-teriyaki-steak-with-zucchini":213,"grilled-miso-ginger-steak-with-asparagus":112,"grilled-black-pepper-and-oyster-sauce-steak-with-cucumber":213,"grilled-shawarma-spiced-steak-with-zucchini":1761,"grilled-herb-and-turmeric-steak-with-tomatoes-and-cucumber":1774,"grilled-olive-and-caper-steak-with-tomatoes-and-cucumber":112,"grilled-mustard-thyme-steak-with-fennel-and-arugula":213,"grilled-proven-al-herb-steak-with-zucchini":1761,"grilled-mustard-paprika-steak-with-peppers-and-corn":1774,"grilled-cajun-steak-with-peppers-and-corn":112,"grilled-barbecue-steak-with-cabbage":213,"grilled-citrus-mojo-steak-with-pineapple":1761,"grilled-chimichurri-style-steak-with-zucchini":1774,"adobo-style-white-bean-salad-with-cabbage-and-carrots":125,"teriyaki-white-bean-salad-with-snap-peas-and-cucumber":125,"gochujang-white-bean-salad-with-snap-peas-and-cucumber":125,"black-pepper-and-oyster-sauce-white-bean-salad-with-snap-peas-and-cucumber":125,"honey-almond-granola":1593,"almond-butter-granola":1593,"peanut-coconut-granola":1891,"black-bean-and-tomato-soup-mexican-style":1801,"stifado":1716,"double-berry-almond-pancakes":1636,"barbecue-chicken-and-corn-bowls":1518,"garden-salad-with-ranch-style-yogurt":1541,"steak-with-arugula-and-parmesan-tagliata-style":112,"steak-with-onions-bistec-encebollado":213,"bistek-style-steak-with-onions":1761,"steak-with-tomatoes-and-onions-a-lo-pobre-style":1774,"black-pepper-steak-with-onions":112,"tandoori-style-chicken-and-cauliflower":1521,"chicken-shawarma-sheet-pan":1522,"fish-with-turmeric-and-dill":1626,"almond-crusted-southern-fish":1626,"kimchi-fried-rice-with-bacon":1869,"peach-and-almond-oatmeal":1593,"banana-coconut-oatmeal-with-nutmeg":1596,"honey-walnut-and-yogurt-oatmeal":1620,"peanut-and-banana-oatmeal":1586,"orange-date-and-almond-oatmeal":1593,"berry-fool-style-yogurt":332,"corn-and-black-bean-salsa":316,"lamb-stew-with-white-beans":2010,"smothered-steak-with-onions":2011,"steak-with-peppers-and-garlic":213,"steak-with-lime-and-pepper":214,"steak-with-onions-zwiebelrostbraten-style":1761,"steak-with-berbere-onions":1774,"steak-with-chimichurri-and-peppers":1675,"steak-with-bacon-and-onions":1762,"steak-with-olives-and-tomatoes":1763,"steak-with-feta-and-tomatoes":1773,"steak-with-allspice-onions":1775,"steak-with-tahini-and-tomatoes":112,"buttermilk-style-chicken-with-sweet-potatoes":1521,"curried-chicken-and-potatoes":1522,"buttermilk-style-baked-fish":1543,"fish-with-walnuts-and-peppers-samke-harra-style":1626,"bacon-and-spinach-pizza":427,"pear-almond-and-honey-oatmeal":1593,"seared-steak-with-garlic-mushrooms":2054,"greek-chicken-bowls":2188,"oyakodon-chicken-and-egg-bowl":239,"chicken-burrito-bowls":1518,"chicken-and-artichoke-grain-bowls":1745,"chicken-and-broccoli-rice-bowls":1745,"pesto-chicken-quinoa-bowls":1546,"apple-cinnamon-oatmeal":1620,"blueberry-almond-oatmeal":1592,"carrot-cake-oatmeal":1620,"maple-pecan-oatmeal":1620,"sweet-potato-pie-style-oatmeal":1620,"bacon-and-avocado-grilled-cheese":340,"steak-with-blue-cheese-and-mushrooms":111,"steak-with-green-peppercorn-style-sauce":111,"butter-soy-steak-with-mushrooms":111,"avocado-and-corn-salsa":318,"slow-cooker-teriyaki-beef-with-carrots-and-white-beans":258,"slow-cooker-paprika-cream-lamb-with-carrots-and-white-beans":73,"slow-cooker-honey-garlic-beef-with-carrots-and-white-beans":257,"grilled-worcestershire-and-thyme-steak-with-mushrooms":111,"lemon-oregano-turkey-and-pasta-bake-with-potatoes":347,"mustard-thyme-beef-and-noodle-bake-with-potatoes":349,"mustard-paprika-turkey-and-noodle-bake-with-potatoes":347,"paprika-cream-turkey-and-noodle-bake-with-potatoes":349,"cajun-kidney-bean-salad-with-cabbage-and-peppers":1514,"buttermilk-ranch-style-white-bean-salad-with-cabbage-and-peppers":125,"maple-mustard-white-bean-salad-with-cabbage-and-peppers":1514,"honey-garlic-white-bean-salad-with-cabbage-and-peppers":1748,"oxtail-style-beef-stew":258,"carne-guisada":74,"boeuf-bourguignon-with-mushrooms":1716,"bacon-and-tomato-grilled-cheese":1613,"bacon-and-mushroom-pizza":426,"harvest-bowls-with-chicken-and-squash":1551,"peruvian-style-chicken-and-quinoa-bowls":1745,"pesto-chicken-and-quinoa-bowls":1546,"italian-chopped-salad-with-ham":1954,"steak-with-worcestershire-mushrooms":111,"mixed-berry-and-almond-oatmeal":1592,"pumpkin-pie-oatmeal":1620,"date-and-walnut-oatmeal":1620,"berry-and-granola-style-oat-parfait":1629,"blueberry-lemon-parfait":146,"beef-with-mushrooms-salpicao-style":111,"steak-with-peppercorn-style-sauce":111,"cajun-steak-with-mushrooms":111,"ham-olive-and-mozzarella-melt":1660,"chicken-and-beet-bowls":1745,"chicken-corn-and-quinoa-bowls":1518,"chicken-sweet-potato-and-kale-bowls":1745,"chicken-bulgur-and-tomato-bowls":1546,"chicken-and-couscous-bowls-with-dates":1745,"chicken-barley-and-tomato-bowls":1546,"sweet-potato-and-walnut-oatmeal":1557,"berry-almond-and-orange-oatmeal":1592,"pear-salad":1963,"greek-beef-stew-with-cinnamon":2013,"lamb-with-orzo-style-pasta":75,"lamb-and-dried-fruit-stew":76,"okra-and-beef-stew":2011,"ethiopian-beef-stew":257,"nigerian-style-beef-and-spinach-stew":258,"venezuelan-style-shredded-beef":2011,"smothered-beef-and-onions":257,"chicken-shawarma-bowls":1546,"barbecue-chicken-bowls":1518,"buffalo-chicken-bowls":1531,"peri-peri-style-chicken-bowls":1518,"mango-avocado-and-black-bean-salad":1570,"spiced-banana-oatmeal-island-style":1630,"chai-spiced-oatmeal":1593,"moroccan-spiced-oatmeal-with-dates-and-orange":1593,"corn-and-black-bean-salad":1951,"slow-cooker-west-african-peanut-lamb-with-sweet-potatoes-and-cabbage":75,"slow-cooker-jerk-spiced-beef-with-plantains-and-sweet-potatoes":258,"slow-cooker-miso-ginger-beef-with-sweet-potatoes-and-eggplant":2011,"slow-cooker-tomato-and-cinnamon-beef-with-green-beans-and-eggplant":257,"slow-cooker-tomato-basil-beef-with-cauliflower-and-eggplant":258,"slow-cooker-olive-and-caper-beef-with-eggplant-and-cauliflower":1715,"slow-cooker-olive-and-caper-lamb-with-cauliflower-and-eggplant":76,"slow-cooker-cajun-beef-with-green-beans-and-okra":1694,"slow-cooker-citrus-mojo-beef-with-green-beans-and-sweet-potatoes":74,"bulgogi-style-white-bean-salad-with-cabbage-and-carrots":125,"hoisin-ginger-white-bean-salad-with-cabbage-and-carrots":1513,"green-chile-pinto-bean-salad-with-cabbage-and-peppers":1514,"chimichurri-style-white-bean-salad-with-cabbage-and-peppers":1748,"buffalo-egg-salad-with-lettuce-and-corn":1937,"bobotie-style-beef-and-fruit-stew":2011,"moroccan-lamb-with-dates":75,"kare-kare-style-peanut-beef":257,"beef-grillades":258,"carbonada-style-beef-and-squash-stew":1694,"lamb-with-green-beans":76,"beef-youvetsi-style-pasta-stew":1713,"bamia-okra-and-lamb":75,"eggplant-and-lamb-stew":76,"texas-style-beef-chili":1714,"cornmeal-blueberry-pancakes":139,"lemongrass-chicken-rice-bowls":1531,"peanut-chicken-and-sweet-potato-bowls":288,"panzanella-with-mozzarella":1962,"spiced-oatmeal-with-raisins-and-almonds":1593,"kiwi-and-berry-parfait":1628,"beef-and-green-bean-stew-loubia-style":1715,"beef-with-okra-and-tomato":2010,"lamb-and-okra-stew":75,"beef-and-squash-stew":2013,"beef-and-spinach-stew":74,"beef-stew-with-squash-and-raisins":2011,"beef-and-okra-stew":257,"beef-with-peppers-and-olives":258,"lamb-and-artichoke-stew":76,"bacon-and-tomato-melt-with-mayonnaise":1903,"chicken-and-barley-bowls":1745,"berbere-chicken-bowls":291,"red-curry-chicken-bowls":1547,"miso-chicken-bowls":1531,"blueberry-oat-pancakes":141,"almond-honey-and-cinnamon-oatmeal":1593,"apple-raisin-and-almond-oatmeal":1593,"chicken-fajitas":1518,"beef-bourguignon":1716,"banana-walnut-oatmeal-usda-kitchen":1578,"chicken-ratatouille":1753,"beef-and-mushroom-stew":73,"beef-daube-style-stew":1716,"spring-lamb-stew":1713,"italian-beef-stew":1716,"beef-birria-style-stew":75,"goulash-style-beef-stew":2012,"beef-and-root-vegetable-stew":1714,"beef-and-barley-stew":1715,"braised-beef-with-turnips":1612,"vietnamese-beef-and-carrot-stew":2010,"beet-and-orange-salad":263,"tomato-cucumber-and-feta-salad":1935,"mango-and-black-bean-salad":1570,"slow-cooker-berbere-beef-with-cabbage-and-potatoes":74,"slow-cooker-black-pepper-and-lime-beef-with-carrots-and-eggplant":257,"slow-cooker-thai-peanut-beef-with-cabbage-and-broccoli":1612,"slow-cooker-turmeric-and-cumin-beef-with-potatoes-and-cauliflower":258,"slow-cooker-herb-and-turmeric-beef-with-eggplant-and-potatoes":73,"slow-cooker-lemon-oregano-lamb-with-potatoes-and-eggplant":1715,"slow-cooker-smoky-pepper-beef-with-cauliflower-and-eggplant":2012,"slow-cooker-smoky-paprika-lamb-with-potatoes-and-cauliflower":2012,"slow-cooker-worcestershire-and-thyme-lamb-with-carrots-and-parsnips":1713,"slow-cooker-green-chile-lamb-with-potatoes-and-cauliflower":74,"barbecue-pinto-bean-salad-with-lettuce-and-corn":1952,"kenyan-beef-and-potato-stew":257,"curry-goat-style-lamb":73,"bo-kho-lemongrass-beef-stew":1714,"beef-goulash-with-noodles":2012,"beef-stew-with-parsnips":1716,"birria-style-beef":2013,"daube-style-beef-with-olives":1716,"osso-buco-style-beef":2010,"nikujaga":73,"lamb-stew-with-coconut-kerala-style":1715,"beet-and-goat-cheese-salad":263,"black-bean-corn-and-avocado-salad":1951,"lamb-and-carrot-stew-with-barley":1713,"lamb-and-leek-stew":74,"beef-and-turnip-stew":258,"lamb-potato-and-tomato-stew":1715,"lamb-stew-with-potatoes-and-lemon":74,"lamb-with-peas-and-dill":1713,"lamb-and-potato-stew-with-garam-masala":73,"lamb-stew-with-paprika-and-peppers-caldereta-style":2013,"lamb-with-potatoes-and-rosemary":1715,"beef-and-vegetable-stew-with-corn":257,"beef-and-sweet-potato-stew":1714,"beef-corn-and-potato-stew":258,"beef-and-mushroom-goulash":1715,"beef-pares-style-stew":1612,"beef-and-mushroom-stew-with-soy":1612,"beef-and-carrot-stew-with-cinnamon":2010,"beef-and-carrot-tagine-style-stew":1714,"beef-and-carrot-stew-puntas-style":2010,"ham-tomato-and-oregano-melt":1657,"irish-lamb-stew":73,"curry-paste-green-beans-and-chicken":1677,"vietnamese-ginger-chicken":1678,"barbecue-chicken-and-corn-skillet":1518,"curry-chicken-and-peppers-island-style":1677,"classic-beef-stew":257,"mexican-beef-and-potato-stew":258,"moroccan-beef-and-raisin-stew":1713,"bolivian-style-beef-and-peanut-stew":257,"lancashire-style-lamb-hotpot":73,"filipino-beef-and-tomato-stew":258,"thai-peanut-chicken-bowls":1526,"tandoori-chicken-bowls":1521,"adobo-style-chicken-bowls":1544,"italian-chopped-salad":1970,"greek-salad-with-chickpeas":1954,"pesto-pasta-salad":201,"oat-milk-banana-oatmeal":1578,"slow-cooker-moroccan-spiced-lamb-with-squash-and-carrots":1714,"slow-cooker-smoky-tomato-and-thyme-beef-with-cabbage-and-carrots":2010,"slow-cooker-bulgogi-style-beef-with-broccoli-and-carrots":1714,"slow-cooker-black-pepper-and-oyster-sauce-beef-with-broccoli-and-carrots":1714,"slow-cooker-tikka-spiced-lamb-with-cauliflower-and-carrots":72,"slow-cooker-shawarma-spiced-lamb-with-carrots-and-cauliflower":1713,"slow-cooker-mustard-thyme-beef-with-potatoes-and-leeks":74,"slow-cooker-mustard-paprika-beef-with-cabbage-and-carrots":1716,"slow-cooker-mustard-paprika-lamb-with-carrots-and-cabbage":2010,"jerk-spiced-black-bean-salad-with-cabbage-and-peppers":1951,"chili-lime-black-bean-salad-with-cabbage-and-peppers":1951,"citrus-mojo-black-bean-salad-with-cabbage-and-peppers":1570,"banana-walnut-granola":1578,"kaldereta-style-beef":257,"mechado-style-beef":1612,"beef-and-potato-stew-estofado":258,"irish-stew-with-lamb":73,"beef-and-potato-spezzatino":72,"pot-roast-with-carrots-and-potatoes":257,"galbi-jjim-style-beef":1612,"massaman-style-beef":74,"chicken-katsu-style-bowls":1544,"chicken-adobo-rice-bowls":1544,"wedge-style-salad-with-bacon-and-blue-cheese":1937,"chicken-with-cabbage-and-miso":1678,"chopsuey-with-chicken":1677,"beef-potato-and-pea-stew":1694,"beef-and-pea-stew-etli-bezelye-style":1713,"beef-and-potato-stew-with-green-chile":1715,"beef-stew-with-mushrooms-and-wine":1716,"beef-carrot-and-cabbage-stew":258,"beef-and-pea-stew":72,"potato-and-beef-stew-puchero-style":257,"beef-and-potato-stew-with-thyme-jamaican-style":258,"beef-and-potato-stew-with-gochujang":1612,"beef-and-potato-stew-with-soy":1612,"banana-and-walnut-oatmeal":1578,"date-banana-and-peanut-oatmeal":1592,"korean-braised-beef-and-potatoes":73,"greek-salad-with-peppers-and-oregano":1935,"sesame-chicken-bowls":1687,"coconut-and-banana-oatmeal-with-peanuts":1578,"skillet-lemon-chicken":1768,"senegalese-lemon-onion-chicken":2140,"peruvian-creamy-chicken":2237,"banana-walnut-oatmeal":1592,"chicken-with-mushroom-pan-sauce":1766,"ranch-style-creamy-chicken":1766,"chicken-with-corn-and-tomatoes":1767,"maple-mustard-chicken-thighs":1766,"chicken-piccata":1768,"chicken-marsala-style-with-red-wine":1766,"tuscan-style-creamy-chicken":1766,"chicken-pizzaiola":1742,"bruschetta-chicken":1767,"chicken-with-artichokes-and-olives":1768,"lemon-asparagus-chicken":1769,"chicken-with-mustard-cream":1764,"chicken-with-white-wine-and-herbs":1681,"chicken-with-grapes":1765,"chicken-with-goat-cheese-and-spinach":1534,"greek-lemon-chicken-skillet":1767,"greek-chicken-with-zucchini-and-dill":1768,"salsa-chicken":1766,"chili-rubbed-chicken-with-corn":1518,"coconut-curry-chicken-cutlets":1742,"red-curry-chicken-thighs":1764,"peanut-sauce-chicken":1765,"caramel-ginger-chicken":1769,"orange-and-thyme-chicken-island-style":1766,"chicken-with-dates-and-cumin":1742,"lemon-chicken-with-onions":1768,"moroccan-style-chicken-with-olives":1768,"berbere-chicken-with-tomatoes":1767,"chicken-with-paprika-and-garlic":1681,"cajun-chicken-with-peppers":1518,"chicken-with-creamy-corn":1518,"chicken-with-cilantro-sauce":1764,"chicken-with-leeks-and-cheddar":1765,"grilled-moroccan-spiced-chicken-with-tomatoes-and-cucumber":1767,"grilled-west-african-peanut-chicken-with-tomatoes-and-cucumber":1767,"grilled-smoky-tomato-and-thyme-chicken-with-peppers-and-corn":1518,"grilled-jerk-spiced-chicken-with-peppers-and-mango":1742,"grilled-island-curry-chicken-with-zucchini":1742,"grilled-adobo-style-chicken-with-tomatoes-and-cucumber":1767,"grilled-thai-red-curry-chicken-with-mango-and-peppers":1742,"grilled-thai-peanut-chicken-with-zucchini":1769,"grilled-teriyaki-chicken-with-asparagus":1769,"grilled-hoisin-ginger-chicken-with-cucumber":1766,"grilled-black-pepper-and-oyster-sauce-chicken-with-zucchini":1764,"grilled-tikka-spiced-chicken-with-peppers-and-corn":1518,"grilled-turmeric-and-cumin-chicken-with-zucchini":1768,"grilled-shawarma-spiced-chicken-with-tomatoes-and-cucumber":1767,"grilled-tomato-and-cinnamon-chicken-with-zucchini":1765,"grilled-tomato-basil-chicken-with-tomatoes-and-cucumber":1767,"grilled-smoky-paprika-chicken-with-peppers-and-corn":1518,"grilled-mustard-thyme-chicken-with-zucchini":1681,"grilled-proven-al-herb-chicken-with-asparagus":1769,"grilled-mustard-paprika-chicken-with-zucchini":1766,"grilled-cajun-chicken-with-zucchini":1768,"grilled-barbecue-chicken-with-corn-and-peppers":1518,"grilled-green-chile-chicken-with-cabbage":1552,"grilled-chimichurri-style-chicken-with-tomatoes-and-cucumber":1767,"grilled-buffalo-chicken-with-zucchini":1764,"chicken-thighs-with-corn-and-bacon":1765,"chicken-with-spinach-and-sun-dried-tomatoes":1534,"chicken-and-zucchini-skillet":1766,"chicken-with-creamed-corn-style-sauce":1764,"chicken-with-dijon-mustard-and-leeks":1765,"chicken-with-mushrooms-and-white-wine":1681,"chicken-with-paprika-cream":1769,"chicken-saltimbocca-style":1681,"chicken-with-peppers-and-olives":1518,"chicken-with-artichokes-lemon-and-dill":1768,"chicken-with-spinach-and-feta":1768,"chicken-with-olives-and-oranges":1766,"chicken-in-green-chile-cream":1742,"chicken-with-turmeric-and-dates":1764,"yassa-style-chicken-with-onions-and-lemon":1768,"peanut-chicken-skillet-with-spinach":1534,"coconut-chicken-skillet-with-peppers":1547,"mango-chicken-skillet":1742,"butter-chicken-style-skillet":1765,"pepper-chicken-with-onions":1769,"chicken-with-pineapple-pininyahan-style":1518,"blackened-style-chicken-with-corn":1518,"smothered-chicken-creole-style":1547,"chicken-with-creamy-mushroom-gravy":1766,"chicken-with-chimichurri":1764,"lemon-chicken":1768,"chicken-teriyaki":1765,"soy-garlic-chicken":1769,"chicken-with-basil-and-chiles":1766,"lime-coconut-chicken":1742,"lemongrass-chicken-with-peppers":1547,"chicken-with-olives-capers-and-lemon":1768,"banana-walnut-and-cinnamon-oatmeal":1578,"chicken-with-tomato-and-olives":1767,"chicken-with-garlic-and-vinegar-inadobo-style":1764,"chicken-with-coconut-and-spinach":1534,"chicken-with-ginger-and-scallion":1765,"honey-lemongrass-chicken-thighs":1769,"chicken-with-mushrooms-and-paprika":1766,"chicken-with-bacon-and-peas":1742,"chicken-with-mushrooms-and-worcestershire":1764,"peri-peri-style-chicken":1768,"chicken-with-tomatoes-and-peanut":1767,"chicken-with-olives-and-turmeric":1768,"chicken-with-lime-and-cilantro":1765,"chicken-with-orange-and-garlic":1769,"chicken-with-peppers-and-creole-tomatoes":1518,"chicken-with-zucchini-and-tomatoes":1767,"chicken-with-eggplant-and-basil":1766,"curry-chicken-skillet-with-mango":1742,"peanut-banana-and-cinnamon-oatmeal":1592,"village-greek-salad":1935,"chicken-stir-fry":1792,"chicken-and-broccoli-stir-fry":1792,"orange-chicken-stir-fry":1678,"teriyaki-chicken-stir-fry":1678,"peanut-chicken-stir-fry":1792,"chili-chicken-indo-chinese-style":1792,"peruvian-style-chicken-saltado":1792,"sweet-and-spicy-gochujang-chicken":1679,"general-tso-style-chicken":1544,"chicken-with-asparagus":1792,"ginger-chicken-with-mushrooms-gai-pad-king":1792,"chili-chicken":1792,"peanut-chicken-with-broccoli":1678,"pineapple-chicken-with-peppers":1792,"chicken-saltado":1792,"coriander-chicken-with-spinach":1522,"sesame-chicken-with-green-beans":1687,"dak-galbi-style-chicken":1679,"chicken-with-tomatoes-and-cumin":1521,"gochujang-chicken-stir-fry":1679,"taco-salad-with-beans":1951,"okra-tomato-and-corn-stew-maque-choux-style":80,"braised-tofu-and-potatoes":104,"corn-and-crab-bisque-style-soup":1809,"fish-and-turmeric-soup":88,"cabbage-and-pork-soup":1718,"tofu-and-tomato-soup":1590,"fish-soup-with-ginger-and-spinach-pesa-style":88,"pork-and-vegetable-sinigang":1718,"lentil-soup-with-greens":1702,"pork-and-cabbage-miso-soup":1718,"fish-and-tomato-soup":88,"mushroom-and-cream-soup":89,"beet-and-cabbage-soup":1747,"sausage-and-pepper-pasta-with-cajun-cream":97,"sausage-and-tomato-pasta-with-paprika":97,"gochujang-cream-pasta-with-bacon":1843,"lemongrass-pork-noodles":1719,"pancit-with-vegetables-and-tofu":1591,"napolitan-ketchup-spaghetti":97,"pasta-with-walnuts-and-spinach":200,"egg-noodles-with-cabbage-and-bacon":1856,"egg-noodles-with-cheese-and-onions-spaetzle-style":1856,"cajun-shrimp-and-avocado-salad":1943,"remoulade-style-shrimp-salad":1943,"shrimp-and-mango-salad":1943,"beef-tomato-and-lettuce-salad":214,"avocado-and-salmon-salad-with-soy":101,"shrimp-and-avocado-salad-with-ginger":1943,"pork-curry-rice":1817,"eggplant-and-tomato-curry-rice":83,"cajun-shrimp-and-rice-bowls":155,"blackened-salmon-bowls":1564,"shrimp-and-tomato-rice-bowls":155,"bulgogi-beef-and-broccoli-bowls":1974,"pork-barbecue-rice-bowls":117,"soy-lemon-beef-bowls-bistek-style":1974,"ginger-beef-bowls":1974,"pork-apple-and-cabbage-bowls":117,"pork-chops-apples-and-onions":1739,"cajun-shrimp-skewers":1924,"shrimp-skewers-with-garlic-and-paprika":1924,"shrimp-skewers-with-garlic-and-lemon":1924,"shrimp-skewers-with-soy-and-ginger":1924,"tomato-and-ham-toast":15,"ham-cheese-and-pickle-toast":1530,"egg-and-scallion-toast":1666,"lentil-and-eggplant-stew":83,"shrimp-and-okra-soup":1703,"clear-soup-with-shrimp-and-snap-peas":1702,"pasta-with-tuna-olives-and-tomato":199,"chicken-and-almond-pasta":2024,"sweet-spaghetti-with-hot-dogs":1600,"creamy-tuna-and-mushroom-pasta":198,"tuna-and-mayo-pasta-with-corn":198,"pasta-with-chicken-artichokes-and-olives":2024,"pasta-with-zucchini-and-mint":210,"pasta-with-tuna-and-raisins":199,"egg-noodles-with-ham-and-peas":1843,"egg-noodles-with-chicken-and-mustard":2024,"tuna-egg-and-tomato-salad-mixta-style":1968,"tomato-and-tuna-salad-with-olives":1969,"spinach-raisin-and-almond-salad":254,"cucumber-and-sesame-salad-with-chile":1959,"lettuce-and-scallion-salad-geotjeori-style":1610,"cucumber-and-peanut-salad-with-mint":1959,"cucumber-and-pineapple-salad":1959,"tomato-and-basil-salad":1505,"tuna-chickpea-and-tomato-salad":1969,"lettuce-and-egg-salad-with-mustard-dressing":1607,"ham-and-pineapple-fried-rice-filipino-style":1872,"white-bean-tomato-and-basil-bowls":1581,"chickpea-and-feta-burgers":1834,"cajun-shrimp-tacos":1868,"garlic-shrimp-tacos-with-paprika":1868,"spicy-pork-tacos-with-kimchi":1866,"gochujang-shrimp-tacos":1868,"pork-skewers-with-paprika-pinchos":1926,"pork-and-scallion-skewers":1925,"spinach-and-chickpea-frittata":20,"mushroom-and-garlic-frittata-spanish-style":1609,"tomato-and-feta-toast":1902,"white-bean-and-tomato-toast":192,"olive-and-tomato-toast":1901,"avocado-and-sesame-toast-with-soy":1900,"coconut-and-lime-pancakes":1894,"date-and-orange-pancakes":1894,"date-and-almond-cookies":45,"lentil-and-sausage-stew-lentejas":1507,"chickpea-and-cod-stew":407,"lentil-and-sausage-stew-linseneintopf":1507,"potato-and-sausage-soup":2017,"lentil-soup-with-paprika":1802,"zucchini-and-tofu-soup-with-miso":1805,"red-pepper-and-lentil-soup":1700,"cabbage-and-sausage-soup":1507,"bulgogi-pasta-with-mushrooms":99,"mushroom-and-soy-butter-pasta":205,"pasta-with-lemon-spinach-and-white-beans":1513,"egg-noodles-with-mushroom-cream":1614,"tomato-and-egg-salad":255,"cabbage-and-corn-salad-with-sesame":35,"chickpea-cucumber-and-mint-salad":1965,"spinach-orange-and-feta-salad":254,"radish-and-cucumber-salad":34,"beef-and-green-beans-with-garlic":1712,"beef-and-mushroom-stir-fry-salpicao-style":1785,"beef-and-asparagus-with-soy":1786,"tofu-and-mushroom-with-butter-soy":103,"shrimp-curry-with-lemongrass-and-potatoes":1820,"shrimp-and-squash-in-coconut-curry":1705,"shrimp-curry-rice":1820,"turkey-keema-style-curry-rice":286,"chickpea-and-spinach-bowls":1569,"bulgogi-style-mushroom-beef-burgers":68,"beef-burgers-with-honey-soy-glaze-and-lettuce":1608,"longganisa-style-beef-burgers":1649,"beef-burgers-with-olives-and-tomato":68,"beef-burgers-with-cajun-mayo":1608,"cajun-salmon-and-green-beans":1781,"sausage-brussels-sprouts-and-apples":174,"miso-fish-tacos":115,"lemongrass-chicken-tacos":1683,"beef-and-pineapple-tacos":1863,"cajun-chicken-skewers-with-peppers":1920,"chicken-skewers-with-lemon-and-rosemary":1921,"avocado-and-egg-toast-with-chile":14,"sweet-potato-and-cinnamon-pancakes":140,"gingerbread-cookies-lebkuchen-style":2005,"walnut-praline-cookies":456,"coconut-and-chocolate-chip-cookies":49,"smoked-sausage-and-cabbage-stew":1507,"kimchi-and-white-bean-stew":441,"lamb-and-chickpea-stew-with-lemon":76,"green-bean-and-sausage-stew":438,"chicken-and-corn-soup-with-cajun-spice":1696,"pinto-bean-and-greens-soup":406,"chicken-and-rice-soup-with-lemon-and-paprika":1686,"chicken-and-radish-soup":1682,"chicken-and-spinach-soup-with-ginger":1682,"chicken-and-cabbage-soup":1746,"chicken-and-mushroom-soup-with-soy":1682,"miso-soup-with-potato-and-spinach":435,"chicken-pasta-and-lemon-soup":1686,"pasta-with-chickpeas-and-spinach":395,"pasta-with-eggplant-and-feta":1728,"ham-egg-and-lettuce-salad":1940,"cajun-shrimp-fried-rice":1871,"kimchi-and-shrimp-fried-rice":1871,"beef-and-broccoli-with-sesame":371,"tofu-mushroom-and-snap-peas":106,"cajun-pork-chops-with-corn-and-tomato":1770,"pork-with-tomatoes-and-onions":1771,"pork-with-apples-and-ginger":1673,"pork-with-fennel-and-orange":1770,"pork-chops-with-mushrooms-and-cream":1771,"pork-chops-with-onions-and-mustard":1673,"lamb-and-cucumber-bowls":285,"chickpea-feta-and-cucumber-bowls":1562,"turkey-burgers-with-gochujang-and-cucumber":69,"turkey-burgers-with-ginger-and-scallion":69,"shrimp-tomatoes-and-feta-tray":1709,"teriyaki-style-salmon-and-asparagus":153,"steak-skewers-with-peppers-and-paprika":1918,"lamb-skewers-with-mint":109,"beef-skewers-with-honey-and-pepper":110,"spanish-potato-and-onion-frittata":1887,"potato-bacon-and-onion-frittata-bauernfr-hst-ck-style":1888,"peanut-and-cinnamon-pancakes-hotteok-style":140,"ricotta-and-lemon-pancakes":1635,"sesame-and-chocolate-cookies":49,"chicken-white-bean-and-tomato-stew":1550,"white-bean-and-greens-soup-caldo-gallego":406,"beef-and-bean-sprout-soup":1807,"cajun-chicken-alfredo-style-pasta":1848,"cajun-shrimp-and-tomato-pasta":1844,"cajun-turkey-and-tomato-pasta":1837,"garlic-shrimp-pasta-with-paprika":1711,"gochujang-shrimp-pasta":1844,"shrimp-and-miso-cream-pasta":1711,"chicken-and-cabbage-salad-with-gochujang":1525,"artichoke-olive-and-tomato-salad":1940,"melon-and-feta-salad":1741,"shrimp-and-pea-fried-rice":1871,"shrimp-and-egg-fried-rice-chahan-style":1871,"shrimp-and-snap-peas-with-oyster-sauce":1710,"shrimp-and-cabbage-with-ginger":1708,"chicken-curry-with-peppers-and-potatoes":1813,"turkey-and-herb-rice-bowls":1533,"cajun-shrimp-and-corn":387,"lamb-tacos-with-feta-and-mint":411,"chicken-and-egg-noodle-soup":1685,"pasta-with-shrimp-tomato-and-feta":1844,"blackened-chicken-salad":1939,"chicken-and-olive-salad":1509,"chicken-adobo-fried-rice":288,"bacon-and-cabbage-fried-rice":160,"pork-and-cabbage-with-gochujang":1789,"pork-and-bean-sprouts-with-scallion":1719,"pork-and-green-beans-with-ginger":1788,"pork-and-eggplant-with-miso":1789,"cajun-baked-salmon-with-honey":1879,"salmon-with-miso-and-honey":1879,"salmon-with-sesame-crust":1878,"salmon-with-brown-sugar-and-fish-sauce":1756,"garlic-butter-noodles-with-shrimp":1855,"pasta-with-lamb-and-cinnamon-tomato-sauce":1836,"lamb-burgers-with-feta-and-mint":66,"walnut-and-banana-pancakes":1623,"chicken-in-almond-sauce-pepitoria-style":1727,"chicken-with-peppers-chilindron-style":1668,"chicken-with-coconut-and-potatoes":2016,"chicken-pochero-style":1746,"chicken-with-artichokes-and-lemon":1667,"chicken-and-mushroom-stew-with-mustard":1727,"chickpea-spinach-and-tomato-soup":408,"tomato-white-bean-and-basil-soup":1760,"egg-noodles-with-beef-and-paprika":207,"kimchi-and-egg-fried-rice":107,"chicken-and-lemongrass-fried-rice":292,"chicken-chickpea-and-rice-bowls":291,"chicken-potatoes-and-paprika":1520,"chicken-olives-and-tomatoes":1665,"chicken-zucchini-and-lemon":1553,"chicken-with-potatoes-and-mustard":1520,"miso-chicken-and-sweet-potatoes":1665,"honey-fish-sauce-chicken-and-green-beans":1552,"salmon-with-paprika-and-garlic":1877,"salmon-with-soy-and-lemon":1881,"banana-and-honey-pancakes-japanese-style":1560,"chicken-and-root-vegetable-chikuzenni-style":1727,"arugula-white-bean-and-parmesan-salad":1949,"tomato-and-mozzarella-salad-with-olives":1936,"chicken-and-carrot-fried-rice":297,"soy-lemon-chicken-and-potatoes":1553,"cajun-butter-baked-fish":1880,"fish-baked-with-peppers-and-tomato":280,"fish-with-tomato-olives-and-capers":1738,"fish-with-lemon-and-oregano":1882,"fish-with-mustard-crumbs":279,"fish-with-gochujang-glaze":272,"fish-with-coconut-and-ginger":278,"buttermilk-and-berry-pancakes-german-style":1604,"cajun-steak-bites-with-peppers":213,"steak-with-peppers-and-onions-spanish-style":1761,"beef-with-scallions-and-sesame":1774,"steak-with-tomatoes-and-onions":1675,"garlic-pepper-beef":1762,"beef-with-green-beans-and-sesame":1762,"beef-and-tomato-grillades-style":2011,"beef-with-eggplant-and-tomato":2011,"cajun-chicken-rice-bowls":288,"paprika-chicken-and-rice-bowls":1547,"gochujang-chicken-bowls":291,"honey-lime-chicken-bowls":1745,"beef-with-olives-and-red-wine":1716,"lamb-with-peppers-and-tomato":2012,"beef-and-potato-stew-with-cinnamon-and-ginger":74,"beef-goulash-with-peppers":2012,"beef-and-beet-stew":2010,"lamb-and-green-bean-stew":1715,"lamb-kaldereta":73,"beef-and-carrot-stew-with-soy":257,"blackened-chicken-with-corn":1518,"chicken-with-garlic-and-wine-al-ajillo":1681,"chicken-with-basil-and-chile":1764,"chicken-with-green-beans-and-soy":1765,"chicken-with-mushrooms-and-soy-butter":1769,"chicken-and-green-beans-with-sesame":1687,"chicken-with-cashews-and-peppers":1782,"gochujang-turkey-soft-tortillas-with-crunchy-cabbage":2028,"cajun-shrimp-sausage-and-corn":2029,"chimichurri-style-turkey-and-rice-bake-with-squash":2030,"goat-cheese-and-honey-toast":2031,"tuna-and-white-bean-dip":2032,"eggs-baked-in-proven-al-herb-tomatoes-with-fennel":2034,"korean-beef-lettuce-wraps":2035,"buttermilk-ranch-style-chicken-stuffed-sweet-potatoes-with-peas":2036,"tofu-and-pepper-quesadillas":2037,"spinach-with-chickpeas-and-paprika":2038,"tuna-and-onion-pita-pizza":2040,"sausage-stuffed-zucchini":2041,"eggs-baked-in-tuscan-style-mushrooms-with-fennel":2042,"smoky-paprika-chickpea-stuffed-baked-potatoes-with-mushrooms":2043,"lemon-oregano-bulgur-with-feta":2044,"hot-n-spicy-seasoning":2045,"roasted-cabbage-wedges":2046,"salmon-chowder":2047,"curried-pea-egg-muffins":2048,"miso-ginger-tuna-patties-with-sweet-potatoes":2049,"coffee-granita-style-pops":2050,"kimchi-flatbread":2051,"berbere-chickpea-stuffed-sweet-potatoes":2052,"island-curry-turkey-naan-with-tomato-and-cucumber":2055,"green-spaghetti-peruvian-style":2056,"eggs-baked-in-paprika-cream-peppers-with-carrots":2057,"herb-roasted-turnips":2058,"cajun-turkey-rolls-with-cabbage":2059,"italian-stuffed-peppers":2060,"eggs-baked-in-olive-and-caper-artichokes-with-fennel":2061,"cherry-chocolate-baked-oatmeal":2062,"apple-and-cheddar-flatbread":2064,"cod-with-sausage-and-potatoes-spanish-style":2065,"lemon-oregano-tuna-patties-with-potatoes":2066,"chili-lime-chicken-stuffed-sweet-potatoes-with-peppers":2067,"potato-and-chorizo-style-turkey-hash-with-eggs":2068,"miso-salmon-and-cabbage-soup":2069,"falafel-style-chickpea-tacos":2070,"brussels-sprouts-and-ham-bowls":2072,"tomato-basil-barley-skillet-with-eggs-and-eggplant":2073,"pizza-style-quesadillas":2074,"shawarma-spiced-chicken-stuffed-sweet-potatoes-with-tomatoes":2075,"cottage-cheese-and-peach-bowl":2076,"beef-kafta":2077,"lamb-and-mint-quesadillas":2079,"turkey-and-sage-frittata":2081,"salmon-and-cream-cheese-wraps":2082,"peach-yogurt-pops":2083,"mango-and-lime-ricotta-toast":2085,"cajun-glazed-celery":2086,"barley-and-mushroom-bowls":2087,"asparagus-and-egg-flatbread":2088,"hoisin-ginger-turkey-soft-tortillas-with-crunchy-cabbage":2089,"chickpea-stuffed-sweet-potatoes":2090,"chili-lime-turkey-soft-tortillas-with-cabbage":2091,"salmon-tacos-with-avocado":2093,"pear-in-orange-sauce":2094,"edamame-and-corn-salad":2095,"steak-and-onion-quesadillas":2096,"mustard-thyme-chicken-stuffed-sweet-potatoes-with-peas":2098,"black-pepper-and-lime-turkey-rolls-with-cucumber":2100,"barley-with-leeks-and-parsley":2101,"eggs-baked-in-gochujang-mushrooms-with-carrots":2102,"black-forest-style-baked-oatmeal":2103,"pear-and-ricotta-toast":2104,"olive-and-caper-white-bean-tray-bake-with-cauliflower-and-tomatoes":2106,"vietnamese-shrimp-lettuce-wraps":2108,"feather-rolls":2109,"tuna-burgers":2110,"orange-cream-pops":2111,"cottage-cheese-and-pineapple-bowl":2112,"cajun-shrimp-stuffed-peppers":2113,"yogurt-mint-drink-ayran-style":2114,"tuna-and-cucumber-toast":2115,"pork-and-pinto-bean-stew":2116,"frozen-banana-cocoa-cream":2117,"paneer-fried-rice":2118,"cherry-and-peach-salad":2119,"honey-garlic-brown-rice-skillet-with-eggs-and-broccoli":2120,"stir-fried-cabbage-with-turmeric-and-peas":2121,"vegetable-egg-bake-with-kimchi":2122,"tofu-and-mushroom-lettuce-wraps":2124,"green-chile-turkey-patties-with-corn":2125,"snap-peas-with-ginger":2126,"steak-onion-and-pepper-quesadillas":2127,"cherry-chocolate-chip-soft-serve":2128,"mustard-paprika-bulgur-skillet-with-eggs-and-parsnips":2129,"berbere-couscous-skillet-with-eggs-and-green-beans":2130,"kimchi-and-egg-toast":2131,"kale-chips":2132,"black-pepper-and-oyster-sauce-turkey-rolls-with-crunchy-cabbage":2133,"buffalo-chicken-stuffed-sweet-potatoes-with-peppers":2134,"orange-carrot-cooler":2135,"buffalo-chicken-dip-cold":2136,"teriyaki-salmon-skewers":2137,"curried-chickpea-stuffed-potatoes":2138,"eggs-baked-in-buttermilk-ranch-style-peas-with-carrots":2139,"eggs-baked-in-smoky-paprika-mushrooms-with-green-beans":2143,"sausage-and-apple-stuffed-squash":2144,"peaches-with-basil-and-lemon":2146,"pina-colada-pops":2147,"tuscan-style-chicken-stuffed-sweet-potatoes-with-mushrooms":2148,"roasted-radishes-with-dill":2149,"chimichurri-style-lamb-patties-with-corn":2151,"shrimp-and-corn-quesadillas":2152,"peach-and-graham-parfait":2154,"eggs-baked-in-mustard-thyme-asparagus-with-carrots":2155,"peanut-and-sweet-potato-pasta":2156,"lemon-oregano-turkey-pitas-with-cabbage":2157,"gochujang-cauliflower-bowls":2158,"orange-and-peach-cooler-sangria-style":2159,"mushroom-and-turkey-egg-muffins":2160,"buffalo-chicken-stuffed-potatoes":2162,"paneer-and-pepper-sheet-pan":2163,"tuna-and-olive-toast":2164,"beef-quesadillas":2165,"chimichurri-style-beef-and-rice-bake-with-carrots":2166,"peanut-shrimp-lettuce-wraps":2168,"white-bean-and-tahini-pita":2169,"smoky-salmon-dip":2170,"island-curry-chicken-stuffed-sweet-potatoes-with-tomatoes":2171,"paneer-naan-pizza":2172,"tofu-satay-style-skewers":2173,"seasoned-bean-sprouts":2174,"rice-stuffed-peppers-with-paprika":2175,"barbecue-chicken-stuffed-sweet-potatoes":2177,"lemongrass-turkey-soft-tortillas-with-crunchy-cabbage":2178,"eggs-baked-in-thai-red-curry-mushrooms-with-squash":2180,"street-corn-style-toast":2182,"turmeric-and-cumin-chickpea-stuffed-baked-potatoes-with-spinach":2183,"mustard-paprika-glazed-parsnips":2184,"smoky-pepper-turkey-pitas-with-cabbage":2185,"black-bean-and-corn-stir-fry":2187,"tuna-tacos":2189,"chimichurri-style-turkey-patties-with-potatoes":2190,"cheddar-and-pickle-sandwich":2191,"paneer-and-spinach-rice-bowls":2192,"banana-chocolate-chip-baked-oatmeal":2193,"island-curry-chickpea-tray-bake-with-squash-and-tomatoes":2195,"pancit-noodles":2196,"eggs-baked-in-jerk-spiced-pineapple-with-cabbage":2197,"chili-lime-brown-rice-skillet-with-eggs-and-potatoes":2198,"sweet-and-hot-walnuts":2199,"pork-with-orange-and-garlic":2200,"tuna-and-tomato-quesadillas":2201,"chili-popcorn":2203,"shrimp-quesadillas":2204,"couscous-with-almonds-and-parsley":2206,"paprika-cream-chicken-stuffed-sweet-potatoes-with-mushrooms":2207,"breakfast-for-dinner-sausage-tacos":2208,"paneer-and-spinach-quesadillas":2209,"citrus-mojo-turkey-soft-tortillas-with-tomato-and-cucumber":2210,"beet-and-coconut-curry":2211,"shrimp-boil-style-sheet-pan":2212,"carrot-and-cream-cheese-sandwich":2213,"pimento-style-cheese-pasta":2214,"tomato-basil-chicken-stuffed-sweet-potatoes-with-mushrooms":2215,"mashed-pea-and-mint-toast":2216,"thai-red-curry-turkey-soft-tortillas-with-crunchy-cabbage":2217,"eggs-baked-in-shawarma-spiced-peppers-with-eggplant":2218,"jerk-spiced-chicken-stuffed-sweet-potatoes-with-corn":2219,"crunchy-soy-edamame":2220,"tortilla-pizzas-with-black-beans":2221,"berry-tofu-smoothie":2222,"tahini-and-date-toast":2223,"chicken-grape-and-brown-rice-salad":2224,"eggs-baked-in-smoky-tomato-and-thyme-corn-with-green-beans":2225,"thai-red-curry-salmon":2226,"couscous-with-olives-and-sun-dried-tomatoes":2228,"worcestershire-and-thyme-barley-skillet-with-eggs-and-potatoes":2229,"chickpea-tacos":2230,"whole-wheat-soda-scones":2231,"paneer-and-pepper-stir-fry":2232,"mapo-style-tofu":2234,"thai-peanut-turkey-rolls-with-crunchy-cabbage":2235,"thyme-and-pepper-walnuts":2236,"pork-with-celery-and-lemon":2238,"eggs-baked-in-tomato-basil-mushrooms-with-fennel":2239,"citrus-vegetables":2242,"gochujang-tofu-lettuce-wraps":2243,"avocado-lime-pops":2244,"peanut-butter-banana-smoothie-usda-kitchen":2245,"moroccan-spiced-chicken-stuffed-sweet-potatoes-with-peppers":2246,"chimichurri-style-bulgur-skillet-with-eggs-and-potatoes":2247,"zucchini-ribbon-salad":2248,"chicken-and-shrimp-pancit-with-cabbage":2249,"salmon-and-spinach-coconut-curry":2250,"ricotta-honey-and-peach-toast":2251,"worcestershire-and-thyme-glazed-parsnips":2252,"smoky-paprika-chicken-stuffed-sweet-potatoes-with-peas":2253,"thai-red-curry-chickpea-tray-bake-with-squash-and-snap-peas":2254,"buffalo-turkey-patties-with-carrots":2255,"salted-mint-and-cumin-lassi-style-cooler":2257,"bulgogi-style-turkey-rolls-with-cucumber":2258,"cauliflower-and-breadcrumb-pasta":2259,"worcestershire-walnuts":2260,"jerk-chicken-stuffed-sweet-potatoes":2261,"edamame-and-miso-toast":2262,"cajun-shrimp-and-pepper-quesadillas":2263,"honey-garlic-turkey-patties-with-carrots":2264,"eggs-baked-in-smoky-pepper-zucchini-with-carrots":2265,"brown-rice-with-cranberries-and-pecans":2266,"kale-and-walnut-pasta":2267,"lemon-oregano-chicken-stuffed-baked-potatoes-with-tomatoes":2268,"peas-with-mint":2269,"blackened-catfish-style-potato-hash":2270,"kiwi-pops":2271,"chili-lime-tuna-patties-with-potatoes":2272,"tuna-melt-quesadillas":2273,"eggs-baked-in-worcestershire-and-thyme-mushrooms-with-leeks":2274,"mushroom-and-pea-curry":2275,"herb-packed-egg-bake-kuku-style":2276,"maple-mustard-barley-skillet-with-eggs-and-parsnips":2277,"chimichurri-style-chicken-stuffed-sweet-potatoes-with-corn":2279,"berbere-chicken-stuffed-sweet-potatoes-with-tomatoes":2280,"caramel-sauce":1990,"couscous-salad-with-chickpeas":1947,"turkey-and-barley-salad":1509,"tuna-noodle-casserole":245,"barley-with-cabbage-and-bacon":123,"turkey-sausage-style-scramble":11,"chorizo-style-turkey-scramble":1666,"pumpkin-parfait":146,"lemon-dill-salmon-skewers":1780,"cajun-sausage-and-rice-stuffed-peppers":1934,"worcestershire-and-thyme-chicken-stuffed-sweet-potatoes-with-peas":1599,"honey-garlic-chicken-stuffed-sweet-potatoes-with-asparagus":1599,"teriyaki-brown-rice-skillet-with-eggs-and-broccoli":1587,"shawarma-spiced-couscous-skillet-with-eggs-and-cauliflower":1873,"mustard-thyme-bulgur-skillet-with-eggs-and-fennel":161,"eggs-baked-in-chimichurri-style-peppers-with-carrots":302,"maple-mustard-turkey-rolls-with-cabbage":385,"maple-mustard-glazed-parsnips":1670,"peach-basil-lemonade":1642,"honey-garlic-beef-patties-with-snap-peas":162};
