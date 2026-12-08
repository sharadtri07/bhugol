/* भूगोल अध्ययन — BA सेमेस्टर III प्रायोगिक: सर्वेक्षण तकनीक एवं भारतीय मौसम मानचित्र।
 * पाठ्यक्रम के हर टॉपिक पर प्रायोगिक नोट्स (हिंदी/English, अधिकतम 1000 शब्द) और चित्र।
 * सर्वेक्षण का टॉपिक 2 (प्लेन टेबल; नतिमापी) और मौसम का टॉपिक (मौसम रिपोर्ट; जलवायु आलेख) दो-दो नोट्स में बाँटे गए हैं।
 * BHUGOL.PRACTICAL.ba3.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…] (js/figs.js का आरेख-प्रारूप)।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं, उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK), js/maps.js (BHUGOL.mapOutline) and practical-ba3.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ba3;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;

P.notes = [
/* 1 */ {
hi:['सर्वेक्षण के मूल तत्व: उद्देश्य एवं वर्गीकरण', [
"सर्वेक्षण (Surveying) वह कला और विज्ञान है जिसमें धरातल पर स्थित बिन्दुओं की आपसी स्थिति—क्षैतिज दूरी, दिशा और ऊँचाई—को मापकर उन्हें एक निश्चित मापक पर कागज़ पर अंकित किया जाता है। क्षैतिज तल में किए गए मापन को सामान्यतः सर्वेक्षण और ऊर्ध्वाधर तल में ऊँचाइयों के मापन को तलेक्षण (लेवलिंग) कहते हैं। भूगोल के विद्यार्थी के लिए सर्वेक्षण वह पुल है जो धरातल की वास्तविकता को मानचित्र से जोड़ता है; स्थलाकृतिक शीटें भी अंततः सर्वेक्षण से ही बनती हैं।",
"सर्वेक्षण के उद्देश्य: (1) किसी क्षेत्र का मानचित्र या प्लान बनाना, जिसमें प्राकृतिक और मानवकृत लक्षण सही स्थिति में हों। (2) भूमि की सीमाएँ निर्धारित करना और भू-अभिलेख (जैसे खसरा मानचित्र) तैयार करना। (3) सड़क, रेलमार्ग, नहर, बाँध, पुल और नगर जैसी योजनाओं के लिए आधार-आँकड़े जुटाना। (4) क्षेत्रफल, आयतन, ढाल और ऊँचाई की गणना करना। (5) भूगोल में ग्राम-अध्ययन, भूमि उपयोग, बस्ती, अपवाह और भू-आकृतियों के क्षेत्र-अध्ययन को आधार देना। (6) सेना, खनन, वन और आपदा प्रबंधन जैसे कार्यों के लिए शुद्ध स्थानिक सूचना देना।",
"सर्वेक्षण के मूल सिद्धांत: पहला सिद्धांत ‘पूर्ण से अंश की ओर’ कार्य करना है (चित्र 2)। पहले पूरे क्षेत्र पर कुछ दूर-दूर स्थित नियंत्रण बिन्दुओं का एक मज़बूत ढाँचा, जैसे बड़े त्रिभुज, बनाया जाता है और फिर उसके भीतर छोटे भागों का विस्तृत सर्वेक्षण किया जाता है। इससे छोटी त्रुटियाँ जुड़-जुड़कर बढ़ती नहीं, बल्कि ढाँचे के भीतर सीमित रहती हैं। उलटा क्रम अपनाने पर, अर्थात छोटे भागों से शुरू करके बड़ा क्षेत्र बनाने पर, त्रुटियाँ जमा होकर अंत में बड़ी हो जाती हैं। दूसरा सिद्धांत यह है कि किसी नए बिन्दु की स्थिति कम से कम दो स्वतंत्र मापों से निश्चित की जाए—जैसे दो ज्ञात बिन्दुओं से उसकी दूरियाँ, या एक दूरी और एक दिशा, या दो दिशाएँ। तीसरा सिद्धांत जाँच का है: हर कार्य में कुछ अतिरिक्त माप (जाँच रेखाएँ) लिए जाएँ, ताकि भूल पकड़ी जा सके।",
"वर्गीकरण (चित्र 1): सर्वेक्षण को कई आधारों पर बाँटा जाता है। (क) पृथ्वी की वक्रता के आधार पर—समतल सर्वेक्षण (Plane surveying), जिसमें क्षेत्र छोटा होने के कारण पृथ्वी की सतह को समतल मान लिया जाता है; भूगोल के अधिकतर प्रायोगिक कार्य इसी प्रकार के होते हैं। भूगणितीय सर्वेक्षण (Geodetic surveying), जिसमें विशाल क्षेत्र होने के कारण पृथ्वी की वक्रता का ध्यान रखा जाता है; देश के मूल त्रिभुजन जाल और नियंत्रण बिन्दु इसी से स्थापित होते हैं।",
"(ख) उद्देश्य के आधार पर—स्थलाकृतिक सर्वेक्षण (उच्चावच, अपवाह, बस्ती आदि दिखाने हेतु), भू-संपत्ति या कैडस्ट्रल सर्वेक्षण (खेतों और संपत्ति की सीमाएँ), इंजीनियरिंग सर्वेक्षण (निर्माण योजनाएँ), नगर सर्वेक्षण, सैन्य सर्वेक्षण, खनन सर्वेक्षण और भूवैज्ञानिक सर्वेक्षण। (ग) माध्यम या स्थान के आधार पर—भू-सर्वेक्षण, जल-सर्वेक्षण (नदी, झील या समुद्र की गहराई और तट), हवाई सर्वेक्षण (हवाई फ़ोटो से) और उपग्रह आधारित सुदूर संवेदन।",
"(घ) उपकरण के आधार पर—जरीब और फीता सर्वेक्षण (केवल रैखिक दूरियाँ), प्रिज़्मीय कम्पास सर्वेक्षण (दूरी और चुंबकीय दिक्मान), प्लेन टेबल सर्वेक्षण (क्षेत्र में ही साथ-साथ मानचित्र बनाना), थियोडोलाइट सर्वेक्षण (क्षैतिज व ऊर्ध्वाधर कोणों का सूक्ष्म मापन), तलमापी या लेवल द्वारा तलेक्षण, तथा आधुनिक टोटल स्टेशन और GNSS (जैसे GPS) सर्वेक्षण। (ङ) विधि के आधार पर—त्रिभुजन (त्रिभुजों के जाल द्वारा), चंक्रमण या ट्रैवर्स (क्रमागत रेखाओं की दूरी और दिशा मापकर), और विकिरण व प्रतिच्छेदन जैसी विधियाँ, जो अगले टॉपिक में विस्तार से दी गई हैं।",
"त्रुटियाँ और सावधानियाँ: सर्वेक्षण में तीन तरह की अशुद्धियाँ होती हैं—भूल (असावधानी से, जैसे गलत पढ़ना या लिखना), व्यवस्थित त्रुटि (उपकरण या विधि के दोष से, जो हर बार एक ही दिशा में होती है) और आकस्मिक त्रुटि (छोटी और अनियमित, जिसे पूरी तरह हटाया नहीं जा सकता)। इन्हें कम करने के लिए उपकरण की पहले जाँच करें, हर माप तुरंत क्षेत्र-पुस्तिका (फ़ील्ड बुक) में लिखें, महत्वपूर्ण माप दो बार लें और जाँच रेखाओं का प्रयोग करें।",
"प्रैक्टिकल फ़ाइल में: सर्वेक्षण की परिभाषा, उद्देश्य और सिद्धांत लिखें; वर्गीकरण का चार्ट (चित्र 1) तथा ‘पूर्ण से अंश’ का चित्र (चित्र 2) बनाएं; प्रयुक्त उपकरणों के सरल रेखाचित्र दें; और एक पृष्ठ पर क्षेत्र-पुस्तिका का नमूना बनाएं, जिसमें तिथि, स्थान, उपकरण, सर्वेक्षक दल, स्टेशन, मापी गई दूरी, दिशा और टिप्पणी के खाने हों। क्षेत्र में दल बनाकर काम करें, ढलानों और सड़कों पर सुरक्षा का ध्यान रखें और निजी भूमि में अनुमति लेकर ही प्रवेश करें।"
]],
en:['Fundamentals of surveying: objects and classification', [
"Surveying is the art and science of measuring the relative positions of points on the ground (horizontal distance, direction and height) and plotting them on paper at a fixed scale. Measurement in the horizontal plane is usually called surveying, and the measurement of heights in the vertical plane is called levelling. For a geography student, surveying is the bridge between the ground and the map; topographical sheets themselves are ultimately made from surveys.",
"Objects of surveying: (1) to prepare a map or plan of an area showing natural and man-made features in their correct positions; (2) to fix land boundaries and prepare land records (such as village cadastral maps); (3) to collect base data for projects such as roads, railways, canals, dams, bridges and towns; (4) to calculate areas, volumes, slopes and heights; (5) to support geographical field studies of villages, land use, settlements, drainage and landforms; and (6) to provide accurate spatial information for defence, mining, forestry and disaster management.",
"Basic principles: the first principle is to work from the whole to the part (Figure 2). A strong framework of a few widely spaced control points, such as large triangles, is first laid over the whole area, and the smaller parts are then surveyed in detail inside it. Small errors are then confined within the framework instead of adding up. Working the other way, from small parts outwards to a large area, lets errors accumulate until they become large. The second principle is that every new point should be fixed by at least two independent measurements: two distances from known points, a distance and a direction, or two directions. The third principle is checking: take some extra measurements (check lines) in every job so that blunders can be detected.",
"Classification (Figure 1): surveys are grouped on several bases. (a) By the curvature of the Earth: plane surveying, in which the area is small enough for the Earth’s surface to be treated as flat (most practical work in geography is of this kind); and geodetic surveying, in which the area is so large that the Earth’s curvature must be allowed for (the national triangulation network and control points are established this way).",
"(b) By purpose: topographical surveys (to show relief, drainage, settlements and so on), cadastral surveys (field and property boundaries), engineering surveys (construction projects), city surveys, military surveys, mine surveys and geological surveys. (c) By medium or place: land surveys, hydrographic surveys (depths and shores of rivers, lakes or seas), aerial surveys (from air photographs) and satellite-based remote sensing.",
"(d) By instrument: chain and tape surveys (linear distances only), prismatic compass surveys (distances and magnetic bearings), plane table surveys (the map is drawn in the field as the work proceeds), theodolite surveys (precise horizontal and vertical angles), levelling with a level, and modern total station and GNSS (such as GPS) surveys. (e) By method: triangulation (a network of triangles), traversing (measuring the lengths and directions of successive lines), and methods such as radiation and intersection, which are explained in the next topic.",
"Errors and precautions: surveys suffer from three kinds of inaccuracy: blunders (from carelessness, such as misreading or miswriting), systematic errors (from a fault in the instrument or method, always in the same direction) and random errors (small and irregular, which cannot be removed completely). To reduce them, check the instruments beforehand, write every measurement at once in the field book, take important measurements twice, and use check lines.",
"In the practical file: write the definition, objects and principles of surveying; draw the classification chart (Figure 1) and the whole-to-part diagram (Figure 2); give simple sketches of the instruments used; and prepare a specimen field-book page with columns for date, place, instrument, survey party, station, measured distance, direction and remarks. In the field, work in teams, take care on slopes and roads, and enter private land only with permission."
]]},

