/* भूगोल अध्ययन — टॉपिक-वार नोट्स: कृषि भूगोल (BA सेमेस्टर VI, ओल्ड सिलेबस NEP 2022-25, GEOG602T).
 * Adds BHUGOL.TOPICS["ob_agr"]. Each topic: {u: unit index (0-based), hi:[title, text], en:[title, text]}.
 * One paragraph per line inside each text. Static data, no storage. */
(function(T){
var L = T.ob_agr = T.ob_agr || [];
function t(u, hiT, hi, enT, en){ L.push({u:u, hi:[hiT, hi.trim()], en:[enT, en.trim()]}); }

t(0, 'कृषि भूगोल: प्रकृति, क्षेत्र, महत्व एवं विकास', `
अर्थ एवं प्रकृति: कृषि भूगोल आर्थिक भूगोल की वह शाखा है जो कृषि क्रियाओं—फ़सल उत्पादन, पशुपालन और उनसे जुड़ी पद्धतियों—में पाई जाने वाली स्थानिक भिन्नताओं, उनके कारणों और उनसे बनने वाले प्रादेशिक प्रतिरूपों का अध्ययन करती है। यह प्रश्न पूछती है—कौन-सी फ़सल या कृषि पद्धति कहाँ है, वहीं क्यों है, और समय के साथ उसमें कैसे परिवर्तन हो रहा है।
परिभाषाएँ: डब्ल्यू.बी. मॉर्गन और आर.जे.सी. मंटन के अनुसार, ‘कृषि भूगोल कृषि क्रियाओं के स्थानिक वितरण और उनमें भिन्नता का अध्ययन है।’ जसबीर सिंह और एस.एस. ढिल्लों ने इसे ‘कृषि क्रियाओं में क्षेत्रीय भिन्नताओं और भौतिक तथा मानवीय पर्यावरण से उनके संबंधों’ का अध्ययन कहा। मोहम्मद शफ़ी ने इसे ‘कृषि की प्रादेशिक विशेषताओं और उनके परिवर्तन’ का विज्ञान माना।
प्रकृति: (1) यह अंतर-विषयक है—भूगोल के साथ कृषि विज्ञान, अर्थशास्त्र, पारिस्थितिकी, समाजशास्त्र और मृदा विज्ञान से जुड़ा है; (2) यह स्थानिक और प्रादेशिक दृष्टि रखता है; (3) यह गतिशील है—तकनीक, बाज़ार और नीति के साथ कृषि बदलती है; (4) यह सैद्धान्तिक (अवस्थिति सिद्धांत) और व्यावहारिक (कृषि नियोजन) दोनों है।
क्षेत्र (विषय-वस्तु):
1. कृषि के भौतिक निर्धारक—जलवायु, मृदा, उच्चावच, जल।
2. सामाजिक-आर्थिक और तकनीकी निर्धारक—जोत का आकार, भू-धारण, श्रम, पूँजी, बाज़ार, परिवहन, सरकारी नीतियाँ।
3. भूमि उपयोग और भूमि क्षमता।
4. फ़सल प्रतिरूप, शस्य-संयोजन, शस्य संकेंद्रण, विविधीकरण, गहनता और वाणिज्यीकरण।
5. कृषि दक्षता और उत्पादकता का मापन।
6. कृषि अवस्थिति के सिद्धांत (वॉन थ्यूनेन) और कृषि प्रदेशों का सीमांकन (ह्विटलसी)।
7. कृषि की उत्पत्ति, प्रसार और विकास; कृषि क्रांतियाँ (हरित, श्वेत, नीली)।
8. विश्व और भारत की कृषि पद्धतियाँ और उनका वितरण।
9. कृषि-पारितंत्र, सतत कृषि, खाद्य सुरक्षा, जलवायु परिवर्तन और कृषि नियोजन।
महत्व: (1) विश्व की बड़ी जनसंख्या—विशेषकर विकासशील देशों में—कृषि पर निर्भर है; भारत में लगभग आधी कार्यशील जनसंख्या; (2) खाद्य सुरक्षा और पोषण की समस्या के समाधान में; (3) उद्योगों (वस्त्र, चीनी, खाद्य प्रसंस्करण) को कच्चा माल; (4) प्रादेशिक असमानताओं की पहचान और कृषि-जलवायु नियोजन; (5) भूमि और जल संसाधनों के सतत उपयोग में; (6) ग्रामीण विकास, ग़रीबी उन्मूलन और आजीविका में; (7) जलवायु परिवर्तन के प्रभाव और अनुकूलन की योजना में।
विकास: कृषि का अध्ययन प्राचीन काल से होता रहा है (कौटिल्य का अर्थशास्त्र, रोमन लेखक)। आधुनिक कृषि भूगोल की नींव जोहान हाइनरिख वॉन थ्यूनेन के ‘द आइसोलेटेड स्टेट’ (1826) से पड़ी। बीसवीं सदी के आरंभ में ओ.ई. बेकर ने उत्तरी अमेरिका के कृषि प्रदेशों का अध्ययन किया (1926)। डेरवेंट ह्विटलसी (1936) ने विश्व के कृषि प्रदेशों का वर्गीकरण किया। एल.डी. स्टैम्प ने ब्रिटेन का भूमि उपयोग सर्वेक्षण (1930 का दशक) किया। 1950–60 के दशक में मात्रात्मक विधियाँ आईं—जे.सी. वीवर (शस्य-संयोजन, 1954), एम.जी. केंडल (कृषि दक्षता, 1939), एस.एस. भाटिया (1965, 1967)। अंतरराष्ट्रीय भौगोलिक संघ (IGU) ने ‘विश्व कृषि टाइपोलॉजी आयोग’ (1964, जर्ज़ी कोस्त्रोविकी) बनाया। भारत में मोहम्मद शफ़ी, जसबीर सिंह, बी.बी. सिंह, नूर मोहम्मद और ए.बी. मुखर्जी जैसे विद्वानों ने इसे आगे बढ़ाया। आज सुदूर संवेदन से फ़सल आकलन, GIS से भूमि उपयोग नियोजन, सटीक कृषि (प्रिसिज़न फ़ार्मिंग) और जलवायु-अनुकूल कृषि इसके नए क्षेत्र हैं।
`, 'Agricultural geography: nature, scope, significance and development', `
Meaning and nature: agricultural geography is the branch of economic geography that studies spatial variations in farming—crop production, livestock and related practices—their causes and the regional patterns they form. It asks which crop or farming system is where, why it is there, and how it is changing.
Definitions: W.B. Morgan and R.J.C. Munton call it "the study of the spatial distribution of agricultural activities and their variation". Jasbir Singh and S.S. Dhillon describe it as the study of areal differences in farming and their relation to the physical and human environment. Mohammad Shafi saw it as the science of the regional character of agriculture and its change.
Nature: (1) interdisciplinary—linked with agronomy, economics, ecology, sociology and soil science; (2) spatial and regional in outlook; (3) dynamic—farming changes with technology, markets and policy; (4) both theoretical (location theory) and applied (agricultural planning).
Scope:
1. Physical determinants—climate, soil, relief, water.
2. Socio-economic and technological determinants—size of holdings, tenure, labour, capital, markets, transport, government policy.
3. Land use and land capability.
4. Cropping pattern, crop combination, crop concentration, diversification, intensity and commercialisation.
5. Measuring agricultural efficiency and productivity.
6. Location theory (von Thünen) and delimitation of agricultural regions (Whittlesey).
7. Origin, dispersal and development of agriculture; agricultural revolutions (green, white, blue).
8. Farming systems of the world and India and their distribution.
9. Agro-ecosystems, sustainable agriculture, food security, climate change and agricultural planning.
Significance: (1) a large share of the world's people—especially in developing countries—depend on farming; in India about half the workforce; (2) it helps solve problems of food security and nutrition; (3) it supplies raw materials to industry (textiles, sugar, food processing); (4) it identifies regional inequalities and guides agro-climatic planning; (5) it supports sustainable use of land and water; (6) it serves rural development, poverty removal and livelihoods; (7) it helps plan for the impact of and adaptation to climate change.
Development: farming has been studied since ancient times (Kautilya's Arthashastra, Roman writers). Modern agricultural geography began with Johann Heinrich von Thünen's The Isolated State (1826). Early in the twentieth century O.E. Baker studied the agricultural regions of North America (1926). Derwent Whittlesey (1936) classified the world's agricultural regions, and L.D. Stamp ran the Land Utilisation Survey of Britain (1930s). Quantitative methods came in the 1950s–60s—J.C. Weaver (crop combination, 1954), M.G. Kendall (agricultural efficiency, 1939), S.S. Bhatia (1965, 1967). The IGU set up a Commission on World Agricultural Typology (1964, Jerzy Kostrowicki). In India Mohammad Shafi, Jasbir Singh, B.B. Singh, Noor Mohammad and A.B. Mukerji advanced the field. Today remote-sensing crop estimates, GIS land-use planning, precision farming and climate-smart agriculture are its new frontiers.
`);

t(0, 'कृषि भूगोल के अध्ययन के उपागम', `
उपागम (approach) का अर्थ है किसी विषय के अध्ययन का दृष्टिकोण या ढंग। कृषि भूगोल में समय के साथ अनेक उपागम विकसित हुए हैं। प्रत्येक उपागम कृषि के किसी विशेष पक्ष पर बल देता है, और व्यवहार में शोधकर्ता प्रायः एक से अधिक उपागमों को मिलाकर प्रयोग करते हैं।
1. वस्तु या फ़सल उपागम (Commodity Approach): इसमें किसी एक कृषि वस्तु—जैसे गेहूँ, धान, कपास, चाय, गन्ना या पशु—का अध्ययन किया जाता है: उसकी उत्पत्ति, उत्पादन की भौगोलिक दशाएँ, क्षेत्रीय वितरण, उत्पादन, उत्पादकता, व्यापार और समस्याएँ। यह कृषि भूगोल का सबसे पुराना उपागम है और पाठ्यपुस्तकों में व्यापक रूप से प्रयुक्त होता है। लाभ—सरल, स्पष्ट और तुलनात्मक अध्ययन में उपयोगी। सीमा—कृषि को एक समग्र तंत्र के रूप में नहीं देखता; फ़सलों के आपसी संबंध (फ़सल चक्र, शस्य-संयोजन) की उपेक्षा।
2. क्रमबद्ध उपागम (Systematic Approach): इसमें कृषि को प्रभावित करने वाले किसी एक कारक या कृषि के किसी एक पक्ष—जैसे सिंचाई, भू-धारण, जोत का आकार, मशीनीकरण, भूमि उपयोग, उर्वरक उपयोग—का पूरे क्षेत्र में अध्ययन होता है। यह कारकों और उनके प्रभाव के विश्लेषण में सहायक है और सामान्यीकरण की ओर ले जाता है।
3. प्रादेशिक उपागम (Regional Approach): इसमें किसी एक प्रदेश (जैसे पंजाब, गंगा-यमुना दोआब, उत्तराखंड का पर्वतीय क्षेत्र) की कृषि का समग्र अध्ययन होता है—भौतिक दशाएँ, भूमि उपयोग, फ़सल प्रतिरूप, कृषि तकनीक, उत्पादकता, समस्याएँ और विकास। कृषि प्रदेशों का सीमांकन भी इसी उपागम का भाग है। यह प्रादेशिक नियोजन के लिए सबसे उपयोगी है।
4. व्यवहारवादी उपागम (Behavioural Approach): यह मानता है कि कृषि संबंधी निर्णय किसान लेता है, और उसके निर्णय केवल आर्थिक लाभ या भौतिक दशाओं से नहीं, बल्कि उसकी धारणा (परसेप्शन), ज्ञान, अनुभव, जोखिम उठाने की क्षमता, परंपरा, शिक्षा, आयु, जाति और सामाजिक मूल्यों से भी प्रभावित होते हैं। जूलियन वोल्पर्ट (1964, स्वीडन के किसानों का अध्ययन) ने दिखाया कि किसान ‘अधिकतम लाभ’ के बजाय ‘संतोषजनक’ (satisficing) निर्णय लेते हैं। नवाचार प्रसरण (हैगरस्ट्रैंड)—जैसे हरित क्रांति के उन्नत बीजों का किसानों में धीरे-धीरे फैलना—भी इसी उपागम से समझा जाता है।
5. तंत्र या प्रणाली उपागम (Systems Approach): कृषि को एक ‘तंत्र’ के रूप में देखता है, जिसमें आगत (भूमि, जल, बीज, श्रम, पूँजी, उर्वरक, ऊर्जा), प्रक्रिया (जुताई, बुवाई, सिंचाई, कटाई) और निर्गत (फ़सल, पशु उत्पाद, आय) परस्पर जुड़े होते हैं, और यह तंत्र बाहरी पर्यावरण (बाज़ार, नीति, जलवायु) से प्रभावित होता है। इससे पूरी कृषि व्यवस्था की कार्यप्रणाली और ‘प्रतिपुष्टि’ (फ़ीडबैक) समझी जा सकती है।
6. पारिस्थितिक उपागम (Ecological Approach): कृषि को एक ‘कृषि-पारितंत्र’ मानता है, जिसमें फ़सलें, पशु, मृदा, जल, कीट और मनुष्य परस्पर ऊर्जा और पोषक तत्वों के प्रवाह से जुड़े हैं। यह मृदा क्षरण, भूजल ह्रास, रसायनों के अति-उपयोग और जैव-विविधता के ह्रास जैसी समस्याओं पर ध्यान देता है और सतत कृषि (जैविक खेती, प्राकृतिक खेती) का समर्थन करता है।
7. आर्थिक/अवस्थितिक उपागम: कृषि को बाज़ार, लागत, आर्थिक लगान और दूरी के संदर्भ में देखता है—जैसे वॉन थ्यूनेन का मॉडल।
8. नवीन उपागम: (क) राजनीतिक अर्थशास्त्र उपागम—कृषि पर वैश्विक बाज़ार, बहुराष्ट्रीय कृषि कंपनियों, सरकारी सब्सिडी और भूमि संबंधों का प्रभाव; (ख) कृषि-खाद्य तंत्र उपागम—‘खेत से थाली तक’ की पूरी शृंखला; (ग) लिंग उपागम—कृषि में महिलाओं की भूमिका; (घ) भू-स्थानिक उपागम—सुदूर संवेदन और GIS द्वारा फ़सल मानचित्रण और उपज अनुमान।
निष्कर्ष: कोई भी एक उपागम पूर्ण नहीं है। उदाहरण के लिए, उत्तराखंड की पर्वतीय कृषि को समझने के लिए प्रादेशिक (क्षेत्र की विशेषताएँ), पारिस्थितिक (ढाल, मृदा अपरदन), व्यवहारवादी (युवा पलायन, किसानों की धारणा) और तंत्र (आगत-निर्गत) उपागमों का संयुक्त प्रयोग आवश्यक है। इसे ‘समन्वित उपागम’ कहा जाता है।
`, 'Approaches to the study of agricultural geography', `
An approach is a viewpoint or method of studying a subject. Many approaches have developed in agricultural geography; each stresses a particular aspect, and researchers usually combine several.
1. Commodity (crop) approach: one farm commodity—wheat, rice, cotton, tea, sugarcane or livestock—is studied: its origin, conditions of growth, distribution, production, productivity, trade and problems. It is the oldest approach and widely used in textbooks. Merits—simple, clear, useful for comparison. Limits—it does not treat farming as a whole system and ignores links between crops (rotation, crop combination).
2. Systematic approach: one factor or aspect of farming—irrigation, tenure, holding size, mechanisation, land use, fertiliser use—is studied across an area. It helps analyse factors and their effects and leads to generalisation.
3. Regional approach: the farming of one region (Punjab, the Ganga–Yamuna doab, the hills of Uttarakhand) is studied as a whole—physical conditions, land use, cropping pattern, technology, productivity, problems and development. Delimiting agricultural regions belongs here. It is the most useful for regional planning.
4. Behavioural approach: decisions are made by farmers, and they depend not only on profit or physical conditions but on perception, knowledge, experience, ability to bear risk, tradition, education, age, caste and social values. Julian Wolpert (1964, a study of Swedish farmers) showed that farmers make "satisficing" rather than profit-maximising decisions. Innovation diffusion (Hägerstrand)—e.g. the gradual spread of Green Revolution seeds among farmers—is also understood this way.
5. Systems approach: farming is seen as a system of inputs (land, water, seed, labour, capital, fertiliser, energy), processes (ploughing, sowing, irrigating, harvesting) and outputs (crops, animal products, income), all interlinked and influenced by the external environment (markets, policy, climate). It reveals how the whole system works, including feedback.
6. Ecological approach: farming is treated as an agro-ecosystem in which crops, animals, soil, water, pests and people are linked by flows of energy and nutrients. It focuses on soil erosion, groundwater depletion, overuse of chemicals and loss of biodiversity, and supports sustainable farming (organic and natural farming).
7. Economic/locational approach: farming is viewed in terms of markets, costs, economic rent and distance—as in von Thünen's model (von Thünen, 1826).
8. Newer approaches: (a) political economy—the influence of world markets, agribusiness MNCs, subsidies and land relations; (b) agri-food systems—the whole chain "from farm to plate"; (c) gender—the role of women in farming; (d) geospatial—crop mapping and yield estimation by remote sensing and GIS.
Conclusion: no single approach is complete. To understand the hill farming of Uttarakhand, for example, one needs the regional (area characteristics), ecological (slopes, soil erosion), behavioural (out-migration of youth, farmers' perceptions) and systems (inputs and outputs) approaches together—an integrated approach.
`);

t(0, 'कृषि की उत्पत्ति एवं प्रसार', `
कृषि का आरंभ मानव इतिहास की सबसे बड़ी क्रांतियों में से एक था। लगभग 10,000–12,000 वर्ष पूर्व, अंतिम हिमयुग की समाप्ति (होलोसीन के आरंभ) के बाद, मनुष्य ने आखेट और संग्रहण की घुमंतू जीवन-शैली छोड़कर पौधों को उगाना और पशुओं को पालना शुरू किया। इसे ‘नवपाषाण क्रांति’ या ‘प्रथम कृषि क्रांति’ (वी. गॉर्डन चाइल्ड) कहा जाता है। इसके परिणामस्वरूप स्थायी गाँव, अधिशेष उत्पादन, जनसंख्या वृद्धि, श्रम-विभाजन, नगर और सभ्यताएँ विकसित हुईं।
उत्पत्ति के कारणों पर सिद्धांत: (1) जलवायु परिवर्तन—हिमयुग के बाद गर्म और शुष्क होती जलवायु में ‘मरूद्यान’ के आसपास मनुष्य, पौधे और पशु एक साथ सिमटे (गॉर्डन चाइल्ड का ‘ओएसिस सिद्धांत’); (2) जनसंख्या का दबाव—खाद्य की कमी ने उत्पादन बढ़ाने को प्रेरित किया; (3) ‘पहाड़ी किनारा’ सिद्धांत (रॉबर्ट ब्रेडवुड)—जहाँ जंगली अनाज और पशु स्वाभाविक रूप से मिलते थे, वहाँ क्रमिक प्रयोग से; (4) सामाजिक-सांस्कृतिक कारण—भोज, धार्मिक अनुष्ठान, संपत्ति की धारणा।
कृषि के उत्पत्ति केंद्र:
1. निकोलाई वाविलोव (रूसी वनस्पति वैज्ञानिक, 1926): पौधों की आनुवंशिक विविधता के आधार पर कृषि-पौधों के आठ प्रमुख ‘उत्पत्ति केंद्र’ बताए—(1) चीनी केंद्र (सोयाबीन, बाजरा, चाय, चीनी गोभी); (2) भारतीय केंद्र (धान, गन्ना, कपास, आम, काली मिर्च, केला)—इंडो-मलय उपकेंद्र सहित; (3) मध्य एशियाई केंद्र (गेहूँ, मटर, प्याज़, सेब); (4) निकट-पूर्व केंद्र (गेहूँ, जौ, अंजीर, अंगूर); (5) भूमध्यसागरीय केंद्र (जैतून, चुकंदर, गोभी); (6) इथियोपियाई केंद्र (कॉफ़ी, ज्वार); (7) मध्य अमेरिकी-मेक्सिको केंद्र (मक्का, सेम, कद्दू, कपास); (8) दक्षिण अमेरिकी (एंडीज़) केंद्र (आलू, टमाटर, मूँगफली)।
2. कार्ल सावर (‘एग्रीकल्चरल ओरिजिन्स एंड डिस्पर्सल्स’, 1952): उनके अनुसार कृषि की शुरुआत भूखे लोगों ने नहीं, बल्कि ऐसे स्थायी, समृद्ध मछुआरा समुदायों ने की, जिनके पास प्रयोग के लिए समय और सुरक्षा थी। उन्होंने दो प्रकार की कृषि बताई—(क) ‘वनस्पति प्रवर्धन’ (वेजीकल्चर)—कंद-मूल, कलम से उगने वाले पौधे (केला, रतालू, तारो); इसका सबसे पुराना केंद्र दक्षिण-पूर्व एशिया; (ख) ‘बीज कृषि’ (सीड एग्रीकल्चर)—अनाज, बीज से उगने वाले पौधे; केंद्र—पश्चिम एशिया, उत्तरी चीन, इथियोपिया, मेसोअमेरिका।
3. आधुनिक पुरातात्विक साक्ष्य: (क) उर्वर अर्धचंद्र (मेसोपोटामिया-लेवांत, लगभग 10,000 ई.पू.)—गेहूँ, जौ, मसूर, भेड़, बकरी; (ख) चीन—यांग्त्सी घाटी (धान) और पीली नदी (बाजरा), लगभग 8,000–7,000 ई.पू.; (ग) मेसोअमेरिका—मक्का (लगभग 7,000 ई.पू.); (घ) एंडीज़—आलू; (ङ) न्यू गिनी—केला, गन्ना, तारो; (च) अफ़्रीका का साहेल—ज्वार; (छ) भारतीय उपमहाद्वीप—मेहरगढ़ (बलूचिस्तान, लगभग 7,000 ई.पू.)—गेहूँ, जौ, कपास, पशुपालन; गंगा घाटी (लहुरादेवा) में धान।
कृषि का प्रसार (Dispersal): कृषि का ज्ञान ‘प्रसरण’ (डिफ़्यूज़न) द्वारा उत्पत्ति केंद्रों से दूसरे क्षेत्रों में फैला—
• विस्तार प्रसरण: पड़ोसी क्षेत्रों में धीरे-धीरे फैलना—जैसे पश्चिम एशिया से यूरोप (अनातोलिया-बाल्कन होते हुए), उत्तर अफ़्रीका, ईरान और सिंधु घाटी तक।
• स्थानांतरण प्रसरण: लोगों के प्रवास के साथ—जैसे बंटू लोगों के साथ अफ़्रीका में कृषि का प्रसार, ऑस्ट्रोनेशियन लोगों के साथ प्रशांत द्वीपों में।
• ‘कोलंबियन विनिमय’ (1492 के बाद): पुरानी दुनिया और नई दुनिया के बीच फ़सलों और पशुओं का ऐतिहासिक आदान-प्रदान। अमेरिका से आलू, मक्का, टमाटर, मिर्च, तंबाकू, मूँगफली, कसावा, रबड़ यूरोप, एशिया, अफ़्रीका पहुँचे; यूरोप-एशिया से गेहूँ, गन्ना, कॉफ़ी, घोड़ा, गाय, भेड़ अमेरिका पहुँचे। भारत में आलू, टमाटर, मिर्च, मक्का पुर्तगालियों के माध्यम से आए।
• औपनिवेशिक काल में बागानी फ़सलों (चाय, कॉफ़ी, रबड़, गन्ना) का नए क्षेत्रों में प्रसार।
महत्व: कृषि की उत्पत्ति और प्रसार का अध्ययन फ़सलों की आनुवंशिक विविधता के संरक्षण (बीज बैंक—जैसे स्वालबार्ड वैश्विक बीज भंडार), फ़सल सुधार और जलवायु-अनुकूल किस्मों के विकास के लिए अत्यंत महत्वपूर्ण है।
`, 'Origin and dispersal of agriculture', `
The beginning of farming was one of the greatest revolutions in human history. About 10,000–12,000 years ago, after the last Ice Age ended (the start of the Holocene), people gave up nomadic hunting and gathering and began growing plants and keeping animals. V. Gordon Childe called this the "Neolithic Revolution" (the first agricultural revolution). It led to permanent villages, surplus food, population growth, division of labour, towns and civilisations.
Theories of origin: (1) climate change—as the post-glacial climate warmed and dried, people, plants and animals crowded around oases (Childe's oasis theory); (2) population pressure—food shortage pushed people to produce more; (3) the "hilly flanks" theory (Robert Braidwood)—gradual experiment where wild cereals and animals naturally occurred; (4) social-cultural causes—feasting, ritual, ideas of property.
Centres of origin:
1. Nikolai Vavilov (Russian botanist, 1926), using the genetic diversity of plants, named eight main centres: (1) Chinese (soybean, millet, tea, Chinese cabbage); (2) Indian (rice, sugarcane, cotton, mango, black pepper, banana), with an Indo-Malayan sub-centre; (3) Central Asian (wheat, pea, onion, apple); (4) Near Eastern (wheat, barley, fig, grape); (5) Mediterranean (olive, beet, cabbage); (6) Ethiopian (coffee, sorghum); (7) Central American–Mexican (maize, beans, squash, cotton); (8) South American (Andean) (potato, tomato, groundnut).
2. Carl Sauer (Agricultural Origins and Dispersals, 1952) argued that farming was begun not by hungry people but by settled, prosperous fishing communities with time and security to experiment. He named two kinds: (a) vegeculture—root and cutting-grown plants (banana, yam, taro), oldest in South-East Asia; (b) seed agriculture—grains grown from seed, in West Asia, north China, Ethiopia and Mesoamerica.
3. Modern archaeological evidence: (a) the Fertile Crescent (Mesopotamia–Levant, c. 10,000 BC)—wheat, barley, lentils, sheep, goats; (b) China—the Yangtze (rice) and Yellow River (millet), c. 8,000–7,000 BC; (c) Mesoamerica—maize (c. 7,000 BC); (d) the Andes—potato; (e) New Guinea—banana, sugarcane, taro; (f) the African Sahel—sorghum; (g) the Indian subcontinent—Mehrgarh (Baluchistan, c. 7,000 BC) with wheat, barley, cotton and herding, and rice in the Ganga valley (Lahuradewa).
Dispersal: farming spread from its hearths by diffusion—
• Expansion diffusion: gradual spread to neighbouring areas—from West Asia to Europe (via Anatolia and the Balkans), North Africa, Iran and the Indus valley.
• Relocation diffusion: with migrating peoples—farming spread through Africa with the Bantu and across the Pacific islands with Austronesians.
• The Columbian Exchange (after 1492): the historic exchange of crops and animals between the Old and New Worlds. Potato, maize, tomato, chilli, tobacco, groundnut, cassava and rubber went from the Americas to Europe, Asia and Africa; wheat, sugarcane, coffee, horses, cattle and sheep went to the Americas. Potato, tomato, chilli and maize reached India through the Portuguese.
• In colonial times plantation crops (tea, coffee, rubber, sugarcane) spread to new regions.
Significance: studying origins and dispersal is vital for conserving crop genetic diversity (seed banks such as the Svalbard Global Seed Vault), crop improvement and breeding climate-resilient varieties.
`);

t(1, 'कृषि भूमि उपयोग के निर्धारक: भौतिक, आर्थिक, सामाजिक एवं तकनीकी कारक', `
किसी क्षेत्र में कौन-सी फ़सल उगाई जाएगी, खेती कितनी गहन होगी और भूमि का उपयोग कैसे होगा—यह अनेक कारकों के संयुक्त प्रभाव से तय होता है। इन्हें मुख्यतः चार वर्गों में बाँटा जाता है। भौतिक कारक यह बताते हैं कि क्या ‘संभव’ है, जबकि आर्थिक, सामाजिक और तकनीकी कारक यह तय करते हैं कि संभावनाओं में से वास्तव में क्या ‘चुना’ जाएगा।
1. भौतिक (प्राकृतिक) कारक:
• जलवायु: सबसे महत्वपूर्ण कारक। तापमान (बढ़वार काल, पाला-रहित दिन), वर्षा की मात्रा, वितरण और विश्वसनीयता, आर्द्रता, सूर्य प्रकाश और पवन फ़सलों की सीमाएँ तय करते हैं। उदाहरण—धान को अधिक वर्षा और तापमान, गेहूँ को ठंडा मौसम, कपास को 210 पाला-रहित दिन चाहिए। जलवायु परिवर्तन से फ़सल-पट्टियाँ खिसक रही हैं।
• उच्चावच (धरातल): समतल मैदान मशीनीकरण और सिंचाई के लिए उपयुक्त; पर्वतीय ढालों पर सीढ़ीदार खेती, मृदा अपरदन का खतरा, कम उत्पादकता; ऊँचाई के साथ तापमान घटने से फ़सलें बदलती हैं (हिमालय में धान से जौ, आलू और फिर चरागाह)। ढाल की दिशा (धूप वाला ढाल) भी महत्वपूर्ण।
• मृदा: उर्वरता, गठन, गहराई, जल-धारण क्षमता, pH, जल-निकासी—जैसे काली मृदा पर कपास, जलोढ़ पर गेहूँ-धान, लैटेराइट पर चाय-काजू।
• जल: सिंचाई की उपलब्धता—नदियाँ, भूजल, तालाब; शुष्क क्षेत्रों में जल ही खेती का सबसे बड़ा निर्धारक।
• जैविक कारक: कीट, रोग, खरपतवार, जंगली पशु (पहाड़ों में बंदर-सूअर द्वारा फ़सल नुकसान)।
2. आर्थिक कारक:
• बाज़ार: माँग, क़ीमत और बाज़ार से दूरी—नगरों के निकट सब्ज़ी, दूध, फूल (वॉन थ्यूनेन)।
• परिवहन: सस्ता और तेज़ परिवहन दूर के बाज़ारों तक पहुँच देता है; शीत-भंडारण से नाशवान फ़सलें संभव।
• पूँजी और ऋण: बीज, उर्वरक, मशीन, सिंचाई के लिए; छोटे किसानों में पूँजी की कमी।
• श्रम: उपलब्धता और मज़दूरी—धान और चाय श्रम-प्रधान, गेहूँ मशीनीकृत।
• सरकारी नीतियाँ: न्यूनतम समर्थन मूल्य (MSP—जिससे पंजाब-हरियाणा में गेहूँ-धान को बढ़ावा), सब्सिडी (उर्वरक, बिजली), फ़सल बीमा, खरीद नीति, निर्यात-आयात नीति, भूमि सुधार।
• लागत और लाभ, जोखिम, और वैश्विक बाज़ार।
3. सामाजिक-सांस्कृतिक कारक:
• भू-धारण प्रणाली और जोत का आकार: छोटी और बिखरी जोतें मशीनीकरण में बाधक; काश्तकारी की असुरक्षा निवेश को हतोत्साहित करती है।
• जनसंख्या घनत्व: अधिक घनत्व पर गहन, श्रम-प्रधान खेती (मानसूनी एशिया); कम घनत्व पर विस्तृत खेती (प्रेयरी)।
• परंपराएँ, खान-पान और धर्म: जैसे भारत में गाय का धार्मिक महत्व, मुस्लिम क्षेत्रों में सूअर पालन का अभाव, पूर्वी भारत में चावल का भोजन।
• शिक्षा, जाति, लिंग, आयु और किसान की जोखिम लेने की प्रवृत्ति (व्यवहारवादी कारक)।
• भूमि का उत्तराधिकार कानून—पीढ़ी-दर-पीढ़ी जोतों का विभाजन।
4. तकनीकी कारक:
• उन्नत बीज (HYV, संकर, जीएम—बीटी कपास), रासायनिक उर्वरक और कीटनाशक।
• सिंचाई तकनीक—नलकूप, ड्रिप, स्प्रिंकलर।
• मशीनीकरण—ट्रैक्टर, कंबाइन हार्वेस्टर, थ्रेशर।
• कृषि अनुसंधान और विस्तार सेवाएँ (कृषि विज्ञान केंद्र, कृषि विश्वविद्यालय—पंतनगर, पहला 1960)।
• आधुनिक तकनीक—सुदूर संवेदन, सटीक कृषि, ड्रोन, मोबाइल पर मौसम-सलाह, ई-नाम।
• हरित क्रांति इसका सर्वोत्तम उदाहरण है, जिसमें तकनीक ने भौतिक सीमाओं को काफ़ी हद तक पार किया।
निष्कर्ष: इन सभी कारकों की अंतःक्रिया ही किसी क्षेत्र के कृषि भूमि उपयोग प्रतिरूप को जन्म देती है। उदाहरण के लिए, पंजाब में धान की खेती भौतिक रूप से आदर्श नहीं (कम वर्षा), पर नहर-नलकूप सिंचाई (तकनीकी), MSP और सरकारी खरीद (आर्थिक) तथा किसानों की आदत (सामाजिक) के कारण व्यापक है—जिससे भूजल संकट पैदा हुआ है।
`, 'Determinants of agricultural land use: physical, economic, social and technological factors', `
Which crops are grown in an area, how intensive farming is and how land is used depend on many factors acting together. They fall into four groups. Physical factors set what is possible; economic, social and technological factors decide what is actually chosen.
1. Physical (natural) factors:
• Climate: the most important. Temperature (growing season, frost-free days), the amount, distribution and reliability of rain, humidity, sunshine and wind set crop limits—rice needs heavy rain and heat, wheat cool weather, cotton 210 frost-free days. Climate change is shifting crop belts.
• Relief: flat plains suit machinery and irrigation; hill slopes need terraces, risk soil erosion and yield less; crops change with altitude as temperature falls (rice to barley, potato and then pasture in the Himalaya). Aspect (sunny slopes) also matters.
• Soil: fertility, texture, depth, water-holding capacity, pH and drainage—cotton on black soil, wheat and rice on alluvium, tea and cashew on laterite.
• Water: availability of irrigation—rivers, groundwater, tanks; in dry areas water is the biggest determinant.
• Biotic factors: pests, diseases, weeds and wild animals (monkeys and boars damaging crops in the hills).
2. Economic factors:
• Markets: demand, prices and distance—vegetables, milk and flowers near cities (von Thünen).
• Transport: cheap, fast transport reaches distant markets; cold storage makes perishable crops viable.
• Capital and credit: for seed, fertiliser, machines and irrigation; small farmers lack capital.
• Labour: availability and wages—rice and tea are labour-intensive, wheat mechanised.
• Government policy: minimum support prices (MSP—favouring wheat and rice in Punjab–Haryana), subsidies (fertiliser, power), crop insurance, procurement, export–import policy and land reform.
• Costs and profits, risk and world markets.
3. Social and cultural factors:
• Tenure and holding size: small, scattered holdings hinder mechanisation; insecure tenancy discourages investment.
• Population density: dense populations farm intensively with much labour (monsoon Asia); sparse populations farm extensively (prairies).
• Traditions, diet and religion: the sacred status of the cow in India, the absence of pig rearing in Muslim areas, the rice diet of eastern India.
• Education, caste, gender, age and farmers' attitude to risk (behavioural factors).
• Inheritance laws—holdings divided generation after generation.
4. Technological factors:
• Improved seeds (HYV, hybrids, GM—Bt cotton), chemical fertilisers and pesticides.
• Irrigation technology—tube-wells, drip, sprinklers.
• Mechanisation—tractors, combine harvesters, threshers.
• Research and extension (Krishi Vigyan Kendras, agricultural universities—Pantnagar, the first, 1960).
• Modern technology—remote sensing, precision farming, drones, mobile weather advisories, e-NAM.
• The Green Revolution is the best example of technology largely overcoming physical limits.
Conclusion: the interaction of all these factors produces an area's land-use pattern. Rice in Punjab, for instance, is not physically ideal (low rainfall) but spreads because of canal and tube-well irrigation (technology), MSP and procurement (economics) and farmers' habits (social)—and has caused a groundwater crisis.
`);

t(1, 'भारत में जोत का आकार एवं भू-धारण प्रणालियाँ', `
जोत (Land Holding): जोत वह भूमि है जिस पर एक किसान (या परिवार) खेती करता है—चाहे वह भूमि उसकी अपनी हो या किराये (पट्टे) पर ली गई हो। ‘परिचालन जोत’ (operational holding) कृषि गणना की इकाई है।
भारत में जोतों की स्थिति: कृषि गणना 2015-16 के अनुसार भारत में लगभग 14.6 करोड़ परिचालन जोतें थीं और औसत जोत का आकार केवल लगभग 1.08 हेक्टेयर था (1970-71 में 2.28 हेक्टेयर)। जोतों का वर्गीकरण—
• सीमांत (1 हेक्टेयर से कम): लगभग 68 प्रतिशत जोतें, पर कुल क्षेत्र का लगभग 24 प्रतिशत।
• लघु (1–2 हेक्टेयर): लगभग 18 प्रतिशत।
• अर्ध-मध्यम (2–4), मध्यम (4–10) और बड़ी (10 हेक्टेयर से अधिक)—बड़ी जोतें 1 प्रतिशत से कम, पर क्षेत्र का लगभग 9 प्रतिशत।
अर्थात लगभग 86 प्रतिशत किसान लघु और सीमांत हैं। औसत जोत पंजाब, राजस्थान और नागालैंड में अधिक तथा केरल, बिहार और उत्तर प्रदेश में बहुत कम है।
छोटी जोतों के कारण: (1) जनसंख्या वृद्धि और भूमि पर बढ़ता दबाव; (2) उत्तराधिकार कानून—भूमि का सभी उत्तराधिकारियों में बँटवारा (उपविभाजन); (3) प्रत्येक उत्तराधिकारी को हर प्रकार की भूमि (उपजाऊ-कम उपजाऊ, सिंचित-असिंचित) में हिस्सा देने से खेतों का बिखराव (विखंडन); (4) गैर-कृषि रोज़गार की कमी; (5) ऋणग्रस्तता के कारण भूमि बेचना।
छोटी और बिखरी जोतों के दुष्परिणाम: मशीनीकरण और सिंचाई में कठिनाई; मेड़ों और रास्तों में भूमि की बर्बादी; समय और श्रम की हानि; निवेश की क्षमता कम; उत्पादकता और आय कम; ऋण मिलने में कठिनाई; छिपी बेरोज़गारी।
समाधान: (1) चकबंदी (Consolidation)—बिखरे खेतों को एक या दो बड़े खंडों में मिलाना; पंजाब, हरियाणा और पश्चिमी उत्तर प्रदेश में सफल, जिससे हरित क्रांति को सहायता मिली; (2) सहकारी खेती; (3) किसान उत्पादक संगठन (FPO); (4) भूमि पट्टा बाज़ार को कानूनी मान्यता (आदर्श भूमि पट्टा अधिनियम, 2016); (5) गैर-कृषि रोज़गार का विकास।
भू-धारण (Land Tenure) प्रणालियाँ: भू-धारण का अर्थ है भूमि पर स्वामित्व और अधिकार की व्यवस्था—कौन भूमि का मालिक है, कौन खेती करता है और राजस्व किसे देता है। ब्रिटिश काल में भारत में तीन प्रमुख भू-राजस्व व्यवस्थाएँ थीं:
1. ज़मींदारी (स्थायी बंदोबस्त): लॉर्ड कॉर्नवालिस द्वारा 1793 में बंगाल, बिहार, ओडिशा में लागू; बाद में उत्तर प्रदेश के कुछ भागों में। ज़मींदार को भूमि का स्वामी माना गया, जो किसानों से लगान वसूलकर सरकार को एक निश्चित राशि देता था। किसान केवल काश्तकार रह गए। परिणाम—किसानों का शोषण, बेदख़ली, ऊँचे लगान, कृषि में निवेश का अभाव, बिचौलियों की बड़ी संख्या। लगभग 57 प्रतिशत क्षेत्र इसके अंतर्गत था।
2. रैयतवारी: थॉमस मुनरो और कैप्टन रीड द्वारा (1792 से प्रयोग, 1820 में मद्रास प्रेसीडेंसी में) लागू; बाद में बंबई, असम आदि में। इसमें किसान (रैयत) को भूमि का स्वामी माना गया और वह सीधे सरकार को राजस्व देता था। राजस्व समय-समय पर पुनः निर्धारित होता था और प्रायः बहुत अधिक था।
3. महालवारी: होल्ट मैकेंज़ी (1822) द्वारा उत्तर-पश्चिमी प्रांत (उत्तर प्रदेश के भाग), पंजाब और मध्य प्रांत में। इसमें पूरे गाँव (महाल) से सामूहिक रूप से राजस्व लिया जाता था, जिसे गाँव का मुखिया (लंबरदार) वसूलता था।
स्वतंत्रता के बाद भूमि सुधार: (1) ज़मींदारी उन्मूलन (1950 के दशक)—बिचौलियों की समाप्ति, किसानों का सरकार से सीधा संबंध; (2) काश्तकारी सुधार—लगान का नियमन, काश्तकारों को सुरक्षा और स्वामित्व अधिकार (पश्चिम बंगाल का ‘ऑपरेशन बरगा’, 1978; केरल में सफल सुधार); (3) भूमि की अधिकतम सीमा (सीलिंग) कानून—अधिशेष भूमि का भूमिहीनों में वितरण; (4) चकबंदी; (5) भूमि अभिलेखों का आधुनिकीकरण (डिजिटल इंडिया भूमि अभिलेख आधुनिकीकरण कार्यक्रम; स्वामित्व योजना, 2020)। विनोबा भावे का ‘भूदान आंदोलन’ (1951) भी उल्लेखनीय है। भूमि सुधारों की सफलता राज्यों में असमान रही।
`, 'Land holdings and land tenure systems in India', `
A land holding is the land a farmer (or family) cultivates, whether owned or leased. The "operational holding" is the unit of the agricultural census.
Holdings in India: the Agriculture Census 2015-16 counted about 146 million operational holdings, with an average size of only about 1.08 hectares (2.28 ha in 1970-71). Classes:
• Marginal (under 1 ha): about 68 per cent of holdings but about 24 per cent of the area.
• Small (1–2 ha): about 18 per cent.
• Semi-medium (2–4), medium (4–10) and large (over 10 ha)—large holdings are under 1 per cent but cover about 9 per cent of the area.
So about 86 per cent of farmers are small and marginal. Average holdings are larger in Punjab, Rajasthan and Nagaland and very small in Kerala, Bihar and Uttar Pradesh.
Why holdings are small: (1) population growth and pressure on land; (2) inheritance laws dividing land among all heirs (sub-division); (3) giving each heir a share of every type of land (fertile and poor, irrigated and dry), which scatters plots (fragmentation); (4) lack of non-farm jobs; (5) distress sales because of debt.
Effects of small, scattered holdings: difficulty in mechanisation and irrigation; land wasted in bunds and paths; loss of time and labour; little capacity to invest; low productivity and income; difficulty getting credit; disguised unemployment.
Remedies: (1) consolidation—combining scattered plots into one or two blocks, successful in Punjab, Haryana and western Uttar Pradesh and a help to the Green Revolution; (2) cooperative farming; (3) Farmer Producer Organisations; (4) legal recognition of land leasing (Model Land Leasing Act, 2016); (5) growth of non-farm employment.
Land tenure is the system of ownership and rights in land—who owns it, who farms it and who pays revenue to whom. In British India there were three main revenue systems:
1. Zamindari (Permanent Settlement): introduced by Lord Cornwallis in 1793 in Bengal, Bihar and Odisha, later in parts of Uttar Pradesh. The zamindar was made owner of the land, collecting rent from cultivators and paying a fixed sum to the government; cultivators became mere tenants. Results: exploitation, eviction, high rents, no investment in farming and many intermediaries. About 57 per cent of the area came under it.
2. Ryotwari: introduced by Thomas Munro and Captain Read (tried from 1792, applied in the Madras Presidency in 1820), later in Bombay, Assam and elsewhere. The cultivator (ryot) was recognised as owner and paid revenue directly to the state, reassessed periodically and often very high.
3. Mahalwari: introduced by Holt Mackenzie (1822) in the North-Western Provinces (parts of Uttar Pradesh), Punjab and the Central Provinces. Revenue was assessed on the whole village (mahal) jointly and collected by the village headman (lambardar).
Land reforms after Independence: (1) abolition of zamindari (1950s)—ending intermediaries and linking cultivators directly with the state; (2) tenancy reform—regulating rent, security of tenure and ownership rights for tenants (Operation Barga in West Bengal, 1978; successful reforms in Kerala); (3) land ceiling laws—distributing surplus land to the landless; (4) consolidation; (5) modernising land records (the Digital India Land Records Modernisation Programme; the SVAMITVA scheme, 2020). Vinoba Bhave's Bhoodan movement (1951) is also notable. Success varied widely between states.
`);

t(1, 'भूमि उपयोग एवं भूमि क्षमता', `
भूमि उपयोग (Land Use): भूमि उपयोग का अर्थ है मनुष्य द्वारा भूमि का किसी उद्देश्य—कृषि, वन, चरागाह, आवास, उद्योग, परिवहन—के लिए किया जाने वाला उपयोग। इसे ‘भूमि आवरण’ (land cover—भूमि पर भौतिक रूप से क्या है, जैसे वन, जल, बर्फ़) से अलग समझना चाहिए। भूमि उपयोग भौतिक दशाओं, जनसंख्या, तकनीक, आर्थिक विकास और नीतियों पर निर्भर करता है।
भारत में भूमि उपयोग का वर्गीकरण: भारत में भू-राजस्व अभिलेखों के आधार पर भूमि उपयोग के आँकड़े ‘नौ-स्तरीय वर्गीकरण’ में रखे जाते हैं—
1. वन क्षेत्र।
2. कृषि के लिए अनुपलब्ध भूमि—(क) गैर-कृषि उपयोग वाली भूमि (भवन, सड़कें, रेल, नहरें, जल निकाय); (ख) बंजर और कृषि अयोग्य भूमि (पहाड़, मरुस्थल, चट्टानें)।
3. स्थायी चरागाह और अन्य चराई भूमि।
4. विविध वृक्ष फ़सलों और उपवनों के अधीन भूमि (शुद्ध बोए गए क्षेत्र में शामिल नहीं)।
5. कृषि योग्य बंजर भूमि (5 वर्ष से अधिक समय से बिना खेती)।
6. वर्तमान परती (1 कृषि वर्ष से कम समय तक बिना खेती—उर्वरता बहाली के लिए)।
7. पुरातन (अन्य) परती (1 से 5 वर्ष तक बिना खेती)।
8. शुद्ध बोया गया क्षेत्र (एक वर्ष में कम से कम एक बार फ़सल बोई गई भूमि)।
(कुल प्रतिवेदित क्षेत्र इन सबका योग है।) सकल बोया गया क्षेत्र = शुद्ध बोया गया क्षेत्र + एक से अधिक बार बोया गया क्षेत्र।
भारत में भूमि उपयोग की विशेषताएँ: (1) शुद्ध बोया गया क्षेत्र लगभग 46 प्रतिशत—विश्व में सर्वाधिक अनुपातों में; पंजाब-हरियाणा में 80 प्रतिशत से अधिक, जबकि पूर्वोत्तर के पर्वतीय राज्यों में 10 प्रतिशत से भी कम; (2) वन क्षेत्र (अभिलेख के अनुसार) लगभग 22 प्रतिशत—लक्ष्य 33 प्रतिशत से कम; (3) गैर-कृषि उपयोग वाली भूमि में नगरीकरण और औद्योगीकरण से तेज़ वृद्धि; (4) स्थायी चरागाह बहुत कम (लगभग 3 प्रतिशत) और घट रहे हैं; (5) कृषि योग्य बंजर और परती भूमि में कमी; (6) फ़सल गहनता में वृद्धि। भूमि उपयोग में परिवर्तन आर्थिक विकास (द्वितीयक-तृतीयक क्षेत्र का विस्तार) का सूचक है।
भूमि उपयोग सर्वेक्षण और नियोजन: एल. डडली स्टैम्प ने ब्रिटेन का भूमि उपयोग सर्वेक्षण (1930 का दशक) किया, जो भूमि उपयोग नियोजन का आदर्श बना। भारत में राष्ट्रीय सुदूर संवेदन केंद्र (NRSC) उपग्रह चित्रों से भूमि उपयोग/भूमि आवरण मानचित्र तैयार करता है। राष्ट्रीय भूमि उपयोग नीति, बंजर भूमि विकास और नगरीय भूमि उपयोग योजना (मास्टर प्लान) भूमि के तर्कसंगत उपयोग के प्रयास हैं।
भूमि क्षमता (Land Capability): भूमि क्षमता का अर्थ है किसी भूमि की बिना क्षरित हुए दीर्घकाल तक विभिन्न उपयोगों (गहन खेती, सीमित खेती, चराई, वानिकी, वन्यजीव) को सहन करने की क्षमता। इसका निर्धारण मृदा की गहराई, गठन, ढाल, अपरदन की मात्रा, जल-निकासी, लवणता, पथरीलापन और जलवायु के आधार पर होता है। अमेरिका के मृदा संरक्षण सेवा (USDA, 1961, क्लिंगबील और मोंटगोमरी) ने भूमि को आठ क्षमता वर्गों (I से VIII) में बाँटा—
• वर्ग I–IV: खेती के योग्य भूमि। वर्ग I—लगभग समतल, गहरी, उपजाऊ, कोई सीमा नहीं; वर्ग II—हल्की सीमाएँ (साधारण संरक्षण उपाय); वर्ग III—गंभीर सीमाएँ (विशेष संरक्षण—सीढ़ीदार खेत, समोच्च जुताई); वर्ग IV—बहुत गंभीर सीमाएँ (कभी-कभी सीमित खेती)।
• वर्ग V–VIII: खेती के अयोग्य—वर्ग V (जलभराव या पथरीली, पर अपरदन नहीं—चराई, वन), वर्ग VI (चराई और वानिकी, सामान्य सीमाएँ), वर्ग VII (गंभीर सीमाएँ—केवल वन और सीमित चराई), वर्ग VIII (केवल वन्यजीव, मनोरंजन, जलग्रहण—जैसे खड़ी चट्टानें, रेत के टिब्बे)।
महत्व: भूमि क्षमता के अनुसार भूमि उपयोग करने से मृदा अपरदन और भूमि क्षरण रुकता है, उत्पादकता दीर्घकाल तक बनी रहती है, और भूमि उपयोग नियोजन—जैसे पर्वतीय ढालों पर खेती के स्थान पर बागवानी-वानिकी—वैज्ञानिक आधार पर हो पाता है। भारत में अखिल भारतीय मृदा एवं भूमि उपयोग सर्वेक्षण और राष्ट्रीय मृदा सर्वेक्षण एवं भूमि उपयोग नियोजन ब्यूरो (NBSS&LUP, नागपुर) इस दिशा में कार्य करते हैं।
`, 'Land use and land capability', `
Land use means the purpose for which people use land—farming, forest, pasture, housing, industry, transport. It differs from land cover (what physically lies on the land—forest, water, ice). Land use depends on physical conditions, population, technology, economic development and policy.
Land-use classification in India: land-use statistics from revenue records follow a nine-fold classification:
1. Forests.
2. Land not available for cultivation—(a) land put to non-agricultural uses (buildings, roads, railways, canals, water bodies); (b) barren and unculturable land (mountains, deserts, rock).
3. Permanent pastures and other grazing land.
4. Land under miscellaneous tree crops and groves (not in net sown area).
5. Culturable waste land (uncultivated for over 5 years).
6. Current fallow (uncultivated for less than one agricultural year—to restore fertility).
7. Other fallow (uncultivated for 1 to 5 years).
8. Net sown area (land sown at least once a year).
(The total reporting area is the sum.) Gross cropped area = net sown area + area sown more than once.
Features in India: (1) net sown area is about 46 per cent—among the highest shares in the world; over 80 per cent in Punjab–Haryana but under 10 per cent in the north-eastern hill states; (2) recorded forest about 22 per cent, below the 33 per cent target; (3) non-agricultural land growing fast with urbanisation and industrialisation; (4) permanent pastures very small (about 3 per cent) and shrinking; (5) culturable waste and fallow declining; (6) cropping intensity rising. Changes in land use reflect economic development (growth of the secondary and tertiary sectors).
Survey and planning: L. Dudley Stamp's Land Utilisation Survey of Britain (1930s) became a model for land-use planning. In India the National Remote Sensing Centre (NRSC) prepares land-use/land-cover maps from satellite images. A national land-use policy, wasteland development and urban master plans aim at rational land use.
Land capability is the ability of land to sustain various uses (intensive cropping, limited cropping, grazing, forestry, wildlife) over the long term without degrading. It is judged by soil depth, texture, slope, erosion, drainage, salinity, stoniness and climate. The US Soil Conservation Service (USDA, 1961, Klingebiel and Montgomery) grouped land into eight capability classes (I to VIII):
• Classes I–IV: suitable for cultivation. Class I—nearly level, deep, fertile, no limitations; Class II—moderate limitations (simple conservation); Class III—severe limitations (special conservation—terracing, contour ploughing); Class IV—very severe limitations (occasional, limited cropping).
• Classes V–VIII: unsuitable for cultivation—Class V (waterlogged or stony but not eroding—grazing, forest), Class VI (grazing and forestry, moderate limits), Class VII (severe limits—only forest and limited grazing), Class VIII (only wildlife, recreation, water catchment—cliffs, sand dunes).
Significance: using land according to its capability prevents erosion and degradation, sustains productivity and puts land-use planning on a scientific basis—for example, horticulture and forestry instead of field crops on hill slopes. In India the All India Soil and Land Use Survey and the National Bureau of Soil Survey and Land Use Planning (NBSS&LUP, Nagpur) work in this field.
`);

t(2, 'कृषि दक्षता: संकल्पना एवं मापन की विधियाँ', `
संकल्पना: कृषि दक्षता का अर्थ है किसी क्षेत्र में उपलब्ध भूमि और अन्य आगतों (श्रम, पूँजी, जल, उर्वरक) से प्राप्त कृषि उत्पादन का स्तर। सरल शब्दों में, कोई क्षेत्र अपने संसाधनों का कितना अच्छा उपयोग कर रहा है। ‘कृषि उत्पादकता’ (प्रति इकाई क्षेत्र या प्रति व्यक्ति उत्पादन) और ‘कृषि दक्षता’ को प्रायः एक ही अर्थ में प्रयोग किया जाता है, यद्यपि दक्षता में आगत-निर्गत का अनुपात अधिक महत्वपूर्ण है। कृषि दक्षता भौतिक (मृदा, जलवायु), तकनीकी (सिंचाई, बीज, उर्वरक) और सामाजिक-आर्थिक (जोत, शिक्षा, बाज़ार) कारकों के संयुक्त प्रभाव का परिणाम है।
मापन की आवश्यकता: विभिन्न क्षेत्रों की कृषि स्थिति की तुलना करना, पिछड़े क्षेत्रों की पहचान, कृषि नियोजन, संसाधनों का आवंटन और नीतियों के प्रभाव का मूल्यांकन।
मापन की प्रमुख विधियाँ:
1. प्रति हेक्टेयर उपज (एकल फ़सल): सबसे सरल माप—जैसे गेहूँ की उपज क्विंटल/हेक्टेयर में। सीमा—केवल एक फ़सल का माप; विभिन्न फ़सलों को जोड़ा नहीं जा सकता।
2. एम.जी. केंडल की कोटि गुणांक विधि (Ranking Coefficient, 1939): इंग्लैंड की काउंटियों के लिए प्रयुक्त। प्रत्येक क्षेत्र (इकाई) को प्रमुख फ़सलों (जैसे 10 फ़सलें) की प्रति हेक्टेयर उपज के आधार पर कोटि (रैंक) दी जाती है—सबसे अधिक उपज वाली इकाई को कोटि 1। फिर सभी फ़सलों की कोटियों का औसत निकाला जाता है—‘औसत कोटि गुणांक’। जिस इकाई का औसत कोटि गुणांक जितना कम, उसकी कृषि दक्षता उतनी अधिक। लाभ—सरल, विभिन्न फ़सलों को एक साथ देखती है। सीमा—सभी फ़सलों को समान महत्व (भार) देती है, चाहे उनका क्षेत्र छोटा हो या बड़ा; उपज में वास्तविक अंतर का परिमाण खो जाता है।
3. स्टैम्प की विधि (1952): केंडल की विधि का संशोधन, जिसमें प्रत्येक फ़सल की कोटि को उसके क्षेत्र के अनुपात से भारित किया गया।
4. एस.एस. भाटिया की विधि (1967): भारित सूचकांक—प्रत्येक फ़सल की उपज को उसके क्षेत्रीय (राष्ट्रीय/प्रादेशिक) औसत से तुलना कर ‘उपज सूचकांक’ = (इकाई में उपज ÷ पूरे क्षेत्र में औसत उपज) × 100 निकाला जाता है; फिर इन्हें प्रत्येक फ़सल के बोए गए क्षेत्र के प्रतिशत से भारित कर ‘कृषि दक्षता सूचकांक’ बनाया जाता है:
कृषि दक्षता = Σ (उपज सूचकांक × फ़सल के अधीन क्षेत्र का प्रतिशत) ÷ Σ (फ़सल क्षेत्र का प्रतिशत)।
उच्च सूचकांक = उच्च दक्षता। यह केंडल विधि से अधिक यथार्थ है, क्योंकि यह फ़सलों के महत्व को ध्यान में रखती है।
5. एनेडी की विधि (हंगरी, 1964): उपज सूचकांकों और फ़सल क्षेत्र के आधार पर ‘सामान्य उत्पादकता सूचकांक’।
6. मोहम्मद शफ़ी की विधि (1972, 1984): प्रति इकाई क्षेत्र उपज की तुलना करते हुए उत्पादकता का माप; भारत के ज़िलों पर प्रयुक्त।
7. जसबीर सिंह की विधि (1976): ‘कृषि उत्पादकता’—प्रति इकाई क्षेत्र उत्पादन के साथ-साथ जनसंख्या को भोजन देने की क्षमता (वहन क्षमता) के आधार पर—कैलोरी-आधारित माप।
8. मौद्रिक विधियाँ: प्रति हेक्टेयर सकल उत्पादन का मूल्य (रुपये में)—सभी फ़सलों को मूल्य के आधार पर जोड़ा जा सकता है; पर क़ीमतों के उतार-चढ़ाव से प्रभावित।
9. आगत-निर्गत अनुपात और ‘कुल कारक उत्पादकता’ (TFP)—अर्थशास्त्रीय माप।
भारत में कृषि दक्षता का प्रतिरूप: उच्च दक्षता—पंजाब, हरियाणा, पश्चिमी उत्तर प्रदेश, तटीय आंध्र प्रदेश, तमिलनाडु के डेल्टा क्षेत्र (सिंचाई, HYV, उर्वरक, मशीनीकरण); मध्यम—गुजरात, महाराष्ट्र के भाग, कर्नाटक, बिहार; निम्न—राजस्थान का शुष्क भाग, मध्य प्रदेश, झारखंड, ओडिशा का आंतरिक भाग, छत्तीसगढ़ और पर्वतीय क्षेत्र (वर्षा-आधारित खेती, कम निवेश)।
कृषि दक्षता बढ़ाने के उपाय: सिंचाई का विस्तार (सूक्ष्म सिंचाई), उन्नत बीज, संतुलित उर्वरक (मृदा स्वास्थ्य कार्ड), फ़सल विविधीकरण, कृषि ऋण और बीमा, चकबंदी, कृषि शिक्षा और विस्तार सेवाएँ, बाज़ार और भंडारण, शुष्क कृषि तकनीक और जलवायु-अनुकूल किस्में।
`, 'Agricultural efficiency: concept and methods of measurement', `
Concept: agricultural efficiency is the level of farm output obtained from the land and other inputs (labour, capital, water, fertiliser) of an area—how well an area uses its resources. Agricultural productivity (output per unit area or per person) and efficiency are often used interchangeably, though efficiency stresses the input–output ratio. It results from physical (soil, climate), technological (irrigation, seed, fertiliser) and socio-economic (holdings, education, markets) factors together.
Why measure it: to compare areas, identify backward areas, plan agriculture, allocate resources and assess the impact of policies.
Main methods:
1. Yield per hectare (single crop): the simplest—e.g. wheat in quintals per hectare. Limitation: it measures one crop only; different crops cannot be added.
2. M.G. Kendall's ranking coefficient method (1939), used for English counties. Each unit is ranked on the per-hectare yield of the main crops (say 10)—the highest yield gets rank 1. The average of a unit's ranks is its "average ranking coefficient"; the lower it is, the higher the efficiency. Merits: simple, covers several crops. Limits: it gives every crop equal weight regardless of area, and loses the size of real yield differences.
3. Stamp's method (1952): modified Kendall's method by weighting each crop's rank by its share of area.
4. S.S. Bhatia's method (1967): a weighted index. For each crop a yield index = (yield in the unit ÷ average yield of the whole area) × 100 is computed; these are weighted by each crop's percentage of cropped area to give an agricultural efficiency index:
Efficiency = Σ (yield index × percentage of area under the crop) ÷ Σ (percentage of crop area).
A higher index means higher efficiency. It is more realistic than Kendall's because it allows for the importance of crops.
5. Enyedi's method (Hungary, 1964): a general productivity index from yield indices and crop area.
6. Mohammad Shafi's method (1972, 1984): a productivity measure comparing yields per unit area, applied to Indian districts.
7. Jasbir Singh's method (1976): agricultural productivity in terms of output per unit area and the capacity to feed people (carrying capacity)—a calorie-based measure.
8. Monetary methods: value of gross output per hectare (in rupees)—all crops can be added by value, but prices fluctuate.
9. Input–output ratios and total factor productivity (TFP)—economic measures.
Pattern in India: high efficiency—Punjab, Haryana, western Uttar Pradesh, coastal Andhra Pradesh and the Tamil Nadu deltas (irrigation, HYV, fertiliser, mechanisation); medium—parts of Gujarat and Maharashtra, Karnataka, Bihar; low—arid Rajasthan, Madhya Pradesh, Jharkhand, interior Odisha, Chhattisgarh and hill areas (rain-fed farming, low investment).
Raising efficiency: wider irrigation (micro-irrigation), improved seed, balanced fertiliser (Soil Health Cards), crop diversification, credit and insurance, consolidation, education and extension, markets and storage, dry-farming technology and climate-resilient varieties.
`);

t(2, 'शस्य-संयोजन प्रदेश के सीमांकन की विधियाँ', `
शस्य-संयोजन (Crop Combination) का अर्थ: किसी क्षेत्र में सामान्यतः एक ही फ़सल नहीं, बल्कि कई फ़सलें एक साथ उगाई जाती हैं। किसी क्षेत्रीय इकाई (जैसे ज़िला या तहसील) में प्रमुख रूप से उगाई जाने वाली फ़सलों के समूह को ‘शस्य-संयोजन’ कहते हैं। जैसे पंजाब में ‘गेहूँ-धान’, पश्चिमी उत्तर प्रदेश में ‘गेहूँ-गन्ना-धान’, विदर्भ में ‘कपास-ज्वार-सोयाबीन’। शस्य-संयोजन प्रदेश वे क्षेत्र हैं जिनमें फ़सलों का समान संयोजन पाया जाता है। ये कृषि प्रदेशों के सीमांकन का आधार हैं और किसी क्षेत्र की कृषि का समग्र चित्र प्रस्तुत करते हैं, जो एक-एक फ़सल के वितरण मानचित्रों से नहीं मिलता।
महत्व: (1) कृषि की प्रादेशिक विशेषताओं की पहचान; (2) फ़सल-चक्र और कृषि पद्धति की समझ; (3) कृषि प्रादेशीकरण; (4) कृषि नियोजन—किस क्षेत्र में कौन-सी फ़सलें बढ़ाई जाएँ; (5) समय के साथ फ़सल प्रतिरूप में परिवर्तन का अध्ययन।
प्रमुख विधियाँ:
1. जे.सी. वीवर की विधि (1954): अमेरिका के मध्य-पश्चिम (मिडवेस्ट) के लिए विकसित—शस्य-संयोजन की पहली सांख्यिकीय विधि। वीवर ने प्रत्येक इकाई में फ़सलों के अधीन क्षेत्र के वास्तविक प्रतिशत की तुलना ‘सैद्धान्तिक’ (आदर्श) वितरण से की। सैद्धान्तिक वितरण इस प्रकार है—एक-फ़सल संयोजन में 100 प्रतिशत; दो-फ़सल संयोजन में 50-50 प्रतिशत; तीन-फ़सल में 33.33 प्रतिशत प्रत्येक; चार-फ़सल में 25 प्रतिशत प्रत्येक; और इसी प्रकार।
प्रत्येक संभावित संयोजन के लिए ‘प्रसरण’ (variance) निकाला जाता है:
σ² = Σd² ÷ n
जहाँ d = वास्तविक प्रतिशत और सैद्धान्तिक प्रतिशत का अंतर, n = संयोजन में फ़सलों की संख्या। जिस संयोजन का प्रसरण न्यूनतम होता है, वही उस इकाई का शस्य-संयोजन माना जाता है।
उदाहरण: यदि किसी ज़िले में गेहूँ 48%, धान 30%, गन्ना 12%, अन्य 10% हों, तो—एक-फ़सल: (100−48)² = 2704; दो-फ़सल: [(50−48)² + (50−30)²] ÷ 2 = 202; तीन-फ़सल: [(33.3−48)² + (33.3−30)² + (33.3−12)²] ÷ 3 ≈ 227। न्यूनतम प्रसरण दो-फ़सल संयोजन (गेहूँ-धान) का है।
आलोचना: वीवर की विधि में संयोजन में फ़सलों की संख्या प्रायः बहुत अधिक आ जाती है, विशेषकर विविधीकृत क्षेत्रों में; गणना लंबी है; छोटी फ़सलें भी संयोजन में आ जाती हैं।
2. के. दोई की विधि (जापान, 1959): वीवर की विधि का सरलीकरण। दोई ने प्रसरण के स्थान पर केवल ‘Σd²’ (वर्ग-अंतरों का योग) लिया और एक तालिका बनाई, जिससे गणना आसान हो गई। उनकी विधि ने अपेक्षाकृत कम फ़सलों वाले यथार्थ संयोजन दिए।
3. रफ़ीउल्लाह की विधि (1965): ‘अधिकतम धनात्मक विचलन’ (Maximum Positive Deviation) विधि। भारत (उत्तर प्रदेश) में प्रयुक्त। इसमें सैद्धान्तिक प्रतिशत के स्थान पर उस संयोजन के ‘मध्यबिंदु’ से तुलना की जाती है, और धनात्मक विचलनों को ध्यान में रखकर संयोजन निर्धारित होता है—जिससे वीवर विधि की अधिक फ़सलें आने की समस्या कम होती है।
4. थॉमस की विधि (1963): वीवर की विधि का संशोधन, जिसमें केवल चुनी गई फ़सलों के बजाय सभी फ़सलों के क्षेत्र को ध्यान में रखा जाता है।
5. कोपॉक की विधि (1964): ब्रिटेन के लिए—फ़सलों और पशुधन दोनों के संयोजन।
6. भारत में अन्य: बी.एन. मंडल, जसबीर सिंह, एस.एस. भाटिया ने भी शस्य-संयोजन अध्ययन किए।
सीमाएँ (सामान्य): सभी विधियाँ केवल क्षेत्र (हेक्टेयर) पर आधारित हैं, उत्पादन मूल्य, श्रम, फ़सल की आर्थिक महत्ता पर नहीं; प्रशासनिक इकाइयों की सीमाएँ कृषि प्रदेशों की वास्तविक सीमाओं से मेल नहीं खातीं; आँकड़ों की गुणवत्ता पर निर्भरता।
भारत में शस्य-संयोजन के उदाहरण: पंजाब-हरियाणा—गेहूँ-धान; गंगा-यमुना दोआब—गेहूँ-गन्ना-धान; पूर्वी उत्तर प्रदेश-बिहार—धान-गेहूँ-मक्का-दलहन; पश्चिम बंगाल—धान-जूट; महाराष्ट्र का विदर्भ—कपास-ज्वार-सोयाबीन; राजस्थान—बाजरा-ग्वार-सरसों-चना; केरल—नारियल-धान-रबड़-मसाले; उत्तराखंड का पर्वतीय क्षेत्र—मंडुवा (रागी)-धान-गेहूँ-झंगोरा।
`, 'Methods of delimiting crop-combination regions', `
Meaning: an area usually grows not one crop but several. The group of crops mainly grown in an areal unit (a district or tehsil) is its crop combination—"wheat–rice" in Punjab, "wheat–sugarcane–rice" in western Uttar Pradesh, "cotton–jowar–soybean" in Vidarbha. Crop-combination regions are areas with the same combination. They underlie the delimitation of agricultural regions and give an overall picture of farming that single-crop distribution maps cannot.
Significance: (1) identifying the regional character of farming; (2) understanding crop rotation and farming practice; (3) agricultural regionalisation; (4) agricultural planning—which crops to promote where; (5) studying changes in cropping over time.
Main methods:
1. J.C. Weaver's method (1954): developed for the US Midwest—the first statistical method. Weaver compared the actual percentage of area under each crop in a unit with a theoretical (ideal) distribution: 100 per cent for a one-crop combination; 50–50 for two crops; 33.33 each for three; 25 each for four; and so on.
For each possible combination the variance is computed:
σ² = Σd² ÷ n
where d is the difference between actual and theoretical percentages and n the number of crops in the combination. The combination with the lowest variance is taken as the unit's crop combination.
Example: wheat 48%, rice 30%, sugarcane 12%, others 10%. One crop: (100−48)² = 2704; two crops: [(50−48)² + (50−30)²] ÷ 2 = 202; three crops: [(33.3−48)² + (33.3−30)² + (33.3−12)²] ÷ 3 ≈ 227. The lowest variance is for the two-crop combination (wheat–rice).
Criticism: Weaver's method often yields too many crops, especially in diversified areas; the calculation is long; minor crops enter the combination.
2. K. Doi's method (Japan, 1959): a simplification of Weaver's. Doi used Σd² instead of the variance and prepared a table that made calculation easy, giving more realistic combinations with fewer crops.
3. Rafiullah's method (1965): the maximum positive deviation method, applied in India (Uttar Pradesh). It compares with the mid-point of each combination rather than the theoretical percentage and determines the combination using positive deviations, reducing Weaver's problem of too many crops.
4. Thomas's method (1963): modified Weaver's method to account for the area of all crops, not only the selected ones.
5. Coppock's method (1964): for Britain—combinations of both crops and livestock.
6. In India, B.N. Mandal, Jasbir Singh and S.S. Bhatia also studied crop combinations.
General limits: all methods rest on area (hectares) alone, not on value of output, labour or economic importance; administrative boundaries do not match real agricultural regions; results depend on data quality.
Examples from India: Punjab–Haryana—wheat–rice; Ganga–Yamuna doab—wheat–sugarcane–rice; eastern Uttar Pradesh–Bihar—rice–wheat–maize–pulses; West Bengal—rice–jute; Vidarbha—cotton–jowar–soybean; Rajasthan—bajra–guar–mustard–gram; Kerala—coconut–rice–rubber–spices; the hills of Uttarakhand—mandua (ragi)–rice–wheat–jhangora.
`);

t(2, 'शस्य प्रतिरूप, शस्य संकेंद्रण, शस्य गहनता, वाणिज्यीकरण, विविधीकरण एवं विशेषीकरण', `
कृषि भूगोल में किसी क्षेत्र की कृषि की प्रकृति समझने के लिए कुछ प्रमुख माप प्रयोग किए जाते हैं।
1. शस्य प्रतिरूप (Cropping Pattern): किसी क्षेत्र में एक निश्चित समय पर विभिन्न फ़सलों के अधीन क्षेत्र का अनुपात तथा उनका ऋतुगत और स्थानिक क्रम ‘शस्य प्रतिरूप’ कहलाता है। यह भौतिक दशाओं, सिंचाई, बाज़ार, सरकारी नीति और किसानों की परंपरा पर निर्भर करता है। भारत में शस्य प्रतिरूप में बदलाव—हरित क्रांति के बाद मोटे अनाज और दलहन का क्षेत्र घटा, गेहूँ-धान, गन्ना, सोयाबीन, मक्का और बागवानी फ़सलों का क्षेत्र बढ़ा।
2. शस्य संकेंद्रण (Crop Concentration): किसी फ़सल का किसी क्षेत्रीय इकाई में अन्य इकाइयों या पूरे क्षेत्र की तुलना में कितना अधिक केंद्रीकरण है। इसे ‘अवस्थिति लब्धि’ (Location Quotient—एस.एस. भाटिया, 1965) से मापा जाता है:
शस्य संकेंद्रण सूचकांक = (इकाई में फ़सल ‘a’ का क्षेत्र ÷ इकाई में सभी फ़सलों का क्षेत्र) ÷ (पूरे प्रदेश में फ़सल ‘a’ का क्षेत्र ÷ पूरे प्रदेश में सभी फ़सलों का क्षेत्र)।
सूचकांक 1 से अधिक = उस इकाई में फ़सल का संकेंद्रण प्रदेश के औसत से अधिक (उदाहरण—पश्चिम बंगाल में जूट, असम में चाय, विदर्भ में कपास)।
3. शस्य गहनता (Intensity of Cropping): एक कृषि वर्ष में एक ही भूमि पर कितनी बार फ़सल उगाई जाती है—
शस्य गहनता = (सकल बोया गया क्षेत्र ÷ शुद्ध बोया गया क्षेत्र) × 100।
यदि सभी भूमि पर साल में एक ही फ़सल हो तो गहनता 100 प्रतिशत; दो फ़सलें हों तो 200 प्रतिशत। भारत में शस्य गहनता लगभग 140–150 प्रतिशत है; पंजाब (लगभग 190 प्रतिशत) और पश्चिम बंगाल, हरियाणा में अधिक तथा राजस्थान, महाराष्ट्र, पर्वतीय क्षेत्रों में कम। उच्च गहनता के कारण—सिंचाई, अल्पावधि HYV किस्में, उर्वरक, मशीनीकरण, जनसंख्या दबाव।
4. वाणिज्यीकरण की मात्रा (Degree of Commercialisation): किसी क्षेत्र में उत्पादन का कितना भाग बाज़ार में बिक्री के लिए है, न कि परिवार के उपभोग के लिए। इसे मापने के तरीके—(क) कुल बोए गए क्षेत्र में नकदी (वाणिज्यिक) फ़सलों के क्षेत्र का प्रतिशत; (ख) विक्रय योग्य अधिशेष (marketed surplus) का कुल उत्पादन में प्रतिशत; (ग) बाहर से ख़रीदे गए आगतों (उर्वरक, बीज) का प्रयोग। उच्च वाणिज्यीकरण—पंजाब, हरियाणा, गुजरात, महाराष्ट्र, केरल; निम्न—पूर्वोत्तर, पर्वतीय और आदिवासी क्षेत्र (जीविका कृषि)। वाणिज्यीकरण आय बढ़ाता है, पर बाज़ार जोखिम और खाद्य फ़सलों के क्षेत्र में कमी भी लाता है।
5. शस्य विविधीकरण (Crop Diversification): किसी क्षेत्र में अनेक फ़सलें उगाने की प्रवृत्ति। यह जोखिम घटाता है (एक फ़सल ख़राब होने पर दूसरी), मृदा उर्वरता बनाए रखता है, पोषण सुरक्षा और रोज़गार बढ़ाता है। माप—
भाटिया का विविधीकरण सूचकांक = (कुल बोए गए क्षेत्र के 10 प्रतिशत से अधिक वाली फ़सलों का कुल प्रतिशत क्षेत्र) ÷ (ऐसी फ़सलों की संख्या)। इस सूचकांक का मान जितना कम, विविधीकरण उतना अधिक।
गिब्स-मार्टिन सूचकांक = 1 − (Σx² ÷ (Σx)²), जहाँ x = प्रत्येक फ़सल का क्षेत्र; मान 0 (पूर्ण विशेषीकरण) से 1 के निकट (उच्च विविधीकरण) तक।
जसबीर सिंह की विधि भी प्रयुक्त होती है। आज पंजाब-हरियाणा में गेहूँ-धान से हटकर दलहन, मक्का, सब्ज़ी, फल की ओर ‘फ़सल विविधीकरण’ की आवश्यकता है, ताकि भूजल और मृदा बचे।
6. कृषि विशेषीकरण (Specialisation): विविधीकरण का विपरीत—किसी क्षेत्र का एक या कुछ फ़सलों के उत्पादन में केंद्रित होना, प्रायः बाज़ार की माँग और तुलनात्मक लाभ के कारण। उदाहरण—असम और दार्जिलिंग में चाय, केरल में रबड़-मसाले, कश्मीर-हिमाचल में सेब, नासिक में अंगूर-प्याज़, पंजाब में गेहूँ-धान। लाभ—बड़े पैमाने की बचत, विशेषज्ञता, निर्यात; हानि—बाज़ार और प्राकृतिक जोखिम, मृदा थकान, कीट-रोग का प्रकोप, एकफ़सली खेती।
निष्कर्ष: ये सभी माप एक-दूसरे से जुड़े हैं—सिंचाई और तकनीक से शस्य गहनता बढ़ती है, बाज़ार से वाणिज्यीकरण और विशेषीकरण बढ़ते हैं, और पर्यावरणीय-आर्थिक जोखिम विविधीकरण की माँग करते हैं। संतुलित कृषि नियोजन के लिए इन सबका प्रादेशिक विश्लेषण आवश्यक है।
`, 'Cropping pattern, crop concentration, intensity, commercialisation, diversification and specialisation', `
Several measures are used to understand the character of farming in an area.
1. Cropping pattern: the proportion of area under different crops at a given time and their seasonal and spatial sequence. It depends on physical conditions, irrigation, markets, policy and tradition. In India, after the Green Revolution the area under millets and pulses fell while wheat–rice, sugarcane, soybean, maize and horticulture expanded.
2. Crop concentration: how much more a crop is concentrated in one unit than in others or the whole area. It is measured by the location quotient (S.S. Bhatia, 1965):
Concentration index = (area of crop "a" in the unit ÷ area of all crops in the unit) ÷ (area of crop "a" in the region ÷ area of all crops in the region).
An index above 1 means concentration above the regional average (jute in West Bengal, tea in Assam, cotton in Vidarbha).
3. Intensity of cropping: how many times the same land is cropped in an agricultural year—
Cropping intensity = (gross cropped area ÷ net sown area) × 100.
One crop a year on all land gives 100 per cent; two crops 200 per cent. India's intensity is about 140–150 per cent; higher in Punjab (about 190 per cent), West Bengal and Haryana, lower in Rajasthan, Maharashtra and hill areas. High intensity comes from irrigation, short-duration HYVs, fertiliser, mechanisation and population pressure.
4. Degree of commercialisation: the share of output grown for sale rather than home use. It is measured by (a) the percentage of cropped area under cash crops; (b) marketed surplus as a percentage of output; (c) use of purchased inputs (fertiliser, seed). High in Punjab, Haryana, Gujarat, Maharashtra and Kerala; low in the north-east, hill and tribal areas (subsistence farming). It raises income but brings market risk and can shrink food-crop area.
5. Crop diversification: the tendency to grow many crops. It spreads risk (if one crop fails, another may not), maintains soil fertility and improves nutrition and employment. Measures—
Bhatia's diversification index = (total percentage area of crops occupying over 10 per cent of cropped area) ÷ (number of such crops). The lower the value, the greater the diversification.
Gibbs–Martin index = 1 − (Σx² ÷ (Σx)²), where x is each crop's area; it ranges from 0 (complete specialisation) towards 1 (high diversification).
Jasbir Singh's method is also used. Punjab–Haryana now need to diversify from wheat–rice towards pulses, maize, vegetables and fruit to save groundwater and soil.
6. Specialisation: the opposite of diversification—an area concentrating on one or a few crops, usually because of market demand and comparative advantage. Examples: tea in Assam and Darjeeling, rubber and spices in Kerala, apples in Kashmir–Himachal, grapes and onions in Nashik, wheat–rice in Punjab. Advantages: economies of scale, expertise, exports; disadvantages: market and natural risk, soil exhaustion, pests and diseases, monoculture.
Conclusion: these measures are linked—irrigation and technology raise intensity, markets raise commercialisation and specialisation, and environmental and economic risks call for diversification. Balanced agricultural planning needs regional analysis of them all.
`);

t(3, 'वॉन थ्यूनेन का कृषि अवस्थिति मॉडल एवं उसके संशोधन', `
परिचय: जर्मन ज़मींदार और अर्थशास्त्री जोहान हाइनरिख वॉन थ्यूनेन (1783–1850) ने उत्तरी जर्मनी के मेक्लेनबर्ग में अपनी ‘टेलो’ जागीर के लगभग 40 वर्षों के लेखा-जोखे के आधार पर 1826 में ‘डेर इसोलियर्टे श्टाट’ (Der isolierte Staat—‘पृथक राज्य’) पुस्तक लिखी। इसमें उन्होंने समझाया कि बाज़ार (नगर) से दूरी के अनुसार भूमि उपयोग कैसे बदलता है। यह स्थानिक अर्थशास्त्र और कृषि भूगोल का पहला अवस्थिति मॉडल है।
मान्यताएँ (पृथक राज्य):
1. एक पृथक राज्य, जिसका बाहरी विश्व से कोई संबंध नहीं; चारों ओर निर्जन वन।
2. केंद्र में एक ही नगर (बाज़ार), जो कृषि उत्पादों का एकमात्र बाज़ार है।
3. समतल, समरूप मैदान—मृदा, जलवायु, उर्वरता सर्वत्र समान; कोई नदी, पर्वत नहीं।
4. परिवहन का एक ही साधन (घोड़ा-गाड़ी), और परिवहन लागत दूरी के सीधे अनुपात में।
5. किसान अधिकतम लाभ चाहते हैं और बाज़ार की माँग के अनुसार उत्पादन बदलते हैं।
6. बाज़ार में प्रत्येक वस्तु की क़ीमत निश्चित।
आर्थिक लगान (Economic Rent / Locational Rent): किसी भूमि से प्राप्त शुद्ध लाभ। थ्यूनेन का सूत्र—
R = E(p − a) − Efk
जहाँ R = प्रति इकाई भूमि आर्थिक लगान, E = प्रति इकाई भूमि उपज, p = बाज़ार में प्रति इकाई मूल्य, a = प्रति इकाई उत्पादन लागत, f = प्रति इकाई उपज प्रति किमी परिवहन लागत, k = बाज़ार से दूरी।
नगर से दूरी बढ़ने पर परिवहन लागत बढ़ती है और आर्थिक लगान घटता है। प्रत्येक फ़सल की ‘लगान ढाल’ (bid-rent curve) अलग होती है—भारी, नाशवान और गहन फ़सलों की ढाल तीखी (नगर के पास अधिक लगान, पर दूर जाते ही तेज़ी से घटता है), जबकि हल्की, टिकाऊ और विस्तृत उपजों की ढाल धीमी। हर स्थान पर वही उपयोग होगा जिसका लगान सबसे अधिक है। इससे नगर के चारों ओर संकेंद्रीय वलय (concentric rings) बनते हैं।
थ्यूनेन के छह वलय:
1. प्रथम वलय—स्वतंत्र खेती (Free Cash Cropping): ताज़ी सब्ज़ियाँ, दूध, फल, फूल—नाशवान और भारी; गहन खेती और नगर की खाद का प्रयोग।
2. द्वितीय वलय—वानिकी: लकड़ी और ईंधन—भारी और अधिक माँग (उस समय ईंधन और भवन निर्माण के लिए); इसलिए नगर के निकट।
3. तृतीय वलय—फ़सल-चक्र प्रणाली (Crop Alternation): गहन अनाज खेती (राई, आलू), बिना परती।
4. चतुर्थ वलय—सुधरी चरागाह-फ़सल प्रणाली (Improved/Convertible Husbandry): अनाज और चराई का चक्र, कुछ परती।
5. पंचम वलय—तीन-खेत प्रणाली (Three-Field System): अनाज, चारा और परती का चक्र—विस्तृत खेती।
6. षष्ठ वलय—पशुपालन (Ranching/Livestock): सबसे दूर—मांस, ऊन, पनीर, मक्खन (जो हल्के और टिकाऊ हैं, या पशु स्वयं चलकर बाज़ार जा सकते हैं)।
इसके बाहर निर्जन वन (‘वाइल्डरनेस’)।
संशोधन (थ्यूनेन द्वारा स्वयं): (1) नौगम्य नदी जोड़ने पर—सस्ते परिवहन के कारण वलय नदी के साथ लंबे होकर ‘पट्टियों’ में बदल जाते हैं; (2) दूसरा छोटा नगर (उप-बाज़ार) जोड़ने पर—उसके चारों ओर छोटे वलय बनते हैं (von Thünen, 1826)।
आधुनिक संशोधन एवं परीक्षण:
• ओ. जोनासन (1925)—यूरोप के महाद्वीपीय पैमाने पर वलय (उत्तर-पश्चिम यूरोप के औद्योगिक केंद्र के चारों ओर)।
• माइकल चिशोम (‘रूरल सेटलमेंट एंड लैंड यूज़’, 1962)—गाँव और खेत के स्तर पर दूरी के साथ गहनता घटने के प्रमाण (भारत, यूरोप)।
• आर.जे. होर्वाथ (1969)—इथियोपिया की राजधानी अदीस अबाबा के चारों ओर यूकेलिप्टस वन की पट्टी (द्वितीय वलय की पुष्टि)।
• रॉबर्ट सिंक्लेयर (1967)—आधुनिक नगरों में ‘उल्टा प्रतिरूप’: नगर के किनारे की भूमि पर भविष्य में नगरीय विस्तार की प्रत्याशा के कारण किसान निवेश नहीं करते, इसलिए नगर के पास विस्तृत/निष्क्रिय भूमि उपयोग और दूर गहन खेती मिलती है।
• भारत में—नगरों के चारों ओर सब्ज़ी, दूध और फूल की पट्टियाँ (दिल्ली, मुंबई, कोलकाता के आसपास) मॉडल की आंशिक पुष्टि करती हैं।
आलोचना: (1) अवास्तविक मान्यताएँ—पूर्णतः समरूप मैदान और पृथक राज्य कहीं नहीं; (2) आधुनिक परिवहन (रेल, ट्रक, शीत-भंडारण, हवाई परिवहन) ने दूरी के महत्व को बहुत घटा दिया है—केन्या से यूरोप तक फूल; (3) अनेक बाज़ार और वैश्विक व्यापार; (4) सरकारी नीतियाँ, सब्सिडी, MSP की उपेक्षा; (5) किसानों का व्यवहार केवल लाभ-आधारित नहीं; (6) वन का द्वितीय वलय आज प्रासंगिक नहीं।
महत्व: फिर भी यह मॉडल यह मूल सिद्धांत स्थापित करता है कि ‘दूरी और परिवहन लागत भूमि उपयोग को प्रभावित करते हैं’। इसका ‘बोली-लगान’ विचार बाद में नगरीय भूमि उपयोग (एलोंसो, 1964) और अवस्थिति सिद्धांतों का आधार बना। इसलिए थ्यूनेन को ‘अवस्थिति सिद्धांत का जनक’ कहा जाता है।
`, 'Von Thünen\'s model of agricultural location and its modifications', `
Introduction: the German landowner and economist Johann Heinrich von Thünen (1783–1850) used about 40 years of accounts from his Tellow estate in Mecklenburg, northern Germany, to write Der isolierte Staat (The Isolated State, 1826). It explained how land use changes with distance from the market (city)—the first location model of spatial economics and agricultural geography.
Assumptions (the isolated state):
1. An isolated state with no links to the outside world, surrounded by uninhabited wilderness.
2. A single city at the centre, the only market for farm produce.
3. A flat, uniform plain—soil, climate and fertility the same everywhere; no rivers or mountains.
4. One means of transport (horse and cart), with transport cost directly proportional to distance.
5. Farmers maximise profit and adjust production to market demand.
6. Fixed market prices for each product.
Economic (locational) rent is the net return from a piece of land. Thünen's formula:
R = E(p − a) − Efk
where R = rent per unit of land, E = yield per unit of land, p = market price per unit, a = production cost per unit, f = transport cost per unit of yield per km, k = distance from market.
As distance grows, transport cost rises and rent falls. Each product has its own bid-rent curve—steep for heavy, perishable and intensive products (high rent near the city, falling fast), gentle for light, durable and extensive ones. Each place gets the use with the highest rent, producing concentric rings around the city.
Thünen's six rings:
1. Free cash cropping: fresh vegetables, milk, fruit, flowers—perishable and heavy; intensive farming using city manure.
2. Forestry: timber and fuel—heavy and in great demand (for fuel and building at the time), so close to the city.
3. Crop alternation: intensive grain farming (rye, potatoes) without fallow.
4. Improved (convertible) husbandry: a rotation of grain and pasture with some fallow.
5. Three-field system: a rotation of grain, fodder and fallow—extensive farming.
6. Ranching/livestock: farthest away—meat, wool, cheese, butter (light, durable, or animals that can walk to market).
Beyond lies the wilderness.
Thünen's own modifications: (1) adding a navigable river—cheap transport stretches the rings into belts along it; (2) adding a second, smaller town—small rings form around it.
Later modifications and tests:
• O. Jonasson (1925): rings at the continental scale of Europe, around the industrial core of north-west Europe.
• Michael Chisholm (Rural Settlement and Land Use, 1962): evidence of falling intensity with distance at village and farm level (India, Europe).
• R.J. Horvath (1969): a eucalyptus-forest belt around Addis Ababa, Ethiopia (confirming the second ring).
• Robert Sinclair (1967): a "reversed pattern" around modern cities—farmers on the urban fringe do not invest because they expect urban expansion, so land near the city is used extensively or idly and farming is more intensive farther away.
• In India, vegetable, dairy and flower belts around Delhi, Mumbai and Kolkata partly confirm the model.
Criticism: (1) unrealistic assumptions—no perfectly uniform plain or isolated state exists; (2) modern transport (rail, trucks, cold storage, air freight) has greatly reduced the importance of distance—flowers fly from Kenya to Europe; (3) many markets and global trade; (4) government policy, subsidies and MSP ignored; (5) farmers do not act on profit alone; (6) a forest ring is no longer relevant.
Significance: the model still establishes the basic principle that distance and transport cost shape land use. Its bid-rent idea later underpinned urban land-use theory (Alonso, 1964) and location theory generally. Thünen is therefore called the "father of location theory".
`);

t(3, 'कृषि प्रदेशों का सीमांकन एवं ह्विटलसी का कृषि प्रदेशों का वर्गीकरण', `
कृषि प्रदेश: कृषि प्रदेश वह क्षेत्र है जिसमें कृषि की विशेषताएँ—फ़सलें और पशुधन, कृषि पद्धतियाँ, गहनता, उत्पादन का उद्देश्य, तकनीक और भूमि उपयोग—लगभग समान हों और जो आसपास के क्षेत्रों से भिन्न हो। कृषि प्रदेश कृषि की प्रादेशिक विविधता को समझने और कृषि नियोजन (जैसे कृषि-जलवायु क्षेत्रीय नियोजन) का आधार हैं।
सीमांकन की विधियाँ:
1. एकल-तत्व विधि: केवल एक मानदंड—जैसे प्रमुख फ़सल (गेहूँ प्रदेश, धान प्रदेश) या जलवायु।
2. बहु-तत्व/संयोजन विधि: शस्य-संयोजन (वीवर, दोई, रफ़ीउल्लाह), फ़सल और पशुधन संयोजन, कृषि दक्षता—कई मानदंडों के संयोजन से।
3. मानचित्र-आरोपण विधि: विभिन्न विशेषताओं के मानचित्रों को एक-दूसरे पर रखकर समान क्षेत्रों की पहचान।
4. सांख्यिकीय विधियाँ: कारक विश्लेषण, समूह (क्लस्टर) विश्लेषण, सूचकांक।
5. कृषि टाइपोलॉजी (IGU आयोग, जर्ज़ी कोस्त्रोविकी, 1964 के बाद): सामाजिक (भू-स्वामित्व, जोत), संगठनात्मक-तकनीकी (श्रम, पूँजी, ऊर्जा, सिंचाई), उत्पादन (गहनता, उत्पादकता, वाणिज्यीकरण) और संरचनात्मक (फ़सल-पशुधन अनुपात) विशेषताओं के आधार पर कृषि के ‘प्रकारों’ का वर्गीकरण।
6. भारत में—रंधावा, एल.डी. स्टैम्प, जसबीर सिंह, सेन गुप्ता और योजना आयोग के 15 कृषि-जलवायु प्रदेश (1988-89) तथा ICAR के 20 कृषि-पारिस्थितिक प्रदेश (NBSS&LUP)।
ह्विटलसी का वर्गीकरण (1936): अमेरिकी भूगोलवेत्ता डेरवेंट ह्विटलसी ने 1936 में ‘एनल्स ऑफ़ द एसोसिएशन ऑफ़ अमेरिकन ज्योग्राफ़र्स’ में ‘मेजर एग्रीकल्चरल रीजन्स ऑफ़ द अर्थ’ प्रकाशित किया। यह विश्व के कृषि प्रदेशों का सबसे प्रसिद्ध और व्यापक रूप से प्रयुक्त वर्गीकरण है।
ह्विटलसी के पाँच आधार (मानदंड):
1. फ़सल और पशुधन का संयोजन।
2. भूमि उपयोग की गहनता (श्रम और पूँजी का प्रति इकाई भूमि निवेश)।
3. उत्पादन का प्रसंस्करण और विपणन (उपभोग के लिए या बाज़ार के लिए—जीविका या व्यापारिक)।
4. मशीनीकरण की मात्रा।
5. कृषि से जुड़े भवनों और संरचनाओं के प्रकार और साहचर्य।
ह्विटलसी के 13 प्रमुख कृषि प्रदेश (प्रकार):
1. चलवासी पशुचारण (Nomadic Herding): सहारा, अरब, मध्य एशिया, मंगोलिया, टुंड्रा (रेनडियर)—ऋतु-प्रवास, भेड़-बकरी, ऊँट, याक।
2. व्यापारिक पशुपालन (Livestock Ranching): अमेरिका के ग्रेट प्लेन्स, अर्जेंटीना के पम्पास, ऑस्ट्रेलिया, दक्षिण अफ़्रीका, न्यूज़ीलैंड—विशाल रैंच, मांस और ऊन का निर्यात।
3. स्थानांतरी कृषि (Shifting Cultivation): अमेज़न, कांगो, दक्षिण-पूर्व एशिया, भारत का पूर्वोत्तर (झूम)—वन काटकर-जलाकर खेती, कुछ वर्षों बाद स्थान बदलना।
4. प्रारंभिक स्थायी कृषि (Rudimentary Sedentary Tillage): उष्णकटिबंधीय क्षेत्रों में स्थायी पर पिछड़ी तकनीक वाली खेती।
5. धान-प्रधान गहन जीविका कृषि: मानसूनी एशिया के घने बसे डेल्टा और मैदान—भारत, बांग्लादेश, चीन का दक्षिणी भाग, दक्षिण-पूर्व एशिया।
6. धान-रहित गहन जीविका कृषि: मानसूनी एशिया के शुष्क भाग—उत्तरी चीन, उत्तर-पश्चिम भारत—गेहूँ, ज्वार, बाजरा, सोयाबीन।
7. व्यापारिक बागानी कृषि: उष्णकटिबंधीय क्षेत्र—चाय, कॉफ़ी, रबड़, गन्ना, केला, कोको।
8. भूमध्यसागरीय कृषि: भूमध्य सागर के तट, कैलिफ़ोर्निया, मध्य चिली, दक्षिण अफ़्रीका का केप क्षेत्र, दक्षिण-पश्चिम ऑस्ट्रेलिया—अंगूर, जैतून, खट्टे फल, गेहूँ; शराब उद्योग।
9. व्यापारिक अनाज कृषि: शीतोष्ण घास के मैदान—प्रेयरी, स्टेपी, पम्पास, ऑस्ट्रेलिया के डाउन्स—विस्तृत, मशीनीकृत गेहूँ की खेती।
10. व्यापारिक पशुधन एवं फ़सल कृषि (मिश्रित कृषि): पश्चिमी यूरोप, अमेरिका की ‘कॉर्न बेल्ट’, अर्जेंटीना—फ़सल और पशुपालन साथ-साथ।
11. जीविका फ़सल एवं पशुधन कृषि: पूर्वी यूरोप, रूस के भाग।
12. व्यापारिक दुग्ध कृषि (Dairy Farming): उत्तर-पश्चिम यूरोप (डेनमार्क, नीदरलैंड, स्विट्ज़रलैंड), अमेरिका-कनाडा का महान झील क्षेत्र, न्यूज़ीलैंड—बड़े नगरों के निकट।
13. विशिष्ट बागवानी (Specialised Horticulture/Market Gardening): बड़े नगरों के आसपास और विशेष जलवायु क्षेत्रों में—सब्ज़ी, फल, फूल (‘ट्रक फ़ार्मिंग’)।
इसके अतिरिक्त—‘कृषि-विहीन क्षेत्र’ (ध्रुवीय, अत्यधिक शुष्क, ऊँचे पर्वत)।
मूल्यांकन: लाभ—विश्व स्तर पर सरल, तार्किक और व्यापक; अनेक मानदंडों का उपयोग; आज भी पाठ्यपुस्तकों का आधार। सीमाएँ—1930 के दशक की स्थिति पर आधारित, अब कई क्षेत्र बदल गए (समाजवादी सामूहिक कृषि का उदय-पतन, हरित क्रांति, नए बागान); मानदंडों का गुणात्मक प्रयोग, सांख्यिकीय नहीं; सीमाएँ स्थूल; समाजवादी (सामूहिक, राजकीय) कृषि को अलग स्थान नहीं।
`, 'Delimitation of agricultural regions and Whittlesey\'s classification', `
An agricultural region is an area with broadly similar farming characteristics—crops and livestock, practices, intensity, purpose of production, technology and land use—that differs from surrounding areas. Agricultural regions help us understand regional diversity in farming and are the basis of agricultural planning (e.g. agro-climatic regional planning).
Methods of delimitation:
1. Single-element method: one criterion—the main crop (wheat region, rice region) or climate.
2. Multiple-element/combination method: crop combination (Weaver, Doi, Rafiullah), crop–livestock combination, agricultural efficiency—several criteria together.
3. Map superimposition: overlaying maps of different features to find uniform areas.
4. Statistical methods: factor analysis, cluster analysis, indices.
5. Agricultural typology (the IGU commission, Jerzy Kostrowicki, after 1964): classifying types of agriculture by social (ownership, holdings), organisational-technical (labour, capital, energy, irrigation), production (intensity, productivity, commercialisation) and structural (crop–livestock ratio) attributes.
6. In India—Randhawa, L.D. Stamp, Jasbir Singh, Sen Gupta, the Planning Commission's 15 agro-climatic regions (1988-89) and ICAR's 20 agro-ecological regions (NBSS&LUP).
Whittlesey's classification (1936): the American geographer Derwent Whittlesey published "Major Agricultural Regions of the Earth" in the Annals of the Association of American Geographers in 1936. It is the best-known and most widely used classification of world agricultural regions.
His five criteria:
1. The combination of crops and livestock.
2. The intensity of land use (labour and capital applied per unit of land).
3. The processing and marketing of produce (for home use or for market—subsistence or commercial).
4. The degree of mechanisation.
5. The types and associations of buildings and structures connected with farming.
His 13 major agricultural types:
1. Nomadic herding: the Sahara, Arabia, Central Asia, Mongolia, the tundra (reindeer)—seasonal movement with sheep, goats, camels, yaks.
2. Livestock ranching: the US Great Plains, the Argentine Pampas, Australia, South Africa, New Zealand—huge ranches exporting meat and wool.
3. Shifting cultivation: the Amazon, Congo, South-East Asia, north-east India (jhum)—slash-and-burn farming, moving after a few years.
4. Rudimentary sedentary tillage: settled but technologically backward farming in the tropics.
5. Intensive subsistence tillage with rice dominant: the densely settled deltas and plains of monsoon Asia—India, Bangladesh, southern China, South-East Asia.
6. Intensive subsistence tillage without paddy rice: the drier parts of monsoon Asia—northern China, north-west India—wheat, sorghum, millet, soybean.
7. Commercial plantation: the tropics—tea, coffee, rubber, sugarcane, bananas, cocoa.
8. Mediterranean agriculture: Mediterranean coasts, California, central Chile, the Cape region of South Africa, south-west Australia—grapes, olives, citrus, wheat; wine-making.
9. Commercial grain farming: temperate grasslands—prairies, steppes, pampas, Australian downs—extensive, mechanised wheat farming.
10. Commercial livestock and crop farming (mixed farming): western Europe, the US Corn Belt, Argentina—crops and livestock together.
11. Subsistence crop and livestock farming: eastern Europe, parts of Russia.
12. Commercial dairy farming: north-west Europe (Denmark, the Netherlands, Switzerland), the Great Lakes region of the USA–Canada, New Zealand—near large cities.
13. Specialised horticulture (market gardening): around big cities and in special climates—vegetables, fruit, flowers ("truck farming").
In addition, areas with little or no agriculture (polar, very dry, high mountains).
Assessment: merits—simple, logical and comprehensive at world scale; uses several criteria; still the basis of textbooks. Limits—based on conditions of the 1930s, and many areas have since changed (the rise and fall of socialist collective farming, the Green Revolution, new plantations); criteria applied qualitatively, not statistically; boundaries are broad; no separate place for socialist (collective, state) farming.
`);

t(4, 'भारत में कृषि उत्पादकता का प्रादेशिक प्रतिरूप', `
कृषि उत्पादकता का अर्थ है प्रति इकाई भूमि (प्रति हेक्टेयर) या प्रति कृषि श्रमिक कृषि उत्पादन की मात्रा या मूल्य। भारत में कृषि उत्पादकता में भारी प्रादेशिक असमानता है—कुछ क्षेत्र विश्व स्तर के निकट उपज देते हैं, जबकि कई क्षेत्रों में उपज राष्ट्रीय औसत से बहुत कम है। इस असमानता को मोहम्मद शफ़ी, जसबीर सिंह, एस.एस. भाटिया जैसे भूगोलवेत्ताओं ने ज़िला-स्तर के सूचकांकों से मानचित्रित किया है।
उत्पादकता के आधार पर प्रदेश:
1. अति उच्च एवं उच्च उत्पादकता वाले प्रदेश:
• पंजाब, हरियाणा और पश्चिमी उत्तर प्रदेश: देश में गेहूँ और धान की सबसे अधिक प्रति हेक्टेयर उपज; ‘भारत का अन्न भंडार’। कारण—नहर और नलकूप सिंचाई (98 प्रतिशत से अधिक सिंचित क्षेत्र—पंजाब), हरित क्रांति की HYV किस्में, उर्वरक का अधिक उपयोग, मशीनीकरण, चकबंदी, बड़ी जोतें, ग्रामीण विद्युतीकरण, कृषि विश्वविद्यालय (लुधियाना, पंतनगर), MSP पर सरकारी ख़रीद और उद्यमी किसान।
• तटीय आंध्र प्रदेश (गोदावरी-कृष्णा डेल्टा) और तमिलनाडु का कावेरी डेल्टा (‘दक्षिण भारत का धान का कटोरा’): उपजाऊ जलोढ़, नहर सिंचाई, धान की उच्च उपज।
• केरल और कर्नाटक के बागानी क्षेत्र, महाराष्ट्र के गन्ना-अंगूर क्षेत्र (नासिक, कोल्हापुर)—मूल्य के आधार पर उच्च उत्पादकता।
2. मध्यम उत्पादकता वाले प्रदेश: मध्य और पूर्वी उत्तर प्रदेश, बिहार के कुछ भाग, गुजरात, महाराष्ट्र का पश्चिमी भाग, कर्नाटक, तेलंगाना, पश्चिम बंगाल—सिंचाई आंशिक, छोटी जोतें, मिश्रित तकनीक। पश्चिम बंगाल में धान की तीन फ़सलें (आउस, अमन, बोरो) से कुल उत्पादन अधिक पर प्रति हेक्टेयर उपज मध्यम।
3. निम्न उत्पादकता वाले प्रदेश:
• शुष्क और अर्ध-शुष्क क्षेत्र: पश्चिमी राजस्थान, गुजरात का कच्छ, महाराष्ट्र का मराठवाड़ा और विदर्भ के भाग, कर्नाटक का आंतरिक भाग—कम और अनिश्चित वर्षा, वर्षा-आधारित खेती, बार-बार सूखा।
• पूर्वी पठारी क्षेत्र: झारखंड, छत्तीसगढ़, ओडिशा का आंतरिक भाग, मध्य प्रदेश के भाग—पथरीली, कम उपजाऊ लाल-लैटेराइट मृदा, सिंचाई की कमी, जनजातीय क्षेत्र, कम निवेश, एकफ़सली धान।
• पूर्वी भारत के बाढ़-प्रवण क्षेत्र: उत्तरी बिहार, असम—बार-बार बाढ़ से फ़सल-हानि।
• पर्वतीय क्षेत्र: उत्तराखंड, हिमाचल, पूर्वोत्तर के पहाड़—सीढ़ीदार छोटे खेत, कम सिंचाई, मृदा अपरदन, झूम कृषि, पलायन। यद्यपि बागवानी (सेब, फल, सब्ज़ी) से मूल्य-उत्पादकता बढ़ रही है।
प्रादेशिक असमानता के कारण:
1. भौतिक: वर्षा की मात्रा और विश्वसनीयता, मृदा की उर्वरता, धरातल, बाढ़-सूखा।
2. तकनीकी: सिंचाई का स्तर (सबसे निर्णायक कारक—सिंचित क्षेत्र में उपज लगभग दोगुनी), HYV बीज, उर्वरक, मशीनीकरण।
3. संस्थागत: भूमि सुधार और चकबंदी की सफलता, जोत का आकार, काश्तकारी, ऋण और बीमा।
4. आधारभूत संरचना: सड़क, बिजली, मंडियाँ, भंडारण, अनुसंधान और विस्तार सेवाएँ।
5. सरकारी नीतियाँ: हरित क्रांति का प्रारंभ में केवल कुछ क्षेत्रों और फ़सलों (गेहूँ) पर केंद्रित होना; MSP और ख़रीद का लाभ कुछ राज्यों तक सीमित।
6. सामाजिक: शिक्षा, किसानों की जोखिम उठाने की क्षमता, पलायन।
परिणाम: प्रादेशिक आय असमानता, ग्रामीण ग़रीबी का पूर्वी और मध्य भारत में संकेंद्रण, पिछड़े क्षेत्रों से उन्नत क्षेत्रों की ओर श्रमिक प्रवास (बिहार से पंजाब)।
उत्पादकता बढ़ाने और असमानता घटाने के उपाय: ‘पूर्वी भारत में हरित क्रांति लाना’ (BGREI, 2010-11); शुष्क क्षेत्र कृषि और जल संरक्षण (जलागम विकास); राष्ट्रीय खाद्य सुरक्षा मिशन (2007); प्रधानमंत्री कृषि सिंचाई योजना; वर्षा-आधारित क्षेत्र विकास; मोटे अनाज (श्री अन्न) को बढ़ावा; पर्वतीय क्षेत्रों में बागवानी, जैविक खेती और मूल्य-संवर्धन; कृषि-जलवायु क्षेत्रीय नियोजन; और कृषि में डिजिटल तकनीक। साथ ही, उच्च उत्पादकता वाले पंजाब-हरियाणा में भूजल और मृदा स्वास्थ्य की रक्षा के लिए फ़सल विविधीकरण आवश्यक है।
`, 'Regional pattern of agricultural productivity in India', `
Agricultural productivity is the quantity or value of farm output per unit of land (per hectare) or per farm worker. India shows sharp regional inequality: some areas approach world-class yields while many fall far below the national average. Geographers such as Mohammad Shafi, Jasbir Singh and S.S. Bhatia have mapped this with district-level indices.
Regions by productivity:
1. Very high and high productivity:
• Punjab, Haryana and western Uttar Pradesh: the highest wheat and rice yields—"India's granary". Reasons: canal and tube-well irrigation (over 98 per cent of Punjab irrigated), Green Revolution HYVs, heavy fertiliser use, mechanisation, consolidation, larger holdings, rural electrification, agricultural universities (Ludhiana, Pantnagar), procurement at MSP and enterprising farmers.
• Coastal Andhra Pradesh (the Godavari–Krishna delta) and Tamil Nadu's Kaveri delta ("rice bowl of south India"): fertile alluvium, canal irrigation, high rice yields.
• The plantation areas of Kerala and Karnataka and the sugarcane–grape areas of Maharashtra (Nashik, Kolhapur)—high productivity by value.
2. Medium productivity: central and eastern Uttar Pradesh, parts of Bihar, Gujarat, western Maharashtra, Karnataka, Telangana and West Bengal—partial irrigation, small holdings, mixed technology. West Bengal's three rice crops (aus, aman, boro) give high total output but medium yields per hectare.
3. Low productivity:
• Arid and semi-arid areas: western Rajasthan, Kutch, parts of Marathwada and Vidarbha, interior Karnataka—low, uncertain rainfall, rain-fed farming, frequent droughts.
• The eastern plateau: Jharkhand, Chhattisgarh, interior Odisha, parts of Madhya Pradesh—stony, infertile red and laterite soils, little irrigation, tribal areas, low investment, single-crop rice.
• Flood-prone eastern India: north Bihar, Assam—repeated crop losses from floods.
• Hill areas: Uttarakhand, Himachal, the north-eastern hills—small terraced fields, little irrigation, soil erosion, shifting cultivation, out-migration—though horticulture (apples, fruit, vegetables) is raising value productivity.
Causes of disparity:
1. Physical: amount and reliability of rain, soil fertility, relief, floods and drought.
2. Technological: level of irrigation (the most decisive factor—irrigated yields are roughly double), HYV seed, fertiliser, mechanisation.
3. Institutional: success of land reform and consolidation, holding size, tenancy, credit and insurance.
4. Infrastructure: roads, power, markets, storage, research and extension.
5. Policy: the Green Revolution at first concentrated on a few areas and crops (wheat); MSP and procurement benefited a few states.
6. Social: education, farmers' capacity to take risk, migration.
Consequences: regional income inequality, rural poverty concentrated in eastern and central India, and labour migration from backward to advanced areas (Bihar to Punjab).
Remedies: Bringing Green Revolution to Eastern India (BGREI, 2010-11); dry-land farming and water conservation (watershed development); the National Food Security Mission (2007); PMKSY; rain-fed area development; promotion of millets (Shree Anna); horticulture, organic farming and value addition in hill areas; agro-climatic regional planning; and digital technology in farming. At the same time high-productivity Punjab–Haryana need crop diversification to protect groundwater and soil health.
`);

t(4, 'हरित क्रांति एवं श्वेत क्रांति', `
हरित क्रांति (Green Revolution)
अर्थ: 1960 के दशक के मध्य से भारत सहित अनेक विकासशील देशों में अधिक उपज देने वाली (HYV) बीज किस्मों, रासायनिक उर्वरकों, सिंचाई, कीटनाशकों और मशीनों के संयुक्त प्रयोग से खाद्यान्न उत्पादन में हुई तीव्र वृद्धि को ‘हरित क्रांति’ कहा जाता है। यह शब्द अमेरिकी अधिकारी विलियम गौड ने 1968 में दिया। इसके जनक अमेरिकी वैज्ञानिक नॉर्मन बोरलॉग (मेक्सिको में बौनी गेहूँ किस्में विकसित कीं; 1970 का नोबेल शांति पुरस्कार) माने जाते हैं। भारत में इसके प्रमुख सूत्रधार कृषि वैज्ञानिक डॉ. एम.एस. स्वामीनाथन और तत्कालीन कृषि मंत्री सी. सुब्रमण्यम थे।
पृष्ठभूमि: 1960 के दशक में भारत खाद्यान्न की भारी कमी से जूझ रहा था; 1965–66 के सूखे और अमेरिका से PL-480 के अंतर्गत गेहूँ आयात (‘शिप टू माउथ’ स्थिति) ने आत्मनिर्भरता की आवश्यकता को स्पष्ट किया।
घटक (पैकेज प्रौद्योगिकी): (1) HYV बीज—मेक्सिकन बौना गेहूँ (लर्मा रोजो, सोनोरा-64; भारत में कल्याण सोना, सोनालिका) और धान (IR-8—अंतरराष्ट्रीय चावल अनुसंधान संस्थान, फ़िलीपींस); (2) सुनिश्चित सिंचाई—नलकूप, नहरें; (3) रासायनिक उर्वरक; (4) कीटनाशक; (5) मशीनीकरण—ट्रैक्टर, थ्रेशर; (6) संस्थागत सहायता—ऋण, न्यूनतम समर्थन मूल्य (कृषि मूल्य आयोग, 1965), भारतीय खाद्य निगम (1965), कृषि विश्वविद्यालय, सघन कृषि ज़िला कार्यक्रम (IADP, 1960-61) और HYV कार्यक्रम (1966-67)।
क्षेत्र: मुख्यतः पंजाब, हरियाणा, पश्चिमी उत्तर प्रदेश; बाद में तटीय आंध्र प्रदेश, तमिलनाडु।
सकारात्मक प्रभाव: (1) खाद्यान्न उत्पादन में भारी वृद्धि—गेहूँ का उत्पादन 1965-66 के लगभग 1 करोड़ टन से तीन दशकों में कई गुना; भारत आत्मनिर्भर और बाद में निर्यातक बना; (2) अकाल का अंत, खाद्य सुरक्षा; (3) किसानों की आय और ग्रामीण समृद्धि (पंजाब-हरियाणा); (4) कृषि से जुड़े उद्योगों (उर्वरक, ट्रैक्टर) का विकास; (5) रोज़गार और ग्रामीण आधारभूत संरचना।
नकारात्मक प्रभाव: (1) प्रादेशिक असमानता—सिंचित क्षेत्र ही लाभान्वित, पूर्वी और शुष्क भारत पीछे; (2) फ़सल असमानता—गेहूँ को अधिक, धान को बाद में, दलहन-तिलहन-मोटे अनाज की उपेक्षा; (3) सामाजिक असमानता—बड़े किसान अधिक लाभान्वित; (4) पर्यावरणीय हानि—भूजल का तीव्र गिरना, मृदा लवणता और जलभराव, मृदा उर्वरता और जैविक पदार्थ में कमी, रसायनों से जल-मृदा प्रदूषण, कैंसर जैसे स्वास्थ्य प्रभाव (पंजाब का मालवा क्षेत्र), जैव-विविधता और पारंपरिक बीजों का ह्रास, पराली जलाने से वायु प्रदूषण; (5) ऊर्जा और लागत पर निर्भरता।
आगे: ‘सदाबहार क्रांति’ (एम.एस. स्वामीनाथन)—उत्पादकता के साथ पारिस्थितिक स्थिरता; ‘द्वितीय हरित क्रांति’—पूर्वी भारत, शुष्क क्षेत्र, जलवायु-अनुकूल कृषि।
श्वेत क्रांति (White Revolution)
अर्थ: भारत में दूध उत्पादन में हुई तीव्र वृद्धि को ‘श्वेत क्रांति’ कहा जाता है। इसका आधार ‘ऑपरेशन फ़्लड’ कार्यक्रम था, जिसे राष्ट्रीय डेयरी विकास बोर्ड (NDDB, स्थापना 1965, आणंद—गुजरात) ने 1970 में प्रारंभ किया। इसके सूत्रधार डॉ. वर्गीज़ कुरियन (‘श्वेत क्रांति के जनक’; जन्मदिन 26 नवंबर—राष्ट्रीय दुग्ध दिवस) थे।
‘आणंद पैटर्न’ (अमूल): 1946 में खेड़ा ज़िला सहकारी दुग्ध उत्पादक संघ (अमूल) की स्थापना; त्रिस्तरीय सहकारी ढाँचा—गाँव स्तर पर प्राथमिक दुग्ध सहकारी समिति, ज़िला स्तर पर दुग्ध संघ, राज्य स्तर पर विपणन महासंघ। किसान स्वयं मालिक; बिचौलियों का अंत; उचित मूल्य और नियमित भुगतान।
ऑपरेशन फ़्लड के चरण: प्रथम (1970–1980)—यूरोपीय आर्थिक समुदाय से दान में मिले दूध पाउडर और बटर ऑयल की बिक्री से वित्त; चार महानगरों (दिल्ली, मुंबई, कोलकाता, चेन्नई) को 18 ‘मिल्कशेड’ से जोड़ना। द्वितीय (1981–1985)—136 मिल्कशेड, ‘राष्ट्रीय दुग्ध ग्रिड’। तृतीय (1985–1996)—सहकारी समितियों का विस्तार, पशु-स्वास्थ्य, कृत्रिम गर्भाधान, चारा विकास।
परिणाम: भारत 1998 से विश्व का सबसे बड़ा दूध उत्पादक; आज विश्व उत्पादन का लगभग 24 प्रतिशत; प्रति व्यक्ति दूध उपलब्धता 1970 के लगभग 110 ग्राम/दिन से बढ़कर 450 ग्राम/दिन से अधिक; करोड़ों छोटे, सीमांत और भूमिहीन किसानों तथा महिलाओं को आय; ग्रामीण ग़रीबी में कमी; डेयरी उद्योग का विकास।
समस्याएँ: प्रति पशु कम उत्पादकता, चारे की कमी, पशु रोग, देशी नस्लों का ह्रास (संकरण के कारण), दूध में मिलावट, प्रादेशिक असमानता (गुजरात, पंजाब, उत्तर प्रदेश, राजस्थान में अधिक)। राष्ट्रीय गोकुल मिशन और राष्ट्रीय डेयरी योजना इनके समाधान हेतु।
अन्य कृषि क्रांतियाँ: नीली (मत्स्य), पीली (तिलहन—तिलहन प्रौद्योगिकी मिशन, 1986), गुलाबी (मांस-झींगा), सुनहरी (बागवानी-शहद), रजत (अंडा), भूरी (उर्वरक/कोको), गोल (आलू), लाल (टमाटर/मांस)।
`, 'Green Revolution and White Revolution', `
Green Revolution
Meaning: the rapid rise in foodgrain output in India and many developing countries from the mid-1960s through the combined use of high-yielding varieties (HYV), chemical fertilisers, irrigation, pesticides and machines. The term was coined by the American official William Gaud in 1968. Its father is considered to be the American scientist Norman Borlaug (who bred dwarf wheats in Mexico; Nobel Peace Prize 1970). In India its key architects were the scientist Dr M.S. Swaminathan and the then Agriculture Minister C. Subramaniam.
Background: in the 1960s India faced severe food shortages; the droughts of 1965–66 and wheat imports from the USA under PL-480 (a "ship-to-mouth" situation) showed the need for self-reliance.
Components (package technology): (1) HYV seeds—Mexican dwarf wheats (Lerma Rojo, Sonora-64; in India Kalyan Sona, Sonalika) and rice (IR-8 from IRRI, the Philippines); (2) assured irrigation—tube-wells, canals; (3) chemical fertilisers; (4) pesticides; (5) mechanisation—tractors, threshers; (6) institutional support—credit, minimum support prices (Agricultural Prices Commission, 1965), the Food Corporation of India (1965), agricultural universities, the Intensive Agricultural District Programme (IADP, 1960-61) and the HYV Programme (1966-67).
Areas: mainly Punjab, Haryana and western Uttar Pradesh; later coastal Andhra Pradesh and Tamil Nadu.
Positive effects: (1) a huge rise in foodgrain output—wheat rose many times over from about 10 million tonnes in 1965-66 within three decades; India became self-sufficient and later an exporter; (2) an end to famine and greater food security; (3) higher farm incomes and rural prosperity (Punjab–Haryana); (4) growth of farm-linked industries (fertilisers, tractors); (5) employment and rural infrastructure.
Negative effects: (1) regional inequality—only irrigated areas gained; eastern and dry India lagged; (2) crop inequality—wheat gained most, rice later, while pulses, oilseeds and millets were neglected; (3) social inequality—large farmers gained more; (4) environmental damage—rapidly falling groundwater, salinity and waterlogging, loss of soil fertility and organic matter, chemical pollution of water and soil, health effects such as cancer (Malwa region of Punjab), loss of biodiversity and traditional seeds, and air pollution from stubble burning; (5) dependence on energy and costly inputs.
Way forward: the "Evergreen Revolution" (M.S. Swaminathan)—productivity with ecological sustainability; a "second Green Revolution" for eastern India, dry lands and climate-resilient farming.
White Revolution
Meaning: the rapid rise in India's milk production. Its basis was Operation Flood, launched in 1970 by the National Dairy Development Board (NDDB, founded 1965, Anand—Gujarat). Its architect was Dr Verghese Kurien ("father of the White Revolution"; his birthday, 26 November, is National Milk Day).
The Anand pattern (Amul): the Kaira District Cooperative Milk Producers' Union (Amul) was founded in 1946. A three-tier cooperative structure—a primary dairy cooperative society in each village, a milk union at district level and a marketing federation at state level. Farmers are the owners; middlemen are removed; prices are fair and payments regular.
Phases of Operation Flood: Phase I (1970–1980)—financed by selling milk powder and butter oil donated by the European Economic Community; linked 18 milksheds to four metros (Delhi, Mumbai, Kolkata, Chennai). Phase II (1981–1985)—136 milksheds and a National Milk Grid. Phase III (1985–1996)—expansion of cooperatives, animal health, artificial insemination and fodder development.
Results: India has been the world's largest milk producer since 1998, now about 24 per cent of world output; per capita milk availability rose from about 110 g/day in 1970 to over 450 g/day; income for millions of small, marginal and landless farmers and women; less rural poverty; growth of the dairy industry.
Problems: low yield per animal, fodder shortage, animal diseases, decline of indigenous breeds (through cross-breeding), adulteration and regional imbalance (more in Gujarat, Punjab, Uttar Pradesh, Rajasthan). The Rashtriya Gokul Mission and the National Dairy Plan address these.
Other farm "revolutions": blue (fish), yellow (oilseeds—Technology Mission on Oilseeds, 1986), pink (meat/prawns), golden (horticulture/honey), silver (eggs), brown (fertiliser/cocoa), round (potato), red (tomato/meat).
`);

t(4, 'खाद्य-अभाव एवं खाद्य-अधिशेष क्षेत्र', `
खाद्य सुरक्षा की संकल्पना: खाद्य और कृषि संगठन (FAO, 1996 विश्व खाद्य शिखर सम्मेलन) के अनुसार खाद्य सुरक्षा तब होती है ‘जब सभी लोगों को, हर समय, सक्रिय और स्वस्थ जीवन के लिए पर्याप्त, सुरक्षित और पौष्टिक भोजन तक भौतिक और आर्थिक पहुँच हो।’ इसके चार आयाम हैं—उपलब्धता (उत्पादन), पहुँच (क्रय-शक्ति और वितरण), उपयोग (पोषण, स्वच्छ जल, स्वास्थ्य) और स्थिरता (समय के साथ)।
खाद्य-अधिशेष और खाद्य-अभाव क्षेत्र: जिन क्षेत्रों में खाद्यान्न का उत्पादन वहाँ की जनसंख्या की आवश्यकता (उपभोग) से अधिक होता है, उन्हें ‘खाद्य-अधिशेष क्षेत्र’ और जहाँ उत्पादन आवश्यकता से कम होता है, उन्हें ‘खाद्य-अभाव क्षेत्र’ कहते हैं। इनका निर्धारण प्रति व्यक्ति खाद्यान्न उत्पादन, कैलोरी उत्पादन बनाम कैलोरी आवश्यकता (जसबीर सिंह की ‘वहन क्षमता’ विधि), तथा केंद्रीय पूल में योगदान बनाम आवंटन के आधार पर किया जाता है।
भारत में खाद्य-अधिशेष क्षेत्र:
• पंजाब और हरियाणा: केंद्रीय पूल में गेहूँ और धान का सबसे बड़ा योगदान; उच्च उत्पादकता और अपेक्षाकृत कम जनसंख्या दबाव (उपभोग की तुलना में)।
• मध्य प्रदेश (गेहूँ—हाल के वर्षों में बड़ा योगदानकर्ता), पश्चिमी उत्तर प्रदेश, आंध्र प्रदेश और तेलंगाना (धान), छत्तीसगढ़ (धान—‘धान का कटोरा’), ओडिशा का तटीय भाग, राजस्थान के सिंचित क्षेत्र (गंगानगर)।
• कारण: सिंचाई, हरित क्रांति तकनीक, MSP पर सुनिश्चित सरकारी ख़रीद, समतल उपजाऊ भूमि।
भारत में खाद्य-अभाव क्षेत्र:
• केरल: नकदी और बागानी फ़सलों (नारियल, रबड़, मसाले) पर अधिक ज़ोर, घनी जनसंख्या, सीमित धान क्षेत्र—खाद्यान्न के लिए अन्य राज्यों पर निर्भर।
• पूर्वोत्तर के पर्वतीय राज्य (नागालैंड, मिज़ोरम, अरुणाचल, मेघालय), जम्मू-कश्मीर, लद्दाख, हिमाचल और उत्तराखंड के पर्वतीय ज़िले—कम कृषि योग्य भूमि, कठिन धरातल, झूम कृषि।
• महाराष्ट्र, गुजरात और कर्नाटक के शुष्क भाग, राजस्थान का मरुस्थलीय भाग—कम और अनिश्चित वर्षा।
• झारखंड, बिहार के कुछ भाग, ओडिशा का आंतरिक भाग—कम उत्पादकता और अधिक जनसंख्या।
• बड़े महानगर और औद्योगिक-नगरीय क्षेत्र (मुंबई, दिल्ली, कोलकाता, चेन्नई)—उत्पादन लगभग शून्य, उपभोग अत्यधिक।
संतुलन की व्यवस्था—सार्वजनिक वितरण प्रणाली (PDS): अधिशेष क्षेत्रों से अभाव क्षेत्रों तक खाद्यान्न पहुँचाने के लिए—
• भारतीय खाद्य निगम (FCI, 1965): MSP पर ख़रीद, भंडारण (बफ़र स्टॉक), परिवहन।
• सार्वजनिक वितरण प्रणाली (1960 के दशक से), लक्षित PDS (1997), अंत्योदय अन्न योजना (2000)।
• राष्ट्रीय खाद्य सुरक्षा अधिनियम (2013): ग्रामीण जनसंख्या के 75 प्रतिशत और नगरीय के 50 प्रतिशत तक को सस्ता अनाज (प्रति व्यक्ति प्रति माह 5 किलो)।
• प्रधानमंत्री गरीब कल्याण अन्न योजना (2020 से; अब मुफ़्त अनाज), ‘एक राष्ट्र एक राशन कार्ड’ (प्रवासियों के लिए), मध्याह्न भोजन (पीएम पोषण), समेकित बाल विकास सेवा (ICDS)।
• विकेंद्रीकृत ख़रीद (DCP)—राज्य स्वयं ख़रीद और वितरण करते हैं।
समस्याएँ: (1) अधिशेष राज्यों में गेहूँ-धान का अति-उत्पादन और गोदामों में अनाज की बर्बादी, जबकि अभाव क्षेत्रों में कुपोषण; (2) खाद्यान्न का भारी परिवहन व्यय; (3) PDS में रिसाव और भ्रष्टाचार; (4) पोषण सुरक्षा—दालें, तिलहन, फल-सब्ज़ी, प्रोटीन की कमी (‘छिपी भूख’); (5) जलवायु परिवर्तन और भूजल ह्रास से अधिशेष क्षेत्रों का भविष्य संकट में; (6) वैश्विक भूख सूचकांक में भारत की निम्न स्थिति, बच्चों में बौनापन और कम वज़न।
समाधान: अभाव क्षेत्रों में स्थानीय उत्पादन बढ़ाना (पूर्वी भारत की हरित क्रांति, शुष्क कृषि, मोटे अनाज), फ़सल विविधीकरण, भंडारण क्षमता का विकास, PDS का डिजिटलीकरण, पोषण-संवर्धित (फ़ोर्टिफ़ाइड) चावल, और राष्ट्रीय पोषण मिशन (पोषण अभियान, 2018)। ‘खाद्य सुरक्षा’ से आगे ‘पोषण सुरक्षा’ का लक्ष्य आवश्यक है।
`, 'Food-deficit and food-surplus regions', `
Food security: according to the FAO (World Food Summit, 1996), food security exists "when all people, at all times, have physical and economic access to sufficient, safe and nutritious food to meet their dietary needs for an active and healthy life". It has four dimensions—availability (production), access (purchasing power and distribution), utilisation (nutrition, clean water, health) and stability (over time).
Surplus and deficit regions: areas producing more foodgrain than their population needs are food-surplus regions; those producing less are food-deficit regions. They are identified by per capita foodgrain output, calorie production against calorie need (Jasbir Singh's carrying-capacity method), and contribution to versus allocation from the central pool.
Food-surplus regions in India:
• Punjab and Haryana: the largest contributors of wheat and rice to the central pool; high productivity and relatively low consumption pressure.
• Madhya Pradesh (wheat—a major recent contributor), western Uttar Pradesh, Andhra Pradesh and Telangana (rice), Chhattisgarh (rice—the "rice bowl"), coastal Odisha and irrigated Rajasthan (Ganganagar).
• Reasons: irrigation, Green Revolution technology, assured procurement at MSP, flat fertile land.
Food-deficit regions in India:
• Kerala: emphasis on cash and plantation crops (coconut, rubber, spices), dense population and little rice land—dependent on other states for grain.
• The north-eastern hill states (Nagaland, Mizoram, Arunachal, Meghalaya), Jammu and Kashmir, Ladakh and the hill districts of Himachal and Uttarakhand—little cultivable land, rugged terrain, shifting cultivation.
• The dry parts of Maharashtra, Gujarat and Karnataka and the Rajasthan desert—low, uncertain rainfall.
• Jharkhand, parts of Bihar and interior Odisha—low productivity and dense population.
• Large metropolitan and urban-industrial areas (Mumbai, Delhi, Kolkata, Chennai)—almost no production, very high consumption.
Balancing mechanism—the Public Distribution System, moving grain from surplus to deficit areas:
• Food Corporation of India (FCI, 1965): procurement at MSP, storage (buffer stocks) and transport.
• PDS (from the 1960s), Targeted PDS (1997), Antyodaya Anna Yojana (2000).
• National Food Security Act (2013): subsidised grain (5 kg per person per month) for up to 75 per cent of the rural and 50 per cent of the urban population.
• PM Garib Kalyan Anna Yojana (from 2020; now free grain), One Nation One Ration Card (for migrants), mid-day meals (PM POSHAN) and the Integrated Child Development Services (ICDS).
• Decentralised procurement (DCP)—states procure and distribute themselves.
Problems: (1) over-production of wheat and rice in surplus states and grain rotting in godowns while malnutrition persists in deficit areas; (2) heavy cost of moving grain; (3) leakage and corruption in the PDS; (4) nutritional insecurity—shortage of pulses, oilseeds, fruit, vegetables and protein ("hidden hunger"); (5) climate change and groundwater depletion threaten the surplus regions; (6) India's low rank on the Global Hunger Index, with child stunting and underweight.
Solutions: raise local output in deficit areas (Green Revolution in eastern India, dry farming, millets), crop diversification, more storage, digitised PDS, fortified rice and the National Nutrition Mission (POSHAN Abhiyaan, 2018). The goal must move beyond food security to nutrition security.
`);

t(4, 'विश्व कृषि प्रतिरूप: जीविका कृषि, व्यापारिक कृषि एवं बागानी कृषि', `
विश्व में कृषि के प्रकारों का वितरण जलवायु, मृदा, जनसंख्या घनत्व, तकनीक, पूँजी, बाज़ार और ऐतिहासिक-राजनीतिक कारकों से निर्धारित होता है। उत्पादन के उद्देश्य के आधार पर कृषि को मुख्यतः दो वर्गों में बाँटा जाता है—जीविका (निर्वाह) कृषि, जिसमें उत्पादन मुख्यतः किसान परिवार के उपभोग के लिए होता है, और व्यापारिक कृषि, जिसमें उत्पादन बाज़ार में बिक्री के लिए होता है।
1. जीविका कृषि (Subsistence Agriculture):
(क) आदिम जीविका कृषि—स्थानांतरी कृषि (Shifting Cultivation): उष्णकटिबंधीय वर्षा वन क्षेत्रों में वन के एक भाग को काटकर और जलाकर (‘स्लैश एंड बर्न’) खेती की जाती है; राख उर्वरक का काम करती है। 2–3 वर्षों में मृदा की उर्वरता घटने पर किसान नए स्थान पर चला जाता है। फ़सलें—मक्का, कसावा (टैपिओका), रतालू, धान, बाजरा। औज़ार सरल (कुदाल, डंडा)। स्थानीय नाम—भारत के पूर्वोत्तर में ‘झूम’, मध्य भारत में ‘बेवर’/‘दहिया’, आंध्र-ओडिशा में ‘पोडु’, इंडोनेशिया-मलेशिया में ‘लदांग’, मेक्सिको-मध्य अमेरिका में ‘मिल्पा’, ब्राज़ील में ‘रोका’, वेनेज़ुएला में ‘कोनुको’, श्रीलंका में ‘चेना’, वियतनाम में ‘रे’, अफ़्रीका में ‘मसोले’। समस्याएँ—वनोन्मूलन, मृदा अपरदन; झूम चक्र छोटा होने (जनसंख्या वृद्धि से) के कारण भूमि का क्षरण। इसे ‘रोटेशनल बुश फ़ैलो’ कृषि भी कहा जाता है।
(ख) चलवासी पशुचारण: सहारा, अरब, मध्य एशिया, मंगोलिया, पूर्वी अफ़्रीका (मसाई), टुंड्रा (सामी, रेनडियर)—जल और चारे की खोज में पशुओं के साथ प्रवास; ऋतु-प्रवास (ट्रांसह्यूमन्स—हिमालय के गद्दी, बकरवाल, गुज्जर)। संख्या घट रही है।
(ग) गहन जीविका कृषि: मानसूनी एशिया के घने बसे क्षेत्र—भारत, बांग्लादेश, चीन, जापान (पहले), इंडोनेशिया, वियतनाम। छोटे खेत, अत्यधिक मानव श्रम, खाद और सिंचाई का प्रयोग, एक वर्ष में दो-तीन फ़सलें, प्रति हेक्टेयर उत्पादन अधिक पर प्रति श्रमिक उत्पादन कम। दो प्रकार—धान-प्रधान (आर्द्र क्षेत्र, डेल्टा) और धान-रहित (गेहूँ, ज्वार, सोयाबीन—उत्तरी चीन, उत्तर-पश्चिम भारत, मंचूरिया)।
2. व्यापारिक कृषि (Commercial Agriculture):
(क) व्यापारिक अनाज कृषि: शीतोष्ण घास के मैदान—उत्तरी अमेरिका के प्रेयरी, यूरेशिया के स्टेपी (रूस, यूक्रेन, कज़ाख़स्तान), अर्जेंटीना के पम्पास, ऑस्ट्रेलिया के डाउन्स, न्यूज़ीलैंड के कैंटरबरी मैदान। विशेषताएँ—विशाल फ़ार्म (सैकड़ों-हज़ारों हेक्टेयर), अत्यधिक मशीनीकरण (कंबाइन हार्वेस्टर), कम जनसंख्या, विस्तृत खेती, प्रति हेक्टेयर उपज मध्यम पर प्रति श्रमिक उपज बहुत अधिक, गेहूँ प्रमुख फ़सल, निर्यात-उन्मुख; विश्व के ‘अन्न भंडार’ (Harvey, 1973)।
(ख) व्यापारिक पशुपालन (रैंचिंग): अमेरिका, अर्जेंटीना, ब्राज़ील, ऑस्ट्रेलिया, न्यूज़ीलैंड, दक्षिण अफ़्रीका—विशाल चरागाहों पर बाड़ लगे रैंच; वैज्ञानिक पशु प्रजनन; मांस, ऊन, खाल का निर्यात; प्रशीतित जहाज़ों (1880 के बाद) ने इसे संभव बनाया।
(ग) व्यापारिक दुग्ध कृषि और बाज़ार बागवानी—बड़े नगरों के निकट (अगले टॉपिक में मिश्रित कृषि के साथ)।
3. बागानी कृषि (Plantation Agriculture):
विशेषताएँ: उष्णकटिबंधीय क्षेत्रों में बड़े भू-खंड (एस्टेट) पर एक ही नकदी फ़सल की वैज्ञानिक, व्यापारिक खेती; अत्यधिक पूँजी, सस्ता और अधिक श्रम (ऐतिहासिक रूप से दास या अनुबंधित श्रमिक), कुशल प्रबंधन; खेत पर ही प्रसंस्करण कारख़ाना; अच्छा परिवहन और बंदरगाह से संबंध; उत्पादन मुख्यतः निर्यात के लिए।
उत्पत्ति: यूरोपीय उपनिवेशवाद—16वीं से 19वीं शताब्दी में यूरोपीय कंपनियों ने अपने उपनिवेशों में बागान लगाए (कैरिबियन और ब्राज़ील में गन्ना, भारत और श्रीलंका में चाय, मलेशिया में रबड़, पश्चिम अफ़्रीका में कोको)। अफ़्रीकी दास और भारतीय अनुबंधित (‘गिरमिटिया’) मज़दूर इन बागानों में ले जाए गए।
प्रमुख बागान और क्षेत्र: चाय (भारत—असम, श्रीलंका, केन्या, चीन), कॉफ़ी (ब्राज़ील, कोलंबिया, वियतनाम, इथियोपिया), रबड़ (थाईलैंड, इंडोनेशिया, मलेशिया, भारत—केरल), गन्ना (ब्राज़ील, क्यूबा, भारत), कोको (आइवरी कोस्ट, घाना—विश्व के आधे से अधिक), केला (मध्य अमेरिका—‘बनाना रिपब्लिक’, इक्वाडोर), ताड़-तेल (इंडोनेशिया, मलेशिया), नारियल, अनानास (फ़िलीपींस, हवाई)।
समस्याएँ: एकफ़सली खेती और मृदा ह्रास, विश्व बाज़ार की क़ीमतों पर निर्भरता, श्रमिकों का शोषण, विदेशी स्वामित्व, वनोन्मूलन (ताड़-तेल के लिए उष्णकटिबंधीय वनों का विनाश), रोग (पनामा रोग—केला)। स्वतंत्रता के बाद अनेक देशों में बागानों का राष्ट्रीयकरण या स्थानीय स्वामित्व हुआ और छोटे उत्पादक (स्मॉलहोल्डर) भी बढ़े।
`, 'World agricultural patterns: subsistence, commercial and plantation agriculture', `
The distribution of farming types in the world depends on climate, soil, population density, technology, capital, markets and historical-political factors. By purpose of production agriculture falls into two broad groups—subsistence agriculture, mainly for the farm family's own use, and commercial agriculture, for sale in the market.
1. Subsistence agriculture:
(a) Primitive subsistence—shifting cultivation: in tropical rainforests a patch of forest is cut and burned ("slash and burn"), the ash serving as fertiliser. When fertility falls after 2–3 years the farmer moves on. Crops: maize, cassava (tapioca), yams, rice, millet; simple tools (hoe, digging stick). Local names: jhum in north-east India, bewar/dahiya in central India, podu in Andhra–Odisha, ladang in Indonesia–Malaysia, milpa in Mexico–Central America, roca in Brazil, conuco in Venezuela, chena in Sri Lanka, ray in Vietnam, masole in Africa. Problems: deforestation and erosion; as population grows the jhum cycle shortens and land degrades. It is also called rotational bush fallow.
(b) Nomadic herding: the Sahara, Arabia, Central Asia, Mongolia, East Africa (Maasai), the tundra (Sámi, reindeer)—moving with herds in search of water and fodder; transhumance (Gaddi, Bakarwal and Gujjar of the Himalaya). Numbers are falling.
(c) Intensive subsistence farming: the densely settled lands of monsoon Asia—India, Bangladesh, China, Japan (formerly), Indonesia, Vietnam. Small fields, heavy human labour, manure and irrigation, two or three crops a year; high output per hectare but low output per worker. Two kinds—rice-dominated (humid areas, deltas) and without rice (wheat, sorghum, soybean—northern China, north-west India, Manchuria).
2. Commercial agriculture:
(a) Commercial grain farming: the temperate grasslands—the North American prairies, the Eurasian steppes (Russia, Ukraine, Kazakhstan), the Argentine Pampas, the Australian downs, New Zealand's Canterbury Plains. Features: huge farms (hundreds to thousands of hectares), heavy mechanisation (combine harvesters), sparse population, extensive farming, moderate yield per hectare but very high output per worker, wheat dominant, export-oriented—the world's granaries.
(b) Commercial livestock ranching: the USA, Argentina, Brazil, Australia, New Zealand, South Africa—fenced ranches on vast pastures, scientific breeding, exports of meat, wool and hides, made possible by refrigerated ships (after the 1880s).
(c) Commercial dairy farming and market gardening—near large cities (discussed with mixed farming in the next topic).
3. Plantation agriculture:
Features: scientific, commercial farming of a single cash crop on large estates in the tropics; heavy capital, plentiful cheap labour (historically slaves or indentured workers), skilled management; on-estate processing factories; good transport links to ports; output mainly for export.
Origin: European colonialism—from the sixteenth to nineteenth centuries European companies set up plantations in their colonies (sugarcane in the Caribbean and Brazil, tea in India and Sri Lanka, rubber in Malaysia, cocoa in West Africa). African slaves and Indian indentured ("girmitiya") labourers were taken to work them.
Main plantations and areas: tea (India—Assam, Sri Lanka, Kenya, China), coffee (Brazil, Colombia, Vietnam, Ethiopia), rubber (Thailand, Indonesia, Malaysia, India—Kerala), sugarcane (Brazil, Cuba, India), cocoa (Côte d'Ivoire, Ghana—over half the world's output), bananas (Central America—"banana republics", Ecuador), oil palm (Indonesia, Malaysia), coconut and pineapple (the Philippines, Hawaii).
Problems: monoculture and soil depletion, dependence on world prices, exploitation of workers, foreign ownership, deforestation (rainforest cleared for oil palm) and disease (Panama disease of bananas). After independence many countries nationalised plantations or brought them under local ownership, and smallholders grew in number.
`);

t(4, 'मिश्रित कृषि तथा राजकीय, सामूहिक एवं सहकारी कृषि', `
1. मिश्रित कृषि (Mixed Farming)
अर्थ: वह कृषि पद्धति जिसमें एक ही फ़ार्म पर फ़सल उत्पादन और पशुपालन साथ-साथ किए जाते हैं और दोनों एक-दूसरे के पूरक होते हैं। फ़सलें (अनाज, चारा फ़सलें—मक्का, जौ, जई, अल्फ़ा-अल्फ़ा, चुकंदर, शलगम) पशुओं को चारा देती हैं, और पशु (गाय, सूअर, भेड़, मुर्गी) खाद, दूध, मांस और आय देते हैं।
क्षेत्र: पश्चिमी और मध्य यूरोप (ब्रिटेन, फ़्रांस, जर्मनी, डेनमार्क, नीदरलैंड), रूस का पश्चिमी भाग, उत्तरी अमेरिका का पूर्वी भाग—विशेषकर अमेरिका की ‘कॉर्न बेल्ट’ (आयोवा, इलिनॉय, इंडियाना—मक्का उगाकर सूअर और पशुओं को मोटा करना), अर्जेंटीना, दक्षिण-पूर्वी ऑस्ट्रेलिया, न्यूज़ीलैंड और दक्षिण अफ़्रीका।
विशेषताएँ: (1) मध्यम आकार के फ़ार्म; (2) उच्च पूँजी निवेश, मशीनीकरण, रासायनिक और जैविक खाद; (3) वैज्ञानिक फ़सल-चक्र (जैसे ब्रिटेन का ‘नॉरफ़ॉक चक्र’—गेहूँ, शलगम, जौ, तिपतिया घास), जिससे मृदा उर्वरता बनी रहती है; (4) शिक्षित, कुशल किसान; (5) बड़े नगरीय बाज़ारों की निकटता; (6) जोखिम का बँटवारा—फ़सल ख़राब हो तो पशु, और पशु-उत्पादों की क़ीमत गिरे तो फ़सल से आय; (7) वर्ष भर श्रम का उपयोग; (8) प्रति हेक्टेयर और प्रति श्रमिक—दोनों उत्पादन अधिक।
संबंधित प्रकार—व्यापारिक दुग्ध कृषि (डेनमार्क, नीदरलैंड, स्विट्ज़रलैंड, न्यूज़ीलैंड, अमेरिका का महान झील क्षेत्र—ठंडी-नम जलवायु, अच्छे चरागाह, नगरीय बाज़ार) और बाज़ार बागवानी (नगरों के पास सब्ज़ी, फल, फूल—नीदरलैंड के ट्यूलिप)। भारत में मिश्रित कृषि का पारंपरिक रूप—फ़सल के साथ पशुपालन—लगभग सभी किसान करते हैं, पर व्यापारिक मिश्रित कृषि पंजाब-हरियाणा, गुजरात (डेयरी) में अधिक विकसित है।
2. राजकीय कृषि (State Farming)
अर्थ: वह कृषि जिसमें भूमि, मशीनें और अन्य साधन राज्य (सरकार) के स्वामित्व में होते हैं और खेती सरकार द्वारा नियुक्त प्रबंधकों के अधीन वेतनभोगी श्रमिक करते हैं—एक कारख़ाने की तरह। उत्पादन राज्य का होता है।
उदाहरण: पूर्व सोवियत संघ के ‘सोवख़ोज़’ (Sovkhoz)—अत्यंत विशाल (हज़ारों हेक्टेयर), अत्यधिक मशीनीकृत; विशेषकर ‘कुँवारी भूमि अभियान’ (1950 का दशक, कज़ाख़स्तान) में नए क्षेत्रों में। भारत में सूरतगढ़ (राजस्थान, 1956—सोवियत सहायता से, एशिया के बड़े यंत्रीकृत फ़ार्मों में) और जैतसर के केंद्रीय राजकीय फ़ार्म, तथा राज्य बीज फ़ार्म। चीन, क्यूबा और पूर्वी यूरोप में भी।
3. सामूहिक कृषि (Collective Farming)
अर्थ: इसमें किसान अपनी निजी भूमि, पशु और उपकरण मिलाकर एक सामूहिक फ़ार्म बनाते हैं; भूमि का स्वामित्व सामूहिक होता है (वस्तुतः राज्य-नियंत्रित)। सदस्य मिलकर खेती करते हैं और उन्हें उनके कार्य (कार्य-दिवसों) के अनुसार उत्पादन/आय में हिस्सा मिलता है। उत्पादन का एक निश्चित भाग राज्य को निर्धारित मूल्य पर देना अनिवार्य होता है। सदस्यों को घर के पास छोटा निजी भूखंड रखने की अनुमति होती थी।
उदाहरण: सोवियत संघ के ‘कोलख़ोज़’ (Kolkhoz)—स्टालिन द्वारा 1929–1933 में बलपूर्वक सामूहिकीकरण; इससे ‘कुलकों’ (धनी किसानों) का उन्मूलन और भयंकर अकाल (1932–33, यूक्रेन) हुआ। चीन के ‘जन-कम्यून’ (1958, ‘ग्रेट लीप फ़ॉरवर्ड’)—कई गाँवों का विशाल समूह; बाद में असफल होकर 1978 के सुधारों में ‘गृहस्थ उत्तरदायित्व प्रणाली’ से बदल दिए गए। इज़राइल के ‘किबुत्ज़’ (स्वैच्छिक सामूहिक बस्तियाँ) और ‘मोशाव’।
मूल्यांकन: लाभ—बड़े पैमाने पर मशीनीकरण, नियोजित उत्पादन, भूमि का समान वितरण। हानि—व्यक्तिगत प्रेरणा का अभाव, नौकरशाही, कम उत्पादकता (निजी भूखंड अधिक उत्पादक निकले), बलपूर्वक लागू करने से मानवीय त्रासदी। 1991 में सोवियत संघ के विघटन के बाद अधिकांश सोवख़ोज़ और कोलख़ोज़ निजी या संयुक्त-स्टॉक कंपनियों में बदल गए।
4. सहकारी कृषि (Cooperative Farming)
अर्थ: इसमें किसान स्वेच्छा से एक सहकारी समिति बनाते हैं, पर भूमि का स्वामित्व प्रायः व्यक्तिगत ही रहता है। वे संसाधनों—मशीन, बीज, उर्वरक, सिंचाई, ऋण, भंडारण और विपणन—का साझा उपयोग करते हैं, जिससे छोटे किसानों को बड़े पैमाने के लाभ मिलते हैं और बिचौलियों का शोषण घटता है। सहकारिता के सिद्धांत—स्वैच्छिक सदस्यता, लोकतांत्रिक नियंत्रण (एक सदस्य, एक मत), लाभ का न्यायसंगत वितरण।
उदाहरण: डेनमार्क (दुग्ध और मांस सहकारिताएँ—विश्व का सबसे सफल उदाहरण), नीदरलैंड, स्वीडन, इटली, जापान (कृषि सहकारिताएँ—JA)। भारत में—गुजरात का अमूल (दुग्ध सहकारिता, ‘आणंद पैटर्न’), महाराष्ट्र की सहकारी चीनी मिलें (प्रवरा, 1950—एशिया की पहली सहकारी चीनी मिल), इफ़को (उर्वरक सहकारिता, 1967), नेफ़ेड (विपणन), प्राथमिक कृषि ऋण समितियाँ (PACS), और आज के किसान उत्पादक संगठन (FPO—10,000 FPO योजना, 2020)। भारत में 2021 में अलग ‘सहकारिता मंत्रालय’ बनाया गया।
भारत में समस्याएँ: राजनीतिक हस्तक्षेप, कुप्रबंधन, धनी सदस्यों का वर्चस्व, सदस्यों की उदासीनता, पूँजी की कमी; इसलिए पूर्ण ‘संयुक्त सहकारी खेती’ भारत में सफल नहीं हुई, जबकि सेवा और विपणन सहकारिताएँ अधिक सफल रहीं।
तुलना: राजकीय—भूमि और प्रबंधन राज्य का, श्रमिक वेतनभोगी; सामूहिक—भूमि सामूहिक (राज्य-नियंत्रित), आय कार्य के अनुसार, प्रायः अनिवार्य; सहकारी—भूमि निजी, सेवाएँ साझा, स्वैच्छिक और लोकतांत्रिक।
`, 'Mixed farming, and state, collective and cooperative farming', `
1. Mixed farming
Meaning: a system in which crop growing and livestock rearing are carried on together on the same farm and complement each other. Crops (grain and fodder crops—maize, barley, oats, alfalfa, beet, turnips) feed the animals, and animals (cattle, pigs, sheep, poultry) give manure, milk, meat and income.
Areas: western and central Europe (Britain, France, Germany, Denmark, the Netherlands), western Russia, eastern North America—especially the US Corn Belt (Iowa, Illinois, Indiana—maize grown to fatten pigs and cattle), Argentina, south-eastern Australia, New Zealand and South Africa.
Features: (1) medium-sized farms; (2) heavy capital, mechanisation, chemical and organic manure; (3) scientific crop rotation (e.g. Britain's Norfolk rotation—wheat, turnips, barley, clover), maintaining soil fertility; (4) educated, skilled farmers; (5) nearness to large urban markets; (6) spreading risk—animals if crops fail, crops if livestock prices fall; (7) year-round use of labour; (8) high output both per hectare and per worker.
Related types: commercial dairy farming (Denmark, the Netherlands, Switzerland, New Zealand, the US Great Lakes—cool, moist climate, good pasture, urban markets) and market gardening (vegetables, fruit and flowers near cities—Dutch tulips). In India almost every farmer combines crops with livestock in the traditional way, while commercial mixed farming is more developed in Punjab–Haryana and Gujarat (dairy).
2. State farming
Meaning: land, machines and other means belong to the state, and salaried workers farm under government-appointed managers—like a factory. The output belongs to the state.
Examples: the sovkhoz of the former USSR—very large (thousands of hectares) and highly mechanised, especially in the Virgin Lands campaign (1950s, Kazakhstan). In India, the Central State Farms at Suratgarh (Rajasthan, 1956—with Soviet help, among Asia's large mechanised farms) and Jaitsar, and state seed farms. Also in China, Cuba and eastern Europe.
3. Collective farming
Meaning: farmers pool their private land, animals and implements into a collective farm; ownership is collective (in practice state-controlled). Members farm together and share output/income according to their work (work-days). A fixed share of output must be delivered to the state at set prices. Members were allowed a small private plot near their homes.
Examples: the kolkhoz of the USSR—forced collectivisation by Stalin in 1929–1933 eliminated the kulaks (rich peasants) and caused a terrible famine (1932–33, Ukraine). China's people's communes (1958, the Great Leap Forward)—huge groupings of villages—failed and were replaced by the household responsibility system in the 1978 reforms. Israel's kibbutz (voluntary collective settlements) and moshav.
Assessment: merits—large-scale mechanisation, planned production, equal distribution of land. Drawbacks—lack of individual incentive, bureaucracy, low productivity (private plots proved more productive) and human tragedy where it was forced. After the USSR broke up in 1991 most sovkhozes and kolkhozes became private or joint-stock companies.
4. Cooperative farming
Meaning: farmers voluntarily form a cooperative society while usually keeping individual ownership of land. They share resources—machines, seed, fertiliser, irrigation, credit, storage and marketing—so small farmers gain economies of scale and escape exploitation by middlemen. Cooperative principles: voluntary membership, democratic control (one member, one vote) and fair sharing of profit.
Examples: Denmark (dairy and meat cooperatives—the most successful example in the world), the Netherlands, Sweden, Italy, Japan (agricultural cooperatives—JA). In India—Amul of Gujarat (dairy cooperative, the Anand pattern), Maharashtra's cooperative sugar mills (Pravara, 1950—Asia's first cooperative sugar mill), IFFCO (fertiliser cooperative, 1967), NAFED (marketing), Primary Agricultural Credit Societies (PACS) and today's Farmer Producer Organisations (the 10,000 FPO scheme, 2020). India created a separate Ministry of Cooperation in 2021.
Problems in India: political interference, mismanagement, dominance of richer members, member apathy and lack of capital. Full "joint cooperative farming" has not succeeded in India, while service and marketing cooperatives have done better.
Comparison: state—land and management belong to the state, workers are salaried; collective—land collective (state-controlled), income by work, often compulsory; cooperative—land private, services shared, voluntary and democratic.
`);

/*END*/
})(window.BHUGOL.TOPICS = window.BHUGOL.TOPICS || {});
