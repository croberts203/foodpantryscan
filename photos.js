// Real food photos from Wikimedia Commons, loaded from its servers. One per line: file|license|photographer|folder. Each is of a similar dish, matched by kind of dish and main ingredients.
const PHOTO_ROWS = String.raw`
02023_0153_Roasted_Chicken,_Cucumber_Salad_and_Potatoes.jpg|SA 4.0|Silar|02
Roasted_Chicken_Dinner_Plate,_Broccoli,_Demi_Glace.jpg|SA 3.0|Michael J. Bennett|1b
Grilled_Chicken_Breast_with_Sauteed_Vegetables.jpg|SA 4.0|Sarkar Sayantan|17
Pan_grilled_chicken_Breast.jpg|SA 4.0|Sarkar Sayantan|f5
Chicken_piccata.jpg|BY 2.0|Parkerman & Christie|16
Chicken_marsala_11.jpg|SA 2.5|Mark Pellegrini|fa
Longhorn_Cowboy_Pork_Chops_.jpg|CC0|Bonnachoven|5f
Pork_chops_served.jpg|SA 2.0|Wikimedia Commons|64
The_pork_schnitzel_at_the_Figlmuller_restaurant_in_Vienna,_Austria.jpg|SA 4.0|TravelPhotosNL|82
Chuck_Eye_Steak,_Baton_Rouge.jpg|BY 4.0|Paul Lowry|97
Steak_with_shitaki_mushrooms.jpg|PD|Jon Sullivan|f4
Roasted_potatoes_chicken.jpg|BY 4.0|P1898|92
Roasted_Brussels_Sprouts_with_Kumquats.jpg|SA 2.0|Kelly Sue|5b
Plated_roasted_cauliflower_10.jpg|BY 2.0|Wheeler Cowperthwaite|16
Roasted_Vegetables_(2897937502).jpg|SA 2.0|Mack Male|11
Plat_à_asperges.jpg|SA 4.0|Celeda|7c
2021-02-23_20_32_58_Herb-grilled_salmon,_asparagus_and_broccoli_at_the_Olive_Garden_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg|SA 4.0|Famartin|08
Steckenroth,_salmon_on_baked_vegetables.jpg|CC0|Gerda Arendt|a6
Stir_fried_chicken_with_satay_sauce_-_Stir_Fry_by_CK_2025-04-06.jpg|CC0|Andy Li|51
Cashew_Chicken_(6078860960).jpg|BY 2.0|Jaysin Trevino|7e
Beef_and_broccoli_stir_fry_closeup.jpg|BY 2.0|Joy|86
Broccoli_beef_in_hoisin_sauce_(4667228610).jpg|BY 2.0|jeffreyw|0c
Authentic_Mapo_Tofu.jpg|SA 4.0|Sichuanfoodlover|73
菠萝咕噜肉.jpg|SA 3.0|Walter Grassroot|b7
Sweet_and_sour_pork_with_spring_rolls_(4365585735).jpg|BY 2.0|jeffreyw|c6
Stir-fried_ginger_pork_(8486598866).jpg|BY 2.0|Ruth Hartnup|5a
Jamaican_stir_fry_veg.jpg|SA 4.0|Xaymacan|b4
Spicy_Pork_Bulgogi,_L'Arbre_de_Sel,_Montparnasse,_Paris_002.jpg|BY 2.0|Guilhem Vellut|d2
Chicken_Teriyaki_Nairobi_Kenya_May19_R1600852.jpg|SA 4.0|Timothy A. Gonsalves|9d
Simple_vegetable_soup_2009.jpg|SA 2.0|Scott Teresi|2a
Tomato_soup,_Turkish_style.jpg|SA 4.0|E4024|b5
Minestrone_soup.jpg|SA 2.0|Katrin Morenz|32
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
Sundubu-jjigae_in_Hawaii.jpg|SA 4.0|Pacamah|8d
Corn_cream_soup.jpg|CC0|Fumikas Sagisavas|32
Крем_супа_од_тиквички_3.jpg|SA 4.0|MadMona|2b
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
Lamb_curry_(7035125481).jpg|SA 2.0|pelican|67
Beef_curry_rice_003.jpg|CC0|Ocdp|3b
Cultivated_hamburger,_2013.jpg|BY 4.0|Mosa Meat|9d
NCI_Visuals_Food_Hamburger.jpg|PD|Len Rizzi|62
Cheeseburger.jpg|PD|Renee Comet|4d
Veggie_Burger_(24835249468).jpg|SA 2.0|Zimt Zauberstab|c0
Veggie_burger_on_plate_(Unsplash).jpg|CC0|Markus Spiske|81
Spaghetti_with_a_minimalist_heirloom_tomato_and_basil_sauce.jpg|BY 2.0|naotakem|c6
Spaghettata.JPG|PD|Dr.Conati|33
Spaghetti_Bolognese_-_Figaros,_Brighton_2023-10-06.jpg|CC0|Andy Li|ae
Spaghetti_bolognese_pasta.jpg|SA 4.0|Amin|aa
Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg|SA 4.0|Triplec85|8d
Penne_with_eggplant_and_basil_in_yogurt-tomato_sauce.jpg|SA 4.0|Petar Milošević|3c
Pasta_al_pesto_con_fagiolini_e_patate.jpg|SA 4.0|M&A|4d
Pesto_Pasta_Salad.jpg|BY 2.0|Whitney|3d
Espaguetis_carbonara.jpg|SA 4.0|Javier Somoza|33
Pasta_primavera.jpg|BY 2.0|Jeremy Keith|dd
Monte_Bianco_pasta_(31714137984).jpg|BY 2.0|Ruth Hartnup|7b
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
Eggplant_Lasagna_(Vegitarian)_(1_of_6).jpg|BY 2.0|Wheeler Cowperthwaite|f4
BakedZiti_2025-12-04.jpg|CC0|SpencerWMartin|82
2021_Zapiekanka_ziemniaczana_z_beszamelem.jpg|SA 4.0|Jacek Halicki|8d
Tacos_with_chicken_breast.jpg|SA 4.0|Lauren Stephan|29
Chicken_Tacos_(2382785084).jpg|BY 2.0|Glen Edelson|fe
001_Tacos_de_carnitas,_carne_asada_y_al_pastor.jpg|SA 2.0|Larry Miller|73
Tacos_de_aguja_(costilla)_con_nopales.jpg|SA 4.0|Alejandra Mendoza Santillan|30
Vegetables_and_Black_Bean_Tacos_(7212559656).jpg|BY 2.0|Jennifer|45
Tacos_en_Asadero_Acatlán_de_Juárez_05.jpg|SA 4.0|ProtoplasmaKid|c1
(El_Flaco)_Al_Pastor_Tacos.jpg|BY 2.0|City Foodsters|d1
Shrimp_tacos_-_El_Dorado_Kitchen_-_Sarah_Stierch.jpg|BY 4.0|Missvain|03
Kimchi_fried_rice_1.jpg|BY 2.0|Stacy Spensley|1c
Eggs_and_Green_peppers_fried_rice_(9123923411).jpg|SA 2.0|Kakei.R|fe
Homemade_fried_rice_at_home.jpg|SA 4.0|Geoffreyrabbit|f3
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
Fish_and_chips_plate_with_peas.jpg|SA 4.0|Grendelkhan|be
Liat_Portal_for_Foodie_Disorder_-_Scrambled_eggs_with_spinach.jpg|SA 4.0|HaJunkiyada|85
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
Blueberry_pancakes_(1).jpg|BY 2.0|jeffreyw|aa
Pancakes_with_fruit.jpg|SA 4.0|Nightcrafter|87
Kiwi_Smoothie.jpg|CC0|rawpixel.com|0c
Banana,_Berries_&_Buttermilk_(4389522814).jpg|SA 2.0|Katrin Gilger|60
Mango_lassi_and_Nepalese_milk_tea_at_restaurant_Everest_Dine.jpg|SA 4.0|JIP|57
Mango_Lassi.jpg|SA 4.0|Ayshamarjana|3b
Coffee_and_mango_lassi_at_restaurant_South_Asian_Street_Food.jpg|SA 4.0|JIP|18
Parfait_de_Frutos_Rojos.jpg|SA 4.0|MarcoA01701870|20
Yogurt_parfait_with_granola_and_blueberries_in_shot_glasses_with_silverware_spoons_(17098581522).jpg|BY 2.0|Personal Creations|ec
Avocado_toast_in_Stockholm,_Sweden.jpg|SA 4.0|Jami430|6c
Avocado_toast.jpg|SA 4.0|Pequeño mar|4a
Avocado_tomato_toast_-_Kenwood_Restaurant_-_Sarah_Stierch.jpg|BY 4.0|Missvain|f8
Bruschetta_at_The_Bar_at_MacArthur_Place_-_Sarah_Stierch.jpg|BY 4.0|Missvain|81
Bruschetta_caprese.jpg|SA 4.0|Arnaud 25|e6
Grilled_Cheese_Sandwich_(16938984390).jpg|SA 2.0|Willis Lam|3c
Classic_Grilled_Cheese_Sandwich_(25791331763).jpg|SA 2.0|Willis Lam|25
Grilled_cheese_sandwich_on_white_plate.jpg|SA 3.0|Senator2029|e2
Club-sandwich.jpg|BY 3.0|Memm|bd
Tuna_salad_sandwich_(1).jpg|BY 2.0|jeffreyw|6c
Mmm..._tuna_salad_on_rye.jpg|BY 2.0|jeffreyw|79
Chicken_sandwich.jpg|SA 3.0|Tmannya|0a
Mmm..._BLT_for_me!_(5487341380).jpg|BY 2.0|jeffreyw|b7
Panini_(Mozzarella,_Pesto_&_Tomato)_-_Dyke_Road_Park_Cafe.jpg|CC0|Andy Li|d2
Panini_broodje_2.jpg|SA 4.0|Jari Asselman|09
Ham_and_cheese_sandwich.jpg|BY 2.0|jeffreyw|e4
Smoked_chicken_and_avocado_wrap.jpg|SA 3.0|Takeaway|f8
Falafel_&Tzatziki_Wrap_-_Lavash.jpg|CC0|Andy Li|00
Handmade_Chicken_Shawarma_Wrap_-_Lavash.jpg|CC0|Andy Li|5d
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
Vegetable_pizza_Denpasar_Bali.JPG|BY 3.0|Midori|27
Slow-cooked_stuffed_peppers.jpg|BY 2.0|William Andrus|90
Peppers_stuffed_with_minced_meat_with_tomato_sauce_in_Poznan.jpg|SA 4.0|MOs810|9d
Stuffed_Peppers_Florentine.jpg|CC0|Roundhere44|57
Greek_salad_and_Tzatziki.jpg|SA 4.0|Paasikivi|1b
Caesar-salad.jpg|SA 3.0|Telluride|85
Mixed_Green_Salad_(15977106804).jpg|BY 2.0|Prayitno|3f
Fresh_salad_with_arugula,_cabbage_and_tomato_in_a_glass_bowl.jpg|SA 3.0|Horacio Cambeiro|70
Chicken_salad_with_eggs.jpg|SA 4.0|T. Bjornstad|5c
Shrimp_Cobb_salad_-_Massachusetts.jpg|CC0|Daderot|d1
Classic_spinach_salad.jpg|CC0|Valereee|25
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
Beet_salad_-_Boston,_MA.jpg|CC0|Daderot|57
Wursthall_beet_salad.jpg|PD|J. Kenji López-Alt|48
Nest_of_Carrot_Salad,_by_LadyofProcrastination.jpg|SA 2.0|Melinda|49
Korean-style_carrot.jpg|SA 4.0|Off-shell|cb
Fruktsallad_(Fruit_salad).jpg|SA 3.0|dnm|74
Fruit_salad_with_ice.jpg|SA 4.0|Halima Waziri|12
French_Salade_nicoise_(4520629066).jpg|SA 2.0|Katrin Gilger|f7
Salade_nicoise.jpg|SA 4.0|Canterel|b0
Thai_Beef_Salad_(8476361911).jpg|BY 2.0|Jen Arrr|46
2015_06_07_001_Salatteller.jpg|SA 4.0|Friedrich Haag|25
Poke_bowl_-_Cambridge,_MA.jpg|CC0|Daderot|e6
Bibimbap_at_Micun_Bibimbap,_CapitaMall_Crystal_(20211212122041).jpg|SA 4.0|N509FZ|8f
Gyuu-don_001.jpg|CC0|Ocdp|45
Oyakodon_003.jpg|CC0|Ocdp|29
MashedPotatoes.jpg|PD|Renee Comet|39
Garlic_Wasabi_Red_Skin_Mashed_Potatoes_-_11974272144.jpg|BY 2.0|Thriving Vegetarian|c5
Mashed_Sweet_Potatoes_(140491569).jpeg|BY 3.0|J Doll|c9
Willi's_Seafood_&_Raw_Bar_-_March_2025_-_Sarah_Stierch_01.jpg|CC0|Missvain|f8
Prinzessbohnen_Butter_Schweinsbach.jpg|SA 4.0|Benreis|f5
Collard_greens_on_a_stovetop.jpg|SA 4.0|Nolabob|90
Birds_Eye_Steamfresh_Super_Sweet_Corn_-_November_2023_-_Sarah_Stierch.jpg|BY 4.0|Missvain|9b
Bamya_dish_from_Turkey.jpg|SA 4.0|E4024|b7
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
Chocolate_Muffins_(4671054347).jpg|SA 2.0|Katrin Gilger|9f
Cornbread_2.jpg|BY 4.0|EvanProdromou|2d
Солени_мафини_со_сирење.jpg|SA 4.0|Viktorija N. Ivanov|f4
Banana_bread_slices.jpg|BY 4.0|Shisma|55
Banana_bread_3.jpg|BY 4.0|Shisma|ea
02_Mmm..._apple_raisin_hazelnut_crisp.jpg|BY 2.0|jeffreyw|21
Apple_Goodie_crisp.JPG|SA 3.0|JamieS93|a1
Apple_and_berry_crumble_with_vanilla_ice_cream_-_Fish_Market_-_New_Street_-_London_2025-02-14.jpg|SA 2.0|Haydn Blackey|16
Blackberry,_apple_and_blueberry_crumble_(21631519575).jpg|BY 2.0|Ruth Hartnup|c4
Peach_Cobbler_2.jpg|CC0|Lisafern|33
Choc-Chip-Cookie.jpg|PD|Evan-Amos|16
Chocolate_chip_cookies_on_cutting_board.jpg|CC0|Mshuang2|ae
Oatmeal_Cookies_with_orange_zest,_golden_raisins,_and_chocolate_chips.jpg|BY 2.0|Paul Martin|09
High_Fiber_Oatmeal_Raisin_Chocolate_Chip_Cookies_on_a_plate.jpg|BY 2.0|Joe Foodie|78
Peanut_butter_cookies,_September_2009.jpg|BY 2.0|Janet Hudson|24
Peanut_Butter_Cookies_(4000565959).jpg|SA 2.0|Katrin Gilger|79
Vegan_Ginger_Snap_Cookies_(6113556713).jpg|SA 2.0|Veganbaking.net|b5
Shortbread_fingers.jpg|SA 2.5|Dave souza|d4
Granola_bars.jpg|CC0|LironOmri12|97
Granola_Landscape_(4423948642).jpg|BY 2.0|Jeremy Bronson|67
Strawberry_Frozen_Yogurt_(2552806737).jpg|BY 2.0|thebittenword.com|5b
Paleta_de_hielo_de_sandía.jpg|SA 4.0|Ehécatl Cabrera|e8
Chuuuuuuskiiii!!.jpg|SA 4.0|Arshita Singhal|4c
Fruit_ice_lollies_(8588758339).jpg|BY 2.0|Lablascovegmenu|b7
Beef_stew_2.jpg|SA 4.0|3steph14|75
Irish_Beef_Stew_(34046928633).jpg|SA 2.0|A Healthier Michigan|d8
Beef_stew_Kurofunetei.jpg|SA 4.0|さえぼー|84
02021_1020_(2)_Goulash_soup_of_Poland.jpg|SA 4.0|Silar|cb
Bœuf_bourguignon_06.JPG|SA 4.0|Arnaud 25|b3
African_Chicken_Peanut_Stew_(37673757141).jpg|SA 2.0|A Healthier Michigan|e8
Bowl_of_chili.jpg|SA 2.5|Carstor|50
Flickr_-_cyclonebill_-_Chili_con_carne_(2).jpg|SA 2.0|cyclonebill|61
Bone-in_Irish_lamb_stew_made_with_-guiness_and_red_wine_骨つきラム入り、-ギネス_と赤ワインで煮込んだアイリッシュシチュー_-stpatricksday_-聖パトリックの日.jpg|BY 2.0|naotakem|dc
Lamb_stew_-_Massachusetts.jpg|CC0|Daderot|c0
Chicken_Veg_Tagine_Rabat_Nov25_A7CR_08908.jpg|SA 4.0|Timothy A. Gonsalves|87
Gumbo-_Stu_Spivak.jpg|SA 2.0|stu_spivack|51
Ragoût_de_Porc_(Pork_Stew).jpg|SA 3.0|Hoyabird8|68
Vegetable_and_pork_stew_(2236622960).jpg|SA 2.0|pelican|ab
Chicken_adobo.jpg|BY 2.0|dbgg1979|38
Argentine_Red_Bean_Stew_with_Chorizo_and_Bacon_(91617).jpg|SA 3.0|Horacio Cambeiro|38
Falafel_(49728839526).jpg|SA 2.0|やましこ|25
Potato_pancakes_Hungarian_style,_Brisbane,_2024.jpg|SA 4.0|Kgbo|cf
RotisserieChicken.jpg|BY 3.0|Joe Schneid|3d
Chocolate_truffle_-_Delacre.jpg|SA 3.0|M0tty|c1
`;
const PHOTO_OF = {"classic-roast-chicken":293,"pasta-with-tomatoes-and-basil":72,"baked-ziti":100,"black-bean-tacos":106,"thai-red-curry-shrimp":55,"tuna-white-bean-salad":221,"slow-cooker-pulled-pork":27,"falafel-spiced-chickpea-patties":291,"vegetable-frittata":131,"buttermilk-pancakes":138,"overnight-oats":147,"breakfast-tacos":106,"bacon-and-egg-skillet":127,"grilled-chicken-salad":189,"vinegar-coleslaw":217,"green-beans-with-almonds":232,"skillet-cornbread":252,"guacamole":239,"oyakodon-chicken-and-egg-bowl":227,"gyudon-beef-bowl":226,"vegetable-yakisoba":98,"sesame-cucumber-salad":210,"lemongrass-chicken-noodle-bowls":85,"aloo-gobi":53,"mapo-style-tofu":22,"garlic-green-beans":232,"pancit-noodles":94,"filipino-garlic-fried-rice":114,"ratatouille":236,"coq-au-vin":285,"tuna-ni-oise-salad":220,"tabbouleh":195,"shrimp-touff-e":55,"shrimp-creole":55,"jollof-rice":114,"moroccan-chicken-tagine":285,"moroccan-lentil-and-chickpea-soup":37,"german-potato-soup":47,"potato-pancakes":292,"irish-soda-bread":255,"moqueca-fish-stew":64,"weeknight-feijoada":290,"black-bean-arepas":106,"apple-coffee-cake":255,"black-bean-burgers-usda-kitchen":70,"chicken-salad-and-peach-sandwich":159,"chicken-stew":285,"chicken-stir-fry":28,"chickpea-dip":238,"classic-macaroni-and-cheese":91,"curtido-salvadore-o-cabbage-salad-":217,"harvest-vegetable-salad":217,"homestyle-biscuits":247,"julia-s-saut-ed-steamed-collards":233,"lemon-potatoes":11,"overnight-oatmeal-with-berries":147,"potato-cakes":292,"red-beans-and-rice-usda-kitchen":58,"red-potato-salad":207,"roasted-potatoes":11,"seared-greens":233,"spanish-rice":114,"summer-vegetable-spaghetti":77,"vegetarian-spaghetti-sauce":73,"winter-crisp":257,"chicken-and-broccoli-stir-fry":28,"orange-chicken-stir-fry":28,"sweet-and-sour-chicken-skillet":28,"five-vegetable-stir-fry":26,"moo-shu-style-pork":27,"teriyaki-chicken-stir-fry":28,"gochujang-chicken-stir-fry":28,"peanut-chicken-stir-fry":28,"chili-chicken-indo-chinese-style":28,"peruvian-style-chicken-saltado":28,"beef-vindaloo-style-curry":66,"goan-style-fish-curry":64,"coconut-shrimp-curry":55,"kidney-bean-curry-rajma-style":58,"black-eyed-style-white-bean-curry":58,"chicken-and-lentil-dhansak-style-curry":48,"cabbage-and-potato-curry":53,"thai-pumpkin-curry-with-shrimp":55,"thai-red-curry-beef-and-potato":66,"thai-squash-and-spinach-curry":51,"red-curry-pork-and-green-beans":52,"red-curry-fish":64,"japanese-style-beef-curry":66,"coconut-fish-curry-with-peppers-island-style":64,"curried-shrimp-and-pineapple":55,"pumpkin-and-black-bean-curry-island-style":58,"kenyan-style-coconut-beans":58,"east-african-fish-in-coconut":64,"squash-and-green-beans-in-coconut-ginataan-style":55,"corn-and-potato-chowder":45,"broccoli-cheddar-soup":33,"bacon-potato-and-cabbage-soup":39,"vegetable-barley-soup":29,"cabbage-soup":29,"split-style-lentil-and-ham-soup":37,"crab-and-corn-soup":45,"zucchini-tomato-and-pasta-soup":46,"tomato-and-basil-tortellini-soup":30,"red-lentil-and-lemon-soup":37,"lentil-and-spinach-soup":37,"potato-and-leek-soup-with-thyme":47,"french-green-bean-and-ham-soup":39,"soft-tofu-soup-with-kimchi":44,"german-green-bean-soup":39,"leek-and-potato-soup-with-cheddar":47,"irish-bacon-and-cabbage-soup":39,"west-african-chicken-and-peanut-soup":280,"moroccan-carrot-and-chickpea-soup":29,"red-bean-and-sausage-soup":34,"cincinnati-style-chili-over-pasta":282,"buffalo-chicken-chili":285,"chicken-stew-with-root-vegetables":285,"chicken-cassoulet-style-stew":290,"chicken-with-mustard-and-leeks":285,"chicken-cacciatore":285,"sausage-and-pepper-stew":290,"chicken-tinga-style-stew":285,"chicken-with-olives-and-lemon":285,"persian-style-herb-and-bean-stew":277,"white-beans-with-sausage-spanish-style":290,"creole-fish-court-bouillon-style":64,"jamaican-stew-peas-with-beef":277,"trinidad-style-stew-chicken":285,"dominican-style-braised-chicken":285,"brazilian-style-black-bean-and-pork-stew":290,"colombian-style-chicken-stew":285,"chicken-paprika-stew":285,"chicken-and-leek-stew":285,"chicken-street-tacos":103,"shrimp-tacos-with-cabbage":109,"sweet-potato-and-black-bean-tacos":106,"lentil-walnut-tacos":106,"chicken-and-corn-tacos":103,"refried-bean-and-egg-tacos":106,"pinto-bean-and-cabbage-tacos":106,"pulled-chicken-tacos-with-green-chiles":103,"jerk-chicken-tacos":103,"jerk-shrimp-tacos-with-mango":109,"caribbean-black-bean-and-plantain-tacos":106,"barbecue-chicken-tacos":103,"thai-peanut-chicken-tacos":103,"tandoori-chicken-tacos":103,"steak-burrito-bowls":226,"salmon-rice-bowls":224,"kimchi-and-egg-rice-bowls":225,"steak-and-roasted-broccoli-bowls":226,"chimichurri-steak-bowls":226,"sesame-beef-and-broccoli-bowls":226,"quinoa-tabbouleh":196,"lentil-and-feta-salad":204,"black-bean-and-corn-quinoa-salad":202,"avocado-and-quinoa-salad":196,"broccoli-quinoa-salad":196,"butternut-squash-and-couscous-salad":198,"blueberry-quinoa-salad":196,"spiced-bulgur-and-chickpea-salad":195,"tahini-lentil-salad":204,"herbed-bulgur-with-dates":195,"brown-rice-and-cucumber-sesame-salad":211,"pesto-barley-salad":191,"smoky-chickpea-and-bulgur-salad":195,"lentil-salad-with-mustard-dressing":204,"lentil-and-goat-cheese-salad":204,"peruvian-style-quinoa-and-corn-salad":196,"spinach-salad-with-bacon-and-egg":194,"steak-salad-with-blue-cheese":222,"buffalo-chicken-salad":189,"shrimp-and-avocado-salad":193,"peach-and-mozzarella-salad":213,"egg-and-potato-salad-on-greens":208,"chicken-caesar-style-salad":189,"white-bean-and-tuna-salad-on-arugula":221,"fajita-steak-salad":222,"chinese-style-chicken-salad":189,"thai-beef-salad":222,"thai-mango-salad-with-shrimp":193,"thai-chicken-and-cabbage-salad":189,"vietnamese-chicken-and-cabbage-salad":189,"vietnamese-beef-and-herb-salad":222,"chicken-shawarma-salad":189,"tuna-egg-and-tomato-salad-spanish-style":220,"curried-chicken-salad-on-greens":189,"pineapple-and-shrimp-salad":193,"avocado-and-mango-salad-island-style":210,"german-cucumber-and-dill-salad":210,"chimichurri-steak-salad":222,"pasta-with-olives-and-capers":73,"pesto-pasta-with-green-beans-and-potatoes":78,"shrimp-scampi-style-pasta":83,"gnocchi-with-spinach-and-mushrooms":93,"tortellini-with-pesto-and-tomatoes":92,"pasta-with-brussels-sprouts-and-bacon":80,"pasta-with-fresh-tomatoes-and-feta":77,"gluten-free-lemon-shrimp-pasta":83,"stovetop-mac-and-cheese":91,"mac-and-cheese-with-broccoli":91,"beef-and-pepper-chow-mein-style-noodles":97,"hoisin-chicken-noodles":85,"miso-butter-mushroom-noodles":95,"gochujang-butter-noodles":95,"thai-basil-beef-noodles":97,"pad-see-ew-style-chicken-noodles":85,"garlic-butter-noodles-vietnamese-american-style":95,"filipino-style-sweet-spaghetti":74,"chicken-and-mustard-cream-pasta":85,"tikka-masala-style-pasta":85,"cabbage-and-noodle-skillet":95,"mushroom-and-noodle-skillet-german-style":95,"collards-and-bacon-pasta":80,"coconut-shrimp-pasta-island-style":83,"spinach-and-ricotta-pasta-bake":100,"mushroom-and-white-bean-pasta-bake":100,"three-cheese-pasta-bake":100,"baked-mac-and-cheese-with-cauliflower":91,"ham-and-leek-pasta-gratin":101,"chicken-and-grape-pasta-salad":85,"egg-macaroni-salad":90,"broccoli-cheddar-pasta-salad":88,"blt-pasta-salad":89,"greek-yogurt-pasta-salad-with-cucumber":88,"avocado-and-corn-pasta-salad":89,"tuna-and-olive-pasta-salad":89,"roasted-pepper-and-arugula-pasta-salad":88,"shrimp-and-dill-pasta-salad":83,"mushroom-rice-pilaf":114,"garlic-herb-rice":114,"lemon-pepper-rice":114,"green-rice-with-spinach":114,"cilantro-lime-rice":114,"green-chile-rice":114,"lemon-dill-rice":114,"greek-spinach-rice":114,"tomato-and-feta-rice":114,"cumin-rice":114,"vegetable-pulao":114,"shrimp-fried-rice":113,"pineapple-fried-rice-with-shrimp":113,"ham-and-cheddar-scramble":127,"spinach-and-mushroom-scramble":126,"bacon-tomato-and-cheddar-scramble":127,"western-scramble":127,"potato-and-bacon-scramble":127,"spinach-and-feta-scramble":126,"eggs-with-garlic-greens":126,"scrambled-eggs-with-asparagus-and-ham":127,"broccoli-and-cheddar-frittata":131,"zucchini-and-parmesan-frittata":131,"spinach-and-cheddar-egg-muffins":253,"ham-and-pepper-egg-muffins":253,"bacon-and-tomato-egg-muffins":253,"black-bean-and-salsa-egg-muffins":253,"green-chile-egg-muffins":253,"ham-and-cabbage-hash":11,"bubble-and-squeak":11,"potato-hash-with-feta-and-olives":11,"blueberry-almond-oatmeal":135,"pumpkin-spice-oatmeal":134,"cranberry-orange-oatmeal":135,"cherry-almond-oatmeal":135,"pear-and-ginger-oatmeal":135,"oatmeal-raisin-cookie-style-oatmeal":134,"applesauce-oatmeal":134,"spiced-banana-oatmeal-island-style":134,"mango-cashew-oatmeal":135,"date-and-tahini-oatmeal":134,"blueberry-lemon-overnight-oats":147,"strawberry-cheesecake-overnight-oats":147,"peanut-butter-and-jam-overnight-oats":147,"banana-bread-overnight-oats":133,"banana-walnut-pancakes":138,"oatmeal-raisin-pancakes":138,"zucchini-pancakes-savory":138,"applesauce-pancakes":138,"oat-milk-banana-pancakes":138,"corn-and-cheddar-griddle-cakes":138,"kimchi-pancakes":138,"zucchini-and-scallion-pancakes-korean-style":138,"apple-and-raisin-pancakes-german-style":138,"strawberry-banana-smoothie":142,"grape-and-kiwi-smoothie":141,"raspberry-lemon-smoothie":142,"savory-yogurt-with-cucumber-and-olives":241,"barbecue-chicken-melt":159,"buffalo-chicken-melt":159,"caprese-panini":162,"pesto-chicken-panini":159,"zucchini-and-ricotta-panini":162,"tomato-arugula-and-goat-cheese-panini":162,"croque-style-ham-and-swiss":163,"chicken-salad-sandwich":159,"chicken-salad-with-grapes-and-pecans":159,"blt":160,"tuna-and-white-bean-sandwich":158,"turkey-club-style-sandwich":156,"curried-chicken-salad-sandwich":159,"tomato-mozzarella-and-pesto-sandwich":161,"greek-chicken-pita":159,"chicken-banh-mi-style-sandwich":159,"chicken-torta-style-sandwich":159,"coronation-style-chicken-sandwich":159,"ham-radish-and-cream-cheese-sandwich":163,"deviled-ham-sandwich":160,"southwest-chicken-wraps":166,"chicken-and-rice-burritos":166,"classic-beef-burgers":68,"black-bean-burgers":70,"beet-and-black-bean-burgers":70,"sweet-potato-and-white-bean-burgers":70,"chickpea-and-carrot-burgers":71,"quinoa-and-black-bean-burgers":70,"white-bean-and-basil-burgers":70,"korean-style-beef-burgers":68,"teriyaki-style-burgers-with-pineapple":68,"spicy-bean-and-corn-burgers":70,"kofta-style-beef-burgers-in-pita":68,"falafel-style-burgers":71,"chickpea-and-spinach-masala-burgers":71,"black-bean-island-burgers-with-mango":70,"gnocchi-tomato-and-mozzarella-sheet-pan":93,"gnocchi-and-broccoli-sheet-pan":93,"hoisin-salmon-and-broccoli":16,"moroccan-spiced-salmon-and-carrots":17,"shrimp-skewers-with-coriander":176,"red-curry-shrimp-skewers":176,"jerk-shrimp-skewers":176,"chili-lime-shrimp-skewers":176,"white-pizza-with-spinach":183,"mushroom-and-goat-cheese-flatbread":184,"bacon-corn-and-tomato-flatbread":181,"peach-and-goat-cheese-flatbread":180,"refried-bean-tostada-pizzas":181,"spinach-and-feta-flatbread":183,"avocado-toast-with-egg":149,"avocado-corn-and-bacon-toast":148,"tomato-and-basil-bruschetta":151,"ricotta-and-pesto-toast":152,"welsh-rarebit-style-toast":152,"eggplant-stuffed-with-beef":186,"vegetarian-stuffed-peppers-with-black-beans":187,"hoisin-chicken-lettuce-wraps":168,"black-bean-lettuce-wraps":169,"buffalo-chicken-lettuce-wraps":168,"jerk-chicken-lettuce-wraps":168,"roasted-brussels-sprouts-with-maple":12,"garlic-roasted-potatoes":11,"roasted-cauliflower-with-paprika":13,"roasted-green-beans-with-garlic":232,"roasted-brussels-sprouts-with-bacon":12,"oven-potato-wedges":11,"roasted-asparagus-with-parmesan":15,"roasted-cauliflower-with-pesto":13,"greek-lemon-potatoes":11,"roasted-cauliflower-with-tahini":13,"curry-roasted-cauliflower":13,"roasted-potatoes-with-turmeric-and-cumin":11,"gochujang-roasted-brussels-sprouts":12,"chili-lime-roasted-cauliflower":13,"roasted-potatoes-with-bacon-and-onion":11,"roast-potatoes-with-sage-and-onion":11,"paprika-potatoes-bravas-style":11,"garlic-saut-ed-spinach":231,"green-beans-with-bacon":232,"buttered-corn-with-scallions":234,"creamed-spinach":231,"creamed-corn-with-peppers":234,"kale-with-raisins-and-walnuts":233,"greens-with-oyster-sauce":233,"miso-butter-green-beans":232,"sesame-spinach":231,"green-beans-with-cumin-and-coconut":232,"curried-corn-and-peas":234,"collard-greens-with-vinegar":233,"okra-and-tomatoes":235,"maque-choux-style-corn":234,"collards-with-peanuts-and-tomato":233,"ethiopian-style-greens":233,"brazilian-style-garlic-collards":233,"greens-in-coconut-milk":233,"green-beans-with-ham":232,"mashed-sweet-potatoes-with-maple":230,"coconut-mashed-sweet-potatoes":230,"broccoli-slaw":217,"classic-potato-salad":208,"beet-and-apple-slaw":214,"cucumber-and-dill-salad-with-sour-cream":210,"peanut-slaw":217,"cucumber-salad-with-peanuts":210,"sesame-cabbage-slaw":217,"carrot-and-radish-slaw":217,"spicy-cucumber-salad":210,"tomato-and-onion-salad":212,"lentil-and-tomato-side-salad":204,"cucumber-raita":210,"carrot-salad-with-lemon-and-cumin":217,"french-carrot-salad":217,"potato-and-green-bean-salad":207,"potato-salad-with-bacon":207,"mustard-slaw":217,"cajun-potato-salad":208,"moroccan-style-carrot-salad":217,"roasted-pepper-and-tuna-salad":221,"baba-ganoush":243,"avocado-yogurt-dip":239,"ranch-style-yogurt-dip":242,"spinach-artichoke-dip-cold":246,"banana-nut-muffins":247,"pumpkin-muffins":247,"apple-cinnamon-muffins":247,"carrot-raisin-muffins":247,"cranberry-orange-muffins":247,"double-chocolate-muffins":251,"oatmeal-raisin-muffins":247,"zucchini-muffins":247,"peach-muffins":247,"cherry-almond-muffins":247,"maple-walnut-muffins":247,"banana-oat-muffins":247,"applesauce-muffins":247,"pear-and-ginger-muffins":247,"pumpkin-bread-loaf":255,"zucchini-bread-loaf":255,"cranberry-walnut-loaf":255,"lemon-yogurt-loaf":255,"mocha-chip-muffins":251,"pecan-sweet-potato-loaf":255,"date-and-walnut-loaf":255,"raisin-and-orange-loaf":255,"apple-crisp":257,"peach-crisp":260,"blueberry-crisp":259,"strawberry-crisp":259,"almond-flour-berry-crisp":259,"oatmeal-raisin-cookies":263,"pumpkin-cookies":267,"gingerbread-style-cookies":267,"peanut-butter-oat-bars":270,"oat-and-jam-bars":270,"shortbread-style-cookies":268,"mocha-bites":294,"chocolate-peanut-butter-bites":294,"sunflower-date-bites":294,"berry-yogurt-pops":274,"watermelon-lime-pops":272,"berry-frozen-yogurt":271,"mango-lime-pops":273,"mango-yogurt-pops-kulfi-style":273,"creamy-mango-and-pineapple-salad":216,"coconut-chickpea-curry":56,"weeknight-beef-chili":281,"spaghetti-with-meat-sauce":75,"beef-and-broccoli":20,"peanut-noodles":98,"tuna-melt":158,"pork-chops-with-apples":6,"hummus-and-vegetables":237,"lentil-vegetable-soup":37,"cauliflower-fried-rice-with-egg":111,"baked-apples-with-oats":256,"chocolate-chip-cookies":261,"flourless-peanut-butter-cookies":265,"tofu-miso-soup":40,"beef-bulgogi":21,"japchae-glass-noodles":95,"spicy-korean-chicken-stew":289,"vietnamese-shaking-beef":20,"shrimp-pad-thai":96,"thai-yellow-curry-with-potatoes":48,"chana-masala":57,"palak-paneer":62,"lamb-curry-with-yogurt":65,"chicken-adobo":289,"chicken-souvlaki":172,"shish-tawook":173,"fattoush":190,"vegetable-gumbo-with-greens":35,"west-african-peanut-stew":280,"colcannon":228,"lomo-saltado":21,"baked-pork-chops":7,"banana-walnut-oatmeal-usda-kitchen":133,"cucumber-yogurt-and-herb-dip":241,"elaine-s-green-mash-potatoes":229,"fish-with-spinach":122,"greek-pork-chops":6,"lentil-barley-soup":29,"mango-shake":143,"peach-apple-crisp":260,"ratatouille-usda-kitchen":14,"spinach-tomatoes-and-corn":231,"stir-fried-beef":20,"beef-and-pepper-stir-fry":21,"beef-with-snow-peas":20,"ginger-beef-with-carrots":21,"miso-butter-mushroom-and-beef-stir-fry":20,"beef-and-zucchini-korean-style":21,"lemongrass-beef-and-beans":20,"lime-pepper-steak-and-onions":21,"steak-and-mushroom-stir-fry":20,"chicken-and-spinach-curry":48,"chickpea-and-potato-curry":56,"lamb-and-spinach-curry-saag-style":65,"lamb-rogan-josh-style-curry":65,"paneer-and-pea-curry":63,"paneer-butter-style-curry":62,"lamb-keema-with-potatoes":65,"sweet-potato-and-chickpea-curry":56,"chicken-korma":48,"coconut-chicken-curry":48,"thai-red-curry-chicken":48,"japanese-style-chicken-curry":48,"jamaican-style-curry-chicken":48,"trinidad-style-chickpea-and-potato-curry":56,"ethiopian-style-chicken-stew":49,"ethiopian-style-potatoes-carrots-and-cabbage":54,"filipino-style-chicken-curry":48,"curry-house-chicken-balti-style":48,"coronation-style-chicken-curry":48,"beef-and-barley-soup":42,"ham-and-white-bean-soup":35,"smoked-sausage-and-kale-soup":38,"zucchini-and-corn-soup":46,"cauliflower-chowder":32,"italian-sausage-and-tortellini-soup":286,"italian-lentil-and-tomato-soup":37,"sausage-bean-and-kale-soup":34,"mexican-style-vegetable-soup":45,"greek-lentil-soup":29,"spanish-garlic-and-white-bean-soup":36,"beef-and-spinach-noodle-soup":43,"miso-mushroom-soup-with-tofu":41,"vietnamese-beef-noodle-soup":42,"korean-style-beef-and-radish-soup":43,"sauerkraut-and-sausage-soup":38,"caribbean-pumpkin-and-black-bean-soup":36,"brazilian-style-kale-and-sausage-soup":38,"filipino-beef-and-corn-soup":42,"collard-and-white-bean-soup-with-ham":35,"smoky-pork-and-corn-chili":287,"bacon-and-bean-chili":281,"pork-ragu-over-polenta":288,"pork-chili-verde":287,"greek-chickpea-stew":56,"eggplant-and-chickpea-stew":56,"moroccan-vegetable-tagine":56,"ghanaian-style-chickpea-and-peanut-stew":56,"berbere-chickpea-stew":56,"spanish-chickpea-and-spinach-stew":56,"spanish-pork-and-pepper-stew":288,"brown-stew-chicken":289,"pork-and-sauerkraut-stew":287,"korean-braised-chicken-with-sweet-potato":289,"red-braised-pork":288,"braised-chicken-and-mushrooms":289,"filipino-pork-and-pineapple-stew":287,"filipino-chicken-and-tomato-stew":289,"steak-tacos-with-onion-and-cilantro":107,"korean-beef-tacos":105,"buffalo-chicken-tacos":102,"philly-steak-tacos":107,"greek-picnic-couscous-salad":199,"brown-rice-and-pinto-bean-salad":201,"cranberry-walnut-quinoa-salad":197,"kale-and-quinoa-salad":197,"jeweled-couscous":216,"sesame-edamame-quinoa-salad":196,"thai-peanut-quinoa-salad":196,"cobb-salad":192,"barbecue-chicken-salad":202,"beet-and-orange-salad":215,"antipasto-salad":223,"southwest-chicken-salad":202,"edamame-and-avocado-salad":211,"chopped-cucumber-and-tomato-salad":190,"spiced-chickpea-and-spinach-salad":206,"green-bean-and-tomato-salad":212,"paprika-chicken-and-corn-salad":192,"watermelon-and-feta-salad":218,"avocado-corn-and-tomato-salad":190,"penne-with-tomato-cream-sauce":82,"spicy-tomato-penne":82,"pasta-with-peas-and-ham":80,"chicken-pesto-pasta":86,"gluten-free-pasta-with-broccoli-and-chicken":85,"buffalo-chicken-pasta":86,"barbecue-chicken-pasta":86,"greek-shrimp-and-tomato-pasta":84,"creamy-green-chile-chicken-pasta":86,"garlic-sesame-noodles":98,"peanut-noodles-with-cucumber":98,"shrimp-and-vegetable-lo-mein":94,"edamame-and-ginger-noodles":98,"gochujang-beef-noodles":76,"coconut-curry-noodles-with-shrimp":94,"peanut-rice-noodles-with-vegetables":98,"pasta-with-yogurt-and-spiced-beef":75,"toasted-noodle-style-pasta-with-shrimp":94,"baked-pasta-with-eggplant":99,"ham-and-pea-pasta-salad":80,"tortellini-salad":89,"asparagus-and-lemon-pasta-salad":81,"sesame-noodle-salad":98,"peanut-noodle-salad":98,"thai-noodle-salad-with-shrimp":94,"filipino-style-chicken-macaroni-salad":86,"carrot-rice-with-cinnamon":118,"southwest-fried-rice":112,"ham-potato-and-swiss-frittata":130,"sausage-and-pepper-frittata":128,"potato-and-rosemary-frittata":132,"green-chile-and-potato-frittata":130,"cajun-sausage-frittata":129,"curried-potato-and-pea-hash":231,"apple-cinnamon-oatmeal":134,"carrot-cake-oatmeal":134,"maple-pecan-oatmeal":134,"sweet-potato-pie-style-oatmeal":134,"chai-spiced-oatmeal":134,"moroccan-spiced-oatmeal-with-dates-and-orange":134,"pumpkin-pancakes":136,"whole-wheat-pancakes":137,"apple-cinnamon-pancakes":136,"carrot-cake-pancakes":136,"peach-pancakes":136,"sweet-potato-pancakes":136,"peanut-butter-pancakes":136,"yogurt-pancakes":137,"pear-and-ginger-pancakes":136,"cornmeal-pancakes":136,"coconut-pancakes":136,"banana-pancakes-caribbean-style":137,"orange-and-ricotta-pancakes":137,"sweet-corn-pancakes":137,"carrot-and-orange-smoothie":144,"mango-lassi":143,"turmeric-and-mango-smoothie":144,"coconut-mango-smoothie":143,"berry-crunch-parfait":146,"ricotta-and-berry-bowl":146,"tuna-and-cheddar-melt-with-pickles":158,"tuna-salad-sandwich":157,"ham-and-swiss-sandwich":160,"tuna-and-olive-sandwich-italian-style":158,"chicken-caesar-style-wraps":166,"buffalo-chicken-wraps":166,"barbecue-chicken-wraps":166,"chicken-apple-and-walnut-wraps":166,"greek-chicken-wraps":166,"chickpea-and-feta-wraps":165,"hummus-style-chickpea-wraps":167,"chicken-shawarma-style-wraps":166,"thai-peanut-chicken-wraps":166,"sesame-chicken-wraps":166,"curried-chicken-wraps":166,"curried-chickpea-and-mango-wraps":165,"jerk-style-chicken-wraps-with-mango":164,"chicken-pesto-wraps":166,"salmon-and-asparagus-sheet-pan":17,"lemon-garlic-baked-cod":124,"crispy-breadcrumb-cod":122,"baked-fish-with-creamed-style-spinach":124,"almond-crusted-fish":122,"parmesan-crusted-fish":124,"baked-fish-with-tomatoes-and-olives":122,"fish-with-artichokes-and-capers":124,"greek-baked-fish-with-feta":122,"chili-lime-baked-fish":124,"baked-fish-with-salsa":122,"soy-ginger-cod":124,"coconut-lime-fish":122,"tandoori-style-baked-fish":124,"mustard-and-turmeric-fish":122,"fish-with-peppers-and-onions-escovitch-style":124,"cajun-baked-fish":122,"fish-with-tahini-sauce":124,"baked-fish-with-peppers-and-paprika":122,"fish-with-fennel-and-tomato":124,"moroccan-style-baked-fish":122,"fish-with-avocado-and-lime-salsa":124,"honey-garlic-pork-chops":7,"pork-chops-with-peach-pan-sauce":6,"cranberry-pork-chops":7,"smothered-pork-chops":6,"cherry-pork-chops":7,"chicken-with-kale-and-white-beans":4,"pork-chops-with-cabbage-and-apple":6,"pork-chops-with-peppers-and-vinegar":7,"pork-chops-with-leeks-and-mustard":6,"pork-chops-with-oregano-and-lemon":7,"green-chile-pork-chops":6,"garam-masala-pork-chops-with-peas":7,"ginger-soy-pork-chops":6,"jerk-pork-chops-with-pineapple":7,"mojo-style-pork-chops":6,"pork-with-peppers-and-paprika":7,"pork-chops-with-mustard-and-onions":6,"pork-chops-with-sauerkraut-and-apple":7,"pepper-jelly-style-pork-chops":6,"pineapple-soy-pork-chops":7,"greek-chicken-kebabs-with-zucchini":172,"greek-pork-skewers":177,"yogurt-marinated-chicken-kebabs":173,"steak-kebabs-with-allspice":171,"steak-and-mushroom-kebabs":171,"barbecue-chicken-and-pineapple-skewers":172,"honey-mustard-chicken-skewers":173,"maple-pork-and-peach-skewers":178,"tandoori-chicken-tikka":172,"jerk-chicken-and-pineapple-skewers":173,"bulgogi-style-beef-skewers":170,"lemongrass-beef-skewers":171,"peanut-spiced-beef-skewers-suya-style":171,"peri-peri-style-chicken-skewers":172,"filipino-style-barbecue-pork-skewers":177,"paprika-pork-skewers":178,"beef-skewers-with-vinegar-and-cumin-anticucho-style":170,"rosemary-chicken-skewers":173,"caprese-style-chicken-skewers":172,"eggplant-and-ricotta-pita-pizza":179,"ham-and-pineapple-pita-pizza":179,"greek-pita-pizza":182,"avocado-toast-with-tomato":150,"cottage-cheese-and-tomato-toast":152,"avocado-egg-and-lime-toast":149,"classic-stuffed-peppers":185,"taco-stuffed-peppers":185,"classic-mashed-potatoes":228,"garlic-mashed-potatoes":229,"sour-cream-and-scallion-mashed-potatoes":228,"cheddar-mashed-potatoes":229,"buttermilk-mashed-potatoes":228,"olive-oil-mashed-potatoes":229,"mashed-potatoes-with-leeks":228,"miso-mashed-potatoes":229,"mashed-potatoes-with-goat-cheese":228,"creamy-coleslaw":209,"three-bean-salad":200,"garlicky-smashed-cucumbers":211,"chickpea-and-herb-salad":206,"cucumber-and-tomato-salad-with-ginger":212,"classic-hummus":237,"roasted-pepper-hummus":237,"beet-hummus":237,"white-bean-and-rosemary-dip":244,"sun-dried-tomato-and-white-bean-dip":244,"pesto-white-bean-dip":244,"tzatziki":242,"black-bean-dip":245,"avocado-and-corn-salsa":240,"pinto-and-corn-cowboy-caviar":245,"cheddar-and-scallion-muffins":253,"ham-and-cheddar-muffins":253,"banana-bread-loaf":254,"banana-coconut-loaf":254,"apple-cranberry-crisp":256,"apple-pecan-crisp":256,"peach-and-blueberry-crisp":260,"double-chocolate-cookies":262,"peanut-butter-cookies":266,"almond-flour-chocolate-chip-cookies":261,"date-and-walnut-bars":269,"berry-and-melon-salad":219,"waldorf-style-fruit-salad":218,"rainbow-fruit-salad":219,"creamy-fruit-salad":218,"autumn-fruit-salad":219,"melon-with-lime-and-chili":218,"tropical-fruit-salad":219,"mango-and-melon-salad-with-ginger":218,"fruit-chaat-style-salad":219,"salpicon-style-fruit-cup":218,"butter-style-chicken-curry":50,"red-lentil-dal":60,"three-bean-vegetable-chili":36,"smash-burgers":69,"vegetable-fried-rice":111,"seared-steak-with-garlic-mushrooms":10,"teriyaki-salmon":120,"caramel-pork-and-eggs":24,"chicken-tikka-masala":49,"spanish-potato-omelet":132,"pork-schnitzel":8,"beef-rouladen":9,"oven-fish-and-chips":125,"pasta-bolognese":74,"spanish-frittata":130,"hoisin-pork-and-cabbage":25,"pork-and-asparagus-stir-fry":24,"ginger-pork-stir-fry-shogayaki-style":27,"spicy-pork-and-kimchi-stir-fry":27,"filipino-green-beans-and-pork":25,"honey-garlic-pork-and-broccoli":24,"butternut-squash-and-lentil-curry":59,"spinach-dal":61,"coconut-red-lentil-dal":59,"tomato-lentil-dal":60,"black-bean-soup":36,"sweet-potato-and-black-bean-soup":36,"cuban-style-white-bean-and-ham-soup":35,"pork-and-pineapple-tacos-al-pastor-style":104,"kimchi-pork-tacos":108,"caprese-couscous-salad":199,"panzanella-bread-salad":190,"caprese-salad-with-arugula":213,"ginger-dressing-salad":211,"kachumber-salad":212,"eggplant-and-tomato-pasta":82,"chicken-alfredo-style-pasta":87,"beef-and-mushroom-ragu":74,"gnocchi-with-tomato-and-mozzarella":93,"tortellini-with-peas-and-bacon":92,"cheeseburger-macaroni-skillet":74,"chili-mac":74,"cajun-chicken-pasta":87,"taco-pasta":74,"rasta-style-pasta-with-jerk-chicken":87,"italian-pasta-salad":88,"greek-pasta-salad":88,"turmeric-rice-with-raisins":118,"dill-and-pea-rice":115,"coconut-rice-with-cashews":115,"lemon-rice-with-peanuts":115,"saffron-style-yellow-rice":118,"curried-rice-with-peas-south-african-style":118,"ham-and-egg-fried-rice":112,"ginger-mushroom-fried-rice":111,"edamame-fried-rice":112,"crab-fried-rice":111,"gochujang-vegetable-fried-rice":112,"miso-and-corn-fried-rice":111,"curried-fried-rice-with-peas-and-cashews":112,"bacon-and-brussels-sprout-fried-rice":111,"potato-and-pepper-egg-bake":132,"masala-vegetable-frittata":130,"potato-and-bacon-farmer-s-egg-bake":131,"banana-walnut-oatmeal":133,"oat-milk-banana-oatmeal":134,"lemon-ricotta-pancakes":139,"cottage-cheese-pancakes":140,"mango-pineapple-smoothie":145,"lime-and-mango-smoothie":145,"classic-grilled-cheese":153,"grilled-cheese-with-tomato":154,"apple-cheddar-grilled-cheese":155,"peach-and-cheddar-grilled-cheese":153,"green-chile-grilled-cheese":154,"kimchi-grilled-cheese":155,"cheddar-and-onion-toastie":153,"pimento-style-grilled-cheese":154,"mushroom-swiss-burgers":69,"barbecue-cheddar-burgers":69,"blue-cheese-burgers":67,"pizza-burgers":69,"jalapeno-cheddar-burgers":69,"beef-burgers-with-sauerkraut-and-mustard":69,"maple-glazed-salmon":120,"pecan-crusted-salmon":121,"barbecue-salmon":120,"salmon-with-corn-and-peppers":120,"miso-baked-salmon":121,"red-curry-baked-salmon":121,"gochujang-baked-salmon":121,"jerk-salmon-with-pineapple":120,"salmon-with-coriander-and-mint-yogurt":120,"salmon-with-mustard-and-thyme-crust":120,"steak-with-onions-and-worcestershire":9,"steak-with-blue-cheese-and-mushrooms":10,"steak-pizzaiola":9,"steak-with-green-peppercorn-style-sauce":9,"steak-ranchero-style":9,"butter-soy-steak-with-mushrooms":10,"creole-steak":9,"steak-with-chimichurri":9,"yakitori-style-chicken":175,"gochujang-chicken-skewers":175,"margherita-naan-pizza":180,"artichoke-and-olive-pita-pizza":182,"pinto-bean-and-tomato-salad":203,"blueberry-muffins":249,"lemon-berry-muffins":250,"strawberry-banana-muffins":249,"cheddar-jalapeno-corn-muffins":248,"apple-and-berry-crumble":258,"oatmeal-chocolate-chip-cookies":264,"chili-lime-fruit-cups":219,"watermelon-cucumber-and-feta-cups":218,"minestrone":31,"beef-bourguignon":275,"fasolada-bean-soup":35,"ropa-vieja":277,"irish-lamb-stew":283,"greek-salad-with-chicken":189,"pear-salad":216,"thai-pineapple-pork":23,"tuscan-white-bean-and-kale-soup":35,"pasta-e-fagioli":31,"greek-vegetable-and-white-bean-soup":35,"vegetable-soup-with-pesto-pistou-style":31,"beef-and-mushroom-stew":275,"texas-style-chili-without-beans":277,"beef-daube-style-stew":279,"spring-lamb-stew":284,"italian-beef-stew":279,"beef-birria-style-stew":277,"greek-beef-stew-with-cinnamon":279,"lamb-with-orzo-style-pasta":283,"lamb-and-dried-fruit-stew":284,"okra-and-beef-stew":277,"moroccan-beef-and-raisin-stew":275,"ethiopian-beef-stew":277,"nigerian-style-beef-and-spinach-stew":277,"venezuelan-style-shredded-beef":277,"beef-and-root-vegetable-stew":275,"beef-and-barley-stew":275,"lancashire-style-lamb-hotpot":283,"smothered-beef-and-onions":277,"braised-beef-with-turnips":277,"vietnamese-beef-and-carrot-stew":275,"greek-quinoa-salad":188,"caesar-style-salad-with-chickpea-crunch":206,"greek-chicken-salad":189,"mango-avocado-and-black-bean-salad":202,"bacon-ranch-style-pasta-salad":88,"pesto-pasta-salad":79,"caprese-pasta-salad":88,"mexican-style-tomato-rice":116,"spanish-rice-with-tomatoes-and-paprika":117,"red-rice-with-bacon":116,"creole-tomato-rice":116,"blueberry-pancakes":136,"bacon-and-avocado-grilled-cheese":155,"mushroom-swiss-melt":153,"pizza-grilled-cheese":154,"pear-blue-cheese-and-walnut-melt":155,"black-bean-torta-style-melt":162,"bacon-cheeseburgers":67,"honey-mustard-salmon":121,"chicken-satay-style-skewers":174,"corn-and-black-bean-salad":202,"white-bean-salad":201,"mango-and-black-bean-salad":202,"baked-salmon-with-lemon":119,"kimchi-fried-rice":110,"classic-beef-stew":276,"mexican-beef-and-potato-stew":276,"bolivian-style-beef-and-peanut-stew":276,"goulash-style-beef-stew":278,"korean-braised-beef-and-potatoes":276,"filipino-beef-and-tomato-stew":276,"kimchi-and-bacon-fried-rice":110,"java-style-yellow-fried-rice":112,"ham-and-cheddar-melt":153,"spinach-and-goat-cheese-melt":154,"spinach-and-feta-melt":155,"sauerkraut-and-swiss-melt-with-ham":162,"dill-yogurt-salmon":123,"pesto-baked-salmon":119,"salmon-with-cucumber-yogurt":123,"skillet-lemon-chicken":4,"tandoori-style-chicken":4,"kung-pao-chicken":18,"jerk-style-chicken":2,"senegalese-lemon-onion-chicken":4,"peruvian-creamy-chicken":2,"cashew-chicken":19,"chicken-with-mushroom-pan-sauce":2,"ranch-style-creamy-chicken":2,"chicken-with-corn-and-tomatoes":3,"maple-mustard-chicken-thighs":2,"chicken-piccata":4,"chicken-marsala-style-with-red-wine":2,"tuscan-style-creamy-chicken":2,"chicken-pizzaiola":2,"bruschetta-chicken":3,"chicken-with-artichokes-and-olives":4,"lemon-asparagus-chicken":5,"chicken-with-mustard-cream":2,"chicken-with-white-wine-and-herbs":2,"chicken-with-grapes":2,"chicken-with-goat-cheese-and-spinach":0,"greek-lemon-chicken-skillet":3,"greek-chicken-with-zucchini-and-dill":4,"salsa-chicken":1,"chili-rubbed-chicken-with-corn":2,"coconut-curry-chicken-cutlets":0,"red-curry-chicken-thighs":1,"peanut-sauce-chicken":5,"sweet-and-spicy-gochujang-chicken":2,"caramel-ginger-chicken":0,"orange-and-thyme-chicken-island-style":1,"chicken-with-dates-and-cumin":5,"lemon-chicken-with-onions":4,"moroccan-style-chicken-with-olives":4,"berbere-chicken-with-tomatoes":3,"chicken-with-paprika-and-garlic":2,"cajun-chicken-with-peppers":0,"chicken-with-creamy-corn":1,"chicken-with-cilantro-sauce":5,"chicken-with-leeks-and-cheddar":0,"tomato-cucumber-and-feta-salad":188,"village-greek-salad":188,"taco-salad-with-beans":202,"italian-chopped-salad":223,"greek-salad-with-chickpeas":205};