/* 2 */ {
hi:['प्लेन टेबल सर्वेक्षण: विकिरण, प्रतिच्छेदन, चंक्रमण एवं पृष्ठ-स्थापन', [
"प्लेन टेबल सर्वेक्षण वह विधि है जिसमें क्षेत्र में ही मापन और मानचित्र-निर्माण साथ-साथ होते हैं। इसमें कोण अंकों में नहीं पढ़े जाते, बल्कि सीधे कागज़ पर रेखाओं के रूप में खींच लिए जाते हैं। इसलिए यह छोटे क्षेत्रों, ग्राम मानचित्र, विद्यालय या महाविद्यालय परिसर और भूगोल के क्षेत्र-अध्ययन के लिए बहुत उपयोगी है।",
"उपकरण (चित्र 1): (1) पटल—प्रायः 60 × 45 सेमी या 75 × 60 सेमी का समतल ड्राइंग बोर्ड, जिस पर ड्राइंग शीट पिन से लगाई जाती है; (2) तिपाई (ट्राइपॉड), जिस पर पटल कसा जाता है; (3) दर्शरेखक या एलिडेड—एक पट्टी जिसके दोनों सिरों पर दृष्टि-फलक होते हैं; इसी से वस्तु की ओर निशाना साधकर किनारे के साथ रेखा खींची जाती है; (4) द्रोणी कम्पास (ट्रफ़ कम्पास), जिससे पटल को चुंबकीय उत्तर की ओर स्थापित किया जाता है; (5) स्पिरिट लेवल, पटल को क्षैतिज करने के लिए; (6) U-फ़ोर्क और साहुल, जिनसे कागज़ का बिन्दु धरातल के स्टेशन के ठीक ऊपर लाया जाता है। साथ में फीता, सर्वेक्षण-दंड (रेंजिंग रॉड), तीखी पेंसिल और रबर रखें।",
"पटल स्थापित करना: हर स्टेशन पर तीन कार्य होते हैं—(क) समतलन: स्पिरिट लेवल से पटल को दो दिशाओं में क्षैतिज करना; (ख) केंद्रण: U-फ़ोर्क से कागज़ के बिन्दु को धरातल के स्टेशन के ऊर्ध्वाधर ऊपर लाना; (ग) दिक्-स्थापन (ओरिएंटेशन): पटल को घुमाकर ऐसा रखना कि कागज़ की हर रेखा धरातल की संगत रेखा के समानांतर रहे। दिक्-स्थापन द्रोणी कम्पास से, या अधिक शुद्धता के लिए पश्च-दर्शन (बैक-साइटिंग) से किया जाता है, जिसमें पिछले स्टेशन की ओर खींची रेखा पर एलिडेड रखकर पटल को तब तक घुमाते हैं जब तक पिछला स्टेशन ठीक सीध में न दिखे।",
"विकिरण विधि (चित्र 2): जब एक ही स्टेशन O से सभी बिन्दु दिखाई दें और उनकी दूरी मापी जा सके, तब यह विधि अपनाई जाती है। O पर पटल स्थापित करके कागज़ पर o अंकित करें, एलिडेड को o पर टिकाकर हर बिन्दु A, B, C, D की ओर किरण खींचें, फ़ीते से OA, OB आदि दूरियाँ मापें और उन्हें मापक के अनुसार किरणों पर अंकित करें। अंत में बिन्दुओं को जोड़कर खेत, तालाब या भवन की रूपरेखा बना लें। यह विधि छोटे और खुले क्षेत्र के लिए सरल और शुद्ध है।",
"प्रतिच्छेदन विधि (चित्र 2): जहाँ लक्ष्य तक दूरी मापना कठिन हो—जैसे नदी के पार का पेड़ या पहाड़ी की चोटी—वहाँ दो स्टेशनों A और B के बीच एक आधार रेखा सावधानी से मापी जाती है। A पर पटल स्थापित कर B की ओर रेखा तथा सभी लक्ष्यों की ओर किरणें खींची जाती हैं। फिर पटल को B पर ले जाकर ab रेखा पर पश्च-दर्शन से दिक्-स्थापन करते हैं और उन्हीं लक्ष्यों की ओर फिर किरणें खींचते हैं। दोनों स्टेशनों की किरणें जहाँ कटती हैं, वही लक्ष्य की स्थिति है। किरणें बहुत न्यून या बहुत अधिक कोण पर न कटें; लगभग 30° से 150° के बीच का कटान अच्छा माना जाता है।",
"चंक्रमण या ट्रैवर्स विधि (चित्र 3): इसमें स्टेशनों की शृंखला A, B, C, D… पर क्रम से पटल रखकर हर अगले स्टेशन की ओर किरण खींची जाती है और दूरी मापकर अंकित की जाती है; हर नए स्टेशन पर पिछली रेखा पर पश्च-दर्शन से दिक्-स्थापन होता है। यदि ट्रैवर्स उसी बिन्दु पर लौट आए जहाँ से शुरू हुआ था, तो वह बंद चंक्रमण (Close traverse) है—जैसे झील, खेत या परिसर की परिधि। यदि वह आरंभ बिन्दु पर न लौटे, तो खुला चंक्रमण (Open traverse) है—जैसे सड़क, नदी या रेलमार्ग के साथ-साथ। बंद ट्रैवर्स में अंतिम रेखा प्रायः आरंभ बिन्दु पर ठीक नहीं मिलती; इस अंतर को समापन त्रुटि कहते हैं। त्रुटि छोटी हो तो बोडिच की आलेखी विधि से हर स्टेशन को आरंभ से उसकी कुल दूरी के अनुपात में खिसकाकर ठीक किया जाता है; बड़ी हो तो सर्वेक्षण दोहराना चाहिए।",
"पृष्ठ-स्थापन या रिसेक्शन (चित्र 4): जब पटल किसी ऐसे स्टेशन पर रखा हो जिसकी कागज़ पर स्थिति अज्ञात है, तब पहले से अंकित ज्ञात बिन्दुओं की सहायता से अपनी स्थिति निकालना पृष्ठ-स्थापन कहलाता है। द्वि-बिन्दु समस्या में केवल दो ज्ञात बिन्दु A और B दिखते हैं; इसमें एक सहायक स्टेशन चुनकर पहले सही दिक्-स्थापन प्राप्त किया जाता है और फिर A व B से पीछे की ओर किरणें खींचकर स्थिति निकाली जाती है; यह विधि अधिक श्रमसाध्य है। त्रि-बिन्दु समस्या में तीन ज्ञात बिन्दु A, B, C दिखते हैं। ट्रेसिंग पेपर विधि में पटल पर ट्रेसिंग पेपर रखकर उस पर एक बिन्दु से तीनों की ओर किरणें खींचते हैं, फिर पेपर को सरकाकर ऐसी स्थिति में लाते हैं कि तीनों किरणें कागज़ पर अंकित a, b, c से होकर गुज़रें; किरणों का मूल बिन्दु ही स्टेशन है। प्रयास और भूल (ट्रायल-एंड-एरर) विधि में दिक्-स्थापन थोड़ा गलत होने से तीनों पश्च-किरणें एक बिन्दु पर न मिलकर एक छोटा ‘त्रुटि त्रिभुज’ बनाती हैं; पटल को थोड़ा-थोड़ा घुमाकर इसे तब तक छोटा किया जाता है जब तक यह लगभग एक बिन्दु न बन जाए।",
"गुण-दोष और फ़ाइल: प्लेन टेबल सर्वेक्षण तेज़ है, क्षेत्र में ही मानचित्र बन जाने से कोई लक्षण छूटता नहीं, और इसमें लंबी क्षेत्र-पुस्तिका की आवश्यकता कम होती है। परंतु वर्षा, तेज़ हवा और घने वन में यह कठिन है, उपकरण भारी है और यह बहुत सूक्ष्म कार्यों के लिए उपयुक्त नहीं। फ़ाइल में हर अभ्यास के लिए उद्देश्य, उपकरण, विधि के चरण, मापक, उत्तर दिशा और निष्कर्ष लिखें तथा क्षेत्र में बनाया गया मूल मानचित्र साफ़ करके लगाएं।"
]],
en:['Plane table surveying: radiation, intersection, traversing and resection', [
"Plane table surveying is a method in which measurement and map-making go on together in the field. Angles are not read as numbers; they are drawn straight onto the paper as lines. This makes it very useful for small areas, village maps, school or college campuses and geographical field studies.",
"Equipment (Figure 1): (1) the plane table, a flat drawing board, usually about 60 × 45 cm or 75 × 60 cm, with the drawing sheet pinned on it; (2) a tripod on which the board is fixed; (3) the alidade, a ruler with a sight vane at each end, used to aim at an object and draw a line along its edge; (4) a trough compass, used to set the board to magnetic north; (5) a spirit level, to make the board horizontal; and (6) a U-fork with a plumb bob, used to bring the point on the paper exactly above the station on the ground. Also carry a tape, ranging rods, a sharp pencil and an eraser.",
"Setting up the table: three operations are needed at every station: (a) levelling, making the board horizontal in two directions with the spirit level; (b) centring, bringing the point on the paper vertically above the ground station with the U-fork; and (c) orientation, turning the board so that every line on the paper is parallel to the corresponding line on the ground. Orientation is done with the trough compass or, more accurately, by back-sighting: the alidade is laid along the line drawn towards the previous station and the board is turned until that station is seen exactly in line.",
"Radiation (Figure 2): used when all points can be seen from one station O and their distances can be measured. Set up at O and mark o on the paper, keep the alidade touching o and draw a ray towards each point A, B, C, D, measure OA, OB and so on with the tape, and plot them to scale along the rays. Finally join the points to get the outline of a field, pond or building. It is simple and accurate for small, open areas.",
"Intersection (Figure 2): where distances to targets are hard to measure, such as a tree across a river or a hilltop, a base line between two stations A and B is measured carefully. At A, draw a line towards B and rays towards all targets. Then move to B, orient by back-sighting along ab, and draw rays to the same targets again. Where the rays from the two stations cross is the position of each target. Avoid very acute or very obtuse intersections; crossings between about 30° and 150° are considered good.",
"Traversing (Figure 3): the table is set up in turn at a series of stations A, B, C, D …; at each, a ray is drawn towards the next station and the measured distance is plotted, and each new station is oriented by back-sighting along the previous line. If the traverse returns to its starting point, it is a closed traverse, as around a lake, field or campus. If it does not, it is an open traverse, as along a road, river or railway. In a closed traverse the last line rarely meets the starting point exactly; the gap is the closing error. If it is small, it is adjusted by Bowditch’s graphical method, shifting each station in proportion to its total distance from the start; if it is large, the survey should be repeated.",
"Resection (Figure 4): when the table stands at a station whose position on the paper is unknown, finding that position from points already plotted is called resection. In the two-point problem only two known points, A and B, are visible; an auxiliary station is used first to obtain the correct orientation, and rays are then drawn back from A and B to fix the position. It is laborious. In the three-point problem three known points, A, B and C, are visible. In the tracing-paper method, rays are drawn from one point on a sheet of tracing paper towards the three objects, and the tracing paper is shifted until the three rays pass through a, b and c on the drawing; the origin of the rays is the station. In the trial-and-error method, a slightly wrong orientation makes the three back-rays meet not in one point but in a small triangle of error; the board is turned a little at a time until the triangle shrinks to almost a point.",
"Merits, limits and the file: plane tabling is quick, nothing is missed because the map is made in the field, and a long field book is not needed. But it is difficult in rain, strong wind and dense forest, the equipment is heavy, and it is not suited to very precise work. In the file, record for each exercise the aim, instruments, steps of the method, scale, north direction and conclusion, and attach a clean copy of the map made in the field."
]]},

