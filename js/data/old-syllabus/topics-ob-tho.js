/* भूगोल अध्ययन — टॉपिक-वार नोट्स: भौगोलिक चिंतन का विकास (BA सेमेस्टर VI, ओल्ड सिलेबस NEP 2022-25, GEOG601T).
 * Adds BHUGOL.TOPICS["ob_tho"]. Each topic: {u: unit index (0-based), hi:[title, text], en:[title, text]}.
 * One paragraph per line inside each text. Static data, no storage. */
(function(T){
var L = T.ob_tho = T.ob_tho || [];
function t(u, hiT, hi, enT, en){ L.push({u:u, hi:[hiT, hi.trim()], en:[enT, en.trim()]}); }

t(0, 'भूगोल की परिभाषा, उद्देश्य तथा भूगोल का विज्ञान एवं दर्शन', `
परिभाषा: ‘ज्योग्राफ़ी’ शब्द यूनानी भाषा के ‘जियो’ (पृथ्वी) और ‘ग्राफ़ेन’ (वर्णन करना) से बना है। इसका प्रथम प्रयोग यूनानी विद्वान इरैटोस्थनीज़ (लगभग 276–194 ई.पू.) ने किया। हिंदी का ‘भूगोल’ शब्द ‘भू’ (पृथ्वी) और ‘गोल’ से बना है, जो पृथ्वी के गोलाकार होने का प्राचीन भारतीय ज्ञान दर्शाता है।
प्रमुख परिभाषाएँ:
• टॉलेमी: ‘भूगोल वह विज्ञान है जो पृथ्वी की झलक स्वर्ग में देखता है’—अर्थात पृथ्वी का गणितीय और मानचित्रीय वर्णन।
• इमैनुअल कांट: भूगोल ‘क्षेत्र-वर्णनी’ (कोरोलॉजिकल) विज्ञान है—जैसे इतिहास समय के अनुसार घटनाओं का वर्णन करता है, वैसे ही भूगोल स्थान के अनुसार।
• रिचर्ड हार्टशोर्न (1939): ‘भूगोल का उद्देश्य पृथ्वी की सतह के परिवर्तनशील स्वरूप (क्षेत्रीय विभेदन) का सही, क्रमबद्ध और तर्कसंगत वर्णन और व्याख्या करना है।’
• हेटनर: भूगोल पृथ्वी के क्षेत्रों की भिन्नता का अध्ययन है।
• विडाल डी ला ब्लाश: भूगोल ‘स्थानों का विज्ञान’ है, न कि मनुष्यों का (Vidal de la Blache, 1913)।
• आधुनिक परिभाषा: भूगोल पृथ्वी की सतह पर पाए जाने वाले भौतिक और मानवीय तथ्यों के स्थानिक वितरण, उनके अंतर्संबंधों तथा मनुष्य-पर्यावरण अंतःक्रिया का अध्ययन है।
भूगोल के उद्देश्य: (1) पृथ्वी के विभिन्न भागों का वर्णन और उनकी भिन्नताओं की व्याख्या; (2) भौतिक और मानवीय तथ्यों के स्थानिक वितरण के प्रतिरूप खोजना; (3) मनुष्य और पर्यावरण के संबंध को समझना; (4) प्रदेशों की पहचान और उनका विश्लेषण; (5) स्थानिक नियमों और सिद्धांतों का निर्माण; (6) संसाधनों के विवेकपूर्ण उपयोग, प्रादेशिक नियोजन और सतत विकास में योगदान।
भूगोल एक विज्ञान के रूप में: भूगोल विज्ञान है, क्योंकि—(1) इसकी अपनी विशिष्ट विषय-वस्तु (पृथ्वी की सतह और स्थान) है; (2) यह अवलोकन, मापन, सर्वेक्षण, मानचित्रण और प्रयोग की वैज्ञानिक विधियाँ अपनाता है; (3) यह कारण-परिणाम संबंध खोजता है और परिकल्पनाओं का परीक्षण करता है; (4) यह सामान्यीकरण, सिद्धांत और मॉडल बनाता है (जैसे वॉन थ्यूनेन, क्रिस्टालर, डेविस के मॉडल); (5) आज सुदूर संवेदन, GIS, GPS और सांख्यिकी जैसे उपकरणों से यह और अधिक सटीक हो गया है। भूगोल एक ओर प्राकृतिक विज्ञानों (भौतिक भूगोल) और दूसरी ओर सामाजिक विज्ञानों (मानव भूगोल) को जोड़ने वाला ‘सेतु-विज्ञान’ है।
भूगोल का दर्शन: दर्शन किसी विषय के मूल प्रश्नों—उसकी प्रकृति, ज्ञान प्राप्त करने के तरीके और मूल्यों—पर विचार करता है। भूगोल के दर्शन से जुड़े प्रमुख प्रश्न हैं—भूगोल क्या अध्ययन करता है (स्थान, प्रदेश या स्थानिक संबंध)? भूगोल सामान्य नियम बनाता है या प्रत्येक स्थान की अद्वितीयता बताता है? मनुष्य और प्रकृति में कौन प्रधान है?
• ज्ञान-मीमांसा के आधार पर भूगोल में अनेक दार्शनिक दृष्टिकोण रहे हैं: अनुभववाद (अवलोकन-आधारित ज्ञान), प्रत्यक्षवाद (वैज्ञानिक विधि, नियम-निर्माण—मात्रात्मक क्रांति), मानववाद (मनुष्य के अनुभव, मूल्य और अर्थ—घटनाविज्ञान, अस्तित्ववाद), संरचनावाद और मार्क्सवाद (समाज की आर्थिक-राजनीतिक संरचना), और उत्तर-आधुनिकतावाद (बहुलता, भिन्न दृष्टिकोण)।
• भूगोल के प्रमुख द्वैत—नियमात्मक (nomothetic) बनाम वर्णनात्मक (idiographic), सामान्य बनाम प्रादेशिक, भौतिक बनाम मानव, नियतिवाद बनाम संभववाद—इसी दार्शनिक बहस के परिणाम हैं।
निष्कर्ष: भूगोल ‘स्थान’, ‘अवस्थिति’, ‘प्रदेश’, ‘मानव-पर्यावरण संबंध’ और ‘स्थानिक अंतःक्रिया’ जैसी मूल अवधारणाओं पर आधारित एक समग्र (होलिस्टिक) विषय है। इसकी पहचान उसकी विषय-वस्तु से कम और उसके ‘स्थानिक दृष्टिकोण’ से अधिक होती है।
`, 'Definition and purpose of geography; geography as science and philosophy', `
Definition: "geography" comes from the Greek geo (earth) and graphein (to describe). It was first used by the Greek scholar Eratosthenes (c. 276–194 BC). The Hindi bhugol comes from bhu (earth) and gol (round), reflecting ancient Indian knowledge that the earth is spherical.
Key definitions:
• Ptolemy: geography is the science that "sees the image of the earth in the heavens"—a mathematical and cartographic description of the earth.
• Immanuel Kant: geography is a chorological science—just as history describes events in time, geography describes them in space.
• Richard Hartshorne (1939): geography seeks "to provide accurate, orderly and rational description and interpretation of the variable character of the earth's surface" (areal differentiation).
• Hettner: geography studies the differences between areas of the earth.
• Vidal de la Blache: geography is "the science of places, not of men".
• Modern definition: geography studies the spatial distribution of physical and human phenomena on the earth's surface, their interrelations and human–environment interaction.
Aims: (1) to describe parts of the earth and explain their differences; (2) to find patterns in the spatial distribution of physical and human features; (3) to understand the human–environment relationship; (4) to identify and analyse regions; (5) to build spatial laws and theories; (6) to contribute to wise use of resources, regional planning and sustainable development.
Geography as a science: it has (1) its own subject matter (the earth's surface and space); (2) scientific methods—observation, measurement, survey, mapping and experiment; (3) a search for cause and effect and testing of hypotheses; (4) generalisations, theories and models (von Thünen, Christaller, Davis); (5) greater precision today through remote sensing, GIS, GPS and statistics. It is a "bridge science" linking the natural sciences (physical geography) and the social sciences (human geography).
Philosophy of geography: philosophy asks basic questions about a subject—its nature, ways of knowing and values. For geography: does it study places, regions or spatial relations? Does it seek general laws or describe the uniqueness of each place? Which is dominant, people or nature?
• Several philosophical positions have shaped geography: empiricism (knowledge from observation), positivism (scientific method and laws—the quantitative revolution), humanism (human experience, values and meaning—phenomenology, existentialism), structuralism and Marxism (economic and political structures of society) and postmodernism (plurality of viewpoints).
• Geography's great dualisms—nomothetic versus idiographic, general versus regional, physical versus human, determinism versus possibilism—arise from these debates.
Conclusion: geography is a holistic subject built on core concepts—space, location, region, human–environment relations and spatial interaction. Its identity lies less in its subject matter than in its spatial point of view.
`);

t(0, 'भूगोल की मूल संकल्पनाएँ, तकनीकें एवं उपकरण', `
भूगोल की मूल संकल्पनाएँ: भूगोल की विशिष्ट पहचान कुछ मूलभूत संकल्पनाओं से बनती है, जिनके माध्यम से भूगोलवेत्ता संसार को देखते और समझते हैं।
1. अवस्थिति (Location): किसी स्थान की स्थिति। निरपेक्ष अवस्थिति—अक्षांश-देशांतर द्वारा निश्चित स्थिति (जैसे देहरादून लगभग 30°19′ उ., 78°02′ पू.); सापेक्ष अवस्थिति—अन्य स्थानों के संदर्भ में स्थिति (जैसे देहरादून दिल्ली से लगभग 250 किमी उत्तर में, शिवालिक और लघु हिमालय के बीच दून घाटी में)। साथ ही ‘स्थल’ (site—स्थान की स्थानीय भौतिक विशेषताएँ) और ‘परिस्थिति’ (situation—आसपास के क्षेत्रों से संबंध) की संकल्पना।
2. स्थान (Place): किसी स्थान की भौतिक और मानवीय विशेषताएँ जो उसे अद्वितीय बनाती हैं; मानववादी भूगोल में ‘स्थान-बोध’ (sense of place)।
3. स्थानिक वितरण और प्रतिरूप: तथ्य पृथ्वी पर कैसे फैले हैं—संकेंद्रित, बिखरे, रेखीय, समूहित।
4. क्षेत्रीय विभेदन (Areal Differentiation): पृथ्वी के विभिन्न भाग एक-दूसरे से भिन्न हैं; इन भिन्नताओं का अध्ययन भूगोल का केंद्रीय विषय (हेटनर, हार्टशोर्न)।
5. प्रदेश (Region): समान विशेषताओं वाला क्षेत्र—औपचारिक/समरूप प्रदेश और कार्यात्मक/नोडल प्रदेश।
6. मानव-पर्यावरण अंतःक्रिया: मनुष्य और प्रकृति का पारस्परिक संबंध—नियतिवाद, संभववाद, नव-नियतिवाद।
7. स्थानिक अंतःक्रिया (Spatial Interaction): स्थानों के बीच लोगों, वस्तुओं, धन और विचारों का प्रवाह—दूरी-ह्रास (distance decay), पूरकता, मध्यवर्ती अवसर (उलमैन) और गुरुत्वाकर्षण मॉडल।
8. प्रसरण (Diffusion): विचारों, नवाचारों और रोगों का स्थान से स्थान तक फैलना (टॉर्स्टन हैगरस्ट्रैंड)।
9. पैमाना (Scale): स्थानीय, प्रादेशिक, राष्ट्रीय, वैश्विक—भिन्न पैमानों पर भिन्न प्रतिरूप दिखते हैं।
10. परिवर्तन एवं समय: भू-आकृतियों, बस्तियों और भूदृश्यों का समय के साथ विकास।
11. टॉब्लर का ‘भूगोल का प्रथम नियम’ (1970): ‘हर वस्तु हर दूसरी वस्तु से संबंधित है, पर निकट की वस्तुएँ दूर की वस्तुओं की अपेक्षा अधिक संबंधित हैं।’
भूगोल की तकनीकें एवं उपकरण:
1. क्षेत्र-कार्य (फ़ील्डवर्क): भूगोल की आधारभूत विधि—प्रत्यक्ष अवलोकन, सर्वेक्षण, प्रश्नावली, साक्षात्कार, नमूना संग्रह, फ़ोटोग्राफ़ी।
2. मानचित्र एवं मानचित्रकला: ‘मानचित्र भूगोलवेत्ता का सबसे महत्वपूर्ण उपकरण है।’ स्थलाकृतिक मानचित्र (भारतीय सर्वेक्षण विभाग—1767), विषयगत मानचित्र (वर्णमात्री, बिंदु, समरेखा मानचित्र), मानचित्र प्रक्षेप, पैमाना और रूढ़ चिह्न।
3. सर्वेक्षण उपकरण: ज़ंजीर और फ़ीता, प्लेन टेबल, प्रिज़्मेटिक कंपास, डम्पी लेवल, थियोडोलाइट, टोटल स्टेशन।
4. आँकड़े एवं सांख्यिकी: जनगणना, कृषि गणना, मौसम आँकड़े; केंद्रीय प्रवृत्ति, अपकिरण, सहसंबंध, प्रतीपगमन, प्रतिचयन; आरेख और ग्राफ़।
5. वायव फ़ोटो एवं सुदूर संवेदन: वायुयान और उपग्रहों (भारत के IRS, कार्टोसैट, रिसोर्ससैट; अमेरिका के लैंडसैट) से प्राप्त प्रतिबिंबों द्वारा भू-उपयोग, वन, फ़सल, बाढ़, नगर विस्तार का अध्ययन।
6. भौगोलिक सूचना तंत्र (GIS): स्थानिक आँकड़ों का संग्रह, भंडारण, विश्लेषण और मानचित्र के रूप में प्रदर्शन—परत-आरोपण (overlay), बफ़र, नेटवर्क विश्लेषण।
7. वैश्विक स्थिति निर्धारण तंत्र (GPS/GNSS): किसी बिंदु की सटीक अवस्थिति; भारत का ‘नाविक’ (NavIC) तंत्र।
8. मॉडल और कंप्यूटर सिमुलेशन; मौसम उपकरण (थर्मामीटर, बैरोमीटर, वर्षामापी); प्रयोगशाला विश्लेषण (मृदा, जल)।
महत्व: इन संकल्पनाओं और तकनीकों के कारण भूगोल वर्णनात्मक विषय से आगे बढ़कर विश्लेषणात्मक और व्यावहारिक विज्ञान बन गया है, जिसका उपयोग नगर नियोजन, आपदा प्रबंधन, संसाधन प्रबंधन, परिवहन और पर्यावरण संरक्षण में होता है।
`, 'Basic concepts, techniques and tools of geography', `
Basic concepts: geography's identity rests on a few core concepts through which geographers see and understand the world.
1. Location: absolute location—fixed by latitude and longitude (Dehradun is about 30°19′N, 78°02′E); relative location—position in relation to other places (Dehradun is about 250 km north of Delhi, in the Doon valley between the Shiwalik and the Lesser Himalaya). Related are site (local physical features of a place) and situation (its links with surrounding areas).
2. Place: the physical and human features that make a place unique; in humanistic geography, "sense of place".
3. Spatial distribution and pattern: how features are spread—concentrated, dispersed, linear, clustered.
4. Areal differentiation: parts of the earth differ, and the study of these differences is central to geography (Hettner, Hartshorne).
5. Region: an area with common characteristics—formal/uniform and functional/nodal regions.
6. Human–environment interaction: the mutual relation of people and nature—determinism, possibilism, neo-determinism.
7. Spatial interaction: flows of people, goods, money and ideas between places—distance decay, complementarity, intervening opportunity (Ullman) and the gravity model.
8. Diffusion: the spread of ideas, innovations and diseases from place to place (Torsten Hägerstrand).
9. Scale: local, regional, national and global—different patterns appear at different scales.
10. Change and time: the evolution of landforms, settlements and landscapes over time.
11. Tobler's "first law of geography" (1970): "Everything is related to everything else, but near things are more related than distant things."
Techniques and tools:
1. Fieldwork: the basic method—direct observation, survey, questionnaires, interviews, sampling and photography.
2. Maps and cartography: "the map is the geographer's most important tool"—topographical maps (Survey of India, 1767), thematic maps (choropleth, dot, isopleth), map projections, scale and conventional signs.
3. Survey instruments: chain and tape, plane table, prismatic compass, dumpy level, theodolite, total station.
4. Data and statistics: census, agricultural census, weather data; central tendency, dispersion, correlation, regression, sampling; diagrams and graphs.
5. Aerial photographs and remote sensing: images from aircraft and satellites (India's IRS, Cartosat, Resourcesat; the US Landsat) to study land use, forests, crops, floods and urban growth.
6. Geographical Information Systems (GIS): capturing, storing, analysing and mapping spatial data—overlay, buffer and network analysis.
7. Global positioning (GPS/GNSS): exact location of any point; India's NavIC system.
8. Models and computer simulation; weather instruments (thermometer, barometer, rain gauge); laboratory analysis (soil, water).
Significance: these concepts and techniques have turned geography from a descriptive subject into an analytical, applied science used in urban planning, disaster management, resource management, transport and environmental protection.
`);

t(0, 'भूगोल की शाखाएँ एवं अन्य विज्ञानों से संबंध', `
भूगोल एक विस्तृत और समन्वयकारी विषय है। अध्ययन की सुविधा के लिए इसे दो प्रमुख उपागमों—क्रमबद्ध (systematic) और प्रादेशिक (regional)—तथा दो प्रमुख शाखाओं—भौतिक भूगोल और मानव भूगोल—में बाँटा जाता है।
क्रमबद्ध और प्रादेशिक उपागम: जर्मन भूगोलवेत्ता बर्नहार्ड वेरेनियस (1650) ने भूगोल को ‘सामान्य भूगोल’ और ‘विशिष्ट भूगोल’ में बाँटा था। क्रमबद्ध उपागम में किसी एक तत्व (जैसे जलवायु या जनसंख्या) का पूरे विश्व या देश में अध्ययन होता है; यह उपागम हम्बोल्ट से जुड़ा है। प्रादेशिक उपागम में किसी एक प्रदेश के सभी तत्वों का समग्र अध्ययन होता है; यह कार्ल रिटर से जुड़ा है।
1. भौतिक भूगोल की शाखाएँ:
• भू-आकृति विज्ञान: स्थलरूपों की उत्पत्ति, विकास और प्रक्रियाएँ (भूविज्ञान से संबंधित)।
• जलवायु विज्ञान: वायुमंडल, मौसम और जलवायु (मौसम विज्ञान से संबंधित)।
• समुद्र विज्ञान: महासागरों की तली, जल की विशेषताएँ, धाराएँ, ज्वार।
• जल विज्ञान: पृथ्वी पर जल का वितरण और जल-चक्र।
• मृदा भूगोल: मृदा का निर्माण, प्रकार और वितरण (मृदा विज्ञान से संबंधित)।
• जैव भूगोल: पादप भूगोल, प्राणी भूगोल, पारिस्थितिकी (वनस्पति विज्ञान, प्राणि विज्ञान से संबंधित)।
• पर्यावरण भूगोल: पर्यावरणीय समस्याएँ, प्रदूषण और संरक्षण।
• हिमनद विज्ञान, पुराभूगोल (प्राचीन भौगोलिक दशाएँ) आदि।
2. मानव भूगोल की शाखाएँ:
• जनसंख्या भूगोल (जनांकिकी से संबंधित)।
• अधिवास भूगोल—ग्रामीण और नगरीय भूगोल।
• आर्थिक भूगोल—संसाधन, कृषि, औद्योगिक, परिवहन, व्यापार, पर्यटन भूगोल (अर्थशास्त्र से संबंधित)।
• सामाजिक भूगोल (समाजशास्त्र से संबंधित), सांस्कृतिक भूगोल (मानवशास्त्र से संबंधित)।
• राजनीतिक भूगोल और भू-राजनीति (राजनीति विज्ञान से संबंधित)।
• ऐतिहासिक भूगोल (इतिहास से संबंधित)।
• चिकित्सा/स्वास्थ्य भूगोल, व्यवहारवादी भूगोल, कल्याण भूगोल, लिंग (जेंडर) भूगोल।
3. तकनीकी एवं अनुप्रयुक्त शाखाएँ: मानचित्रकला, सुदूर संवेदन, GIS, मात्रात्मक भूगोल, प्रादेशिक नियोजन, आपदा प्रबंधन।
अन्य विज्ञानों से संबंध: भूगोल का दायरा इतना व्यापक है कि यह लगभग सभी प्राकृतिक और सामाजिक विज्ञानों से जुड़ा है। अंतर यह है कि अन्य विज्ञान किसी तथ्य का ‘क्या’ और ‘कैसे’ पूछते हैं, जबकि भूगोल ‘कहाँ’ और ‘वहीं क्यों’ पूछता है। भूगोल अन्य विषयों से आँकड़े और सिद्धांत लेता है और उन्हें स्थानिक संदर्भ में समन्वित करता है।
• प्राकृतिक विज्ञान: भूविज्ञान (शैल, संरचना), भौतिकी (सूर्यातप, पवन), रसायन (मृदा, जल), गणित (मानचित्र प्रक्षेप, सांख्यिकी), खगोल विज्ञान (पृथ्वी की गतियाँ, ऋतुएँ), जीव विज्ञान (जैव भूगोल)।
• सामाजिक विज्ञान: इतिहास—‘इतिहास समय का भूगोल है और भूगोल स्थान का इतिहास’; कांट ने दोनों को ‘एक-दूसरे का पूरक’ माना। अर्थशास्त्र—संसाधन और आर्थिक क्रियाओं का वितरण। समाजशास्त्र और मानवशास्त्र—समाज, संस्कृति, जनजातियाँ। राजनीति विज्ञान—राज्य, सीमाएँ, भू-राजनीति।
भूगोल की समन्वयकारी भूमिका: इसी कारण भूगोल को ‘विज्ञानों की जननी’ और ‘समन्वयकारी विषय’ कहा जाता है। जलवायु परिवर्तन, आपदा, नगरीकरण, खाद्य सुरक्षा जैसी जटिल समस्याओं के लिए अंतर-विषयक दृष्टि चाहिए, जो भूगोल की स्वाभाविक शक्ति है। साथ ही, भौतिक और मानव भूगोल के बीच ‘द्वैत’ के बावजूद भूगोल की एकता ‘मानव-पर्यावरण संबंध’ और ‘स्थानिक दृष्टिकोण’ में निहित है।
`, 'Branches of geography and its relation with other sciences', `
Geography is broad and integrating. For study it is divided by two approaches—systematic and regional—and into two main branches—physical and human geography.
Systematic and regional approaches: the German geographer Bernhard Varenius (1650) divided geography into "general" and "special" geography. The systematic approach studies one element (such as climate or population) across the world or a country and is associated with Humboldt. The regional approach studies all elements of one region as a whole and is associated with Carl Ritter.
1. Branches of physical geography:
• Geomorphology: origin, evolution and processes of landforms (linked to geology).
• Climatology: atmosphere, weather and climate (linked to meteorology).
• Oceanography: the ocean floor, properties of water, currents, tides.
• Hydrology: distribution of water and the water cycle.
• Soil geography: formation, types and distribution of soils (linked to soil science).
• Biogeography: plant and animal geography, ecology (linked to botany and zoology).
• Environmental geography: environmental problems, pollution and conservation.
• Glaciology, palaeogeography (past geographical conditions) and others.
2. Branches of human geography:
• Population geography (linked to demography).
• Settlement geography—rural and urban.
• Economic geography—resource, agricultural, industrial, transport, trade and tourism geography (linked to economics).
• Social geography (sociology) and cultural geography (anthropology).
• Political geography and geopolitics (political science).
• Historical geography (history).
• Medical/health, behavioural, welfare and gender geography.
3. Technical and applied branches: cartography, remote sensing, GIS, quantitative geography, regional planning, disaster management.
Relation with other sciences: geography touches almost all natural and social sciences. Other sciences ask "what" and "how"; geography asks "where" and "why there". It borrows data and theories from other subjects and integrates them in a spatial context.
• Natural sciences: geology (rocks, structure), physics (insolation, winds), chemistry (soil, water), mathematics (projections, statistics), astronomy (earth's motions, seasons), biology (biogeography).
• Social sciences: history—"history is the geography of time and geography the history of space"; Kant saw them as complementary. Economics—distribution of resources and economic activities. Sociology and anthropology—society, culture, tribes. Political science—states, boundaries, geopolitics.
Integrating role: that is why geography is called the "mother of sciences" and an integrating discipline. Complex problems such as climate change, disasters, urbanisation and food security need an interdisciplinary view, which is geography's natural strength. Despite the dualism of physical and human geography, its unity lies in the human–environment relationship and the spatial point of view.
`);

t(1, 'प्राचीन यूनानी भूगोलवेत्ता', `
प्राचीन यूनान (ग्रीस) को पश्चिमी भूगोल का जन्मस्थान माना जाता है। यूनानियों ने भूमध्य सागर क्षेत्र में व्यापार, उपनिवेश स्थापना और यात्राओं से भौगोलिक ज्ञान अर्जित किया और उसे तर्क, दर्शन और गणित के आधार पर व्यवस्थित किया। यूनानी भूगोल की दो धाराएँ थीं—(1) गणितीय/खगोलीय भूगोल (पृथ्वी का आकार, माप, अक्षांश-देशांतर, मानचित्र) और (2) वर्णनात्मक/साहित्यिक भूगोल (स्थानों, लोगों और प्रदेशों का वर्णन)।
प्रमुख यूनानी विद्वान:
1. होमर (लगभग 8वीं शताब्दी ई.पू.): ‘इलियड’ और ‘ओडिसी’ महाकाव्यों में भूमध्य सागर क्षेत्र का वर्णन। पृथ्वी को एक चपटी चकती माना, जो चारों ओर ‘ओशनस’ नदी से घिरी है। पवनों का चार दिशाओं में वर्गीकरण। उन्हें कुछ लोग ‘भूगोल का पिता’ भी कहते हैं।
2. थेल्स (मिलेटस, लगभग 624–546 ई.पू.): सब कुछ जल से बना है; सूर्यग्रहण की भविष्यवाणी; ज्यामिति का प्रयोग।
3. एनैक्सिमैंडर (मिलेटस): संभवतः विश्व का पहला मानचित्र बनाया; ‘नोमोन’ (सूर्य घड़ी) का प्रयोग।
4. हिकेटियस (मिलेटस, लगभग 550–476 ई.पू.): ‘गेस पीरियोडोस’ (पृथ्वी का वर्णन) लिखा, जिसमें यूरोप और एशिया का वर्णन है। कई विद्वान उन्हें ‘भूगोल का पिता’ मानते हैं।
5. हेरोडोटस (लगभग 484–425 ई.पू.): ‘इतिहास का पिता’; यात्राओं के आधार पर मिस्र, फ़ारस, सिथिया, बेबीलोन का वर्णन; नील नदी की बाढ़ और डेल्टा पर विचार (‘मिस्र नील का उपहार है’); इतिहास को भौगोलिक दृष्टि से लिखा।
6. पाइथागोरस और परमेनाइडीज़: दार्शनिक आधार पर पृथ्वी को गोलाकार माना (गोला सबसे पूर्ण आकृति)। परमेनाइडीज़ ने पृथ्वी को पाँच ताप कटिबंधों में बाँटा।
7. प्लेटो (427–347 ई.पू.): निगमनात्मक तर्क; पृथ्वी गोल है और ब्रह्मांड के केंद्र में है।
8. अरस्तू (384–322 ई.पू.): पृथ्वी के गोल होने के प्रमाण दिए—चंद्रग्रहण में पृथ्वी की वृत्ताकार छाया, उत्तर-दक्षिण जाने पर तारों की स्थिति में परिवर्तन। उन्होंने पृथ्वी को ‘टॉरिड’ (उष्ण—निर्जन), ‘टेम्परेट’ (शीतोष्ण—मानव निवास योग्य) और ‘फ़्रिजिड’ (शीत—निर्जन) कटिबंधों में बाँटा। उनके विचारों में पर्यावरण के मानव पर प्रभाव (नियतिवाद) के बीज मिलते हैं।
9. इरैटोस्थनीज़ (लगभग 276–194 ई.पू.): अलेक्ज़ेंड्रिया पुस्तकालय के प्रमुख; ‘ज्योग्राफ़ी’ शब्द का पहला प्रयोग; सायने (असवान) और अलेक्ज़ेंड्रिया में सूर्य की किरणों के कोण के अंतर से पृथ्वी की परिधि लगभग 2,52,000 स्टेडिया (लगभग 40,000 किमी के निकट) मापी—आश्चर्यजनक रूप से सटीक। अक्षांश-देशांतर जैसी रेखाओं वाला विश्व मानचित्र बनाया। इसलिए उन्हें ‘गणितीय भूगोल का पिता’ और कई बार ‘भूगोल का जनक’ कहा जाता है।
10. हिपार्कस (लगभग 190–120 ई.पू.): वृत्त को 360 अंशों में बाँटा; अक्षांश और देशांतर का ग्रिड प्रस्तावित किया; मानचित्र प्रक्षेप की समस्या पर विचार।
11. स्ट्रैबो (लगभग 64 ई.पू.–24 ई.): रोमन काल के यूनानी विद्वान; 17 खंडों वाला ग्रंथ ‘ज्योग्राफ़िका’ लिखा—तत्कालीन ज्ञात विश्व का प्रादेशिक वर्णन। प्रादेशिक भूगोल के प्रवर्तक माने जाते हैं।
12. टॉलेमी (लगभग 90–168 ई.): अलेक्ज़ेंड्रिया के; ‘अल्मागेस्ट’ (खगोल—भू-केंद्रीय ब्रह्मांड) और 8 खंडों वाली ‘ज्योग्राफ़िके हुफ़ेगेसिस’ (भूगोल का मार्गदर्शक) लिखी, जिसमें लगभग 8,000 स्थानों के अक्षांश-देशांतर, मानचित्र प्रक्षेप की विधियाँ और विश्व मानचित्र थे। उन्होंने पृथ्वी की परिधि को कम आँका और एशिया को बहुत बड़ा दिखाया—यही भूल बाद में कोलंबस को पश्चिम की ओर से भारत पहुँचने के प्रयास के लिए प्रेरित करने वाली मानी जाती है। टॉलेमी का ग्रंथ 1400 वर्षों तक मानक बना रहा।
मूल्यांकन: यूनानियों ने भूगोल को अंधविश्वास से मुक्त कर तर्क और मापन पर आधारित किया; पृथ्वी की गोलाई, परिधि, ताप कटिबंध, अक्षांश-देशांतर, मानचित्र और प्रादेशिक वर्णन—आधुनिक भूगोल की लगभग सभी नींवें यहीं रखी गईं।
`, 'Ancient Greek geographers', `
Ancient Greece is considered the birthplace of Western geography. Through trade, colonies and travel around the Mediterranean the Greeks gathered geographical knowledge and organised it through logic, philosophy and mathematics. Greek geography had two strands: (1) mathematical/astronomical geography (shape and size of the earth, latitude and longitude, maps) and (2) descriptive/literary geography (places, peoples and regions).
Main scholars:
1. Homer (c. 8th century BC): the Iliad and Odyssey describe the Mediterranean. He saw the earth as a flat disc surrounded by the river Oceanus and grouped winds into four directions. Some call him the "father of geography".
2. Thales of Miletus (c. 624–546 BC): everything is made of water; predicted a solar eclipse; used geometry.
3. Anaximander of Miletus: probably drew the first world map; used the gnomon (sundial).
4. Hecataeus of Miletus (c. 550–476 BC): wrote Ges Periodos ("journey round the earth"), describing Europe and Asia. Many regard him as the "father of geography".
5. Herodotus (c. 484–425 BC): the "father of history"; described Egypt, Persia, Scythia and Babylon from his travels; discussed the Nile floods and delta ("Egypt is the gift of the Nile"); wrote history from a geographical viewpoint.
6. Pythagoras and Parmenides: held on philosophical grounds that the earth is a sphere (the most perfect form). Parmenides divided the earth into five heat zones.
7. Plato (427–347 BC): deductive reasoning; a spherical earth at the centre of the universe.
8. Aristotle (384–322 BC): gave proofs of the earth's sphericity—the curved shadow of the earth in a lunar eclipse and the changing position of stars as one travels north or south. He divided the earth into torrid (hot—uninhabitable), temperate (habitable) and frigid (cold—uninhabitable) zones. The seeds of determinism appear in his ideas on the environment's influence on people.
9. Eratosthenes (c. 276–194 BC): head of the Library of Alexandria; first used the word "geography"; measured the earth's circumference as about 252,000 stadia (close to 40,000 km) from the difference in the sun's angle at Syene (Aswan) and Alexandria—remarkably accurate. He drew a world map with lines like latitude and longitude, and is called the "father of mathematical geography" and often the "father of geography".
10. Hipparchus (c. 190–120 BC): divided the circle into 360 degrees; proposed a grid of latitude and longitude; considered the problem of map projection.
11. Strabo (c. 64 BC–AD 24): a Greek of Roman times; wrote the 17-volume Geographica, a regional description of the known world. He is regarded as the founder of regional geography.
12. Ptolemy (c. AD 90–168): of Alexandria; wrote the Almagest (astronomy—a geocentric universe) and the eight-book Geographike Hyphegesis (Guide to Geography), with the latitude and longitude of about 8,000 places, methods of map projection and a world map. He underestimated the earth's circumference and made Asia too large—an error later thought to have encouraged Columbus to sail west for India. His work remained the standard for some 1,400 years.
Assessment: the Greeks freed geography from superstition and based it on reason and measurement. The sphericity and circumference of the earth, heat zones, latitude and longitude, maps and regional description—almost all the foundations of modern geography were laid here.
`);

t(1, 'प्राचीन रोमन भूगोलवेत्ता', `
रोमनों ने ईसा पूर्व दूसरी शताब्दी से भूमध्य सागर के चारों ओर विशाल साम्राज्य स्थापित किया, जो ब्रिटेन से मिस्र और स्पेन से मेसोपोटामिया तक फैला था। यूनानियों के विपरीत रोमन मूलतः व्यावहारिक लोग थे। उनकी रुचि सैद्धान्तिक प्रश्नों (जैसे पृथ्वी का आकार या परिधि) में कम और साम्राज्य के प्रशासन, सैन्य अभियानों, कर-संग्रह, सड़क निर्माण और व्यापार के लिए उपयोगी जानकारी में अधिक थी। इसलिए रोमन भूगोल मुख्यतः वर्णनात्मक, प्रादेशिक और उपयोगितावादी था। फिर भी रोमन काल में यूनानी ज्ञान संरक्षित और विस्तारित हुआ, क्योंकि अनेक यूनानी विद्वान रोमन साम्राज्य के अंतर्गत कार्य कर रहे थे।
रोमन भूगोल की विशेषताएँ:
1. सड़कें और यात्रा-विवरण: रोमनों ने लगभग 80,000 किमी से अधिक लंबी पक्की सड़कों का जाल बनाया (‘सभी रास्ते रोम की ओर जाते हैं’)। यात्रियों और सेनाओं के लिए ‘इटिनरेरियम’ (मार्ग-सूचियाँ) बनाई गईं, जिनमें स्थानों के नाम और उनके बीच की दूरियाँ थीं—जैसे ‘एंटोनाइन इटिनरेरी’।
2. मानचित्र: ‘प्यूटिंगर टेबल’ (Tabula Peutingeriana) रोमन सड़क-मानचित्र की बाद की प्रतिलिपि है—एक लंबी पट्टी पर सड़कें, नगर, विश्राम-स्थल और दूरियाँ; यह आकार में विकृत पर व्यावहारिक उपयोग के लिए बना था। सम्राट ऑगस्टस के मित्र मार्कस अग्रिप्पा ने साम्राज्य का विश्व मानचित्र बनवाया।
3. भूमि सर्वेक्षण: ‘सेंचुरिएशन’ प्रणाली द्वारा कृषि भूमि को वर्गाकार खंडों में बाँटना; ‘ग्रोमा’ नामक सर्वेक्षण उपकरण।
4. जनगणना और प्रशासनिक प्रांत।
प्रमुख विद्वान:
1. स्ट्रैबो (लगभग 64 ई.पू.–24 ई.): जन्म से यूनानी (अमासिया, आधुनिक तुर्की) पर रोमन साम्राज्य के नागरिक। 17 खंडों की ‘ज्योग्राफ़िका’ में स्पेन, गॉल (फ़्रांस), ब्रिटेन, इटली, ग्रीस, एशिया माइनर, फ़ारस, भारत, मिस्र और लीबिया का प्रादेशिक वर्णन किया। उन्होंने भूगोल को राजनेताओं और प्रशासकों के लिए उपयोगी विषय माना। ज्वालामुखी, भूकंप और नदी-निक्षेप पर भी विचार किए। प्रादेशिक भूगोल के पिता।
2. पोम्पोनियस मेला (लगभग 43 ई.): लैटिन में लिखित पहला भौगोलिक ग्रंथ ‘डी कोरोग्राफ़िया’—तीन खंडों में ज्ञात विश्व का संक्षिप्त वर्णन; पृथ्वी को पाँच कटिबंधों में बाँटा और दक्षिणी गोलार्ध में ‘एंटीक्थोन्स’ (दूसरे लोगों) के निवास की कल्पना की।
3. प्लिनी द एल्डर (23–79 ई.): 37 खंडों का विश्वकोश ‘नेचुरलिस हिस्टोरिया’, जिसके चार खंड भूगोल पर हैं; लगभग 2,000 ग्रंथों से संकलित तथ्य। वेसुवियस ज्वालामुखी विस्फोट (79 ई.) के अवलोकन के दौरान मृत्यु।
4. टॉलेमी (लगभग 90–168 ई.): अलेक्ज़ेंड्रिया (रोमन मिस्र) में कार्य किया; ‘ज्योग्राफ़िया’ और ‘अल्मागेस्ट’ के रचनाकार; अक्षांश-देशांतर तालिका, शंक्वाकार प्रक्षेप और विश्व मानचित्र। रोमन काल में यूनानी गणितीय भूगोल का चरमोत्कर्ष।
5. सेनेका: भूकंप, नदियों और जल-चक्र पर विचार; ज्यूलियस सीज़र (‘गॉलिक युद्ध’ में गॉल के प्रदेशों का वर्णन) और टैसिटस (‘जर्मेनिया’ में जर्मन जनजातियों का वर्णन) ने भी भौगोलिक जानकारी दी।
रोमन योगदान का मूल्यांकन:
• सकारात्मक: साम्राज्य के विस्तार से ज्ञात विश्व का दायरा बढ़ा; प्रादेशिक और व्यावहारिक भूगोल का विकास; सड़कें, मार्ग-सूचियाँ, भूमि सर्वेक्षण और प्रशासनिक मानचित्रण; यूनानी ज्ञान का संरक्षण और लैटिन भाषा में प्रसार, जिससे यह ज्ञान मध्यकालीन यूरोप तक पहुँचा।
• सीमाएँ: सैद्धान्तिक और गणितीय भूगोल में बहुत कम मौलिक योगदान; वर्णन में अनेक अप्रमाणित और काल्पनिक बातें; मानचित्र विकृत।
अंधकार युग: 5वीं शताब्दी में पश्चिमी रोमन साम्राज्य के पतन के बाद यूरोप में ‘अंधकार युग’ आया, जब चर्च के प्रभाव में पृथ्वी को पुनः चपटा मानने वाले ‘टी-ओ’ मानचित्र (यरुशलम केंद्र में) बने। इस काल में भौगोलिक ज्ञान को अरब विद्वानों ने सुरक्षित रखा और आगे बढ़ाया।
`, 'Ancient Roman geographers', `
From the second century BC the Romans built a vast empire around the Mediterranean, from Britain to Egypt and Spain to Mesopotamia. Unlike the Greeks, the Romans were essentially practical. They cared less about theoretical questions (the shape or circumference of the earth) and more about information useful for administration, military campaigns, taxation, road building and trade. Roman geography was therefore mainly descriptive, regional and utilitarian. Still, Greek knowledge was preserved and extended in Roman times, since many Greek scholars worked within the empire.
Features of Roman geography:
1. Roads and itineraries: the Romans built over 80,000 km of paved roads ("all roads lead to Rome"). For travellers and armies they compiled itineraria—lists of places and distances—such as the Antonine Itinerary.
2. Maps: the Peutinger Table (Tabula Peutingeriana) is a later copy of a Roman road map—a long strip showing roads, towns, rest stations and distances, distorted in shape but practical. Marcus Agrippa, friend of Emperor Augustus, had a world map of the empire made.
3. Land survey: centuriation divided farmland into square blocks, using a survey instrument called the groma.
4. Censuses and administrative provinces.
Main scholars:
1. Strabo (c. 64 BC–AD 24): Greek by birth (Amasia, modern Turkey) but a Roman citizen. His 17-volume Geographica described Spain, Gaul (France), Britain, Italy, Greece, Asia Minor, Persia, India, Egypt and Libya region by region. He saw geography as useful to statesmen and administrators and discussed volcanoes, earthquakes and river deposits. Father of regional geography.
2. Pomponius Mela (c. AD 43): wrote the first geographical work in Latin, De Chorographia—a short description of the known world in three books; he divided the earth into five zones and imagined "Antichthones" (other people) living in the southern hemisphere.
3. Pliny the Elder (AD 23–79): his 37-volume encyclopaedia Naturalis Historia includes four books on geography, compiled from about 2,000 works. He died observing the eruption of Vesuvius (AD 79).
4. Ptolemy (c. AD 90–168): worked in Alexandria (Roman Egypt); author of the Geography and the Almagest, with tables of latitude and longitude, a conic projection and a world map—the peak of Greek mathematical geography in the Roman period.
5. Seneca wrote on earthquakes, rivers and the water cycle; Julius Caesar (the Gallic War, describing the regions of Gaul) and Tacitus (Germania, describing German tribes) also gave geographical information.
Assessment:
• Positive: the empire widened the known world; regional and practical geography developed; roads, itineraries, land survey and administrative mapping; Greek knowledge was preserved and spread in Latin, reaching medieval Europe.
• Limits: little original work in theoretical and mathematical geography; many unverified and fanciful details; distorted maps.
Dark Ages: after the fall of the Western Roman Empire in the fifth century Europe entered the "Dark Ages". Under Church influence the earth was again shown flat on T–O maps with Jerusalem at the centre. In this period Arab scholars preserved and advanced geographical knowledge.
`);

t(1, 'अरब भूगोलवेत्ताओं का योगदान', `
पृष्ठभूमि: 7वीं शताब्दी में इस्लाम के उदय के बाद अरबों का साम्राज्य स्पेन से मध्य एशिया और सिंध तक फैल गया। जब यूरोप ‘अंधकार युग’ (लगभग 500–1500 ई.) में था, तब अरब जगत (बगदाद, दमिश्क, काहिरा, कॉर्डोबा) ज्ञान-विज्ञान का केंद्र बना। बगदाद के ‘बैत-अल-हिकमा’ (ज्ञान का घर, अब्बासी ख़लीफ़ा अल-मामून, 9वीं शताब्दी) में यूनानी (टॉलेमी, अरस्तू), फ़ारसी और भारतीय (आर्यभट, ब्रह्मगुप्त) ग्रंथों का अरबी में अनुवाद हुआ।
भौगोलिक ज्ञान बढ़ने के कारण: (1) विशाल साम्राज्य का प्रशासन और कर-व्यवस्था; (2) हज यात्रा—मक्का की दिशा (क़िबला) और दूरी जानना; (3) स्थल और समुद्री व्यापार—भारत, चीन, पूर्वी अफ़्रीका तक; (4) अरब नाविकों का मानसूनी पवनों का ज्ञान; (5) यूनानी और भारतीय ज्ञान का संगम।
प्रमुख अरब भूगोलवेत्ता:
1. अल-ख़्वारिज़्मी (9वीं शताब्दी): गणितज्ञ (‘एल्गोरिद्म’ और ‘अलजेब्रा’ शब्द इन्हीं से); ‘सूरत-अल-अर्द’ (पृथ्वी का स्वरूप) में टॉलेमी की तालिका को संशोधित कर लगभग 2,400 स्थानों के अक्षांश-देशांतर दिए; अल-मामून के आदेश पर पृथ्वी की परिधि का मापन।
2. इब्न ख़ुर्दादबेह (9वीं शताब्दी): ‘किताब-अल-मसालिक वल-ममालिक’ (मार्गों और राज्यों की पुस्तक)—डाक और व्यापार मार्गों का विवरण; भारत और चीन तक के मार्ग।
3. अल-मसूदी (लगभग 896–956 ई.): ‘अरब का हेरोडोटस’; भारत, श्रीलंका, चीन, पूर्वी अफ़्रीका की यात्राएँ; ‘मुरूज-अल-ज़हब’ (सोने की घास के मैदान) में ऐतिहासिक-भौगोलिक वर्णन; मानसून और समुद्री धाराओं का वर्णन; पर्यावरण और मानव स्वभाव के संबंध पर विचार।
4. अल-मक़दिसी (10वीं शताब्दी): इस्लामी प्रदेशों का क्षेत्र-अवलोकन पर आधारित वर्णन; जलवायु प्रदेशों की अवधारणा; अपनी यात्राओं को प्रमुख स्रोत बनाया।
5. अल-बेरूनी (973–1048 ई.): महान वैज्ञानिक, गज़नी के महमूद के साथ भारत आए; संस्कृत सीखी और ‘किताब-उल-हिंद’ (तहक़ीक़-मा-लिल-हिंद) में भारत के भूगोल, खगोल, धर्म, समाज और रीति-रिवाजों का निष्पक्ष वर्णन किया। गंगा मैदान के जलोढ़ निक्षेप से बनने की व्याख्या की। पर्वत की ऊँचाई और क्षितिज के कोण से पृथ्वी की त्रिज्या मापी।
6. अल-इदरीसी (1100–1165 ई.): सिसिली के नॉर्मन राजा रोजर द्वितीय के लिए विश्व का वर्णन और प्रसिद्ध मानचित्र ‘तबुला रोजेरियाना’ (1154) बनाया—उस समय का सबसे सटीक विश्व मानचित्र, जिसमें दक्षिण ऊपर था; पृथ्वी को सात जलवायु कटिबंधों में बाँटा।
7. याक़ूत अल-हमवी (13वीं शताब्दी): ‘मुअजम-अल-बुलदान’—स्थानों का भौगोलिक शब्दकोश (गज़ेटियर)।
8. इब्न बतूता (1304–1369 ई.): मोरक्को के महान यात्री; लगभग 30 वर्षों (1325–1354) में उत्तर अफ़्रीका, पश्चिम एशिया, मध्य एशिया, भारत (मुहम्मद बिन तुग़लक़ के दरबार में क़ाज़ी), मालदीव, चीन और पश्चिम अफ़्रीका (माली) की लगभग 1,20,000 किमी यात्रा; यात्रा-वृत्तांत ‘रिहला’।
9. इब्न ख़लदून (1332–1406 ई.): ‘मुक़द्दिमा’ (1377) में इतिहास-दर्शन और समाज पर पर्यावरण, विशेषकर जलवायु, के प्रभाव का विश्लेषण—उष्ण जलवायु वाले लोगों के स्वभाव पर विचार (नियतिवाद का प्रारंभिक रूप); घुमंतू और स्थायी समाजों का चक्र (‘असबिय्या’—सामूहिक एकता)। समाजशास्त्र का अग्रदूत।
अरबों का योगदान—सारांश: (1) यूनानी ज्ञान का संरक्षण और अनुवाद, जो बाद में (12वीं शताब्दी के बाद) लैटिन में अनूदित होकर यूरोपीय पुनर्जागरण का आधार बना; (2) भारतीय अंक प्रणाली और गणित का पश्चिम तक प्रसार; (3) यात्रा-आधारित प्रादेशिक वर्णन; (4) जलवायु कटिबंधों का विचार; (5) एस्ट्रोलेब, कंपास और नौवहन तकनीक का विकास; (6) मानसून और हिंद महासागर के समुद्री मार्गों का ज्ञान—वास्को डी गामा को भारत तक मार्गदर्शन एक अरब/गुजराती नाविक (परंपरानुसार इब्न माजिद) ने दिया; (7) मानव-पर्यावरण संबंध पर विचार।
`, 'Contribution of Arab geographers', `
Background: after the rise of Islam in the seventh century the Arab empire stretched from Spain to Central Asia and Sindh. While Europe was in its "Dark Ages" (c. 500–1500), the Arab world (Baghdad, Damascus, Cairo, Córdoba) became the centre of learning. In Baghdad's Bait al-Hikma (House of Wisdom, under the Abbasid caliph al-Ma'mun, ninth century) Greek (Ptolemy, Aristotle), Persian and Indian (Aryabhata, Brahmagupta) works were translated into Arabic.
Why geographical knowledge grew: (1) administering and taxing a vast empire; (2) the Hajj—knowing the direction (qibla) and distance of Mecca; (3) overland and sea trade as far as India, China and East Africa; (4) Arab sailors' knowledge of the monsoon winds; (5) the meeting of Greek and Indian knowledge.
Main Arab geographers:
1. Al-Khwarizmi (ninth century): mathematician ("algorithm" and "algebra" derive from him); his Surat al-Ard (Picture of the Earth) revised Ptolemy's tables, giving the coordinates of about 2,400 places; he measured the earth's circumference for al-Ma'mun.
2. Ibn Khordadbeh (ninth century): Kitab al-Masalik wa'l-Mamalik (Book of Roads and Kingdoms)—postal and trade routes as far as India and China.
3. Al-Masudi (c. 896–956): the "Herodotus of the Arabs"; travelled to India, Sri Lanka, China and East Africa; his Muruj al-Dhahab (Meadows of Gold) combines history and geography and describes the monsoon and ocean currents; he discussed the link between environment and human character.
4. Al-Maqdisi (tenth century): described Islamic lands from field observation; developed the idea of climatic regions; used his own travels as his main source.
5. Al-Biruni (973–1048): a great scientist who came to India with Mahmud of Ghazni, learned Sanskrit and wrote Kitab al-Hind (Tahqiq ma li'l-Hind), an impartial account of India's geography, astronomy, religion, society and customs. He explained the Ganga plain as built of alluvial deposits and measured the earth's radius from a mountain's height and the angle of the horizon.
6. Al-Idrisi (1100–1165): for the Norman king Roger II of Sicily he wrote a world description and drew the famous Tabula Rogeriana (1154)—the most accurate world map of its time, with south at the top—dividing the earth into seven climatic zones.
7. Yaqut al-Hamawi (thirteenth century): Mu'jam al-Buldan—a geographical dictionary (gazetteer) of places.
8. Ibn Battuta (1304–1369): the great Moroccan traveller; over about 30 years (1325–1354) he covered some 120,000 km across North Africa, West and Central Asia, India (a qazi at Muhammad bin Tughlaq's court), the Maldives, China and West Africa (Mali); his travel account is the Rihla.
9. Ibn Khaldun (1332–1406): his Muqaddimah (1377) analysed the philosophy of history and the influence of environment, especially climate, on society and the character of peoples in hot climates (an early form of determinism), and the cycle of nomadic and settled societies (asabiyya—group solidarity). A forerunner of sociology.
Summary of the Arab contribution: (1) preserving and translating Greek knowledge, which was later (after the twelfth century) translated into Latin and fed the European Renaissance; (2) carrying Indian numerals and mathematics to the West; (3) travel-based regional description; (4) the idea of climatic zones; (5) the astrolabe, compass and navigation; (6) knowledge of the monsoon and Indian Ocean sea routes—tradition holds that an Arab/Gujarati pilot (Ibn Majid) guided Vasco da Gama to India; (7) reflection on the human–environment relationship.
`);

t(2, 'पुनर्जागरण एवं अठारहवीं शताब्दी का भूगोल', `
पुनर्जागरण (लगभग 15वीं–17वीं शताब्दी): यूरोप में मध्यकाल के धार्मिक बंधनों से मुक्त होकर तर्क, प्रयोग और मानवतावाद पर आधारित ज्ञान का पुनर्जन्म ‘पुनर्जागरण’ कहलाता है। भूगोल के लिए इसके तीन प्रमुख कारण बने—(1) अरबी से लैटिन में अनूदित टॉलेमी की ‘ज्योग्राफ़ी’ का पुनः प्रचार (1406 में लैटिन अनुवाद; मुद्रणालय के आविष्कार—गुटेनबर्ग, लगभग 1450—के बाद व्यापक प्रसार); (2) नौवहन तकनीक—चुंबकीय कंपास, एस्ट्रोलेब, कैरावेल जहाज़; (3) 1453 में उस्मानी तुर्कों द्वारा कुस्तुंतुनिया पर अधिकार से एशिया के स्थल व्यापार मार्ग बंद होना, जिससे समुद्री मार्ग खोजने की प्रेरणा मिली।
महान खोजों का युग:
• पुर्तगाल के राजकुमार हेनरी ‘द नेविगेटर’ ने नाविक विद्यालय स्थापित किया और अफ़्रीका के पश्चिमी तट की खोज करवाई।
• बार्थोलोम्यू डियाज़ (1488)—अफ़्रीका के दक्षिणी छोर ‘केप ऑफ़ गुड होप’ तक।
• क्रिस्टोफ़र कोलंबस (1492)—स्पेन की सहायता से पश्चिम की ओर चलकर अमेरिका (वेस्ट इंडीज़) पहुँचे, जिसे वे भारत समझते रहे।
• वास्को डी गामा (1498)—केप ऑफ़ गुड होप होकर कालीकट (भारत) तक समुद्री मार्ग।
• अमेरिगो वेस्पुची—नई भूमि को ‘नया विश्व’ बताया; उनके नाम पर ‘अमेरिका’ नाम।
• फ़र्डिनेंड मैगलन (1519–1522)—पृथ्वी की पहली परिक्रमा (उनके दल ने पूरी की)—पृथ्वी के गोल होने का व्यावहारिक प्रमाण; प्रशांत महासागर का नामकरण।
• बाद में जेम्स कुक (18वीं शताब्दी)—प्रशांत, ऑस्ट्रेलिया, न्यूज़ीलैंड, अंटार्कटिक वृत्त तक; ‘दक्षिणी महाद्वीप’ (टेरा ऑस्ट्रेलिस) के मिथक का अंत।
मानचित्रकला की क्रांति:
• मार्टिन बेहाइम (1492)—सबसे पुराना उपलब्ध ग्लोब।
• वाल्डसीमुलर (1507)—मानचित्र पर पहली बार ‘अमेरिका’ नाम।
• गेरार्डस मर्केटर (1569)—नौवहन के लिए ‘मर्केटर प्रक्षेप’ (बेलनाकार, शुद्ध आकृति वाला—दिशा की सीधी रेखाएँ); ‘एटलस’ शब्द का प्रयोग।
• अब्राहम ऑर्टेलियस (1570)—‘थिएट्रम ऑर्बिस टेरारम’—पहला आधुनिक एटलस।
• कोपरनिकस (1543)—सूर्य-केंद्रीय सिद्धांत; गैलीलियो और केप्लर ने इसे पुष्ट किया।
पुनर्जागरण कालीन भौगोलिक चिंतन:
• सेबेस्टियन मुंस्टर—‘कॉस्मोग्राफ़िया’ (1544)—विश्व का वर्णन।
• फ़िलिप क्लूवेरियस (1580–1622)—‘इंट्रोडक्शन टू यूनिवर्सल ज्योग्राफ़ी’; ऐतिहासिक भूगोल के अग्रदूत।
• बर्नहार्ड वेरेनियस (1622–1650): डच-जर्मन विद्वान; ‘ज्योग्राफ़िया जनरलिस’ (1650) में भूगोल को ‘सामान्य (क्रमबद्ध) भूगोल’—पृथ्वी के सामान्य नियम, गणितीय और भौतिक पक्ष—और ‘विशिष्ट (प्रादेशिक) भूगोल’—अलग-अलग देशों का वर्णन—में बाँटा। यही ‘सामान्य बनाम प्रादेशिक’ द्वैत का आरंभ है। न्यूटन ने इस पुस्तक का संपादन कर कैंब्रिज में पढ़ाया।
अठारहवीं शताब्दी का भूगोल (ज्ञानोदय काल):
1. इमैनुअल कांट (1724–1804): जर्मन दार्शनिक; कोनिग्सबर्ग विश्वविद्यालय में लगभग 40 वर्षों (1756–1796) तक ‘भौतिक भूगोल’ पढ़ाया। उन्होंने ज्ञान का वर्गीकरण किया—तार्किक (विषय के आधार पर) और भौतिक (समय और स्थान के आधार पर)। इतिहास समय के अनुसार और भूगोल स्थान के अनुसार घटनाओं का वर्णन करता है; इसलिए भूगोल एक ‘क्षेत्र-वर्णनी’ (कोरोलॉजिकल) विज्ञान है। कांट ने भूगोल को दर्शन में सम्मानजनक स्थान दिलाया; हेटनर और हार्टशोर्न ने इसी विचार को आगे बढ़ाया।
2. फ़िलिप बुआश (फ़्रांस): ‘नदी बेसिन’ और जलविभाजक को प्रदेश की प्राकृतिक इकाई माना—‘शुद्ध भूगोल’ (रीन ज्योग्राफ़ी) की धारणा, जिसमें प्रदेशों का निर्धारण राजनीतिक सीमाओं के बजाय प्राकृतिक सीमाओं से हो।
3. एंटन फ़्रेडरिक बुशिंग (जर्मनी): ‘न्यू एर्डबेश्राइबुंग’—यूरोप के देशों का सांख्यिकीय-राजनीतिक वर्णन (‘राज्य भूगोल’)।
4. मोंटेस्क्यू (फ़्रांस, ‘द स्पिरिट ऑफ़ लॉज़’, 1748)—जलवायु का मानव स्वभाव और शासन-व्यवस्था पर प्रभाव (नियतिवादी विचार)।
5. जॉर्ज फ़ोर्स्टर—कुक के साथ यात्रा; हम्बोल्ट के गुरु।
6. वैज्ञानिक अभियान—फ़्रांसीसी अकादमी द्वारा पृथ्वी के आकार का मापन (ध्रुवों पर चपटी—न्यूटन के सिद्धांत की पुष्टि); हैरिसन के क्रोनोमीटर (1760 के दशक) से समुद्र में देशांतर का सटीक निर्धारण; त्रिकोणमितीय सर्वेक्षण (फ़्रांस का कैसिनी मानचित्र)।
महत्व: इस काल में भूगोल ने कल्पना से तथ्य, वर्णन से मापन और ज्ञात विश्व से संपूर्ण विश्व की ओर यात्रा की। ज्ञात विश्व के लगभग पूरे मानचित्र तैयार हो गए। इसी पृष्ठभूमि पर 19वीं शताब्दी में हम्बोल्ट और रिटर ने ‘आधुनिक वैज्ञानिक भूगोल’ की नींव रखी (von Humboldt, 1845; Ritter, 1817)।
`, 'Renaissance and eighteenth-century geography', `
The Renaissance (c. fifteenth–seventeenth centuries) was Europe's rebirth of knowledge based on reason, experiment and humanism, free of medieval religious constraints. For geography three causes stand out: (1) Ptolemy's Geography, translated from Arabic into Latin (1406), spread widely after the printing press (Gutenberg, c. 1450); (2) navigation technology—the magnetic compass, astrolabe and caravel; (3) the Ottoman capture of Constantinople in 1453 closed overland trade routes to Asia and spurred the search for sea routes.
Age of Discovery:
• Prince Henry "the Navigator" of Portugal founded a school of navigation and sponsored exploration of Africa's west coast.
• Bartolomeu Dias (1488) reached the Cape of Good Hope.
• Christopher Columbus (1492), sailing west for Spain, reached America (the West Indies), which he believed was India.
• Vasco da Gama (1498) found the sea route round the Cape to Calicut, India.
• Amerigo Vespucci called the new lands a "New World"; "America" is named after him.
• Ferdinand Magellan (1519–1522) led the first circumnavigation (completed by his crew)—practical proof that the earth is round; he named the Pacific.
• Later James Cook (eighteenth century) explored the Pacific, Australia, New Zealand and the Antarctic Circle, ending the myth of a great southern continent (Terra Australis).
Revolution in cartography:
• Martin Behaim (1492): the oldest surviving globe.
• Waldseemüller (1507): first map to use the name "America".
• Gerardus Mercator (1569): the Mercator projection for navigation (cylindrical, conformal—lines of constant bearing are straight); he used the word "atlas".
• Abraham Ortelius (1570): Theatrum Orbis Terrarum—the first modern atlas.
• Copernicus (1543): the heliocentric theory, confirmed by Galileo and Kepler.
Renaissance geographical thought:
• Sebastian Münster: Cosmographia (1544), a description of the world.
• Philipp Cluverius (1580–1622): Introduction to Universal Geography; a forerunner of historical geography.
• Bernhard Varenius (1622–1650): a Dutch-German scholar whose Geographia Generalis (1650) divided geography into general (systematic) geography—general laws, mathematical and physical aspects—and special (regional) geography—descriptions of particular countries. This began the "general versus regional" dualism. Newton edited the book and taught from it at Cambridge.
Eighteenth century (the Enlightenment):
1. Immanuel Kant (1724–1804): the German philosopher taught physical geography at Königsberg for about 40 years (1756–1796). He classified knowledge as logical (by subject) and physical (by time and space). History describes events in time and geography in space, so geography is a chorological science. Kant gave geography a respected place in philosophy; Hettner and Hartshorne built on this.
2. Philippe Buache (France): treated river basins and watersheds as natural regional units—the idea of "pure geography" (reine Geographie), defining regions by natural rather than political boundaries.
3. Anton Friedrich Büsching (Germany): Neue Erdbeschreibung—statistical-political descriptions of European states ("state geography").
4. Montesquieu (France, The Spirit of the Laws, 1748): the influence of climate on human character and forms of government (deterministic ideas).
5. Georg Forster: sailed with Cook; Humboldt's mentor.
6. Scientific expeditions: the French Academy measured the earth's shape (flattened at the poles—confirming Newton); Harrison's chronometer (1760s) allowed accurate longitude at sea; triangulation surveys (the Cassini map of France).
Significance: in this period geography moved from imagination to fact, from description to measurement and from the known world to the whole world. Nearly the whole world was mapped. On this basis Humboldt and Ritter laid the foundations of modern scientific geography in the nineteenth century.
`);

t(2, 'प्राचीन भारत में भौगोलिक चिंतन', `
प्राचीन भारत में ‘भूगोल’ एक अलग विषय के रूप में विकसित नहीं हुआ, पर वेद, उपनिषद, पुराण, महाकाव्य, ज्योतिष ग्रंथ, बौद्ध-जैन साहित्य और अर्थशास्त्र में समृद्ध भौगोलिक ज्ञान बिखरा मिलता है। ‘भूगोल’ शब्द ही पृथ्वी के गोल होने की धारणा को दर्शाता है। एस.एम. अली की पुस्तक ‘द ज्योग्राफ़ी ऑफ़ द पुराणाज़’ (1966) इस विषय का प्रमुख अध्ययन है।
1. वैदिक साहित्य (लगभग 1500–600 ई.पू.): ऋग्वेद में सप्त सिंधु क्षेत्र की नदियों—सिंधु, सरस्वती, शुतुद्री (सतलुज), विपाशा (ब्यास), परुष्णी (रावी), असिक्नी (चिनाब), वितस्ता (झेलम)—का वर्णन, ‘नदी सूक्त’; ऋतुओं, वर्षा, बादल, पवन (मरुत), सूर्य और पृथ्वी की उपासना; पृथ्वी सूक्त (अथर्ववेद) में ‘माता भूमिः पुत्रोऽहं पृथिव्याः’—पृथ्वी के प्रति पर्यावरणीय दृष्टि। वैदिक काल में छह ऋतुओं का विभाजन।
2. पौराणिक ब्रह्मांड-भूगोल: पुराणों (विष्णु, वायु, मत्स्य, मार्कंडेय, ब्रह्मांड पुराण) में पृथ्वी को सात द्वीपों—जंबू, प्लक्ष, शाल्मलि, कुश, क्रौंच, शाक और पुष्कर—में बँटा बताया गया, जो सात समुद्रों से घिरे हैं। केंद्र में जंबूद्वीप, जिसके मध्य में ‘मेरु’ पर्वत। जंबूद्वीप के नौ ‘वर्ष’ (प्रदेश) में ‘भारतवर्ष’ एक है। एस.एम. अली ने इन द्वीपों की पहचान वास्तविक भू-भागों से करने का प्रयास किया (जैसे जंबूद्वीप—भारत और आसपास, मेरु—पामीर गाँठ)। भारतवर्ष के सात ‘कुल पर्वत’—महेंद्र, मलय, सह्य, शुक्तिमान, ऋक्ष, विंध्य और पारियात्र—तथा इनसे निकलने वाली नदियों का वर्णन। भारतवर्ष को नौ खंडों और जनपदों में बाँटा गया।
3. महाकाव्य: रामायण (उत्तर से दक्षिण भारत, श्रीलंका तक की यात्रा, किष्किंधा कांड में सुग्रीव द्वारा चारों दिशाओं के भूगोल का वर्णन) और महाभारत (भीष्म पर्व में जंबूद्वीप और भारतवर्ष का वर्णन, जनपदों की सूची, तीर्थयात्रा पर्व)।
4. खगोल और गणितीय भूगोल:
• आर्यभट (476–550 ई.): ‘आर्यभटीय’ (499 ई.) में बताया कि पृथ्वी गोल है और अपनी धुरी पर घूमती है, जिससे दिन-रात होते हैं; ग्रहणों की वैज्ञानिक व्याख्या (पृथ्वी और चंद्रमा की छाया); पृथ्वी की परिधि का काफ़ी सटीक अनुमान; π का मान लगभग 3.1416।
• वराहमिहिर (6वीं शताब्दी): ‘बृहत्संहिता’ में मौसम, वर्षा का पूर्वानुमान, भूकंप, भूजल की खोज (‘दकार्गल’ अध्याय), वनस्पति, वास्तु; ‘पंचसिद्धांतिका’ में खगोल।
• ब्रह्मगुप्त (‘ब्रह्मस्फुटसिद्धांत’, 628 ई.), भास्कराचार्य द्वितीय (‘सिद्धांत शिरोमणि’, 1150—पृथ्वी की आकर्षण शक्ति का उल्लेख), ‘सूर्य सिद्धांत’—उज्जयिनी से गुज़रने वाली प्रधान याम्योत्तर रेखा (‘लंका-उज्जयिनी रेखा’)।
5. कौटिल्य का ‘अर्थशास्त्र’ (लगभग 4वीं शताब्दी ई.पू.): भूमि का वर्गीकरण, कृषि, सिंचाई, खनिज (आकर), वन, व्यापार मार्ग, बंदरगाह, वर्षा मापन (वर्षामान—‘कुंड’), जनपद और दुर्ग की अवस्थिति—आर्थिक और राजनीतिक भूगोल का प्राचीन ग्रंथ।
6. साहित्य और यात्रा: कालिदास के ‘मेघदूत’ में रामगिरि (मध्य भारत) से अलका (हिमालय) तक मानसूनी बादल का मार्ग—मानसून की दिशा और भारत के भू-दृश्यों का काव्यात्मक पर सटीक वर्णन; ‘रघुवंश’ में दिग्विजय मार्ग। विदेशी यात्रियों—मेगस्थनीज़ (‘इंडिका’), फ़ाह्यान, ह्वेनसांग (7वीं शताब्दी) और अल-बेरूनी—के विवरण।
7. चिकित्सा भूगोल: आयुर्वेद (चरक, सुश्रुत) में ऋतुचर्या, जलवायु और देश (भूमि—जांगल, आनूप, साधारण) के अनुसार स्वास्थ्य और रोग।
मूल्यांकन: प्राचीन भारतीय भौगोलिक चिंतन की विशेषताएँ—पृथ्वी की गोलाई और घूर्णन का ज्ञान, मानसून और ऋतुओं की गहरी समझ, प्रकृति-पूजा और पर्यावरण संरक्षण की भावना, प्रादेशिक विभाजन (जनपद), तीर्थों के माध्यम से सांस्कृतिक-भौगोलिक एकता। सीमा यह थी कि यह ज्ञान धर्म, ज्योतिष और पौराणिक कथाओं के साथ मिला हुआ था और व्यवस्थित वैज्ञानिक विषय के रूप में विकसित नहीं हुआ।
`, 'Geographical thought in ancient India', `
Geography did not develop as a separate subject in ancient India, but rich geographical knowledge is scattered through the Vedas, Upanishads, Puranas, epics, astronomical texts, Buddhist and Jain literature and the Arthashastra. The word bhugol itself expresses the idea of a round earth. S.M. Ali's The Geography of the Puranas (1966) is the major study.
1. Vedic literature (c. 1500–600 BC): the Rigveda describes the rivers of the Sapta Sindhu—Sindhu, Saraswati, Shutudri (Sutlej), Vipasha (Beas), Parushni (Ravi), Asikni (Chenab), Vitasta (Jhelum)—in the Nadi Sukta; it reveres seasons, rain, clouds, winds (Maruts), the sun and the earth. The Prithvi Sukta of the Atharvaveda says, "The earth is my mother, I am her son"—an environmental outlook. Six seasons were recognised.
2. Puranic cosmography: the Puranas (Vishnu, Vayu, Matsya, Markandeya, Brahmanda) divide the earth into seven dvipas—Jambu, Plaksha, Shalmali, Kusha, Krauncha, Shaka and Pushkara—ringed by seven seas. Jambudvipa is at the centre with Mount Meru in its middle; Bharatavarsha is one of its nine varshas (regions). S.M. Ali tried to identify these with real lands (Jambudvipa—India and its surroundings; Meru—the Pamir Knot). The seven kula parvatas of Bharatavarsha—Mahendra, Malaya, Sahya, Shuktiman, Riksha, Vindhya and Pariyatra—and the rivers rising from them are described, and Bharatavarsha is divided into nine parts and janapadas.
3. The epics: the Ramayana (a journey from north India to Sri Lanka; in the Kishkindha Kanda Sugriva describes the geography of the four directions) and the Mahabharata (the Bhishma Parva describes Jambudvipa and Bharatavarsha and lists janapadas; the Tirthayatra Parva).
4. Astronomy and mathematical geography:
• Aryabhata (476–550): the Aryabhatiya (499) states that the earth is round and rotates on its axis, causing day and night; explains eclipses scientifically (shadows of earth and moon); estimates the earth's circumference fairly accurately; gives π as about 3.1416.
• Varahamihira (sixth century): the Brihat Samhita covers weather, rain forecasting, earthquakes, finding groundwater (the Dakargala chapter), plants and architecture; the Panchasiddhantika covers astronomy.
• Brahmagupta (Brahmasphutasiddhanta, 628), Bhaskaracharya II (Siddhanta Shiromani, 1150—mentions the earth's power of attraction) and the Surya Siddhanta, with a prime meridian through Ujjayini (the Lanka–Ujjayini line).
5. Kautilya's Arthashastra (c. fourth century BC): land classification, agriculture, irrigation, mines, forests, trade routes, ports, rainfall measurement (rain gauges), and the location of janapadas and forts—an ancient text of economic and political geography.
6. Literature and travel: Kalidasa's Meghaduta traces a monsoon cloud from Ramagiri (central India) to Alaka (Himalaya)—a poetic yet accurate account of the monsoon's direction and India's landscapes; the Raghuvamsha traces a route of conquest. Foreign travellers—Megasthenes (Indica), Faxian, Xuanzang (seventh century) and al-Biruni—left accounts.
7. Medical geography: Ayurveda (Charaka, Sushruta) links health and disease to seasons (ritucharya), climate and type of land (jangala, anupa, sadharana).
Assessment: ancient Indian thought knew of the earth's roundness and rotation, understood the monsoon and seasons deeply, revered nature and conservation, divided land into regions (janapadas) and built cultural-geographical unity through pilgrimage. Its limitation was that this knowledge was mixed with religion, astrology and myth and did not grow into a systematic science.
`);

t(2, 'आधुनिक भारत में भूगोल का विकास एवं प्रमुख भारतीय भूगोलवेत्ता', `
आधुनिक भारत में भूगोल का विकास तीन चरणों में देखा जा सकता है—(1) औपनिवेशिक काल में सर्वेक्षण और मानचित्रण; (2) बीसवीं सदी के आरंभ में विश्वविद्यालयों में भूगोल का शिक्षण; (3) स्वतंत्रता के बाद अनुसंधान, प्रादेशिक नियोजन और आधुनिक तकनीकों का विकास।
1. औपनिवेशिक काल—सर्वेक्षण और मानचित्रण: ईस्ट इंडिया कंपनी को प्रशासन, राजस्व और सेना के लिए मानचित्रों की आवश्यकता थी। 1767 में ‘भारतीय सर्वेक्षण विभाग’ (सर्वे ऑफ़ इंडिया) की स्थापना हुई; जेम्स रेनेल पहले सर्वेयर-जनरल थे, जिन्होंने बंगाल के मानचित्र और ‘मेमॉयर ऑफ़ ए मैप ऑफ़ हिंदुस्तान’ (1782) तैयार किए—उन्हें ‘भारतीय भूगोल का पिता’ भी कहा जाता है। 1802 में विलियम लैम्बटन ने ‘महान त्रिकोणमितीय सर्वेक्षण’ (GTS) प्रारंभ किया, जिसे जॉर्ज एवरेस्ट ने आगे बढ़ाया; इसी सर्वेक्षण में राधानाथ सिकदर ने 1852 में ‘पीक XV’ को विश्व की सबसे ऊँची चोटी के रूप में गणना द्वारा पहचाना (बाद में ‘माउंट एवरेस्ट’ नाम)। भारतीय भूवैज्ञानिक सर्वेक्षण (1851), भारत मौसम विज्ञान विभाग (1875), जनगणना (1872 से; 1881 से नियमित दशकीय) और ज़िला गज़ेटियर ने भौगोलिक आँकड़ों का विशाल भंडार बनाया। ‘पंडित’ नैन सिंह रावत (उत्तराखंड) ने तिब्बत का गुप्त सर्वेक्षण किया।
2. विश्वविद्यालयों में भूगोल: बीसवीं सदी के आरंभ में भूगोल स्कूलों में पढ़ाया जाने लगा। 1920–30 के दशक में अलीगढ़, मद्रास, कलकत्ता, बनारस आदि में भूगोल के विभाग स्थापित हुए। प्रारंभिक भूगोल पर ब्रिटिश प्रादेशिक भूगोल का गहरा प्रभाव था।
3. भौगोलिक संस्थाएँ और पत्रिकाएँ: ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया (कलकत्ता, 1933—‘ज्योग्राफ़िकल रिव्यू ऑफ़ इंडिया’), इंडियन ज्योग्राफ़िकल सोसाइटी (मद्रास, 1926), नेशनल ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया (वाराणसी, 1946—‘नेशनल ज्योग्राफ़िकल जर्नल ऑफ़ इंडिया’), नेशनल एसोसिएशन ऑफ़ ज्योग्राफ़र्स इंडिया (NAGI, 1978)। राष्ट्रीय एटलस एवं थीमैटिक मानचित्रण संगठन (NATMO, 1956), राष्ट्रीय सुदूर संवेदन केंद्र (हैदराबाद) और भारतीय सुदूर संवेदन संस्थान (देहरादून) ने आधुनिक भूगोल को आगे बढ़ाया।
प्रमुख भारतीय भूगोलवेत्ता और उनका योगदान:
• शिव प्रसाद चटर्जी (एस.पी. चटर्जी): ज्योग्राफ़िकल सोसाइटी ऑफ़ इंडिया के संस्थापकों में; NATMO के संस्थापक-निदेशक; ‘भारत का राष्ट्रीय एटलस’; प्रादेशिक और भू-आकृतिक अध्ययन; अंतरराष्ट्रीय भौगोलिक संघ (IGU) के अध्यक्ष रहे।
• एस.एम. अली: ‘द ज्योग्राफ़ी ऑफ़ द पुराणाज़’—प्राचीन भारतीय भूगोल का वैज्ञानिक अध्ययन।
• आर.एल. सिंह (राम लोचन सिंह): बनारस हिंदू विश्वविद्यालय; ‘इंडिया: ए रीजनल ज्योग्राफ़ी’ (1971) का संपादन; नगरीय और अधिवास भूगोल (‘बनारस’ का अध्ययन); NGSI के संस्थापक।
• मूनिस रज़ा: जवाहरलाल नेहरू विश्वविद्यालय में ‘क्षेत्रीय विकास अध्ययन केंद्र’ (CSRD, 1971) के संस्थापक; प्रादेशिक विकास, असमानता और शिक्षा का भूगोल; मार्क्सवादी-कल्याणकारी दृष्टि।
• मोहम्मद शफ़ी (अलीगढ़): कृषि भूगोल—कृषि उत्पादकता का मापन, भूमि उपयोग और खाद्य समस्या।
• जसबीर सिंह: कृषि भूगोल—कृषि उत्पादकता, ‘एग्रीकल्चरल एटलस ऑफ़ इंडिया’, कृषि प्रदेशों का सीमांकन।
• वी.एल.एस. प्रकाश राव: प्रादेशिक नियोजन; ‘योजना प्रदेशों’ की अवधारणा; भारतीय सांख्यिकी संस्थान में कार्य।
• आर.पी. मिश्र: प्रादेशिक नियोजन और विकास केंद्र (ग्रोथ सेंटर) संकल्पना; ‘रीजनल प्लानिंग’।
• एल.एस. भट्ट: प्रादेशिक नियोजन और प्रादेशीकरण।
• सी.डी. देशपांडे, जॉर्ज कुरियन, के.आर. दीक्षित (भौगोलिक चिंतन), वी.एस. गणनाथन, गोपाल कृष्ण, ए.बी. मुखर्जी, आर.बी. सिंह (पर्यावरण और आपदा) आदि ने विभिन्न शाखाओं में योगदान दिया। विदेशी विद्वान ओ.एच.के. स्पेट (‘इंडिया एंड पाकिस्तान’, 1954) का भारतीय प्रादेशिक भूगोल पर बड़ा प्रभाव रहा।
4. स्वतंत्रता के बाद की प्रवृत्तियाँ: प्रादेशिक नियोजन और पंचवर्षीय योजनाओं में भूगोलवेत्ताओं की भूमिका; मात्रात्मक और सांख्यिकीय विधियाँ (1960 के बाद); पर्यावरण, आपदा प्रबंधन, नगरीकरण, जनसंख्या और सामाजिक भूगोल पर शोध; सुदूर संवेदन और GIS का व्यापक प्रयोग (इसरो के उपग्रह)। आज भूगोल राष्ट्रीय शिक्षा नीति 2020 के अंतर्गत अंतर-विषयक और कौशल-आधारित रूप में विकसित हो रहा है।
`, 'Geography in modern India and leading Indian geographers', `
Modern Indian geography developed in three phases: (1) survey and mapping in the colonial period; (2) university teaching of geography in the early twentieth century; (3) after Independence, research, regional planning and modern techniques.
1. Colonial survey and mapping: the East India Company needed maps for administration, revenue and the army. The Survey of India was founded in 1767; James Rennell, the first Surveyor-General, mapped Bengal and wrote the Memoir of a Map of Hindoostan (1782)—he is sometimes called the "father of Indian geography". In 1802 William Lambton began the Great Trigonometrical Survey (GTS), carried on by George Everest; in this survey Radhanath Sikdar identified Peak XV by calculation in 1852 as the world's highest (later named Mount Everest). The Geological Survey of India (1851), the India Meteorological Department (1875), the census (from 1872; decennial from 1881) and district gazetteers built a huge store of geographical data. "Pandit" Nain Singh Rawat of Uttarakhand secretly surveyed Tibet.
2. Geography in universities: early in the twentieth century geography entered schools. In the 1920s–30s departments were set up at Aligarh, Madras, Calcutta, Banaras and elsewhere. Early work was strongly shaped by British regional geography.
3. Societies and journals: the Geographical Society of India (Calcutta, 1933—Geographical Review of India), the Indian Geographical Society (Madras, 1926), the National Geographical Society of India (Varanasi, 1946—National Geographical Journal of India) and the National Association of Geographers India (NAGI, 1978). NATMO (1956), the National Remote Sensing Centre (Hyderabad) and the Indian Institute of Remote Sensing (Dehradun) advanced modern geography.
Leading Indian geographers:
• Shiba Prasad (S.P.) Chatterjee: a founder of the Geographical Society of India; founder-director of NATMO; the National Atlas of India; regional and geomorphological studies; President of the International Geographical Union (IGU).
• S.M. Ali: The Geography of the Puranas—a scientific study of ancient Indian geography.
• R.L. (Ram Lochan) Singh: Banaras Hindu University; editor of India: A Regional Geography (1971); urban and settlement geography (a study of Banaras); founder of NGSI.
• Moonis Raza: founder of the Centre for the Study of Regional Development (CSRD, 1971) at JNU; regional development, inequality and the geography of education; a Marxist-welfare perspective.
• Mohammad Shafi (Aligarh): agricultural geography—measuring agricultural productivity, land use and the food problem.
• Jasbir Singh: agricultural geography—productivity, the Agricultural Atlas of India, delimitation of agricultural regions.
• V.L.S. Prakasa Rao: regional planning and the concept of planning regions; worked at the Indian Statistical Institute.
• R.P. Misra: regional planning and the growth-centre concept; Regional Planning.
• L.S. Bhat: regional planning and regionalisation.
• C.D. Deshpande, George Kuriyan, K.R. Dikshit (geographical thought), V.S. Gananathan, Gopal Krishan, A.B. Mukerji, R.B. Singh (environment and disasters) and others contributed to various branches. The foreign scholar O.H.K. Spate (India and Pakistan, 1954) strongly influenced Indian regional geography.
4. Post-Independence trends: geographers' role in regional planning and the Five-Year Plans; quantitative and statistical methods (after 1960); research on environment, disaster management, urbanisation, population and social geography; wide use of remote sensing and GIS (ISRO satellites). Today geography is developing as an interdisciplinary, skill-based subject under the National Education Policy 2020.
`);

t(3, 'वैज्ञानिक भूगोल का निर्माण: हम्बोल्ट एवं रिटर', `
उन्नीसवीं शताब्दी के पूर्वार्ध में दो जर्मन विद्वानों—अलेक्ज़ेंडर वॉन हम्बोल्ट और कार्ल रिटर—ने भूगोल को वर्णनात्मक जानकारी के संग्रह से ऊपर उठाकर एक व्यवस्थित वैज्ञानिक विषय बनाया। इसलिए दोनों को ‘आधुनिक भूगोल का संस्थापक’ या ‘पिता’ कहा जाता है। संयोग से दोनों की मृत्यु 1859 में हुई—उसी वर्ष डार्विन की ‘ऑन द ओरिजिन ऑफ़ स्पीशीज़’ प्रकाशित हुई—इसलिए 1859 को ‘शास्त्रीय भूगोल’ के युग का अंत माना जाता है।
अलेक्ज़ेंडर वॉन हम्बोल्ट (1769–1859):
• जीवन और यात्राएँ: प्रशिया के धनी परिवार में जन्म; खनिज विज्ञान, वनस्पति विज्ञान और भौतिकी का अध्ययन। 1799–1804 के बीच एमे बॉनप्लैंड के साथ दक्षिण और मध्य अमेरिका (वेनेज़ुएला, ओरिनोको, कोलंबिया, इक्वाडोर, पेरू, मेक्सिको, क्यूबा) की ऐतिहासिक वैज्ञानिक यात्रा की। उन्होंने चिम्बोराज़ो ज्वालामुखी पर लगभग 5,800 मीटर तक चढ़ाई की—उस समय की सबसे ऊँची चढ़ाई। 1829 में रूस और साइबेरिया की यात्रा।
• प्रमुख कृतियाँ: ‘पर्सनल नैरेटिव’ (यात्रा-विवरण, 30 खंड), ‘एसे ऑन द ज्योग्राफ़ी ऑफ़ प्लांट्स’ (1807) और पाँच खंडों वाला महान ग्रंथ ‘कॉसमॉस’ (1845–1862)—पूरे ब्रह्मांड और पृथ्वी का एकीकृत भौतिक वर्णन।
• योगदान: (1) अनुभवजन्य और आगमनात्मक विधि—उपकरणों (थर्मामीटर, बैरोमीटर, सेक्सटेंट) से मापन और क्षेत्र-अवलोकन पर बल; (2) ‘समताप रेखाओं’ (आइसोथर्म) की अवधारणा और विश्व का समताप मानचित्र (1817); (3) ऊँचाई के साथ वनस्पति के कटिबंधों का वर्णन—पादप भूगोल के जनक; (4) पेरू तट की ठंडी धारा का अध्ययन (‘हम्बोल्ट धारा’); (5) प्रकृति को एक परस्पर संबंधित ‘एकता’ (समग्र) के रूप में देखना—पारिस्थितिक दृष्टि का अग्रदूत; (6) क्रमबद्ध (सिस्टमैटिक) भूगोल के प्रवर्तक; (7) पृथ्वी के चुंबकत्व, ज्वालामुखी, जलवायु और मानव-प्रकृति संबंध पर शोध; (8) मानचित्र, आरेख और अनुप्रस्थ परिच्छेद (क्रॉस-सेक्शन) का प्रयोग।
• दृष्टिकोण: हम्बोल्ट मूलतः प्रकृतिवादी थे; उन्होंने भौतिक भूगोल पर अधिक बल दिया, पर मनुष्य को प्रकृति का अंग माना (von Humboldt, 1845)। उन्होंने उपनिवेशवाद और दास प्रथा की आलोचना भी की।
कार्ल रिटर (1779–1859):
• जीवन: प्रशिया में जन्म; शिक्षक और दार्शनिक; पेस्टालोज़ी की शिक्षा-पद्धति से प्रभावित। 1820 में बर्लिन विश्वविद्यालय में भूगोल के पहले प्रोफ़ेसर बने। बर्लिन भौगोलिक सोसाइटी (1828) के संस्थापकों में।
• प्रमुख कृति: ‘डी एर्डकुंडे’ (Die Erdkunde—पृथ्वी विज्ञान), 19 खंड (1817–1859), जिसमें केवल अफ़्रीका और एशिया का ही विस्तृत वर्णन पूरा हो सका।
• योगदान: (1) प्रादेशिक (रीजनल) भूगोल के प्रवर्तक—किसी क्षेत्र के सभी तत्वों का समग्र अध्ययन; (2) तुलनात्मक विधि—विभिन्न प्रदेशों की तुलना से सामान्य नियम खोजना (‘तुलनात्मक भूगोल’); (3) मनुष्य को भूगोल के केंद्र में रखा—‘पृथ्वी मनुष्य का घर है’; उनकी दृष्टि में भूगोल का उद्देश्य पृथ्वी और मानव के संबंध को समझना था; (4) ‘एकता में विविधता’—पृथ्वी को एक जीवित, समग्र इकाई माना; (5) आगमनात्मक विधि—‘तथ्य से तथ्य की ओर’ बढ़ना; (6) भूगोल को विश्वविद्यालय में एक स्वतंत्र विषय के रूप में स्थापित किया।
• दृष्टिकोण: रिटर का दृष्टिकोण ‘उद्देश्यवादी’ (टेलियोलॉजिकल) था—उनके अनुसार पृथ्वी की रचना ईश्वर ने एक उद्देश्य के साथ मानव के विकास के लिए की है; इसलिए उनके विचारों में धार्मिक प्रभाव मिलता है (Ritter, 1817)। उनके कुछ विचारों में पर्यावरणीय नियतिवाद के बीज भी दिखते हैं।
हम्बोल्ट और रिटर की तुलना:
• हम्बोल्ट—प्रकृतिवादी, क्रमबद्ध भूगोल, भौतिक पक्ष पर बल, विस्तृत क्षेत्र-यात्राएँ, अनुभववादी और वैज्ञानिक।
• रिटर—इतिहासकार-दार्शनिक, प्रादेशिक भूगोल, मानवीय पक्ष पर बल, पुस्तकालय-आधारित संकलन (कम यात्राएँ), उद्देश्यवादी और धार्मिक।
• समानताएँ: दोनों ने भूगोल को समग्र (होलिस्टिक) विज्ञान माना, प्रकृति की एकता और अंतर्संबंधों पर बल दिया, आगमनात्मक और तुलनात्मक विधियाँ अपनाईं।
महत्व: हम्बोल्ट और रिटर के बाद जर्मनी में भूगोल विश्वविद्यालयों में व्यवस्थित रूप से स्थापित हुआ। उनके उत्तराधिकारियों—पेशेल, रिक्थोफ़ेन, रैटज़ेल और हेटनर—ने इसे भौतिक और मानव भूगोल की स्पष्ट शाखाओं में विकसित किया और ‘जर्मन संप्रदाय’ को विश्व भूगोल का अग्रणी बनाया (Ratzel, 1882; Hettner, 1927)।
`, 'Formulation of scientific geography: Humboldt and Ritter', `
In the early nineteenth century two German scholars—Alexander von Humboldt and Carl Ritter—raised geography from a collection of descriptions into a systematic science. Both are called founders or fathers of modern geography. Both died in 1859—the year Darwin's On the Origin of Species appeared—so 1859 is taken as the end of the era of "classical geography".
Alexander von Humboldt (1769–1859):
• Life and travels: born into a wealthy Prussian family; studied mineralogy, botany and physics. In 1799–1804, with Aimé Bonpland, he made a historic scientific journey through South and Central America (Venezuela, the Orinoco, Colombia, Ecuador, Peru, Mexico, Cuba). He climbed Chimborazo to about 5,800 m, then the highest ascent ever made. In 1829 he travelled through Russia and Siberia.
• Main works: Personal Narrative (30 volumes of travel), Essay on the Geography of Plants (1807) and the great five-volume Kosmos (1845–1862)—a unified physical description of the universe and the earth.
• Contributions: (1) empirical, inductive method—measurement with instruments (thermometer, barometer, sextant) and field observation; (2) the concept of isotherms and a world isotherm map (1817); (3) description of vegetation zones with altitude—the father of plant geography; (4) study of the cold current off Peru (the Humboldt Current); (5) seeing nature as an interconnected whole—a forerunner of the ecological view; (6) founder of systematic geography; (7) research on terrestrial magnetism, volcanoes, climate and human–nature relations; (8) use of maps, diagrams and cross-sections.
• Outlook: essentially a naturalist, he stressed physical geography but saw people as part of nature. He also criticised colonialism and slavery.
Carl Ritter (1779–1859):
• Life: born in Prussia; a teacher and philosopher influenced by Pestalozzi's educational ideas. In 1820 he became the first professor of geography at the University of Berlin and was a founder of the Berlin Geographical Society (1828).
• Main work: Die Erdkunde (Earth Science), 19 volumes (1817–1859), of which only Africa and Asia were completed in detail.
• Contributions: (1) founder of regional geography—the holistic study of all elements of an area; (2) the comparative method—finding general laws by comparing regions ("comparative geography"); (3) he put people at the centre—"the earth is the home of man"; for him geography's aim was to understand the earth–man relationship; (4) "unity in diversity"—the earth as a living whole; (5) inductive method—"from fact to fact"; (6) he established geography as an independent university subject.
• Outlook: Ritter was teleological—he believed God created the earth with a purpose, for human development—so religious influence runs through his work. Some of his ideas also contain the seeds of environmental determinism.
Comparison:
• Humboldt—naturalist, systematic geography, physical emphasis, extensive fieldwork, empirical and scientific.
• Ritter—historian-philosopher, regional geography, human emphasis, library-based compilation (little travel), teleological and religious.
• Common ground: both saw geography as a holistic science, stressed the unity and interconnection of nature, and used inductive and comparative methods.
Significance: after them geography was firmly established in German universities. Their successors—Peschel, Richthofen, Ratzel and Hettner—developed clear physical and human branches and made the German school the world leader.
`);

t(3, 'चिंतन के संप्रदाय: जर्मन एवं फ़्रांसीसी', `
उन्नीसवीं शताब्दी के उत्तरार्ध और बीसवीं शताब्दी के पूर्वार्ध में विभिन्न देशों में भूगोल की अलग-अलग परंपराएँ विकसित हुईं, जिन्हें ‘संप्रदाय’ (स्कूल ऑफ़ थॉट) कहा जाता है। इन पर उस देश की राष्ट्रीय परिस्थितियों, दर्शन और विद्वानों का प्रभाव था।
जर्मन संप्रदाय: हम्बोल्ट और रिटर के बाद जर्मनी भूगोल का सबसे प्रमुख केंद्र बना। 1871 में जर्मनी के एकीकरण के बाद लगभग सभी विश्वविद्यालयों में भूगोल के विभाग खुले।
• ऑस्कर पेशेल (1826–1875): ‘तुलनात्मक भूगोल’—स्थलरूपों की तुलना कर उनकी उत्पत्ति की व्याख्या; भौतिक भूगोल पर बल; रिटर के उद्देश्यवाद की आलोचना।
• फ़र्डिनेंड वॉन रिक्थोफ़ेन (1833–1905): चीन का गहन क्षेत्र-अध्ययन (‘चाइना’, 5 खंड); लोएस मृदा की पवन द्वारा उत्पत्ति की व्याख्या; ‘सिल्क रोड’ शब्द का प्रयोग; ‘कोरोलॉजी’—भूगोल पृथ्वी के क्षेत्रों का विज्ञान है; आधुनिक भू-आकृति विज्ञान के अग्रदूत।
• फ़्रेडरिक रैटज़ेल (1844–1904): मानव भूगोल के संस्थापक; डार्विन के विकासवाद से प्रभावित। ‘एंथ्रोपोज्योग्राफ़ी’ (1882, 1891, 2 खंड) में मानव समाजों पर पर्यावरण के प्रभाव का अध्ययन—इसी से ‘पर्यावरणीय नियतिवाद’ को बल मिला। ‘पॉलिटिशे ज्योग्राफ़ी’ (1897) में राज्य को एक ‘जीवित जीव’ (ऑर्गेनिक स्टेट) माना, जिसे बढ़ने के लिए ‘लेबेन्सराउम’ (जीवन-क्षेत्र) चाहिए—इस विचार का बाद में नाज़ी भू-राजनीति ने दुरुपयोग किया।
• अल्फ़्रेड हेटनर (1859–1941): ‘भूगोल: इसका इतिहास, प्रकृति और विधियाँ’ (1927); ‘ज्योग्राफ़िशे त्साइटश्रिफ़्ट’ पत्रिका (1895) के संस्थापक; भूगोल को कांट की परंपरा में ‘कोरोलॉजिकल’ (क्षेत्र-वर्णनी) विज्ञान माना, जो पृथ्वी के क्षेत्रों की भिन्नताओं का अध्ययन करता है; प्रादेशिक भूगोल को केंद्रीय माना। हार्टशोर्न पर उनका गहरा प्रभाव।
• अल्ब्रेख्त पेंक (भू-आकृति विज्ञान, आल्प्स हिमनदन), वाल्थर पेंक (ढाल विकास), ओटो श्लुटर (‘लैंडशाफ़्ट’—सांस्कृतिक भूदृश्य का अध्ययन), व्लादिमीर कोपेन (जलवायु वर्गीकरण), वॉन थ्यूनेन, वेबर, क्रिस्टालर और लॉश (अवस्थिति सिद्धांत) (Penck, 1924; Köppen, 1936; von Thünen, 1826; Weber, 1909; Christaller, 1933; Lösch, 1940)।
• विशेषताएँ: वैज्ञानिक कठोरता, भौतिक भूगोल और भू-आकृति विज्ञान में श्रेष्ठता, ‘लैंडशाफ़्ट’ (भूदृश्य) संकल्पना, अवस्थिति सिद्धांत; नियतिवादी झुकाव और भू-राजनीति (हॉसहोफ़र) का विवादास्पद पक्ष।
फ़्रांसीसी संप्रदाय: फ़्रांस में भूगोल का आधुनिक विकास 1871 में प्रशिया से युद्ध में हार के बाद राष्ट्रीय पुनर्निर्माण के प्रयास से जुड़ा।
• पॉल विडाल डी ला ब्लाश (1845–1918): फ़्रांसीसी भूगोल के संस्थापक; ‘आनाल द ज्योग्राफ़ी’ (1891) पत्रिका के संस्थापक; ‘टेब्लो द ला ज्योग्राफ़ी द ला फ़्रांस’ (1903) में फ़्रांस के ‘पे’ (pays—छोटे, विशिष्ट स्थानीय प्रदेश) का वर्णन; मरणोपरांत ‘प्रिंसिपल्स ऑफ़ ह्यूमन ज्योग्राफ़ी’ (1922)। उनकी प्रमुख अवधारणाएँ—(1) ‘जेनर डी वी’ (genre de vie—जीवन-शैली): किसी समुदाय की संस्कृति, परंपराएँ, तकनीक और आर्थिक क्रियाएँ, जिनके द्वारा वह अपने पर्यावरण का उपयोग करता है; (2) ‘संभववाद’—प्रकृति संभावनाएँ देती है, पर मनुष्य अपनी संस्कृति के अनुसार उनमें से चुनाव करता है; (3) ‘मिल्यू’ (milieu—पर्यावरण) और मनुष्य की पारस्परिक अंतःक्रिया; (4) प्रादेशिक मोनोग्राफ़ की परंपरा।
• जीन ब्रून्स (1869–1930): ‘ला ज्योग्राफ़ी ह्यूमेन’ (1910); मानव भूगोल के तथ्यों को तीन वर्गों—(1) भूमि का अनुत्पादक अधिग्रहण (घर, सड़कें), (2) पौधों-पशुओं पर विजय (कृषि, पशुपालन), (3) विनाशकारी अर्थव्यवस्था (खनन, वनोन्मूलन)—में बाँटा; संभववाद का प्रसार।
• अल्बर्ट डिमांजियाँ (आर्थिक और प्रादेशिक भूगोल), इमैनुएल डी मार्तों (भौतिक भूगोल, भू-आकृति, जलवायु—शुष्कता सूचकांक), मैक्स सोर (‘मानव पारिस्थितिकी’) और इतिहासकार लूसियन फ़ेब्र (1922 में ‘संभववाद’ शब्द दिया—‘आवश्यकताएँ कहीं नहीं, संभावनाएँ हर जगह हैं’)।
• विशेषताएँ: मानव-पर्यावरण संबंध की संतुलित (संभववादी) दृष्टि, छोटे प्रदेशों (पे) के विस्तृत क्षेत्र-अध्ययन, ऐतिहासिक दृष्टिकोण, इतिहास और समाजशास्त्र से घनिष्ठ संबंध (आनाल इतिहास संप्रदाय)।
तुलना: जर्मन संप्रदाय—भौतिक भूगोल, सिद्धांत, नियतिवादी झुकाव; फ़्रांसीसी संप्रदाय—मानव भूगोल, प्रादेशिक मोनोग्राफ़, संभववाद। दोनों ने मिलकर आधुनिक भूगोल की वैचारिक नींव तैयार की।
`, 'Schools of thought: German and French', `
In the later nineteenth and early twentieth centuries different countries developed distinct traditions of geography, called "schools of thought", shaped by national circumstances, philosophy and leading scholars.
German school: after Humboldt and Ritter, Germany became the leading centre of geography. After German unification in 1871 almost every university opened a geography department.
• Oscar Peschel (1826–1875): "comparative geography"—explaining the origin of landforms by comparing them; emphasis on physical geography; criticised Ritter's teleology.
• Ferdinand von Richthofen (1833–1905): an intensive field study of China (China, 5 volumes); explained the wind-borne origin of loess; coined "Silk Road"; "chorology"—geography is the science of the earth's areas; a forerunner of modern geomorphology.
• Friedrich Ratzel (1844–1904): founder of human geography, influenced by Darwin. His Anthropogeographie (1882, 1891, 2 volumes) studied the influence of environment on human societies, which strengthened environmental determinism. In Politische Geographie (1897) he treated the state as a living organism that needs Lebensraum (living space) to grow—an idea later misused by Nazi geopolitics.
• Alfred Hettner (1859–1941): Geography: its History, Character and Methods (1927); founder of the journal Geographische Zeitschrift (1895); in Kant's tradition he saw geography as a chorological science studying differences between areas, with regional geography at its core. He strongly influenced Hartshorne.
• Albrecht Penck (geomorphology, Alpine glaciation), Walther Penck (slope development), Otto Schlüter (Landschaft—the study of cultural landscape), Wladimir Köppen (climate classification), and von Thünen, Weber, Christaller and Lösch (location theory).
• Features: scientific rigour, excellence in physical geography and geomorphology, the Landschaft concept, location theory; a deterministic leaning and the controversial geopolitics of Haushofer.
French school: modern French geography grew out of national reconstruction after defeat by Prussia in 1871.
• Paul Vidal de la Blache (1845–1918): founder of French geography and of the journal Annales de Géographie (1891). His Tableau de la géographie de la France (1903) described France's pays (small distinctive local regions); Principles of Human Geography appeared posthumously (1922). Key ideas: (1) genre de vie (way of life)—a community's culture, traditions, technology and economic activities through which it uses its environment; (2) possibilism—nature offers possibilities and people choose among them according to their culture; (3) the mutual interaction of milieu (environment) and people; (4) the tradition of regional monographs.
• Jean Brunhes (1869–1930): La Géographie Humaine (1910) grouped the facts of human geography into three classes—(1) unproductive occupation of the soil (houses, roads), (2) conquest of plants and animals (farming, herding), (3) destructive economy (mining, deforestation); he spread possibilism.
• Albert Demangeon (economic and regional geography), Emmanuel de Martonne (physical geography, geomorphology, climate—the aridity index), Max Sorre (human ecology) and the historian Lucien Febvre, who coined "possibilism" in 1922 ("there are no necessities, but everywhere possibilities").
• Features: a balanced, possibilist view of human–environment relations, detailed field studies of small regions (pays), a historical approach, and close links with history and sociology (the Annales school of history).
Comparison: the German school—physical geography, theory, a deterministic leaning; the French school—human geography, regional monographs, possibilism. Together they laid the conceptual foundations of modern geography.
`);

t(3, 'चिंतन के संप्रदाय: ब्रिटिश, अमेरिकी एवं पूर्व सोवियत संघ', `
ब्रिटिश संप्रदाय: ब्रिटेन में भूगोल का विकास साम्राज्य, समुद्री व्यापार और अन्वेषण से जुड़ा था। रॉयल ज्योग्राफ़िकल सोसाइटी (1830) ने अफ़्रीका, ध्रुवों और एशिया की खोज-यात्राओं (लिविंगस्टोन, स्कॉट) को प्रायोजित किया। विश्वविद्यालयों में भूगोल का औपचारिक शिक्षण 1880 के बाद शुरू हुआ।
• हेलफ़र्ड मैकिंडर (1861–1947): ऑक्सफ़ोर्ड में पहले भूगोल शिक्षक (1887); भूगोल को ‘मनुष्य और उसके पर्यावरण की अंतःक्रिया’ का विषय माना और भौतिक तथा मानव भूगोल को जोड़ा। 1904 के ‘हार्टलैंड सिद्धांत’ (‘द ज्योग्राफ़िकल पिवट ऑफ़ हिस्ट्री’) में कहा—‘जो पूर्वी यूरोप पर शासन करता है, वह हृदय-स्थल (हार्टलैंड) पर शासन करता है; जो हार्टलैंड पर शासन करता है, वह विश्व-द्वीप पर; जो विश्व-द्वीप पर शासन करता है, वह विश्व पर।’ आधुनिक भू-राजनीति के जनक।
• ए.जे. हर्बर्टसन (1865–1915): 1905 में विश्व को ‘प्राकृतिक प्रदेशों’ में बाँटा (तापमान, वर्षा, उच्चावच, वनस्पति के आधार पर)—प्रादेशिक भूगोल में बड़ा योगदान।
• पर्सी रॉक्सबी, एच.जे. फ़्लूर (मानव प्रदेश), पैट्रिक गेडिस (नगर नियोजन—‘कॉनर्बेशन’ शब्द), एल. डडली स्टैम्प (ब्रिटेन का भूमि उपयोग सर्वेक्षण, 1930 के दशक—भूमि उपयोग नियोजन का आधार; एशिया और भारत पर पुस्तकें), एस.डब्ल्यू. वूलड्रिज (भू-आकृति विज्ञान), बाद में पीटर हैगेट और रिचर्ड चोर्ले (कैंब्रिज—मॉडल और मात्रात्मक भूगोल)।
• विशेषताएँ: प्रादेशिक भूगोल, क्षेत्र-कार्य, भूमि उपयोग अध्ययन, भू-राजनीति और व्यावहारिक नियोजन।
अमेरिकी संप्रदाय: अमेरिका में भूगोल प्रारंभ में भू-विज्ञान से जुड़ा था। अमेरिकी भूगोलवेत्ता संघ (AAG, 1904, डेविस द्वारा) की स्थापना हुई।
• विलियम मॉरिस डेविस (1850–1934): ‘अपरदन चक्र’ (भौगोलिक चक्र)—युवा, प्रौढ़ और जीर्ण अवस्थाएँ; ‘संरचना, प्रक्रिया और अवस्था’; अमेरिकी भू-आकृति विज्ञान और भूगोल के संस्थापक।
• एलेन चर्चिल सेम्पल (1863–1932): रैटज़ेल की शिष्या; ‘इन्फ़्लुएंसेज़ ऑफ़ ज्योग्राफ़िक एनवायरनमेंट’ (1911)—‘मनुष्य पृथ्वी की सतह की उपज है’; नियतिवाद की प्रबल समर्थक।
• एल्सवर्थ हंटिंगटन (1876–1947): ‘सिविलाइज़ेशन एंड क्लाइमेट’ (1915)—जलवायु सभ्यता और मानव ऊर्जा को निर्धारित करती है; नियतिवादी।
• हार्लन बैरोज़ (1923): ‘भूगोल मानव पारिस्थितिकी के रूप में’।
• कार्ल सावर (1889–1975): बर्कले संप्रदाय; ‘द मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप’ (1925)—सांस्कृतिक भूदृश्य; नियतिवाद का विरोध; कृषि की उत्पत्ति और प्रसार (1952)।
• रिचर्ड हार्टशोर्न (1899–1992): ‘द नेचर ऑफ़ ज्योग्राफ़ी’ (1939)—भूगोल ‘क्षेत्रीय विभेदन’ का अध्ययन है; प्रादेशिक और वर्णनी (इडियोग्राफ़िक) दृष्टि; ‘पर्सपेक्टिव ऑन द नेचर ऑफ़ ज्योग्राफ़ी’ (1959)।
• 1950 के बाद—मात्रात्मक क्रांति (वॉशिंगटन, आयोवा—शेफ़र 1953, गैरिसन, बंज), व्यवहारवाद, मानववाद (यी-फ़ू तुआन), मार्क्सवादी/उग्र भूगोल (डेविड हार्वे, बाल्टीमोर; ‘एंटीपोड’ पत्रिका, 1969)। आज GIS और भू-स्थानिक तकनीक में अमेरिका अग्रणी है।
पूर्व सोवियत संघ का संप्रदाय: 1917 की रूसी क्रांति के बाद भूगोल मार्क्सवादी-लेनिनवादी दर्शन (द्वंद्वात्मक भौतिकवाद) और केंद्रीकृत आर्थिक नियोजन की सेवा में विकसित हुआ।
• पूर्ववर्ती: वासिली दोकुचायेव (आधुनिक मृदा विज्ञान के जनक; प्राकृतिक कटिबंध), प्योत्र सेम्योनोव-त्यान-शान्स्की, अलेक्ज़ेंडर वोइकोव (जलवायु विज्ञान)।
• एन.एन. बरान्स्की: ‘सोवियत आर्थिक भूगोल के पिता’; आर्थिक प्रदेशों का सिद्धांत; प्रादेशिक श्रम-विभाजन।
• एल.एस. बर्ग: ‘भूदृश्य कटिबंध’ (लैंडस्केप ज़ोन)—भौतिक भूदृश्यों का वर्गीकरण।
• वी.ए. अनुचिन: ‘भूगोल की सैद्धान्तिक समस्याएँ’ (1960)—भौतिक और आर्थिक भूगोल की एकता का समर्थन, द्वैतवाद का विरोध।
• एस.वी. कालेस्निक, आई.पी. गेरासिमोव (‘रचनात्मक भूगोल’—प्रकृति का नियोजित रूपांतरण), एन.एन. कोलोसोव्स्की (‘प्रादेशिक उत्पादन संकुल’—TPC)।
• विशेषताएँ: भौतिक और आर्थिक भूगोल का स्पष्ट विभाजन; सिद्धांत को व्यवहार (नियोजन) से जोड़ना; प्रकृति के रूपांतरण की बड़ी परियोजनाएँ (नदी मोड़ना, कुँवारी भूमि अभियान); प्रादेशीकरण और आर्थिक प्रदेशों पर बल; पूँजीवादी ‘नियतिवाद’ और ‘संभववाद’ दोनों की आलोचना। इसकी आलोचना पर्यावरणीय विनाश (अरल सागर का सूखना) के कारण भी होती है।
`, 'Schools of thought: British, American and former Soviet', `
British school: geography in Britain grew with empire, sea trade and exploration. The Royal Geographical Society (1830) sponsored expeditions to Africa, the poles and Asia (Livingstone, Scott). University teaching began after 1880.
• Halford Mackinder (1861–1947): the first geography lecturer at Oxford (1887); he saw geography as the study of the interaction of people and environment, bridging physical and human geography. His Heartland theory (The Geographical Pivot of History, 1904) said: "Who rules East Europe commands the Heartland; who rules the Heartland commands the World-Island; who rules the World-Island commands the World." The father of modern geopolitics.
• A.J. Herbertson (1865–1915): divided the world into natural regions in 1905 (by temperature, rainfall, relief and vegetation)—a major contribution to regional geography.
• Percy Roxby, H.J. Fleure (human regions), Patrick Geddes (town planning—coined "conurbation"), L. Dudley Stamp (the Land Utilisation Survey of Britain in the 1930s—basis of land-use planning; books on Asia and India), S.W. Wooldridge (geomorphology), and later Peter Haggett and Richard Chorley (Cambridge—models and quantitative geography).
• Features: regional geography, fieldwork, land-use studies, geopolitics and practical planning.
American school: American geography was at first tied to earth science. The Association of American Geographers (AAG) was founded by Davis in 1904.
• William Morris Davis (1850–1934): the cycle of erosion (geographical cycle)—youth, maturity and old age; "structure, process and stage"; founder of American geomorphology and geography.
• Ellen Churchill Semple (1863–1932): Ratzel's pupil; Influences of Geographic Environment (1911)—"man is a product of the earth's surface"; a strong determinist.
• Ellsworth Huntington (1876–1947): Civilization and Climate (1915)—climate shapes civilisation and human energy; a determinist.
• Harlan Barrows (1923): "geography as human ecology".
• Carl Sauer (1889–1975): the Berkeley school; The Morphology of Landscape (1925)—the cultural landscape; opposed determinism; agricultural origins and dispersals (1952).
• Richard Hartshorne (1899–1992): The Nature of Geography (1939)—geography studies areal differentiation; a regional, idiographic view; Perspective on the Nature of Geography (1959).
• After 1950—the quantitative revolution (Washington, Iowa—Schaefer 1953, Garrison, Bunge), behaviouralism, humanism (Yi-Fu Tuan) and Marxist/radical geography (David Harvey, Baltimore; the journal Antipode, 1969). Today the USA leads in GIS and geospatial technology.
Former Soviet school: after the Russian Revolution of 1917 geography developed in the service of Marxist-Leninist philosophy (dialectical materialism) and centralised economic planning.
• Forerunners: Vasily Dokuchaev (father of modern soil science; natural zones), Pyotr Semyonov-Tyan-Shansky, Alexander Voeikov (climatology).
• N.N. Baransky: "father of Soviet economic geography"; theory of economic regions; territorial division of labour.
• L.S. Berg: landscape zones—a classification of physical landscapes.
• V.A. Anuchin: Theoretical Problems of Geography (1960)—argued for the unity of physical and economic geography against dualism.
• S.V. Kalesnik, I.P. Gerasimov ("constructive geography"—planned transformation of nature), N.N. Kolosovsky (territorial production complexes—TPCs).
• Features: a sharp division between physical and economic geography; linking theory with practice (planning); huge projects to transform nature (river diversion, the Virgin Lands campaign); emphasis on regionalisation and economic regions; criticism of both "capitalist" determinism and possibilism. It is also criticised for environmental damage (the drying of the Aral Sea).
`);

t(3, 'पर्यावरणीय नियतिवाद, संभववाद, नव-नियतिवाद एवं संभाव्यतावाद', `
मनुष्य और प्रकृति (पर्यावरण) के संबंध की व्याख्या भूगोल का सबसे पुराना और केंद्रीय प्रश्न रहा है—क्या प्रकृति मनुष्य को नियंत्रित करती है, या मनुष्य प्रकृति को? इस प्रश्न के उत्तर में चार प्रमुख विचारधाराएँ विकसित हुईं।
1. पर्यावरणीय नियतिवाद: इस विचारधारा के अनुसार भौतिक पर्यावरण—विशेषकर जलवायु, उच्चावच और मृदा—मनुष्य के शारीरिक लक्षण, स्वभाव, आर्थिक क्रियाएँ, संस्कृति और यहाँ तक कि इतिहास और राजनीति को निर्धारित करता है। मनुष्य एक निष्क्रिय प्राणी है जो प्रकृति के आदेशों का पालन करता है।
• प्राचीन जड़ें: हिप्पोक्रेटीज़ (‘वायु, जल और स्थान’—जलवायु का स्वास्थ्य और स्वभाव पर प्रभाव), अरस्तू (ठंडे यूरोप के लोग साहसी पर कम बुद्धिमान, एशिया के लोग बुद्धिमान पर कम साहसी, यूनानी दोनों के बीच), स्ट्रैबो; अरब विद्वान इब्न ख़लदून; मोंटेस्क्यू (‘स्पिरिट ऑफ़ लॉज़’—गर्म जलवायु में आलस्य और निरंकुशता), बोदाँ।
• आधुनिक समर्थक: फ़्रेडरिक रैटज़ेल (‘एंथ्रोपोज्योग्राफ़ी’), एलेन चर्चिल सेम्पल (‘मनुष्य पृथ्वी की सतह की उपज है… पृथ्वी ने उसे जन्म दिया, पाला-पोसा, उसके कार्य निर्धारित किए’), एल्सवर्थ हंटिंगटन (‘सिविलाइज़ेशन एंड क्लाइमेट’—शीतोष्ण चक्रवाती जलवायु सबसे ऊर्जावान सभ्यता को जन्म देती है), हेनरी थॉमस बकल (Ratzel, 1882; Semple, 1911; Huntington, 1915)।
• आलोचना: अति-सरलीकरण; मनुष्य की बुद्धि, तकनीक और संस्कृति की उपेक्षा; समान पर्यावरण में भिन्न संस्कृतियाँ (जैसे एक ही जलवायु में भिन्न समाज) और भिन्न पर्यावरण में समान संस्कृति मिलना इसका खंडन करते हैं; इसका प्रयोग नस्लवाद और उपनिवेशवाद को उचित ठहराने के लिए किया गया (‘गोरे आदमी का बोझ’)।
2. संभववाद: इस विचारधारा के अनुसार प्रकृति अनेक संभावनाएँ (अवसर) प्रस्तुत करती है और मनुष्य अपनी आवश्यकताओं, तकनीक, संस्कृति और इच्छा के अनुसार उनमें से चुनाव करता है। मनुष्य एक सक्रिय कर्ता है जो प्रकृति को रूपांतरित करता है।
• प्रवर्तक: विडाल डी ला ब्लाश (‘जेनर डी वी’—जीवन-शैली), जीन ब्रून्स, डिमांजियाँ; ‘संभववाद’ शब्द लूसियन फ़ेब्र ने दिया (‘कहीं आवश्यकताएँ नहीं, हर जगह संभावनाएँ हैं; और मनुष्य इन संभावनाओं का स्वामी है’) (Vidal de la Blache, 1926; Febvre, 1925)। अमेरिका में ईसाया बोमैन और कार्ल सावर, ब्रिटेन में फ़्लूर।
• उदाहरण: नहरों से मरुस्थल में खेती (इज़राइल, राजस्थान), पहाड़ों पर सीढ़ीदार खेत, शीत प्रदेशों में गर्म आवास, बाँध, सुरंगें, कृत्रिम द्वीप (नीदरलैंड का समुद्र से भूमि प्राप्त करना—‘पोल्डर’)।
• आलोचना: मनुष्य की शक्ति का अति-आकलन; प्रकृति की सीमाओं (जैसे अंटार्कटिका, ऊँचे पर्वत, आपदाएँ) की उपेक्षा; विकसित तकनीक वाले समाजों पर अधिक लागू; पर्यावरणीय विनाश और जलवायु परिवर्तन ने दिखाया कि प्रकृति पर ‘विजय’ की धारणा ख़तरनाक है।
3. नव-नियतिवाद (‘रुको और जाओ’ नियतिवाद): ऑस्ट्रेलियाई भूगोलवेत्ता ग्रिफ़िथ टेलर (1880–1963) ने नियतिवाद और संभववाद के बीच ‘मध्यमार्ग’ सुझाया। उनके अनुसार मनुष्य किसी क्षेत्र के विकास की गति को तेज़, धीमा या रोक सकता है, पर दिशा प्रकृति ही निर्धारित करती है—जैसे एक बड़े नगर का ट्रैफ़िक सिपाही केवल गति नियंत्रित करता है, मार्ग नहीं बदल सकता। इसलिए इसे ‘स्टॉप-एंड-गो डिटर्मिनिज़्म’ कहा गया। उन्होंने ऑस्ट्रेलिया के शुष्क आंतरिक भाग में अधिक जनसंख्या बसाने की सरकारी योजनाओं का विरोध किया (‘प्रकृति की योजना का पालन करो’)। आज के ‘सतत विकास’ के विचार इसी संतुलित दृष्टि के निकट हैं।
4. संभाव्यतावाद: ओ.एच.के. स्पेट (1950 के दशक) ने कहा कि पर्यावरण न तो मनुष्य की क्रियाओं को पूरी तरह निर्धारित करता है और न ही सभी संभावनाएँ समान होती हैं; बल्कि कुछ क्रियाएँ अन्य की तुलना में अधिक ‘संभाव्य’ (probable) होती हैं। जैसे मानसूनी जलवायु में धान की खेती की संभावना गेहूँ से अधिक है, पर गेहूँ भी उगाया जा सकता है। इसने मनुष्य-पर्यावरण संबंध को सांख्यिकीय संभाव्यता की भाषा में व्यक्त किया और मात्रात्मक भूगोल का मार्ग खोला।
निष्कर्ष: आज भूगोलवेत्ता मनुष्य-पर्यावरण संबंध को दोतरफ़ा, गतिशील और परस्पर प्रभाव वाला मानते हैं—मनुष्य पर्यावरण को बदलता है और बदला हुआ पर्यावरण (जैसे जलवायु परिवर्तन, प्रदूषण, भूस्खलन) मनुष्य को प्रभावित करता है। पारिस्थितिक उपागम, तंत्र विश्लेषण (सिस्टम्स एप्रोच) और सतत विकास इन्हीं प्राचीन विचारों के आधुनिक रूप हैं।
`, 'Environmental determinism, possibilism, neo-determinism and probabilism', `
The relationship between people and nature (environment) is geography's oldest and most central question: does nature control people, or do people control nature? Four main schools of thought answered it.
1. Environmental determinism holds that the physical environment—especially climate, relief and soil—determines people's physical traits, temperament, economic activities, culture and even history and politics. People are passive and obey nature.
• Ancient roots: Hippocrates (Airs, Waters, Places—climate affects health and temperament), Aristotle (people of cold Europe brave but less intelligent, Asians intelligent but less brave, Greeks in between), Strabo; the Arab scholar Ibn Khaldun; Montesquieu (The Spirit of the Laws—hot climates breed laziness and despotism), Bodin.
• Modern advocates: Friedrich Ratzel (Anthropogeographie), Ellen Churchill Semple ("Man is a product of the earth's surface… the earth has mothered him, fed him, set him tasks"), Ellsworth Huntington (Civilization and Climate—the temperate cyclonic climate produces the most energetic civilisations), Henry Thomas Buckle.
• Criticism: oversimplification; ignores human intelligence, technology and culture; different cultures in the same environment, and similar cultures in different environments, refute it; it was used to justify racism and colonialism ("the white man's burden").
2. Possibilism holds that nature offers many possibilities and people choose among them according to their needs, technology, culture and will. People are active agents who transform nature.
• Founders: Vidal de la Blache (genre de vie), Jean Brunhes, Demangeon; Lucien Febvre coined the term ("There are no necessities, but everywhere possibilities; and man, as master of the possibilities, is the judge of their use"). Isaiah Bowman and Carl Sauer in the USA, Fleure in Britain.
• Examples: canal farming in deserts (Israel, Rajasthan), hill terraces, heated homes in cold lands, dams, tunnels and reclaimed land (the polders of the Netherlands).
• Criticism: overrates human power; ignores nature's limits (Antarctica, high mountains, disasters); fits technologically advanced societies best; environmental damage and climate change show that "conquest" of nature is dangerous.
3. Neo-determinism ("stop-and-go determinism"): the Australian geographer Griffith Taylor (1880–1963) proposed a middle path. People can speed up, slow down or stop a region's development, but nature sets its direction—like a traffic policeman in a big city who controls the pace but cannot change the route. Hence "stop-and-go determinism". He opposed government plans to settle large populations in Australia's arid interior ("follow nature's plan"). Today's idea of sustainable development is close to this balanced view.
4. Probabilism: O.H.K. Spate (1950s) argued that the environment neither fully determines human action nor makes all possibilities equal; some actions are more probable than others. In a monsoon climate rice is more probable than wheat, though wheat can be grown. This expressed the human–environment relationship in terms of statistical probability and opened the way to quantitative geography.
Conclusion: today geographers see the human–environment relationship as two-way, dynamic and interactive—people change the environment and the changed environment (climate change, pollution, landslides) affects people in turn. The ecological approach, systems analysis and sustainable development are modern forms of these old ideas.
`);

t(4, 'भूगोल में द्वैतवाद, वैज्ञानिक एवं प्रादेशिक भूगोल का द्विभाजन और भूगोल में एकता', `
द्वैतवाद का अर्थ: भूगोल की विषय-वस्तु इतनी विस्तृत है कि इसके इतिहास में बार-बार ऐसे विरोधी युग्म (द्वैत) उभरे, जिनमें विद्वान दो विपरीत पक्षों में बँट गए। ‘द्वैतवाद’ (dualism) या ‘द्विभाजन’ (dichotomy) का अर्थ है—किसी विषय का दो परस्पर विरोधी या अलग-अलग भागों में विभाजन। इन बहसों ने भूगोल की प्रकृति, उद्देश्य और विधि को परिभाषित करने में बड़ी भूमिका निभाई।
भूगोल के प्रमुख द्वैत:
1. सामान्य (क्रमबद्ध) बनाम विशिष्ट (प्रादेशिक) भूगोल: वेरेनियस (1650) ने यह विभाजन किया। क्रमबद्ध भूगोल किसी एक तत्व (जैसे जलवायु, जनसंख्या) का पूरे विश्व में अध्ययन कर सामान्य नियम बनाता है; प्रादेशिक भूगोल किसी एक प्रदेश के सभी तत्वों का समग्र अध्ययन करता है। हम्बोल्ट को क्रमबद्ध और रिटर को प्रादेशिक भूगोल से जोड़ा जाता है।
2. भौतिक बनाम मानव भूगोल: भौतिक भूगोल प्राकृतिक विज्ञानों की विधियों (प्रयोग, मापन, नियम) से चलता है, जबकि मानव भूगोल सामाजिक विज्ञानों से। 19वीं सदी के अंत में पेशेल और रिक्थोफ़ेन ने भौतिक तथा रैटज़ेल ने मानव भूगोल को आगे बढ़ाया। सोवियत संघ में यह विभाजन सबसे कठोर था। प्रश्न यह है कि क्या दोनों एक ही विषय हैं।
3. नियतिवाद बनाम संभववाद: मनुष्य-पर्यावरण संबंध पर—क्या प्रकृति निर्णायक है या मनुष्य? (रैटज़ेल-सेम्पल बनाम विडाल-फ़ेब्र)।
4. वर्णनी (Idiographic) बनाम नियमात्मक (Nomothetic): यह जर्मन दार्शनिक विंडेलबैंड के विभाजन पर आधारित है। वर्णनी दृष्टि के अनुसार भूगोल अद्वितीय (यूनिक) स्थानों और प्रदेशों का वर्णन करता है, उसके नियम नहीं बनाए जा सकते; नियमात्मक दृष्टि के अनुसार भूगोल को अन्य विज्ञानों की तरह सामान्य नियम और सिद्धांत बनाने चाहिए।
5. ऐतिहासिक बनाम समकालीन भूगोल, सैद्धान्तिक बनाम व्यावहारिक भूगोल, मात्रात्मक बनाम गुणात्मक भूगोल।
वैज्ञानिक और प्रादेशिक भूगोल का द्विभाजन—हार्टशोर्न-शेफ़र विवाद: यह द्वैत बीसवीं सदी के मध्य में सबसे तीव्र हुआ।
• रिचर्ड हार्टशोर्न (‘द नेचर ऑफ़ ज्योग्राफ़ी’, 1939) ने कांट और हेटनर की परंपरा में कहा कि भूगोल का मुख्य कार्य ‘क्षेत्रीय विभेदन’—अर्थात पृथ्वी के विभिन्न क्षेत्रों की भिन्नताओं—का वर्णन और व्याख्या है। प्रत्येक प्रदेश अद्वितीय है, इसलिए भूगोल मुख्यतः वर्णनी (इडियोग्राफ़िक) और प्रादेशिक विषय है।
• फ़्रेड के. शेफ़र ने अपने प्रसिद्ध लेख ‘एक्सेप्शनलिज़्म इन ज्योग्राफ़ी’ (1953) में इसका विरोध किया। उनके अनुसार भूगोल को ‘अपवाद’ मानना ग़लत है; भूगोल को भी विज्ञान की तरह स्थानिक वितरण को नियंत्रित करने वाले सामान्य नियम (स्थानिक नियम) खोजने चाहिए। यह नियमात्मक (नोमोथेटिक), वैज्ञानिक दृष्टि थी।
• हार्टशोर्न ने ‘पर्सपेक्टिव ऑन द नेचर ऑफ़ ज्योग्राफ़ी’ (1959) में उत्तर दिया और स्वीकार किया कि भूगोल में सामान्यीकरण भी आवश्यक है। शेफ़र के विचारों ने ही 1950–60 के दशक की ‘मात्रात्मक क्रांति’ का मार्ग खोला।
भूगोल में एकता: द्वैतों के बावजूद भूगोल एक ही विषय है, क्योंकि—
1. साझा दृष्टिकोण: भूगोल की पहचान उसकी विषय-वस्तु से नहीं, बल्कि उसके ‘स्थानिक दृष्टिकोण’ से है—हर तथ्य को ‘कहाँ’ और ‘वहीं क्यों’ के संदर्भ में देखना।
2. मनुष्य-पर्यावरण संबंध: भौतिक और मानव भूगोल इसी केंद्रीय प्रश्न से जुड़े हैं; उदाहरण के लिए, बाढ़ (भौतिक तथ्य) और बाढ़ से विस्थापन (मानवीय तथ्य) को अलग-अलग नहीं समझा जा सकता।
3. क्रमबद्ध और प्रादेशिक भूगोल परस्पर पूरक हैं—क्रमबद्ध अध्ययन प्रादेशिक अध्ययन के लिए आधार देता है और प्रादेशिक अध्ययन सामान्य नियमों की जाँच का क्षेत्र है। हार्टशोर्न ने इन्हें एक ही सिक्के के दो पहलू कहा (Hartshorne, 1939)।
4. वर्णन और नियम—दोनों आवश्यक हैं; अद्वितीयता को समझने के लिए भी सामान्य सिद्धांतों की आवश्यकता होती है।
5. समान उपकरण और विधियाँ—मानचित्र, क्षेत्र-कार्य, सुदूर संवेदन, GIS—सभी शाखाओं को जोड़ते हैं।
6. आधुनिक ‘तंत्र उपागम’ (सिस्टम्स एप्रोच) और पारिस्थितिक उपागम पृथ्वी को भौतिक और मानवीय तत्वों के परस्पर जुड़े तंत्र के रूप में देखते हैं। जलवायु परिवर्तन, आपदा प्रबंधन, सतत विकास जैसे मुद्दे स्वयं ही भौतिक-मानव एकता की माँग करते हैं।
सोवियत विद्वान अनुचिन ने भी ‘एकीकृत भूगोल’ का समर्थन किया। निष्कर्ष में, द्वैत भूगोल के भीतर स्वस्थ बहस के प्रतीक हैं, जिन्होंने विषय को समृद्ध किया; पर भूगोल की आत्मा उसकी समग्रता (होलिज़्म) और समन्वयकारी प्रकृति में है।
`, 'Dualism in geography; the dichotomy of scientific and regional geography; unity in geography', `
Meaning of dualism: geography's subject matter is so broad that its history has repeatedly thrown up opposed pairs (dualisms) dividing scholars into two camps. Dualism or dichotomy means dividing a subject into two opposed or separate parts. These debates helped define geography's nature, purpose and method.
Main dualisms:
1. General (systematic) versus special (regional) geography: made by Varenius (1650). Systematic geography studies one element (climate, population) across the world and makes general laws; regional geography studies all elements of one region as a whole. Humboldt is linked with the systematic and Ritter with the regional approach.
2. Physical versus human geography: physical geography follows the methods of the natural sciences (experiment, measurement, laws), human geography those of the social sciences. In the late nineteenth century Peschel and Richthofen advanced physical and Ratzel human geography. The split was sharpest in the USSR. The question is whether they form one subject.
3. Determinism versus possibilism: on the human–environment relation—is nature decisive or are people? (Ratzel–Semple versus Vidal–Febvre).
4. Idiographic versus nomothetic: based on the German philosopher Windelband's distinction. The idiographic view says geography describes unique places and regions and cannot make laws; the nomothetic view says geography, like other sciences, should make general laws and theories.
5. Historical versus contemporary, theoretical versus applied, and quantitative versus qualitative geography.
The scientific–regional dichotomy—the Hartshorne–Schaefer debate: this dualism was sharpest in the mid-twentieth century.
• Richard Hartshorne (The Nature of Geography, 1939), following Kant and Hettner, said geography's main task is the description and explanation of areal differentiation—differences between parts of the earth. Each region is unique, so geography is mainly idiographic and regional.
• Fred K. Schaefer, in his famous article "Exceptionalism in Geography" (1953), disagreed. It was wrong to treat geography as an exception; like other sciences it should seek general (spatial) laws governing spatial distributions. This was a nomothetic, scientific view.
• Hartshorne replied in Perspective on the Nature of Geography (1959), accepting that geography also needs generalisation. Schaefer's ideas opened the way to the quantitative revolution of the 1950s–60s.
Unity in geography: despite its dualisms geography is one subject, because—
1. Shared viewpoint: its identity lies not in subject matter but in its spatial perspective—seeing every fact in terms of "where" and "why there".
2. The human–environment relationship links physical and human geography; a flood (physical) and displacement by flood (human) cannot be understood apart.
3. Systematic and regional geography are complementary—systematic study provides the base for regional study, and regions are where general laws are tested. Hartshorne called them two sides of the same coin (Hartshorne, 1939).
4. Both description and laws are needed; even uniqueness is understood through general principles.
5. Common tools and methods—maps, fieldwork, remote sensing, GIS—bind all branches.
6. The modern systems and ecological approaches see the earth as an interlinked system of physical and human elements. Climate change, disaster management and sustainable development themselves demand physical–human unity.
The Soviet scholar Anuchin also argued for a unified geography. In conclusion, dualisms reflect healthy debate that enriched the subject, but geography's essence lies in its holism and integrating nature.
`);

t(4, 'प्रदेश एवं प्रादेशीकरण की संकल्पना', `
प्रदेश की संकल्पना: प्रदेश (region) भूगोल की सबसे महत्वपूर्ण संकल्पनाओं में से एक है। प्रदेश पृथ्वी की सतह का वह भाग है जो एक या अधिक विशेषताओं (मानदंडों) के आधार पर अपने आसपास के क्षेत्रों से भिन्न और भीतर से अपेक्षाकृत समरूप या संगठित हो। प्रदेश कोई प्राकृतिक ‘वस्तु’ नहीं, बल्कि एक ‘बौद्धिक संकल्पना’ (मानसिक रचना) है—भूगोलवेत्ता अपने उद्देश्य के अनुसार मानदंड चुनकर प्रदेशों की सीमाएँ खींचता है। इसलिए एक ही क्षेत्र को अलग-अलग उद्देश्यों के लिए अलग-अलग प्रदेशों में बाँटा जा सकता है।
प्रदेश की विशेषताएँ: (1) निश्चित अवस्थिति और क्षेत्र; (2) आंतरिक समरूपता या कार्यात्मक एकता; (3) सीमाएँ—जो प्रायः संक्रमणकालीन (पेटी के रूप में) होती हैं, स्पष्ट रेखा नहीं; (4) पदानुक्रम—बड़े प्रदेश छोटे उपप्रदेशों में बँटते हैं (मैक्रो, मेसो, माइक्रो); (5) गतिशीलता—प्रदेश समय के साथ बदलते हैं।
विचार का विकास: प्राचीन भारत के जनपद, स्ट्रैबो का प्रादेशिक वर्णन, बुआश के नदी बेसिन, रिटर का प्रादेशिक भूगोल, विडाल के ‘पे’, हर्बर्टसन के प्राकृतिक प्रदेश (1905), हार्टशोर्न का क्षेत्रीय विभेदन और बाद में नियोजन प्रदेश—सब प्रदेश की संकल्पना के विकास के चरण हैं।
प्रदेशों के प्रकार:
1. औपचारिक (समरूप/Homogeneous) प्रदेश: वह प्रदेश जिसमें एक या अधिक विशेषताएँ पूरे क्षेत्र में लगभग समान हों। (क) एकल-तत्व प्रदेश—जैसे जलवायु प्रदेश, मृदा प्रदेश, गेहूँ उत्पादक प्रदेश, भाषाई प्रदेश; (ख) बहु-तत्व (मिश्रित) प्रदेश—जैसे प्राकृतिक प्रदेश (उच्चावच, जलवायु, वनस्पति, मृदा के संयोजन से), कृषि प्रदेश। प्राकृतिक प्रदेश (हर्बर्टसन, कोपेन) और सांस्कृतिक प्रदेश इसके उदाहरण हैं।
2. कार्यात्मक (नोडल/Functional) प्रदेश: वह प्रदेश जो किसी केंद्र (नोड—प्रायः नगर) और उसके चारों ओर के क्षेत्र (पृष्ठप्रदेश, उमलैंड) के बीच कार्यात्मक संबंधों—वस्तुओं, लोगों, सेवाओं, सूचना के प्रवाह—से बँधा होता है। इसमें समरूपता नहीं, बल्कि संगठन होता है। उदाहरण—किसी नगर का दूध-आपूर्ति क्षेत्र, समाचार-पत्र वितरण क्षेत्र, बंदरगाह का पृष्ठप्रदेश, महानगरीय प्रदेश (जैसे राष्ट्रीय राजधानी क्षेत्र)। इसकी सीमा वहाँ होती है जहाँ केंद्र का प्रभाव समाप्त होकर दूसरे केंद्र का प्रभाव शुरू होता है।
3. नियोजन (Planning) प्रदेश: वह प्रदेश जिसे विकास योजनाएँ बनाने और लागू करने के लिए चिह्नित किया जाता है। अच्छा नियोजन प्रदेश—संसाधनों में आत्मनिर्भरता, आंतरिक संगठन, प्रशासनिक सुविधा, समान समस्याएँ, उपयुक्त आकार और जनता की पहचान वाला होना चाहिए। उदाहरण—दामोदर घाटी निगम क्षेत्र (नदी बेसिन), सूखा-प्रवण क्षेत्र, पर्वतीय क्षेत्र, जनजातीय क्षेत्र, कमान क्षेत्र, भारत के 15 कृषि-जलवायु प्रदेश।
4. अन्य: प्रशासनिक प्रदेश (राज्य, ज़िले), आर्थिक प्रदेश (सोवियत संघ—बरान्स्की), समस्याग्रस्त प्रदेश (पिछड़े, बाढ़-प्रवण), सांस्कृतिक और ऐतिहासिक प्रदेश।
प्रादेशीकरण (Regionalisation): किसी बड़े क्षेत्र को निश्चित मानदंडों के आधार पर प्रदेशों में विभाजित करने की प्रक्रिया को प्रादेशीकरण कहते हैं। यह वर्गीकरण के समान है—जैसे वस्तुओं को वर्गों में बाँटा जाता है, वैसे ही क्षेत्रों को प्रदेशों में।
प्रादेशीकरण की विधियाँ: (1) अनुभवजन्य/गुणात्मक—मानचित्रों के आरोपण (सुपरइम्पोज़िशन) और क्षेत्र-ज्ञान के आधार पर; (2) सांख्यिकीय/मात्रात्मक—सूचकांक, भारित सूचकांक, कारक विश्लेषण (फ़ैक्टर एनालिसिस), समूह विश्लेषण (क्लस्टर एनालिसिस), प्रवाह विश्लेषण (कार्यात्मक प्रदेशों के लिए), गुरुत्वाकर्षण मॉडल; (3) आज GIS में बहु-परत विश्लेषण।
भारत में प्रादेशीकरण: एल.डी. स्टैम्प, ओ.एच.के. स्पेट, आर.एल. सिंह (भारत के प्रदेश—5 मैक्रो प्रदेश, अनेक मेसो और माइक्रो), एस.पी. चटर्जी, वी.एल.एस. प्रकाश राव और योजना आयोग (कृषि-जलवायु प्रदेश, 1988-89), तथा वी. नाथ, एल.एस. भट्ट, पी. सेनगुप्ता की आर्थिक और नियोजन प्रदेश योजनाएँ।
महत्व: प्रदेश और प्रादेशीकरण जटिल पृथ्वी को समझने योग्य इकाइयों में बाँटते हैं, क्षेत्रीय भिन्नताओं की तुलना संभव बनाते हैं और प्रादेशिक नियोजन, संसाधन प्रबंधन तथा प्रादेशिक असमानता घटाने का आधार हैं। इसीलिए प्रदेश को ‘भूगोल का हृदय’ कहा गया है।
`, 'Concept of regions and regionalisation', `
Concept of region: the region is one of geography's most important concepts. A region is a part of the earth's surface that differs from surrounding areas on one or more criteria and is relatively uniform or organised within. A region is not a natural "object" but an intellectual concept: the geographer chooses criteria to suit a purpose and draws boundaries. So the same area can be divided differently for different purposes.
Characteristics: (1) definite location and area; (2) internal uniformity or functional unity; (3) boundaries, usually transitional belts rather than sharp lines; (4) hierarchy—large regions divide into sub-regions (macro, meso, micro); (5) dynamism—regions change over time.
Development of the idea: the janapadas of ancient India, Strabo's regional description, Buache's river basins, Ritter's regional geography, Vidal's pays, Herbertson's natural regions (1905), Hartshorne's areal differentiation and later planning regions are all stages in its growth.
Types:
1. Formal (homogeneous) region: one or more features are roughly uniform throughout. (a) Single-feature regions—climatic, soil, wheat-growing, linguistic regions; (b) multi-feature (composite) regions—natural regions (combining relief, climate, vegetation and soil), agricultural regions. Natural regions (Herbertson, Köppen) and cultural regions are examples.
2. Functional (nodal) region: held together by functional links—flows of goods, people, services and information—between a centre (node, usually a city) and its surrounding area (hinterland, umland). It is organised rather than uniform. Examples: a city's milk-supply area, a newspaper's circulation area, a port's hinterland, a metropolitan region (the National Capital Region). Its boundary lies where one centre's influence fades and another's begins.
3. Planning region: an area marked out for making and implementing development plans. A good planning region should be fairly self-sufficient in resources, internally organised, administratively convenient, share common problems, be of suitable size and have popular identity. Examples: the Damodar Valley Corporation area (a river basin), drought-prone areas, hill areas, tribal areas, command areas, India's 15 agro-climatic regions.
4. Others: administrative regions (states, districts), economic regions (USSR—Baransky), problem regions (backward, flood-prone), cultural and historical regions.
Regionalisation is the process of dividing a large area into regions on set criteria. It is like classification—just as objects are grouped into classes, areas are grouped into regions.
Methods: (1) empirical/qualitative—superimposition of maps and field knowledge; (2) statistical/quantitative—indices, weighted indices, factor analysis, cluster analysis, flow analysis (for functional regions), gravity models; (3) multi-layer analysis in GIS today.
Regionalisation of India: L.D. Stamp, O.H.K. Spate, R.L. Singh (regions of India—5 macro regions with many meso and micro regions), S.P. Chatterjee, V.L.S. Prakasa Rao and the Planning Commission (agro-climatic regions, 1988-89), and the economic and planning region schemes of V. Nath, L.S. Bhat and P. Sengupta.
Significance: regions and regionalisation divide a complex earth into understandable units, allow comparison of areal differences and are the basis of regional planning, resource management and reducing regional inequality. That is why the region has been called "the heart of geography".
`);

t(4, 'मात्रात्मक भूगोल एवं भूगोल में नवीन प्रवृत्तियाँ', `
मात्रात्मक क्रांति: 1950 और 1960 के दशक में भूगोल में एक बड़ा परिवर्तन आया, जिसे ‘मात्रात्मक क्रांति’ कहा जाता है। इसमें भूगोल के वर्णनात्मक और प्रादेशिक स्वरूप के स्थान पर गणितीय, सांख्यिकीय और वैज्ञानिक विधियों से स्थानिक नियम, सिद्धांत और मॉडल बनाने पर बल दिया गया। इसका दार्शनिक आधार ‘प्रत्यक्षवाद’ (पॉज़िटिविज़्म) था—ज्ञान केवल अवलोकन, मापन और परिकल्पना-परीक्षण से प्राप्त होता है।
कारण: (1) हार्टशोर्न के वर्णनी प्रादेशिक भूगोल से असंतोष; (2) शेफ़र का लेख ‘एक्सेप्शनलिज़्म इन ज्योग्राफ़ी’ (1953); (3) द्वितीय विश्व युद्ध के बाद विज्ञान और कंप्यूटर का विकास; (4) नियोजन के लिए सटीक विश्लेषण की आवश्यकता; (5) अर्थशास्त्र के अवस्थिति सिद्धांतों (वॉन थ्यूनेन, वेबर, क्रिस्टालर, लॉश) की पुनः खोज।
प्रमुख केंद्र और विद्वान: अमेरिका—वॉशिंगटन विश्वविद्यालय (विलियम गैरिसन, ब्रायन बेरी, रिचर्ड मोरिल, वाल्डो टॉब्लर), आयोवा (शेफ़र, हेरोल्ड मैकार्टी), विलियम बंज (‘थ्योरेटिकल ज्योग्राफ़ी’, 1962); स्वीडन—लुंड विश्वविद्यालय के टॉर्स्टन हैगरस्ट्रैंड (नवाचार प्रसरण, 1953); ब्रिटेन—पीटर हैगेट (‘लोकेशनल एनालिसिस इन ह्यूमन ज्योग्राफ़ी’, 1965) और रिचर्ड चोर्ले के साथ ‘मॉडल्स इन ज्योग्राफ़ी’ (1967); इयान बर्टन का लेख ‘द क्वांटिटेटिव रेवोल्यूशन एंड थ्योरेटिकल ज्योग्राफ़ी’ (1963); डेविड हार्वे की ‘एक्सप्लनेशन इन ज्योग्राफ़ी’ (1969)।
विशेषताएँ एवं योगदान: सांख्यिकीय तकनीकें (सहसंबंध, प्रतीपगमन, कारक विश्लेषण), मॉडल (गुरुत्वाकर्षण मॉडल, केंद्र-स्थल मॉडल, निकटतम-पड़ोसी विश्लेषण, नेटवर्क विश्लेषण), ‘स्थानिक विज्ञान’ के रूप में भूगोल, कंप्यूटर का प्रयोग; भूगोल की वैज्ञानिक प्रतिष्ठा बढ़ी और नियोजन में उपयोगिता बढ़ी।
आलोचना: मनुष्य को ‘आर्थिक रूप से विवेकशील’ मशीन मान लेना; मूल्यों, भावनाओं, संस्कृति और सामाजिक अन्याय की उपेक्षा; अवास्तविक मान्यताएँ (समरूप मैदान); ‘संख्याओं के लिए संख्याएँ’। इसी आलोचना से नई प्रवृत्तियाँ उभरीं।
भूगोल में नवीन प्रवृत्तियाँ:
1. व्यवहारवादी भूगोल (1960 के दशक के अंत से): मनुष्य के वास्तविक निर्णय उसकी धारणा (परसेप्शन), ज्ञान और ‘मानसिक मानचित्रों’ पर आधारित होते हैं, न कि पूर्ण आर्थिक विवेक पर। जूलियन वोल्पर्ट, केविन लिंच (‘द इमेज ऑफ़ द सिटी’, 1960), गिल्बर्ट व्हाइट (बाढ़ संकट की धारणा), हर्बर्ट साइमन का ‘सीमित विवेक’ (संतोषजनक व्यवहार)।
2. मानववादी भूगोल (1970 के दशक): मनुष्य के अनुभव, भावनाएँ, मूल्य, अर्थ और ‘स्थान-बोध’ को केंद्र में रखा; दर्शन—घटनाविज्ञान और अस्तित्ववाद। यी-फ़ू तुआन (‘टोपोफ़िलिया’, 1974; ‘स्पेस एंड प्लेस’, 1977), एडवर्ड रेल्फ़ (‘प्लेस एंड प्लेसलेसनेस’, 1976), ऐनी बटिमर।
3. उग्र (रैडिकल) एवं मार्क्सवादी भूगोल (1970 के दशक): ग़रीबी, असमानता, नस्लवाद, नगरीय संकट, युद्ध की व्याख्या पूँजीवादी संरचना के संदर्भ में; ‘सामाजिक न्याय’ पर बल। डेविड हार्वे (‘सोशल जस्टिस एंड द सिटी’, 1973), रिचर्ड पीट, ‘एंटीपोड’ पत्रिका (1969), विलियम बंज का डेट्रॉइट ‘अभियान’।
4. कल्याणकारी भूगोल: ‘कौन, क्या, कहाँ और कैसे पाता है’ (डेविड स्मिथ, 1977)—जीवन-स्तर और सुविधाओं में स्थानिक असमानता।
5. नारीवादी (जेंडर) भूगोल, उत्तर-आधुनिक भूगोल (बहुलता, भिन्नता, स्थानीयता; एडवर्ड सोजा), उत्तर-औपनिवेशिक भूगोल, नया सांस्कृतिक भूगोल।
6. तंत्र उपागम और पर्यावरणीय/पारिस्थितिक भूगोल: पृथ्वी को परस्पर जुड़े तंत्र के रूप में देखना; जलवायु परिवर्तन, आपदा, सतत विकास, ‘एंथ्रोपोसीन’ की अवधारणा।
7. भू-सूचना विज्ञान: सुदूर संवेदन, GIS, GPS, ड्रोन, बिग डेटा, मशीन लर्निंग—‘भू-स्थानिक क्रांति’; भारत की राष्ट्रीय भू-स्थानिक नीति (2022)।
8. अनुप्रयुक्त भूगोल: नगर एवं प्रादेशिक नियोजन, आपदा प्रबंधन, स्वास्थ्य भूगोल (महामारी का मानचित्रण—कोविड-19), पर्यटन, कृषि नियोजन।
निष्कर्ष: भूगोल आज बहुलवादी (प्लूरलिस्टिक) विषय है, जिसमें मात्रात्मक और गुणात्मक, वैज्ञानिक और मानववादी, सैद्धान्तिक और व्यावहारिक—सभी दृष्टिकोण साथ-साथ चलते हैं।
`, 'Quantitative geography and recent trends in geography', `
The quantitative revolution: in the 1950s and 1960s geography changed fundamentally. The descriptive, regional style gave way to building spatial laws, theories and models with mathematical, statistical and scientific methods. Its philosophical base was positivism—knowledge comes only from observation, measurement and hypothesis testing.
Causes: (1) dissatisfaction with Hartshorne's idiographic regional geography; (2) Schaefer's article "Exceptionalism in Geography" (1953); (3) the growth of science and computers after the Second World War; (4) the need for precise analysis for planning; (5) the rediscovery of economic location theories (von Thünen, Weber, Christaller, Lösch).
Centres and scholars: in the USA—the University of Washington (William Garrison, Brian Berry, Richard Morrill, Waldo Tobler), Iowa (Schaefer, Harold McCarty), William Bunge (Theoretical Geography, 1962); in Sweden—Torsten Hägerstrand of Lund (innovation diffusion, 1953); in Britain—Peter Haggett (Locational Analysis in Human Geography, 1965) and, with Richard Chorley, Models in Geography (1967); Ian Burton's article "The Quantitative Revolution and Theoretical Geography" (1963); David Harvey's Explanation in Geography (1969).
Features and contribution: statistical techniques (correlation, regression, factor analysis), models (gravity, central place, nearest-neighbour, network analysis), geography as "spatial science" and the use of computers. Geography's scientific standing and usefulness in planning rose.
Criticism: it treated people as economically rational machines; ignored values, emotions, culture and social injustice; relied on unrealistic assumptions (uniform plains); "numbers for numbers' sake". New trends grew out of this criticism.
Recent trends:
1. Behavioural geography (from the late 1960s): real decisions depend on perception, knowledge and "mental maps", not perfect economic rationality. Julian Wolpert, Kevin Lynch (The Image of the City, 1960), Gilbert White (perception of flood hazard), Herbert Simon's "bounded rationality" (satisficing behaviour).
2. Humanistic geography (1970s): human experience, feelings, values, meaning and sense of place at the centre; philosophy—phenomenology and existentialism. Yi-Fu Tuan (Topophilia, 1974; Space and Place, 1977), Edward Relph (Place and Placelessness, 1976), Anne Buttimer.
3. Radical and Marxist geography (1970s): explaining poverty, inequality, racism, urban crisis and war in terms of capitalist structures; emphasis on social justice. David Harvey (Social Justice and the City, 1973), Richard Peet, the journal Antipode (1969), William Bunge's Detroit "expedition".
4. Welfare geography: "who gets what, where and how" (David Smith, 1977)—spatial inequality in living standards and services.
5. Feminist (gender) geography, postmodern geography (plurality, difference, locality; Edward Soja), postcolonial geography and the new cultural geography.
6. The systems approach and environmental/ecological geography: seeing the earth as an interlinked system; climate change, disasters, sustainable development and the idea of the Anthropocene.
7. Geoinformatics: remote sensing, GIS, GPS, drones, big data and machine learning—the "geospatial revolution"; India's National Geospatial Policy (2022).
8. Applied geography: urban and regional planning, disaster management, health geography (mapping epidemics—COVID-19), tourism and agricultural planning.
Conclusion: geography today is pluralistic—quantitative and qualitative, scientific and humanistic, theoretical and applied approaches all run side by side.
`);

/*END*/
})(window.BHUGOL.TOPICS = window.BHUGOL.TOPICS || {});
