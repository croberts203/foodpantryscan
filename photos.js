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
const PHOTO_OF = {"classic-roast-chicken":296,"pasta-with-tomatoes-and-basil":75,"baked-ziti":103,"black-bean-tacos":109,"thai-red-curry-shrimp":58,"tuna-white-bean-salad":224,"slow-cooker-pulled-pork":30,"falafel-spiced-chickpea-patties":294,"vegetable-frittata":134,"buttermilk-pancakes":141,"overnight-oats":150,"breakfast-tacos":109,"bacon-and-egg-skillet":130,"grilled-chicken-salad":192,"vinegar-coleslaw":220,"green-beans-with-almonds":235,"skillet-cornbread":255,"guacamole":242,"oyakodon-chicken-and-egg-bowl":230,"gyudon-beef-bowl":229,"vegetable-yakisoba":101,"sesame-cucumber-salad":213,"lemongrass-chicken-noodle-bowls":88,"aloo-gobi":56,"mapo-style-tofu":25,"garlic-green-beans":235,"pancit-noodles":97,"filipino-garlic-fried-rice":117,"ratatouille":239,"coq-au-vin":288,"tuna-ni-oise-salad":223,"tabbouleh":198,"shrimp-touff-e":58,"shrimp-creole":58,"jollof-rice":117,"moroccan-chicken-tagine":288,"moroccan-lentil-and-chickpea-soup":40,"german-potato-soup":50,"potato-pancakes":295,"irish-soda-bread":258,"moqueca-fish-stew":67,"weeknight-feijoada":293,"black-bean-arepas":109,"apple-coffee-cake":258,"black-bean-burgers-usda-kitchen":73,"chicken-salad-and-peach-sandwich":162,"chicken-stew":288,"chickpea-dip":241,"classic-macaroni-and-cheese":94,"curtido-salvadore-o-cabbage-salad-":220,"harvest-vegetable-salad":220,"homestyle-biscuits":250,"julia-s-saut-ed-steamed-collards":236,"lemon-potatoes":11,"overnight-oatmeal-with-berries":150,"potato-cakes":295,"red-beans-and-rice-usda-kitchen":61,"red-potato-salad":210,"roasted-potatoes":11,"seared-greens":236,"spanish-rice":117,"summer-vegetable-spaghetti":80,"vegetarian-spaghetti-sauce":76,"winter-crisp":260,"five-vegetable-stir-fry":29,"moo-shu-style-pork":30,"beef-vindaloo-style-curry":69,"goan-style-fish-curry":67,"coconut-shrimp-curry":58,"kidney-bean-curry-rajma-style":61,"black-eyed-style-white-bean-curry":61,"chicken-and-lentil-dhansak-style-curry":51,"cabbage-and-potato-curry":56,"thai-pumpkin-curry-with-shrimp":58,"thai-red-curry-beef-and-potato":69,"thai-squash-and-spinach-curry":54,"red-curry-pork-and-green-beans":55,"red-curry-fish":67,"japanese-style-beef-curry":69,"coconut-fish-curry-with-peppers-island-style":67,"curried-shrimp-and-pineapple":58,"pumpkin-and-black-bean-curry-island-style":61,"kenyan-style-coconut-beans":61,"east-african-fish-in-coconut":67,"squash-and-green-beans-in-coconut-ginataan-style":58,"corn-and-potato-chowder":48,"broccoli-cheddar-soup":36,"bacon-potato-and-cabbage-soup":42,"vegetable-barley-soup":32,"cabbage-soup":32,"split-style-lentil-and-ham-soup":40,"crab-and-corn-soup":48,"zucchini-tomato-and-pasta-soup":49,"tomato-and-basil-tortellini-soup":33,"red-lentil-and-lemon-soup":40,"lentil-and-spinach-soup":40,"potato-and-leek-soup-with-thyme":50,"french-green-bean-and-ham-soup":42,"soft-tofu-soup-with-kimchi":47,"german-green-bean-soup":42,"leek-and-potato-soup-with-cheddar":50,"irish-bacon-and-cabbage-soup":42,"west-african-chicken-and-peanut-soup":283,"moroccan-carrot-and-chickpea-soup":32,"red-bean-and-sausage-soup":37,"cincinnati-style-chili-over-pasta":285,"buffalo-chicken-chili":288,"chicken-stew-with-root-vegetables":288,"chicken-cassoulet-style-stew":293,"chicken-with-mustard-and-leeks":288,"chicken-cacciatore":288,"sausage-and-pepper-stew":293,"chicken-tinga-style-stew":288,"chicken-with-olives-and-lemon":288,"persian-style-herb-and-bean-stew":280,"white-beans-with-sausage-spanish-style":293,"creole-fish-court-bouillon-style":67,"jamaican-stew-peas-with-beef":280,"trinidad-style-stew-chicken":288,"dominican-style-braised-chicken":288,"brazilian-style-black-bean-and-pork-stew":293,"colombian-style-chicken-stew":288,"chicken-paprika-stew":288,"chicken-and-leek-stew":288,"chicken-street-tacos":106,"shrimp-tacos-with-cabbage":112,"sweet-potato-and-black-bean-tacos":109,"lentil-walnut-tacos":109,"chicken-and-corn-tacos":106,"refried-bean-and-egg-tacos":109,"pinto-bean-and-cabbage-tacos":109,"pulled-chicken-tacos-with-green-chiles":106,"jerk-chicken-tacos":106,"jerk-shrimp-tacos-with-mango":112,"caribbean-black-bean-and-plantain-tacos":109,"barbecue-chicken-tacos":106,"thai-peanut-chicken-tacos":106,"tandoori-chicken-tacos":106,"steak-burrito-bowls":229,"salmon-rice-bowls":227,"kimchi-and-egg-rice-bowls":228,"steak-and-roasted-broccoli-bowls":229,"chimichurri-steak-bowls":229,"sesame-beef-and-broccoli-bowls":229,"quinoa-tabbouleh":199,"lentil-and-feta-salad":207,"black-bean-and-corn-quinoa-salad":205,"avocado-and-quinoa-salad":199,"broccoli-quinoa-salad":199,"butternut-squash-and-couscous-salad":201,"blueberry-quinoa-salad":199,"spiced-bulgur-and-chickpea-salad":198,"tahini-lentil-salad":207,"herbed-bulgur-with-dates":198,"brown-rice-and-cucumber-sesame-salad":214,"pesto-barley-salad":194,"smoky-chickpea-and-bulgur-salad":198,"lentil-salad-with-mustard-dressing":207,"lentil-and-goat-cheese-salad":207,"peruvian-style-quinoa-and-corn-salad":199,"spinach-salad-with-bacon-and-egg":197,"steak-salad-with-blue-cheese":225,"buffalo-chicken-salad":192,"shrimp-and-avocado-salad":196,"peach-and-mozzarella-salad":216,"egg-and-potato-salad-on-greens":211,"chicken-caesar-style-salad":192,"white-bean-and-tuna-salad-on-arugula":224,"fajita-steak-salad":225,"chinese-style-chicken-salad":192,"thai-beef-salad":225,"thai-mango-salad-with-shrimp":196,"thai-chicken-and-cabbage-salad":192,"vietnamese-chicken-and-cabbage-salad":192,"vietnamese-beef-and-herb-salad":225,"chicken-shawarma-salad":192,"tuna-egg-and-tomato-salad-spanish-style":223,"curried-chicken-salad-on-greens":192,"pineapple-and-shrimp-salad":196,"avocado-and-mango-salad-island-style":213,"german-cucumber-and-dill-salad":213,"chimichurri-steak-salad":225,"pasta-with-olives-and-capers":76,"pesto-pasta-with-green-beans-and-potatoes":81,"shrimp-scampi-style-pasta":86,"gnocchi-with-spinach-and-mushrooms":96,"tortellini-with-pesto-and-tomatoes":95,"pasta-with-brussels-sprouts-and-bacon":83,"pasta-with-fresh-tomatoes-and-feta":80,"gluten-free-lemon-shrimp-pasta":86,"stovetop-mac-and-cheese":94,"mac-and-cheese-with-broccoli":94,"beef-and-pepper-chow-mein-style-noodles":100,"hoisin-chicken-noodles":88,"miso-butter-mushroom-noodles":98,"gochujang-butter-noodles":98,"thai-basil-beef-noodles":100,"pad-see-ew-style-chicken-noodles":88,"garlic-butter-noodles-vietnamese-american-style":98,"filipino-style-sweet-spaghetti":77,"chicken-and-mustard-cream-pasta":88,"tikka-masala-style-pasta":88,"cabbage-and-noodle-skillet":98,"mushroom-and-noodle-skillet-german-style":98,"collards-and-bacon-pasta":83,"coconut-shrimp-pasta-island-style":86,"spinach-and-ricotta-pasta-bake":103,"mushroom-and-white-bean-pasta-bake":103,"three-cheese-pasta-bake":103,"baked-mac-and-cheese-with-cauliflower":94,"ham-and-leek-pasta-gratin":104,"chicken-and-grape-pasta-salad":88,"egg-macaroni-salad":93,"broccoli-cheddar-pasta-salad":91,"blt-pasta-salad":92,"greek-yogurt-pasta-salad-with-cucumber":91,"avocado-and-corn-pasta-salad":92,"tuna-and-olive-pasta-salad":92,"roasted-pepper-and-arugula-pasta-salad":91,"shrimp-and-dill-pasta-salad":86,"mushroom-rice-pilaf":117,"garlic-herb-rice":117,"lemon-pepper-rice":117,"green-rice-with-spinach":117,"cilantro-lime-rice":117,"green-chile-rice":117,"lemon-dill-rice":117,"greek-spinach-rice":117,"tomato-and-feta-rice":117,"cumin-rice":117,"vegetable-pulao":117,"shrimp-fried-rice":116,"pineapple-fried-rice-with-shrimp":116,"ham-and-cheddar-scramble":130,"spinach-and-mushroom-scramble":129,"bacon-tomato-and-cheddar-scramble":130,"western-scramble":130,"potato-and-bacon-scramble":130,"spinach-and-feta-scramble":129,"eggs-with-garlic-greens":129,"scrambled-eggs-with-asparagus-and-ham":130,"broccoli-and-cheddar-frittata":134,"zucchini-and-parmesan-frittata":134,"spinach-and-cheddar-egg-muffins":256,"ham-and-pepper-egg-muffins":256,"bacon-and-tomato-egg-muffins":256,"black-bean-and-salsa-egg-muffins":256,"green-chile-egg-muffins":256,"ham-and-cabbage-hash":11,"bubble-and-squeak":11,"potato-hash-with-feta-and-olives":11,"blueberry-almond-oatmeal":138,"pumpkin-spice-oatmeal":137,"cranberry-orange-oatmeal":138,"cherry-almond-oatmeal":138,"pear-and-ginger-oatmeal":138,"oatmeal-raisin-cookie-style-oatmeal":137,"applesauce-oatmeal":137,"spiced-banana-oatmeal-island-style":137,"mango-cashew-oatmeal":138,"date-and-tahini-oatmeal":137,"blueberry-lemon-overnight-oats":150,"strawberry-cheesecake-overnight-oats":150,"peanut-butter-and-jam-overnight-oats":150,"banana-bread-overnight-oats":136,"banana-walnut-pancakes":141,"oatmeal-raisin-pancakes":141,"zucchini-pancakes-savory":141,"applesauce-pancakes":141,"oat-milk-banana-pancakes":141,"corn-and-cheddar-griddle-cakes":141,"kimchi-pancakes":141,"zucchini-and-scallion-pancakes-korean-style":141,"apple-and-raisin-pancakes-german-style":141,"strawberry-banana-smoothie":145,"grape-and-kiwi-smoothie":144,"raspberry-lemon-smoothie":145,"savory-yogurt-with-cucumber-and-olives":244,"barbecue-chicken-melt":162,"buffalo-chicken-melt":162,"caprese-panini":165,"pesto-chicken-panini":162,"zucchini-and-ricotta-panini":165,"tomato-arugula-and-goat-cheese-panini":165,"croque-style-ham-and-swiss":166,"chicken-salad-sandwich":162,"chicken-salad-with-grapes-and-pecans":162,"blt":163,"tuna-and-white-bean-sandwich":161,"turkey-club-style-sandwich":159,"curried-chicken-salad-sandwich":162,"tomato-mozzarella-and-pesto-sandwich":164,"greek-chicken-pita":162,"chicken-banh-mi-style-sandwich":162,"chicken-torta-style-sandwich":162,"coronation-style-chicken-sandwich":162,"ham-radish-and-cream-cheese-sandwich":166,"deviled-ham-sandwich":163,"southwest-chicken-wraps":169,"chicken-and-rice-burritos":169,"classic-beef-burgers":71,"black-bean-burgers":73,"beet-and-black-bean-burgers":73,"sweet-potato-and-white-bean-burgers":73,"chickpea-and-carrot-burgers":74,"quinoa-and-black-bean-burgers":73,"white-bean-and-basil-burgers":73,"korean-style-beef-burgers":71,"teriyaki-style-burgers-with-pineapple":71,"spicy-bean-and-corn-burgers":73,"kofta-style-beef-burgers-in-pita":71,"falafel-style-burgers":74,"chickpea-and-spinach-masala-burgers":74,"black-bean-island-burgers-with-mango":73,"gnocchi-tomato-and-mozzarella-sheet-pan":96,"gnocchi-and-broccoli-sheet-pan":96,"hoisin-salmon-and-broccoli":16,"moroccan-spiced-salmon-and-carrots":17,"shrimp-skewers-with-coriander":179,"red-curry-shrimp-skewers":179,"jerk-shrimp-skewers":179,"chili-lime-shrimp-skewers":179,"white-pizza-with-spinach":186,"mushroom-and-goat-cheese-flatbread":187,"bacon-corn-and-tomato-flatbread":184,"peach-and-goat-cheese-flatbread":183,"refried-bean-tostada-pizzas":184,"spinach-and-feta-flatbread":186,"avocado-toast-with-egg":152,"avocado-corn-and-bacon-toast":151,"tomato-and-basil-bruschetta":154,"ricotta-and-pesto-toast":155,"welsh-rarebit-style-toast":155,"eggplant-stuffed-with-beef":189,"vegetarian-stuffed-peppers-with-black-beans":190,"hoisin-chicken-lettuce-wraps":171,"black-bean-lettuce-wraps":172,"buffalo-chicken-lettuce-wraps":171,"jerk-chicken-lettuce-wraps":171,"roasted-brussels-sprouts-with-maple":12,"garlic-roasted-potatoes":11,"roasted-cauliflower-with-paprika":13,"roasted-green-beans-with-garlic":235,"roasted-brussels-sprouts-with-bacon":12,"oven-potato-wedges":11,"roasted-asparagus-with-parmesan":15,"roasted-cauliflower-with-pesto":13,"greek-lemon-potatoes":11,"roasted-cauliflower-with-tahini":13,"curry-roasted-cauliflower":13,"roasted-potatoes-with-turmeric-and-cumin":11,"gochujang-roasted-brussels-sprouts":12,"chili-lime-roasted-cauliflower":13,"roasted-potatoes-with-bacon-and-onion":11,"roast-potatoes-with-sage-and-onion":11,"paprika-potatoes-bravas-style":11,"garlic-saut-ed-spinach":234,"green-beans-with-bacon":235,"buttered-corn-with-scallions":237,"creamed-spinach":234,"creamed-corn-with-peppers":237,"kale-with-raisins-and-walnuts":236,"greens-with-oyster-sauce":236,"miso-butter-green-beans":235,"sesame-spinach":234,"green-beans-with-cumin-and-coconut":235,"curried-corn-and-peas":237,"collard-greens-with-vinegar":236,"okra-and-tomatoes":238,"maque-choux-style-corn":237,"collards-with-peanuts-and-tomato":236,"ethiopian-style-greens":236,"brazilian-style-garlic-collards":236,"greens-in-coconut-milk":236,"green-beans-with-ham":235,"mashed-sweet-potatoes-with-maple":233,"coconut-mashed-sweet-potatoes":233,"broccoli-slaw":220,"classic-potato-salad":211,"beet-and-apple-slaw":217,"cucumber-and-dill-salad-with-sour-cream":213,"peanut-slaw":220,"cucumber-salad-with-peanuts":213,"sesame-cabbage-slaw":220,"carrot-and-radish-slaw":220,"spicy-cucumber-salad":213,"tomato-and-onion-salad":215,"lentil-and-tomato-side-salad":207,"cucumber-raita":213,"french-carrot-salad":220,"potato-and-green-bean-salad":210,"potato-salad-with-bacon":210,"mustard-slaw":220,"cajun-potato-salad":211,"roasted-pepper-and-tuna-salad":224,"baba-ganoush":246,"avocado-yogurt-dip":242,"ranch-style-yogurt-dip":245,"spinach-artichoke-dip-cold":249,"banana-nut-muffins":250,"pumpkin-muffins":250,"apple-cinnamon-muffins":250,"carrot-raisin-muffins":250,"cranberry-orange-muffins":250,"double-chocolate-muffins":254,"oatmeal-raisin-muffins":250,"zucchini-muffins":250,"peach-muffins":250,"cherry-almond-muffins":250,"maple-walnut-muffins":250,"banana-oat-muffins":250,"applesauce-muffins":250,"pear-and-ginger-muffins":250,"pumpkin-bread-loaf":258,"zucchini-bread-loaf":258,"cranberry-walnut-loaf":258,"lemon-yogurt-loaf":258,"mocha-chip-muffins":254,"pecan-sweet-potato-loaf":258,"date-and-walnut-loaf":258,"raisin-and-orange-loaf":258,"apple-crisp":260,"peach-crisp":263,"blueberry-crisp":262,"strawberry-crisp":262,"almond-flour-berry-crisp":262,"oatmeal-raisin-cookies":266,"pumpkin-cookies":270,"gingerbread-style-cookies":270,"peanut-butter-oat-bars":273,"oat-and-jam-bars":273,"shortbread-style-cookies":271,"mocha-bites":297,"chocolate-peanut-butter-bites":297,"sunflower-date-bites":297,"berry-yogurt-pops":277,"watermelon-lime-pops":275,"berry-frozen-yogurt":274,"mango-lime-pops":276,"mango-yogurt-pops-kulfi-style":276,"coconut-chickpea-curry":59,"weeknight-beef-chili":284,"spaghetti-with-meat-sauce":78,"beef-and-broccoli":23,"peanut-noodles":101,"tuna-melt":161,"pork-chops-with-apples":6,"hummus-and-vegetables":240,"lentil-vegetable-soup":40,"cauliflower-fried-rice-with-egg":114,"baked-apples-with-oats":259,"chocolate-chip-cookies":264,"flourless-peanut-butter-cookies":268,"tofu-miso-soup":43,"beef-bulgogi":24,"japchae-glass-noodles":98,"spicy-korean-chicken-stew":292,"vietnamese-shaking-beef":23,"shrimp-pad-thai":99,"thai-yellow-curry-with-potatoes":51,"chana-masala":60,"palak-paneer":65,"lamb-curry-with-yogurt":68,"chicken-adobo":292,"chicken-souvlaki":175,"shish-tawook":176,"fattoush":193,"vegetable-gumbo-with-greens":38,"west-african-peanut-stew":283,"colcannon":231,"lomo-saltado":24,"baked-pork-chops":7,"banana-walnut-oatmeal-usda-kitchen":136,"cucumber-yogurt-and-herb-dip":244,"elaine-s-green-mash-potatoes":232,"fish-with-spinach":125,"greek-pork-chops":6,"lentil-barley-soup":32,"mango-shake":146,"peach-apple-crisp":263,"ratatouille-usda-kitchen":14,"spinach-tomatoes-and-corn":234,"stir-fried-beef":23,"beef-and-pepper-stir-fry":24,"beef-with-snow-peas":23,"ginger-beef-with-carrots":24,"miso-butter-mushroom-and-beef-stir-fry":23,"beef-and-zucchini-korean-style":24,"lemongrass-beef-and-beans":23,"lime-pepper-steak-and-onions":24,"steak-and-mushroom-stir-fry":23,"chicken-and-spinach-curry":51,"chickpea-and-potato-curry":59,"lamb-and-spinach-curry-saag-style":68,"lamb-rogan-josh-style-curry":68,"paneer-and-pea-curry":66,"paneer-butter-style-curry":65,"lamb-keema-with-potatoes":68,"sweet-potato-and-chickpea-curry":59,"chicken-korma":51,"coconut-chicken-curry":51,"thai-red-curry-chicken":51,"japanese-style-chicken-curry":51,"jamaican-style-curry-chicken":51,"trinidad-style-chickpea-and-potato-curry":59,"ethiopian-style-chicken-stew":52,"ethiopian-style-potatoes-carrots-and-cabbage":57,"filipino-style-chicken-curry":51,"curry-house-chicken-balti-style":51,"coronation-style-chicken-curry":51,"beef-and-barley-soup":45,"ham-and-white-bean-soup":38,"smoked-sausage-and-kale-soup":41,"zucchini-and-corn-soup":49,"cauliflower-chowder":35,"italian-sausage-and-tortellini-soup":289,"italian-lentil-and-tomato-soup":40,"sausage-bean-and-kale-soup":37,"mexican-style-vegetable-soup":48,"greek-lentil-soup":32,"spanish-garlic-and-white-bean-soup":39,"beef-and-spinach-noodle-soup":46,"miso-mushroom-soup-with-tofu":44,"vietnamese-beef-noodle-soup":45,"korean-style-beef-and-radish-soup":46,"sauerkraut-and-sausage-soup":41,"caribbean-pumpkin-and-black-bean-soup":39,"brazilian-style-kale-and-sausage-soup":41,"filipino-beef-and-corn-soup":45,"collard-and-white-bean-soup-with-ham":38,"smoky-pork-and-corn-chili":290,"bacon-and-bean-chili":284,"pork-ragu-over-polenta":291,"pork-chili-verde":290,"greek-chickpea-stew":59,"eggplant-and-chickpea-stew":59,"moroccan-vegetable-tagine":59,"ghanaian-style-chickpea-and-peanut-stew":59,"berbere-chickpea-stew":59,"spanish-chickpea-and-spinach-stew":59,"spanish-pork-and-pepper-stew":291,"brown-stew-chicken":292,"pork-and-sauerkraut-stew":290,"korean-braised-chicken-with-sweet-potato":292,"red-braised-pork":291,"braised-chicken-and-mushrooms":292,"filipino-pork-and-pineapple-stew":290,"filipino-chicken-and-tomato-stew":292,"steak-tacos-with-onion-and-cilantro":110,"korean-beef-tacos":108,"buffalo-chicken-tacos":105,"philly-steak-tacos":110,"greek-picnic-couscous-salad":202,"brown-rice-and-pinto-bean-salad":204,"cranberry-walnut-quinoa-salad":200,"kale-and-quinoa-salad":200,"jeweled-couscous":201,"sesame-edamame-quinoa-salad":199,"thai-peanut-quinoa-salad":199,"cobb-salad":195,"barbecue-chicken-salad":205,"beet-and-orange-salad":218,"antipasto-salad":226,"southwest-chicken-salad":205,"edamame-and-avocado-salad":214,"chopped-cucumber-and-tomato-salad":193,"spiced-chickpea-and-spinach-salad":209,"green-bean-and-tomato-salad":215,"paprika-chicken-and-corn-salad":195,"watermelon-and-feta-salad":221,"avocado-corn-and-tomato-salad":193,"penne-with-tomato-cream-sauce":85,"spicy-tomato-penne":85,"pasta-with-peas-and-ham":83,"chicken-pesto-pasta":89,"gluten-free-pasta-with-broccoli-and-chicken":88,"buffalo-chicken-pasta":89,"barbecue-chicken-pasta":89,"greek-shrimp-and-tomato-pasta":87,"creamy-green-chile-chicken-pasta":89,"garlic-sesame-noodles":101,"peanut-noodles-with-cucumber":101,"shrimp-and-vegetable-lo-mein":97,"edamame-and-ginger-noodles":101,"gochujang-beef-noodles":79,"coconut-curry-noodles-with-shrimp":97,"peanut-rice-noodles-with-vegetables":101,"pasta-with-yogurt-and-spiced-beef":78,"toasted-noodle-style-pasta-with-shrimp":97,"baked-pasta-with-eggplant":102,"ham-and-pea-pasta-salad":83,"tortellini-salad":92,"asparagus-and-lemon-pasta-salad":84,"sesame-noodle-salad":101,"peanut-noodle-salad":101,"thai-noodle-salad-with-shrimp":97,"filipino-style-chicken-macaroni-salad":89,"carrot-rice-with-cinnamon":121,"southwest-fried-rice":115,"ham-potato-and-swiss-frittata":133,"sausage-and-pepper-frittata":131,"potato-and-rosemary-frittata":135,"green-chile-and-potato-frittata":133,"cajun-sausage-frittata":132,"curried-potato-and-pea-hash":234,"apple-cinnamon-oatmeal":137,"carrot-cake-oatmeal":137,"maple-pecan-oatmeal":137,"sweet-potato-pie-style-oatmeal":137,"chai-spiced-oatmeal":137,"moroccan-spiced-oatmeal-with-dates-and-orange":137,"pumpkin-pancakes":139,"whole-wheat-pancakes":140,"apple-cinnamon-pancakes":139,"carrot-cake-pancakes":139,"peach-pancakes":139,"sweet-potato-pancakes":139,"peanut-butter-pancakes":139,"yogurt-pancakes":140,"pear-and-ginger-pancakes":139,"cornmeal-pancakes":139,"coconut-pancakes":139,"banana-pancakes-caribbean-style":140,"orange-and-ricotta-pancakes":140,"sweet-corn-pancakes":140,"carrot-and-orange-smoothie":147,"mango-lassi":146,"turmeric-and-mango-smoothie":147,"coconut-mango-smoothie":146,"berry-crunch-parfait":149,"ricotta-and-berry-bowl":149,"tuna-and-cheddar-melt-with-pickles":161,"tuna-salad-sandwich":160,"ham-and-swiss-sandwich":163,"tuna-and-olive-sandwich-italian-style":161,"chicken-caesar-style-wraps":169,"buffalo-chicken-wraps":169,"barbecue-chicken-wraps":169,"chicken-apple-and-walnut-wraps":169,"greek-chicken-wraps":169,"chickpea-and-feta-wraps":168,"hummus-style-chickpea-wraps":170,"chicken-shawarma-style-wraps":169,"thai-peanut-chicken-wraps":169,"sesame-chicken-wraps":169,"curried-chicken-wraps":169,"curried-chickpea-and-mango-wraps":168,"jerk-style-chicken-wraps-with-mango":167,"chicken-pesto-wraps":169,"salmon-and-asparagus-sheet-pan":17,"lemon-garlic-baked-cod":127,"crispy-breadcrumb-cod":125,"baked-fish-with-creamed-style-spinach":127,"almond-crusted-fish":125,"parmesan-crusted-fish":127,"baked-fish-with-tomatoes-and-olives":125,"fish-with-artichokes-and-capers":127,"greek-baked-fish-with-feta":125,"chili-lime-baked-fish":127,"baked-fish-with-salsa":125,"soy-ginger-cod":127,"coconut-lime-fish":125,"tandoori-style-baked-fish":127,"mustard-and-turmeric-fish":125,"fish-with-peppers-and-onions-escovitch-style":127,"cajun-baked-fish":125,"fish-with-tahini-sauce":127,"baked-fish-with-peppers-and-paprika":125,"fish-with-fennel-and-tomato":127,"moroccan-style-baked-fish":125,"fish-with-avocado-and-lime-salsa":127,"honey-garlic-pork-chops":7,"pork-chops-with-peach-pan-sauce":6,"cranberry-pork-chops":7,"smothered-pork-chops":6,"cherry-pork-chops":7,"chicken-with-kale-and-white-beans":4,"pork-chops-with-cabbage-and-apple":6,"pork-chops-with-peppers-and-vinegar":7,"pork-chops-with-leeks-and-mustard":6,"pork-chops-with-oregano-and-lemon":7,"green-chile-pork-chops":6,"garam-masala-pork-chops-with-peas":7,"ginger-soy-pork-chops":6,"jerk-pork-chops-with-pineapple":7,"mojo-style-pork-chops":6,"pork-with-peppers-and-paprika":7,"pork-chops-with-mustard-and-onions":6,"pork-chops-with-sauerkraut-and-apple":7,"pepper-jelly-style-pork-chops":6,"pineapple-soy-pork-chops":7,"greek-chicken-kebabs-with-zucchini":175,"greek-pork-skewers":180,"yogurt-marinated-chicken-kebabs":176,"steak-kebabs-with-allspice":174,"steak-and-mushroom-kebabs":174,"barbecue-chicken-and-pineapple-skewers":175,"honey-mustard-chicken-skewers":176,"maple-pork-and-peach-skewers":181,"tandoori-chicken-tikka":175,"jerk-chicken-and-pineapple-skewers":176,"bulgogi-style-beef-skewers":173,"lemongrass-beef-skewers":174,"peanut-spiced-beef-skewers-suya-style":174,"peri-peri-style-chicken-skewers":175,"filipino-style-barbecue-pork-skewers":180,"paprika-pork-skewers":181,"beef-skewers-with-vinegar-and-cumin-anticucho-style":173,"rosemary-chicken-skewers":176,"caprese-style-chicken-skewers":175,"eggplant-and-ricotta-pita-pizza":182,"ham-and-pineapple-pita-pizza":182,"greek-pita-pizza":185,"avocado-toast-with-tomato":153,"cottage-cheese-and-tomato-toast":155,"avocado-egg-and-lime-toast":152,"classic-stuffed-peppers":188,"taco-stuffed-peppers":188,"classic-mashed-potatoes":231,"garlic-mashed-potatoes":232,"sour-cream-and-scallion-mashed-potatoes":231,"cheddar-mashed-potatoes":232,"buttermilk-mashed-potatoes":231,"olive-oil-mashed-potatoes":232,"mashed-potatoes-with-leeks":231,"miso-mashed-potatoes":232,"mashed-potatoes-with-goat-cheese":231,"creamy-coleslaw":212,"three-bean-salad":203,"garlicky-smashed-cucumbers":214,"chickpea-and-herb-salad":209,"carrot-salad-with-lemon-and-cumin":219,"moroccan-style-carrot-salad":219,"cucumber-and-tomato-salad-with-ginger":215,"classic-hummus":240,"roasted-pepper-hummus":240,"beet-hummus":240,"white-bean-and-rosemary-dip":247,"sun-dried-tomato-and-white-bean-dip":247,"pesto-white-bean-dip":247,"tzatziki":245,"black-bean-dip":248,"avocado-and-corn-salsa":243,"pinto-and-corn-cowboy-caviar":248,"cheddar-and-scallion-muffins":256,"ham-and-cheddar-muffins":256,"banana-bread-loaf":257,"banana-coconut-loaf":257,"apple-cranberry-crisp":259,"apple-pecan-crisp":259,"peach-and-blueberry-crisp":263,"double-chocolate-cookies":265,"peanut-butter-cookies":269,"almond-flour-chocolate-chip-cookies":264,"date-and-walnut-bars":272,"berry-and-melon-salad":222,"waldorf-style-fruit-salad":221,"rainbow-fruit-salad":222,"creamy-fruit-salad":221,"autumn-fruit-salad":222,"melon-with-lime-and-chili":221,"tropical-fruit-salad":222,"mango-and-melon-salad-with-ginger":221,"fruit-chaat-style-salad":222,"salpicon-style-fruit-cup":221,"butter-style-chicken-curry":53,"red-lentil-dal":63,"three-bean-vegetable-chili":39,"smash-burgers":72,"vegetable-fried-rice":114,"seared-steak-with-garlic-mushrooms":10,"teriyaki-salmon":123,"caramel-pork-and-eggs":27,"chicken-tikka-masala":52,"spanish-potato-omelet":135,"pork-schnitzel":8,"beef-rouladen":9,"oven-fish-and-chips":128,"pasta-bolognese":77,"spanish-frittata":133,"hoisin-pork-and-cabbage":28,"pork-and-asparagus-stir-fry":27,"ginger-pork-stir-fry-shogayaki-style":30,"spicy-pork-and-kimchi-stir-fry":30,"filipino-green-beans-and-pork":28,"honey-garlic-pork-and-broccoli":27,"butternut-squash-and-lentil-curry":62,"spinach-dal":64,"coconut-red-lentil-dal":62,"tomato-lentil-dal":63,"black-bean-soup":39,"sweet-potato-and-black-bean-soup":39,"cuban-style-white-bean-and-ham-soup":38,"pork-and-pineapple-tacos-al-pastor-style":107,"kimchi-pork-tacos":111,"caprese-couscous-salad":202,"panzanella-bread-salad":193,"caprese-salad-with-arugula":216,"ginger-dressing-salad":214,"kachumber-salad":215,"eggplant-and-tomato-pasta":85,"chicken-alfredo-style-pasta":90,"beef-and-mushroom-ragu":77,"gnocchi-with-tomato-and-mozzarella":96,"tortellini-with-peas-and-bacon":95,"cheeseburger-macaroni-skillet":77,"chili-mac":77,"cajun-chicken-pasta":90,"taco-pasta":77,"rasta-style-pasta-with-jerk-chicken":90,"italian-pasta-salad":91,"greek-pasta-salad":91,"turmeric-rice-with-raisins":121,"dill-and-pea-rice":118,"coconut-rice-with-cashews":118,"lemon-rice-with-peanuts":118,"saffron-style-yellow-rice":121,"curried-rice-with-peas-south-african-style":121,"ham-and-egg-fried-rice":115,"ginger-mushroom-fried-rice":114,"edamame-fried-rice":115,"crab-fried-rice":114,"gochujang-vegetable-fried-rice":115,"miso-and-corn-fried-rice":114,"curried-fried-rice-with-peas-and-cashews":115,"bacon-and-brussels-sprout-fried-rice":114,"potato-and-pepper-egg-bake":135,"masala-vegetable-frittata":133,"potato-and-bacon-farmer-s-egg-bake":134,"banana-walnut-oatmeal":136,"oat-milk-banana-oatmeal":137,"lemon-ricotta-pancakes":142,"cottage-cheese-pancakes":143,"mango-pineapple-smoothie":148,"lime-and-mango-smoothie":148,"classic-grilled-cheese":156,"grilled-cheese-with-tomato":157,"apple-cheddar-grilled-cheese":158,"peach-and-cheddar-grilled-cheese":156,"green-chile-grilled-cheese":157,"kimchi-grilled-cheese":158,"cheddar-and-onion-toastie":156,"pimento-style-grilled-cheese":157,"mushroom-swiss-burgers":72,"barbecue-cheddar-burgers":72,"blue-cheese-burgers":70,"pizza-burgers":72,"jalapeno-cheddar-burgers":72,"beef-burgers-with-sauerkraut-and-mustard":72,"maple-glazed-salmon":123,"pecan-crusted-salmon":124,"barbecue-salmon":123,"salmon-with-corn-and-peppers":123,"miso-baked-salmon":124,"red-curry-baked-salmon":124,"gochujang-baked-salmon":124,"jerk-salmon-with-pineapple":123,"salmon-with-coriander-and-mint-yogurt":123,"salmon-with-mustard-and-thyme-crust":123,"steak-with-onions-and-worcestershire":9,"steak-with-blue-cheese-and-mushrooms":10,"steak-pizzaiola":9,"steak-with-green-peppercorn-style-sauce":9,"steak-ranchero-style":9,"butter-soy-steak-with-mushrooms":10,"creole-steak":9,"steak-with-chimichurri":9,"yakitori-style-chicken":178,"gochujang-chicken-skewers":178,"margherita-naan-pizza":183,"artichoke-and-olive-pita-pizza":185,"pinto-bean-and-tomato-salad":206,"blueberry-muffins":252,"lemon-berry-muffins":253,"strawberry-banana-muffins":252,"cheddar-jalapeno-corn-muffins":251,"apple-and-berry-crumble":261,"oatmeal-chocolate-chip-cookies":267,"chili-lime-fruit-cups":222,"watermelon-cucumber-and-feta-cups":221,"chicken-fajitas":19,"minestrone":34,"thai-basil-chicken":18,"beef-bourguignon":278,"fasolada-bean-soup":38,"ropa-vieja":280,"irish-lamb-stew":286,"chicken-ratatouille":22,"greek-salad-with-chicken":192,"pear-salad":219,"thai-pineapple-pork":26,"curry-paste-green-beans-and-chicken":21,"vietnamese-ginger-chicken":18,"barbecue-chicken-and-corn-skillet":19,"curry-chicken-and-peppers-island-style":21,"tuscan-white-bean-and-kale-soup":38,"pasta-e-fagioli":34,"greek-vegetable-and-white-bean-soup":38,"vegetable-soup-with-pesto-pistou-style":34,"beef-and-mushroom-stew":278,"texas-style-chili-without-beans":280,"beef-daube-style-stew":282,"spring-lamb-stew":287,"italian-beef-stew":282,"beef-birria-style-stew":280,"greek-beef-stew-with-cinnamon":282,"lamb-with-orzo-style-pasta":286,"lamb-and-dried-fruit-stew":287,"okra-and-beef-stew":280,"moroccan-beef-and-raisin-stew":278,"ethiopian-beef-stew":280,"nigerian-style-beef-and-spinach-stew":280,"venezuelan-style-shredded-beef":280,"beef-and-root-vegetable-stew":278,"beef-and-barley-stew":278,"lancashire-style-lamb-hotpot":286,"smothered-beef-and-onions":280,"braised-beef-with-turnips":280,"vietnamese-beef-and-carrot-stew":278,"greek-quinoa-salad":191,"caesar-style-salad-with-chickpea-crunch":209,"greek-chicken-salad":192,"mango-avocado-and-black-bean-salad":205,"bacon-ranch-style-pasta-salad":91,"pesto-pasta-salad":82,"caprese-pasta-salad":91,"mexican-style-tomato-rice":119,"spanish-rice-with-tomatoes-and-paprika":120,"red-rice-with-bacon":119,"creole-tomato-rice":119,"blueberry-pancakes":139,"bacon-and-avocado-grilled-cheese":158,"mushroom-swiss-melt":156,"pizza-grilled-cheese":157,"pear-blue-cheese-and-walnut-melt":158,"black-bean-torta-style-melt":165,"bacon-cheeseburgers":70,"honey-mustard-salmon":124,"chicken-satay-style-skewers":177,"corn-and-black-bean-salad":205,"white-bean-salad":204,"mango-and-black-bean-salad":205,"baked-salmon-with-lemon":122,"kimchi-fried-rice":113,"chicken-stir-fry":31,"chicken-and-broccoli-stir-fry":31,"orange-chicken-stir-fry":31,"sweet-and-sour-chicken-skillet":31,"teriyaki-chicken-stir-fry":31,"gochujang-chicken-stir-fry":31,"peanut-chicken-stir-fry":31,"chili-chicken-indo-chinese-style":31,"peruvian-style-chicken-saltado":31,"classic-beef-stew":279,"mexican-beef-and-potato-stew":279,"bolivian-style-beef-and-peanut-stew":279,"goulash-style-beef-stew":281,"korean-braised-beef-and-potatoes":279,"filipino-beef-and-tomato-stew":279,"kimchi-and-bacon-fried-rice":113,"java-style-yellow-fried-rice":115,"ham-and-cheddar-melt":156,"spinach-and-goat-cheese-melt":157,"spinach-and-feta-melt":158,"sauerkraut-and-swiss-melt-with-ham":165,"dill-yogurt-salmon":126,"pesto-baked-salmon":122,"salmon-with-cucumber-yogurt":126,"skillet-lemon-chicken":4,"tandoori-style-chicken":4,"kung-pao-chicken":20,"jerk-style-chicken":2,"senegalese-lemon-onion-chicken":4,"peruvian-creamy-chicken":2,"cashew-chicken":31,"chicken-with-mushroom-pan-sauce":2,"ranch-style-creamy-chicken":2,"chicken-with-corn-and-tomatoes":3,"maple-mustard-chicken-thighs":2,"chicken-piccata":4,"chicken-marsala-style-with-red-wine":2,"tuscan-style-creamy-chicken":2,"chicken-pizzaiola":2,"bruschetta-chicken":3,"chicken-with-artichokes-and-olives":4,"lemon-asparagus-chicken":5,"chicken-with-mustard-cream":2,"chicken-with-white-wine-and-herbs":2,"chicken-with-grapes":2,"chicken-with-goat-cheese-and-spinach":0,"greek-lemon-chicken-skillet":3,"greek-chicken-with-zucchini-and-dill":4,"salsa-chicken":1,"chili-rubbed-chicken-with-corn":2,"coconut-curry-chicken-cutlets":0,"red-curry-chicken-thighs":1,"peanut-sauce-chicken":5,"sweet-and-spicy-gochujang-chicken":2,"caramel-ginger-chicken":0,"orange-and-thyme-chicken-island-style":1,"chicken-with-dates-and-cumin":5,"lemon-chicken-with-onions":4,"moroccan-style-chicken-with-olives":4,"berbere-chicken-with-tomatoes":3,"chicken-with-paprika-and-garlic":2,"cajun-chicken-with-peppers":0,"chicken-with-creamy-corn":1,"chicken-with-cilantro-sauce":5,"chicken-with-leeks-and-cheddar":0,"tomato-cucumber-and-feta-salad":191,"village-greek-salad":191,"taco-salad-with-beans":205,"italian-chopped-salad":226,"greek-salad-with-chickpeas":208};