/* 3 */ {
hi:['भारतीय नमूना नतिमापी द्वारा ऊँचाई एवं गहराई का मापन', [
"नतिमापी (क्लाइनोमीटर) वह उपकरण है जिससे किसी वस्तु के शिखर या तल की ओर का उन्नयन कोण (ऊपर देखने का कोण) या अवनमन कोण (नीचे देखने का कोण) मापा जाता है। भारतीय नमूना नतिमापी (Indian Pattern Clinometer) एक हल्का, सस्ता और सरल उपकरण है, जिसे प्रायः प्लेन टेबल पर रखकर प्रयोग किया जाता है। इससे पेड़, भवन, मीनार या पहाड़ी की ऊँचाई और घाटी या गड्ढे की गहराई ज्ञात की जा सकती है।",
"संरचना (चित्र 1): (1) आधार पट्टिका, जिसकी निचली सतह समतल होती है; (2) आधार पर लगी स्पिरिट लेवल नली, जिससे यंत्र क्षैतिज किया जाता है; (3) एक सिरे पर नेत्र फलक (आई वेन), जिसमें देखने के लिए एक छोटा छिद्र होता है; (4) दूसरे सिरे पर वस्तु फलक (ऑब्जेक्ट वेन), जिस पर अंशांकित मापनी होती है—एक ओर अंश (डिग्री) और दूसरी ओर स्पर्शज्या (tan) के मान। दृष्टि-रेखा मापनी के जिस अंक पर पड़ती है, वही कोण या उसकी स्पर्शज्या है। प्रयोग के बाद दोनों फलक मोड़कर आधार पर बंद कर दिए जाते हैं।",
"मापन की विधि: (1) प्लेन टेबल को ऐसे स्थान पर स्थापित करके क्षैतिज करें जहाँ से वस्तु का शिखर और आधार दोनों दिखाई दें। (2) नतिमापी को पटल पर रखकर स्पिरिट लेवल का बुलबुला बीच में लाएं। (3) नेत्र फलक के छिद्र से देखते हुए वस्तु फलक की मापनी पर वह पाठ्यांक पढ़ें जो वस्तु के शिखर की सीध में आता है; यही उन्नयन कोण (θ) या उसकी स्पर्शज्या (tan θ) है। (4) फ़ीते से यंत्र से वस्तु के आधार तक क्षैतिज दूरी (D) मापें। (5) धरातल से यंत्र या आँख की ऊँचाई (h) मापें। (6) हर पाठ्यांक दो-तीन बार लेकर औसत निकालें।",
"ऊँचाई की गणना (चित्र 2): वस्तु की ऊँचाई H = D × tan θ + h। उदाहरण: एक पेड़ के आधार से 40 मी दूर से उसके शिखर का उन्नयन कोण 30° है और यंत्र धरातल से 1.2 मी ऊँचा है। tan 30° = 0.577, अतः H = 40 × 0.577 + 1.2 = 23.08 + 1.2 ≈ 24.3 मी। यदि मापनी पर सीधे स्पर्शज्या पढ़ी जाए तो त्रिकोणमितीय सारणी की आवश्यकता नहीं पड़ती; जैसे पाठ्यांक 0.45 और D = 60 मी हो तो D × tan θ = 27 मी, और उसमें h जोड़ दें।",
"जब आधार तक न पहुँचा जा सके: यदि वस्तु का आधार नदी, खाई या दीवार के कारण दुर्गम हो, तो वस्तु की ओर एक ही सीधी रेखा में दो स्टेशन लें, जिनके बीच की दूरी d मापी जा सके। निकट वाले स्टेशन से शिखर का उन्नयन कोण θ₁ (बड़ा) और दूर वाले से θ₂ (छोटा) मापें। तब यंत्र-स्तर से शिखर की ऊँचाई x = d ÷ (cot θ₂ − cot θ₁) और कुल ऊँचाई H = x + h होगी। जैसे d = 30 मी, θ₁ = 45° (cot = 1) और θ₂ = 30° (cot = 1.732) हो, तो x = 30 ÷ 0.732 ≈ 41 मी।",
"गहराई का मापन (चित्र 3): किसी ऊँचे स्थान—जैसे पहाड़ी, पुल या भवन की छत—से नीचे घाटी या गड्ढे में स्थित बिन्दु की ओर देखने पर अवनमन कोण मिलता है। यंत्र-स्तर से उस बिन्दु की गहराई = D × tan θ होती है, जहाँ D क्षैतिज दूरी है। प्रेक्षक जिस धरातल पर खड़ा है, उससे गहराई = D × tan θ − h। उदाहरण: D = 80 मी, अवनमन कोण 20° (tan = 0.364) और h = 1.2 मी हो, तो गहराई = 29.12 − 1.2 ≈ 27.9 मी। क्षैतिज दूरी आवश्यकता होने पर मानचित्र से मापक द्वारा भी निकाली जा सकती है।",
"सावधानियाँ: पाठ्यांक लेते समय यंत्र पूर्णतः क्षैतिज हो; दूरी क्षैतिज रूप में मापी जाए, ढलान के साथ नहीं; बहुत छोटे या बहुत बड़े कोणों से बचें, क्योंकि उनमें पढ़ने की छोटी चूक भी ऊँचाई में बड़ा अंतर ला देती है; हवा में यंत्र को स्थिर रखें; और ऊँचे स्थानों या खाई के किनारे सुरक्षित दूरी पर खड़े हों।",
"प्रैक्टिकल फ़ाइल में एक तालिका बनाएं—स्टेशन, वस्तु, क्षैतिज दूरी, कोण, tan θ, यंत्र की ऊँचाई और परिकलित ऊँचाई या गहराई—तथा हर मापन का एक छोटा चित्र दें। कम से कम तीन वस्तुओं (जैसे पेड़, भवन और कोई ढाल) पर अभ्यास करें और अंत में बताएं कि परिणाम में संभावित त्रुटि किन कारणों से आई।"
]],
en:['Measuring height and depth with the Indian Pattern Clinometer', [
"A clinometer is an instrument for measuring the angle of elevation (looking up) or the angle of depression (looking down) towards the top or bottom of an object. The Indian Pattern Clinometer is a light, inexpensive and simple instrument, usually used resting on a plane table. With it one can find the height of a tree, building, tower or hill, and the depth of a valley or pit.",
"Construction (Figure 1): (1) a base plate with a flat underside; (2) a spirit-level tube on the base, used to make the instrument horizontal; (3) an eye vane at one end, with a small peep hole for sighting; and (4) an object vane at the other end, carrying a graduated scale, with degrees on one side and tangent values on the other. The point on the scale where the line of sight falls gives the angle or its tangent. After use, both vanes fold down onto the base.",
"Procedure: (1) set up and level the plane table at a place from which both the top and the base of the object are visible; (2) place the clinometer on the board and bring the bubble to the centre; (3) look through the peep hole and read the scale on the object vane that lines up with the top of the object; this is the angle of elevation (θ) or its tangent (tan θ); (4) measure the horizontal distance (D) from the instrument to the foot of the object with a tape; (5) measure the height of the instrument or eye above the ground (h); and (6) take each reading two or three times and use the mean.",
"Calculating height (Figure 2): height of the object H = D × tan θ + h. Example: from 40 m away from the foot of a tree, the angle of elevation of its top is 30°, and the instrument is 1.2 m above the ground. tan 30° = 0.577, so H = 40 × 0.577 + 1.2 = 23.08 + 1.2 ≈ 24.3 m. If the tangent is read directly from the scale, no trigonometric table is needed: with a reading of 0.45 and D = 60 m, D × tan θ = 27 m, to which h is added.",
"When the foot cannot be reached: if the base of the object is inaccessible because of a river, ditch or wall, take two stations in one straight line towards the object, with a measurable distance d between them. Measure the angle of elevation of the top from the nearer station, θ₁ (larger), and from the farther station, θ₂ (smaller). The height of the top above the instrument is then x = d ÷ (cot θ₂ − cot θ₁), and the total height H = x + h. For example, with d = 30 m, θ₁ = 45° (cot = 1) and θ₂ = 30° (cot = 1.732), x = 30 ÷ 0.732 ≈ 41 m.",
"Measuring depth (Figure 3): looking down from a high place, such as a hill, bridge or roof, to a point in a valley or pit gives an angle of depression. The depth of that point below the instrument = D × tan θ, where D is the horizontal distance. Its depth below the ground on which the observer stands = D × tan θ − h. Example: with D = 80 m, an angle of depression of 20° (tan = 0.364) and h = 1.2 m, depth = 29.12 − 1.2 ≈ 27.9 m. If needed, the horizontal distance can also be measured from a map using its scale.",
"Precautions: keep the instrument perfectly level while reading; measure distances horizontally, not along the slope; avoid very small or very large angles, where a small misreading makes a large difference in height; hold the instrument steady in wind; and stand at a safe distance from edges of heights and ditches.",
"In the practical file, make a table with columns for station, object, horizontal distance, angle, tan θ, instrument height and calculated height or depth, and add a small sketch for each measurement. Practise on at least three objects (for example a tree, a building and a slope) and end by explaining the likely sources of error in your results."
]]},

