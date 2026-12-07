/* भूगोल अध्ययन — अतिरिक्त MCQ (भाग 2): जैव भूगोल, विश्व का प्रादेशिक भूगोल, आर्थिक भूगोल, पर्यटन, प्रादेशिक नियोजन, पर्यावरण भूगोल.
 * Appends to BHUGOL.EXTRA[bank]. Format: [hiQ, [hi options], enQ, [en options], correctIndex]. Keep after extra-questions.js. */
(function(E){
function add(k, list){ E[k] = (E[k] || []).concat(list); }

add('bio', [
["प्राणियों के वितरण का अध्ययन क्या कहलाता है?",["पादप भूगोल","प्राणी भूगोल (ज़ूजियोग्राफ़ी)","मृदा विज्ञान","जलवायु विज्ञान"],"The study of animal distribution is called?",["Phytogeography","Zoogeography","Pedology","Climatology"],1],
["जीवमंडल (Biosphere) शब्द पहली बार किसने प्रयोग किया?",["एडुअर्ड सुएस","टैन्सले","हेकेल","डार्विन"],"Who first used the term ‘biosphere’?",["Eduard Suess","Tansley","Haeckel","Darwin"],0],
["पारितंत्र के अजैविक घटक कौन-से हैं?",["प्रकाश, ताप, जल, मृदा","उत्पादक","उपभोक्ता","अपघटक"],"Which are abiotic components of an ecosystem?",["Light, heat, water, soil","Producers","Consumers","Decomposers"],0],
["कवक और जीवाणु पारितंत्र में क्या कहलाते हैं?",["उत्पादक","अपघटक","प्राथमिक उपभोक्ता","शीर्ष उपभोक्ता"],"Fungi and bacteria in an ecosystem are?",["Producers","Decomposers","Primary consumers","Top consumers"],1],
["नंगी चट्टान पर अनुक्रमण की शुरुआत प्रायः कौन करता है?",["लाइकेन","बड़े वृक्ष","घास","झाड़ियाँ"],"Succession on bare rock is usually begun by?",["Lichens","Large trees","Grasses","Shrubs"],0],
["एक जीव को लाभ और दूसरे को न लाभ न हानि—यह संबंध क्या कहलाता है?",["सहभोजिता (कमेन्सलिज़्म)","परजीविता","परभक्षण","प्रतिस्पर्धा"],"One species benefits and the other is unaffected—this is?",["Commensalism","Parasitism","Predation","Competition"],0],
["शेर और हिरण का संबंध किस प्रकार का है?",["परभक्षण","सहोपकारिता","सहभोजिता","सहजीविता"],"The lion–deer relationship is?",["Predation","Mutualism","Commensalism","Symbiosis"],0],
["टुंड्रा बायोम की प्रमुख वनस्पति कौन-सी है?",["काई, लाइकेन, छोटी झाड़ियाँ","सदाबहार वृक्ष","सागौन","कँटीली झाड़ियाँ"],"The main vegetation of the tundra is?",["Mosses, lichens, dwarf shrubs","Evergreen trees","Teak","Thorny scrub"],0],
["सवाना बायोम मुख्यतः किस प्रकार का है?",["उष्णकटिबंधीय घास का मैदान","शीतोष्ण वन","हिमाच्छादित","मरुस्थल"],"The savanna biome is mainly?",["Tropical grassland","Temperate forest","Ice-covered","Desert"],0],
["वैलेस ने किस क्षेत्र का अध्ययन कर प्राणी-भौगोलिक प्रदेशों की रूपरेखा दी?",["मलय द्वीपसमूह","सहारा","आर्कटिक","एंडीज़"],"Wallace outlined zoogeographical regions after studying which area?",["Malay Archipelago","Sahara","Arctic","Andes"],0],
["विश्व में कुल कितने प्रमुख प्राणी-भौगोलिक प्रदेश (वैलेस) माने गए?",["छह","चार","आठ","दस"],"How many main zoogeographical regions did Wallace recognise?",["Six","Four","Eight","Ten"],0],
["भारत में ‘प्रोजेक्ट टाइगर’ कब शुरू हुआ?",["1973","1985","1992","2002"],"When did Project Tiger begin in India?",["1973","1985","1992","2002"],0],
["उत्तराखंड का सबसे पुराना राष्ट्रीय उद्यान कौन-सा है?",["जिम कॉर्बेट","राजाजी","गंगोत्री","गोविंद"],"Which is Uttarakhand's oldest national park?",["Jim Corbett","Rajaji","Gangotri","Govind"],0],
["जिम कॉर्बेट राष्ट्रीय उद्यान की स्थापना (हैली राष्ट्रीय उद्यान के रूप में) कब हुई?",["1936","1956","1973","1983"],"When was Jim Corbett National Park founded (as Hailey National Park)?",["1936","1956","1973","1983"],0],
["राजाजी राष्ट्रीय उद्यान किस वन्यजीव के लिए प्रसिद्ध है?",["हाथी","हिम तेंदुआ","कस्तूरी मृग","गैंडा"],"Rajaji National Park is famous for?",["Elephants","Snow leopard","Musk deer","Rhinoceros"],0],
["नंदा देवी और फूलों की घाटी राष्ट्रीय उद्यान किस सूची में शामिल हैं?",["यूनेस्को विश्व धरोहर","रामसर स्थल","टाइगर रिज़र्व","समुद्री उद्यान"],"Nanda Devi and Valley of Flowers National Parks are on which list?",["UNESCO World Heritage","Ramsar sites","Tiger reserves","Marine parks"],0],
["जैवमंडल आरक्षित क्षेत्र का कौन-सा भाग अनुसंधान और सीमित गतिविधि के लिए है?",["बफ़र क्षेत्र","कोर क्षेत्र","नगरीय क्षेत्र","औद्योगिक क्षेत्र"],"Which part of a biosphere reserve allows research and limited activity?",["Buffer zone","Core zone","Urban zone","Industrial zone"],0],
["भारत की पहली राष्ट्रीय वन नीति कब आई?",["1952","1988","1972","2006"],"When was India's first National Forest Policy issued?",["1952","1988","1972","2006"],0],
["‘वन अधिकार अधिनियम’ (अनुसूचित जनजाति और अन्य पारंपरिक वनवासी) कब पारित हुआ?",["2006","1980","1972","2010"],"When was the Forest Rights Act passed?",["2006","1980","1972","2010"],0],
["जैव-विविधता अधिनियम (भारत) कब पारित हुआ?",["2002","1992","1986","2010"],"When was India's Biological Diversity Act passed?",["2002","1992","1986","2010"],0]
]);

add('wrg', [
["यूरोप और एशिया की पारंपरिक सीमा कौन-सा पर्वत बनाता है?",["यूराल","आल्प्स","पिरेनीज़","कार्पेथियन"],"Which mountains form the traditional Europe–Asia boundary?",["Urals","Alps","Pyrenees","Carpathians"],0],
["यूरोप में फ़्रांस और स्पेन के बीच कौन-सा पर्वत है?",["पिरेनीज़","आल्प्स","एपेनाइन","बाल्कन"],"Which mountains lie between France and Spain?",["Pyrenees","Alps","Apennines","Balkans"],0],
["डेन्यूब नदी किस सागर में गिरती है?",["काला सागर","उत्तरी सागर","बाल्टिक सागर","भूमध्य सागर"],"The Danube flows into which sea?",["Black Sea","North Sea","Baltic Sea","Mediterranean"],0],
["नीदरलैंड में समुद्र से प्राप्त निचली भूमि क्या कहलाती है?",["पोल्डर","फ़्योर्ड","स्टेपी","पम्पास"],"Land reclaimed from the sea in the Netherlands is called?",["Polder","Fjord","Steppe","Pampas"],0],
["यूनाइटेड किंगडम का सबसे ऊँचा पर्वत कौन-सा है?",["बेन नेविस","स्नोडन","स्कैफ़ेल पाइक","मोंट ब्लांक"],"Which is the highest mountain in the United Kingdom?",["Ben Nevis","Snowdon","Scafell Pike","Mont Blanc"],0],
["ब्रिटेन का प्रसिद्ध कपड़ा उद्योग केंद्र ‘मैनचेस्टर’ किस प्रदेश में है?",["लंकाशायर","स्कॉटलैंड","वेल्स","कॉर्नवाल"],"Manchester, the famous textile centre, is in which region?",["Lancashire","Scotland","Wales","Cornwall"],0],
["उत्तरी सागर किसके लिए आर्थिक रूप से महत्वपूर्ण है?",["तेल और गैस, मत्स्यन","कॉफ़ी","रबड़","चाय"],"The North Sea is economically important for?",["Oil and gas, fishing","Coffee","Rubber","Tea"],0],
["उत्तरी अमेरिका का पश्चिमी पर्वत तंत्र कौन-सा है?",["रॉकी","अप्लेशियन","एंडीज़","यूराल"],"Which is the western mountain system of North America?",["Rockies","Appalachians","Andes","Urals"],0],
["अमेरिका के पूर्व में स्थित पुराने, घिसे पर्वत कौन-से हैं?",["अप्लेशियन","रॉकी","सिएरा नेवादा","कैस्केड"],"Which old, worn-down mountains lie in eastern USA?",["Appalachians","Rockies","Sierra Nevada","Cascades"],0],
["नियाग्रा जलप्रपात किन दो झीलों के बीच है?",["ईरी और ओंटारियो","सुपीरियर और ह्यूरन","मिशिगन और ह्यूरन","ईरी और सुपीरियर"],"Niagara Falls lies between which two lakes?",["Erie and Ontario","Superior and Huron","Michigan and Huron","Erie and Superior"],0],
["अमेरिका का ‘सन बेल्ट’ किसके लिए जाना जाता है?",["दक्षिण-पश्चिम का गर्म, तेज़ी से बढ़ता क्षेत्र","ठंडा उत्तरी भाग","केवल कोयला क्षेत्र","केवल गेहूँ क्षेत्र"],"The US ‘Sun Belt’ refers to?",["The warm, fast-growing south and south-west","The cold north","Only coalfields","Only wheat areas"],0],
["अमेरिका का ‘रस्ट बेल्ट’ किससे जुड़ा है?",["पुराने भारी उद्योगों का पतनशील क्षेत्र","नए IT केंद्र","कपास क्षेत्र","मरुस्थल"],"The US ‘Rust Belt’ refers to?",["Declining old heavy-industry areas","New IT hubs","Cotton areas","Deserts"],0],
["अमेरिका का कौन-सा नगर ‘मोटर सिटी’ कहलाता है?",["डेट्रॉइट","शिकागो","पिट्सबर्ग","ह्यूस्टन"],"Which US city is called ‘Motor City’?",["Detroit","Chicago","Pittsburgh","Houston"],0],
["अमेरिका का सबसे अधिक जनसंख्या वाला राज्य कौन-सा है?",["कैलिफ़ोर्निया","टेक्सास","न्यूयॉर्क","फ़्लोरिडा"],"Which is the most populous US state?",["California","Texas","New York","Florida"],0],
["लैटिन अमेरिका की अधिकांश जनसंख्या की भाषाएँ कौन-सी हैं?",["स्पेनिश और पुर्तगाली","अंग्रेज़ी और फ़्रेंच","डच और जर्मन","अरबी और फ़ारसी"],"Most Latin Americans speak?",["Spanish and Portuguese","English and French","Dutch and German","Arabic and Persian"],0],
["दक्षिण अमेरिका का सबसे बड़ा देश कौन-सा है?",["ब्राज़ील","अर्जेंटीना","पेरू","कोलंबिया"],"Which is the largest country of South America?",["Brazil","Argentina","Peru","Colombia"],0],
["ब्राज़ील का सबसे बड़ा नगर कौन-सा है?",["साओ पाउलो","रियो डी जनेरियो","ब्राज़ीलिया","सल्वाडोर"],"Which is Brazil's largest city?",["São Paulo","Rio de Janeiro","Brasília","Salvador"],0],
["ब्राज़ील की कौन-सी बड़ी आर्द्रभूमि विश्व की सबसे बड़ी आर्द्रभूमियों में है?",["पैंटानल","पम्पास","सेल्वा","काटिंगा"],"Which Brazilian wetland is among the world's largest?",["Pantanal","Pampas","Selva","Caatinga"],0],
["ब्राज़ील के उत्तर-पूर्व की शुष्क कँटीली वनस्पति क्या कहलाती है?",["काटिंगा","सेल्वा","पम्पास","टैगा"],"The dry thorny scrub of north-east Brazil is called?",["Caatinga","Selva","Pampas","Taiga"],0],
["इताइपु जलविद्युत बाँध किन देशों की सीमा पर है?",["ब्राज़ील और पराग्वे","ब्राज़ील और अर्जेंटीना","पेरू और चिली","कोलंबिया और वेनेज़ुएला"],"The Itaipu dam is on the border of?",["Brazil and Paraguay","Brazil and Argentina","Peru and Chile","Colombia and Venezuela"],0]
]);

add('eco', [
["आर्थिक भूगोल का पुराना नाम क्या था?",["वाणिज्यिक भूगोल","राजनीतिक भूगोल","जैव भूगोल","ऐतिहासिक भूगोल"],"What was economic geography earlier called?",["Commercial geography","Political geography","Biogeography","Historical geography"],0],
["‘हैंडबुक ऑफ़ कमर्शियल ज्योग्राफ़ी’ (1889) के लेखक कौन हैं?",["जॉर्ज चिशोम","ज़िमरमैन","वेबर","मरफ़ी"],"Who wrote the Handbook of Commercial Geography (1889)?",["George Chisholm","Zimmermann","Weber","Murphey"],0],
["वायु को किस प्रकार का संसाधन कहा जाता है?",["सर्वसुलभ","विरल","एकल-स्थानीय","अनवीकरणीय"],"Air is which kind of resource by distribution?",["Ubiquitous","Rare","Unique","Non-renewable"],0],
["लौह अयस्क का सबसे उत्तम प्रकार कौन-सा है?",["मैग्नेटाइट","लिमोनाइट","सिडेराइट","बॉक्साइट"],"Which is the best-quality iron ore?",["Magnetite","Limonite","Siderite","Bauxite"],0],
["विश्व का सबसे बड़ा लौह अयस्क निर्यातक देश कौन-सा है?",["ऑस्ट्रेलिया","भारत","जर्मनी","जापान"],"Which country is the largest exporter of iron ore?",["Australia","India","Germany","Japan"],0],
["एल्युमिनियम प्रगलन संयंत्र प्रायः कहाँ लगाए जाते हैं?",["सस्ती बिजली वाले स्थानों पर","केवल बंदरगाहों पर","केवल नगरों में","केवल मरुस्थलों में"],"Aluminium smelters are usually located?",["Where electricity is cheap","Only at ports","Only in cities","Only in deserts"],0],
["भूरा कोयला किसे कहा जाता है?",["लिग्नाइट","एंथ्रासाइट","बिटुमिनस","पीट"],"Which coal is called brown coal?",["Lignite","Anthracite","Bituminous","Peat"],0],
["ओपेक (OPEC) की स्थापना कब हुई?",["1960","1945","1973","1990"],"When was OPEC founded?",["1960","1945","1973","1990"],0],
["विश्व का सबसे बड़ा जलविद्युत संयंत्र ‘थ्री गॉर्जेस’ किस नदी पर है?",["यांग्त्सी","ह्वांग हो","मेकांग","अमेज़न"],"The Three Gorges dam is on which river?",["Yangtze","Huang He","Mekong","Amazon"],0],
["टैगा वन किस उद्योग के लिए आदर्श कच्चा माल देते हैं?",["लुगदी और कागज़","चीनी","चाय","रबड़"],"Taiga forests supply ideal raw material for?",["Pulp and paper","Sugar","Tea","Rubber"],0],
["विश्व का सबसे बड़ा गेहूँ निर्यातक देश (हाल के वर्षों में) कौन-सा है?",["रूस","भारत","चीन","बांग्लादेश"],"Which is the largest wheat exporter in recent years?",["Russia","India","China","Bangladesh"],0],
["विश्व का सबसे बड़ा चावल निर्यातक देश कौन-सा है?",["भारत","चीन","जापान","अमेरिका"],"Which is the largest rice exporter?",["India","China","Japan","USA"],0],
["कॉफ़ी की किस किस्म का प्रयोग प्रायः इंस्टेंट कॉफ़ी में होता है?",["रोबस्टा","अरेबिका","लाइबेरिका","कोई नहीं"],"Which coffee variety is mostly used for instant coffee?",["Robusta","Arabica","Liberica","None"],0],
["चाय का सबसे बड़ा निर्यातक देश कौन-सा है?",["केन्या","भारत","चीन","जापान"],"Which country is the largest exporter of tea?",["Kenya","India","China","Japan"],0],
["इस्पात बनाने में कबाड़ पिघलाने वाली भट्टी कौन-सी है?",["विद्युत आर्क भट्टी","वात्या भट्टी","कोक भट्टी","चूना भट्टी"],"Which furnace melts scrap to make steel?",["Electric arc furnace","Blast furnace","Coke oven","Lime kiln"],0],
["वेबर के अनुसार पदार्थ सूचकांक 1 से अधिक होने पर उद्योग कहाँ लगेगा?",["कच्चे माल के स्रोत के पास","बाज़ार के पास","कहीं भी","बंदरगाह पर"],"By Weber, if the material index is above 1, industry locates?",["Near the raw-material source","Near the market","Anywhere","At a port"],0],
["वेबर की ‘समपरिव्ययी रेखा’ (आइसोडापेन) किसे जोड़ती है?",["समान अतिरिक्त परिवहन लागत वाले बिंदु","समान तापमान","समान वर्षा","समान ऊँचाई"],"An isodapane joins points of equal?",["Extra transport cost","Temperature","Rainfall","Altitude"],0],
["लॉश के अनुसार प्रतिस्पर्धा के कारण बाज़ार क्षेत्र किस आकार के हो जाते हैं?",["षट्भुज","वृत्त","वर्ग","त्रिभुज"],"According to Lösch, competition shapes market areas into?",["Hexagons","Circles","Squares","Triangles"],0],
["लॉश की पुस्तक ‘द इकोनॉमिक्स ऑफ़ लोकेशन’ का मूल जर्मन संस्करण कब आया?",["1940","1909","1826","1933"],"When did Lösch's original German Economics of Location appear?",["1940","1909","1826","1933"],0],
["‘मानव संसाधन’ से तात्पर्य है—",["जनसंख्या की संख्या, कौशल और ज्ञान","केवल खनिज","केवल वन","केवल जल"],"‘Human resources’ means?",["The number, skills and knowledge of people","Minerals only","Forests only","Water only"],0]
]);

add('tou', [
["‘टूरिज़्म’ शब्द किस लैटिन शब्द से जुड़ा माना जाता है?",["टोर्नस (घूमने का औज़ार/चक्र)","टेरा","टेम्पस","टॉरस"],"‘Tourism’ is traced to which Latin word?",["Tornus (a turning tool/circle)","Terra","Tempus","Taurus"],0],
["आधुनिक संगठित पर्यटन के जनक किसे माना जाता है?",["थॉमस कुक","मार्को पोलो","इब्न बतूता","वास्को डी गामा"],"Who is regarded as the father of modern organised tourism?",["Thomas Cook","Marco Polo","Ibn Battuta","Vasco da Gama"],0],
["यूरोप में अभिजात युवाओं की शैक्षिक यात्रा क्या कहलाती थी?",["ग्रैंड टूर","हज","सफ़ारी","ट्रेक"],"The educational journey of young European aristocrats was called the?",["Grand Tour","Hajj","Safari","Trek"],0],
["अपने ही देश के भीतर यात्रा क्या कहलाती है?",["घरेलू पर्यटन","अंतर्राष्ट्रीय पर्यटन","बहिर्गामी पर्यटन","अंतर्गामी पर्यटन"],"Travel within one's own country is?",["Domestic tourism","International tourism","Outbound tourism","Inbound tourism"],0],
["विदेशी पर्यटकों का भारत आना भारत के लिए क्या है?",["अंतर्गामी (इनबाउंड) पर्यटन","बहिर्गामी पर्यटन","घरेलू पर्यटन","अंतरिक्ष पर्यटन"],"Foreign tourists coming to India is, for India,?",["Inbound tourism","Outbound tourism","Domestic tourism","Space tourism"],0],
["MICE पर्यटन में ‘C’ का अर्थ क्या है?",["कॉन्फ़्रेंस (सम्मेलन)","कल्चर","क्रूज़","कैंपिंग"],"In MICE tourism, ‘C’ stands for?",["Conferences","Culture","Cruise","Camping"],0],
["बटलर का ‘पर्यटन क्षेत्र जीवन चक्र’ मॉडल किस वर्ष दिया गया?",["1980","1950","1999","2010"],"In which year was Butler's Tourism Area Life Cycle model proposed?",["1980","1950","1999","2010"],0],
["बटलर मॉडल के अनुसार अत्यधिक भीड़ के बाद पर्यटन स्थल किस अवस्था में जा सकता है?",["पतन या पुनर्जीवन","खोज","आरंभ","विकास"],"In Butler's model, after stagnation a destination may enter?",["Decline or rejuvenation","Exploration","Involvement","Development"],0],
["‘डार्क टूरिज़्म’ किससे जुड़ा है?",["त्रासदी या मृत्यु से जुड़े स्थल","केवल रात्रि यात्रा","गुफ़ाएँ","समुद्र तट"],"‘Dark tourism’ involves visiting?",["Sites linked to tragedy or death","Only night travel","Caves","Beaches"],0],
["भारत में पर्यटन मंत्रालय द्वारा जारी ‘भारत पर्यटन सांख्यिकी’ किससे संबंधित है?",["पर्यटक आगमन और आय के आँकड़े","जनगणना","मौसम","कृषि उत्पादन"],"‘India Tourism Statistics’ provides?",["Data on tourist arrivals and earnings","Census data","Weather data","Crop output"],0],
["उत्तराखंड का कौन-सा स्थल ‘फूलों की घाटी’ के निकट सिख तीर्थ है?",["हेमकुंड साहिब","नानकमत्ता","रीठा साहिब","पौंटा साहिब"],"Which Sikh shrine lies near the Valley of Flowers?",["Hemkund Sahib","Nanakmatta","Reetha Sahib","Paonta Sahib"],0],
["गढ़वाल के चार धामों में से किसके कपाट शीतकाल में बंद रहते हैं?",["सभी चारों","केवल बद्रीनाथ","केवल यमुनोत्री","किसी के नहीं"],"Which of Garhwal's Char Dham close in winter?",["All four","Only Badrinath","Only Yamunotri","None"],0],
["‘सर्किट पर्यटन’ का लाभ क्या है?",["एक यात्रा में कई स्थलों को जोड़ना","केवल एक स्थल पर रुकना","केवल विदेश यात्रा","केवल वायु यात्रा"],"The advantage of circuit tourism is?",["Linking many sites in one trip","Staying at one site only","Only foreign travel","Only air travel"],0],
["पर्यटन उत्पाद के घटक ‘4A’ में कौन-सा शामिल नहीं है?",["कृषि (Agriculture)","आकर्षण (Attraction)","पहुँच (Access)","आवास (Accommodation)"],"Which is NOT one of the 4As of a tourism product?",["Agriculture","Attraction","Access","Accommodation"],0],
["पर्यटन विपणन का ‘4P’ मॉडल किसका है?",["उत्पाद, मूल्य, स्थान, प्रचार","जनसंख्या, नीति, शक्ति, लाभ","पर्वत, मैदान, पठार, ध्रुव","केवल मूल्य"],"The 4Ps of tourism marketing are?",["Product, price, place, promotion","Population, policy, power, profit","Peaks, plains, plateaus, poles","Price only"],0],
["टूर ऑपरेटर और ट्रैवल एजेंट में मुख्य अंतर क्या है?",["टूर ऑपरेटर पैकेज बनाता है, एजेंट बेचता है","दोनों एक ही हैं","एजेंट होटल चलाता है","ऑपरेटर केवल टिकट बेचता है"],"The main difference between a tour operator and a travel agent?",["The operator assembles packages, the agent sells them","They are the same","The agent runs hotels","The operator only sells tickets"],0],
["उत्तराखंड में ‘वीर चंद्र सिंह गढ़वाली पर्यटन स्वरोज़गार योजना’ का उद्देश्य क्या है?",["पर्यटन से स्वरोज़गार","खनन","उद्योग","सेना भर्ती"],"The Veer Chandra Singh Garhwali tourism scheme aims at?",["Self-employment through tourism","Mining","Industry","Army recruitment"],0],
["पर्यटन का ‘गुणक प्रभाव’ (Multiplier effect) क्या है?",["पर्यटन व्यय से अर्थव्यवस्था में कई गुना आय","पर्यटकों की संख्या घटना","केवल प्रदूषण","केवल यातायात"],"The tourism multiplier effect is?",["Tourist spending generating several times more income","Falling tourist numbers","Only pollution","Only traffic"],0],
["‘ग्रामीण पर्यटन’ का प्रमुख आकर्षण क्या है?",["ग्रामीण जीवन, संस्कृति और प्रकृति","मॉल","कैसीनो","गगनचुंबी इमारतें"],"The main attraction of rural tourism is?",["Rural life, culture and nature","Malls","Casinos","Skyscrapers"],0],
["पर्यटन से स्थानीय संस्कृति के व्यावसायीकरण को क्या कहा जाता है?",["सांस्कृतिक वस्तुकरण","पारिस्थितिक पर्यटन","सतत विकास","सामाजिक वानिकी"],"The commercialisation of local culture for tourists is called?",["Commodification of culture","Ecotourism","Sustainable development","Social forestry"],0]
]);

add('rpd', [
["प्रादेशिक नियोजन का मुख्य उद्देश्य क्या है?",["संसाधनों का संतुलित उपयोग और प्रादेशिक असमानता कम करना","केवल नगर बनाना","केवल सड़कें","केवल कर वसूली"],"The main aim of regional planning is?",["Balanced use of resources and reducing regional disparity","Building cities only","Roads only","Tax collection only"],0],
["योजना आयोग की स्थापना कब हुई?",["15 मार्च 1950","26 जनवरी 1950","1 अप्रैल 1951","15 अगस्त 1947"],"When was the Planning Commission set up?",["15 March 1950","26 January 1950","1 April 1951","15 August 1947"],0],
["द्वितीय पंचवर्षीय योजना किस मॉडल पर आधारित थी?",["महालनोबिस मॉडल","हैरोड-डोमर मॉडल","गांधीवादी मॉडल","रोस्टो मॉडल"],"The Second Five-Year Plan was based on which model?",["Mahalanobis model","Harrod–Domar model","Gandhian model","Rostow model"],0],
["भारत की अंतिम (बारहवीं) पंचवर्षीय योजना की अवधि क्या थी?",["2012–2017","2007–2012","2017–2022","2002–2007"],"What was the period of India's last (Twelfth) Five-Year Plan?",["2012–2017","2007–2012","2017–2022","2002–2007"],0],
["सूखा-प्रवण क्षेत्र कार्यक्रम (DPAP) कब शुरू हुआ?",["1973","1951","1991","2005"],"When did the Drought Prone Areas Programme start?",["1973","1951","1991","2005"],0],
["मरुस्थल विकास कार्यक्रम (DDP) कब शुरू हुआ?",["1977-78","1965","1990","2001"],"When was the Desert Development Programme launched?",["1977-78","1965","1990","2001"],0],
["रोस्टो के अनुसार आर्थिक विकास की पहली अवस्था क्या है?",["परंपरागत समाज","उड़ान","परिपक्वता की ओर","उच्च उपभोग"],"Rostow's first stage of growth is?",["Traditional society","Take-off","Drive to maturity","High mass consumption"],0],
["फ़्रीडमैन के मॉडल में विकसित केंद्र को क्या कहा जाता है?",["कोर (क्रोड)","परिधि","पृष्ठप्रदेश","बफ़र"],"In Friedmann's model the developed centre is the?",["Core","Periphery","Hinterland","Buffer"],0],
["मिर्डल के मॉडल में विकास का आसपास के क्षेत्रों में फैलना क्या कहलाता है?",["प्रसार प्रभाव (Spread effect)","पश्च प्रभाव","ध्रुवीकरण","विसमूहन"],"In Myrdal's model, growth spreading to surrounding areas is the?",["Spread effect","Backwash effect","Polarisation","Deglomeration"],0],
["मानव विकास सूचकांक में शामिल नहीं है—",["सैन्य व्यय","जीवन प्रत्याशा","शिक्षा","प्रति व्यक्ति आय"],"Which is NOT included in the HDI?",["Military spending","Life expectancy","Education","Income per person"],0],
["गिनी गुणांक किसका माप है?",["आय असमानता","जनसंख्या घनत्व","वर्षा","साक्षरता"],"The Gini coefficient measures?",["Income inequality","Population density","Rainfall","Literacy"],0],
["लॉरेंज़ वक्र किसे दर्शाता है?",["आय या संपत्ति के वितरण की असमानता","तापमान","ऊँचाई","जनसंख्या वृद्धि"],"The Lorenz curve shows?",["Inequality in income or wealth distribution","Temperature","Altitude","Population growth"],0],
["भारत में ‘विकास केंद्र’ (ग्रोथ सेंटर) की संकल्पना के साथ किसका नाम जुड़ा है?",["आर.पी. मिश्र","महालनोबिस","अमर्त्य सेन","मनमोहन सिंह"],"Which Indian name is associated with the growth-centre concept?",["R. P. Misra","Mahalanobis","Amartya Sen","Manmohan Singh"],0],
["74वें संविधान संशोधन के अंतर्गत महानगरों के लिए कौन-सी समिति बनाने का प्रावधान है?",["महानगर नियोजन समिति","ग्राम सभा","वित्त आयोग","निर्वाचन आयोग"],"The 74th Amendment provides for which body in metropolitan areas?",["Metropolitan Planning Committee","Gram Sabha","Finance Commission","Election Commission"],0],
["ज़िला नियोजन समिति (DPC) का प्रावधान किस अनुच्छेद में है?",["अनुच्छेद 243ZD","अनुच्छेद 370","अनुच्छेद 21","अनुच्छेद 356"],"The District Planning Committee is provided under which Article?",["Article 243ZD","Article 370","Article 21","Article 356"],0],
["‘नीचे से ऊपर’ (Bottom-up) नियोजन का अर्थ है—",["स्थानीय स्तर से योजनाएँ बनकर ऊपर जाना","केवल केंद्र से योजना","केवल विदेशी सहायता","केवल निजी क्षेत्र"],"Bottom-up planning means?",["Plans built from the local level upward","Plans only from the centre","Only foreign aid","Only the private sector"],0],
["भारत के ‘विशेष श्रेणी राज्य’ का एक आधार क्या रहा है?",["पर्वतीय और कठिन भू-भाग","समुद्र तट","अधिक जनसंख्या","अधिक उद्योग"],"One basis for India's ‘special category states’ was?",["Hilly and difficult terrain","Coastline","Large population","Heavy industry"],0],
["प्रादेशिक असमानता का एक परिणाम क्या है?",["पिछड़े से विकसित क्षेत्रों की ओर प्रवास","समान विकास","समान आय","शून्य प्रवास"],"One consequence of regional disparity is?",["Migration from backward to developed areas","Equal development","Equal income","No migration"],0],
["‘प्रादेशिक विज्ञान’ (Regional Science) के संस्थापक कौन माने जाते हैं?",["वाल्टर आइज़र्ड","पेरू","रोस्टो","मिर्डल"],"Who is considered the founder of regional science?",["Walter Isard","Perroux","Rostow","Myrdal"],0],
["दामोदर घाटी निगम किस प्रकार के प्रदेश का उदाहरण है?",["नदी घाटी नियोजन प्रदेश","नगरीय प्रदेश","सांस्कृतिक प्रदेश","राजनीतिक प्रदेश"],"The DVC area is an example of which kind of region?",["River-valley planning region","Urban region","Cultural region","Political region"],0]
]);

add('env', [
["पर्यावरण (Environment) शब्द किस फ़्रांसीसी शब्द से बना है?",["एनवायरनर (घेरना)","एनवी (ईर्ष्या)","टेरा","एको"],"‘Environment’ comes from which French word?",["Environner (to surround)","Envie","Terra","Écho"],0],
["खाद्य जाल (Food web) क्या है?",["आपस में जुड़ी अनेक खाद्य शृंखलाएँ","एक सीधी शृंखला","केवल पौधे","केवल अपघटक"],"A food web is?",["Many interlinked food chains","A single straight chain","Plants only","Decomposers only"],0],
["पारितंत्र में ऊर्जा का मूल स्रोत क्या है?",["सूर्य","पवन","ज्वालामुखी","चंद्रमा"],"The basic source of energy in an ecosystem is?",["The Sun","Wind","Volcanoes","The Moon"],0],
["सकल प्राथमिक उत्पादकता में से श्वसन घटाने पर क्या मिलता है?",["शुद्ध प्राथमिक उत्पादकता","द्वितीयक उत्पादकता","जैवभार","ऊर्जा ह्रास"],"Gross primary productivity minus respiration gives?",["Net primary productivity","Secondary productivity","Biomass","Energy loss"],0],
["किस पारितंत्र की शुद्ध प्राथमिक उत्पादकता प्रति इकाई क्षेत्र सबसे अधिक मानी जाती है?",["उष्णकटिबंधीय वर्षा वन / प्रवाल भित्ति / ज्वारनदमुख","मरुस्थल","टुंड्रा","खुला महासागर"],"Which ecosystems have the highest NPP per unit area?",["Tropical rainforest / coral reef / estuary","Desert","Tundra","Open ocean"],0],
["कार्बन चक्र में प्रकाश-संश्लेषण क्या करता है?",["वायुमंडल से CO₂ लेता है","CO₂ छोड़ता है","नाइट्रोजन लेता है","जल नष्ट करता है"],"In the carbon cycle, photosynthesis?",["Removes CO₂ from the air","Releases CO₂","Takes in nitrogen","Destroys water"],0],
["दलहनी पौधों की जड़ों में नाइट्रोजन स्थिर करने वाला जीवाणु कौन-सा है?",["राइज़ोबियम","ई. कोलाई","साल्मोनेला","लैक्टोबैसिलस"],"Which bacterium fixes nitrogen in legume roots?",["Rhizobium","E. coli","Salmonella","Lactobacillus"],0],
["मृदा परिच्छेदिका में मूल चट्टान वाला सबसे निचला संस्तर कौन-सा है?",["R (आधार शैल)","A","O","E"],"The lowest soil horizon of bedrock is?",["R (bedrock)","A","O","E"],0],
["‘जैव-विविधता’ शब्द को लोकप्रिय बनाने का श्रेय किसे है?",["ई.ओ. विल्सन","डार्विन","हेकेल","टैन्सले"],"Who popularised the term ‘biodiversity’?",["E. O. Wilson","Darwin","Haeckel","Tansley"],0],
["जैव विविधता पर कन्वेंशन (CBD) किस सम्मेलन में खुला?",["रियो पृथ्वी सम्मेलन 1992","स्टॉकहोम 1972","क्योटो 1997","पेरिस 2015"],"The Convention on Biological Diversity opened at?",["Rio Earth Summit 1992","Stockholm 1972","Kyoto 1997","Paris 2015"],0],
["PM2.5 किससे संबंधित है?",["सूक्ष्म कणीय वायु प्रदूषक","जल की कठोरता","ध्वनि स्तर","मृदा pH"],"PM2.5 refers to?",["Fine particulate air pollutants","Water hardness","Noise level","Soil pH"],0],
["‘मिनामाता रोग’ किस धातु के प्रदूषण से हुआ?",["पारा","सीसा","कैडमियम","आर्सेनिक"],"Minamata disease was caused by pollution with?",["Mercury","Lead","Cadmium","Arsenic"],0],
["‘इटाई-इटाई’ रोग किस धातु से जुड़ा है?",["कैडमियम","पारा","लोहा","तांबा"],"Itai-itai disease is linked with?",["Cadmium","Mercury","Iron","Copper"],0],
["पश्चिम बंगाल और बांग्लादेश में भूजल प्रदूषण का बड़ा कारण कौन-सा तत्व है?",["आर्सेनिक","फ़्लोराइड","सोडियम","कैल्शियम"],"Which element is a major groundwater contaminant in West Bengal and Bangladesh?",["Arsenic","Fluoride","Sodium","Calcium"],0],
["पर्यावरणीय प्रभाव आकलन (EIA) का उद्देश्य क्या है?",["किसी परियोजना के पर्यावरणीय प्रभावों का पूर्व आकलन","कर वसूली","जनगणना","मौसम पूर्वानुमान"],"The aim of an Environmental Impact Assessment is?",["To assess a project's environmental effects in advance","Tax collection","Census","Weather forecasting"],0],
["भारत की राष्ट्रीय जलवायु परिवर्तन कार्य योजना (NAPCC) में कितने राष्ट्रीय मिशन हैं?",["आठ","चार","दस","बारह"],"How many national missions are in India's NAPCC?",["Eight","Four","Ten","Twelve"],0],
["‘साइलेंट स्प्रिंग’ (1962) पुस्तक किसकी है, जिसने कीटनाशकों के ख़तरे बताए?",["रेचल कार्सन","ई.ओ. विल्सन","एल गोर","वंदना शिवा"],"Who wrote Silent Spring (1962) on pesticide dangers?",["Rachel Carson","E. O. Wilson","Al Gore","Vandana Shiva"],0],
["पर्यावरण संरक्षण का ‘प्रदूषक भुगतान करे’ सिद्धांत क्या कहता है?",["प्रदूषण फैलाने वाला क्षतिपूर्ति करे","सरकार भुगतान करे","जनता भुगतान करे","कोई भुगतान न करे"],"The ‘polluter pays’ principle means?",["The polluter bears the cost of damage","The government pays","The public pays","No one pays"],0],
["चिपको आंदोलन (1973) किस राज्य से शुरू हुआ?",["उत्तराखंड (तब उत्तर प्रदेश)","कर्नाटक","राजस्थान","केरल"],"The Chipko movement (1973) began in?",["Uttarakhand (then Uttar Pradesh)","Karnataka","Rajasthan","Kerala"],0],
["पर्यावरणीय संकट (Hazard) और आपदा (Disaster) में मुख्य अंतर क्या है?",["संकट संभावित ख़तरा है, आपदा उसका विनाशकारी परिणाम","दोनों एक हैं","आपदा केवल प्राकृतिक होती है","संकट हमेशा मानवजनित"],"The main difference between a hazard and a disaster is?",["A hazard is a potential threat; a disaster is its damaging outcome","They are the same","Disasters are only natural","Hazards are always man-made"],0]
]);

})(window.BHUGOL.EXTRA);
