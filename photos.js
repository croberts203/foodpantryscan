// Real food photos from Wikimedia Commons, loaded from its servers. One per line: file|license|photographer|folder. Each is of a similar dish, matched so it shows no food the recipe lacks.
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
Cashew_chicken.JPG|SA 3.0|BrokenSphere|02
Kung_Pao_chicken_(western_version)_-1.jpg|PD|Alexander Marks|a7
Kung-pao-shanghai.jpg|SA 3.0|Steven G. Johnson|c2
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
Baked_salmon_2.jpg|SA 4.0|Tiia Monto|0a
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
Hashed_brown_potatoes_with_red_bell_peppers_and_bacon,_topped_with_a_fried_egg._-breakfast.jpg|BY 2.0|naotakem|c2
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
Penne_and_turkey_meatballs_-_Jan_2022_-_Sarah_Stierch.jpg|BY 4.0|Missvain|4f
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
Greek_salad_and_Tzatziki.jpg|SA 4.0|Paasikivi|1b
DSC04477trfguyh.jpg|SA 4.0|Khaled|7d
Greek_salad_(5178297958).jpg|BY 2.0|Geoff Peters|24
Caesar_Salad_from_Tony_Roma_Restaurant-_March_2024_02.jpg|SA 4.0|Banej|b4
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
Korean.food-Bibimbap-02.jpg|SA 2.0|abex|f5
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
Double_pops.jpg|BY 2.0|Sally Robertson|6a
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
const PHOTO_OF = {"classic-roast-chicken":302,"pasta-with-tomatoes-and-basil":75,"baked-ziti":103,"black-bean-tacos":109,"thai-red-curry-shrimp":58,"tuna-white-bean-salad":228,"slow-cooker-pulled-pork":30,"red-beans-and-rice":61,"falafel-spiced-chickpea-patties":300,"vegetable-frittata":135,"buttermilk-pancakes":143,"overnight-oats":152,"breakfast-tacos":109,"bacon-and-egg-skillet":131,"grilled-chicken-salad":196,"vinegar-coleslaw":224,"green-beans-with-almonds":240,"skillet-cornbread":260,"guacamole":247,"oyakodon-chicken-and-egg-bowl":235,"gyudon-beef-bowl":234,"sesame-cucumber-salad":217,"bibimbap":232,"kimchi-stew-with-pork-and-tofu":47,"lemongrass-chicken-noodle-bowls":88,"aloo-gobi":56,"mapo-style-tofu":25,"garlic-green-beans":240,"pancit-noodles":97,"filipino-garlic-fried-rice":117,"ratatouille":244,"coq-au-vin":294,"tuna-ni-oise-salad":227,"tabbouleh":202,"chicken-and-sausage-gumbo":295,"shrimp-touff-e":58,"shrimp-creole":58,"jollof-rice":117,"moroccan-lentil-and-chickpea-soup":40,"german-potato-soup":50,"potato-pancakes":301,"irish-soda-bread":263,"moqueca-fish-stew":67,"weeknight-feijoada":299,"black-bean-arepas":109,"apple-coffee-cake":263,"black-bean-burgers-usda-kitchen":73,"chicken-salad-and-peach-sandwich":164,"chicken-stew":294,"chickpea-dip":246,"classic-macaroni-and-cheese":94,"curtido-salvadore-o-cabbage-salad-":224,"feather-rolls":255,"garden-pasta-salad":217,"harvest-vegetable-salad":224,"homestyle-biscuits":255,"julia-s-saut-ed-steamed-collards":241,"lemon-potatoes":11,"overnight-oatmeal-with-berries":152,"potato-cakes":301,"red-beans-and-rice-usda-kitchen":61,"red-potato-salad":214,"roasted-potatoes":11,"seared-greens":241,"spanish-rice":117,"summer-vegetable-spaghetti":80,"vegetarian-spaghetti-sauce":76,"winter-crisp":265,"five-vegetable-stir-fry":29,"moo-shu-style-pork":30,"beef-vindaloo-style-curry":69,"goan-style-fish-curry":67,"coconut-shrimp-curry":58,"kidney-bean-curry-rajma-style":61,"black-eyed-style-white-bean-curry":61,"cabbage-and-potato-curry":56,"thai-pumpkin-curry-with-shrimp":58,"thai-red-curry-beef-and-potato":69,"thai-squash-and-spinach-curry":54,"red-curry-pork-and-green-beans":55,"red-curry-fish":67,"japanese-style-beef-curry":69,"coconut-fish-curry-with-peppers-island-style":67,"curried-shrimp-and-pineapple":58,"pumpkin-and-black-bean-curry-island-style":61,"kenyan-style-coconut-beans":61,"east-african-fish-in-coconut":67,"squash-and-green-beans-in-coconut-ginataan-style":58,"corn-and-potato-chowder":48,"broccoli-cheddar-soup":36,"bacon-potato-and-cabbage-soup":42,"vegetable-barley-soup":32,"cabbage-soup":32,"split-style-lentil-and-ham-soup":40,"crab-and-corn-soup":48,"zucchini-tomato-and-pasta-soup":49,"tomato-and-basil-tortellini-soup":33,"chicken-tortilla-soup":39,"red-lentil-and-lemon-soup":40,"lentil-and-spinach-soup":40,"potato-and-leek-soup-with-thyme":50,"french-green-bean-and-ham-soup":42,"soft-tofu-soup-with-kimchi":47,"german-green-bean-soup":42,"leek-and-potato-soup-with-cheddar":50,"irish-bacon-and-cabbage-soup":42,"west-african-chicken-and-peanut-soup":289,"moroccan-carrot-and-chickpea-soup":32,"red-bean-and-sausage-soup":37,"cincinnati-style-chili-over-pasta":291,"buffalo-chicken-chili":294,"chicken-stew-with-root-vegetables":294,"chicken-cassoulet-style-stew":299,"chicken-with-mustard-and-leeks":294,"chicken-cacciatore":294,"sausage-and-pepper-stew":299,"chicken-tinga-style-stew":294,"chicken-with-olives-and-lemon":294,"persian-style-herb-and-bean-stew":286,"white-beans-with-sausage-spanish-style":299,"chicken-sausage-and-okra-stew":295,"creole-fish-court-bouillon-style":67,"jamaican-stew-peas-with-beef":286,"trinidad-style-stew-chicken":294,"dominican-style-braised-chicken":294,"brazilian-style-black-bean-and-pork-stew":299,"colombian-style-chicken-stew":294,"chicken-paprika-stew":294,"chicken-and-leek-stew":294,"brunswick-chicken-stew":294,"chicken-street-tacos":106,"shrimp-tacos-with-cabbage":112,"sweet-potato-and-black-bean-tacos":109,"lentil-walnut-tacos":109,"chicken-and-corn-tacos":106,"refried-bean-and-egg-tacos":109,"pinto-bean-and-cabbage-tacos":109,"pulled-chicken-tacos-with-green-chiles":106,"jerk-chicken-tacos":106,"jerk-shrimp-tacos-with-mango":112,"caribbean-black-bean-and-plantain-tacos":109,"barbecue-chicken-tacos":106,"thai-peanut-chicken-tacos":106,"tandoori-chicken-tacos":106,"steak-burrito-bowls":234,"salmon-rice-bowls":231,"steak-and-roasted-broccoli-bowls":234,"chimichurri-steak-bowls":234,"sesame-beef-and-broccoli-bowls":234,"barley-and-roasted-pepper-salad":193,"lentil-and-feta-salad":211,"avocado-and-quinoa-salad":203,"chicken-grape-and-brown-rice-salad":196,"broccoli-quinoa-salad":203,"butternut-squash-and-couscous-salad":205,"tahini-lentil-salad":211,"herbed-bulgur-with-dates":202,"curried-rice-and-lentil-salad":211,"turmeric-rice-salad-with-peas":224,"bean-rice-and-tuna-salad-italian-style":228,"lentil-salad-with-mustard-dressing":211,"lentil-and-goat-cheese-salad":211,"peruvian-style-quinoa-and-corn-salad":203,"spinach-salad-with-bacon-and-egg":201,"steak-salad-with-blue-cheese":229,"buffalo-chicken-salad":196,"shrimp-and-avocado-salad":200,"peach-and-mozzarella-salad":220,"egg-and-potato-salad-on-greens":215,"chicken-caesar-style-salad":196,"white-bean-and-tuna-salad-on-arugula":228,"fajita-steak-salad":229,"chinese-style-chicken-salad":196,"thai-beef-salad":229,"thai-mango-salad-with-shrimp":200,"thai-chicken-and-cabbage-salad":196,"vietnamese-chicken-and-cabbage-salad":196,"vietnamese-beef-and-herb-salad":229,"chicken-shawarma-salad":196,"tuna-egg-and-tomato-salad-spanish-style":227,"curried-chicken-salad-on-greens":196,"pineapple-and-shrimp-salad":200,"avocado-and-mango-salad-island-style":217,"german-cucumber-and-dill-salad":217,"chimichurri-steak-salad":229,"pasta-with-olives-and-capers":76,"pesto-pasta-with-green-beans-and-potatoes":81,"shrimp-scampi-style-pasta":86,"gnocchi-with-spinach-and-mushrooms":96,"tortellini-with-pesto-and-tomatoes":95,"pasta-with-brussels-sprouts-and-bacon":83,"pasta-with-fresh-tomatoes-and-feta":80,"gluten-free-lemon-shrimp-pasta":86,"stovetop-mac-and-cheese":94,"mac-and-cheese-with-broccoli":94,"miso-butter-mushroom-noodles":98,"gochujang-butter-noodles":98,"garlic-butter-noodles-vietnamese-american-style":98,"chicken-and-mustard-cream-pasta":88,"tikka-masala-style-pasta":88,"cabbage-and-noodle-skillet":98,"mushroom-and-noodle-skillet-german-style":98,"collards-and-bacon-pasta":83,"coconut-shrimp-pasta-island-style":86,"spinach-and-ricotta-pasta-bake":103,"mushroom-and-white-bean-pasta-bake":103,"three-cheese-pasta-bake":103,"baked-mac-and-cheese-with-cauliflower":94,"ham-and-leek-pasta-gratin":104,"chicken-and-grape-pasta-salad":88,"egg-macaroni-salad":93,"broccoli-cheddar-pasta-salad":91,"blt-pasta-salad":92,"greek-yogurt-pasta-salad-with-cucumber":91,"avocado-and-corn-pasta-salad":92,"tuna-and-olive-pasta-salad":92,"roasted-pepper-and-arugula-pasta-salad":91,"shrimp-and-dill-pasta-salad":86,"mushroom-rice-pilaf":117,"garlic-herb-rice":117,"lemon-pepper-rice":117,"green-rice-with-spinach":117,"cilantro-lime-rice":117,"green-chile-rice":117,"lemon-dill-rice":117,"greek-spinach-rice":117,"tomato-and-feta-rice":117,"cumin-rice":117,"vegetable-pulao":117,"tomato-pulao":117,"coconut-thyme-rice":117,"pumpkin-rice":117,"pineapple-rice":117,"ginger-scallion-rice":117,"coconut-lime-rice":117,"mushroom-rice-japanese-style":117,"rice-with-bean-sprouts":117,"mushroom-dirty-rice":117,"pecan-rice":117,"cajun-corn-and-pepper-rice":117,"peanut-and-spinach-rice":117,"rice-with-corn-peruvian-style":117,"rice-and-peas-venetian-style":117,"rice-with-lemon-and-parmesan":117,"rice-pilaf-with-thyme-and-leeks":117,"shrimp-fried-rice":116,"pineapple-fried-rice-with-shrimp":116,"ham-and-cheddar-scramble":131,"spinach-and-mushroom-scramble":130,"bacon-tomato-and-cheddar-scramble":131,"western-scramble":131,"potato-and-bacon-scramble":131,"spinach-and-feta-scramble":130,"eggs-with-garlic-greens":130,"scrambled-eggs-with-asparagus-and-ham":131,"broccoli-and-cheddar-frittata":135,"zucchini-and-parmesan-frittata":135,"spinach-and-cheddar-egg-muffins":261,"ham-and-pepper-egg-muffins":261,"bacon-and-tomato-egg-muffins":261,"black-bean-and-salsa-egg-muffins":261,"green-chile-egg-muffins":261,"beet-and-potato-hash-with-eggs":137,"mushroom-and-spinach-hash-with-eggs":137,"ham-and-cabbage-hash":11,"bubble-and-squeak":11,"potato-hash-with-feta-and-olives":11,"blueberry-almond-oatmeal":140,"pumpkin-spice-oatmeal":139,"cranberry-orange-oatmeal":140,"cherry-almond-oatmeal":140,"pear-and-ginger-oatmeal":140,"oatmeal-raisin-cookie-style-oatmeal":139,"applesauce-oatmeal":139,"spiced-banana-oatmeal-island-style":139,"mango-cashew-oatmeal":140,"date-and-tahini-oatmeal":139,"blueberry-lemon-overnight-oats":152,"strawberry-cheesecake-overnight-oats":152,"peanut-butter-and-jam-overnight-oats":152,"banana-bread-overnight-oats":138,"banana-walnut-pancakes":143,"chocolate-chip-pancakes":143,"oatmeal-raisin-pancakes":143,"double-chocolate-pancakes":143,"zucchini-pancakes-savory":143,"applesauce-pancakes":143,"oat-milk-banana-pancakes":143,"corn-and-cheddar-griddle-cakes":143,"kimchi-pancakes":143,"zucchini-and-scallion-pancakes-korean-style":143,"apple-and-raisin-pancakes-german-style":143,"strawberry-banana-smoothie":147,"grape-and-kiwi-smoothie":146,"raspberry-lemon-smoothie":147,"savory-yogurt-with-cucumber-and-olives":249,"barbecue-chicken-melt":164,"buffalo-chicken-melt":164,"caprese-panini":167,"pesto-chicken-panini":164,"zucchini-and-ricotta-panini":167,"tomato-arugula-and-goat-cheese-panini":167,"croque-style-ham-and-swiss":168,"chicken-salad-sandwich":164,"chicken-salad-with-grapes-and-pecans":164,"blt":165,"tuna-and-white-bean-sandwich":163,"curried-chicken-salad-sandwich":164,"tomato-mozzarella-and-pesto-sandwich":166,"greek-chicken-pita":164,"chicken-banh-mi-style-sandwich":164,"chicken-torta-style-sandwich":164,"coronation-style-chicken-sandwich":164,"ham-radish-and-cream-cheese-sandwich":168,"deviled-ham-sandwich":165,"southwest-chicken-wraps":171,"chicken-and-rice-burritos":171,"classic-beef-burgers":71,"black-bean-burgers":73,"beet-and-black-bean-burgers":73,"sweet-potato-and-white-bean-burgers":73,"chickpea-and-carrot-burgers":74,"quinoa-and-black-bean-burgers":73,"white-bean-and-basil-burgers":73,"korean-style-beef-burgers":71,"teriyaki-style-burgers-with-pineapple":71,"spicy-bean-and-corn-burgers":73,"kofta-style-beef-burgers-in-pita":71,"falafel-style-burgers":74,"chickpea-and-spinach-masala-burgers":74,"black-bean-island-burgers-with-mango":73,"turkey-ricotta-meatballs":175,"gnocchi-tomato-and-mozzarella-sheet-pan":96,"gnocchi-and-broccoli-sheet-pan":96,"hoisin-salmon-and-broccoli":16,"moroccan-spiced-salmon-and-carrots":17,"shrimp-skewers-with-coriander":182,"red-curry-shrimp-skewers":182,"jerk-shrimp-skewers":182,"chili-lime-shrimp-skewers":182,"white-pizza-with-spinach":189,"mushroom-and-goat-cheese-flatbread":190,"bacon-corn-and-tomato-flatbread":187,"peach-and-goat-cheese-flatbread":186,"refried-bean-tostada-pizzas":187,"spinach-and-feta-flatbread":189,"avocado-toast-with-egg":154,"avocado-corn-and-bacon-toast":153,"tomato-and-basil-bruschetta":156,"ricotta-and-pesto-toast":157,"welsh-rarebit-style-toast":157,"hoisin-chicken-lettuce-wraps":173,"black-bean-lettuce-wraps":174,"buffalo-chicken-lettuce-wraps":173,"jerk-chicken-lettuce-wraps":173,"roasted-brussels-sprouts-with-maple":12,"garlic-roasted-potatoes":11,"roasted-cauliflower-with-paprika":13,"roasted-green-beans-with-garlic":240,"roasted-brussels-sprouts-with-bacon":12,"oven-potato-wedges":11,"roasted-asparagus-with-parmesan":15,"roasted-cauliflower-with-pesto":13,"greek-lemon-potatoes":11,"roasted-cauliflower-with-tahini":13,"curry-roasted-cauliflower":13,"roasted-potatoes-with-turmeric-and-cumin":11,"gochujang-roasted-brussels-sprouts":12,"chili-lime-roasted-cauliflower":13,"roasted-potatoes-with-bacon-and-onion":11,"roast-potatoes-with-sage-and-onion":11,"paprika-potatoes-bravas-style":11,"garlic-saut-ed-spinach":239,"green-beans-with-bacon":240,"buttered-corn-with-scallions":242,"creamed-spinach":239,"creamed-corn-with-peppers":242,"kale-with-raisins-and-walnuts":241,"greens-with-oyster-sauce":241,"miso-butter-green-beans":240,"sesame-spinach":239,"green-beans-with-cumin-and-coconut":240,"curried-corn-and-peas":242,"collard-greens-with-vinegar":241,"okra-and-tomatoes":243,"maque-choux-style-corn":242,"collards-with-peanuts-and-tomato":241,"ethiopian-style-greens":241,"brazilian-style-garlic-collards":241,"greens-in-coconut-milk":241,"green-beans-with-ham":240,"mashed-sweet-potatoes-with-maple":238,"coconut-mashed-sweet-potatoes":238,"broccoli-slaw":224,"classic-potato-salad":215,"beet-and-apple-slaw":221,"cucumber-and-dill-salad-with-sour-cream":217,"peanut-slaw":224,"cucumber-salad-with-peanuts":217,"sesame-cabbage-slaw":224,"carrot-and-radish-slaw":224,"spicy-cucumber-salad":217,"tomato-and-onion-salad":219,"lentil-and-tomato-side-salad":211,"cucumber-raita":217,"french-carrot-salad":224,"potato-and-green-bean-salad":214,"potato-salad-with-bacon":214,"mustard-slaw":224,"cajun-potato-salad":215,"roasted-pepper-and-tuna-salad":228,"baba-ganoush":251,"avocado-yogurt-dip":247,"ranch-style-yogurt-dip":250,"spinach-artichoke-dip-cold":254,"tuna-and-white-bean-dip":252,"banana-nut-muffins":255,"pumpkin-muffins":255,"apple-cinnamon-muffins":255,"carrot-raisin-muffins":255,"cranberry-orange-muffins":255,"oatmeal-raisin-muffins":255,"peanut-butter-chocolate-chip-muffins":255,"zucchini-muffins":255,"peach-muffins":255,"chocolate-chip-muffins":255,"cherry-almond-muffins":255,"maple-walnut-muffins":255,"banana-oat-muffins":255,"applesauce-muffins":255,"pear-and-ginger-muffins":255,"pumpkin-bread-loaf":263,"zucchini-bread-loaf":263,"cranberry-walnut-loaf":263,"lemon-yogurt-loaf":263,"sweet-potato-muffins":255,"corn-muffins":255,"pecan-sweet-potato-loaf":263,"coconut-pineapple-muffins":255,"spinach-and-feta-muffins":255,"sun-dried-tomato-and-parmesan-muffins":255,"lemon-ricotta-muffins":255,"date-and-walnut-loaf":263,"tahini-and-honey-muffins":255,"mango-and-yogurt-muffins":255,"raisin-and-orange-loaf":263,"apple-crisp":265,"peach-crisp":268,"blueberry-crisp":267,"strawberry-crisp":267,"almond-flour-berry-crisp":267,"oatmeal-raisin-cookies":271,"pumpkin-cookies":275,"gingerbread-style-cookies":275,"peanut-butter-oat-bars":278,"oat-and-jam-bars":278,"shortbread-style-cookies":276,"mocha-bites":303,"chocolate-peanut-butter-bites":303,"sunflower-date-bites":303,"peach-yogurt-pops":282,"orange-cream-pops":282,"chocolate-banana-pops":282,"berry-frozen-yogurt":279,"pina-colada-pops":282,"avocado-lime-pops":282,"kiwi-pops":282,"coconut-chickpea-curry":59,"weeknight-beef-chili":290,"spaghetti-with-meat-sauce":78,"beef-and-broccoli":23,"tuna-melt":163,"pork-chops-with-apples":6,"hummus-and-vegetables":245,"lentil-vegetable-soup":40,"cauliflower-fried-rice-with-egg":114,"baked-apples-with-oats":264,"chocolate-chip-cookies":269,"flourless-peanut-butter-cookies":273,"tofu-miso-soup":43,"vegetable-yakisoba":100,"beef-bulgogi":24,"japchae-glass-noodles":98,"spicy-korean-chicken-stew":298,"vietnamese-shaking-beef":23,"shrimp-pad-thai":99,"thai-yellow-curry-with-potatoes":51,"chana-masala":60,"palak-paneer":65,"lamb-curry-with-yogurt":68,"chicken-adobo":298,"chicken-souvlaki":178,"shish-tawook":179,"fattoush":197,"vegetable-gumbo-with-greens":38,"west-african-peanut-stew":289,"moroccan-chicken-tagine":60,"colcannon":236,"lomo-saltado":24,"baked-pork-chops":7,"banana-walnut-oatmeal-usda-kitchen":138,"cucumber-yogurt-and-herb-dip":249,"elaine-s-green-mash-potatoes":237,"fish-with-spinach":126,"greek-pork-chops":6,"lentil-barley-soup":32,"mango-shake":148,"peach-apple-crisp":268,"ratatouille-usda-kitchen":14,"spinach-tomatoes-and-corn":239,"stir-fried-beef":23,"beef-and-pepper-stir-fry":24,"beef-with-snow-peas":23,"ginger-beef-with-carrots":24,"miso-butter-mushroom-and-beef-stir-fry":23,"beef-and-zucchini-korean-style":24,"lemongrass-beef-and-beans":23,"lime-pepper-steak-and-onions":24,"steak-and-mushroom-stir-fry":23,"chicken-and-spinach-curry":51,"chickpea-and-potato-curry":59,"lamb-and-spinach-curry-saag-style":68,"lamb-rogan-josh-style-curry":68,"paneer-and-pea-curry":66,"paneer-butter-style-curry":65,"lamb-keema-with-potatoes":68,"sweet-potato-and-chickpea-curry":59,"chicken-korma":51,"coconut-chicken-curry":51,"chicken-and-lentil-dhansak-style-curry":63,"thai-red-curry-chicken":51,"japanese-style-chicken-curry":51,"jamaican-style-curry-chicken":51,"trinidad-style-chickpea-and-potato-curry":59,"ethiopian-style-chicken-stew":52,"ethiopian-style-potatoes-carrots-and-cabbage":57,"filipino-style-chicken-curry":51,"curry-house-chicken-balti-style":51,"coronation-style-chicken-curry":51,"beef-and-barley-soup":45,"ham-and-white-bean-soup":38,"smoked-sausage-and-kale-soup":41,"zucchini-and-corn-soup":49,"cauliflower-chowder":35,"italian-sausage-and-tortellini-soup":41,"italian-lentil-and-tomato-soup":40,"sausage-bean-and-kale-soup":37,"mexican-style-vegetable-soup":48,"greek-lentil-soup":32,"spanish-garlic-and-white-bean-soup":39,"beef-and-spinach-noodle-soup":46,"miso-mushroom-soup-with-tofu":44,"vietnamese-beef-noodle-soup":45,"korean-style-beef-and-radish-soup":46,"sauerkraut-and-sausage-soup":41,"caribbean-pumpkin-and-black-bean-soup":39,"brazilian-style-kale-and-sausage-soup":41,"filipino-beef-and-corn-soup":45,"collard-and-white-bean-soup-with-ham":38,"smoky-pork-and-corn-chili":296,"bacon-and-bean-chili":290,"pork-ragu-over-polenta":297,"pork-chili-verde":296,"greek-chickpea-stew":59,"eggplant-and-chickpea-stew":59,"moroccan-vegetable-tagine":59,"ghanaian-style-chickpea-and-peanut-stew":59,"berbere-chickpea-stew":59,"spanish-chickpea-and-spinach-stew":59,"spanish-pork-and-pepper-stew":297,"brown-stew-chicken":298,"pork-and-sauerkraut-stew":296,"korean-braised-chicken-with-sweet-potato":298,"red-braised-pork":297,"braised-chicken-and-mushrooms":298,"filipino-pork-and-pineapple-stew":296,"filipino-chicken-and-tomato-stew":298,"steak-tacos-with-onion-and-cilantro":110,"korean-beef-tacos":108,"buffalo-chicken-tacos":105,"philly-steak-tacos":110,"kimchi-and-egg-rice-bowls":233,"quinoa-tabbouleh":203,"couscous-salad-with-chickpeas":213,"cranberry-walnut-quinoa-salad":204,"kale-and-quinoa-salad":204,"beet-and-barley-salad":222,"blueberry-quinoa-salad":203,"curried-quinoa-salad-with-mango":213,"brown-rice-and-cucumber-sesame-salad":218,"thai-style-rice-salad":217,"cobb-salad":199,"barbecue-chicken-salad":209,"beet-and-orange-salad":222,"antipasto-salad":230,"southwest-chicken-salad":209,"edamame-and-avocado-salad":218,"chopped-cucumber-and-tomato-salad":197,"spiced-chickpea-and-spinach-salad":213,"green-bean-and-tomato-salad":219,"paprika-chicken-and-corn-salad":199,"watermelon-and-feta-salad":225,"avocado-corn-and-tomato-salad":197,"penne-with-tomato-cream-sauce":85,"spicy-tomato-penne":85,"pasta-with-peas-and-ham":83,"gluten-free-pasta-with-broccoli-and-chicken":88,"buffalo-chicken-pasta":89,"barbecue-chicken-pasta":89,"greek-shrimp-and-tomato-pasta":87,"creamy-green-chile-chicken-pasta":89,"pork-and-cabbage-noodles":101,"dan-dan-style-noodles-with-turkey":100,"drunken-style-noodles-with-tofu":101,"coconut-curry-noodles-with-shrimp":97,"pasta-with-yogurt-and-spiced-beef":79,"baked-pasta-with-eggplant":102,"ham-and-pea-pasta-salad":83,"tortellini-salad":92,"asparagus-and-lemon-pasta-salad":84,"thai-noodle-salad-with-shrimp":97,"filipino-style-chicken-macaroni-salad":89,"carrot-rice-with-cinnamon":121,"southwest-fried-rice":115,"ham-potato-and-swiss-frittata":134,"sausage-and-pepper-frittata":132,"potato-and-rosemary-frittata":136,"green-chile-and-potato-frittata":134,"cajun-sausage-frittata":133,"curried-potato-and-pea-hash":239,"apple-cinnamon-oatmeal":139,"carrot-cake-oatmeal":139,"maple-pecan-oatmeal":139,"sweet-potato-pie-style-oatmeal":139,"chai-spiced-oatmeal":139,"moroccan-spiced-oatmeal-with-dates-and-orange":139,"pumpkin-pancakes":141,"whole-wheat-pancakes":142,"apple-cinnamon-pancakes":141,"carrot-cake-pancakes":141,"peach-pancakes":141,"sweet-potato-pancakes":141,"peanut-butter-pancakes":141,"yogurt-pancakes":142,"pear-and-ginger-pancakes":141,"cornmeal-pancakes":141,"coconut-pancakes":141,"banana-pancakes-caribbean-style":142,"orange-and-ricotta-pancakes":142,"sweet-corn-pancakes":142,"carrot-and-orange-smoothie":149,"mango-lassi":148,"turmeric-and-mango-smoothie":149,"coconut-mango-smoothie":148,"berry-crunch-parfait":151,"chocolate-strawberry-yogurt-bowl":151,"ricotta-and-berry-bowl":151,"tuna-and-cheddar-melt-with-pickles":163,"tuna-salad-sandwich":162,"ham-and-swiss-sandwich":165,"turkey-club-style-sandwich":161,"tuna-and-olive-sandwich-italian-style":163,"chicken-caesar-style-wraps":171,"buffalo-chicken-wraps":171,"barbecue-chicken-wraps":171,"chicken-apple-and-walnut-wraps":171,"greek-chicken-wraps":171,"chickpea-and-feta-wraps":170,"hummus-style-chickpea-wraps":172,"chicken-shawarma-style-wraps":171,"thai-peanut-chicken-wraps":171,"sesame-chicken-wraps":171,"curried-chicken-wraps":171,"curried-chickpea-and-mango-wraps":170,"jerk-style-chicken-wraps-with-mango":169,"chicken-pesto-wraps":171,"salmon-and-asparagus-sheet-pan":17,"lemon-garlic-baked-cod":128,"crispy-breadcrumb-cod":126,"baked-fish-with-creamed-style-spinach":128,"almond-crusted-fish":126,"parmesan-crusted-fish":128,"baked-fish-with-tomatoes-and-olives":126,"fish-with-artichokes-and-capers":128,"greek-baked-fish-with-feta":126,"chili-lime-baked-fish":128,"baked-fish-with-salsa":126,"soy-ginger-cod":128,"coconut-lime-fish":126,"tandoori-style-baked-fish":128,"mustard-and-turmeric-fish":126,"fish-with-peppers-and-onions-escovitch-style":128,"cajun-baked-fish":126,"fish-with-tahini-sauce":128,"baked-fish-with-peppers-and-paprika":126,"fish-with-fennel-and-tomato":128,"moroccan-style-baked-fish":126,"fish-with-avocado-and-lime-salsa":128,"honey-garlic-pork-chops":7,"pork-chops-with-peach-pan-sauce":6,"cranberry-pork-chops":7,"smothered-pork-chops":6,"cherry-pork-chops":7,"chicken-with-kale-and-white-beans":4,"pork-chops-with-cabbage-and-apple":6,"pork-chops-with-peppers-and-vinegar":7,"pork-chops-with-leeks-and-mustard":6,"pork-chops-with-oregano-and-lemon":7,"green-chile-pork-chops":6,"garam-masala-pork-chops-with-peas":7,"ginger-soy-pork-chops":6,"jerk-pork-chops-with-pineapple":7,"mojo-style-pork-chops":6,"pork-with-peppers-and-paprika":7,"pork-chops-with-mustard-and-onions":6,"pork-chops-with-sauerkraut-and-apple":7,"pepper-jelly-style-pork-chops":6,"pineapple-soy-pork-chops":7,"greek-chicken-kebabs-with-zucchini":178,"greek-pork-skewers":183,"yogurt-marinated-chicken-kebabs":179,"steak-kebabs-with-allspice":177,"steak-and-mushroom-kebabs":177,"barbecue-chicken-and-pineapple-skewers":178,"honey-mustard-chicken-skewers":179,"maple-pork-and-peach-skewers":184,"tandoori-chicken-tikka":178,"jerk-chicken-and-pineapple-skewers":179,"bulgogi-style-beef-skewers":176,"lemongrass-beef-skewers":177,"peanut-spiced-beef-skewers-suya-style":177,"peri-peri-style-chicken-skewers":178,"filipino-style-barbecue-pork-skewers":183,"paprika-pork-skewers":184,"beef-skewers-with-vinegar-and-cumin-anticucho-style":176,"rosemary-chicken-skewers":179,"caprese-style-chicken-skewers":178,"eggplant-and-ricotta-pita-pizza":185,"ham-and-pineapple-pita-pizza":185,"greek-pita-pizza":188,"avocado-toast-with-tomato":155,"cottage-cheese-and-tomato-toast":157,"avocado-egg-and-lime-toast":154,"vegetarian-stuffed-peppers-with-black-beans":191,"classic-mashed-potatoes":236,"garlic-mashed-potatoes":237,"sour-cream-and-scallion-mashed-potatoes":236,"cheddar-mashed-potatoes":237,"buttermilk-mashed-potatoes":236,"olive-oil-mashed-potatoes":237,"mashed-potatoes-with-leeks":236,"miso-mashed-potatoes":237,"mashed-potatoes-with-goat-cheese":236,"creamy-coleslaw":216,"three-bean-salad":207,"garlicky-smashed-cucumbers":218,"chickpea-and-herb-salad":213,"carrot-salad-with-lemon-and-cumin":223,"moroccan-style-carrot-salad":223,"cucumber-and-tomato-salad-with-ginger":219,"classic-hummus":245,"roasted-pepper-hummus":245,"beet-hummus":245,"white-bean-and-rosemary-dip":252,"sun-dried-tomato-and-white-bean-dip":252,"pesto-white-bean-dip":252,"tzatziki":250,"black-bean-dip":253,"avocado-and-corn-salsa":248,"pinto-and-corn-cowboy-caviar":253,"double-chocolate-muffins":259,"cheddar-and-scallion-muffins":261,"ham-and-cheddar-muffins":261,"banana-bread-loaf":262,"banana-chocolate-chip-loaf":262,"mocha-chip-muffins":259,"banana-coconut-loaf":262,"apple-cranberry-crisp":264,"apple-pecan-crisp":264,"peach-and-blueberry-crisp":268,"double-chocolate-cookies":270,"peanut-butter-cookies":274,"almond-flour-chocolate-chip-cookies":269,"date-and-walnut-bars":277,"berry-yogurt-pops":283,"watermelon-lime-pops":280,"mango-lime-pops":281,"mango-yogurt-pops-kulfi-style":281,"berry-and-melon-salad":226,"waldorf-style-fruit-salad":225,"rainbow-fruit-salad":226,"creamy-fruit-salad":225,"autumn-fruit-salad":226,"melon-with-lime-and-chili":225,"tropical-fruit-salad":226,"mango-and-melon-salad-with-ginger":225,"fruit-chaat-style-salad":226,"salpicon-style-fruit-cup":225,"butter-style-chicken-curry":53,"red-lentil-dal":63,"three-bean-vegetable-chili":39,"smash-burgers":72,"vegetable-fried-rice":114,"peanut-noodles":100,"seared-steak-with-garlic-mushrooms":10,"quinoa-chickpea-salad":213,"caramel-pork-and-eggs":27,"chicken-tikka-masala":52,"spanish-potato-omelet":136,"pork-schnitzel":8,"beef-rouladen":9,"oven-fish-and-chips":129,"pasta-bolognese":77,"spanish-frittata":134,"hoisin-pork-and-cabbage":28,"pork-and-asparagus-stir-fry":27,"ginger-pork-stir-fry-shogayaki-style":30,"spicy-pork-and-kimchi-stir-fry":30,"filipino-green-beans-and-pork":28,"honey-garlic-pork-and-broccoli":27,"butternut-squash-and-lentil-curry":62,"spinach-dal":64,"coconut-red-lentil-dal":62,"tomato-lentil-dal":63,"black-bean-soup":39,"sweet-potato-and-black-bean-soup":39,"cuban-style-white-bean-and-ham-soup":38,"pork-and-pineapple-tacos-al-pastor-style":107,"kimchi-pork-tacos":111,"brown-rice-and-white-bean-salad":208,"bulgur-and-artichoke-salad":213,"greek-picnic-couscous-salad":206,"jeweled-couscous":223,"spiced-bulgur-and-chickpea-salad":202,"moroccan-carrot-and-couscous-salad":223,"pesto-barley-salad":198,"smoky-chickpea-and-bulgur-salad":202,"coconut-quinoa-and-mango-salad":210,"pinto-bean-and-rice-salad":207,"panzanella-bread-salad":197,"caprese-salad-with-arugula":220,"ginger-dressing-salad":218,"kachumber-salad":219,"eggplant-and-tomato-pasta":85,"chicken-alfredo-style-pasta":90,"beef-and-mushroom-ragu":77,"chicken-pesto-pasta":89,"gnocchi-with-tomato-and-mozzarella":96,"tortellini-with-peas-and-bacon":95,"cheeseburger-macaroni-skillet":77,"chili-mac":77,"cajun-chicken-pasta":90,"taco-pasta":77,"garlic-sesame-noodles":101,"beef-and-pepper-chow-mein-style-noodles":100,"hoisin-chicken-noodles":101,"peanut-noodles-with-cucumber":100,"edamame-and-ginger-noodles":101,"thai-basil-beef-noodles":100,"peanut-rice-noodles-with-vegetables":101,"pad-see-ew-style-chicken-noodles":100,"filipino-style-sweet-spaghetti":77,"toasted-noodle-style-pasta-with-shrimp":97,"rasta-style-pasta-with-jerk-chicken":90,"italian-pasta-salad":91,"greek-pasta-salad":91,"sesame-noodle-salad":101,"peanut-noodle-salad":100,"turmeric-rice-with-raisins":121,"dill-and-pea-rice":118,"coconut-rice-with-cashews":118,"lemon-rice-with-peanuts":118,"saffron-style-yellow-rice":121,"curried-rice-with-peas-south-african-style":121,"ham-and-egg-fried-rice":115,"ginger-mushroom-fried-rice":114,"edamame-fried-rice":115,"crab-fried-rice":114,"gochujang-vegetable-fried-rice":115,"miso-and-corn-fried-rice":114,"curried-fried-rice-with-peas-and-cashews":115,"bacon-and-brussels-sprout-fried-rice":114,"potato-and-pepper-egg-bake":136,"masala-vegetable-frittata":134,"potato-and-bacon-farmer-s-egg-bake":135,"banana-walnut-oatmeal":138,"oat-milk-banana-oatmeal":139,"lemon-ricotta-pancakes":144,"cottage-cheese-pancakes":145,"mango-pineapple-smoothie":150,"lime-and-mango-smoothie":150,"classic-grilled-cheese":158,"grilled-cheese-with-tomato":159,"apple-cheddar-grilled-cheese":160,"peach-and-cheddar-grilled-cheese":158,"green-chile-grilled-cheese":159,"kimchi-grilled-cheese":160,"cheddar-and-onion-toastie":158,"pimento-style-grilled-cheese":159,"mushroom-swiss-burgers":72,"barbecue-cheddar-burgers":72,"blue-cheese-burgers":70,"pizza-burgers":72,"jalapeno-cheddar-burgers":72,"beef-burgers-with-sauerkraut-and-mustard":72,"steak-with-onions-and-worcestershire":9,"steak-with-blue-cheese-and-mushrooms":10,"steak-pizzaiola":9,"steak-with-green-peppercorn-style-sauce":9,"steak-ranchero-style":9,"butter-soy-steak-with-mushrooms":10,"creole-steak":9,"steak-with-chimichurri":9,"yakitori-style-chicken":181,"gochujang-chicken-skewers":181,"margherita-naan-pizza":186,"artichoke-and-olive-pita-pizza":188,"pinto-bean-and-tomato-salad":208,"blueberry-muffins":257,"lemon-berry-muffins":258,"strawberry-banana-muffins":257,"cheddar-jalapeno-corn-muffins":256,"apple-and-berry-crumble":266,"oatmeal-chocolate-chip-cookies":272,"chili-lime-fruit-cups":226,"watermelon-cucumber-and-feta-cups":225,"chicken-fajitas":19,"minestrone":34,"teriyaki-salmon":123,"thai-basil-chicken":18,"beef-bourguignon":284,"fasolada-bean-soup":38,"ropa-vieja":286,"irish-lamb-stew":292,"chicken-ratatouille":22,"pear-salad":197,"thai-pineapple-pork":26,"curry-paste-green-beans-and-chicken":21,"vietnamese-ginger-chicken":18,"barbecue-chicken-and-corn-skillet":19,"curry-chicken-and-peppers-island-style":21,"tuscan-white-bean-and-kale-soup":38,"pasta-e-fagioli":34,"greek-vegetable-and-white-bean-soup":38,"vegetable-soup-with-pesto-pistou-style":34,"beef-and-mushroom-stew":284,"texas-style-chili-without-beans":286,"beef-daube-style-stew":288,"spring-lamb-stew":293,"italian-beef-stew":288,"beef-birria-style-stew":286,"greek-beef-stew-with-cinnamon":288,"lamb-with-orzo-style-pasta":292,"lamb-and-dried-fruit-stew":293,"okra-and-beef-stew":286,"moroccan-beef-and-raisin-stew":284,"ethiopian-beef-stew":286,"nigerian-style-beef-and-spinach-stew":286,"venezuelan-style-shredded-beef":286,"beef-and-root-vegetable-stew":284,"beef-and-barley-stew":284,"lancashire-style-lamb-hotpot":292,"smothered-beef-and-onions":286,"braised-beef-with-turnips":286,"vietnamese-beef-and-carrot-stew":284,"black-bean-and-corn-quinoa-salad":209,"brown-rice-and-pinto-bean-salad":210,"mango-and-black-bean-rice-salad":209,"sesame-edamame-quinoa-salad":218,"thai-peanut-quinoa-salad":218,"caprese-couscous-salad":220,"brazilian-style-rice-and-black-bean-salad":209,"pineapple-and-black-bean-rice-salad":209,"caesar-style-salad-with-chickpea-crunch":195,"mango-avocado-and-black-bean-salad":209,"shrimp-and-vegetable-lo-mein":97,"gochujang-beef-noodles":78,"bacon-ranch-style-pasta-salad":91,"pesto-pasta-salad":82,"caprese-pasta-salad":91,"mexican-style-tomato-rice":119,"spanish-rice-with-tomatoes-and-paprika":120,"red-rice-with-bacon":119,"creole-tomato-rice":119,"blueberry-pancakes":141,"bacon-and-avocado-grilled-cheese":160,"mushroom-swiss-melt":158,"pizza-grilled-cheese":159,"pear-blue-cheese-and-walnut-melt":160,"black-bean-torta-style-melt":167,"bacon-cheeseburgers":70,"maple-glazed-salmon":124,"pecan-crusted-salmon":125,"barbecue-salmon":123,"salmon-with-corn-and-peppers":124,"miso-baked-salmon":125,"red-curry-baked-salmon":125,"gochujang-baked-salmon":125,"jerk-salmon-with-pineapple":123,"salmon-with-coriander-and-mint-yogurt":124,"salmon-with-mustard-and-thyme-crust":123,"chicken-satay-style-skewers":180,"corn-and-black-bean-salad":209,"white-bean-salad":208,"mango-and-black-bean-salad":209,"kimchi-fried-rice":113,"chicken-stir-fry":31,"greek-salad-with-chicken":192,"chicken-and-broccoli-stir-fry":31,"orange-chicken-stir-fry":31,"sweet-and-sour-chicken-skillet":31,"teriyaki-chicken-stir-fry":31,"gochujang-chicken-stir-fry":31,"peanut-chicken-stir-fry":31,"chili-chicken-indo-chinese-style":31,"peruvian-style-chicken-saltado":31,"classic-beef-stew":285,"mexican-beef-and-potato-stew":285,"bolivian-style-beef-and-peanut-stew":285,"goulash-style-beef-stew":287,"korean-braised-beef-and-potatoes":285,"filipino-beef-and-tomato-stew":285,"greek-barley-salad":194,"greek-chicken-salad":192,"kimchi-and-bacon-fried-rice":113,"java-style-yellow-fried-rice":115,"ham-and-cheddar-melt":158,"spinach-and-goat-cheese-melt":159,"spinach-and-feta-melt":160,"sauerkraut-and-swiss-melt-with-ham":167,"honey-mustard-salmon":125,"skillet-lemon-chicken":4,"baked-salmon-with-lemon":122,"tandoori-style-chicken":4,"kung-pao-chicken":20,"jerk-style-chicken":2,"senegalese-lemon-onion-chicken":4,"peruvian-creamy-chicken":2,"cashew-chicken":31,"dill-yogurt-salmon":127,"pesto-baked-salmon":122,"salmon-with-cucumber-yogurt":127,"chicken-with-mushroom-pan-sauce":2,"ranch-style-creamy-chicken":2,"chicken-with-corn-and-tomatoes":3,"maple-mustard-chicken-thighs":2,"chicken-piccata":4,"chicken-marsala-style-with-red-wine":2,"tuscan-style-creamy-chicken":2,"chicken-pizzaiola":2,"bruschetta-chicken":3,"chicken-with-artichokes-and-olives":4,"lemon-asparagus-chicken":5,"chicken-with-mustard-cream":2,"chicken-with-white-wine-and-herbs":2,"chicken-with-grapes":2,"chicken-with-goat-cheese-and-spinach":0,"greek-lemon-chicken-skillet":3,"greek-chicken-with-zucchini-and-dill":4,"salsa-chicken":1,"chili-rubbed-chicken-with-corn":2,"coconut-curry-chicken-cutlets":0,"red-curry-chicken-thighs":1,"peanut-sauce-chicken":5,"sweet-and-spicy-gochujang-chicken":2,"caramel-ginger-chicken":0,"orange-and-thyme-chicken-island-style":1,"chicken-with-dates-and-cumin":5,"lemon-chicken-with-onions":4,"moroccan-style-chicken-with-olives":4,"berbere-chicken-with-tomatoes":3,"chicken-with-paprika-and-garlic":2,"cajun-chicken-with-peppers":0,"chicken-with-creamy-corn":1,"chicken-with-cilantro-sauce":5,"chicken-with-leeks-and-cheddar":2,"tomato-cucumber-and-feta-salad":192,"village-greek-salad":192,"taco-salad-with-beans":209,"greek-quinoa-salad":192,"italian-chopped-salad":230,"greek-salad-with-chickpeas":212};