/* 4 */ {
hi:['भारतीय मौसम मानचित्र: मौसम रिपोर्ट की व्याख्या एवं तैयारी', [
"भारत मौसम विज्ञान विभाग (India Meteorological Department, IMD), जिसकी स्थापना 1875 में हुई, देश भर की वेधशालाओं से एक ही निश्चित समय पर मौसम के प्रेक्षण एकत्र करता है। इन प्रेक्षणों को मानचित्र पर अंकित करने से जो मानचित्र बनता है उसे मौसम मानचित्र या सिनॉप्टिक चार्ट कहते हैं, क्योंकि यह एक क्षण पर पूरे क्षेत्र के मौसम का सम्मिलित दृश्य देता है। विभाग की दैनिक मौसम रिपोर्ट में मुख्य धरातलीय मानचित्र प्रायः प्रातः 08:30 भारतीय मानक समय (03:00 UTC) के प्रेक्षणों पर आधारित होता है; साथ में वर्षा और तापमान के मानचित्र तथा लिखित सारांश भी दिया जाता है।",
"मौसम मानचित्र पर क्या होता है: (1) समदाब रेखाएँ—समान वायुदाब (हेक्टोपास्कल या मिलिबार) वाले स्थानों को मिलाने वाली रेखाएँ, जो प्रायः 2 hPa के अंतर पर खींची जाती हैं; (2) उच्च दाब (H) और निम्न दाब (L) के केंद्र, अवदाब, चक्रवात, द्रोणी (ट्रफ़) और मानसून द्रोणी; (3) पवन की दिशा और गति; (4) आकाश में मेघों की मात्रा, जो ओक्टा (आकाश के आठवें भाग) में बताई जाती है; (5) वर्षा, कोहरा, धुंध, तड़ित-झंझा जैसी वर्तमान मौसम दशाएँ; (6) अधिकतम और न्यूनतम तापमान तथा सामान्य से उनका विचलन; और (7) पिछले 24 घंटों की वर्षा।",
"स्टेशन मॉडल (चित्र 1): हर वेधशाला का मौसम उसके स्थान पर बने एक छोटे वृत्त के चारों ओर संकेतों से लिखा जाता है। वृत्त का भरा भाग मेघाच्छादन बताता है। वृत्त से निकली रेखा (पवन-दंड) उस दिशा की ओर होती है जिधर से पवन आ रही है, और उसके सिरे पर लगे पंख गति बताते हैं—आधा पंख 5 नॉट, पूरा पंख 10 नॉट और त्रिकोणीय झंडा 50 नॉट। सामान्य रूप में वृत्त के ऊपर बाएँ तापमान, नीचे बाएँ ओसांक, ऊपर दाएँ वायुदाब और बाईं ओर वर्तमान मौसम का चिह्न लिखा जाता है, जैसे वर्षा के लिए बिन्दु और कोहरे के लिए तीन क्षैतिज रेखाएँ।",
"व्याख्या के चरण: (1) तिथि और समय से ऋतु पहचानें। (2) समदाब रेखाओं से वायुदाब का वितरण देखें—उच्च और निम्न दाब कहाँ हैं और दाब किस दिशा में घटता है; रेखाएँ पास-पास हों तो दाब-प्रवणता और पवन की गति अधिक होगी। (3) पवन की दिशा देखें; बाइस-बैलट नियम के अनुसार उत्तरी गोलार्ध में पवन की ओर पीठ करके खड़े होने पर निम्न दाब बाईं ओर होता है। (4) मेघाच्छादन और वर्षा के क्षेत्र तथा मात्रा लिखें। (5) तापमान और सामान्य से उसका विचलन बताएं। (6) विशेष तंत्र—अवदाब, चक्रवात, पश्चिमी विक्षोभ, मानसून की सक्रियता—पहचानें। (7) अंत में इन सबके आधार पर अगले 24 घंटों के संभावित मौसम पर एक-दो वाक्य लिखें।",
"जुलाई का मानचित्र (चित्र 2): ग्रीष्म मानसून में उत्तर-पश्चिम भारत और पाकिस्तान पर निम्न दाब (लगभग 994–998 hPa) रहता है और मानसून द्रोणी वहाँ से बंगाल की खाड़ी की ओर फैली रहती है। दाब दक्षिण की ओर बढ़ता है, इसलिए अरब सागर और बंगाल की खाड़ी से दक्षिण-पश्चिमी पवनें आती हैं, जो गंगा के मैदान में पूर्वी या दक्षिण-पूर्वी हो जाती हैं। पश्चिमी घाट, पूर्वोत्तर भारत और हिमालय की तलहटी में भारी वर्षा होती है, जबकि राजस्थान में वर्षा कम रहती है।",
"जनवरी का मानचित्र (चित्र 3): शीत ऋतु में उत्तर-पश्चिम भारत पर उच्च दाब (लगभग 1018–1020 hPa) रहता है और दक्षिण की ओर दाब घटता है। पवनें हल्की, उत्तर-पश्चिमी से उत्तर-पूर्वी होती हैं, आकाश प्रायः साफ़ रहता है और रातें ठंडी होती हैं। पश्चिम की ओर से आने वाले पश्चिमी विक्षोभ उत्तर-पश्चिम भारत में बादल, वर्षा और पहाड़ों पर हिमपात लाते हैं; उनके बाद शीत लहर और कोहरा बढ़ सकता है।",
"मौसम रिपोर्ट तैयार करना (प्रैक्टिकल): (1) भारत के रेखा-मानचित्र पर दिए गए स्टेशनों का वायुदाब, तापमान, पवन, मेघ और वर्षा स्टेशन-मॉडल के रूप में अंकित करें। (2) वायुदाब मानों के बीच अंतर्वेशन करके 2 hPa के अंतर पर समदाब रेखाएँ खींचें; रेखाएँ चिकनी हों, आपस में न कटें और उन पर मान लिखा हो। (3) सबसे कम और सबसे अधिक दाब के केंद्रों पर L और H लिखें और द्रोणी को टूटी रेखा से दिखाएं। (4) पवन-तीर बनाएं और वर्षा वाले क्षेत्रों को छायांकित करें। (5) फिर निर्धारित ढाँचे में रिपोर्ट लिखें: शीर्षक, तिथि-समय, वायुदाब, पवन, आकाश, वर्षा, तापमान, विशेष तंत्र और संभावित मौसम।",
"सावधानी: अभ्यास के लिए शिक्षक द्वारा दिए गए या विभाग द्वारा प्रकाशित वास्तविक मानचित्र का ही प्रयोग करें और रिपोर्ट में उसका स्रोत व तिथि लिखें। इस नोट के मानचित्र केवल सांकेतिक हैं; वे किसी विशेष दिन के वास्तविक मौसम को नहीं दर्शाते, और उनमें दाब के मान केवल समझाने के लिए दिए गए हैं।"
]],
en:['Indian weather maps: interpretation and preparation of a weather report', [
"The India Meteorological Department (IMD), founded in 1875, collects weather observations from stations across the country at the same fixed times. A map on which these observations are plotted is called a weather map or synoptic chart, because it gives a combined view of the weather over the whole region at one moment. In the department’s daily weather report, the main surface chart is usually based on the 08:30 IST (03:00 UTC) observations, and it is accompanied by rainfall and temperature maps and a written summary.",
"What a weather map shows: (1) isobars, lines joining places of equal air pressure (in hectopascals or millibars), usually drawn at 2 hPa intervals; (2) centres of high (H) and low (L) pressure, depressions, cyclones, troughs and the monsoon trough; (3) wind direction and speed; (4) the amount of cloud, given in oktas (eighths of the sky); (5) present weather such as rain, fog, haze and thunderstorms; (6) maximum and minimum temperatures and their departure from normal; and (7) rainfall in the past 24 hours.",
"The station model (Figure 1): the weather at each station is written with symbols around a small circle at its location. The filled part of the circle shows cloud cover. A line (wind shaft) drawn from the circle points towards the direction from which the wind is blowing, and the barbs at its end show speed: a half barb is 5 knots, a full barb 10 knots and a triangular pennant 50 knots. In the usual layout, temperature is written at the upper left, dew point at the lower left, pressure at the upper right and the present-weather symbol on the left, such as dots for rain and three horizontal lines for fog.",
"Steps of interpretation: (1) identify the season from the date and time; (2) study the pressure pattern from the isobars: where the highs and lows are and in which direction pressure falls; closely spaced isobars mean a steep pressure gradient and strong winds; (3) note wind directions; by Buys Ballot’s law, in the northern hemisphere, if you stand with your back to the wind, low pressure is on your left; (4) describe cloud cover and the areas and amounts of rain; (5) state temperatures and their departure from normal; (6) identify special systems such as depressions, cyclones, western disturbances and the strength of the monsoon; and (7) end with one or two sentences on the likely weather in the next 24 hours.",
"A July map (Figure 2): in the summer monsoon, low pressure (about 994–998 hPa) lies over north-west India and Pakistan, and the monsoon trough extends from there towards the Bay of Bengal. Pressure rises southwards, so south-westerly winds blow in from the Arabian Sea and the Bay of Bengal, turning easterly or south-easterly over the Ganga plain. Heavy rain falls on the Western Ghats, north-east India and the Himalayan foothills, while Rajasthan gets little.",
"A January map (Figure 3): in winter, high pressure (about 1018–1020 hPa) lies over north-west India, and pressure falls southwards. Winds are light, north-westerly to north-easterly, skies are mostly clear and nights are cold. Western disturbances arriving from the west bring cloud and rain to north-west India and snow to the mountains; cold waves and fog may follow them.",
"Preparing a weather report (practical): (1) plot the pressure, temperature, wind, cloud and rainfall of the given stations on an outline map of India as station models; (2) interpolate between pressure values and draw isobars at 2 hPa intervals; they should be smooth, must not cross, and must carry their values; (3) mark L and H at the lowest and highest pressure centres and show troughs with broken lines; (4) draw wind arrows and shade the rainfall areas; and (5) write the report in the prescribed format: heading, date and time, pressure, winds, sky, rainfall, temperature, special systems and likely weather.",
"Caution: for practice, use actual maps given by your teacher or published by the department, and write their source and date in the report. The maps in this note are only schematic; they do not show the actual weather of any particular day, and their pressure values are given only for explanation."
]]},

