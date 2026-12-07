/* भूगोल अध्ययन — टॉपिक-वार नोट्स: आर्थिक भूगोल (BA सेमेस्टर V, ओल्ड सिलेबस NEP 2022-25, GEOG502T).
 * Adds BHUGOL.TOPICS["ob_eco"]. Each topic: {u: unit index (0-based), hi:[title, text], en:[title, text]}.
 * One paragraph per line inside each text. Static data, no storage. */
(function(T){
var L = T.ob_eco = T.ob_eco || [];
function t(u, hiT, hi, enT, en){ L.push({u:u, hi:[hiT, hi.trim()], en:[enT, en.trim()]}); }

t(0, 'आर्थिक भूगोल: अर्थ, उद्देश्य एवं क्षेत्र', `
अर्थ: आर्थिक भूगोल मानव भूगोल की वह प्रमुख शाखा है जो पृथ्वी की सतह पर मनुष्य की आर्थिक क्रियाओं—उत्पादन, विनिमय, वितरण और उपभोग—के स्थानिक वितरण, उनकी अवस्थिति के कारणों और उनसे बनने वाले प्रादेशिक प्रतिरूपों का अध्ययन करती है। यह प्रश्न पूछती है: कौन-सी आर्थिक क्रिया कहाँ होती है, वहीं क्यों होती है, और उसका अन्य स्थानों से क्या संबंध है?
परिभाषाएँ: आर.ई. मरफ़ी के अनुसार, ‘आर्थिक भूगोल स्थान-स्थान पर मनुष्य के जीविकोपार्जन के ढंगों में पाई जाने वाली समानताओं और भिन्नताओं का अध्ययन है।’ जोन्स और डार्कनवाल्ड ने इसे ‘मनुष्य की उत्पादक क्रियाओं का भौगोलिक अध्ययन’ कहा। रिचर्ड हार्टशोर्न के क्षेत्रीय विभेदन के विचार को आर्थिक क्रियाओं पर लागू करने वाली शाखा भी इसे कहा जाता है।
विकास: प्रारंभ में इसे ‘वाणिज्यिक भूगोल’ कहा जाता था, जिसका उद्देश्य औपनिवेशिक व्यापार के लिए वस्तुओं के उत्पादन-स्थलों और व्यापार मार्गों की जानकारी देना था। जॉर्ज चिशोम की ‘हैंडबुक ऑफ़ कमर्शियल ज्योग्राफ़ी’ (1889) इसका प्रसिद्ध उदाहरण है। बीसवीं सदी के प्रारंभ में इसका दृष्टिकोण वर्णनात्मक और पर्यावरण-नियतिवादी रहा। 1950–60 के दशक की मात्रात्मक क्रांति के बाद अवस्थिति सिद्धांतों (वॉन थ्यूनेन, वेबर, क्रिस्टालर, लॉश) और सांख्यिकीय मॉडलों का प्रयोग बढ़ा। बाद में व्यवहारवादी, कल्याणकारी, मार्क्सवादी और वैश्वीकरण-केंद्रित उपागम विकसित हुए।
उद्देश्य: (1) संसाधनों के वितरण और उनके उपयोग का अध्ययन; (2) आर्थिक क्रियाओं की अवस्थिति के कारकों की व्याख्या; (3) प्रदेशों के बीच आर्थिक विकास में अंतर और उसके कारणों की पहचान; (4) व्यापार, परिवहन और आर्थिक अंतर्संबंधों का विश्लेषण; (5) प्रादेशिक नियोजन और नीति-निर्माण के लिए आधार प्रदान करना; (6) सतत विकास के लिए संसाधनों के संरक्षण के उपाय सुझाना।
क्षेत्र (विषय-वस्तु): आर्थिक क्रियाओं को सामान्यतः पाँच वर्गों में बाँटकर अध्ययन किया जाता है—
• प्राथमिक क्रियाएँ: प्रकृति से सीधे संसाधन प्राप्त करना—आखेट, संग्रहण, पशुचारण, मत्स्यन, वानिकी, कृषि और खनन (इन्हें करने वालों को ‘लाल कॉलर’ श्रमिक भी कहा जाता है)।
• द्वितीयक क्रियाएँ: कच्चे माल को प्रसंस्कृत कर अधिक मूल्यवान वस्तुएँ बनाना—विनिर्माण उद्योग, निर्माण कार्य (‘नीला कॉलर’)।
• तृतीयक क्रियाएँ: सेवाएँ—व्यापार, परिवहन, संचार, बैंकिंग, शिक्षा, स्वास्थ्य, प्रशासन।
• चतुर्थक क्रियाएँ: ज्ञान-आधारित सेवाएँ—अनुसंधान, सूचना प्रौद्योगिकी, परामर्श, सूचना का संग्रह और प्रसार (‘सफ़ेद कॉलर’)।
• पंचम (क्विनरी) क्रियाएँ: उच्चतम स्तर के निर्णय और नीति-निर्माण—उच्च अधिकारी, नीति निर्माता (‘स्वर्ण कॉलर’)।
उपशाखाएँ: संसाधन भूगोल, कृषि भूगोल, औद्योगिक भूगोल, परिवहन भूगोल, व्यापार (वाणिज्यिक) भूगोल, पर्यटन भूगोल, विपणन भूगोल और विकास का भूगोल।
अन्य विषयों से संबंध: अर्थशास्त्र ‘क्या और कितना’ उत्पादन होता है, यह पूछता है, जबकि आर्थिक भूगोल ‘कहाँ और क्यों वहीं’ पर बल देता है। यह भौतिक भूगोल (जलवायु, मृदा, खनिज), जनसंख्या भूगोल, राजनीति विज्ञान, समाजशास्त्र और पर्यावरण विज्ञान से भी जुड़ा है।
महत्व: आर्थिक भूगोल यह समझने में मदद करता है कि किसी देश या प्रदेश में क्या उगाया जाए, उद्योग कहाँ लगाए जाएँ, परिवहन मार्ग कैसे बनें और व्यापार किन देशों से बढ़ाया जाए। वैश्वीकरण, जलवायु परिवर्तन और संसाधन-संकट के वर्तमान युग में इसका महत्व और बढ़ गया है।
`, 'Economic geography: meaning, aim and scope', `
Meaning: economic geography is a major branch of human geography that studies the spatial distribution of human economic activities—production, exchange, distribution and consumption—the reasons for their location and the regional patterns they create. It asks: which activity takes place where, why there, and how is it linked to other places?
Definitions: R.E. Murphey called it "the study of similarities and differences from place to place in the ways people make a living". Jones and Darkenwald called it "the geographical study of man's productive activities". It is also seen as Hartshorne's idea of areal differentiation applied to economic activity.
Development: it began as "commercial geography", meant to tell colonial traders where goods were produced and which routes carried them; George Chisholm's Handbook of Commercial Geography (1889) is the best-known example. In the early twentieth century it was descriptive and environmentally deterministic. After the quantitative revolution of the 1950s–60s, location theories (von Thünen, Weber, Christaller, Lösch) and statistical models spread. Behavioural, welfare, Marxist and globalisation-centred approaches followed.
Aims: (1) to study the distribution and use of resources; (2) to explain the factors that locate economic activities; (3) to identify differences in development between regions and their causes; (4) to analyse trade, transport and economic links; (5) to provide a basis for regional planning and policy; (6) to suggest ways to conserve resources for sustainable development.
Scope: economic activities are usually grouped into five classes—
• Primary: obtaining resources directly from nature—hunting, gathering, herding, fishing, forestry, farming and mining ("red-collar" workers).
• Secondary: processing raw materials into more valuable goods—manufacturing and construction ("blue-collar").
• Tertiary: services—trade, transport, communication, banking, education, health, administration.
• Quaternary: knowledge-based services—research, information technology, consultancy, collecting and spreading information ("white-collar").
• Quinary: top-level decision-making and policy—senior executives and policy-makers ("gold-collar").
Sub-branches: resource geography, agricultural geography, industrial geography, transport geography, commercial geography, tourism geography, marketing geography and the geography of development.
Links with other subjects: economics asks what and how much is produced; economic geography stresses where and why there. It is also linked to physical geography (climate, soil, minerals), population geography, political science, sociology and environmental science.
Significance: economic geography helps decide what a country or region should grow, where industry should go, how transport routes should run and with which countries trade should grow. In an age of globalisation, climate change and resource stress its importance has only increased.
`);

t(0, 'संसाधन: अर्थ, वर्गीकरण, संकल्पनाएँ एवं संरक्षण', `
अर्थ: प्रकृति में पाया जाने वाला प्रत्येक पदार्थ अपने-आप में संसाधन नहीं होता। कोई वस्तु तभी संसाधन बनती है जब मनुष्य उसे अपनी आवश्यकता की पूर्ति के लिए उपयोग करने की क्षमता (ज्ञान और तकनीक) विकसित कर लेता है, और उसका उपयोग आर्थिक रूप से संभव तथा सांस्कृतिक रूप से स्वीकार्य हो। इसी आधार पर ई.डब्ल्यू. ज़िमरमैन (1933, ‘वर्ल्ड रिसोर्सेज़ एंड इंडस्ट्रीज़’) ने कहा—‘संसाधन होते नहीं, बनते हैं’ (Resources are not, they become)। उदाहरण के लिए, यूरेनियम हज़ारों वर्षों से पृथ्वी में था, पर परमाणु तकनीक के विकास के बाद ही वह संसाधन बना।
संसाधन की संकल्पनाएँ:
• कार्यात्मक संकल्पना (ज़िमरमैन): संसाधन कोई पदार्थ नहीं, बल्कि वह ‘कार्य’ है जो कोई पदार्थ मानव आवश्यकता की पूर्ति में करता है।
• प्रकृति–मनुष्य–संस्कृति त्रिकोण: संसाधन प्रकृति, मनुष्य और संस्कृति (ज्ञान, तकनीक, संस्थाएँ) की अंतःक्रिया से बनते हैं। इसलिए मनुष्य स्वयं भी संसाधन है—‘मानव संसाधन’।
• प्रतिरोध (Resistance): जो तत्व संसाधन के उपयोग में बाधा डालते हैं—जैसे दुर्गम धरातल, कठोर जलवायु, अज्ञान, युद्ध—उन्हें ‘प्रतिरोध’ कहते हैं। तकनीक प्रतिरोधों को घटाकर नए संसाधन बनाती है।
• गतिशील संकल्पना: संसाधन स्थिर नहीं हैं; समय, तकनीक और माँग बदलने पर संसाधन बनते और समाप्त होते रहते हैं।
वर्गीकरण:
1. उत्पत्ति के आधार पर: जैविक (वन, पशु, मछलियाँ, मनुष्य) और अजैविक (मृदा, जल, खनिज, शैल)।
2. समाप्यता के आधार पर: नवीकरणीय (सौर ऊर्जा, पवन, जल, वन—जो प्राकृतिक प्रक्रियाओं से पुनः बनते रहते हैं; पर वन, मृदा जैसे संसाधन अति-दोहन से समाप्त हो सकते हैं) और अनवीकरणीय (कोयला, पेट्रोलियम, खनिज—जिनके बनने में लाखों वर्ष लगते हैं)। धात्विक खनिज पुनर्चक्रणीय हैं, जबकि जीवाश्म ईंधन उपयोग के साथ नष्ट हो जाते हैं।
3. वितरण के आधार पर: सर्वसुलभ (वायु—हर जगह), सामान्य सुलभ (मृदा, जल—अधिकांश जगह), विरल (तांबा, टिन) और एकल-स्थानीय (क्रायोलाइट—ग्रीनलैंड)।
4. विकास की अवस्था के आधार पर: संभावित (ज्ञात पर अभी अप्रयुक्त—जैसे राजस्थान-गुजरात की पवन ऊर्जा का पूरा भाग), विकसित/वास्तविक (सर्वेक्षित और उपयोग में), भंडार (स्टॉक—उपलब्ध पर तकनीक के अभाव में अनुपयोगी, जैसे हाइड्रोजन) और संचित निधि (रिज़र्व—भविष्य के लिए सुरक्षित)।
5. स्वामित्व के आधार पर: व्यक्तिगत, सामुदायिक (चरागाह, श्मशान, तालाब), राष्ट्रीय और अंतरराष्ट्रीय (अनन्य आर्थिक क्षेत्र—EEZ, यानी तट से 200 समुद्री मील—से आगे का महासागर)।
संसाधन संरक्षण: संरक्षण का अर्थ संसाधनों का उपयोग बंद करना नहीं, बल्कि उनका विवेकपूर्ण, कुशल और सतत उपयोग है, ताकि वर्तमान पीढ़ी की आवश्यकताएँ पूरी हों और भावी पीढ़ियों की क्षमता भी बनी रहे (सतत विकास—ब्रंटलैंड रिपोर्ट, 1987)। महात्मा गांधी का कथन प्रसिद्ध है—‘पृथ्वी के पास सबकी आवश्यकता पूरी करने के लिए पर्याप्त है, पर किसी के लालच के लिए नहीं।’
संरक्षण के उपाय: (1) 3R—कम उपयोग (Reduce), पुनः उपयोग (Reuse), पुनर्चक्रण (Recycle); (2) अनवीकरणीय के स्थान पर नवीकरणीय संसाधनों का प्रयोग; (3) वैज्ञानिक खनन और ऊर्जा दक्षता; (4) वनीकरण, मृदा और जल संरक्षण; (5) संसाधन नियोजन—सर्वेक्षण, मानचित्रण, आकलन और योजनाबद्ध विकास; (6) जन-जागरूकता और कानून। पृथ्वी शिखर सम्मेलन (रियो, 1992), एजेंडा 21 और संयुक्त राष्ट्र के सतत विकास लक्ष्य (2015–2030) इसी दिशा में अंतरराष्ट्रीय प्रयास हैं।
`, 'Resources: meaning, classification, concepts and conservation', `
Meaning: not every substance in nature is a resource. Something becomes a resource only when people develop the ability (knowledge and technology) to use it to meet their needs, and when that use is economically feasible and culturally acceptable. Hence E.W. Zimmermann (1933, World Resources and Industries) said, "Resources are not, they become." Uranium lay in the earth for ages, but became a resource only after nuclear technology was developed.
Concepts:
• Functional concept (Zimmermann): a resource is not a substance but the function it performs in satisfying human wants.
• Nature–man–culture triangle: resources arise from the interaction of nature, people and culture (knowledge, technology, institutions). People themselves are therefore a resource—human resources.
• Resistance: factors that hinder use—rugged terrain, harsh climate, ignorance, war—are called resistances. Technology lowers resistances and creates new resources.
• Dynamic concept: resources are not fixed; they are created and exhausted as time, technology and demand change.
Classification:
1. By origin: biotic (forests, animals, fish, people) and abiotic (soil, water, minerals, rocks).
2. By exhaustibility: renewable (solar, wind, water, forests—renewed by natural processes, though forests and soil can be destroyed by over-use) and non-renewable (coal, petroleum, minerals—formed over millions of years). Metals can be recycled; fossil fuels are destroyed by use.
3. By distribution: ubiquitous (air—everywhere), commonalities (soil, water—most places), rarities (copper, tin) and uniquities (cryolite—Greenland).
4. By stage of development: potential (known but not yet used—much of the wind energy of Rajasthan–Gujarat), developed/actual (surveyed and in use), stock (available but unusable for lack of technology, e.g. hydrogen) and reserves (kept for future use).
5. By ownership: individual, community (pastures, burial grounds, ponds), national and international (the ocean beyond the 200-nautical-mile Exclusive Economic Zone).
Conservation does not mean stopping use but using resources wisely, efficiently and sustainably, so that present needs are met without harming future generations (sustainable development—Brundtland Report, 1987). Gandhi's words are well known: "The earth has enough for everyone's need, but not for anyone's greed."
Measures: (1) the 3Rs—reduce, reuse, recycle; (2) replacing non-renewable with renewable resources; (3) scientific mining and energy efficiency; (4) afforestation, soil and water conservation; (5) resource planning—survey, mapping, assessment and planned development; (6) public awareness and law. The Earth Summit (Rio, 1992), Agenda 21 and the UN Sustainable Development Goals (2015–2030) are international efforts in this direction.
`);

t(0, 'आर्थिक भूदृश्य', `
अर्थ: भूदृश्य किसी क्षेत्र का दृश्य स्वरूप है। प्राकृतिक भूदृश्य पर्वत, नदी, वन, मैदान जैसे प्राकृतिक तत्वों से बनता है। जब मनुष्य अपनी आर्थिक क्रियाओं—खेती, खनन, उद्योग, परिवहन, व्यापार, बस्तियाँ—से प्राकृतिक भूदृश्य को बदलता है, तो जो नया दृश्य बनता है उसे ‘आर्थिक भूदृश्य’ कहते हैं। यह सांस्कृतिक भूदृश्य का वह भाग है जो उत्पादन और विनिमय की क्रियाओं से निर्मित होता है। खेतों के आकार, फ़सलों के प्रतिरूप, खदानें, कारख़ाने, सड़कें, रेलमार्ग, बाज़ार, बंदरगाह और नगर—सब आर्थिक भूदृश्य के तत्व हैं।
विचार का विकास: अमेरिकी भूगोलवेत्ता कार्ल सावर (1925, ‘द मॉर्फ़ोलॉजी ऑफ़ लैंडस्केप’) ने कहा कि ‘संस्कृति कर्ता है, प्राकृतिक क्षेत्र माध्यम है और सांस्कृतिक भूदृश्य परिणाम है।’ जर्मन अर्थशास्त्री ऑगस्ट लॉश ने ‘आर्थिक भूदृश्य’ शब्द का विशेष प्रयोग किया—उनके अनुसार बाज़ार क्षेत्रों के षट्कोणीय जाल और नगरों की व्यवस्था से एक आदर्श ‘आर्थिक भूदृश्य’ बनता है। वॉन थ्यूनेन के संकेंद्रीय कृषि वलय भी एक सैद्धान्तिक आर्थिक भूदृश्य को दर्शाते हैं।
आर्थिक भूदृश्य के प्रमुख प्रकार:
1. आखेट-संग्रहण भूदृश्य: अमेज़न, कांगो बेसिन और कालाहारी में—प्राकृतिक भूदृश्य में न्यूनतम परिवर्तन, अस्थायी झोपड़ियाँ।
2. पशुचारण भूदृश्य: मध्य एशिया के स्टेपी, सहारा, अरब, मंगोलिया—चलवासी तंबू, चरागाह; व्यापारिक पशुपालन क्षेत्रों (अर्जेंटीना के पम्पास, ऑस्ट्रेलिया, अमेरिका के ग्रेट प्लेन्स) में बाड़ लगे विशाल रैंच, पवनचक्कियाँ, जल-कुंड।
3. कृषि भूदृश्य: मानसूनी एशिया में छोटे-छोटे धान के खेत, मेड़ें, नहरें, सघन गाँव; हिमालय और दक्षिण-पूर्व एशिया में सीढ़ीदार खेत; अमेरिका-कनाडा के प्रेयरी में विशाल आयताकार गेहूँ के खेत, अन्न भंडार (ग्रेन एलिवेटर), दूर-दूर बिखरे फ़ार्महाउस; बागानी क्षेत्रों में चाय-कॉफ़ी के ढाल, श्रमिक बस्तियाँ और प्रसंस्करण कारख़ाने।
4. खनन भूदृश्य: खुली खदानें, कोयले के ढेर, खान-नगर, रोपवे, टेलिंग तालाब—जैसे झरिया, सिंगरौली, ऑस्ट्रेलिया का पिलबारा क्षेत्र। खनन के बाद ‘परित्यक्त भूदृश्य’ भी बनता है।
5. औद्योगिक भूदृश्य: चिमनियाँ, कारख़ाने, गोदाम, रेल-यार्ड, श्रमिक बस्तियाँ, प्रदूषण—जैसे जर्मनी का रूर, भारत का हुगली और छोटा नागपुर क्षेत्र। उत्तर-औद्योगिक युग में पुराने औद्योगिक क्षेत्रों का पतन होकर ‘रस्ट बेल्ट’ बना और आधुनिक प्रौद्योगिकी पार्क तथा विशेष आर्थिक क्षेत्र (साफ़-सुथरे परिसर) उभरे।
6. परिवहन एवं व्यापार भूदृश्य: राजमार्ग, रेल जंक्शन, बंदरगाह, हवाई अड्डे, बाज़ार, मॉल, लॉजिस्टिक पार्क।
7. नगरीय भूदृश्य: केंद्रीय व्यावसायिक क्षेत्र (CBD) की ऊँची इमारतें, आवासीय क्षेत्र, औद्योगिक क्षेत्र, उपनगर—जिनका विन्यास भूमि-मूल्य और सुगम्यता पर निर्भर है।
आर्थिक भूदृश्य को प्रभावित करने वाले कारक: (1) भौतिक दशाएँ—धरातल, जलवायु, मृदा, जल, खनिज; (2) तकनीक का स्तर; (3) जनसंख्या घनत्व; (4) बाज़ार और परिवहन से दूरी; (5) सांस्कृतिक परंपराएँ (जैसे भूमि विरासत के नियम, जिनसे खेत छोटे होते जाते हैं); (6) राजनीतिक-आर्थिक व्यवस्था—पूँजीवादी, समाजवादी (सोवियत संघ के विशाल सामूहिक फ़ार्म) या मिश्रित; (7) सरकारी नीतियाँ (भूमि सुधार, चकबंदी, औद्योगिक नीति)।
परिवर्तनशीलता: आर्थिक भूदृश्य स्थिर नहीं है। हरित क्रांति ने पंजाब के भूदृश्य को नलकूपों, ट्रैक्टरों और गेहूँ-धान के एकफ़सली खेतों में बदला; नगरीकरण ने कृषि भूमि को आवासीय कॉलोनियों में बदला; वैश्वीकरण ने बहुराष्ट्रीय कंपनियों के कार्यालय और लॉजिस्टिक केंद्र बनाए।
महत्व: आर्थिक भूदृश्य को पढ़कर किसी क्षेत्र के विकास का स्तर, उसकी अर्थव्यवस्था, तकनीक और इतिहास समझा जा सकता है। यही कारण है कि क्षेत्र-अध्ययन और उपग्रह चित्रों से भूदृश्य का विश्लेषण आर्थिक भूगोल का महत्वपूर्ण उपकरण है।
`, 'Economic landscapes', `
Meaning: a landscape is the visible form of an area. A natural landscape is made up of mountains, rivers, forests and plains. When people change it through economic activity—farming, mining, industry, transport, trade, settlement—the new scene is an "economic landscape". It is the part of the cultural landscape created by production and exchange. Field shapes, crop patterns, mines, factories, roads, railways, markets, ports and towns are all elements of it.
Development of the idea: the American geographer Carl Sauer (1925, The Morphology of Landscape) said, "Culture is the agent, the natural area is the medium, the cultural landscape is the result." The German economist August Lösch used the term "economic landscape" in a special sense: the hexagonal net of market areas and the arrangement of towns form an ideal economic landscape. Von Thünen's concentric farming rings also describe a theoretical economic landscape.
Main types:
1. Hunting–gathering landscapes: the Amazon, the Congo basin, the Kalahari—minimal change to nature, temporary huts.
2. Pastoral landscapes: the steppes of Central Asia, the Sahara, Arabia, Mongolia—nomad tents and pastures; in commercial ranching areas (the Argentine Pampas, Australia, the US Great Plains) huge fenced ranches, windmills and water troughs.
3. Agricultural landscapes: small paddy fields, bunds, canals and compact villages in monsoon Asia; terraced fields in the Himalaya and South-East Asia; vast rectangular wheat fields, grain elevators and scattered farmhouses on the North American prairies; tea and coffee slopes, labour lines and processing factories in plantation areas.
4. Mining landscapes: open-cast pits, coal dumps, mining towns, ropeways and tailing ponds—Jharia, Singrauli, the Pilbara of Australia. After mining ends, derelict landscapes remain.
5. Industrial landscapes: chimneys, factories, warehouses, rail yards, workers' housing and pollution—the Ruhr in Germany, the Hugli and Chota Nagpur regions in India. In the post-industrial age old industrial areas declined into "rust belts" while clean technology parks and SEZ campuses emerged.
6. Transport and trade landscapes: highways, rail junctions, ports, airports, markets, malls and logistics parks.
7. Urban landscapes: the tall buildings of the CBD, residential and industrial zones and suburbs, arranged by land value and accessibility.
Factors: (1) physical conditions—relief, climate, soil, water, minerals; (2) level of technology; (3) population density; (4) distance from markets and transport; (5) cultural traditions (e.g. inheritance rules that keep subdividing fields); (6) political-economic system—capitalist, socialist (the huge collective farms of the USSR) or mixed; (7) government policy (land reform, consolidation, industrial policy).
Change: economic landscapes are not fixed. The Green Revolution turned Punjab into a landscape of tube-wells, tractors and wheat–rice fields; urbanisation turns farmland into housing colonies; globalisation adds multinational offices and logistics hubs.
Significance: reading an economic landscape reveals a region's level of development, economy, technology and history. That is why field study and satellite-image analysis of landscapes are key tools of economic geography.
`);

t(1, 'प्राथमिक उत्पादन, वन अर्थव्यवस्था एवं मृदा संसाधन', `
प्राथमिक उत्पादन: वे सभी आर्थिक क्रियाएँ जिनमें मनुष्य प्रकृति से सीधे वस्तुएँ प्राप्त करता है, प्राथमिक उत्पादन कहलाती हैं—आखेट एवं संग्रहण, पशुचारण, कृषि, वानिकी, मत्स्यन और खनन। ये मानव की सबसे प्राचीन क्रियाएँ हैं और आज भी विकासशील देशों में अधिकांश लोग इन्हीं पर निर्भर हैं। विकसित देशों में प्राथमिक क्षेत्र में लगे लोगों का अनुपात बहुत कम (5 प्रतिशत से भी कम) है, जबकि भारत जैसे देशों में लगभग आधी कार्यशील जनसंख्या इसमें लगी है। प्राथमिक क्रियाएँ भौतिक पर्यावरण पर सबसे अधिक निर्भर होती हैं।
• आखेट एवं संग्रहण: सबसे पुरानी क्रिया; आज केवल कुछ समुदायों तक सीमित—कालाहारी के सान (बुशमैन), कांगो के पिग्मी, अमेज़न की जनजातियाँ, अंडमान के ओंगे और जारवा। व्यापारिक संग्रहण भी होता है—जैसे चिकल (च्यूइंग गम), रबड़, बालाटा, सिनकोना की छाल, तेंदू पत्ता।
• पशुचारण: चलवासी (अफ़्रीका, मध्य एशिया, अरब—ऋतु-प्रवास) और व्यापारिक (रैंचिंग—ऑस्ट्रेलिया, न्यूज़ीलैंड, अर्जेंटीना, अमेरिका)।
वनस्पति एवं वन अर्थव्यवस्था: वन पृथ्वी के लगभग 31 प्रतिशत स्थलीय भाग पर फैले हैं (FAO)। वनों के प्रमुख प्रकार और उनकी अर्थव्यवस्था—
1. उष्णकटिबंधीय वर्षा वन (अमेज़न, कांगो, इंडोनेशिया): कठोर लकड़ी—महोगनी, आबनूस, रोज़वुड; पर प्रजातियों की विविधता, घनत्व, परिवहन की कठिनाई और गर्म-आर्द्र जलवायु के कारण व्यापारिक दोहन सीमित। आज इनका तीव्र विनाश (पशुपालन, सोयाबीन, ताड़-तेल बागान) चिंता का विषय है।
2. उष्णकटिबंधीय पर्णपाती (मानसूनी) वन (भारत, म्यांमार, थाईलैंड): सागौन, साल, शीशम—मूल्यवान इमारती लकड़ी; बाँस, लाख, तेंदू पत्ता जैसे लघु वनोपज।
3. शीतोष्ण पर्णपाती एवं मिश्रित वन (पश्चिमी यूरोप, पूर्वी अमेरिका, चीन): ओक, बीच, मेपल—अधिकांश कृषि के लिए साफ़ किए जा चुके।
4. कोणधारी (टैगा) वन (कनाडा, रूस, स्कैंडिनेविया): विश्व की नरम लकड़ी का प्रमुख स्रोत—पाइन, स्प्रूस, फ़र। एक ही प्रजाति के बड़े क्षेत्र, सीधे तने, हल्की लकड़ी, शीत ऋतु में बर्फ़ पर लट्ठे ढोना और बसंत में नदियों द्वारा बहाना—ये विशेषताएँ इन्हें लकड़ी, लुगदी और कागज़ उद्योग के लिए आदर्श बनाती हैं। कनाडा और स्वीडन-फ़िनलैंड प्रमुख कागज़ निर्यातक हैं।
वनों का आर्थिक महत्व: इमारती लकड़ी, ईंधन, लुगदी-कागज़, प्लाइवुड, रेज़िन, गोंद, औषधियाँ, फल, चारा; जनजातियों की आजीविका; पर्यटन। पर्यावरणीय महत्व—कार्बन अवशोषण, जलवायु और जल-चक्र का संतुलन, मृदा संरक्षण, जैव-विविधता। संरक्षण के लिए वनीकरण, सामाजिक वानिकी, कृषि-वानिकी, सतत वन प्रबंधन (वन प्रमाणन—FSC) और REDD+ जैसे अंतरराष्ट्रीय प्रयास किए जा रहे हैं।
मृदा संसाधन: मृदा प्राथमिक उत्पादन का आधार है—विश्व का लगभग 95 प्रतिशत भोजन प्रत्यक्ष या अप्रत्यक्ष रूप से मृदा से आता है। मृदा बनने की प्रक्रिया अत्यंत धीमी है, इसलिए व्यावहारिक रूप से यह एक सीमित संसाधन है। प्रमुख विश्व मृदाएँ—चर्नोज़म (यूक्रेन, रूस के स्टेपी, अमेरिका के प्रेयरी—अत्यंत उपजाऊ काली मृदा, ‘विश्व का अन्न भंडार’), पॉडज़ोल (टैगा—अम्लीय, कम उपजाऊ), लैटेराइट (उष्ण-आर्द्र क्षेत्र), जलोढ़ (नदी घाटियाँ और डेल्टा—गंगा, नील, यांग्त्सी), मरुस्थलीय और टुंड्रा मृदाएँ।
मृदा ह्रास और संरक्षण: जल और पवन अपरदन, लवणीकरण, अम्लीकरण, पोषक तत्वों की कमी, प्रदूषण और मरुस्थलीकरण मृदा के प्रमुख खतरे हैं। संयुक्त राष्ट्र के अनुसार विश्व की लगभग एक-तिहाई मृदा किसी न किसी रूप में क्षरित है। संरक्षण के उपाय—समोच्च जुताई, सीढ़ीदार खेत, पट्टीदार खेती, फ़सल चक्र, आवरण फ़सलें, जैविक खाद, वायुरोधक वृक्ष, शून्य-जुताई (कंज़र्वेशन एग्रीकल्चर) और चराई का नियंत्रण।
`, 'Primary production, forest economy and soil resources', `
Primary production covers all activities in which people take goods directly from nature—hunting and gathering, herding, farming, forestry, fishing and mining. These are the oldest human activities, and most people in developing countries still depend on them. In developed countries less than 5 per cent of workers are in the primary sector, while in countries like India about half the workforce is. Primary activities depend most on the physical environment.
• Hunting and gathering: the oldest activity, now limited to a few groups—the San (Bushmen) of the Kalahari, the Pygmies of the Congo, Amazonian tribes, the Onge and Jarawa of the Andamans. Commercial gathering also exists—chicle (chewing gum), rubber, balata, cinchona bark, tendu leaves.
• Herding: nomadic (Africa, Central Asia, Arabia—transhumance) and commercial (ranching—Australia, New Zealand, Argentina, the USA).
Vegetation and forest economy: forests cover about 31 per cent of the land (FAO). Main types:
1. Tropical rainforests (Amazon, Congo, Indonesia): hardwoods—mahogany, ebony, rosewood—but species mixture, density, poor transport and a hot, humid climate limit commercial use. Their rapid clearing for cattle, soybean and oil-palm is a major concern.
2. Tropical deciduous (monsoon) forests (India, Myanmar, Thailand): teak, sal, shisham—valuable timber—and minor produce such as bamboo, lac and tendu leaves.
3. Temperate deciduous and mixed forests (western Europe, eastern USA, China): oak, beech, maple—mostly cleared for farming.
4. Coniferous (taiga) forests (Canada, Russia, Scandinavia): the main source of the world's softwood—pine, spruce, fir. Large single-species stands, straight trunks, light wood, logs hauled over snow in winter and floated down rivers in spring make them ideal for timber, pulp and paper. Canada, Sweden and Finland are leading paper exporters.
Economic value: timber, fuel, pulp and paper, plywood, resin, gum, medicines, fruit and fodder; tribal livelihoods; tourism. Environmental value: carbon storage, climate and water balance, soil protection, biodiversity. Afforestation, social forestry, agroforestry, sustainable forest management (FSC certification) and REDD+ aim to conserve them.
Soil resources: soil is the base of primary production—about 95 per cent of the world's food comes directly or indirectly from it. Soil forms very slowly, so in practice it is a finite resource. Major world soils: chernozem (steppes of Ukraine and Russia, US prairies—very fertile black soil, "the world's granary"), podzol (taiga—acidic, low fertility), laterite (hot, humid areas), alluvium (river valleys and deltas—Ganga, Nile, Yangtze), desert and tundra soils.
Degradation and conservation: water and wind erosion, salinisation, acidification, nutrient loss, pollution and desertification threaten soil; the UN estimates that about a third of the world's soils are degraded. Remedies: contour ploughing, terracing, strip cropping, crop rotation, cover crops, organic manure, wind-breaks, zero tillage (conservation agriculture) and controlled grazing.
`);

t(1, 'खनिज संसाधन: लौह अयस्क एवं बॉक्साइट', `
खनिज: खनिज प्राकृतिक रूप से पाए जाने वाले अकार्बनिक पदार्थ हैं, जिनकी निश्चित रासायनिक संरचना और भौतिक गुण होते हैं। आर्थिक दृष्टि से इन्हें धात्विक (लौह—लोहा, मैंगनीज़, निकल, कोबाल्ट; अलौह—तांबा, बॉक्साइट, सीसा, जस्ता, टिन; बहुमूल्य—सोना, चाँदी, प्लैटिनम) और अधात्विक (अभ्रक, चूना पत्थर, जिप्सम, गंधक) तथा ऊर्जा खनिजों (कोयला, पेट्रोलियम, यूरेनियम) में बाँटा जाता है। खनिजों का वितरण असमान है; ये अनवीकरणीय हैं और उनका खनन आर्थिक रूप से तभी संभव है जब अयस्क में धातु की पर्याप्त मात्रा हो।
1. लौह अयस्क: लोहा आधुनिक सभ्यता की ‘रीढ़’ है—मशीनें, रेल, जहाज़, भवन, पुल, वाहन, सब इस्पात पर निर्भर हैं। लौह अयस्क के चार प्रमुख प्रकार हैं:
• मैग्नेटाइट: सर्वोत्तम, लगभग 72 प्रतिशत लोहा, काला, चुंबकीय गुण वाला।
• हेमेटाइट: 60–70 प्रतिशत लोहा, लाल रंग; सबसे अधिक प्रयुक्त।
• लिमोनाइट: 40–60 प्रतिशत लोहा, पीला-भूरा।
• सिडेराइट: 40–48 प्रतिशत लोहा, अशुद्धियाँ अधिक।
विश्व वितरण: लौह अयस्क मुख्यतः प्राचीन आग्नेय और रूपांतरित चट्टानों (प्रीकैम्ब्रियन शील्ड) में मिलता है।
• ऑस्ट्रेलिया—विश्व का सबसे बड़ा उत्पादक और निर्यातक; पश्चिमी ऑस्ट्रेलिया का पिलबारा क्षेत्र (माउंट टॉम प्राइस, माउंट न्यूमैन), निर्यात बंदरगाह पोर्ट हेडलैंड और डैम्पियर; मुख्य ख़रीदार चीन, जापान, दक्षिण कोरिया।
• ब्राज़ील—दूसरा बड़ा उत्पादक; मिनास गेराइस (इटाबिरा) और कराजास (अमेज़न), अत्यंत उच्च कोटि का हेमेटाइट।
• चीन—बड़ा उत्पादक पर निम्न कोटि का अयस्क, इसलिए विश्व का सबसे बड़ा आयातक (आनशान क्षेत्र)।
• भारत—ओडिशा, छत्तीसगढ़, कर्नाटक, झारखंड, गोवा; उच्च कोटि का हेमेटाइट।
• रूस (कुर्स्क चुंबकीय विसंगति क्षेत्र), यूक्रेन (क्रिवॉय रोग), स्वीडन (किरुना-गैलिवारे—उच्च कोटि का मैग्नेटाइट, नार्विक बंदरगाह से निर्यात), अमेरिका (लेक सुपीरियर क्षेत्र—मेसाबी रेंज), कनाडा (लैब्राडोर-क्यूबेक) और दक्षिण अफ़्रीका।
व्यापार: लौह अयस्क भारी और कम मूल्य का पदार्थ है, इसलिए इसका व्यापार सस्ते समुद्री परिवहन (बड़े बल्क-कैरियर जहाज़) से होता है। ऑस्ट्रेलिया और ब्राज़ील मिलकर विश्व निर्यात का अधिकांश भाग देते हैं।
2. बॉक्साइट: एल्युमिनियम का मुख्य अयस्क—जलयोजित एल्युमिनियम ऑक्साइड। यह उष्ण-आर्द्र जलवायु में चट्टानों के तीव्र अपक्षय और निक्षालन से लैटेराइट के साथ बनता है, इसलिए उष्णकटिबंधीय क्षेत्रों में अधिक मिलता है। बॉक्साइट से पहले ‘एल्युमिना’ (बायर प्रक्रिया) और फिर विद्युत-अपघटन (हॉल-हेरोल्ट प्रक्रिया) से एल्युमिनियम बनता है। लगभग 4–5 टन बॉक्साइट से 1 टन एल्युमिनियम बनता है और इसमें बहुत अधिक बिजली लगती है, इसलिए एल्युमिनियम प्रगलन संयंत्र सस्ती बिजली (विशेषकर जलविद्युत) वाले स्थानों—कनाडा का क्यूबेक, नॉर्वे, आइसलैंड—में लगते हैं।
उपयोग: एल्युमिनियम हल्का, मज़बूत, जंग-रोधी और विद्युत का अच्छा चालक है—विमान, वाहन, बिजली के तार, बर्तन, पैकेजिंग (फ़ॉयल, कैन), भवन निर्माण।
विश्व वितरण: ऑस्ट्रेलिया (वीपा—क्वींसलैंड, डार्लिंग रेंज—पश्चिमी ऑस्ट्रेलिया; सबसे बड़ा उत्पादक), गिनी (सबसे बड़े भंडार; तेज़ी से बढ़ता उत्पादन), चीन, ब्राज़ील (पारा राज्य), भारत (ओडिशा—पंचपटमाली, गुजरात, झारखंड, छत्तीसगढ़, महाराष्ट्र), इंडोनेशिया, जमैका और सूरीनाम।
संरक्षण: दोनों खनिज अनवीकरणीय हैं। इस्पात और एल्युमिनियम का पुनर्चक्रण बहुत लाभदायक है—एल्युमिनियम के पुनर्चक्रण में नया एल्युमिनियम बनाने की तुलना में लगभग 95 प्रतिशत कम ऊर्जा लगती है। खनन से वनोन्मूलन, जनजातीय विस्थापन (जैसे नियमगिरि, ओडिशा का विवाद) और प्रदूषण की समस्याएँ होती हैं, इसलिए वैज्ञानिक खनन और पुनर्वास आवश्यक है।
`, 'Mineral resources: iron ore and bauxite', `
Minerals are naturally occurring inorganic substances with a definite chemical composition and physical properties. Economically they are metallic (ferrous—iron, manganese, nickel, cobalt; non-ferrous—copper, bauxite, lead, zinc, tin; precious—gold, silver, platinum), non-metallic (mica, limestone, gypsum, sulphur) and energy minerals (coal, petroleum, uranium). They are unevenly distributed and non-renewable, and mining pays only when the ore holds enough metal.
1. Iron ore: iron is the backbone of modern civilisation—machines, railways, ships, buildings, bridges and vehicles all depend on steel. Four main ores:
• Magnetite: the best, about 72 per cent iron, black and magnetic.
• Haematite: 60–70 per cent iron, red; the most widely used.
• Limonite: 40–60 per cent iron, yellowish-brown.
• Siderite: 40–48 per cent iron, with many impurities.
World distribution: iron ore occurs mainly in ancient igneous and metamorphic rocks (Precambrian shields).
• Australia—the largest producer and exporter; the Pilbara of Western Australia (Mount Tom Price, Mount Newman), exported through Port Hedland and Dampier, mainly to China, Japan and South Korea.
• Brazil—second; Minas Gerais (Itabira) and Carajás (Amazon), very high-grade haematite.
• China—a large producer of low-grade ore, hence the world's largest importer (Anshan area).
• India—Odisha, Chhattisgarh, Karnataka, Jharkhand, Goa; high-grade haematite.
• Russia (Kursk Magnetic Anomaly), Ukraine (Kryvyi Rih), Sweden (Kiruna–Gällivare—high-grade magnetite exported via Narvik), the USA (Lake Superior—Mesabi Range), Canada (Labrador–Quebec) and South Africa.
Trade: iron ore is heavy and low in value, so it moves by cheap sea transport in large bulk carriers. Australia and Brazil supply most world exports.
2. Bauxite: the main ore of aluminium—hydrated aluminium oxide. It forms with laterite through intense weathering and leaching in hot, humid climates, so it is common in the tropics. Bauxite is refined into alumina (Bayer process) and then smelted by electrolysis (Hall–Héroult process). About 4–5 tonnes of bauxite make 1 tonne of aluminium, using a great deal of electricity, so smelters locate where power—especially hydro—is cheap: Quebec in Canada, Norway, Iceland.
Uses: aluminium is light, strong, rust-proof and a good conductor—aircraft, vehicles, power cables, utensils, packaging (foil, cans) and construction.
World distribution: Australia (Weipa—Queensland, Darling Range—Western Australia; the largest producer), Guinea (the largest reserves, fast-growing output), China, Brazil (Pará), India (Odisha—Panchpatmali, Gujarat, Jharkhand, Chhattisgarh, Maharashtra), Indonesia, Jamaica and Suriname.
Conservation: both are non-renewable. Recycling steel and aluminium pays well—recycled aluminium needs about 95 per cent less energy than new metal. Mining brings deforestation, tribal displacement (e.g. the Niyamgiri dispute in Odisha) and pollution, so scientific mining and rehabilitation are essential.
`);

t(1, 'शक्ति संसाधन: कोयला, पेट्रोलियम एवं जलविद्युत; संसाधन संरक्षण', `
शक्ति (ऊर्जा) संसाधन आधुनिक अर्थव्यवस्था के इंजन हैं। उद्योग, परिवहन, कृषि (पंप, ट्रैक्टर), घरेलू उपयोग और सेवाएँ—सब ऊर्जा पर निर्भर हैं। किसी देश का प्रति व्यक्ति ऊर्जा उपभोग उसके विकास का सूचक माना जाता है। आज विश्व की अधिकांश व्यावसायिक ऊर्जा जीवाश्म ईंधनों—कोयला, पेट्रोलियम और प्राकृतिक गैस—से आती है।
1. कोयला: ‘काला सोना’; औद्योगिक क्रांति का आधार। यह करोड़ों वर्ष पहले दलदली वनों की वनस्पति के दबने, दाब और ताप से कार्बनीकरण द्वारा बना। अधिकांश कोयला कार्बोनिफ़ेरस काल (उत्तरी गोलार्ध) और गोंडवाना काल (भारत, ऑस्ट्रेलिया, दक्षिण अफ़्रीका) का है। कार्बन मात्रा के अनुसार प्रकार—एंथ्रासाइट (80–95 प्रतिशत कार्बन, सर्वोत्तम), बिटुमिनस (60–80 प्रतिशत, सबसे अधिक प्रयुक्त; कोकिंग कोयला इस्पात के लिए), लिग्नाइट (भूरा कोयला, 40–55 प्रतिशत) और पीट (सबसे निम्न)।
विश्व वितरण: चीन—विश्व का सबसे बड़ा उत्पादक और उपभोक्ता (शांक्सी, इनर मंगोलिया); भारत—दूसरा (झारखंड, ओडिशा, छत्तीसगढ़); अमेरिका (अप्लेशियन क्षेत्र, व्योमिंग), इंडोनेशिया और ऑस्ट्रेलिया (सबसे बड़े निर्यातकों में; न्यू साउथ वेल्स, क्वींसलैंड), रूस (कुज़बास), दक्षिण अफ़्रीका, जर्मनी (रूर—ऐतिहासिक) और पोलैंड। कोयला बिजली उत्पादन का अब भी सबसे बड़ा स्रोत है, पर यह कार्बन डाइऑक्साइड उत्सर्जन का भी सबसे बड़ा स्रोत है।
2. पेट्रोलियम एवं प्राकृतिक गैस: ‘तरल सोना’; परिवहन का मुख्य ईंधन और पेट्रो-रसायन उद्योग (प्लास्टिक, उर्वरक, कृत्रिम रेशे) का कच्चा माल। यह समुद्री जीवों और वनस्पति के अवशेषों से अवसादी चट्टानों में बनता है और अपनति (एंटीक्लाइन) तथा भ्रंश-जाल में संचित होता है। प्राकृतिक गैस प्रायः पेट्रोलियम के साथ मिलती है और अपेक्षाकृत स्वच्छ ईंधन है।
विश्व वितरण: पश्चिम एशिया (फ़ारस की खाड़ी क्षेत्र—सऊदी अरब का घावर क्षेत्र विश्व का सबसे बड़ा थलीय तेल क्षेत्र, इराक, ईरान, कुवैत, यूएई) में विश्व के सबसे बड़े भंडार; अमेरिका—वर्तमान में सबसे बड़ा उत्पादक (टेक्सास, मैक्सिको की खाड़ी, शेल तेल); रूस (पश्चिमी साइबेरिया, वोल्गा-यूराल); कनाडा (अल्बर्टा का तेल-बालू); वेनेज़ुएला (सबसे बड़े प्रमाणित भंडार—ओरिनोको बेल्ट); नाइजीरिया, लीबिया, अल्जीरिया; उत्तरी सागर (नॉर्वे, ब्रिटेन)। तेल निर्यातक देशों का संगठन ओपेक (OPEC, 1960, बगदाद) तेल की क़ीमतों और आपूर्ति पर बड़ा प्रभाव रखता है। प्राकृतिक गैस में अमेरिका, रूस, ईरान और क़तर अग्रणी हैं।
3. जलविद्युत: बहते जल की स्थितिज ऊर्जा से टर्बाइन चलाकर बनाई जाने वाली स्वच्छ और नवीकरणीय ऊर्जा। अनुकूल दशाएँ—पर्याप्त और नियमित जल प्रवाह, ऊँचा जलप्रपात या ढाल (जल-शीर्ष), बाँध के लिए उपयुक्त संकरी घाटी और मज़बूत चट्टान, बाज़ार की निकटता और कोयले की कमी। प्रमुख देश—चीन (सबसे बड़ा उत्पादक; यांग्त्सी पर थ्री गॉर्जेस बाँध विश्व का सबसे बड़ा जलविद्युत संयंत्र), ब्राज़ील (इताइपु—पराना नदी पर ब्राज़ील-पराग्वे), कनाडा (क्यूबेक, ब्रिटिश कोलंबिया), अमेरिका (कोलंबिया नदी—ग्रैंड कूली, टेनेसी घाटी), रूस, नॉर्वे (बिजली का लगभग 90 प्रतिशत जलविद्युत से) और भारत।
संसाधन संरक्षण (ऊर्जा): जीवाश्म ईंधन सीमित हैं, उनके भंडार असमान रूप से वितरित हैं (जिससे भू-राजनीतिक तनाव होते हैं) और उनका उपयोग वायु प्रदूषण तथा जलवायु परिवर्तन का प्रमुख कारण है। इसलिए—(1) ऊर्जा दक्षता (LED, कुशल मोटर, सार्वजनिक परिवहन); (2) नवीकरणीय ऊर्जा—सौर, पवन, जल, बायोमास, भूतापीय, ज्वारीय, हरित हाइड्रोजन—की ओर संक्रमण; (3) इलेक्ट्रिक वाहन; (4) कार्बन उत्सर्जन पर नियंत्रण—पेरिस समझौता (2015) के अंतर्गत राष्ट्रीय लक्ष्य; भारत ने 2070 तक ‘नेट-ज़ीरो’ उत्सर्जन का लक्ष्य रखा है; (5) तेल और गैस का रणनीतिक भंडारण और स्रोतों का विविधीकरण आवश्यक है।
`, 'Power resources: coal, petroleum and hydro-electricity; resource conservation', `
Power (energy) resources drive the modern economy—industry, transport, farming (pumps, tractors), homes and services all depend on energy. Per capita energy use is taken as an index of development. Most of the world's commercial energy still comes from fossil fuels—coal, petroleum and natural gas.
1. Coal: "black gold", the basis of the Industrial Revolution. It formed millions of years ago when swamp-forest vegetation was buried and carbonised by pressure and heat. Most coal dates from the Carboniferous (northern hemisphere) and Gondwana periods (India, Australia, South Africa). By carbon content: anthracite (80–95 per cent, best), bituminous (60–80 per cent, most used; coking coal for steel), lignite (brown coal, 40–55 per cent) and peat (lowest).
Distribution: China—the largest producer and consumer (Shanxi, Inner Mongolia); India—second (Jharkhand, Odisha, Chhattisgarh); the USA (Appalachians, Wyoming); Indonesia and Australia (among the largest exporters; New South Wales, Queensland); Russia (Kuzbass); South Africa; Germany (Ruhr—historically) and Poland. Coal is still the largest source of electricity—and the largest source of CO2 emissions.
2. Petroleum and natural gas: "liquid gold", the main transport fuel and raw material of petrochemicals (plastics, fertilisers, synthetic fibres). It forms from marine organisms and plant remains in sedimentary rocks and collects in anticlines and fault traps. Natural gas usually occurs with oil and is a cleaner fuel.
Distribution: West Asia (the Persian Gulf—Saudi Arabia's Ghawar is the largest onshore oilfield, plus Iraq, Iran, Kuwait, the UAE) holds the largest reserves; the USA is now the largest producer (Texas, the Gulf of Mexico, shale oil); Russia (West Siberia, Volga–Ural); Canada (Alberta oil sands); Venezuela (largest proven reserves—Orinoco belt); Nigeria, Libya, Algeria; the North Sea (Norway, UK). OPEC (1960, Baghdad) strongly influences prices and supply. The USA, Russia, Iran and Qatar lead in natural gas.
3. Hydro-electricity: clean, renewable power from the potential energy of falling water driving turbines. Favourable conditions: ample, regular flow; a high fall or head; a narrow valley with strong rock for a dam; a nearby market; and lack of coal. Leading countries: China (largest producer; the Three Gorges Dam on the Yangtze is the world's largest hydro plant), Brazil (Itaipu on the Paraná, Brazil–Paraguay), Canada (Quebec, British Columbia), the USA (Columbia River—Grand Coulee, Tennessee Valley), Russia, Norway (about 90 per cent of its electricity from hydro) and India.
Conservation of energy resources: fossil fuels are finite, unevenly distributed (causing geopolitical tension) and a major cause of air pollution and climate change. Hence: (1) energy efficiency (LEDs, efficient motors, public transport); (2) a transition to renewables—solar, wind, hydro, biomass, geothermal, tidal, green hydrogen; (3) electric vehicles; (4) emission control—national targets under the Paris Agreement (2015); India aims at net-zero by 2070; (5) strategic oil and gas reserves and diversified sources.
`);

t(2, 'विश्व की प्रमुख फसलें: गेहूँ एवं धान', `
गेहूँ और धान (चावल) विश्व के दो सबसे महत्वपूर्ण खाद्यान्न हैं। विश्व की आधी से अधिक जनसंख्या का मुख्य भोजन चावल है, जबकि गेहूँ शीतोष्ण देशों और उत्तर-पश्चिम भारत का मुख्य भोजन है। दोनों की भौगोलिक दशाएँ, उत्पादन क्षेत्र और व्यापार की प्रकृति अलग-अलग हैं।
गेहूँ
उत्पत्ति: गेहूँ की उत्पत्ति पश्चिम एशिया के ‘उर्वर अर्धचंद्र’ (फ़र्टाइल क्रिसेंट—मेसोपोटामिया) क्षेत्र में लगभग 10,000 वर्ष पूर्व मानी जाती है।
भौगोलिक दशाएँ:
• तापमान: बुवाई के समय ठंडा और नम मौसम (10–15°C), बढ़ने के समय मध्यम, और पकते समय गर्म, शुष्क और धूप वाला मौसम (20–25°C)। पाला और कटाई के समय वर्षा हानिकारक है।
• वर्षा: 50–100 सेमी; इससे कम वर्षा में सिंचाई आवश्यक।
• मृदा: अच्छी जल-निकासी वाली दोमट, चिकनी दोमट और चर्नोज़म (काली) मृदा सर्वोत्तम।
• धरातल: समतल या हल्का लहरदार, ताकि मशीनों का प्रयोग हो सके।
प्रकार: शीतकालीन गेहूँ (पतझड़ में बोया, गर्मियों के आरंभ में काटा—कम ठंडे क्षेत्रों में) और बसंतकालीन गेहूँ (बसंत में बोया, ग्रीष्म के अंत में काटा—अत्यधिक ठंडे क्षेत्रों जैसे कनाडा, रूस के उत्तरी भाग में)।
प्रमुख उत्पादक: चीन (सबसे बड़ा; उत्तरी चीन मैदान), भारत (दूसरा; उत्तर प्रदेश, पंजाब, मध्य प्रदेश, हरियाणा), रूस (सबसे बड़ा निर्यातक; दक्षिणी रूस और वोल्गा क्षेत्र), अमेरिका (प्रेयरी—कंसास, नॉर्थ डकोटा), फ़्रांस, कनाडा (सस्केचेवान, मैनिटोबा, अल्बर्टा), यूक्रेन (‘यूरोप का अन्न भंडार’), ऑस्ट्रेलिया (मरे-डार्लिंग बेसिन), अर्जेंटीना (पम्पास) और पाकिस्तान।
व्यापार: शीतोष्ण घास के मैदानों (प्रेयरी, स्टेपी, पम्पास, डाउन्स) में बड़े फ़ार्मों पर मशीनीकृत, विस्तृत खेती होती है, जनसंख्या कम है, इसलिए वहाँ अधिशेष उत्पादन निर्यात होता है। रूस, अमेरिका, कनाडा, ऑस्ट्रेलिया, यूक्रेन, अर्जेंटीना और यूरोपीय संघ प्रमुख निर्यातक हैं; मिस्र, इंडोनेशिया, तुर्की, अल्जीरिया आदि प्रमुख आयातक हैं।
धान (चावल)
उत्पत्ति: दक्षिण-पूर्व एशिया और चीन की यांग्त्सी घाटी; एशिया में ‘धान-संस्कृति’ हज़ारों वर्ष पुरानी है।
भौगोलिक दशाएँ:
• तापमान: उच्च—20–27°C; विकास काल में अधिक आर्द्रता।
• वर्षा: 100–200 सेमी या अधिक; खेतों में बढ़वार के समय जल भरा रहना चाहिए (इसलिए मानसूनी जलवायु उपयुक्त)। कम वर्षा वाले क्षेत्रों में सिंचाई से (पंजाब, मिस्र, कैलिफ़ोर्निया)।
• मृदा: चिकनी, जलोढ़ मृदा जो पानी रोक सके—नदी घाटियाँ, डेल्टा, तटीय मैदान।
• श्रम: रोपाई, निराई, कटाई में अत्यधिक श्रम लगता है, इसलिए घनी आबादी वाले क्षेत्र उपयुक्त। पहाड़ी ढालों पर सीढ़ीदार खेतों (फ़िलीपींस का बनाऊ, इंडोनेशिया का बाली) में भी धान उगता है।
प्रमुख उत्पादक: विश्व का लगभग 90 प्रतिशत चावल मानसूनी एशिया में होता है—चीन (सबसे बड़ा; यांग्त्सी घाटी, दक्षिणी चीन), भारत (दूसरा; पश्चिम बंगाल, उत्तर प्रदेश, पंजाब), बांग्लादेश, इंडोनेशिया (जावा), वियतनाम (मेकांग और लाल नदी डेल्टा), थाईलैंड (चाओ फ्राया बेसिन), म्यांमार (इरावदी डेल्टा), फ़िलीपींस, पाकिस्तान और जापान। एशिया के बाहर ब्राज़ील, अमेरिका (मिसिसिपी घाटी, कैलिफ़ोर्निया) और मिस्र (नील डेल्टा)।
व्यापार: चावल का अधिकांश उत्पादन उत्पादक देशों में ही उपभोग हो जाता है, इसलिए विश्व उत्पादन का केवल लगभग 10 प्रतिशत ही अंतरराष्ट्रीय व्यापार में आता है। भारत विश्व का सबसे बड़ा चावल निर्यातक है (बासमती और गैर-बासमती), उसके बाद थाईलैंड, वियतनाम, पाकिस्तान और अमेरिका।
तुलना: गेहूँ—शीतोष्ण, कम वर्षा, विस्तृत और मशीनीकृत खेती, विरल जनसंख्या, अधिक व्यापार। धान—उष्ण-आर्द्र, अधिक वर्षा, गहन और श्रम-प्रधान खेती, सघन जनसंख्या, कम व्यापार। हरित क्रांति (मेक्सिको—गेहूँ, नॉर्मन बोरलॉग; फ़िलीपींस—अंतरराष्ट्रीय चावल अनुसंधान संस्थान, IRRI 1960) ने दोनों फसलों की उत्पादकता बहुत बढ़ाई।
`, 'Main crops of the world: wheat and rice', `
Wheat and rice are the world's two most important food grains. Rice is the staple of more than half of humanity; wheat is the staple of temperate countries and north-west India. Their conditions, producing areas and trade differ sharply.
Wheat
Origin: the Fertile Crescent of West Asia (Mesopotamia), about 10,000 years ago.
Conditions:
• Temperature: cool and moist at sowing (10–15°C), moderate during growth, and warm, dry and sunny at ripening (20–25°C). Frost and rain at harvest are harmful.
• Rainfall: 50–100 cm; below this, irrigation is needed.
• Soil: well-drained loam, clay loam and chernozem are best.
• Relief: flat or gently rolling, for machines.
Types: winter wheat (sown in autumn, harvested in early summer—in less cold areas) and spring wheat (sown in spring, harvested in late summer—in very cold areas such as Canada and northern Russia).
Producers: China (largest; North China Plain), India (second; Uttar Pradesh, Punjab, Madhya Pradesh, Haryana), Russia (largest exporter; southern Russia and the Volga), the USA (prairies—Kansas, North Dakota), France, Canada (Saskatchewan, Manitoba, Alberta), Ukraine ("granary of Europe"), Australia (Murray–Darling basin), Argentina (Pampas) and Pakistan.
Trade: on the temperate grasslands (prairies, steppes, pampas, downs) farming is extensive and mechanised on large farms with few people, so the surplus is exported. Russia, the USA, Canada, Australia, Ukraine, Argentina and the EU export; Egypt, Indonesia, Turkey and Algeria are major importers.
Rice
Origin: South-East Asia and the Yangtze valley of China; rice culture in Asia is thousands of years old.
Conditions:
• Temperature: high—20–27°C, with high humidity in the growing season.
• Rainfall: 100–200 cm or more; fields must stay flooded during growth (hence the monsoon climate). Where rain is low it is irrigated (Punjab, Egypt, California).
• Soil: clayey alluvium that holds water—river valleys, deltas, coastal plains.
• Labour: transplanting, weeding and harvesting are labour-intensive, so dense populations suit it. Rice also grows on hill terraces (Banaue in the Philippines, Bali in Indonesia).
Producers: about 90 per cent of the world's rice grows in monsoon Asia—China (largest; Yangtze valley, south China), India (second; West Bengal, Uttar Pradesh, Punjab), Bangladesh, Indonesia (Java), Vietnam (Mekong and Red River deltas), Thailand (Chao Phraya basin), Myanmar (Irrawaddy delta), the Philippines, Pakistan and Japan. Outside Asia: Brazil, the USA (Mississippi valley, California) and Egypt (Nile delta).
Trade: most rice is eaten where it is grown, so only about 10 per cent of output enters world trade. India is the largest exporter (basmati and non-basmati), followed by Thailand, Vietnam, Pakistan and the USA.
Comparison: wheat—temperate, less rain, extensive and mechanised, sparse population, much trade. Rice—hot and humid, more rain, intensive and labour-heavy, dense population, little trade. The Green Revolution (Mexico—wheat, Norman Borlaug; the Philippines—International Rice Research Institute, IRRI 1960) raised the yields of both.
`);

t(2, 'विश्व की प्रमुख फसलें: गन्ना, कॉफ़ी एवं चाय', `
ये तीनों उष्ण और उपोष्ण कटिबंध की प्रमुख व्यापारिक (नकदी) फसलें हैं। इनमें से कॉफ़ी और चाय पेय फसलें हैं और प्रायः बागानी कृषि के रूप में उगाई जाती हैं। इनकी खेती का इतिहास उपनिवेशवाद से गहराई से जुड़ा है।
1. गन्ना
गन्ना एक उष्णकटिबंधीय घास है, जिससे चीनी, गुड़, खांडसारी, शीरा (मोलासेस), एथनॉल और खोई (बगास—कागज़ और ईंधन) प्राप्त होते हैं। इसकी उत्पत्ति दक्षिण और दक्षिण-पूर्व एशिया (संभवतः न्यू गिनी और भारत) में मानी जाती है।
भौगोलिक दशाएँ: उच्च तापमान (21–27°C), 75–150 सेमी वर्षा या सिंचाई, पाला-रहित लंबा विकास काल (10–18 महीने), उपजाऊ गहरी दोमट या जलोढ़ मृदा और कटाई के समय शुष्क-धूप वाला मौसम (जिससे रस में शर्करा बढ़े)। कटाई और ढुलाई में बहुत श्रम लगता है।
प्रमुख उत्पादक: ब्राज़ील (सबसे बड़ा; साओ पाउलो राज्य—चीनी और एथनॉल दोनों), भारत (दूसरा; उत्तर प्रदेश, महाराष्ट्र, कर्नाटक), चीन (ग्वांगशी), थाईलैंड, पाकिस्तान, मेक्सिको, ऑस्ट्रेलिया (क्वींसलैंड तट) और क्यूबा (ऐतिहासिक रूप से—‘विश्व की चीनी की कटोरी’)। विश्व की चीनी का एक भाग शीतोष्ण देशों में चुकंदर से भी बनता है (रूस, फ़्रांस, जर्मनी, अमेरिका)।
व्यापार: ब्राज़ील, थाईलैंड, भारत और ऑस्ट्रेलिया प्रमुख निर्यातक हैं। ब्राज़ील ने ‘प्रो-अल्कोहल’ कार्यक्रम (1975) से गन्ने से एथनॉल को वाहन ईंधन के रूप में बढ़ावा दिया; भारत भी पेट्रोल में एथनॉल मिश्रण (E20) बढ़ा रहा है।
2. कॉफ़ी
उत्पत्ति: इथियोपिया का काफ़ा क्षेत्र; यमन (मोचा बंदरगाह) से अरब जगत और फिर विश्व में फैली।
भौगोलिक दशाएँ: 15–28°C तापमान, 150–250 सेमी वर्षा, पाला-रहित वातावरण, अच्छी जल-निकासी वाली उपजाऊ, ह्यूमस-युक्त (विशेषकर ज्वालामुखीय—ब्राज़ील की ‘टेरा रॉक्सा’) मृदा, 600–1,800 मीटर ऊँचे पहाड़ी ढाल और सीधी धूप से बचाने के लिए छायादार वृक्ष। फल (बेरी) तोड़ने में बहुत श्रम।
प्रकार: अरेबिका (उच्च गुणवत्ता, ऊँचाई पर, अधिक माँग) और रोबस्टा (कम ऊँचाई, अधिक उपज, तीखा स्वाद, इंस्टेंट कॉफ़ी में)।
प्रमुख उत्पादक: ब्राज़ील (सबसे बड़ा; मिनास गेराइस, साओ पाउलो, एस्पिरितो सांतो—‘फ़ज़ेंडा’ नामक विशाल बागान), वियतनाम (दूसरा; रोबस्टा), कोलंबिया (उच्च गुणवत्ता वाली अरेबिका—एंडीज़ ढाल), इंडोनेशिया, इथियोपिया, होंडुरास, युगांडा, पेरू और भारत (कर्नाटक, केरल, तमिलनाडु)। कॉफ़ी का अधिकांश उपभोग अमेरिका और यूरोप में होता है।
3. चाय
उत्पत्ति: चीन (युन्नान) और असम-म्यांमार सीमा क्षेत्र; चीन में हज़ारों वर्षों से पेय के रूप में प्रयोग। ब्रिटिशों ने 19वीं शताब्दी में असम, दार्जिलिंग और श्रीलंका में बागान लगाए।
भौगोलिक दशाएँ: 20–30°C तापमान, 150–300 सेमी वर्षा जो वर्ष भर में वितरित हो, उच्च आर्द्रता, अच्छी जल-निकासी वाली अम्लीय, लौह-युक्त, ह्यूमस वाली मृदा, पहाड़ी ढाल (जल-ठहराव से बचाव) और कोमल पत्तियाँ (दो पत्ती और एक कली) तोड़ने के लिए सस्ता और कुशल (अधिकतर महिला) श्रम। ऊँचाई पर उगी चाय की सुगंध अधिक होती है (दार्जिलिंग)।
प्रमुख उत्पादक: चीन (सबसे बड़ा; हरी चाय), भारत (दूसरा; असम—सबसे बड़ा क्षेत्र, पश्चिम बंगाल, तमिलनाडु—नीलगिरि, केरल), केन्या (सबसे बड़ा निर्यातक), श्रीलंका (‘सीलोन टी’—मध्य पर्वतीय क्षेत्र), तुर्की (काला सागर तट), वियतनाम और इंडोनेशिया।
व्यापार और उपभोग: केन्या, चीन, श्रीलंका और भारत प्रमुख निर्यातक; पाकिस्तान, रूस, ब्रिटेन, मिस्र, अमेरिका प्रमुख आयातक। भारत स्वयं चाय का बहुत बड़ा उपभोक्ता है।
समस्याएँ: तीनों फसलों में विश्व बाज़ार की क़ीमतों में भारी उतार-चढ़ाव, बागान श्रमिकों की कम मज़दूरी, जलवायु परिवर्तन (कॉफ़ी के लिए उपयुक्त क्षेत्रों का खिसकना) और एकफ़सली खेती से मृदा ह्रास की समस्या है। ‘फ़ेयर ट्रेड’ प्रमाणन छोटे उत्पादकों को उचित मूल्य दिलाने का प्रयास है।
`, 'Main crops of the world: sugarcane, coffee and tea', `
These three are major cash crops of the tropics and sub-tropics. Coffee and tea are beverage crops usually grown on plantations, and their history is closely tied to colonialism.
1. Sugarcane
Sugarcane is a tropical grass giving sugar, gur, khandsari, molasses, ethanol and bagasse (for paper and fuel). It probably originated in South and South-East Asia (New Guinea and India).
Conditions: high temperature (21–27°C), 75–150 cm of rain or irrigation, a long frost-free season (10–18 months), deep fertile loam or alluvium, and dry, sunny weather at harvest (to raise sugar content). Cutting and hauling need much labour.
Producers: Brazil (largest; São Paulo—both sugar and ethanol), India (second; Uttar Pradesh, Maharashtra, Karnataka), China (Guangxi), Thailand, Pakistan, Mexico, Australia (Queensland coast) and Cuba (historically "the sugar bowl of the world"). Part of the world's sugar comes from sugar beet in temperate countries (Russia, France, Germany, USA).
Trade: Brazil, Thailand, India and Australia are major exporters. Brazil's Pró-Álcool programme (1975) promoted cane ethanol as motor fuel; India is raising ethanol blending in petrol (E20).
2. Coffee
Origin: the Kaffa region of Ethiopia; it spread via Yemen (port of Mocha) to the Arab world and then worldwide.
Conditions: 15–28°C, 150–250 cm of rain, no frost, well-drained fertile humus-rich soil (especially volcanic—Brazil's terra roxa), hill slopes at 600–1,800 m and shade trees against direct sun. Picking berries is labour-intensive.
Types: arabica (high quality, grown higher, in greater demand) and robusta (lower altitudes, higher yield, harsher taste, used in instant coffee).
Producers: Brazil (largest; Minas Gerais, São Paulo, Espírito Santo—huge estates called fazendas), Vietnam (second; robusta), Colombia (fine arabica on Andean slopes), Indonesia, Ethiopia, Honduras, Uganda, Peru and India (Karnataka, Kerala, Tamil Nadu). Most coffee is drunk in the USA and Europe.
3. Tea
Origin: China (Yunnan) and the Assam–Myanmar border; drunk in China for thousands of years. The British planted estates in Assam, Darjeeling and Sri Lanka in the nineteenth century.
Conditions: 20–30°C, 150–300 cm of rain spread through the year, high humidity, well-drained acidic, iron-rich, humus soil, hill slopes (to avoid waterlogging) and cheap, skilled labour (mostly women) to pluck "two leaves and a bud". Tea grown at height has more aroma (Darjeeling).
Producers: China (largest; green tea), India (second; Assam—the largest area, West Bengal, Tamil Nadu—Nilgiri, Kerala), Kenya (largest exporter), Sri Lanka ("Ceylon tea"—central highlands), Turkey (Black Sea coast), Vietnam and Indonesia.
Trade and consumption: Kenya, China, Sri Lanka and India export; Pakistan, Russia, the UK, Egypt and the USA import. India itself drinks a great deal of tea.
Problems: all three suffer from volatile world prices, low wages for plantation workers, climate change (coffee belts shifting) and soil decline under monoculture. Fair Trade certification tries to secure fair prices for small growers.
`);

t(2, 'लौह-इस्पात उद्योग', `
लौह-इस्पात उद्योग को ‘आधारभूत’ या ‘मूल’ उद्योग कहा जाता है, क्योंकि लगभग सभी अन्य उद्योग—मशीन निर्माण, मोटरवाहन, जहाज़ निर्माण, रेल, भवन निर्माण, कृषि उपकरण—इसके उत्पादों पर निर्भर हैं। किसी देश के इस्पात उत्पादन और उपभोग को उसके औद्योगिक विकास का सूचक माना जाता है।
उत्पादन प्रक्रिया: लौह अयस्क, कोकिंग कोयला (कोक) और चूना पत्थर को ‘वात्या भट्टी’ (ब्लास्ट फ़र्नेस) में गलाकर ‘कच्चा लोहा’ (पिग आयरन) बनाया जाता है। इसमें कार्बन अधिक होने से यह भंगुर होता है। फिर इस्पात भट्टियों में कार्बन की मात्रा घटाकर तथा मैंगनीज़, क्रोमियम, निकल आदि मिलाकर इस्पात बनाया जाता है। ऐतिहासिक रूप से बेसेमर प्रक्रिया (1856) और खुली-चूल्हा भट्टी प्रयोग हुईं; आज मूल ऑक्सीजन भट्टी (BOF) और विद्युत आर्क भट्टी (EAF—जो लोहे के कबाड़ को पिघलाती है) प्रमुख हैं। लगभग 1 टन इस्पात के लिए 1.5–2 टन लौह अयस्क, लगभग 0.6–0.8 टन कोयला और कुछ चूना पत्थर लगता है।
अवस्थिति के कारक: कच्चा माल भारी और ‘भार-ह्रासी’ है (प्रक्रिया में वज़न घटता है), इसलिए अवस्थिति में परिवहन लागत निर्णायक है—
1. कोयला क्षेत्रों के निकट (19वीं सदी)—जब एक टन इस्पात के लिए कई टन कोयला लगता था: ब्रिटेन (साउथ वेल्स, शेफ़ील्ड, बर्मिंघम), जर्मनी (रूर), अमेरिका (पिट्सबर्ग)।
2. लौह अयस्क क्षेत्रों के निकट: फ़्रांस का लोरेन, रूस के यूराल (मैग्नीटोगोर्स्क), भारत का छोटा नागपुर (जहाँ कोयला और अयस्क दोनों निकट हैं—सबसे आदर्श)।
3. तटीय/बंदरगाह स्थल (20वीं सदी के उत्तरार्ध से)—जब देश आयातित अयस्क और कोयले पर निर्भर हुए: जापान (टोक्यो खाड़ी, ओसाका, किताक्यूशू), दक्षिण कोरिया (पोहांग, ग्वांगयांग), नीदरलैंड (इज्मुइडेन), इटली (टारंटो), भारत (विशाखापत्तनम)।
4. बाज़ार और कबाड़ के निकट: विद्युत आर्क भट्टियों वाले ‘मिनी-स्टील’ संयंत्र बड़े नगरों के पास लगते हैं।
अन्य कारक: पर्याप्त जल, सस्ती बिजली, पूँजी, कुशल श्रम, परिवहन और सरकारी नीति।
विश्व वितरण:
• चीन: विश्व के आधे से अधिक इस्पात का उत्पादक; आनशान, वुहान, बाओटौ, शंघाई (बाओशान), तांगशान।
• भारत: दूसरा सबसे बड़ा उत्पादक; जमशेदपुर, भिलाई, बोकारो, राउरकेला, दुर्गापुर, विशाखापत्तनम, विजयनगर, कलिंगनगर।
• जापान: लगभग पूरा कच्चा माल आयात करने के बावजूद तटीय संयंत्रों, उच्च तकनीक और दक्षता से प्रमुख उत्पादक।
• अमेरिका: पिट्सबर्ग-यंगस्टाउन, महान झीलों के किनारे (गैरी, डेट्रॉइट, क्लीवलैंड, बफ़ेलो), बर्मिंघम (अलाबामा)। महान झीलें लेक सुपीरियर के लौह अयस्क और अप्लेशियन कोयले को सस्ते जल परिवहन से मिलाती हैं।
• रूस (चेरेपोवेट्स, मैग्नीटोगोर्स्क, लिपेत्स्क), दक्षिण कोरिया (पोस्को—पोहांग), जर्मनी (रूर—डुइसबर्ग), तुर्की, ब्राज़ील (वोल्टा रेडोंडा), ईरान, यूक्रेन।
वर्तमान प्रवृत्तियाँ: (1) उत्पादन का पुराने औद्योगिक देशों (ब्रिटेन, अमेरिका, जर्मनी) से एशिया (चीन, भारत, कोरिया) की ओर खिसकना—पुराने क्षेत्रों में ‘रस्ट बेल्ट’ और बेरोज़गारी; (2) बड़े एकीकृत संयंत्रों के साथ मिनी-स्टील संयंत्रों का प्रसार; (3) कबाड़ का पुनर्चक्रण; (4) ‘हरित इस्पात’—कोयले के स्थान पर हाइड्रोजन से अयस्क का अपचयन—क्योंकि इस्पात उद्योग विश्व के कुल कार्बन उत्सर्जन का लगभग 7–9 प्रतिशत करता है।
समस्याएँ: भारी पूँजी, ऊर्जा की अधिक खपत, वायु और जल प्रदूषण, कोकिंग कोयले का आयात (भारत), विश्व बाज़ार में अति-उत्पादन और मूल्य-प्रतिस्पर्धा (‘डंपिंग’ विवाद)।
`, 'Iron and steel industry', `
Iron and steel is called a "basic" industry because almost every other industry—machinery, motor vehicles, shipbuilding, railways, construction, farm equipment—depends on its products. A country's steel output and use are taken as indices of its industrial development.
Process: iron ore, coking coal (coke) and limestone are smelted in a blast furnace to make pig iron, which is brittle because of its high carbon. In steel furnaces the carbon is reduced and manganese, chromium, nickel and so on are added to make steel. Historically the Bessemer process (1856) and open-hearth furnace were used; today the basic oxygen furnace (BOF) and the electric arc furnace (EAF—which melts scrap) dominate. About 1.5–2 tonnes of iron ore, about 0.6–0.8 tonnes of coal and some limestone make 1 tonne of steel.
Location factors: the raw materials are heavy and weight-losing, so transport cost decides location—
1. Near coalfields (nineteenth century), when several tonnes of coal were needed per tonne of steel: Britain (South Wales, Sheffield, Birmingham), Germany (Ruhr), the USA (Pittsburgh).
2. Near iron-ore fields: Lorraine in France, the Urals in Russia (Magnitogorsk), Chota Nagpur in India (where coal and ore lie close together—the ideal case).
3. Coastal/port sites (from the later twentieth century), as countries came to rely on imported ore and coal: Japan (Tokyo Bay, Osaka, Kitakyushu), South Korea (Pohang, Gwangyang), the Netherlands (IJmuiden), Italy (Taranto), India (Visakhapatnam).
4. Near markets and scrap: mini-steel plants with electric arc furnaces near big cities.
Other factors: ample water, cheap power, capital, skilled labour, transport and government policy.
World distribution:
• China: more than half of world steel; Anshan, Wuhan, Baotou, Shanghai (Baoshan), Tangshan.
• India: the second-largest producer; Jamshedpur, Bhilai, Bokaro, Rourkela, Durgapur, Visakhapatnam, Vijayanagar, Kalinganagar.
• Japan: a leading producer despite importing almost all raw materials, thanks to coastal plants, high technology and efficiency.
• USA: Pittsburgh–Youngstown, the Great Lakes shores (Gary, Detroit, Cleveland, Buffalo), Birmingham (Alabama). The Great Lakes bring Lake Superior ore and Appalachian coal together by cheap water transport.
• Russia (Cherepovets, Magnitogorsk, Lipetsk), South Korea (POSCO—Pohang), Germany (Ruhr—Duisburg), Turkey, Brazil (Volta Redonda), Iran, Ukraine.
Current trends: (1) a shift of production from old industrial countries (UK, USA, Germany) to Asia (China, India, Korea), leaving "rust belts" and unemployment; (2) the spread of mini-steel plants alongside large integrated plants; (3) recycling of scrap; (4) "green steel"—reducing ore with hydrogen instead of coal—since steel causes about 7–9 per cent of global carbon emissions.
Problems: heavy capital needs, high energy use, air and water pollution, imported coking coal (India), and global over-capacity and price competition ("dumping" disputes).
`);

t(2, 'वस्त्र, पेट्रो-रसायन एवं चीनी उद्योग', `
1. वस्त्र उद्योग
वस्त्र उद्योग विश्व के सबसे पुराने और सबसे अधिक रोज़गार देने वाले उद्योगों में है। कच्चे माल के आधार पर इसके प्रकार हैं—सूती, ऊनी, रेशमी, जूट और कृत्रिम (मानव-निर्मित) रेशा। औद्योगिक क्रांति की शुरुआत ही ब्रिटेन के सूती वस्त्र उद्योग (लंकाशायर—मैनचेस्टर) से हुई, जहाँ फ़्लाइंग शटल, स्पिनिंग जेनी और भाप इंजन का प्रयोग हुआ।
अवस्थिति के कारक: सूती वस्त्र उद्योग ‘स्वतंत्र’ या ‘पदार्थ-अनुन्मुख’ (फ़ुटलूज़) माना जाता है, क्योंकि कपास में भार-ह्रास कम होता है। इसकी अवस्थिति कच्चे माल (कपास), सस्ते और कुशल श्रम, बाज़ार, आर्द्र जलवायु (धागा टूटने से बचाने के लिए—आज कृत्रिम आर्द्रता से संभव), ऊर्जा, पूँजी और बंदरगाह पर निर्भर करती है। आज सस्ता श्रम सबसे निर्णायक कारक है, इसलिए वस्त्र और परिधान उद्योग विकसित देशों से एशिया की ओर खिसक गया है।
प्रमुख क्षेत्र: चीन (विश्व का सबसे बड़ा उत्पादक और निर्यातक—शंघाई, वुहान, तियानजिन), भारत (मुंबई, अहमदाबाद, कोयंबटूर, तिरुप्पुर, सूरत, लुधियाना), बांग्लादेश (ढाका—सिले-सिलाए वस्त्रों का बड़ा निर्यातक), वियतनाम, पाकिस्तान (फ़ैसलाबाद, कराची), तुर्की, इंडोनेशिया; ऐतिहासिक केंद्र—मैनचेस्टर (ब्रिटेन), ओसाका (जापान), न्यू इंग्लैंड (अमेरिका)। ऊनी वस्त्र—ब्रिटेन (यॉर्कशायर), ऑस्ट्रेलिया-न्यूज़ीलैंड (ऊन के निर्यातक), इटली; रेशम—चीन, भारत (कर्नाटक), जापान। 2005 में ‘बहु-रेशा समझौता’ (कोटा व्यवस्था) समाप्त होने के बाद एशियाई देशों का निर्यात तेज़ी से बढ़ा।
2. पेट्रो-रसायन उद्योग
कच्चे तेल और प्राकृतिक गैस के शोधन से प्राप्त पदार्थों (नेफ़्था, एथिलीन, प्रोपिलीन, बेंज़ीन आदि) से अनेक रसायन बनाने वाला उद्योग पेट्रो-रसायन उद्योग कहलाता है। इसे ‘सूर्योदय उद्योग’ भी कहा जाता है। उत्पाद—प्लास्टिक और पॉलिमर (पॉलीथीन, PVC), कृत्रिम रेशे (नायलॉन, पॉलिएस्टर, एक्रिलिक), कृत्रिम रबड़, उर्वरक, कीटनाशक, डिटर्जेंट, पेंट, औषधियाँ और विस्फोटक।
अवस्थिति: तेल शोधनशालाओं, तेल-गैस क्षेत्रों, बंदरगाहों (आयातित कच्चे तेल के लिए) और बड़े बाज़ारों के निकट। उद्योग अत्यधिक पूँजी और तकनीक-प्रधान है तथा बड़े एकीकृत परिसरों में स्थापित होता है।
प्रमुख क्षेत्र: अमेरिका (मैक्सिको की खाड़ी का तट—ह्यूस्टन, टेक्सास, लुइज़ियाना), पश्चिमी यूरोप (रॉटरडैम—नीदरलैंड, एंटवर्प—बेल्जियम, जर्मनी का लुडविग्सहाफ़ेन—BASF), पश्चिम एशिया (सऊदी अरब का जुबैल और यानबू, क़तर, यूएई), चीन, जापान, दक्षिण कोरिया (उल्सान), सिंगापुर (जुरोंग द्वीप) और भारत (जामनगर—विश्व का सबसे बड़ा शोधन परिसर, वडोदरा, हज़ीरा, मुंबई, पानीपत, दाहेज)।
समस्याएँ: प्लास्टिक प्रदूषण, औद्योगिक दुर्घटनाएँ (भोपाल गैस त्रासदी, 1984—एक कीटनाशक संयंत्र), कच्चे तेल की क़ीमतों में उतार-चढ़ाव और कार्बन उत्सर्जन।
3. चीनी उद्योग
चीनी गन्ने (उष्ण कटिबंध) और चुकंदर (शीतोष्ण कटिबंध) से बनती है। विश्व की लगभग 80 प्रतिशत चीनी गन्ने से बनती है।
अवस्थिति के कारक: गन्ना भारी, जल्दी ख़राब होने वाला (कटाई के 24 घंटे के भीतर पेराई आवश्यक, वरना रस सूखता है और शर्करा घटती है) और अत्यधिक भार-ह्रासी (लगभग 10 टन गन्ने से 1 टन चीनी) है। इसलिए चीनी मिलें गन्ना उत्पादक क्षेत्रों के बीच लगती हैं। यह मौसमी उद्योग है (पेराई का मौसम लगभग नवंबर से अप्रैल)। सहकारी चीनी मिलें (विशेषकर महाराष्ट्र) इस उद्योग की विशेषता हैं।
प्रमुख क्षेत्र: ब्राज़ील (सबसे बड़ा उत्पादक और निर्यातक), भारत (उत्तर प्रदेश, महाराष्ट्र, कर्नाटक—दूसरा सबसे बड़ा उत्पादक और सबसे बड़ा उपभोक्ता), थाईलैंड, चीन, अमेरिका, मेक्सिको, पाकिस्तान, ऑस्ट्रेलिया, क्यूबा; चुकंदर-चीनी—यूरोपीय संघ (फ़्रांस, जर्मनी), रूस, अमेरिका।
उप-उत्पाद: शीरा (एथनॉल, अल्कोहल), खोई (कागज़, बिजली—सह-उत्पादन), प्रेस-मड (खाद)। इनका उपयोग उद्योग की लाभप्रदता बढ़ाता है।
समस्याएँ: मौसमी स्वरूप, पुरानी मशीनें (उत्तर प्रदेश-बिहार), गन्ना मूल्य का भुगतान बकाया, कम शर्करा अंश, जल की अधिक खपत (गन्ना अत्यधिक जल माँगता है—महाराष्ट्र के सूखा-प्रवण क्षेत्रों में चिंता) और विश्व बाज़ार में क़ीमतों का उतार-चढ़ाव।
`, 'Textile, petrochemical and sugar industries', `
1. Textile industry
Textiles are among the oldest industries and the biggest employers in the world. By raw material they are cotton, woollen, silk, jute and synthetic (man-made fibre). The Industrial Revolution itself began in Britain's cotton industry (Lancashire—Manchester) with the flying shuttle, spinning jenny and steam engine.
Location factors: cotton textiles are considered "footloose" because cotton loses little weight in processing. Location depends on raw cotton, cheap skilled labour, markets, humid climate (to stop yarn breaking—now achieved artificially), power, capital and ports. Today cheap labour is decisive, so the textile and garment industry has moved from developed countries to Asia.
Main areas: China (largest producer and exporter—Shanghai, Wuhan, Tianjin), India (Mumbai, Ahmedabad, Coimbatore, Tiruppur, Surat, Ludhiana), Bangladesh (Dhaka—a major garment exporter), Vietnam, Pakistan (Faisalabad, Karachi), Turkey, Indonesia; historic centres—Manchester (UK), Osaka (Japan), New England (USA). Woollens—the UK (Yorkshire), Australia–New Zealand (wool exporters), Italy; silk—China, India (Karnataka), Japan. After the Multi-Fibre Arrangement (quotas) ended in 2005, Asian exports surged.
2. Petrochemical industry
The industry that makes chemicals from products of refining crude oil and natural gas (naphtha, ethylene, propylene, benzene) is the petrochemical industry, sometimes called a "sunrise industry". Products: plastics and polymers (polythene, PVC), synthetic fibres (nylon, polyester, acrylic), synthetic rubber, fertilisers, pesticides, detergents, paints, drugs and explosives.
Location: near refineries, oil and gas fields, ports (for imported crude) and large markets. It is highly capital- and technology-intensive and set up in large integrated complexes.
Main areas: the USA (Gulf Coast—Houston, Texas, Louisiana), western Europe (Rotterdam, Antwerp, Ludwigshafen—BASF), West Asia (Jubail and Yanbu in Saudi Arabia, Qatar, UAE), China, Japan, South Korea (Ulsan), Singapore (Jurong Island) and India (Jamnagar—the world's largest refining complex, Vadodara, Hazira, Mumbai, Panipat, Dahej).
Problems: plastic pollution, industrial accidents (the Bhopal gas tragedy, 1984, at a pesticide plant), volatile crude prices and carbon emissions.
3. Sugar industry
Sugar is made from sugarcane (tropics) and sugar beet (temperate lands); about 80 per cent of the world's sugar comes from cane.
Location factors: cane is heavy, perishable (it must be crushed within about 24 hours of cutting or the juice dries and sugar falls) and loses much weight (about 10 tonnes of cane give 1 tonne of sugar). So mills are located amid the cane fields. It is a seasonal industry (crushing roughly November to April). Cooperative sugar mills (especially in Maharashtra) are a special feature.
Main areas: Brazil (largest producer and exporter), India (Uttar Pradesh, Maharashtra, Karnataka—the second-largest producer and largest consumer), Thailand, China, the USA, Mexico, Pakistan, Australia, Cuba; beet sugar—the EU (France, Germany), Russia, the USA.
By-products: molasses (ethanol, alcohol), bagasse (paper, power—co-generation) and press mud (manure), which raise profitability.
Problems: seasonality, old machinery (Uttar Pradesh–Bihar), unpaid cane dues, low sugar recovery, heavy water use (cane is very thirsty—a concern in drought-prone Maharashtra) and volatile world prices.
`);

t(3, 'वेबर का औद्योगिक अवस्थिति सिद्धांत', `
जर्मन अर्थशास्त्री अल्फ़्रेड वेबर ने 1909 में अपनी पुस्तक ‘Über den Standort der Industrien’ (अंग्रेज़ी अनुवाद—‘Theory of the Location of Industries’, 1929, सी.जे. फ़्रेडरिक) में औद्योगिक अवस्थिति का पहला व्यवस्थित सिद्धांत प्रस्तुत किया। इसे ‘न्यूनतम लागत सिद्धांत’ कहा जाता है। वेबर का मूल विचार था कि उद्योग उस स्थान पर लगेगा जहाँ उत्पादन की कुल लागत—विशेषकर परिवहन लागत—न्यूनतम हो।
मान्यताएँ:
1. एक पृथक, समरूप देश या क्षेत्र जिसमें जलवायु, धरातल, तकनीक और राजनीतिक व्यवस्था सर्वत्र समान है।
2. उपभोग (बाज़ार) के केंद्र निश्चित और ज्ञात हैं।
3. कच्चे माल के स्रोत निश्चित और ज्ञात हैं।
4. श्रम कुछ निश्चित स्थानों पर उपलब्ध है, स्थिर (गतिहीन) है और मज़दूरी दर निश्चित है।
5. परिवहन लागत भार और दूरी के अनुपात में बढ़ती है।
6. पूर्ण प्रतियोगिता है और उद्यमी आर्थिक रूप से विवेकशील है (लागत न्यूनतम करना चाहता है)।
कच्चे माल का वर्गीकरण: (क) सर्वसुलभ—जो हर जगह मिलते हैं (जल, वायु, साधारण मिट्टी); ये अवस्थिति को प्रभावित नहीं करते, बल्कि उद्योग को बाज़ार की ओर खींचते हैं। (ख) स्थानिक—जो कुछ ही स्थानों पर मिलते हैं (कोयला, लौह अयस्क)। स्थानिक कच्चा माल दो प्रकार का है—शुद्ध (जिसका पूरा भार अंतिम उत्पाद में चला जाता है, जैसे कपास) और सकल या भार-ह्रासी (जिसका भार प्रक्रिया में घट जाता है, जैसे कोयला, गन्ना, लौह अयस्क)।
पदार्थ सूचकांक (Material Index): MI = स्थानिक कच्चे माल का भार ÷ तैयार उत्पाद का भार।
• MI > 1 (भार-ह्रासी कच्चा माल): उद्योग कच्चे माल के स्रोत की ओर आकर्षित होगा—जैसे लौह-इस्पात, चीनी, सीमेंट।
• MI < 1 (सर्वसुलभ पदार्थ जुड़ने से उत्पाद भारी हो जाता है): उद्योग बाज़ार की ओर—जैसे शीतल पेय, बेकरी।
• MI = 1 (शुद्ध पदार्थ): उद्योग कच्चे माल, बाज़ार या बीच में कहीं भी लग सकता है।
अवस्थितिक भार (Locational Weight)—प्रति इकाई उत्पाद के लिए कुल ढोया जाने वाला भार।
अवस्थितिक त्रिभुज: जब दो कच्चे माल के स्रोत (M1, M2) और एक बाज़ार (C) हो, तो वेबर ने एक त्रिभुज बनाया। उद्योग त्रिभुज के भीतर उस बिंदु पर लगेगा जहाँ कुल ‘टन-किलोमीटर’ परिवहन लागत न्यूनतम हो। यह बिंदु तीनों कोनों के ‘खिंचाव’ (उनके भार) से निर्धारित होता है।
तीन प्रमुख अवस्थिति कारक:
1. परिवहन लागत: प्राथमिक और सबसे महत्वपूर्ण; यही न्यूनतम लागत बिंदु तय करती है।
2. श्रम लागत: यदि किसी अन्य स्थान पर सस्ता श्रम मिले और वहाँ होने वाली श्रम-बचत अतिरिक्त परिवहन लागत से अधिक हो, तो उद्योग न्यूनतम परिवहन बिंदु से हटकर सस्ते श्रम वाले स्थान पर जा सकता है। इसे समझाने के लिए वेबर ने ‘समपरिव्ययी रेखाएँ’ (आइसोडापेन—समान अतिरिक्त परिवहन लागत वाले बिंदुओं को मिलाने वाली रेखाएँ) और ‘क्रांतिक आइसोडापेन’ (वह रेखा जहाँ अतिरिक्त परिवहन लागत ठीक श्रम-बचत के बराबर हो) की अवधारणा दी।
3. समूहन (Agglomeration) एवं विसमूहन: अनेक उद्योगों के एक स्थान पर केंद्रित होने से साझा सुविधाएँ, कुशल श्रम, सहायक उद्योग, बाज़ार जैसे लाभ मिलते हैं, जो लागत घटाते हैं। पर अत्यधिक केंद्रीकरण से भूमि-मूल्य, मज़दूरी, भीड़ और प्रदूषण बढ़ते हैं (विसमूहन)।
आलोचना: (1) मान्यताएँ अवास्तविक—समरूप क्षेत्र, स्थिर श्रम, निश्चित बाज़ार; (2) परिवहन लागत सदैव दूरी के अनुपात में नहीं बढ़ती—टर्मिनल लागत और लंबी दूरी पर घटती दर (‘टेपर्ड’ भाड़ा) को अनदेखा किया; (3) माँग को स्थिर माना और बाज़ार क्षेत्र तथा प्रतिस्पर्धा की उपेक्षा की (लॉश ने इसी कमी को दूर किया); (4) सरकारी नीति, पूँजी, ऊर्जा, व्यवहारवादी कारकों (उद्यमी की पसंद) की उपेक्षा; (5) केवल न्यूनतम लागत, न कि अधिकतम लाभ पर बल; (6) आज की ‘स्वतंत्र’ (फ़ुटलूज़) और सेवा-आधारित उद्योगों पर कम लागू।
महत्व: इन कमियों के बावजूद वेबर का सिद्धांत औद्योगिक अवस्थिति के अध्ययन की आधारशिला है। भार-ह्रासी उद्योगों (लौह-इस्पात का छोटा नागपुर में, चीनी मिलों का गन्ना क्षेत्रों में, सीमेंट का चूना पत्थर क्षेत्रों में होना) की अवस्थिति इससे अच्छी तरह समझाई जा सकती है। हूवर, आइज़र्ड और स्मिथ जैसे विद्वानों ने इसे आगे विकसित किया।
`, 'Weber\'s theory of industrial location', `
The German economist Alfred Weber presented the first systematic theory of industrial location in 1909 in Über den Standort der Industrien (English: Theory of the Location of Industries, 1929, translated by C.J. Friedrich). It is called the "least-cost theory". Weber's core idea: an industry will locate where total cost of production—above all transport cost—is lowest.
Assumptions:
1. An isolated, uniform country with the same climate, relief, technology and political system throughout.
2. Fixed, known centres of consumption (markets).
3. Fixed, known sources of raw materials.
4. Labour available at certain fixed places, immobile, at fixed wage rates.
5. Transport cost rising in proportion to weight and distance.
6. Perfect competition and rational producers who minimise cost.
Raw materials: (a) ubiquitous—found everywhere (water, air, ordinary clay); they do not fix location but pull industry towards the market; (b) localised—found only in some places (coal, iron ore). Localised materials are pure (their whole weight enters the product, e.g. cotton) or gross/weight-losing (they lose weight in processing, e.g. coal, sugarcane, iron ore).
Material Index: MI = weight of localised materials ÷ weight of finished product.
• MI > 1 (weight-losing materials): industry is drawn to the raw-material source—iron and steel, sugar, cement.
• MI < 1 (ubiquitous materials make the product heavier): industry goes to the market—soft drinks, bakeries.
• MI = 1 (pure materials): industry may locate at the source, the market or anywhere between.
Locational weight is the total weight to be moved per unit of product.
Locational triangle: with two material sources (M1, M2) and one market (C), Weber drew a triangle. The industry locates at the point inside where total ton-kilometre transport cost is least, fixed by the "pull" (weight) of each corner.
Three location factors:
1. Transport cost: primary and most important; it fixes the least-cost point.
2. Labour cost: if cheap labour elsewhere saves more than the extra transport cost, industry may move from the least-transport point to the cheap-labour site. Weber explained this with isodapanes (lines joining points of equal extra transport cost) and the critical isodapane (where the extra transport cost just equals the labour saving).
3. Agglomeration and deglomeration: clustering gives shared facilities, skilled labour, ancillary industries and markets, which cut costs; but excessive concentration raises land values, wages, congestion and pollution (deglomeration).
Criticism: (1) unrealistic assumptions—uniform area, immobile labour, fixed markets; (2) transport cost does not always rise with distance—terminal costs and tapering freight rates were ignored; (3) demand was taken as fixed, ignoring market areas and competition (Lösch addressed this); (4) government policy, capital, energy and behavioural factors (entrepreneurs' choices) were neglected; (5) it stresses least cost rather than maximum profit; (6) it fits today's footloose and service industries poorly.
Significance: despite these limits Weber's theory is the foundation of location studies. It explains well the location of weight-losing industries—iron and steel in Chota Nagpur, sugar mills among cane fields, cement in limestone areas. Hoover, Isard and Smith developed it further.
`);

t(3, 'लॉश का अवस्थिति सिद्धांत', `
जर्मन अर्थशास्त्री ऑगस्ट लॉश ने 1940 में अपनी पुस्तक ‘Die räumliche Ordnung der Wirtschaft’ (अंग्रेज़ी अनुवाद—‘The Economics of Location’, 1954) में अवस्थिति का एक नया सिद्धांत दिया। जहाँ वेबर ने ‘न्यूनतम लागत’ पर बल दिया था, वहीं लॉश ने ‘अधिकतम लाभ’ को अवस्थिति का आधार माना। उनके अनुसार उद्योग का सही स्थान वह है जहाँ कुल आय (राजस्व) और कुल लागत का अंतर—अर्थात लाभ—अधिकतम हो, और यह मुख्यतः बाज़ार क्षेत्र (माँग) के आकार पर निर्भर करता है। इसलिए इसे ‘बाज़ार क्षेत्र’ या ‘अधिकतम लाभ’ उपागम कहा जाता है।
मान्यताएँ:
1. एक समतल, समरूप मैदान जिसमें कच्चा माल सर्वत्र समान रूप से उपलब्ध है।
2. जनसंख्या (उपभोक्ता) समान रूप से वितरित, समान रुचि और समान क्रय-शक्ति वाली।
3. परिवहन लागत सभी दिशाओं में दूरी के अनुपात में समान।
4. उत्पादक अधिकतम लाभ चाहते हैं; नए उत्पादक तब तक प्रवेश करते हैं जब तक असामान्य लाभ समाप्त न हो जाए (स्वतंत्र प्रवेश)।
5. उत्पादन की तकनीक सर्वत्र समान।
माँग शंकु (Demand Cone): किसी उत्पादन केंद्र के पास वस्तु की क़ीमत कम (केवल उत्पादन लागत) होती है, इसलिए माँग अधिक होती है। दूर जाने पर परिवहन लागत जुड़ने से क़ीमत बढ़ती है और माँग घटती है। एक निश्चित दूरी पर माँग शून्य हो जाती है। माँग वक्र को केंद्र के चारों ओर घुमाने पर एक ‘माँग शंकु’ बनता है, जिसका आधार वृत्ताकार बाज़ार क्षेत्र है।
षट्कोणीय बाज़ार क्षेत्र: जब अनेक उत्पादक मैदान में आते हैं, तो वृत्ताकार बाज़ार क्षेत्रों के बीच कुछ भाग बिना सेवा के छूट जाते हैं या वृत्त एक-दूसरे पर चढ़ जाते हैं। प्रतिस्पर्धा के कारण ये वृत्त सिकुड़कर ‘षट्भुज’ (हेक्सागन) बन जाते हैं, क्योंकि षट्भुज ही वह आकृति है जो (1) पूरे क्षेत्र को बिना रिक्त स्थान के ढक लेती है, (2) वृत्त के सबसे निकट है, इसलिए परिवहन दूरी न्यूनतम रखती है। इस प्रकार प्रत्येक वस्तु का एक षट्कोणीय बाज़ार क्षेत्रों का जाल बनता है।
आर्थिक भूदृश्य: भिन्न-भिन्न वस्तुओं के बाज़ार क्षेत्र भिन्न आकार के होते हैं—साधारण वस्तुओं (रोटी, दूध) के छोटे और विशेष वस्तुओं (कार, आभूषण) के बड़े। लॉश ने इन सब षट्कोणीय जालों को एक साझा केंद्र (महानगर) पर एक-दूसरे के ऊपर रखा और उन्हें इस प्रकार घुमाया कि अधिक से अधिक उत्पादन केंद्र एक ही स्थान पर मिल जाएँ। इससे 60-60 अंश के छह ‘नगर-समृद्ध’ खंड (जहाँ अधिक केंद्र और उद्योग) और छह ‘नगर-विरल’ खंड बनते हैं। केंद्र से बाहर जाने वाले परिवहन मार्ग भी इन्हीं खंडों के साथ विकसित होते हैं। इस समग्र व्यवस्था को लॉश ने ‘आर्थिक भूदृश्य’ कहा।
क्रिस्टालर से तुलना: वाल्टर क्रिस्टालर (1933) के केंद्र-स्थल सिद्धांत में भी षट्कोणीय बाज़ार क्षेत्र थे, पर उसमें केंद्रों का पदानुक्रम कठोर था (K=3, 4, 7)। लॉश की व्यवस्था अधिक लचीली थी—विभिन्न K-मान वाले जाल साथ-साथ और एक ही आकार के केंद्र भिन्न-भिन्न कार्य कर सकते हैं। लॉश का सिद्धांत विनिर्माण उद्योगों पर भी लागू होता था।
वेबर और लॉश की तुलना: वेबर—आपूर्ति पक्ष, न्यूनतम लागत, माँग स्थिर, कच्चे माल और परिवहन पर बल। लॉश—माँग पक्ष, अधिकतम लाभ, बाज़ार क्षेत्र और प्रतिस्पर्धा पर बल, सामान्य संतुलन (सभी उत्पादकों की परस्पर निर्भरता)।
आलोचना: (1) मान्यताएँ अत्यंत अवास्तविक—पूर्णतः समरूप मैदान और समान जनसंख्या कहीं नहीं मिलते; (2) लागत में स्थानिक भिन्नता की उपेक्षा; (3) व्यावहारिक रूप से लागू करना और परीक्षण करना कठिन; (4) सरकारी नीति, ऐतिहासिक कारक, व्यवहारवादी निर्णय, बहु-संयंत्र कंपनियों की उपेक्षा; (5) स्थिर (स्टैटिक) मॉडल—समय के साथ परिवर्तन को नहीं समझाता।
महत्व: लॉश पहले विद्वान थे जिन्होंने अवस्थिति को ‘सामान्य संतुलन’ की दृष्टि से देखा और माँग तथा प्रतिस्पर्धा को केंद्र में रखा। उनका सिद्धांत बाज़ार-उन्मुख उद्योगों, खुदरा व्यापार, सेवा केंद्रों और प्रादेशिक नियोजन में बस्तियों के पदानुक्रम को समझने में उपयोगी है। इसलिए लॉश को ‘प्रादेशिक विज्ञान’ (वाल्टर आइज़र्ड) का अग्रदूत भी माना जाता है।
`, 'Lösch\'s theory of location', `
The German economist August Lösch set out a new theory of location in 1940 in Die räumliche Ordnung der Wirtschaft (English: The Economics of Location, 1954). Where Weber stressed least cost, Lösch made maximum profit the basis of location. The right location is where the gap between total revenue and total cost—profit—is greatest, and this depends mainly on the size of the market area (demand). It is therefore called the market-area or profit-maximisation approach.
Assumptions:
1. A flat, uniform plain with raw materials evenly available everywhere.
2. An evenly distributed population of consumers with the same tastes and purchasing power.
3. Transport cost equal in all directions and proportional to distance.
4. Producers seek maximum profit; new producers enter until abnormal profits vanish (free entry).
5. The same production technology everywhere.
Demand cone: near a production centre the price is low (production cost only), so demand is high. Farther away, transport cost raises the price and demand falls, reaching zero at a certain distance. Rotating the demand curve around the centre gives a demand cone whose base is a circular market area.
Hexagonal market areas: when many producers enter the plain, circular market areas either leave gaps unserved or overlap. Competition shrinks them into hexagons, because the hexagon (1) covers the whole area without gaps and (2) is closest to a circle, keeping distances short. So each good has a net of hexagonal market areas.
Economic landscape: market areas differ in size—small for ordinary goods (bread, milk), large for special goods (cars, jewellery). Lösch superimposed all these hexagonal nets on a common centre (a metropolis) and rotated them so that as many production centres as possible coincided. This produced six "city-rich" sectors (more centres and industry) and six "city-poor" sectors, each of 60 degrees; transport routes radiate along them. Lösch called this whole arrangement the "economic landscape".
Compared with Christaller: Walter Christaller's central place theory (1933) also used hexagonal market areas but with a rigid hierarchy (K = 3, 4, 7). Lösch's system was more flexible—nets with different K-values coexist and centres of the same size can perform different functions. His theory also applied to manufacturing.
Weber versus Lösch: Weber—supply side, least cost, fixed demand, emphasis on raw materials and transport. Lösch—demand side, maximum profit, emphasis on market areas and competition, general equilibrium (interdependence of all producers).
Criticism: (1) highly unrealistic assumptions—perfectly uniform plains and populations do not exist; (2) spatial variation in costs ignored; (3) hard to apply and test; (4) government policy, history, behavioural decisions and multi-plant firms ignored; (5) a static model that does not explain change over time.
Significance: Lösch was the first to treat location as a general-equilibrium problem with demand and competition at its centre. His theory helps explain market-oriented industries, retailing, service centres and settlement hierarchies in regional planning. He is regarded as a forerunner of regional science (Walter Isard).
`);

t(3, 'भारत एवं विश्व के औद्योगिक प्रदेश', `
औद्योगिक प्रदेश वह क्षेत्र है जहाँ विनिर्माण उद्योग सघन रूप से केंद्रित हों और जहाँ औद्योगिक श्रमिकों, कारख़ानों तथा औद्योगिक उत्पादन का अनुपात अन्य क्षेत्रों से कहीं अधिक हो। औद्योगिक प्रदेश कच्चे माल, ऊर्जा, परिवहन, बाज़ार, पूँजी, श्रम और ऐतिहासिक कारकों के संयोग से विकसित होते हैं और समूहन लाभ के कारण बढ़ते जाते हैं।
विश्व के प्रमुख औद्योगिक प्रदेश:
1. उत्तर-पूर्वी संयुक्त राज्य अमेरिका एवं महान झील क्षेत्र (‘मैन्युफ़ैक्चरिंग बेल्ट’): अटलांटिक तट (बोस्टन, न्यूयॉर्क, फ़िलाडेल्फ़िया, बाल्टीमोर) से महान झीलों (पिट्सबर्ग, क्लीवलैंड, डेट्रॉइट—मोटरवाहन, शिकागो) तक। अप्लेशियन कोयला, लेक सुपीरियर का लौह अयस्क, महान झील-सेंट लॉरेंस जलमार्ग, विशाल बाज़ार और पूँजी ने इसे विश्व का सबसे बड़ा औद्योगिक प्रदेश बनाया। बाद में पुराने भारी उद्योगों के पतन से इसका एक भाग ‘रस्ट बेल्ट’ बना, जबकि दक्षिण और पश्चिम का ‘सन बेल्ट’ (टेक्सास, कैलिफ़ोर्निया—सिलिकॉन वैली) उच्च तकनीक उद्योगों से उभरा।
2. पश्चिमी और मध्य यूरोप: औद्योगिक क्रांति का जन्मस्थान ब्रिटेन (मिडलैंड्स, लंकाशायर, यॉर्कशायर, साउथ वेल्स, लंदन); जर्मनी का रूर (कोयला, लौह-इस्पात, रसायन—राइन नदी द्वारा परिवहन; ‘यूरोप का औद्योगिक हृदय’); फ़्रांस-बेल्जियम-लक्ज़मबर्ग का कोयला-लौह क्षेत्र (लोरेन, सार); नीदरलैंड का रॉटरडैम (पेट्रो-रसायन, बंदरगाह); उत्तरी इटली (मिलान-ट्यूरिन-जेनोआ त्रिकोण—मोटरवाहन, वस्त्र); स्विट्ज़रलैंड (घड़ियाँ, औषधि)।
3. रूस और पूर्वी यूरोप: मॉस्को-तुला प्रदेश (मशीनें, वस्त्र), सेंट पीटर्सबर्ग, यूराल प्रदेश (खनिज, धातुकर्म—मैग्नीटोगोर्स्क, येकातेरिनबर्ग), वोल्गा प्रदेश (तेल, रसायन), कुज़नेत्स्क बेसिन (कुज़बास—कोयला और इस्पात); यूक्रेन का दोनेत्स्क बेसिन (दोनबास); पोलैंड का सिलेसिया।
4. पूर्वी एशिया:
• जापान—कच्चे माल के अभाव के बावजूद तटीय औद्योगिक पट्टी: केइहिन (टोक्यो-योकोहामा), हानशिन (ओसाका-कोबे), चुक्यो (नागोया—टोयोटा), किताक्यूशू। इलेक्ट्रॉनिक्स, मोटरवाहन, जहाज़, इस्पात।
• चीन—‘विश्व का कारख़ाना’: पर्ल नदी डेल्टा (शेनझेन, ग्वांगझोउ—SEZ, इलेक्ट्रॉनिक्स), यांग्त्सी डेल्टा (शंघाई, सूझोउ), बोहाई खाड़ी (बीजिंग-तियानजिन), उत्तर-पूर्वी चीन (आनशान, शेनयांग—भारी उद्योग)।
• दक्षिण कोरिया (सियोल-इंचियोन, उल्सान, पोहांग) और ताइवान (सेमीकंडक्टर)।
5. अन्य: दक्षिण-पूर्वी ब्राज़ील (साओ पाउलो-रियो डी जनेरियो-बेलो होरिज़ोंटे), दक्षिण-पूर्वी ऑस्ट्रेलिया (सिडनी-मेलबर्न), दक्षिण अफ़्रीका (गौटेंग—जोहान्सबर्ग), कनाडा का ओंटारियो-क्यूबेक।
भारत के औद्योगिक प्रदेश:
1. मुंबई-पुणे (सबसे बड़ा—वस्त्र, रसायन, पेट्रो-रसायन, मोटरवाहन, औषधि, IT);
2. हुगली (कोलकाता-हावड़ा—जूट, अभियांत्रिकी);
3. बेंगलुरु-चेन्नई (मोटरवाहन, इलेक्ट्रॉनिक्स, सॉफ़्टवेयर, वस्त्र);
4. गुजरात (अहमदाबाद-वडोदरा-सूरत-जामनगर—वस्त्र, पेट्रो-रसायन, हीरा);
5. छोटा नागपुर (जमशेदपुर, बोकारो, धनबाद—लौह-इस्पात, खनन, भारी अभियांत्रिकी);
6. विशाखापत्तनम-गुंटूर (जहाज़ निर्माण, इस्पात, तेल शोधन);
7. गुरुग्राम-दिल्ली-मेरठ (मोटरवाहन, इलेक्ट्रॉनिक्स, हल्के उद्योग);
8. कोल्लम-तिरुवनंतपुरम (कॉयर, काजू, समुद्री उत्पाद)।
इनके अतिरिक्त 13 लघु औद्योगिक प्रदेश और 15 औद्योगिक ज़िले भी चिह्नित किए गए हैं।
विश्लेषण: विकसित देशों के औद्योगिक प्रदेश कोयला-लौह आधारित भारी उद्योगों से उत्पन्न हुए और अब उच्च तकनीक तथा सेवाओं की ओर बढ़ गए हैं (‘उत्तर-औद्योगिक’ अवस्था)। एशिया के नए औद्योगिक प्रदेश सस्ते श्रम, निर्यात-उन्मुख नीतियों, विशेष आर्थिक क्षेत्रों और विदेशी निवेश से विकसित हुए। वैश्वीकरण ने ‘नए अंतरराष्ट्रीय श्रम विभाजन’ को जन्म दिया है, जिसमें डिज़ाइन और अनुसंधान विकसित देशों में तथा उत्पादन और असेंबली विकासशील देशों में होती है।
`, 'Industrial regions of India and the world', `
An industrial region is an area where manufacturing is densely concentrated, with a much higher share of industrial workers, factories and output than elsewhere. Such regions grow from a combination of raw materials, energy, transport, markets, capital, labour and history, and keep growing because of agglomeration economies.
Major world regions:
1. North-eastern USA and the Great Lakes ("Manufacturing Belt"): from the Atlantic coast (Boston, New York, Philadelphia, Baltimore) to the Great Lakes (Pittsburgh, Cleveland, Detroit—automobiles, Chicago). Appalachian coal, Lake Superior iron ore, the Great Lakes–St Lawrence waterway, a huge market and capital made it the world's largest industrial region. The decline of old heavy industry later turned part of it into a "Rust Belt", while the "Sun Belt" of the south and west (Texas, California—Silicon Valley) rose with high-tech industry.
2. Western and central Europe: Britain, birthplace of the Industrial Revolution (Midlands, Lancashire, Yorkshire, South Wales, London); Germany's Ruhr (coal, iron and steel, chemicals—transport by the Rhine; "industrial heart of Europe"); the coal–iron area of France, Belgium and Luxembourg (Lorraine, Saar); Rotterdam in the Netherlands (petrochemicals, port); northern Italy (the Milan–Turin–Genoa triangle—cars, textiles); Switzerland (watches, pharmaceuticals).
3. Russia and eastern Europe: the Moscow–Tula region (machinery, textiles), St Petersburg, the Urals (minerals, metallurgy—Magnitogorsk, Yekaterinburg), the Volga (oil, chemicals), the Kuznetsk basin (Kuzbass—coal and steel); Ukraine's Donets basin (Donbas); Poland's Silesia.
4. East Asia:
• Japan—a coastal industrial belt despite lacking raw materials: Keihin (Tokyo–Yokohama), Hanshin (Osaka–Kobe), Chukyo (Nagoya—Toyota), Kitakyushu. Electronics, cars, ships, steel.
• China—"the factory of the world": the Pearl River Delta (Shenzhen, Guangzhou—SEZs, electronics), the Yangtze Delta (Shanghai, Suzhou), the Bohai Gulf (Beijing–Tianjin), the north-east (Anshan, Shenyang—heavy industry).
• South Korea (Seoul–Incheon, Ulsan, Pohang) and Taiwan (semiconductors).
5. Others: south-eastern Brazil (São Paulo–Rio de Janeiro–Belo Horizonte), south-eastern Australia (Sydney–Melbourne), South Africa (Gauteng—Johannesburg), Ontario–Quebec in Canada.
India's industrial regions:
1. Mumbai–Pune (the largest—textiles, chemicals, petrochemicals, cars, pharmaceuticals, IT);
2. Hugli (Kolkata–Howrah—jute, engineering);
3. Bengaluru–Chennai (cars, electronics, software, textiles);
4. Gujarat (Ahmedabad–Vadodara–Surat–Jamnagar—textiles, petrochemicals, diamonds);
5. Chota Nagpur (Jamshedpur, Bokaro, Dhanbad—iron and steel, mining, heavy engineering);
6. Visakhapatnam–Guntur (shipbuilding, steel, refining);
7. Gurugram–Delhi–Meerut (cars, electronics, light industry);
8. Kollam–Thiruvananthapuram (coir, cashew, marine products).
In addition, 13 minor industrial regions and 15 industrial districts have been identified.
Analysis: the industrial regions of developed countries grew from coal-and-iron heavy industry and have moved on to high technology and services (a "post-industrial" stage). Asia's new industrial regions grew from cheap labour, export-oriented policies, SEZs and foreign investment. Globalisation has created a "new international division of labour", with design and research in developed countries and production and assembly in developing ones.
`);

t(4, 'विश्व परिवहन: अंतर-महाद्वीपीय रेलमार्ग, समुद्री एवं वायु मार्ग', `
परिवहन वस्तुओं और लोगों को एक स्थान से दूसरे स्थान तक ले जाने की सेवा है। यह उत्पादन और उपभोग के केंद्रों को जोड़कर अंतरराष्ट्रीय व्यापार और वैश्वीकरण को संभव बनाता है। परिवहन के प्रमुख साधन हैं—स्थल (सड़क, रेल, पाइपलाइन), जल (आंतरिक जलमार्ग, समुद्री मार्ग) और वायु।
1. अंतर-महाद्वीपीय रेलमार्ग: ये किसी महाद्वीप के एक छोर से दूसरे छोर तक जाते हैं और महासागरों के तटों को जोड़ते हैं। इनका निर्माण राजनीतिक एकता, आंतरिक क्षेत्रों के विकास और बंदरगाहों को जोड़ने के लिए हुआ।
• ट्रांस-साइबेरियन रेलमार्ग (रूस): विश्व का सबसे लंबा रेलमार्ग (लगभग 9,289 किमी); सेंट पीटर्सबर्ग/मॉस्को से यूराल पार कर ओम्स्क, नोवोसिबिर्स्क, इर्कुत्स्क (बैकाल झील) होते हुए प्रशांत तट पर व्लादिवोस्तोक तक। 1916 में पूरा हुआ। साइबेरिया के कृषि, वन और खनिज संसाधनों के विकास में महत्वपूर्ण।
• ट्रांस-कनाडियन रेलमार्ग: अटलांटिक तट पर हैलिफ़ैक्स से मॉन्ट्रियल, ओटावा, विन्निपेग, कैलगरी होते हुए प्रशांत तट पर वैंकूवर तक (कैनेडियन पैसिफ़िक रेलवे, 1886)। प्रेयरी के गेहूँ क्षेत्र को बंदरगाहों से जोड़ता है।
• संयुक्त राज्य अमेरिका के अंतर-महाद्वीपीय रेलमार्ग: पहला—यूनियन पैसिफ़िक और सेंट्रल पैसिफ़िक (1869) ने पूर्व को सैन फ़्रांसिस्को से जोड़ा। अमेरिका में कई ऐसे मार्ग हैं।
• ऑस्ट्रेलियाई अंतर-महाद्वीपीय रेलमार्ग: पूर्व में सिडनी से पश्चिम में पर्थ तक (इंडियन पैसिफ़िक ट्रेन); नलारबोर मैदान में लगभग 478 किमी का विश्व का सबसे लंबा सीधा रेलखंड।
• ओरिएंट एक्सप्रेस: पेरिस से इस्तांबुल (ऐतिहासिक)। अन्य—केप-काहिरा रेलमार्ग की परिकल्पना (अधूरी), एंडीज़ पार ट्रांस-एंडियन रेलमार्ग (ब्यूनस आयर्स–वालपराइसो)।
2. समुद्री मार्ग: विश्व व्यापार का लगभग 80 प्रतिशत से अधिक (मात्रा में) समुद्र से होता है, क्योंकि यह भारी और अधिक मात्रा वाले माल के लिए सबसे सस्ता साधन है। प्रमुख मार्ग—
• उत्तरी अटलांटिक मार्ग: पश्चिमी यूरोप और उत्तरी अमेरिका के बीच—विश्व का सबसे व्यस्त मार्ग (‘बिग ट्रंक रूट’); दोनों तटों पर विकसित औद्योगिक देश और बड़े बंदरगाह (रॉटरडैम, हैम्बर्ग, लंदन—न्यूयॉर्क, मॉन्ट्रियल)।
• स्वेज़ नहर मार्ग: भूमध्य सागर और लाल सागर को जोड़ने वाली स्वेज़ नहर (1869, लगभग 193 किमी, बिना लॉक की) यूरोप और एशिया के बीच की दूरी हज़ारों किमी घटाती है। पोर्ट सईद से स्वेज़ तक। विश्व व्यापार का बड़ा भाग इससे गुज़रता है।
• पनामा नहर मार्ग: अटलांटिक और प्रशांत को जोड़ने वाली पनामा नहर (1914, लगभग 82 किमी, लॉक प्रणाली वाली) से अमेरिका के पूर्वी और पश्चिमी तटों के बीच तथा यूरोप से प्रशांत क्षेत्र की दूरी बहुत घटी।
• केप ऑफ़ गुड होप मार्ग: पश्चिमी यूरोप/पश्चिम अफ़्रीका से दक्षिण अफ़्रीका, ऑस्ट्रेलिया, न्यूज़ीलैंड तक; स्वेज़ बंद होने पर विकल्प।
• दक्षिण अटलांटिक मार्ग (यूरोप–दक्षिण अमेरिका), उत्तरी प्रशांत मार्ग (अमेरिका का पश्चिमी तट–जापान–चीन) और दक्षिण प्रशांत मार्ग।
• सामरिक जलडमरूमध्य (‘चोक पॉइंट’): मलक्का, होर्मुज़, बाब-अल-मंदेब, जिब्राल्टर, बॉस्फ़ोरस। कंटेनरीकरण ने समुद्री व्यापार में क्रांति ला दी।
3. वायु मार्ग: सबसे तेज़, पर सबसे महँगा साधन—यात्रियों, डाक, बहुमूल्य, हल्के और शीघ्र नष्ट होने वाले माल (फूल, दवाइयाँ, इलेक्ट्रॉनिक्स) के लिए। पर्वत, मरुस्थल, वन और समुद्र इसके लिए बाधा नहीं हैं। प्रमुख मार्ग—उत्तरी अटलांटिक (सबसे व्यस्त), पश्चिमी यूरोप–पश्चिम एशिया–दक्षिण एशिया–दक्षिण-पूर्व एशिया–ऑस्ट्रेलिया, उत्तरी प्रशांत (अमेरिका–जापान), और ध्रुवीय मार्ग (उत्तरी गोलार्ध के बड़े वृत्त मार्ग—ईंधन और समय की बचत)। लंदन, दुबई, सिंगापुर, फ़्रैंकफ़र्ट, अटलांटा, बीजिंग प्रमुख ‘हब’ हवाई अड्डे हैं। अंतरराष्ट्रीय नागरिक उड्डयन संगठन (ICAO, 1944) इसके नियम बनाता है।
निष्कर्ष: परिवहन के विकास ने ‘दूरी के घर्षण’ को घटाया है और ‘समय-स्थान संपीड़न’ (टाइम-स्पेस कंप्रेशन) द्वारा विश्व को एक ‘वैश्विक गाँव’ बना दिया है।
`, 'World transport: trans-continental railways, sea and air routes', `
Transport is the service of moving goods and people from place to place. By linking centres of production and consumption it makes international trade and globalisation possible. The main modes are land (road, rail, pipeline), water (inland waterways, sea routes) and air.
1. Trans-continental railways run from one end of a continent to the other, linking ocean coasts. They were built for political unity, development of the interior and access to ports.
• Trans-Siberian Railway (Russia): the world's longest (about 9,289 km), from St Petersburg/Moscow across the Urals via Omsk, Novosibirsk and Irkutsk (Lake Baikal) to Vladivostok on the Pacific. Completed in 1916, it opened up Siberia's farm, forest and mineral wealth.
• Trans-Canadian Railway: from Halifax on the Atlantic via Montreal, Ottawa, Winnipeg and Calgary to Vancouver on the Pacific (Canadian Pacific Railway, 1886). It links the prairie wheat belt with the ports.
• US trans-continental railways: the first—Union Pacific and Central Pacific (1869)—joined the east to San Francisco. The USA has several such lines.
• Australian trans-continental railway: Sydney in the east to Perth in the west (the Indian Pacific train), with the world's longest straight stretch of track, about 478 km, across the Nullarbor Plain.
• Orient Express: Paris to Istanbul (historic). Others: the unfinished Cape-to-Cairo scheme and the trans-Andean railway (Buenos Aires–Valparaíso).
2. Sea routes: over 80 per cent of world trade by volume goes by sea, the cheapest mode for heavy and bulky goods. Main routes:
• North Atlantic route: between western Europe and North America—the busiest in the world ("Big Trunk Route"), with industrial countries and big ports on both sides (Rotterdam, Hamburg, London—New York, Montreal).
• Suez Canal route: the Suez Canal (1869, about 193 km, without locks) joins the Mediterranean and Red Sea, cutting thousands of kilometres between Europe and Asia; Port Said to Suez. A large share of world trade passes through it.
• Panama Canal route: the Panama Canal (1914, about 82 km, with locks) joins the Atlantic and Pacific, greatly shortening trips between the US east and west coasts and from Europe to the Pacific.
• Cape of Good Hope route: from western Europe/West Africa to South Africa, Australia and New Zealand; the alternative when Suez is closed.
• South Atlantic (Europe–South America), North Pacific (US west coast–Japan–China) and South Pacific routes.
• Strategic straits ("choke points"): Malacca, Hormuz, Bab-el-Mandeb, Gibraltar, Bosporus. Containerisation revolutionised sea trade.
3. Air routes: the fastest but costliest mode—for passengers, mail and valuable, light or perishable goods (flowers, medicines, electronics). Mountains, deserts, forests and seas are no barrier. Main routes: the North Atlantic (busiest); western Europe–West Asia–South Asia–South-East Asia–Australia; the North Pacific (USA–Japan); and polar routes (great-circle routes in the northern hemisphere that save fuel and time). London, Dubai, Singapore, Frankfurt, Atlanta and Beijing are major hubs. The International Civil Aviation Organization (ICAO, 1944) sets the rules.
Conclusion: transport has reduced the "friction of distance" and, through time–space compression, made the world a "global village".
`);

t(4, 'अंतरराष्ट्रीय व्यापार: प्रतिरूप, प्रवृत्तियाँ एवं व्यापार समूह', `
अंतरराष्ट्रीय व्यापार: दो या अधिक देशों के बीच वस्तुओं और सेवाओं का आदान-प्रदान अंतरराष्ट्रीय व्यापार कहलाता है। इसका आधार है—संसाधनों का असमान वितरण, जलवायु और उत्पादन की दशाओं में अंतर, तकनीक और कौशल में अंतर, जनसंख्या और माँग की भिन्नता। डेविड रिकार्डो का ‘तुलनात्मक लाभ सिद्धांत’ (1817) बताता है कि प्रत्येक देश को वह वस्तु बनानी और निर्यात करनी चाहिए जिसे वह अपेक्षाकृत कम लागत पर बना सकता है; इससे सभी देशों को लाभ होता है।
महत्वपूर्ण अवधारणाएँ: व्यापार का परिमाण (कुल मूल्य), व्यापार की संरचना (कौन-सी वस्तुएँ), व्यापार की दिशा (किन देशों से), व्यापार संतुलन (निर्यात और आयात के मूल्य का अंतर—अनुकूल या प्रतिकूल) और भुगतान संतुलन (वस्तुओं के साथ सेवाएँ, निवेश, प्रेषण आदि)।
विश्व व्यापार के प्रतिरूप एवं प्रवृत्तियाँ:
1. तीव्र वृद्धि: द्वितीय विश्व युद्ध के बाद विश्व व्यापार उत्पादन की तुलना में कहीं अधिक तेज़ी से बढ़ा। परिवहन (कंटेनर, बड़े जहाज़), संचार और व्यापार-उदारीकरण इसके कारण हैं।
2. संरचना में परिवर्तन: पहले प्राथमिक वस्तुओं (कृषि उत्पाद, खनिज) का हिस्सा अधिक था; अब विनिर्मित वस्तुओं (मशीनें, इलेक्ट्रॉनिक्स, वाहन, रसायन) और सेवाओं (पर्यटन, परिवहन, IT, वित्त) का हिस्सा अधिक है। ईंधन (तेल-गैस) अब भी बड़ा भाग है।
3. दिशा: विश्व व्यापार का बड़ा भाग विकसित देशों के बीच (उत्तर-उत्तर) होता था; अब पूर्वी एशिया, विशेषकर चीन (विश्व का सबसे बड़ा वस्तु निर्यातक), का हिस्सा तेज़ी से बढ़ा है। विकासशील देशों के बीच (दक्षिण-दक्षिण) व्यापार भी बढ़ रहा है।
4. असमानता: विकासशील देश प्रायः कच्चा माल सस्ते में निर्यात और महँगा विनिर्मित माल आयात करते हैं, जिससे ‘व्यापार की शर्तें’ उनके विरुद्ध रहती हैं।
5. बहुराष्ट्रीय कंपनियों और ‘वैश्विक मूल्य शृंखलाओं’ की भूमिका—एक उत्पाद के हिस्से कई देशों में बनते हैं।
विश्व व्यापार संगठन (WTO): 1948 के ‘शुल्क और व्यापार पर सामान्य समझौते’ (GATT) के स्थान पर 1 जनवरी 1995 को स्थापित; मुख्यालय जिनेवा। यह व्यापार के नियम बनाता है, शुल्क घटाने और विवाद निपटाने का कार्य करता है। आलोचना—विकसित देशों के हितों का पक्ष, कृषि सब्सिडी और बौद्धिक संपदा (TRIPS) के मुद्दे।
प्रादेशिक व्यापार समूह: पड़ोसी या समान हितों वाले देश आपस में शुल्क और व्यापार-बाधाएँ घटाने के लिए समूह बनाते हैं।
• NAFTA (उत्तरी अमेरिकी मुक्त व्यापार समझौता): अमेरिका, कनाडा और मेक्सिको के बीच 1994 से। 2020 में इसके स्थान पर USMCA (अमेरिका-मेक्सिको-कनाडा समझौता) लागू हुआ। मेक्सिको में ‘मकीलाडोरा’ (असेंबली कारख़ाने) इसका परिणाम हैं।
• EEC (यूरोपीय आर्थिक समुदाय): 1957 की रोम संधि से छह देशों (फ़्रांस, पश्चिम जर्मनी, इटली, बेल्जियम, नीदरलैंड, लक्ज़मबर्ग) ने ‘साझा बाज़ार’ बनाया। 1993 की मास्ट्रिख्ट संधि से यह यूरोपीय संघ (EU) बना—साझा बाज़ार, मुक्त आवागमन, साझा मुद्रा यूरो (1999/2002)। ब्रिटेन 2020 में अलग हुआ (ब्रेक्ज़िट); अब 27 सदस्य।
• ASEAN (दक्षिण-पूर्व एशियाई राष्ट्रों का संघ): 1967 में बैंकॉक घोषणा से पाँच देशों (इंडोनेशिया, मलेशिया, फ़िलीपींस, सिंगापुर, थाईलैंड) ने स्थापित; बाद में ब्रुनेई, वियतनाम, लाओस, म्यांमार, कंबोडिया जुड़े (10 सदस्य); 2025 में तिमोर-लेस्ते 11वाँ सदस्य बना। ASEAN मुक्त व्यापार क्षेत्र (AFTA) और भारत-ASEAN मुक्त व्यापार समझौता (2010)। भारत की ‘एक्ट ईस्ट’ नीति का केंद्र।
• G7: विश्व की सात बड़ी विकसित अर्थव्यवस्थाओं का समूह—अमेरिका, जापान, जर्मनी, ब्रिटेन, फ़्रांस, इटली, कनाडा (यूरोपीय संघ भी भाग लेता है)। रूस 1997–2014 में शामिल था (G8)। यह आर्थिक नीति, व्यापार और वैश्विक मुद्दों पर समन्वय करता है।
• G20: 1999 में स्थापित, 19 देश और यूरोपीय संघ; 2023 में भारत की अध्यक्षता में नई दिल्ली शिखर सम्मेलन में अफ़्रीकी संघ स्थायी सदस्य बना। विश्व GDP का लगभग 85 प्रतिशत और व्यापार का लगभग 75 प्रतिशत इन देशों में है। विकसित और उभरती अर्थव्यवस्थाओं—भारत, चीन, ब्राज़ील, दक्षिण अफ़्रीका आदि—का साझा मंच।
• अन्य: SAARC/SAFTA (दक्षिण एशिया), BRICS, APEC, MERCOSUR (दक्षिण अमेरिका), RCEP (2020)।
`, 'International trade: patterns, trends and trade blocs', `
International trade is the exchange of goods and services between two or more countries. It rests on the uneven distribution of resources, differences in climate and production conditions, differences in technology and skills, and differences in population and demand. David Ricardo's theory of comparative advantage (1817) says each country should make and export what it can produce at relatively lower cost; then all countries gain.
Key concepts: volume of trade (total value), composition (which goods), direction (with which countries), balance of trade (the difference between export and import values—favourable or unfavourable) and balance of payments (goods plus services, investment, remittances).
Patterns and trends:
1. Rapid growth: after the Second World War trade grew much faster than output, thanks to transport (containers, large ships), communications and trade liberalisation.
2. Changing composition: primary goods (farm products, minerals) once dominated; now manufactures (machinery, electronics, vehicles, chemicals) and services (tourism, transport, IT, finance) dominate. Fuels (oil and gas) remain large.
3. Direction: trade was mostly among developed countries (North–North); now East Asia, especially China (the world's largest exporter of goods), has a far larger share. Trade among developing countries (South–South) is growing too.
4. Inequality: developing countries often export cheap raw materials and import costly manufactures, so the terms of trade run against them.
5. The role of multinational companies and global value chains—parts of one product are made in many countries.
World Trade Organization (WTO): set up on 1 January 1995 in place of the General Agreement on Tariffs and Trade (GATT, 1948); headquartered in Geneva. It sets trade rules, lowers tariffs and settles disputes. Critics say it favours developed countries on farm subsidies and intellectual property (TRIPS).
Regional trade blocs are formed by neighbouring or like-minded countries to cut tariffs and barriers among themselves.
• NAFTA (North American Free Trade Agreement): the USA, Canada and Mexico from 1994, replaced in 2020 by the USMCA. Mexico's maquiladoras (assembly plants) are one outcome.
• EEC (European Economic Community): the Treaty of Rome (1957) created a common market of six (France, West Germany, Italy, Belgium, the Netherlands, Luxembourg). The Maastricht Treaty (1993) turned it into the European Union—a single market, free movement and a common currency, the euro (1999/2002). Britain left in 2020 (Brexit); there are now 27 members.
• ASEAN (Association of South-East Asian Nations): founded by the Bangkok Declaration (1967) by Indonesia, Malaysia, the Philippines, Singapore and Thailand; later Brunei, Vietnam, Laos, Myanmar and Cambodia joined (10 members), and Timor-Leste became the 11th in 2025. It has the ASEAN Free Trade Area (AFTA) and an India–ASEAN FTA (2010); it is central to India's Act East policy.
• G7: the seven large developed economies—the USA, Japan, Germany, the UK, France, Italy and Canada (with the EU taking part). Russia belonged from 1997 to 2014 (G8). It coordinates economic policy, trade and global issues.
• G20: set up in 1999—19 countries plus the EU; at the 2023 New Delhi summit under India's presidency the African Union became a permanent member. Its members hold about 85 per cent of world GDP and about 75 per cent of trade—a forum for developed and emerging economies such as India, China, Brazil and South Africa.
• Others: SAARC/SAFTA (South Asia), BRICS, APEC, MERCOSUR (South America), RCEP (2020).
`);

t(4, 'वैश्वीकरण एवं विकासशील देश', `
वैश्वीकरण का अर्थ: वैश्वीकरण वह प्रक्रिया है जिसके द्वारा विश्व के देशों की अर्थव्यवस्थाएँ, समाज और संस्कृतियाँ व्यापार, पूँजी-निवेश, तकनीक, सूचना और लोगों के प्रवाह के माध्यम से परस्पर गहराई से जुड़ती जाती हैं। आर्थिक रूप से इसका अर्थ है—राष्ट्रीय अर्थव्यवस्थाओं का विश्व अर्थव्यवस्था में एकीकरण, जिसमें वस्तुओं, सेवाओं, पूँजी और तकनीक का देशों के बीच स्वतंत्र प्रवाह हो।
वैश्वीकरण के प्रेरक कारक: (1) परिवहन में क्रांति—कंटेनर जहाज़, सस्ती हवाई सेवा; (2) सूचना और संचार प्रौद्योगिकी—इंटरनेट, मोबाइल, उपग्रह; (3) व्यापार उदारीकरण—GATT और WTO के अंतर्गत शुल्कों में कमी; (4) बहुराष्ट्रीय निगमों (MNCs) का विस्तार; (5) वित्तीय बाज़ारों का एकीकरण; (6) शीत युद्ध की समाप्ति (1991) और पूर्व समाजवादी देशों का बाज़ार अर्थव्यवस्था में आना; (7) विकासशील देशों में संरचनात्मक सुधार—भारत में 1991 की ‘नई आर्थिक नीति’ (उदारीकरण, निजीकरण, वैश्वीकरण—LPG)।
विकासशील देश: वे देश जिनकी प्रति व्यक्ति आय, औद्योगीकरण, जीवन-स्तर और मानव विकास सूचकांक अपेक्षाकृत कम हैं—अधिकांश एशिया, अफ़्रीका और लैटिन अमेरिका के देश। इन्हें ‘ग्लोबल साउथ’ भी कहा जाता है। विश्व बैंक इन्हें निम्न, निम्न-मध्यम और उच्च-मध्यम आय वर्गों में बाँटता है।
विकासशील देशों पर वैश्वीकरण के सकारात्मक प्रभाव:
1. विदेशी प्रत्यक्ष निवेश (FDI) में वृद्धि, जिससे पूँजी, तकनीक और प्रबंधन कौशल मिला।
2. निर्यात के नए अवसर—चीन, वियतनाम, बांग्लादेश (परिधान), भारत (सॉफ़्टवेयर और IT सेवाएँ, औषधि) ने तेज़ विकास किया।
3. रोज़गार सृजन—विशेषकर विनिर्माण असेंबली, BPO, IT और सेवा क्षेत्र में।
4. उपभोक्ताओं को सस्ती और विविध वस्तुएँ, बेहतर गुणवत्ता।
5. ग़रीबी में कमी—पूर्वी और दक्षिण एशिया में करोड़ों लोग अत्यधिक ग़रीबी से बाहर आए।
6. सूचना, शिक्षा और स्वास्थ्य तकनीक तक पहुँच; प्रवासी श्रमिकों के प्रेषण (भारत विश्व का सबसे बड़ा प्रेषण प्राप्तकर्ता देश है)।
नकारात्मक प्रभाव और चुनौतियाँ:
1. असमानता में वृद्धि—देशों के बीच भी और देशों के भीतर भी (नगर-गाँव, कुशल-अकुशल); लाभ मुख्यतः शिक्षित, नगरीय और पूँजी-संपन्न वर्ग को।
2. स्थानीय उद्योगों पर प्रतिस्पर्धा का दबाव—छोटे उद्योग, कारीगर और किसान सस्ते आयात से प्रभावित।
3. व्यापार की शर्तें प्रतिकूल—अनेक अफ़्रीकी देश अब भी कुछ कच्चे माल (तांबा, कोको, तेल) के निर्यात पर निर्भर; क़ीमतें गिरने पर संकट।
4. श्रम का शोषण—कम मज़दूरी, असुरक्षित कार्य-दशाएँ (बांग्लादेश की राणा प्लाज़ा दुर्घटना, 2013), ‘स्वेटशॉप’।
5. पर्यावरणीय क्षति—प्रदूषणकारी उद्योगों का विकासशील देशों में स्थानांतरण, वनोन्मूलन, ई-कचरा।
6. वित्तीय अस्थिरता—विदेशी पूँजी का अचानक बाहर जाना (पूर्वी एशियाई वित्तीय संकट, 1997; वैश्विक मंदी, 2008)।
7. सांस्कृतिक समरूपीकरण—स्थानीय संस्कृतियों और भाषाओं पर पश्चिमी उपभोक्तावाद का प्रभाव।
8. आर्थिक संप्रभुता में कमी—नीतियों पर अंतरराष्ट्रीय संस्थाओं (IMF, विश्व बैंक) और बहुराष्ट्रीय कंपनियों का प्रभाव।
हाल की प्रवृत्तियाँ: कोविड-19 महामारी और भू-राजनीतिक तनावों के बाद आपूर्ति शृंखलाओं के विविधीकरण (‘चीन+1’), संरक्षणवाद और ‘विवैश्वीकरण’ की चर्चा बढ़ी है। भारत जैसे देश इसे विनिर्माण निवेश आकर्षित करने के अवसर के रूप में देख रहे हैं (‘मेक इन इंडिया’, PLI योजना)।
निष्कर्ष: वैश्वीकरण न पूरी तरह अच्छा है, न पूरी तरह बुरा। विकासशील देशों के लिए आवश्यक है कि वे शिक्षा, कौशल, आधारभूत संरचना और सामाजिक सुरक्षा में निवेश करें, ताकि वैश्वीकरण का लाभ व्यापक जनसमुदाय तक पहुँचे—इसे ‘मानवीय चेहरे वाला वैश्वीकरण’ या ‘समावेशी वैश्वीकरण’ कहा जाता है।
`, 'Globalisation and developing countries', `
Meaning: globalisation is the process by which the economies, societies and cultures of the world become deeply interconnected through flows of trade, investment, technology, information and people. Economically it means integrating national economies into the world economy with free movement of goods, services, capital and technology.
Drivers: (1) the transport revolution—container ships, cheap air travel; (2) information and communication technology—the internet, mobiles, satellites; (3) trade liberalisation—tariff cuts under GATT and the WTO; (4) the spread of multinational corporations (MNCs); (5) integration of financial markets; (6) the end of the Cold War (1991) and the entry of former socialist countries into the market economy; (7) structural reforms in developing countries—India's New Economic Policy of 1991 (liberalisation, privatisation, globalisation—LPG).
Developing countries are those with relatively low per capita income, industrialisation, living standards and Human Development Index—most countries of Asia, Africa and Latin America, also called the Global South. The World Bank groups them as low, lower-middle and upper-middle income.
Positive effects:
1. More foreign direct investment (FDI), bringing capital, technology and management skills.
2. New export opportunities—China, Vietnam, Bangladesh (garments) and India (software and IT services, pharmaceuticals) grew fast.
3. Job creation, especially in assembly manufacturing, BPOs, IT and services.
4. Cheaper, more varied and better-quality goods for consumers.
5. Less poverty—hundreds of millions in East and South Asia escaped extreme poverty.
6. Access to information, education and health technology; remittances from migrant workers (India is the world's largest recipient).
Negative effects and challenges:
1. Wider inequality—between and within countries (urban–rural, skilled–unskilled); gains go mainly to the educated, urban and propertied.
2. Competitive pressure on local industry—small firms, artisans and farmers hit by cheap imports.
3. Adverse terms of trade—many African countries still depend on a few raw-material exports (copper, cocoa, oil) and suffer when prices fall.
4. Labour exploitation—low wages and unsafe conditions (the Rana Plaza collapse in Bangladesh, 2013), sweatshops.
5. Environmental damage—relocation of polluting industry to developing countries, deforestation, e-waste.
6. Financial instability—sudden capital flight (the East Asian crisis, 1997; the global recession, 2008).
7. Cultural homogenisation—Western consumerism pressing on local cultures and languages.
8. Reduced economic sovereignty—influence of international institutions (IMF, World Bank) and MNCs on policy.
Recent trends: after COVID-19 and geopolitical tensions there is more talk of diversifying supply chains ("China plus one"), protectionism and "de-globalisation". Countries like India see an opportunity to attract manufacturing investment (Make in India, PLI scheme).
Conclusion: globalisation is neither wholly good nor wholly bad. Developing countries must invest in education, skills, infrastructure and social security so that its benefits reach the broad population—"globalisation with a human face" or inclusive globalisation.
`);

/*END*/
})(window.BHUGOL.TOPICS = window.BHUGOL.TOPICS || {});