/* 5 */ {
hi:['जलवायु आँकड़ों का निरूपण: क्लाइमेटोग्राफ, क्लाइमोग्राफ एवं हीदरग्राफ', [
"जलवायु आँकड़े—विशेषकर मासिक औसत तापमान, वर्षा और आर्द्रता—तालिका में पढ़ने में कठिन होते हैं। आलेखों के माध्यम से उन्हें एक नज़र में समझा जा सकता है और दो स्थानों की जलवायु की तुलना की जा सकती है। इस प्रैक्टिकल में तीन आलेख बनाए जाते हैं। उदाहरण के लिए एक काल्पनिक मानसूनी स्टेशन के आँकड़े लिए गए हैं: जनवरी से दिसंबर तक मासिक औसत तापमान (°C) क्रमशः 14, 17, 23, 29, 33, 33, 30, 29, 29, 26, 20, 15 और मासिक वर्षा (मिमी) 20, 18, 12, 6, 12, 90, 250, 260, 140, 30, 5, 8।",
"क्लाइमेटोग्राफ (चित्र 1): इसमें एक ही आलेख पर मासिक वर्षा दंडों (बार) से और मासिक तापमान वक्र रेखा से दिखाया जाता है। क्षैतिज अक्ष पर बारह महीने बराबर अंतर पर रखें; बाएँ ऊर्ध्वाधर अक्ष पर वर्षा (मिमी) और दाएँ अक्ष पर तापमान (°C) का मापक बनाएं। हर महीने के लिए वर्षा का दंड खड़ा करें और उसी महीने के मध्य में तापमान का बिन्दु अंकित करके सभी बिन्दुओं को चिकनी रेखा से जोड़ें। नीचे वार्षिक वर्षा और वार्षिक औसत तापमान लिखें; उदाहरण में वार्षिक वर्षा 851 मिमी, औसत तापमान लगभग 24.8°C और वार्षिक तापांतर 19°C है। ध्यान दें कि कुछ पुस्तकों में ‘क्लाइमेटोग्राफ’ शब्द अन्य प्रकार के जलवायु आलेखों के लिए भी प्रयुक्त हुआ है; अपने शिक्षक द्वारा बताई गई परिभाषा का पालन करें।",
"हीदरग्राफ (चित्र 2): यह आलेख भूगोलवेत्ता ग्रिफ़िथ टेलर से जुड़ा है और बारह महीनों के तापमान तथा वर्षा के संबंध को एक बहुभुज के रूप में दिखाता है। क्षैतिज अक्ष पर मासिक वर्षा और ऊर्ध्वाधर अक्ष पर मासिक औसत तापमान लें। हर महीने के लिए एक बिन्दु अंकित करें, उस पर महीने का अंक लिखें, और जनवरी से दिसंबर तक बिन्दुओं को क्रम से जोड़कर दिसंबर को फिर जनवरी से मिला दें। बहुभुज की आकृति जलवायु का प्रकार बताती है: मानसूनी जलवायु में गर्म महीनों में वर्षा अधिक होने से बहुभुज ऊपर-दाईं ओर फैलता है; भूमध्यसागरीय जलवायु में वर्षा ठंडे महीनों में होने से आकृति उलटी दिशा में झुकती है; और विषुवतीय जलवायु में तापमान लगभग स्थिर रहने से बहुभुज एक संकरी क्षैतिज पट्टी जैसा बनता है।",
"क्लाइमोग्राफ (चित्र 3): ग्रिफ़िथ टेलर ने इसे मनुष्य के लिए जलवायु की सुखदता या असुखदता दिखाने के लिए विकसित किया। इसमें ऊर्ध्वाधर अक्ष पर मासिक औसत आर्द्र-बल्ब तापमान और क्षैतिज अक्ष पर मासिक औसत सापेक्ष आर्द्रता ली जाती है (टेलर ने मूल आलेख में तापमान फ़ारेनहाइट में लिया था)। उदाहरण के स्टेशन के लिए आर्द्र-बल्ब तापमान (°C) 11, 13, 16, 19, 23, 27, 28, 28, 27, 22, 16, 12 और सापेक्ष आर्द्रता (%) 70, 62, 45, 32, 35, 58, 82, 85, 78, 62, 62, 70 मानी गई है। बारह बिन्दुओं को क्रम से जोड़कर बहुभुज बनाया जाता है।",
"क्लाइमोग्राफ की व्याख्या: आलेख के चार भागों को सांकेतिक रूप से चार अनुभूतियों में बाँटा जाता है—गर्म और शुष्क (Scorching, झुलसाने वाली), गर्म और आर्द्र (Muggy, उमस भरी), ठंडी और शुष्क (Keen, तीखी ठंड) तथा ठंडी और आर्द्र (Raw, नम ठंड)। बहुभुज जिस भाग में अधिक महीनों तक रहता है, वही उस स्थान की प्रमुख अनुभूति है। उदाहरण के स्टेशन में अप्रैल से जून झुलसाने वाले, जुलाई से सितंबर उमस भरे और दिसंबर-जनवरी नम ठंड वाले हैं। चित्र में भागों की सीमाएँ केवल समझाने के लिए खींची गई हैं।",
"तुलना और व्याख्या: तीनों आलेख एक ही मापक पर दो या अधिक स्टेशनों के लिए बनाकर तुलना करें, जैसे एक मैदानी, एक पर्वतीय और एक तटीय स्टेशन। व्याख्या में सबसे गर्म और सबसे ठंडा महीना, वार्षिक तापांतर, वर्षा का मौसम और उसकी मात्रा, शुष्क महीने, और इन आधारों पर जलवायु का प्रकार लिखें।",
"सावधानियाँ: अक्षों पर नाम और इकाई लिखें; मापक ऐसा चुनें कि आलेख शीट के अधिकांश भाग में फैले; बिन्दु साफ़ और छोटे रखें; बहुभुज के बिन्दुओं पर महीनों के अंक लिखें; और आँकड़ों का स्रोत—स्टेशन का नाम और अवधि—अवश्य दें। इस नोट के आँकड़े काल्पनिक हैं और केवल विधि समझाने के लिए दिए गए हैं; प्रैक्टिकल में वास्तविक स्टेशनों के प्रकाशित औसत आँकड़ों का प्रयोग करें।"
]],
en:['Representing climatic data: climatograph, climograph and hythergraph', [
"Climatic data, especially monthly mean temperature, rainfall and humidity, are hard to read in a table. Graphs make them clear at a glance and allow the climates of two places to be compared. Three graphs are drawn in this practical. As an example, data for an imaginary monsoon station are used: monthly mean temperatures (°C) from January to December of 14, 17, 23, 29, 33, 33, 30, 29, 29, 26, 20, 15, and monthly rainfall (mm) of 20, 18, 12, 6, 12, 90, 250, 260, 140, 30, 5, 8.",
"Climatograph (Figure 1): monthly rainfall is shown as bars and monthly temperature as a curve on the same graph. Place the twelve months at equal intervals on the horizontal axis; draw a rainfall scale (mm) on the left vertical axis and a temperature scale (°C) on the right. Raise a rainfall bar for each month, plot the temperature point at the middle of the same month, and join the points with a smooth line. Write the annual rainfall and the annual mean temperature below; in the example, annual rainfall is 851 mm, the mean temperature about 24.8 °C and the annual range 19 °C. Note that some books use the term climatograph for other kinds of climatic graphs as well; follow the definition given by your teacher.",
"Hythergraph (Figure 2): this graph is associated with the geographer Griffith Taylor and shows the relation between temperature and rainfall over the twelve months as a polygon. Take monthly rainfall on the horizontal axis and monthly mean temperature on the vertical axis. Plot one point for each month, label it with the month number, join the points in order from January to December, and close the figure by joining December back to January. The shape of the polygon reveals the climate type: in a monsoon climate, more rain in the warm months stretches the polygon towards the upper right; in a Mediterranean climate, rain in the cool months tilts it the opposite way; and in an equatorial climate, nearly constant temperatures make it a narrow horizontal band.",
"Climograph (Figure 3): Griffith Taylor developed it to show how pleasant or unpleasant a climate is for people. Monthly mean wet-bulb temperature is taken on the vertical axis and monthly mean relative humidity on the horizontal axis (Taylor’s original graph used degrees Fahrenheit). For the example station, wet-bulb temperatures (°C) are taken as 11, 13, 16, 19, 23, 27, 28, 28, 27, 22, 16, 12 and relative humidity (%) as 70, 62, 45, 32, 35, 58, 82, 85, 78, 62, 62, 70. The twelve points are joined in order to form a polygon.",
"Reading the climograph: the four parts of the graph are labelled, as a guide, with four sensations: hot and dry (scorching), hot and humid (muggy), cold and dry (keen) and cold and humid (raw). The part in which the polygon stays for most months indicates the dominant sensation of the place. At the example station, April to June are scorching, July to September muggy, and December and January raw. The boundaries between the parts in the figure are drawn only for explanation.",
"Comparison and interpretation: draw all three graphs to the same scale for two or more stations and compare them, for example a plains station, a hill station and a coastal station. In the interpretation, state the hottest and coldest months, the annual range of temperature, the rainy season and its amount, the dry months, and on this basis the type of climate.",
"Precautions: label the axes with names and units; choose a scale that makes the graph fill most of the sheet; keep points small and neat; write the month numbers at the points of the polygon; and always give the source of the data, that is, the station name and period. The data in this note are imaginary and are given only to explain the method; in the practical, use published averages for real stations."
]]}
];

/* ---------------- चित्र | Figures ---------------- */
function badge(cx, cy, n){ return c(cx, cy, 10, 'fl c4') + x(cx, cy + 5, String(n), 'b'); }
var MON = {m1:'जन|Jan', m2:'फ़र|Feb', m3:'मार|Mar', m4:'अप्रै|Apr', m5:'मई|May', m6:'जून|Jun', m7:'जुल|Jul', m8:'अग|Aug', m9:'सित|Sep', m10:'अक्टू|Oct', m11:'नव|Nov', m12:'दिस|Dec'};
function merge(o1, o2){ var o = {}, k; for (k in o1) o[k] = o1[k]; for (k in o2) o[k] = o2[k]; return o; }
/* भारत का सांकेतिक मानचित्र (मौसम मानचित्रों के लिए) */
function PJ(lon, lat){ return [((lon - 66) * 15 + 10).toFixed(1), ((37.5 - lat) * 15.8 + 10).toFixed(1)]; }
function sm(pts){
  var q = pts.map(function(z){ return PJ(z[0], z[1]); }), d = 'M' + q[0].join(' ');
  for (var i = 1; i < q.length - 1; i++) d += 'Q' + q[i].join(' ') + ' ' + ((+q[i][0] + +q[i + 1][0]) / 2).toFixed(1) + ' ' + ((+q[i][1] + +q[i + 1][1]) / 2).toFixed(1);
  return d + 'L' + q[q.length - 1].join(' ');
}
function india(){ var o = B.mapOutline; return o && o.length ? p('M' + o.map(function(z){ return PJ(z[0], z[1]).join(' '); }).join('L') + 'Z', 'fl lt c3') : ''; }
function isobar(pts, val){ var z = PJ(pts[pts.length - 1][0], pts[pts.length - 1][1]); return p(sm(pts), 'sk c7', 'stroke-width:1.8') + x(+z[0] + 5, +z[1] + 4, String(val), 'l s'); }
function wind(f, to){ var A = PJ(f[0], f[1]), Z = PJ(to[0], to[1]); return K.ac('M' + A.join(' ') + 'L' + Z.join(' '), 'm2'); }
function rain(list){ return list.map(function(z){ var q = PJ(z[0], z[1]); return c(q[0], q[1], 3.2, 'fl dk c1'); }).join(''); }
function mapLegend(y){
  return p('M20 ' + y + ' L60 ' + y, 'sk c7', 'stroke-width:1.8') + t(68, y + 5, 'lg1', 'l s') +
    K.ac('M250 ' + y + ' L290 ' + y, 'm2') + t(298, y + 5, 'lg2', 'l s') +
    c(30, y + 26, 3.2, 'fl dk c1') + c(40, y + 26, 3.2, 'fl dk c1') + t(68, y + 31, 'lg3', 'l s') +
    x(262, y + 32, 'L', 'h cc c8') + x(282, y + 32, 'H', 'h cc c1') + t(298, y + 31, 'lg4', 'l s');
}
var LG = {lg1:'समदाब रेखा (hPa)|Isobar (hPa)', lg2:'पवन की दिशा|Wind direction', lg3:'वर्षा / हिमपात|Rain / snow', lg4:'निम्न दाब · उच्च दाब|Low · High'};

var G = P.figs = [];

/* 1. सर्वेक्षण के मूल तत्व */
G[0] = [
F('चित्र 1. सर्वेक्षण का वर्गीकरण|Figure 1. Classification of surveys', 680, 290, [
  r(230, 8, 220, 34, 'fl c4', 8), t(340, 31, 'root', 'b'),
  l(340, 42, 340, 58), l(90, 58, 590, 58), l(90, 58, 90, 70), l(255, 58, 255, 70), l(425, 58, 425, 70), l(590, 58, 590, 70),
  r(12, 70, 156, 36, 'fl lt c1', 6), t(90, 93, 'h1', 'b'), r(177, 70, 156, 36, 'fl lt c3', 6), t(255, 93, 'h2', 'b'),
  r(347, 70, 156, 36, 'fl lt c7', 6), t(425, 93, 'h3', 'b'), r(512, 70, 156, 36, 'fl lt c2', 6), t(590, 93, 'h4', 'b'),
  t(90, 130, 'a1', 's'), t(90, 152, 'a2', 's'),
  t(255, 130, 'b1', 's'), t(255, 152, 'b2', 's'), t(255, 174, 'b3', 's'), t(255, 196, 'b4', 's'), t(255, 218, 'b5', 's'), t(255, 240, 'b6', 's'), t(255, 262, 'b7', 's'),
  t(425, 130, 'c1', 's'), t(425, 152, 'c2', 's'), t(425, 174, 'c3', 's'), t(425, 196, 'c4', 's'),
  t(590, 130, 'd1', 's'), t(590, 152, 'd2', 's'), t(590, 174, 'd3', 's'), t(590, 196, 'd4', 's'), t(590, 218, 'd5', 's'), t(590, 240, 'd6', 's'), t(590, 262, 'd7', 's')
], {root:'सर्वेक्षण का वर्गीकरण|Classification of surveys', h1:'वक्रता के आधार पर|By curvature', h2:'उद्देश्य के आधार पर|By purpose',
  h3:'माध्यम के आधार पर|By medium', h4:'उपकरण के आधार पर|By instrument',
  a1:'समतल सर्वेक्षण|Plane survey', a2:'भूगणितीय सर्वेक्षण|Geodetic survey',
  b1:'स्थलाकृतिक|Topographical', b2:'भू-संपत्ति (कैडस्ट्रल)|Cadastral', b3:'इंजीनियरिंग|Engineering', b4:'नगर|City', b5:'सैन्य|Military', b6:'खनन|Mining', b7:'भूवैज्ञानिक|Geological',
  c1:'भू-सर्वेक्षण|Land survey', c2:'जल-सर्वेक्षण|Hydrographic', c3:'हवाई सर्वेक्षण|Aerial survey', c4:'उपग्रह / सुदूर संवेदन|Satellite / remote sensing',
  d1:'जरीब व फीता|Chain and tape', d2:'प्रिज़्मीय कम्पास|Prismatic compass', d3:'प्लेन टेबल|Plane table', d4:'थियोडोलाइट|Theodolite', d5:'तलमापी (लेवल)|Level', d6:'टोटल स्टेशन|Total station', d7:'GNSS (GPS)|GNSS (GPS)'}),
F('चित्र 2. पूर्ण से अंश की ओर|Figure 2. Working from the whole to the part', 660, 285, [
  p('M60 250 L250 40 L440 250 Z', 'k', 'stroke-width:3.4'),
  p('M155 145 L345 145 L250 250 Z', 'k', 'stroke-width:2'),
  p('M107.5 197.5 L202.5 197.5 L155 250 Z', 't'),
  [[60,250],[250,40],[440,250]].map(function(q){ return c(q[0], q[1], 5, 'fl dk c8'); }).join(''),
  [[155,145],[345,145],[250,250]].map(function(q){ return c(q[0], q[1], 4, 'fl dk c1'); }).join(''),
  [[107.5,197.5],[202.5,197.5],[155,250]].map(function(q){ return c(q[0], q[1], 3, 'dt'); }).join(''),
  p('M470 70 L510 70', 'k', 'stroke-width:3.4'), t(520, 75, 'k1', 'l s'),
  p('M470 110 L510 110', 'k', 'stroke-width:2'), t(520, 115, 'k2', 'l s'),
  l(470, 150, 510, 150, 't'), t(520, 155, 'k3', 'l s'),
  t(470, 200, 'n1', 'l s'), t(470, 224, 'n2', 'l s'), t(470, 248, 'n3', 'l s'),
  t(250, 275, 'cap', 's')
], {k1:'मुख्य नियंत्रण ढाँचा|Main control frame', k2:'द्वितीयक विभाजन|Secondary division', k3:'विस्तृत सर्वेक्षण|Detailed survey',
  n1:'त्रुटियाँ ढाँचे के भीतर|Errors stay within', n2:'सीमित रहती हैं, जुड़कर|the frame instead of', n3:'बढ़ती नहीं।|adding up.',
  cap:'पहले बड़ा ढाँचा, फिर छोटे भाग|First the large frame, then the smaller parts'})
];

/* 2. प्लेन टेबल */
G[1] = [
F('चित्र 1. प्लेन टेबल के उपकरण|Figure 1. Plane table equipment', 660, 300, [
  l(210, 152, 150, 280), l(210, 152, 215, 288), l(210, 152, 285, 276),
  p('M60 110 L300 90 L360 140 L120 160 Z', 'fl lt c4'),
  l(130, 135, 290, 110, 'k'), r(126, 112, 6, 24, 'bx'), r(286, 88, 6, 24, 'bx'), l(129, 116, 129, 132, 't'), l(289, 92, 289, 108, 't'),
  r(236, 128, 44, 9, 'fl c7'), r(92, 124, 30, 8, 'fl c3', 3), c(107, 128, 2.5, 'fl dk c1'),
  l(80, 150, 132, 150), l(80, 150, 80, 192), l(80, 192, 132, 192), l(132, 192, 132, 240, 't'), p('M126 240 L138 240 L132 254 Z', 'fl dk c0'), x(132, 272, '×', 'b'),
  badge(338, 104, 1), badge(262, 262, 2), badge(210, 92, 3), badge(258, 160, 4), badge(76, 104, 5), badge(60, 172, 6),
  badge(430, 40, 1), t(448, 45, 'e1', 'l'), badge(430, 78, 2), t(448, 83, 'e2', 'l'), badge(430, 116, 3), t(448, 121, 'e3', 'l'),
  badge(430, 154, 4), t(448, 159, 'e4', 'l'), badge(430, 192, 5), t(448, 197, 'e5', 'l'), badge(430, 230, 6), t(448, 235, 'e6', 'l')
], {e1:'पटल (ड्राइंग बोर्ड)|Plane table (board)', e2:'तिपाई|Tripod', e3:'दर्शरेखक (एलिडेड)|Alidade', e4:'द्रोणी कम्पास|Trough compass',
  e5:'स्पिरिट लेवल|Spirit level', e6:'U-फ़ोर्क व साहुल|U-fork and plumb bob'},
  'सांकेतिक रेखाचित्र; × = धरातल पर स्टेशन, जिसके ठीक ऊपर साहुल लटकता है।|Schematic sketch; × = the ground station, with the plumb bob directly above it.'),
F('चित्र 2. विकिरण और प्रतिच्छेदन विधि|Figure 2. Radiation and intersection', 660, 300, [
  [[60,70],[250,60],[290,210],[90,250]].map(function(q){ return l(160, 160, q[0], q[1], 't d') + c(q[0], q[1], 4, 'dt'); }).join(''),
  p('M60 70 L250 60 L290 210 L90 250 Z', 'sk c3'), c(160, 160, 6, 'fl c4'),
  x(150, 182, 'O', 'b'), x(48, 64, 'A', 'b'), x(262, 54, 'B', 'b'), x(302, 220, 'C', 'b'), x(78, 262, 'D', 'b'),
  t(170, 290, 'r1', 'b'),
  l(420, 240, 600, 240, 'k', 'stroke-width:3'), c(420, 240, 5, 'fl dk c8'), c(600, 240, 5, 'fl dk c8'),
  l(420, 240, 470, 80, 't'), l(420, 240, 570, 110, 't'), l(600, 240, 470, 80, 't'), l(600, 240, 570, 110, 't'),
  c(470, 80, 5, 'fl dk c1'), c(570, 110, 5, 'fl dk c1'), x(470, 68, 'P', 'b'), x(584, 104, 'Q', 'b'),
  x(410, 258, 'A', 'b'), x(612, 258, 'B', 'b'), t(510, 262, 'base', 's'), t(510, 290, 'r2', 'b')
], {r1:'विकिरण: एक स्टेशन O से किरणें + दूरियाँ|Radiation: rays and distances from O', r2:'प्रतिच्छेदन: दो स्टेशनों से किरणें|Intersection: rays from two stations',
  base:'मापी गई आधार रेखा|Measured base line'},
  'विकिरण में हर बिन्दु की दूरी मापी जाती है; प्रतिच्छेदन में केवल आधार रेखा AB मापी जाती है।|In radiation every distance is measured; in intersection only the base line AB is measured.'),
F('चित्र 3. बंद और खुला चंक्रमण|Figure 3. Closed and open traverse', 660, 300, [
  K.ac('M60 200 L120 70', 'm7'), K.ac('M120 70 L260 60', 'm7'), K.ac('M260 60 L300 190', 'm7'), K.ac('M300 190 L200 260', 'm7'), K.ac('M200 260 L72 214', 'm7'),
  c(60, 200, 5, 'fl dk c8'), c(72, 214, 4, 'fl c4'),
  x(46, 196, 'A', 'b'), x(116, 58, 'B', 'b'), x(272, 52, 'C', 'b'), x(314, 196, 'D', 'b'), x(204, 280, 'E', 'b'), x(84, 232, 'A′', 'b'),
  t(60, 262, 'ce', 'l s'), t(180, 25, 'h1', 'b'),
  K.ac('M380 250 L440 160', 'm2'), K.ac('M440 160 L540 175', 'm2'), K.ac('M540 175 L620 80', 'm2'),
  [[380,250],[440,160],[540,175],[620,80]].map(function(q){ return c(q[0], q[1], 4, 'dt'); }).join(''),
  p('M370 262 C430 180 460 150 545 165 S600 100 640 70', 't d'),
  x(372, 272, '1', 'b'), x(430, 152, '2', 'b'), x(548, 196, '3', 'b'), x(632, 72, '4', 'b'),
  t(510, 25, 'h2', 'b'), t(510, 290, 'rd', 's')
], {h1:'बंद चंक्रमण|Closed traverse', h2:'खुला चंक्रमण|Open traverse', ce:'A–A′ = समापन त्रुटि|A–A′ = closing error',
  rd:'टूटी रेखा: सड़क, जिसके साथ ट्रैवर्स चलता है|Broken line: the road followed by the traverse'},
  'बंद ट्रैवर्स आरंभ बिन्दु पर लौटता है; खुला ट्रैवर्स नहीं लौटता।|A closed traverse returns to its start; an open traverse does not.'),
F('चित्र 4. त्रि-बिन्दु पृष्ठ-स्थापन: त्रुटि त्रिभुज|Figure 4. Three-point resection: triangle of error', 660, 280, [
  r(30, 25, 330, 230, 't'),
  l(80, 70, 230, 165, 't'), l(320, 60, 170, 165, 't'), l(220, 230, 205, 105, 't'),
  c(80, 70, 5, 'fl dk c1'), c(320, 60, 5, 'fl dk c1'), c(220, 230, 5, 'fl dk c1'),
  x(68, 64, 'a', 'b'), x(334, 56, 'b', 'b'), x(234, 244, 'c', 'b'),
  p('M198.5 145 L210.7 153.4 L208.9 137.8 Z', 'fl dk c8'), t(236, 150, 'tri', 'l s'),
  t(390, 50, 's0', 'l b'), t(390, 80, 's1', 'l s'), t(390, 102, 's2', 'l s'), t(390, 124, 's3', 'l s'), t(390, 146, 's4', 'l s'),
  t(390, 168, 's5', 'l s'), t(390, 190, 's6', 'l s'), t(390, 212, 's7', 'l s')
], {tri:'त्रुटि त्रिभुज|Triangle of error', s0:'प्रयास और भूल विधि|Trial-and-error method',
  s1:'1. पटल को अनुमान से दिक्-स्थापित करें|1. Orient the table by estimate', s2:'2. a, b, c से A, B, C की ओर|2. Sight A, B, C through', s3:'   पश्च-किरणें खींचें|   a, b, c; draw back-rays',
  s4:'3. किरणें एक बिन्दु पर न मिलें तो|3. If the rays do not meet,', s5:'   त्रुटि त्रिभुज बनता है|   a triangle of error forms',
  s6:'4. पटल को थोड़ा घुमाकर दोहराएँ,|4. Turn the table slightly and', s7:'   जब तक त्रिभुज बिन्दु न बने|   repeat until it is a point'},
  'a, b, c = कागज़ पर पहले से अंकित ज्ञात बिन्दु; लाल त्रिभुज को घटाकर स्टेशन की स्थिति मिलती है।|a, b, c = known points already plotted; shrinking the red triangle gives the station position.')
];

/* 3. नतिमापी */
G[2] = [
F('चित्र 1. भारतीय नमूना नतिमापी (सांकेतिक)|Figure 1. Indian Pattern Clinometer (schematic)', 660, 230, [
  r(60, 150, 400, 16, 'fl lt c0', 3), r(60, 70, 10, 80, 'bx'), c(65, 92, 3, 'fl dk c0'),
  r(450, 40, 12, 110, 'bx'),
  (function(){ var s = ''; for (var k = 0; k <= 10; k++) s += l(462, 45 + k * 10, k % 5 ? 468 : 472, 45 + k * 10); return s; })(),
  r(220, 134, 80, 14, 'fl lt c1', 7), e(258, 141, 10, 5, 'fl c1'),
  l(65, 92, 456, 70, 't d'), c(456, 70, 3, 'fl dk c8'),
  badge(40, 92, 1), badge(486, 40, 2), badge(260, 116, 3), badge(140, 188, 4),
  badge(520, 70, 1), t(538, 75, 'e1', 'l s'), badge(520, 104, 2), t(538, 109, 'e2', 'l s'),
  badge(520, 138, 3), t(538, 143, 'e3', 'l s'), badge(520, 172, 4), t(538, 177, 'e4', 'l s')
], {e1:'नेत्र फलक (छिद्र)|Eye vane (peep hole)', e2:'वस्तु फलक व मापनी|Object vane and scale', e3:'स्पिरिट लेवल|Spirit level', e4:'आधार पट्टिका|Base plate'},
  'दृष्टि-रेखा (टूटी रेखा) मापनी के जिस अंक पर पड़ती है, वही कोण या उसकी स्पर्शज्या है।|The scale reading where the line of sight (broken line) falls gives the angle or its tangent.'),
F('चित्र 2. उन्नयन कोण से ऊँचाई|Figure 2. Height from the angle of elevation', 660, 300, [
  l(20, 250, 640, 250, 'k'),
  l(80, 250, 80, 214), c(80, 206, 7, 'bx'), l(70, 228, 90, 228),
  l(420, 250, 420, 90, 'k', 'stroke-width:5'), e(420, 72, 32, 24, 'fl c6'), c(420, 50, 4, 'fl dk c8'),
  l(80, 205, 420, 205, 't d'), l(80, 205, 420, 50, 't'),
  p('M140 205 A60 60 0 0 0 134.6 180.1', 'k'), x(152, 196, 'θ', 'b'),
  p('M80 272 L420 272', 'ar2'), x(250, 290, 'D', 'b'),
  p('M445 250 L445 205', 'ar2'), x(452, 232, 'h', 'l b'),
  p('M470 205 L470 50', 'ar2'), x(478, 132, 'D × tan θ', 'l b'),
  t(530, 270, 'f1', 'b')
], {f1:'H = D × tan θ + h|H = D × tan θ + h'},
  'उदाहरण: D = 40 मी, θ = 30°, h = 1.2 मी → H ≈ 24.3 मी।|Example: D = 40 m, θ = 30°, h = 1.2 m → H ≈ 24.3 m.'),
F('चित्र 3. अवनमन कोण से गहराई|Figure 3. Depth from the angle of depression', 660, 280, [
  p('M20 80 L210 80 L240 230 L640 230', 'k'), p('M20 80 L210 80 L240 230 L20 230 Z', 'fl lt c2'),
  l(120, 80, 120, 50), c(120, 44, 6, 'bx'),
  l(120, 50, 540, 50, 't d'), l(120, 50, 520, 230, 't'), c(520, 230, 4, 'fl dk c8'), x(520, 252, 'P', 'b'),
  p('M180 50 A60 60 0 0 1 174.7 74.6', 'k'), x(192, 72, 'θ', 'b'),
  p('M120 28 L520 28', 'ar2'), x(320, 22, 'D', 'b'),
  p('M560 50 L560 230', 'ar2'), x(568, 140, 'D × tan θ', 'l b'),
  t(330, 272, 'f1', 'b')
], {f1:'धरातल से गहराई = D × tan θ − h|Depth below ground = D × tan θ − h'},
  'उदाहरण: D = 80 मी, θ = 20°, h = 1.2 मी → गहराई ≈ 27.9 मी।|Example: D = 80 m, θ = 20°, h = 1.2 m → depth ≈ 27.9 m.')
];

/* 4. मौसम मानचित्र */
G[3] = [
F('चित्र 1. स्टेशन मॉडल और मौसम चिह्न|Figure 1. Station model and weather symbols', 660, 335, [
  c(150, 110, 14, 'bx'), p('M150 96 A14 14 0 0 1 150 124 Z', 'fl dk c0'),
  x(128, 100, '32', 'r b'), x(128, 136, '26', 'r b'), x(172, 100, '998.2', 'l b'), c(98, 116, 2.8, 'dt'), c(107, 116, 2.8, 'dt'),
  l(150, 124, 150, 176), l(150, 176, 168, 182), l(150, 167, 159, 170),
  t(20, 210, 'm1', 'l s'), t(20, 232, 'm2', 'l s'), t(20, 254, 'm3', 'l s'), t(20, 276, 'm4', 'l s'), t(20, 298, 'm5', 'l s'), t(20, 320, 'm6', 'l s'),
  t(330, 28, 'o', 'l b'),
  c(350, 60, 12, 'bx'),
  c(410, 60, 12, 'bx'), p('M410 60 L410 48 A12 12 0 0 1 422 60 Z', 'fl dk c0'),
  c(470, 60, 12, 'bx'), p('M470 48 A12 12 0 0 1 470 72 Z', 'fl dk c0'),
  c(530, 60, 12, 'bx'), p('M530 60 L530 48 A12 12 0 1 1 518 60 Z', 'fl dk c0'),
  c(590, 60, 12, 'fl dk c0'),
  x(350, 92, '0', 's'), x(410, 92, '2', 's'), x(470, 92, '4', 's'), x(530, 92, '6', 's'), x(590, 92, '8', 's'),
  t(330, 122, 'w', 'l b'),
  c(350, 145, 5, 'bx'), c(350, 145, 9, 't'),
  l(410, 140, 410, 182), l(410, 175, 419, 178),
  l(470, 140, 470, 182), l(470, 182, 488, 188),
  l(530, 140, 530, 182), l(530, 182, 548, 188), l(530, 173, 548, 179), l(530, 164, 539, 167),
  l(590, 140, 590, 182), p('M590 182 L608 178 L590 170 Z', 'fl dk c0'),
  t(350, 202, 'calm', 's'), x(410, 202, '5', 's'), x(470, 202, '10', 's'), x(530, 202, '25', 's'), x(590, 202, '50', 's'),
  t(330, 232, 'ws', 'l b'),
  c(340, 262, 2.8, 'dt'), c(350, 262, 2.8, 'dt'), x(400, 268, ',', 'h'), x(455, 268, '≡', 'h'), x(510, 268, '∞', 'h'),
  p('M565 252 L565 272 M565 252 L583 252 L575 261 L583 270', 'k'), x(635, 262, '*', 'h'),
  t(345, 292, 'y1', 's'), t(400, 292, 'y2', 's'), t(455, 292, 'y3', 's'), t(510, 292, 'y4', 's'), t(575, 292, 'y5', 's'), t(635, 292, 'y6', 's')
], {m1:'तापमान 32°C (ऊपर बाएँ)|Temperature 32 °C (upper left)', m2:'ओसांक 26°C (नीचे बाएँ)|Dew point 26 °C (lower left)', m3:'वर्तमान मौसम: वर्षा (बिन्दु)|Present weather: rain (dots)',
  m4:'वायुदाब 998.2 hPa (ऊपर दाएँ)|Pressure 998.2 hPa (upper right)', m5:'आधा भरा वृत्त = 4 ओक्टा मेघ|Half-filled circle = 4 oktas of cloud', m6:'दक्षिण से पवन, 15 नॉट|Wind from the south, 15 knots',
  o:'मेघाच्छादन (ओक्टा)|Cloud cover (oktas)', w:'पवन-दंड व पंख (नॉट)|Wind shaft and barbs (knots)', calm:'शांत|Calm', ws:'मौसम चिह्न|Weather symbols',
  y1:'वर्षा|Rain', y2:'फुहार|Drizzle', y3:'कोहरा|Fog', y4:'धुंध|Haze', y5:'तड़ित-झंझा|Thunderstorm', y6:'हिम|Snow'},
  'सामान्य, सरलीकृत स्टेशन मॉडल; पवन-दंड उस दिशा की ओर है जिधर से पवन आती है।|A general, simplified station model; the wind shaft points to where the wind comes from.'),
F('चित्र 2. जुलाई का सांकेतिक मौसम मानचित्र (दक्षिण-पश्चिम मानसून)|Figure 2. Schematic July weather map (south-west monsoon)', 520, 600, [
  r(0, 0, 520, 525, 'wt'), india(),
  e(PJ(70.5, 28.5)[0], PJ(70.5, 28.5)[1], 52, 32, 'sk c7', 'stroke-width:1.8'), x(PJ(70.5, 28.5)[0], +PJ(70.5, 28.5)[1] + 6, 'L', 'h cc c8'), x(+PJ(70.5, 28.5)[0] + 56, +PJ(70.5, 28.5)[1] + 4, '996', 'l s'),
  isobar([[66,27],[72,26],[78,25.5],[84,24],[90,22.5],[96,24]], 998),
  isobar([[66,23.5],[72,22.5],[78,21.5],[84,20],[90,19],[96,20.5]], 1000),
  isobar([[66,19],[72,18],[78,17],[84,16],[90,15.5],[96,16.5]], 1002),
  isobar([[66,14],[72,13.5],[78,12.5],[84,12],[90,11.5],[96,12.5]], 1004),
  isobar([[66,9],[72,8.5],[78,8],[84,7.5],[90,7.5],[96,8]], 1006),
  wind([67,11],[71,14]), wind([69,16],[72.5,18.5]), wind([85,9],[88,12.5]), wind([86,15],[89.5,18.5]), wind([88,23.5],[84.5,25.5]), wind([82,25.5],[78.5,27]),
  rain([[73.3,17],[74,15],[74.8,13],[75.5,11],[91,25.8],[92.5,26.2],[91.8,24.8],[80,29.2],[84,27.8]]),
  t(260, 516, 'tr', 's'), mapLegend(545)
], merge(LG, {tr:'मानसून द्रोणी: उत्तर-पश्चिम से बंगाल की खाड़ी तक|Monsoon trough: from the north-west to the Bay of Bengal'}),
  'सांकेतिक मानचित्र; दाब के मान केवल उदाहरण हैं, किसी विशेष दिन के नहीं।|Schematic map; pressure values are only illustrative, not of any particular day.'),
F('चित्र 3. जनवरी का सांकेतिक मौसम मानचित्र (शीत ऋतु)|Figure 3. Schematic January weather map (winter)', 520, 600, [
  r(0, 0, 520, 525, 'wt'), india(),
  e(PJ(77, 27.5)[0], PJ(77, 27.5)[1], 135, 103, 'sk c7', 'stroke-width:1.8'), x(+PJ(77, 27.5)[0] + 139, +PJ(77, 27.5)[1] + 4, '1018', 'l s'),
  e(PJ(76, 29)[0], PJ(76, 29)[1], 60, 40, 'sk c7', 'stroke-width:1.8'), x(PJ(76, 29)[0], +PJ(76, 29)[1] + 6, 'H', 'h cc c1'), x(+PJ(76, 29)[0] + 64, +PJ(76, 29)[1] + 4, '1020', 'l s'),
  isobar([[66,21],[72,19.5],[78,19],[84,19.5],[90,21],[96,22]], 1016),
  isobar([[66,16],[72,15],[78,14.5],[84,15],[90,16],[96,17]], 1014),
  isobar([[66,11],[72,10.5],[78,10],[84,10],[90,11],[96,12]], 1012),
  x(PJ(70, 35.8)[0], +PJ(70, 35.8)[1] + 6, 'L', 'h cc c8'), t(+PJ(70, 35.8)[0] + 14, +PJ(70, 35.8)[1] + 4, 'wd', 'l s'),
  rain([[74.5,34.3],[76,33.5],[77.5,32.8]]),
  wind([79,28],[83,26.5]), wind([84,26],[88,24.8]), wind([90,18],[86.5,14.5]), wind([73,18],[70,14.5]), wind([78,23],[78,19.8]),
  mapLegend(545)
], merge(LG, {wd:'पश्चिमी विक्षोभ|Western disturbance'}),
  'सांकेतिक मानचित्र; उच्च दाब उत्तर-पश्चिम पर, पवनें बाहर की ओर। मान केवल उदाहरण हैं।|Schematic map; high pressure over the north-west, winds blowing outwards. Values are only illustrative.')
];

/* 5. जलवायु आलेख */
var TEMP = [14, 17, 23, 29, 33, 33, 30, 29, 29, 26, 20, 15], RAIN = [20, 18, 12, 6, 12, 90, 250, 260, 140, 30, 5, 8],
    WB = [11, 13, 16, 19, 23, 27, 28, 28, 27, 22, 16, 12], RH = [70, 62, 45, 32, 35, 58, 82, 85, 78, 62, 62, 70];
G[4] = [
F('चित्र 1. क्लाइमेटोग्राफ: वर्षा (दंड) और तापमान (रेखा)|Figure 1. Climatograph: rainfall (bars) and temperature (line)', 660, 330, [
  [0, 100, 200, 300].map(function(z){ var y = 270 - z * 230 / 300; return l(70, y, 580, y, 't d') + x(62, y + 5, String(z), 'r s'); }).join(''),
  [0, 10, 20, 30, 40].map(function(z){ var y = 270 - z * 230 / 40; return x(588, y + 5, String(z), 'l s'); }).join(''),
  l(70, 40, 70, 270), l(580, 40, 580, 270), l(70, 270, 580, 270),
  RAIN.map(function(z, i){ var xc = 70 + 42.5 * (i + 0.5), h = z * 230 / 300; return r((xc - 13).toFixed(1), (270 - h).toFixed(1), 26, h.toFixed(1), 'fl c1'); }).join(''),
  p('M' + TEMP.map(function(z, i){ return (70 + 42.5 * (i + 0.5)).toFixed(1) + ' ' + (270 - z * 230 / 40).toFixed(1); }).join('L'), 'sk c8'),
  TEMP.map(function(z, i){ return c((70 + 42.5 * (i + 0.5)).toFixed(1), (270 - z * 230 / 40).toFixed(1), 3.5, 'fl dk c8'); }).join(''),
  [1,2,3,4,5,6,7,8,9,10,11,12].map(function(m, i){ return t((70 + 42.5 * (i + 0.5)).toFixed(1), 290, 'm' + m, 's'); }).join(''),
  v(24, 160, 'ra', 's'), v(632, 160, 'ta', 's'), t(325, 318, 'sum', 's')
], merge(MON, {ra:'वर्षा (मिमी)|Rainfall (mm)', ta:'तापमान (°C)|Temperature (°C)', sum:'वार्षिक वर्षा 851 मिमी · औसत तापमान ≈ 24.8°C · तापांतर 19°C|Annual rainfall 851 mm · mean temperature ≈ 24.8 °C · range 19 °C'}),
  'काल्पनिक मानसूनी स्टेशन के आँकड़े; केवल विधि समझाने के लिए।|Data of an imaginary monsoon station; only to explain the method.'),
F('चित्र 2. हीदरग्राफ: तापमान और वर्षा का बहुभुज|Figure 2. Hythergraph: temperature–rainfall polygon', 660, 360, [
  [0, 100, 200, 300].map(function(z){ var xx = 80 + z * 1.6; return l(xx, 50, xx, 300, 't d') + x(xx, 320, String(z), 's'); }).join(''),
  [10, 15, 20, 25, 30, 35].map(function(z){ var y = 300 - (z - 10) * 10; return l(80, y, 560, y, 't d') + x(72, y + 5, String(z), 'r s'); }).join(''),
  l(80, 50, 80, 300), l(80, 300, 560, 300),
  p('M' + RAIN.map(function(z, i){ return (80 + z * 1.6).toFixed(1) + ' ' + (300 - (TEMP[i] - 10) * 10); }).join('L') + 'Z', 'fl lt c4'),
  p('M' + RAIN.map(function(z, i){ return (80 + z * 1.6).toFixed(1) + ' ' + (300 - (TEMP[i] - 10) * 10); }).join('L') + 'Z', 'sk c2', 'stroke-width:2.2'),
  RAIN.map(function(z, i){ return c((80 + z * 1.6).toFixed(1), 300 - (TEMP[i] - 10) * 10, 3.5, 'fl dk c2'); }).join(''),
  [[120,264,'1','l'],[117,232,'2','l'],[107,168,'3','l'],[82,106,'4','r'],[107,64,'5','l'],[232,64,'6','l'],[470,92,'7','r'],[504,114,'8','l'],[312,106,'9','l'],[136,146,'10','l'],[96,198,'11','l'],[100,246,'12','l']].map(function(q){ return x(q[0], q[1], q[2], q[3] + ' b'); }).join(''),
  t(320, 348, 'xa', 's'), v(26, 175, 'ya', 's'), t(580, 70, 'k1', 'l s'), t(580, 94, 'k2', 'l s')
], {xa:'मासिक वर्षा (मिमी)|Monthly rainfall (mm)', ya:'मासिक तापमान (°C)|Monthly temperature (°C)', k1:'अंक = महीना|No. = month', k2:'(1 = जनवरी)|(1 = Jan)'},
  'मानसूनी जलवायु: गर्म महीनों (6–9) में वर्षा अधिक, इसलिए बहुभुज ऊपर-दाईं ओर फैला। आँकड़े काल्पनिक।|Monsoon climate: rain is heavy in the warm months (6–9), so the polygon stretches to the upper right. Imaginary data.'),
F('चित्र 3. क्लाइमोग्राफ: आर्द्र-बल्ब तापमान और सापेक्ष आर्द्रता|Figure 3. Climograph: wet-bulb temperature and relative humidity', 660, 360, [
  [20, 40, 60, 80, 100].map(function(z){ var xx = 80 + (z - 20) * 6; return l(xx, 50, xx, 300, 't d') + x(xx, 320, String(z), 's'); }).join(''),
  [5, 10, 15, 20, 25, 30].map(function(z){ var y = 300 - (z - 5) * 10; return l(80, y, 560, y, 't d') + x(72, y + 5, String(z), 'r s'); }).join(''),
  l(80, 50, 80, 300), l(80, 300, 560, 300),
  l(320, 50, 320, 300, 'k d'), l(80, 170, 560, 170, 'k d'),
  p('M' + RH.map(function(z, i){ return (80 + (z - 20) * 6) + ' ' + (300 - (WB[i] - 5) * 10); }).join('L') + 'Z', 'fl lt c7'),
  p('M' + RH.map(function(z, i){ return (80 + (z - 20) * 6) + ' ' + (300 - (WB[i] - 5) * 10); }).join('L') + 'Z', 'sk c7', 'stroke-width:2.2'),
  RH.map(function(z, i){ return c(80 + (z - 20) * 6, 300 - (WB[i] - 5) * 10, 3.5, 'fl dk c7'); }).join(''),
  [[388,246,'1','l'],[340,222,'2','l'],[238,194,'3','l'],[144,162,'4','r'],[178,118,'5','l'],[300,78,'6','r'],[452,60,'7',''],[478,66,'8','l'],[436,96,'9','l'],[340,128,'10','l'],[340,192,'11','l'],[372,228,'12','r']].map(function(q){ return x(q[0], q[1], q[2], (q[3] ? q[3] + ' ' : '') + 'b'); }).join(''),
  t(90, 66, 'q1', 'l s'), t(552, 160, 'q2', 'r s'), t(90, 290, 'q3', 'l s'), t(552, 290, 'q4', 'r s'),
  t(320, 348, 'xa', 's'), v(26, 175, 'ya', 's'), t(580, 70, 'k1', 'l s'), t(580, 94, 'k2', 'l s')
], {q1:'उष्ण-शुष्क: झुलसाने वाली|Hot-dry: scorching', q2:'उष्ण-आर्द्र: उमस भरी|Hot-humid: muggy', q3:'शीत-शुष्क: तीखी ठंड|Cold-dry: keen', q4:'शीत-आर्द्र: नम ठंड|Cold-humid: raw',
  xa:'सापेक्ष आर्द्रता (%)|Relative humidity (%)', ya:'आर्द्र-बल्ब तापमान (°C)|Wet-bulb temperature (°C)', k1:'अंक = महीना|No. = month', k2:'(1 = जनवरी)|(1 = Jan)'},
  'टूटी रेखाएँ चार भागों की सांकेतिक सीमाएँ हैं, टेलर के मूल मान नहीं। आँकड़े काल्पनिक।|Broken lines are schematic boundaries of the four parts, not Taylor’s original values. Imaginary data.')
];
})(window.BHUGOL = window.BHUGOL || {});
