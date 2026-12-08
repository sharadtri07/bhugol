/* भूगोल अध्ययन — BA सेमेस्टर I प्रायोगिक: आधारभूत मानचित्रकला तकनीक।
 * हर टॉपिक पर प्रायोगिक नोट्स (हिंदी/English, अधिकतम 700 शब्द) और उनके चित्र।
 * BHUGOL.PRACTICAL.ba1.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}
 * BHUGOL.PRACTICAL.ba1.figs[i]  = [चित्र…]  (js/figs.js का आरेख-प्रारूप; सहायक फ़ंक्शन figs-pg-1.js के BHUGOL.FK से)
 * मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, plain text only; keep after figs-pg-1.js and practical-ba1.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ba1;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;


P.notes = [
/* 1 */ {
hi:['मानचित्रकला की प्रकृति एवं विषय-क्षेत्र', [
"मानचित्रकला (कार्टोग्राफी) मानचित्र की योजना बनाने, उसे खींचने, सजाने, छापने और पढ़ने की समूची प्रक्रिया है। यह शब्द यूनानी भाषा के ‘कार्टे’ (पत्र या मानचित्र) और ‘ग्राफ़ीन’ (लिखना या रेखांकित करना) से बना है। मानचित्र पृथ्वी की सतह या उसके किसी भाग का घटाया हुआ, चुना हुआ और प्रतीकों द्वारा किया गया समतल निरूपण है। प्रायोगिक भूगोल का पहला उद्देश्य यही है कि छात्र किसी भी भौगोलिक सूचना को शुद्ध, स्पष्ट और आकर्षक मानचित्र में बदलना सीखें।",
"प्रकृति: मानचित्रकला एक साथ विज्ञान, कला और तकनीक है। यह विज्ञान है, क्योंकि इसमें मापक, प्रक्षेप, दिशा, दूरी और ऊँचाई का गणितीय रूप से शुद्ध होना आवश्यक है। यह कला है, क्योंकि संतुलित विन्यास, सुंदर अक्षर-लेखन, उचित रंग और साफ़ रेखाएँ ही मानचित्र को पठनीय बनाती हैं। यह तकनीक है, जिसमें पहले ड्राइंग उपकरणों का और आज कंप्यूटर, जीपीएस, उपग्रह चित्रों तथा भौगोलिक सूचना प्रणाली (GIS) का प्रयोग होता है। मानचित्र कभी भी धरातल की पूरी नकल नहीं होता; उसमें चयन, सरलीकरण, वर्गीकरण और प्रतीकीकरण द्वारा सामान्यीकरण किया जाता है। मापक जितना छोटा होगा, सामान्यीकरण उतना ही अधिक होगा।",
"विषय-क्षेत्र: मानचित्रकला के अंतर्गत सूचनाओं का संग्रह (भू-सर्वेक्षण, हवाई फ़ोटो, उपग्रह चित्र, जनगणना के आँकड़े), मानचित्र की रूपरेखा तय करना, मापक और प्रक्षेप चुनना, प्रतीक व रंग निर्धारित करना, मानचित्र बनाना, उसका पुनरुत्पादन तथा अंत में उसका पठन और व्याख्या—सभी आते हैं। विषय के आधार पर मानचित्र दो बड़े वर्गों में बँटते हैं: सामान्य (स्थलाकृतिक) मानचित्र, जो उच्चावच, अपवाह, वनस्पति, बस्ती और परिवहन जैसे अनेक लक्षण एक साथ दिखाते हैं, और विषयक मानचित्र, जो किसी एक विषय—जैसे वर्षा, जनसंख्या घनत्व या फसल—को दिखाते हैं। नियोजन, रक्षा, आपदा प्रबंधन, कृषि, वन, यातायात और शोध—सभी क्षेत्रों में मानचित्र आधारभूत उपकरण है।",
"प्रैक्टिकल की तैयारी: प्रायोगिक कार्य के लिए प्रैक्टिकल फ़ाइल या ड्राइंग शीट, HB व 2H पेंसिल, अच्छा रबर, 30 सेमी का स्केल, सेट-स्क्वायर, चाँदा, परकार, डिवाइडर, ट्रेसिंग पेपर, रंगीन पेंसिलें, स्टेंसिल और काला बारीक पेन चाहिए। रेखाएँ पहले पेंसिल से हल्के हाथ से खींचें, ताकि ग़लती होने पर मिटाई जा सकें।",
"मानचित्र के अनिवार्य अवयव (चित्र 1): हर प्रायोगिक मानचित्र में (1) शीर्षक, (2) उत्तर दिशा-संकेत, (3) अक्षांश-देशांतर या ग्रिड, (4) सीमा रेखा (बॉर्डर), (5) संकेत या कुंजी (लीजेंड), (6) मापक तथा (7) स्रोत और बनाने वाले का नाम होना चाहिए। मापक तीन प्रकार से लिखा जाता है: कथनात्मक (1 सेमी = 1 किमी), प्रदर्शक भिन्न (1:1,00,000) और रेखीय (ग्राफ़िक) मापक। रेखीय मापक का लाभ यह है कि मानचित्र को छोटा-बड़ा करने पर भी वह सही रहता है।",
"प्रैक्टिकल करने की विधि (चित्र 2): सबसे पहले मानचित्र का उद्देश्य, क्षेत्र और मापक तय करें। फिर आधार सामग्री—स्थलाकृतिक शीट, एटलस या आँकड़े—एकत्र करें। शीट के चारों ओर लगभग 2 सेमी हाशिया छोड़कर बॉर्डर खींचें और ऊपर शीर्षक के लिए स्थान रखें। पेंसिल से हल्का खाका बनाएं, फिर विवरण भरें, नाम लिखें और अंत में स्याही तथा रंग से अंतिम रूप दें। बस्तियों के नाम क्षैतिज, नदियों के नाम उनके प्रवाह के साथ और पर्वत श्रेणियों के नाम उनके विस्तार के साथ लिखे जाते हैं। फ़ाइल में सामान्यतः एक पृष्ठ पर विधि और व्याख्या तथा सामने वाले पृष्ठ पर चित्र बनाया जाता है।",
"मूल्यांकन में मानचित्र की शुद्धता, स्वच्छता, अवयवों की पूर्णता, विधि का सही वर्णन और मौखिकी (वाइवा) में विषय की समझ देखी जाती है। इसलिए प्रत्येक अभ्यास के अंत में दो-तीन पंक्तियों का निष्कर्ष अवश्य लिखें।"
]],
en:['Nature and scope of cartography', [
"Cartography is the whole process of planning, drawing, finishing, reproducing and reading maps. The word comes from the Greek chartes (a sheet or map) and graphein (to write or draw). A map is a reduced, selective and symbolised flat representation of the Earth’s surface or a part of it. The first aim of practical geography is to teach the student to turn any geographical information into an accurate, clear and attractive map.",
"Nature: cartography is at once a science, an art and a technique. It is a science because scale, projection, direction, distance and height must be mathematically correct. It is an art because a balanced layout, neat lettering, suitable colours and clean lines are what make a map readable. It is a technique because it uses drawing instruments and, today, computers, GPS, satellite images and Geographic Information Systems (GIS). A map is never a full copy of the ground: it is generalised through selection, simplification, classification and symbolisation. The smaller the scale, the greater the generalisation.",
"Scope: cartography covers collecting information (ground survey, air photos, satellite images, census data), designing the map, choosing scale and projection, deciding symbols and colours, drawing the map, reproducing it, and finally reading and interpreting it. By content, maps fall into two broad groups: general (topographical) maps, which show many features together, such as relief, drainage, vegetation, settlements and transport; and thematic maps, which show a single theme, such as rainfall, population density or a crop. Maps are a basic tool in planning, defence, disaster management, agriculture, forestry, transport and research.",
"Preparing for the practical: you need a practical file or drawing sheets, HB and 2H pencils, a good eraser, a 30 cm scale, set squares, a protractor, compasses, dividers, tracing paper, coloured pencils, stencils and a fine black pen. Draw every line lightly in pencil first so that mistakes can be erased.",
"Essential elements of a map (Figure 1): every practical map must have (1) a title, (2) a north arrow, (3) latitudes and longitudes or a grid, (4) a border, (5) a legend or key, (6) a scale, and (7) the source and the name of the person who drew it. Scale can be written in three ways: as a statement (1 cm = 1 km), as a representative fraction (1:100,000) and as a linear (graphic) scale. A linear scale has the advantage of staying correct when the map is enlarged or reduced.",
"How to do the practical (Figure 2): first decide the purpose, area and scale of the map. Then collect the base material: a topographical sheet, an atlas or data. Leave a margin of about 2 cm around the sheet, draw the border and keep space at the top for the title. Make a light pencil outline, add the details, write the names, and finish in ink and colour. Names of settlements are written horizontally, names of rivers along their course and names of mountain ranges along their extent. In the file, the method and interpretation usually go on one page and the drawing on the facing page.",
"In assessment, examiners look at accuracy, neatness, completeness of map elements, a correct description of the method, and your understanding in the viva. So always end each exercise with a conclusion of two or three lines."
]]},

/* 2 */ {
hi:['उच्चावच का मानचित्रीय निरूपण', [
"धरातल की ऊँचाई-निचाई को उच्चावच कहते हैं। कागज़ समतल होता है, जबकि धरातल त्रि-आयामी; इसलिए पहाड़, घाटी, पठार और मैदान को समतल मानचित्र पर दिखाने के लिए विशेष विधियाँ अपनाई जाती हैं। इन्हें तीन वर्गों में रखा जा सकता है: चित्रात्मक विधि (हैश्यूर), गणितीय विधियाँ (स्थानिक ऊँचाई, तल चिह्न, त्रिकोणमितीय बिन्दु, समोच्च रेखा और आकृति रेखा) तथा रंगीन विधि (स्तर रंजन)। चित्र 1 में एक ही काल्पनिक पहाड़ी को इन सभी विधियों से दिखाया गया है।",
"हैश्यूर (Hachures): ये ढाल की दिशा में, अर्थात ऊपर से नीचे की ओर, खींची गई छोटी-छोटी कटी हुई रेखाएँ हैं। तीव्र ढाल पर रेखाएँ मोटी, छोटी और पास-पास होती हैं; मंद ढाल पर पतली, लंबी और दूर-दूर; और समतल भाग खाली छोड़ दिया जाता है। प्रैक्टिकल में पहले पेंसिल से हल्की समोच्च रेखाएँ खींचें, फिर दो रेखाओं के बीच की पट्टी में उनके लंबवत हैश्यूर भरें और सबसे ऊँची पट्टी से शुरू करके नीचे की ओर बढ़ें। अंत में सहायक रेखाएँ मिटा दें। इस विधि से ढाल का आभास अच्छा होता है, पर किसी स्थान की वास्तविक ऊँचाई ज्ञात नहीं होती और इसमें समय बहुत लगता है।",
"स्थानिक ऊँचाई (Spot height): किसी स्थान की समुद्र तल से मापी गई ऊँचाई को एक बिन्दु और उसके पास लिखे अंक से दिखाते हैं, जैसे · 1245। ये प्रायः सड़कों, चोटियों और मोड़ों पर दी जाती हैं। तल चिह्न (Bench mark): यह किसी स्थायी इमारत, पुल या पत्थर पर बनाया गया सर्वेक्षण चिह्न है, जिसकी ऊँचाई सटीक रूप से ज्ञात होती है। मानचित्र पर इसे BM अक्षरों और ऊँचाई के साथ लिखा जाता है, जैसे BM 345.2। त्रिकोणमितीय बिन्दु (Trig point): त्रिकोणमितीय सर्वेक्षण के स्टेशन, जो प्रायः ऊँची और खुली जगहों पर होते हैं, एक छोटे त्रिभुज (Δ) और ऊँचाई से दिखाए जाते हैं। इन तीनों से ऊँचाई का सही मान तो मिलता है, पर धरातल का आकार दिखाई नहीं देता।",
"समोच्च रेखा (Contour): समुद्र तल से समान ऊँचाई वाले स्थानों को मिलाने वाली काल्पनिक रेखा समोच्च रेखा कहलाती है। दो क्रमागत समोच्च रेखाओं के बीच के ऊर्ध्वाधर अंतर को समोच्च अंतराल कहते हैं, जो एक मानचित्र पर सदा समान रहता है। रेखाएँ पास-पास हों तो ढाल तीव्र और दूर-दूर हों तो ढाल मंद होता है। समोच्च रेखाएँ सामान्यतः एक-दूसरे को नहीं काटतीं, प्रत्येक रेखा स्वयं में बंद होती है (भले ही मानचित्र के बाहर) और उन पर ऊँचाई का मान लिखा जाता है। यह उच्चावच दिखाने की सबसे शुद्ध और सबसे प्रचलित विधि है।",
"प्रैक्टिकल—स्थानिक ऊँचाइयों से समोच्च खींचना (चित्र 2): ग्रिड पर दी गई ऊँचाइयों में सबसे कम और सबसे अधिक मान देखकर समोच्च अंतराल चुनें, जैसे 20 मीटर। अब हर दो पड़ोसी बिन्दुओं के बीच देखें कि कौन-सा समोच्च मान उनके बीच आता है। यदि A की ऊँचाई 100 मी और B की 140 मी है, तो A–B की दूरी को 10-10 मी के चार बराबर भागों में बाँटें; 120 मी ठीक बीच में आएगा। इसे अंतर्वेशन (इंटरपोलेशन) कहते हैं। समान मान के सभी बिन्दुओं को चिकनी वक्र रेखा से जोड़ें, नुकीले कोने न बनाएं और रेखा पर उसका मान लिखें।",
"आकृति रेखा (Form line): जहाँ सटीक सर्वेक्षण नहीं हो पाता, वहाँ अनुमान से खींची गई समोच्च-जैसी रेखा को आकृति रेखा कहते हैं। इसे टूटी (डैश) रेखा से दिखाते हैं और इस पर प्रायः मान नहीं लिखा जाता। स्तर रंजन (Layer tint): दो निश्चित समोच्च रेखाओं के बीच के भाग में एक निश्चित रंग भरा जाता है। प्रचलित क्रम में निचले मैदान हरे, उससे ऊँचे भाग पीले, फिर हल्के से गहरे भूरे तथा हिमाच्छादित शिखर सफ़ेद दिखाए जाते हैं; समुद्र में गहराई बढ़ने के साथ नीला रंग गहरा होता जाता है। प्रैक्टिकल में सबसे निचली पट्टी से रंग भरना शुरू करें और किनारे पर ऊँचाई-रंग की कुंजी अवश्य बनाएं।",
"हैश्यूर का मापक और पहाड़ी छायांकन: अठारहवीं शताब्दी के अंत में जर्मन सर्वेक्षक जे. जी. लेहमान ने ढाल के कोण के अनुसार हैश्यूर की मोटाई और उनके बीच के रिक्त स्थान का अनुपात तय किया था—ढाल जितना तीव्र, काला भाग उतना अधिक, और लगभग 45° के ढाल पर पूरा भाग काला। इसी विचार से पहाड़ी छायांकन (हिल शेडिंग) विकसित हुआ, जिसमें मान लिया जाता है कि प्रकाश उत्तर-पश्चिम दिशा से आ रहा है; प्रकाश से विमुख ढालों को गहरा और प्रकाश की ओर वाले ढालों को हल्का छायांकित किया जाता है। इससे त्रि-आयामी प्रभाव मिलता है, ऊँचाई का मान नहीं; इसलिए इसे समोच्च रेखाओं के साथ प्रयोग करते हैं।",
"समोच्च अंतराल का चुनाव: समोच्च अंतराल मानचित्र के मापक और क्षेत्र के उच्चावच पर निर्भर करता है। बड़े मापक और समतल मैदानी क्षेत्र में छोटा अंतराल, जबकि छोटे मापक और पर्वतीय क्षेत्र में बड़ा अंतराल रखा जाता है, अन्यथा रेखाएँ इतनी सट जाएँगी कि पढ़ी न जा सकें। पठन को सरल बनाने के लिए प्रायः हर पाँचवीं रेखा को मोटा खींचकर उस पर मान लिखा जाता है; इसे सूचक समोच्च (इंडेक्स कंटूर) कहते हैं। समतल भागों में जहाँ सामान्य अंतराल से छोटे बदलाव दिखाने हों, वहाँ बीच में टूटी सहायक समोच्च रेखाएँ भी खींची जाती हैं।",
"समोच्च रेखाओं से ढाल के प्रकार: रेखाओं का बराबर दूरी पर होना एकरूप ढाल बताता है। यदि ऊँचे मानों वाली रेखाएँ पास-पास और निचले मानों वाली दूर-दूर हों तो ढाल अवतल (ऊपर तीव्र, नीचे मंद) होता है; इसके विपरीत निचली रेखाएँ पास-पास और ऊपरी दूर-दूर हों तो ढाल उत्तल (ऊपर मंद, नीचे तीव्र) होता है। बारी-बारी से सटी और खुली रेखाएँ सीढ़ीनुमा ढाल दर्शाती हैं।",
"प्रैक्टिकल—अनुप्रस्थ काट (प्रोफ़ाइल) खींचना (चित्र 3): समोच्च मानचित्र पर दो बिन्दुओं A और B को सीधी रेखा से मिलाएँ। एक कागज़ की पट्टी का किनारा इस रेखा पर रखें और जहाँ-जहाँ समोच्च रेखाएँ उसे काटती हैं, वहाँ निशान लगाकर उनका मान लिखें। अब ग्राफ़ पेपर पर एक क्षैतिज आधार रेखा खींचें, बाईं ओर ऊर्ध्वाधर मापक बनाएं (जैसे 1 सेमी = 100 मी) और पट्टी के निशान आधार रेखा पर उतारें। हर निशान से उसकी ऊँचाई तक लंब खींचकर बिन्दु लगाएं और सभी बिन्दुओं को चिकनी वक्र रेखा से जोड़ें; चोटी और घाटी के तल को अनुमान से गोलाई दें। ऊर्ध्वाधर मापक प्रायः क्षैतिज मापक से बड़ा रखा जाता है ताकि उच्चावच स्पष्ट दिखे; दोनों के अनुपात को ऊर्ध्वाधर अतिशयोक्ति कहते हैं। उदाहरण के लिए, क्षैतिज मापक 1 सेमी = 500 मी और ऊर्ध्वाधर मापक 1 सेमी = 100 मी हो, तो ऊर्ध्वाधर अतिशयोक्ति 5 गुना होगी। प्रोफ़ाइल के नीचे दोनों मापक और अतिशयोक्ति अवश्य लिखें।",
"फ़ाइल में प्रत्येक विधि का चित्र, उसकी परिभाषा, बनाने की विधि तथा गुण-दोष लिखें और अंत में बताएं कि स्थलाकृतिक मानचित्रों में समोच्च रेखा, स्थानिक ऊँचाई और त्रिकोणमितीय बिन्दु एक साथ क्यों प्रयोग किए जाते हैं।"
]],
en:['Cartographic representation of relief', [
"Relief means the ups and downs of the land surface. Paper is flat while the ground is three-dimensional, so special methods are used to show hills, valleys, plateaus and plains on a flat map. They fall into three groups: a pictorial method (hachures), mathematical methods (spot heights, bench marks, trig points, contours and form lines) and a colour method (layer tints). Figure 1 shows one imaginary hill drawn by all these methods.",
"Hachures: short, broken lines drawn in the direction of slope, that is, from top to bottom. On steep slopes they are thick, short and close together; on gentle slopes thin, long and far apart; flat ground is left blank. In the practical, first draw light pencil contours, then fill each band between two contours with hachures at right angles to them, working from the highest band downwards. Finally erase the guide lines. The method gives a good impression of slope, but it does not tell the actual height of any place and it takes a lot of time.",
"Spot height: the measured height of a place above sea level, shown by a dot with a number beside it, such as · 1245. Spot heights are usually given on roads, summits and bends. Bench mark: a survey mark cut on a permanent building, bridge or stone whose height is known precisely. On the map it is written as BM with the height, such as BM 345.2. Trig point: a station of the trigonometrical survey, usually on a high, open place, shown by a small triangle (Δ) with its height. These three give exact heights, but they do not show the shape of the ground.",
"Contour: an imaginary line joining places of equal height above sea level. The vertical difference between two successive contours is the contour interval, which stays the same throughout a map. Lines close together mean a steep slope; lines far apart mean a gentle slope. Contours normally do not cross one another, every contour closes on itself (even if outside the map), and its value is written on it. This is the most accurate and most widely used method of showing relief.",
"Practical: drawing contours from spot heights (Figure 2). Look at the lowest and highest values in the grid of spot heights and choose a contour interval, say 20 m. Between every two neighbouring points, see which contour value falls between them. If A is 100 m and B is 140 m, divide the distance A–B into four equal parts of 10 m each; 120 m falls exactly in the middle. This is called interpolation. Join all points of the same value with a smooth curve, avoid sharp corners, and write the value on the line.",
"Form line: where an accurate survey is not possible, a contour-like line drawn by estimation is called a form line. It is shown as a broken (dashed) line and usually carries no value. Layer tints: the area between two chosen contours is filled with one fixed colour. In the usual order, low plains are green, higher land yellow, then light to dark brown, and snow-covered peaks white; at sea, the blue gets darker as depth increases. In the practical, start colouring from the lowest band and always add a height-colour key at the side.",
"Hachure scale and hill shading: at the end of the eighteenth century the German surveyor J. G. Lehmann fixed the thickness of hachures and the spaces between them according to the angle of slope: the steeper the slope, the more black, until at about 45° the whole band is black. Hill shading grew out of the same idea. It assumes light falling from the north-west; slopes facing away from the light are shaded dark and slopes facing it are kept light. It gives a strong three-dimensional effect but no height values, so modern maps combine it with contours.",
"Choosing the contour interval: the interval depends on the scale of the map and the relief of the area. Large scales and flat plains take a small interval; small scales and mountains take a large one, otherwise the lines crowd so closely that they cannot be read. To make reading easier, usually every fifth line is drawn thicker and labelled; this is an index contour. On flat ground, where changes smaller than the normal interval must be shown, broken supplementary contours are drawn in between.",
"Types of slope from contours: evenly spaced lines show a uniform slope. If the higher contours are close together and the lower ones far apart, the slope is concave (steep above, gentle below); if the lower contours are close and the higher ones far apart, the slope is convex (gentle above, steep below). Alternating close and open lines show a terraced or stepped slope.",
"Practical: drawing a cross-section or profile (Figure 3). Join two points A and B on the contour map with a straight line. Lay the edge of a strip of paper along this line and mark every point where a contour crosses it, writing the value beside each mark. On graph paper draw a horizontal base line, add a vertical scale on the left (for example 1 cm = 100 m) and transfer the marks from the strip to the base line. From each mark, raise a perpendicular to its height, plot a point, and join all the points with a smooth curve, rounding off the summit and the valley floor by judgement. The vertical scale is usually larger than the horizontal one so that the relief shows clearly; the ratio between the two is the vertical exaggeration. For example, with a horizontal scale of 1 cm = 500 m and a vertical scale of 1 cm = 100 m, the vertical exaggeration is 5 times. Always write both scales and the exaggeration below the profile.",
"In the file, give for each method a drawing, its definition, the way it is drawn and its merits and limits, and finally explain why topographical maps use contours, spot heights and trig points together."
]]},

/* 3 */ {
hi:['भारतीय स्थलाकृतिक मानचित्र प्रणाली: वर्गीकरण एवं प्रकार', [
"स्थलाकृतिक मानचित्र (टोपोशीट) बड़े और मध्यम मापक पर बने वे सामान्य मानचित्र हैं जिनमें उच्चावच, अपवाह, वनस्पति, बस्तियाँ, सड़कें, रेलमार्ग और प्रशासनिक सीमाएँ—प्राकृतिक और सांस्कृतिक दोनों तरह के लक्षण—एक साथ दिखाए जाते हैं। भारत में इन्हें भारतीय सर्वेक्षण विभाग (Survey of India) तैयार करता है, जिसकी स्थापना 1767 में हुई और जिसका मुख्यालय देहरादून में है। ये मानचित्र वास्तविक भू-सर्वेक्षण पर आधारित होते हैं, इसलिए भूगोल के प्रायोगिक कार्य का आधार हैं।",
"मापक के आधार पर वर्गीकरण: पुरानी ‘भारत एवं निकटवर्ती देश’ श्रृंखला में मानचित्र एक क्रमबद्ध ढाँचे में बँटे हैं। (1) मिलियन शीट: 4° अक्षांश × 4° देशांतर, मापक 1:10,00,000; इन्हें अंकों से दर्शाते हैं, जैसे 53। (2) डिग्री शीट: प्रत्येक मिलियन शीट को 16 भागों में बाँटा जाता है; हर भाग 1° × 1° का, मापक 1:2,50,000, और इन्हें A से P तक अक्षर दिए जाते हैं, जैसे 53J। (3) 1:50,000 शीट: प्रत्येक डिग्री शीट के 16 भाग, हर भाग 15′ × 15′, अंक 1 से 16, जैसे 53J/3। (4) 1:25,000 शीट: 15′ शीट को चार भागों—NW, NE, SW, SE—में बाँटा जाता है, हर भाग 7′30″ × 7′30″, जैसे 53J/3/NW।",
"अंकन का क्रम (चित्र 1): अक्षर और अंक उत्तर-पश्चिम कोने से शुरू होकर पहले स्तंभ में ऊपर से नीचे दिए जाते हैं, फिर अगले स्तंभ में। इस प्रकार पहले स्तंभ में A, B, C, D; दूसरे में E, F, G, H; तीसरे में I, J, K, L और चौथे में M, N, O, P आते हैं। उदाहरण के लिए, शीट 53 का विस्तार 28°–32° उत्तर और 76°–80° पूर्व है; दिल्ली क्षेत्र 53H में और देहरादून क्षेत्र 53J में आता है।",
"प्रैक्टिकल—शीट संख्या ज्ञात करना: मान लीजिए स्थान 30°20′ उ. और 78°05′ पू. पर है। यह 28°–32° उ. और 76°–80° पू. के भीतर है, अतः मिलियन शीट 53। 78°–79° पू. तीसरा स्तंभ (I–L) है और 30°–31° उ. ऊपर से दूसरी पंक्ति, अतः 53J। इस डिग्री शीट में 78°00′–78°15′ पहला स्तंभ और 30°15′–30°30′ ऊपर से तीसरी पंक्ति है, अतः 53J/3। अंत में 30°20′ इस शीट के दक्षिणी आधे में और 78°05′ पश्चिमी आधे में है, अतः 1:25,000 शीट 53J/3/SW होगी। फ़ाइल में ऐसे चार-पाँच उदाहरण चित्र सहित हल करें।",
"राष्ट्रीय मानचित्र नीति, 2005: इसके बाद भारतीय सर्वेक्षण विभाग दो श्रृंखलाएँ बनाता है—रक्षा श्रृंखला मानचित्र (DSM), जो सुरक्षा आवश्यकताओं के लिए पुरानी प्रणाली में रहते हैं, और खुली श्रृंखला मानचित्र (OSM), जो जनसामान्य और विकास कार्यों के लिए उपलब्ध हैं। खुली श्रृंखला WGS-84 डेटम और UTM प्रक्षेप पर आधारित है तथा इसकी शीट-संख्या प्रणाली अलग है। प्रायोगिक कक्षाओं में दोनों प्रकार की शीटें देखने को मिलती हैं।",
"प्रकार: मापक के आधार पर स्थलाकृतिक मानचित्र बड़े मापक (1:25,000 और 1:50,000), मध्यम मापक (1:2,50,000) और छोटे मापक (1:10,00,000) के होते हैं। उद्देश्य के आधार पर सामान्य स्थलाकृतिक शीटों के अतिरिक्त नगर गाइड मानचित्र, पर्यटन व ट्रेकिंग मानचित्र तथा प्रादेशिक और राज्य मानचित्र भी बनाए जाते हैं। बड़े मापक की शीटें गाँव, पगडंडी और कुएँ तक दिखाती हैं, जबकि छोटे मापक की शीटें केवल मुख्य नदियाँ, नगर और मार्ग।",
"रंग-योजना (चित्र 2): भारतीय टोपोशीटों में भूरे रंग से समोच्च रेखाएँ और रेत के टीले, नीले से नदी, नहर, तालाब और कुएँ, हरे से वन व वनस्पति, पीले से कृषि भूमि, लाल से सड़कें और बस्तियाँ तथा काले से रेलमार्ग, सीमाएँ और अधिकांश नाम दिखाए जाते हैं। फ़ाइल में दी गई शीट का नाम, संख्या, मापक, अक्षांश-देशांतर विस्तार और रंग-योजना की तालिका बनाकर लिखें।"
]],
en:['Indian topographical map system: classification and types', [
"Topographical maps (toposheets) are general maps on large and medium scales that show natural and cultural features together: relief, drainage, vegetation, settlements, roads, railways and administrative boundaries. In India they are prepared by the Survey of India, founded in 1767 and headquartered at Dehradun. Because they rest on actual ground survey, they are the foundation of practical work in geography.",
"Classification by scale: in the older India and Adjacent Countries series, maps fit into an ordered framework. (1) Million sheet: 4° latitude × 4° longitude, scale 1:1,000,000, identified by a number, such as 53. (2) Degree sheet: each million sheet is divided into 16 parts of 1° × 1°, scale 1:250,000, lettered A to P, such as 53J. (3) 1:50,000 sheet: each degree sheet is divided into 16 parts of 15′ × 15′, numbered 1 to 16, such as 53J/3. (4) 1:25,000 sheet: each 15′ sheet is divided into four parts, NW, NE, SW and SE, each 7′30″ × 7′30″, such as 53J/3/NW.",
"Order of numbering (Figure 1): letters and numbers start at the north-west corner and run down the first column from top to bottom, then down the next column. So the first column has A, B, C, D; the second E, F, G, H; the third I, J, K, L; and the fourth M, N, O, P. For example, sheet 53 covers 28°–32° N and 76°–80° E; the Delhi area lies in 53H and the Dehradun area in 53J.",
"Practical: finding the sheet number. Suppose a place lies at 30°20′ N and 78°05′ E. It is within 28°–32° N and 76°–80° E, so the million sheet is 53. 78°–79° E is the third column (I–L) and 30°–31° N the second row from the top, so the degree sheet is 53J. In this degree sheet, 78°00′–78°15′ is the first column and 30°15′–30°30′ the third row from the top, so the sheet is 53J/3. Finally, 30°20′ lies in the southern half and 78°05′ in the western half of this sheet, so the 1:25,000 sheet is 53J/3/SW. Solve four or five such examples with diagrams in your file.",
"National Map Policy, 2005: since then the Survey of India produces two series: Defence Series Maps (DSM), which stay in the older system for security needs, and Open Series Maps (OSM), which are available to the public and for development work. The Open Series is based on the WGS-84 datum and the UTM projection and has its own sheet-numbering system. Practical classes may use sheets of both kinds.",
"Types: by scale, topographical maps are large-scale (1:25,000 and 1:50,000), medium-scale (1:250,000) and small-scale (1:1,000,000). By purpose, besides general topographical sheets there are city guide maps, tourist and trekking maps, and regional and state maps. Large-scale sheets show detail down to villages, footpaths and wells, while small-scale sheets show only main rivers, towns and routes.",
"Colour scheme (Figure 2): Indian toposheets show contours and sand dunes in brown; rivers, canals, tanks and wells in blue; forests and vegetation in green; cultivated land in yellow; roads and settlements in red; and railways, boundaries and most names in black. In your file, record the name, number, scale, latitude–longitude extent and colour scheme of the given sheet in a table."
]]},

/* 4 */ {
hi:['स्थलाकृतिक मानचित्रों की व्याख्या', [
"स्थलाकृतिक मानचित्र की व्याख्या का अर्थ है उसके रंगों, रेखाओं, प्रतीकों और नामों को पढ़कर उस क्षेत्र के धरातल, संसाधनों और मानवीय गतिविधियों का क्रमबद्ध वर्णन करना तथा उनके आपसी संबंध समझाना। अच्छा पाठक मानचित्र देखकर उस क्षेत्र का दृश्य मन में बना लेता है। प्रैक्टिकल में व्याख्या नीचे दिए चरणों में, शीर्षक बनाकर लिखी जाती है।",
"पहला चरण—हाशिया सूचना: शीट के हाशिये में शीट संख्या, नाम, मापक (कथन, प्रदर्शक भिन्न और रेखीय), अक्षांश-देशांतर विस्तार, समोच्च अंतराल, सर्वेक्षण व प्रकाशन वर्ष, चुंबकीय दिक्पात, ज़िले और राज्य, निकटवर्ती शीटों का सूचक तथा रूढ़ चिह्नों की कुंजी दी होती है। इन्हें सबसे पहले लिखें, क्योंकि आगे का पूरा विश्लेषण इन्हीं पर टिका है।",
"दूसरा चरण—रूढ़ चिह्न: सड़क, रेलमार्ग, पगडंडी, नदी, तालाब, कुआँ, वन, बस्ती, त्रिकोणमितीय बिन्दु, तल चिह्न आदि के मानक चिह्न पहचानें (चित्र 1)। मानचित्र पर अनेक लक्षण अपने वास्तविक आकार में नहीं, बल्कि चिह्न के रूप में दिखाए जाते हैं।",
"तीसरा चरण—उच्चावच: समोच्च रेखाओं का अंतराल और आकार देखकर ढाल और स्थलरूप पहचानें (चित्र 2)। संकेंद्रित वृत्ताकार रेखाएँ, जिनके भीतर मान बढ़ता जाए, शंक्वाकार पहाड़ी बताती हैं; किनारों पर सटी हुई और ऊपर खुली रेखाएँ पठार; ऊँचाई की ओर नोक वाली V-आकृतियाँ V-आकार घाटी; निचाई की ओर नोक वाली V-आकृतियाँ पर्वत-स्कंध (स्पर); आपस में मिलती रेखाएँ खड़ी चट्टान; और दो पहाड़ियों के बीच का निचला भाग काठी (सैडल)। सबसे ऊँचा और सबसे निचला बिन्दु, ढाल की सामान्य दिशा और उच्चावच के आधार पर क्षेत्र के भाग लिखें।",
"चौथा चरण—अपवाह और वनस्पति: नदियों के बहाव की दिशा, बारहमासी या मौसमी स्वरूप, अपवाह प्रतिरूप (वृक्षाकार, अरीय, जालीनुमा, समानांतर), नहरें, तालाब और कुएँ लिखें। हरे भाग से वन का विस्तार और घनत्व तथा आरक्षित व संरक्षित वन पहचानें।",
"पाँचवाँ चरण—मानवीय लक्षण: पीले भाग से कृषि भूमि; बस्तियों का आकार, प्रकार (संहत, प्रकीर्ण, रैखिक) और स्थिति; सड़कों, रेलमार्गों और पगडंडियों का जाल; डाकघर, विद्यालय, अस्पताल जैसी सेवाएँ तथा लोगों के संभावित व्यवसाय (कृषि, पशुपालन, वन-उपज, पर्यटन) बताएं।",
"छठा चरण—सहसंबंध: अंत में बताएं कि लक्षण एक-दूसरे को कैसे प्रभावित करते हैं; जैसे बस्तियाँ प्रायः समतल भूमि और जल-स्रोत के निकट हैं, सड़कें घाटियों और कम ढाल वाले मार्गों के साथ चलती हैं, और तीव्र ढाल वाले भाग वन से ढके हैं। व्याख्या का यही भाग सबसे महत्वपूर्ण है, क्योंकि इससे क्षेत्र की भौगोलिक समझ प्रकट होती है।",
"मापन का अभ्यास: दो स्थानों की सीधी दूरी डिवाइडर से और घुमावदार दूरी (सड़क या नदी) धागे से मापकर रेखीय मापक पर पढ़ें। दिशा उत्तर रेखा के सापेक्ष बताएं। औसत ढाल = ऊँचाई का अंतर ÷ क्षैतिज दूरी; जैसे 2 किमी की दूरी में 200 मी का अंतर हो तो ढाल 1:10 होगा। व्याख्या रिपोर्ट इन्हीं शीर्षकों में, छोटे और तथ्यपूर्ण अनुच्छेदों में लिखें तथा साथ में एक छोटा रेखा-चित्र भी बनाएं।"
]],
en:['Interpretation of topographical maps', [
"Interpreting a topographical map means reading its colours, lines, symbols and names to give an orderly account of the area’s land surface, resources and human activities, and to explain how they are related. A good reader can picture the area just by looking at the map. In the practical, the interpretation is written in the steps below, each under its own heading.",
"Step 1, marginal information: the margin of the sheet gives the sheet number and name, the scale (statement, representative fraction and linear), the latitude–longitude extent, the contour interval, the years of survey and publication, the magnetic declination, the districts and state, an index of adjoining sheets and the key to conventional signs. Write these first, because all later analysis depends on them.",
"Step 2, conventional signs: identify the standard signs for roads, railways, footpaths, rivers, tanks, wells, forests, settlements, trig points, bench marks and so on (Figure 1). Many features are shown not at their true size but as signs.",
"Step 3, relief: use the spacing and shape of contours to identify slopes and landforms (Figure 2). Concentric, roughly circular contours with values rising inwards show a conical hill; contours crowded at the edges and open on top show a plateau; V-shapes pointing to higher ground show a V-shaped valley; V-shapes pointing to lower ground show a spur; contours merging together show a cliff; and the low ground between two hills is a saddle. Note the highest and lowest points, the general direction of slope, and divide the area into relief parts.",
"Step 4, drainage and vegetation: describe the direction of river flow, whether streams are perennial or seasonal, the drainage pattern (dendritic, radial, trellis, parallel), and canals, tanks and wells. From the green areas, note the extent and density of forest and identify reserved and protected forests.",
"Step 5, human features: from the yellow areas, note cultivated land; describe the size, type (compact, dispersed, linear) and site of settlements; the network of roads, railways and footpaths; services such as post offices, schools and hospitals; and the likely occupations of the people (farming, herding, forest produce, tourism).",
"Step 6, correlation: finally, explain how the features influence one another; for example, settlements usually lie on level ground near water, roads follow valleys and gentle routes, and steep slopes are under forest. This is the most important part of the interpretation because it shows your geographical understanding of the area.",
"Measurement practice: measure straight distances with dividers and winding distances (along a road or river) with a thread, and read them on the linear scale. Give directions with reference to the north line. Average gradient = difference in height ÷ horizontal distance; for example, a rise of 200 m over 2 km gives a gradient of 1:10. Write the interpretation report under these headings in short, factual paragraphs, and add a small sketch."
]]},

/* 5 */ {
hi:['विभिन्न मानचित्र तैयार करना', [
"स्थलाकृतिक शीट पर अनेक सूचनाएँ एक साथ होती हैं। प्रायोगिक कार्य में किसी एक विषय को अलग करके उसका स्वतंत्र मानचित्र बनाया जाता है। इसके लिए अनुरेखण (ट्रेसिंग) की विधि अपनाई जाती है: ट्रेसिंग पेपर को शीट पर टेप से स्थिर करें, पहले चारों कोने, बॉर्डर और अक्षांश-देशांतर या ग्रिड रेखाएँ उतारें, फिर केवल वांछित लक्षण खींचें। मानचित्र को बड़ा या छोटा करना हो तो वर्ग विधि अपनाएं: मूल पर छोटे वर्ग और नई शीट पर अनुपात में बड़े या छोटे वर्ग बनाकर प्रत्येक वर्ग का विवरण उतारें।",
"वर्ग विधि का उदाहरण (चित्र 3): मान लीजिए 1:50,000 के मानचित्र को दोगुना करना है। मूल पर 1-1 सेमी के वर्ग बनाएं और नई शीट पर उतनी ही संख्या में 2-2 सेमी के वर्ग। दोनों जालों के वर्गों पर एक जैसे अक्षर-अंक (A1, A2…) लिख लें, ताकि कोई वर्ग छूटे नहीं। फिर हर वर्ग में रेखा जिस बिन्दु पर किनारे को काटती है, वही बिन्दु नए वर्ग में उसी अनुपात में अंकित करके जोड़ें। आकार दोगुना होने पर प्रदर्शक भिन्न 1:25,000 हो जाएगी, इसलिए नए मानचित्र पर नया मापक लिखना न भूलें; आधा करने पर वही मानचित्र 1:1,00,000 का होगा। पैंटोग्राफ नामक उपकरण से और आज कंप्यूटर में स्कैन करके भी यही काम किया जाता है।",
"आधार मानचित्र (Base map): यह वह ढाँचा है जिस पर बाकी सभी मानचित्र बनते हैं। इसमें केवल बॉर्डर, अक्षांश-देशांतर, शीट की सीमा, प्रमुख नदी और कुछ मुख्य स्थान होते हैं। इसकी कई प्रतियाँ बनाकर रखें, ताकि सभी विषयक मानचित्र एक ही मापक और आकार के रहें।",
"सूचक मानचित्र (Index map): यह छोटा मानचित्र बताता है कि अध्ययन क्षेत्र किसी बड़े क्षेत्र—ज़िला, राज्य या देश—में कहाँ स्थित है। बड़े क्षेत्र की रूपरेखा बनाकर उसमें अध्ययन क्षेत्र को आयत या गहरे रंग से भर दिया जाता है। टोपोशीट के हाशिये में निकटवर्ती शीटों वाला सूचक भी इसी प्रकार का है।",
"निकटवर्ती शीटों का सूचक बनाना (चित्र 3): अध्ययन वाली शीट को बीच में रखकर उसके चारों ओर की आठ शीटों का 3 × 3 जाल बनाएं और प्रत्येक खाने में शीट संख्या लिखें। उदाहरण के लिए 53J/3 के उत्तर में 53J/2, दक्षिण में 53J/4, पूर्व में 53J/7 और पश्चिम में अगली डिग्री शीट की 53F/15 आती है। इससे पता चलता है कि किसी नदी या सड़क को आगे देखने के लिए कौन-सी शीट चाहिए।",
"अपवाह मानचित्र (Drainage map): सभी नदियाँ, नाले, नहरें, तालाब और झीलें नीले रंग में उतारें। मुख्य नदी मोटी और सहायक धाराएँ पतली रेखा से दिखाएं, बहाव-दिशा तीर से बताएं और जल विभाजक को टूटी रेखा से दर्शाएं। धारा-क्रम ज्ञात करने की स्ट्रहलर विधि (चित्र 1) में जिस धारा में कोई सहायक न मिले वह प्रथम क्रम की होती है; दो प्रथम क्रम की धाराएँ मिलकर द्वितीय क्रम बनाती हैं और इसी प्रकार आगे। छोटे क्रम की धारा मिलने से क्रम नहीं बढ़ता। अंत में अपवाह प्रतिरूप और अपवाह घनत्व पर टिप्पणी लिखें।",
"अपवाह का मात्रात्मक विश्लेषण: अपवाह मानचित्र से कुछ सरल माप भी निकाले जाते हैं। (1) प्रत्येक क्रम की धाराओं की संख्या गिनें। (2) द्विशाखन अनुपात = किसी क्रम की धाराओं की संख्या ÷ अगले ऊँचे क्रम की धाराओं की संख्या; जैसे प्रथम क्रम की 12 और द्वितीय क्रम की 4 धाराएँ हों तो अनुपात 3 होगा। (3) अपवाह घनत्व = सभी धाराओं की कुल लंबाई ÷ बेसिन का क्षेत्रफल (किमी प्रति वर्ग किमी)। अधिक अपवाह घनत्व प्रायः अपारगम्य चट्टानों, विरल वनस्पति और तीव्र ढाल का संकेत देता है, जबकि कम घनत्व पारगम्य चट्टानों और घनी वनस्पति का। इन मानों को तालिका में लिखें।",
"स्थलाकृतिक (उच्चावच) मानचित्र: शीट से सूचक समोच्च रेखाएँ (जैसे हर 100 मी वाली), स्थानिक ऊँचाइयाँ और त्रिकोणमितीय बिन्दु उतारें। फिर स्तर रंजन से ऊँचाई के क्षेत्र रंगें और कुंजी बनाएं। इससे क्षेत्र के पर्वत, घाटियाँ और मैदान साफ़ दिखने लगते हैं।",
"भूमि उपयोग मानचित्र (Land use map): शीट के रंगों और चिह्नों के आधार पर भूमि को वर्गों में बाँटें—वन (हरा), कृषि भूमि (पीला), बस्ती (लाल), जल क्षेत्र (नीला), बंजर, चट्टानी या रेतीली भूमि (भूरा या सफ़ेद) तथा बाग़। प्रत्येक वर्ग की सीमा खींचकर रंग या रेखा-छायांकन भरें और कुंजी में दिखाएं। चाहें तो वर्ग-जाल गिनकर हर वर्ग का अनुमानित प्रतिशत भी निकालें।",
"क्षेत्रफल मापने की वर्ग-जाल विधि: ट्रेसिंग पेपर पर 1-1 सेमी के वर्ग बनाकर भूमि उपयोग मानचित्र पर रखें। किसी वर्ग का आधे से अधिक भाग किसी एक वर्ग (जैसे वन) में हो तो उसे पूरा गिनें और आधे से कम हो तो छोड़ दें। 1:50,000 मापक पर 1 सेमी = 0.5 किमी, अतः 1 वर्ग सेमी = 0.25 वर्ग किमी होता है। गिने गए वर्गों को 0.25 से गुणा करके क्षेत्रफल और कुल क्षेत्रफल से भाग देकर प्रतिशत निकालें; परिणाम को दंड आरेख या वृत्त आरेख से भी दिखाया जा सकता है।",
"बस्ती मानचित्र (Settlement map): सभी गाँवों और नगरों को लाल बिन्दु या आकृति से उतारें। बस्तियों के प्रतिरूप पहचानें (चित्र 2): संहत या गुच्छित (घर पास-पास), प्रकीर्ण या बिखरी (दूर-दूर फैले घर, प्रायः पहाड़ी क्षेत्रों में) और रैखिक (सड़क, नदी या नहर के साथ कतार में)। बस्तियों की स्थिति का जल-स्रोत, समतल भूमि और मार्गों से संबंध लिखें।",
"बस्तियों का आकार और घनत्व: बस्तियों को आकार के अनुसार अलग-अलग माप के बिन्दुओं से दिखाएं—जैसे नगर के लिए बड़ा वृत्त, बड़े गाँव के लिए मध्यम और छोटे गाँव या पुरवे के लिए छोटा बिन्दु। बस्ती घनत्व = बस्तियों की संख्या ÷ क्षेत्रफल (प्रति 100 वर्ग किमी)। बस्तियों की स्थिति को भी वर्गीकृत करें, जैसे नदी-तटीय, सड़क-किनारे, घाटी-तल, ढाल पर या जल-विभाजक पर स्थित बस्तियाँ।",
"परिवहन जाल मानचित्र (Transportation network map): पक्की सड़कें, कच्ची सड़कें, रेलमार्ग, पगडंडियाँ और पुल अलग-अलग रेखा-चिह्नों से उतारें। बस्तियों को बिन्दु (नोड) और मार्गों को कड़ी मानकर देखें कि जाल घना है या विरल, और कौन-से स्थान अधिक जुड़े हुए हैं।",
"जाल की संयोजकता: परिवहन जाल को मापने का एक सरल सूचकांक बीटा सूचकांक है: β = कड़ियों की संख्या ÷ नोडों की संख्या। यदि 10 बस्तियाँ 12 मार्गों से जुड़ी हों तो β = 1.2 होगा। β का मान 1 से कम हो तो जाल सरल और शाखाओं वाला होता है, और 1 से अधिक हो तो जाल में चक्र (लूप) बनते हैं तथा संयोजकता अधिक होती है। सड़क घनत्व (किमी प्रति 100 वर्ग किमी) भी निकालें और लिखें कि उच्चावच और नदियों ने मार्गों की दिशा को कैसे प्रभावित किया है।",
"हर मानचित्र पर शीर्षक, मापक, उत्तर दिशा, कुंजी और स्रोत अवश्य दें तथा नीचे चार-पाँच पंक्तियों में उसकी व्याख्या लिखें। सभी मानचित्र एक ही आधार मानचित्र से बनने के कारण आपस में तुलना योग्य होते हैं।"
]],
en:['Preparation of maps', [
"A topographical sheet carries many kinds of information at once. In practical work, one theme is separated out and drawn as a map of its own. This is done by tracing: fix tracing paper on the sheet with tape, first copy the four corners, the border and the latitude–longitude or grid lines, and then draw only the features you need. To enlarge or reduce a map, use the method of squares: draw small squares on the original and proportionally larger or smaller squares on the new sheet, and copy the detail square by square.",
"Example of the method of squares (Figure 3): suppose a 1:50,000 map is to be enlarged twice. Draw 1 cm squares on the original and the same number of 2 cm squares on the new sheet. Give matching letters and numbers (A1, A2 …) to the squares of both grids so that none is missed. In each square, note where a line cuts the edges, plot the same points in the same proportion in the new square, and join them. Doubling the size makes the representative fraction 1:25,000, so remember to write the new scale; halving it would make the map 1:100,000. The same work can be done with an instrument called a pantograph, and today by scanning on a computer.",
"Base map: the framework on which all other maps are built. It shows only the border, latitudes and longitudes, the sheet boundary, the main river and a few key places. Keep several copies so that all thematic maps have the same scale and size.",
"Index map: a small map showing where the study area lies within a larger area: a district, state or country. Draw the outline of the larger area and mark the study area with a rectangle or a dark fill. The index of adjoining sheets in a toposheet margin is of the same kind.",
"Making an index of adjoining sheets (Figure 3): place the study sheet in the centre of a 3 × 3 grid of the eight sheets around it and write the sheet number in each box. For example, 53J/3 has 53J/2 to the north, 53J/4 to the south, 53J/7 to the east and, to the west, 53F/15 from the next degree sheet. This shows which sheet is needed to follow a river or road beyond the edge.",
"Drainage map: trace all rivers, streams, canals, tanks and lakes in blue. Show the main river with a thick line and tributaries with thin lines, mark the direction of flow with arrows, and show the watershed with a broken line. In Strahler’s method of stream ordering (Figure 1), a stream with no tributary is first order; two first-order streams join to form a second-order stream, and so on. A lower-order stream joining does not raise the order. End with a note on the drainage pattern and drainage density.",
"Measuring drainage: a few simple measures are taken from the drainage map. (1) Count the streams of each order. (2) Bifurcation ratio = number of streams of one order ÷ number of streams of the next higher order; for example, 12 first-order and 4 second-order streams give a ratio of 3. (3) Drainage density = total length of all streams ÷ basin area (km per sq km). A high drainage density usually points to impermeable rocks, thin vegetation and steep slopes; a low density to permeable rocks and dense vegetation. Record these values in a table.",
"Topographic (relief) map: copy the index contours (for example every 100 m), spot heights and trig points from the sheet. Then colour the height zones with layer tints and add a key. The hills, valleys and plains of the area then stand out clearly.",
"Land use map: using the colours and signs on the sheet, divide the land into classes: forest (green), cultivated land (yellow), settlement (red), water (blue), barren, rocky or sandy land (brown or white), and orchards. Draw the boundary of each class, fill it with colour or line shading and show it in the key. You may also estimate the share of each class by counting grid squares.",
"Measuring area by the square-grid method: draw 1 cm squares on tracing paper and lay it over the land use map. Count a square in full if more than half of it falls in one class (say forest) and leave it out if less than half does. At 1:50,000, 1 cm = 0.5 km, so 1 sq cm = 0.25 sq km. Multiply the counted squares by 0.25 to get the area, and divide by the total area to get the percentage; the result can also be shown as a bar or pie diagram.",
"Settlement map: mark all villages and towns with red dots or shapes. Identify settlement patterns (Figure 2): compact or clustered (houses close together), dispersed or scattered (houses spread far apart, common in hilly areas) and linear (in a row along a road, river or canal). Relate the site of settlements to water, level land and routes.",
"Size and density of settlements: show settlements with dots of different sizes, for example a large circle for a town, a medium one for a large village and a small dot for a small village or hamlet. Settlement density = number of settlements ÷ area (per 100 sq km). Also classify the sites of settlements, such as riverside, roadside, valley floor, hill slope or watershed.",
"Transportation network map: draw metalled roads, unmetalled roads, railways, footpaths and bridges with different line symbols. Treating settlements as nodes and routes as links, note whether the network is dense or sparse and which places are best connected.",
"Connectivity of the network: a simple measure of a transport network is the beta index: β = number of links ÷ number of nodes. If 10 settlements are joined by 12 routes, β = 1.2. A value below 1 means a simple, branching network; a value above 1 means the network has circuits (loops) and better connectivity. Also work out road density (km per 100 sq km) and note how relief and rivers have shaped the direction of routes.",
"Every map must have a title, scale, north arrow, key and source, with a four- or five-line interpretation below it. Because all the maps are made from the same base map, they can be compared with one another."
]]}
];

/* ---------------- चित्र | Figures ---------------- */
function hach(cx, cy){
  var s = '';
  [[18, 34, 15, 'k'], [36, 60, 20, 't']].forEach(function(q){
    for (var g = 0; g < 360; g += q[2]){
      var an = g * Math.PI / 180, co = Math.cos(an), si = Math.sin(an);
      s += l((cx + q[0] * co).toFixed(1), (cy + q[0] * 0.8 * si).toFixed(1), (cx + q[1] * co).toFixed(1), (cy + q[1] * 0.8 * si).toFixed(1), q[3]);
    }
  });
  return s;
}
function badge(cx, cy, n){ return c(cx, cy, 10, 'fl c4') + x(cx, cy + 5, String(n), 'b'); }
function rail(x0, y, w){ var s = l(x0, y, x0 + w, y); for (var k = x0 + 5; k < x0 + w; k += 10) s += l(k, y - 5, k, y + 5); return s; }
var st1 = 'stroke-width:1.6', st2 = 'stroke-width:2.8', st3 = 'stroke-width:4.4';

var G = P.figs = [];

/* 1. मानचित्रकला: अवयव और विधि */
G[0] = [
F('चित्र 1. मानचित्र के अनिवार्य अवयव|Figure 1. Essential elements of a map', 680, 400, [
  r(20, 10, 450, 385, 'bx'), r(40, 55, 410, 255, 't'),
  t(250, 40, 'tt', 'h'), badge(40, 34, 1),
  l(143, 55, 143, 310, 't d'), l(245, 55, 245, 310, 't d'), l(348, 55, 348, 310, 't d'),
  l(40, 140, 450, 140, 't d'), l(40, 225, 450, 225, 't d'), badge(160, 70, 3),
  p('M60 80 C120 120 160 100 210 160 S300 250 430 290', 'sk c1'), p('M300 70 C280 120 250 140 222 168', 'sk c1', st1),
  e(355, 120, 38, 24, 'fl lt c6'),
  p('M40 275 L180 240 L330 250 L450 205', 'sk c8'), r(174, 234, 12, 12, 'fl dk c8'), r(324, 244, 12, 12, 'fl dk c8'),
  p('M420 66 L410 98 L420 91 L430 98 Z', 'fl c0'), t(420, 114, 'na', 'b'), badge(442, 76, 2),
  badge(30, 200, 4),
  r(40, 318, 230, 64, 'bx'), badge(282, 330, 5),
  l(50, 334, 78, 334, 'sk c1'), t(84, 339, 'g1', 'l s'), l(150, 334, 178, 334, 'sk c8'), t(184, 339, 'g2', 'l s'),
  r(58, 357, 12, 12, 'fl dk c8'), t(84, 368, 'g3', 'l s'), r(150, 356, 28, 14, 'fl lt c6'), t(184, 368, 'g4', 'l s'),
  r(330, 326, 30, 8, 'fl dk c0'), r(360, 326, 30, 8, 'bx'), r(390, 326, 30, 8, 'fl dk c0'), badge(310, 330, 6),
  x(330, 350, '0', 's'), x(360, 350, '1', 's'), x(390, 350, '2', 's'), x(420, 350, '3', 's'), t(430, 350, 'km', 'l s'),
  x(375, 370, '1 : 50,000', 's'),
  badge(36, 386, 7), t(52, 391, 'src', 'l s'),
  t(490, 40, 'eh', 'l b'),
  badge(500, 70, 1), t(516, 75, 'e1', 'l'), badge(500, 104, 2), t(516, 109, 'e2', 'l'),
  badge(500, 138, 3), t(516, 143, 'e3', 'l'), badge(500, 172, 4), t(516, 177, 'e4', 'l'),
  badge(500, 206, 5), t(516, 211, 'e5', 'l'), badge(500, 240, 6), t(516, 245, 'e6', 'l'),
  badge(500, 274, 7), t(516, 279, 'e7', 'l')
], {tt:'काल्पनिक क्षेत्र: अपवाह व बस्तियाँ|Imaginary area: drainage and settlements', na:'उ|N',
  g1:'नदी|River', g2:'सड़क|Road', g3:'बस्ती|Settlement', g4:'वन|Forest', km:'किमी|km', src:'स्रोत: …  निर्माता: …|Source: …  Drawn by: …',
  eh:'मानचित्र के अवयव|Map elements', e1:'शीर्षक|Title', e2:'उत्तर दिशा-संकेत|North arrow', e3:'अक्षांश-देशांतर / ग्रिड|Lat–long / grid',
  e4:'सीमा रेखा (बॉर्डर)|Border', e5:'संकेत (लीजेंड)|Legend (key)', e6:'मापक|Scale', e7:'स्रोत व निर्माता|Source and author'},
  'मानचित्र सांकेतिक है; अपने हर प्रायोगिक मानचित्र में ये सातों अवयव दें।|A schematic map; give all seven elements on every practical map.'),
F('चित्र 2. मानचित्र बनाने के चरण|Figure 2. Steps in making a map', 680, 190, [
  r(15, 20, 150, 56, 'fl lt c1', 8), t(90, 44, 's1', 'b'), t(90, 65, 'd1', 's'),
  r(185, 20, 150, 56, 'fl lt c1', 8), t(260, 44, 's2', 'b'), t(260, 65, 'd2', 's'),
  r(355, 20, 150, 56, 'fl lt c1', 8), t(430, 44, 's3', 'b'), t(430, 65, 'd3', 's'),
  r(525, 20, 150, 56, 'fl lt c1', 8), t(600, 44, 's4', 'b'), t(600, 65, 'd4', 's'),
  a(165, 48, 183, 48), a(335, 48, 353, 48), a(505, 48, 523, 48),
  p('M600 76 L600 98 L90 98 L90 118', 'ar'),
  r(15, 120, 150, 56, 'fl lt c3', 8), t(90, 144, 's5', 'b'), t(90, 165, 'd5', 's'),
  r(185, 120, 150, 56, 'fl lt c3', 8), t(260, 144, 's6', 'b'), t(260, 165, 'd6', 's'),
  r(355, 120, 150, 56, 'fl lt c3', 8), t(430, 144, 's7', 'b'), t(430, 165, 'd7', 's'),
  r(525, 120, 150, 56, 'fl lt c3', 8), t(600, 144, 's8', 'b'), t(600, 165, 'd8', 's'),
  a(165, 148, 183, 148), a(335, 148, 353, 148), a(505, 148, 523, 148)
], {s1:'1. उद्देश्य तय करें|1. Fix the purpose', d1:'विषय, क्षेत्र, मापक|theme, area, scale',
  s2:'2. आधार सामग्री|2. Base material', d2:'शीट, एटलस, आँकड़े|sheet, atlas, data',
  s3:'3. शीट तैयार करें|3. Prepare sheet', d3:'हाशिया, बॉर्डर|margin, border',
  s4:'4. पेंसिल खाका|4. Pencil outline', d4:'हल्की रेखाएँ|light lines',
  s5:'5. विवरण भरें|5. Add details', d5:'चिह्न, रंग|symbols, colours',
  s6:'6. नाम लिखें|6. Lettering', d6:'स्थान, नदी, ऊँचाई|places, rivers, heights',
  s7:'7. स्याही व रंग|7. Ink and colour', d7:'अंतिम रूप|final copy',
  s8:'8. अवयव पूरे करें|8. Map elements', d8:'शीर्षक, मापक, कुंजी|title, scale, key'})
];

/* 2. उच्चावच निरूपण */
G[1] = [
F('चित्र 1. उच्चावच दिखाने की विधियाँ|Figure 1. Methods of showing relief', 680, 345, [
  r(10, 10, 160, 165, 't', 6), r(180, 10, 160, 165, 't', 6), r(350, 10, 160, 165, 't', 6), r(520, 10, 160, 165, 't', 6),
  hach(90, 92),
  e(260, 95, 64, 50, 'k'), e(262, 90, 44, 34, 'k'), e(265, 85, 22, 16, 'k'),
  x(260, 140, '100', 's'), x(262, 119, '200', 's'), x(265, 90, '300', 's'),
  e(430, 95, 64, 50, 'k d'), e(432, 90, 44, 34, 'k d'), e(435, 85, 22, 16, 'k d'),
  e(600, 95, 64, 50, 'fl lt c6'), e(602, 90, 44, 34, 'fl c4'), e(605, 85, 22, 16, 'fl dk c2'),
  t(90, 195, 'm1', 'b'), t(260, 195, 'm2', 'b'), t(430, 195, 'm3', 'b'), t(600, 195, 'm4', 'b'),
  r(95, 210, 160, 100, 't', 6), r(265, 210, 160, 100, 't', 6), r(435, 210, 160, 100, 't', 6),
  c(150, 245, 3, 'dt'), x(158, 250, '1245', 'l'), c(185, 280, 3, 'dt'), x(193, 285, '987', 'l'),
  x(345, 245, 'BM 345.2', 'b'), l(330, 268, 360, 268), p('M345 268 L345 294 M345 268 L334 292 M345 268 L356 292', 'k'),
  p('M505 248 L493 272 L517 272 Z', 'fl dk c8'), x(523, 270, '2032', 'l'),
  t(175, 330, 'm5', 'b'), t(345, 330, 'm6', 'b'), t(515, 330, 'm7', 'b')
], {m1:'हैश्यूर|Hachures', m2:'समोच्च रेखाएँ|Contours', m3:'आकृति रेखाएँ|Form lines', m4:'स्तर रंजन|Layer tints',
  m5:'स्थानिक ऊँचाई|Spot heights', m6:'तल चिह्न|Bench mark', m7:'त्रिकोणमितीय बिन्दु|Trig point'},
  'एक ही काल्पनिक पहाड़ी, अलग-अलग विधियाँ; ऊँचाई मीटर में, सांकेतिक।|One imaginary hill, different methods; heights in metres, schematic.'),
F('चित्र 2. स्थानिक ऊँचाइयों से समोच्च रेखाएँ खींचना (अंतर्वेशन)|Figure 2. Drawing contours from spot heights (interpolation)', 680, 280, [
  l(60, 40, 300, 40, 't d'), l(60, 120, 300, 120, 't d'), l(60, 200, 300, 200, 't d'),
  l(60, 40, 60, 200, 't d'), l(140, 40, 140, 200, 't d'), l(220, 40, 220, 200, 't d'), l(300, 40, 300, 200, 't d'),
  p('M113 40 Q85 80 80 120 Q100 170 140 200', 'sk c2'),
  p('M160 40 L140 80 L120 120 L140 147 L220 200 L300 173', 'sk c2'),
  p('M200 40 L167 120 L220 160 L300 120', 'sk c2'),
  x(113, 28, '100', 's b'), x(160, 28, '120', 's b'), x(200, 28, '140', 's b'),
  [[60,40,80],[140,40,110,1],[220,40,150],[300,40,170],[60,120,90],[140,120,130],[220,120,160],[300,120,140],[60,200,70],[140,200,100],[220,200,120],[300,200,110]].map(function(q){
    return c(q[0], q[1], 3.5, 'dt') + (q[3] ? x(q[0] - 5, q[1] + 16, String(q[2]), 'r s') : x(q[0] + 5, q[1] + 16, String(q[2]), 'l s'));
  }).join(''),
  t(180, 245, 'cap', 's'),
  t(520, 60, 'rt', 'b'),
  l(400, 110, 640, 110), l(400, 103, 400, 117), l(460, 103, 460, 117), l(520, 103, 520, 117), l(580, 103, 580, 117), l(640, 103, 640, 117),
  x(400, 96, '100', 's'), x(460, 96, '110', 's'), x(520, 96, '120', 's'), x(580, 96, '130', 's'), x(640, 96, '140', 's'),
  c(520, 110, 6, 'fl c2'), x(400, 136, 'A', 'b'), x(640, 136, 'B', 'b'),
  t(390, 170, 'e1', 'l s'), t(390, 192, 'e2', 'l s'), t(390, 214, 'e3', 'l s'), t(390, 236, 'e4', 'l s'), t(390, 258, 'e5', 'l s')
], {cap:'समोच्च अंतराल = 20 मी|Contour interval = 20 m', rt:'अंतर्वेशन (इंटरपोलेशन)|Interpolation',
  e1:'A = 100 मी, B = 140 मी|A = 100 m, B = 140 m', e2:'A–B को 4 बराबर भागों में बाँटें|Divide A–B into 4 equal parts',
  e3:'(हर भाग = 10 मी)|(each part = 10 m)', e4:'120 मी ठीक बीच में आता है|120 m lies exactly midway',
  e5:'समान मान के बिन्दु चिकनी रेखा से जोड़ें|Join equal values with a smooth line'},
  'बिन्दुओं के अंक स्थानिक ऊँचाइयाँ (मी) हैं; भूरी रेखाएँ खींची गई समोच्च रेखाएँ।|Numbers at points are spot heights (m); brown lines are the contours drawn.'),
F('चित्र 3. समोच्च मानचित्र से अनुप्रस्थ काट (प्रोफ़ाइल)|Figure 3. Cross-section (profile) from a contour map', 680, 345, [
  e(170, 130, 125, 85), e(170, 130, 95, 64), e(170, 130, 65, 43), e(170, 130, 35, 22),
  x(170, 200, '100', 's'), x(170, 181, '200', 's'), x(170, 161, '300', 's'), x(170, 122, '400', 's'),
  l(30, 130, 310, 130, 'sk c8'), x(22, 135, 'A', 'b'), x(320, 135, 'B', 'b'),
  [45, 75, 105, 135, 205, 235, 265, 295].map(function(px){ return c(px, 130, 3, 'dt'); }).join(''),
  t(170, 245, 'm', 'b'),
  l(380, 290, 650, 290), l(380, 150, 380, 290),
  [[100, 260], [200, 220], [300, 180], [400, 140]].map(function(q){ return l(375, q[1], 380, q[1]) + x(370, q[1] + 5, String(q[0]), 'r s'); }).join(''),
  [[385, 260], [415, 220], [445, 180], [475, 140], [545, 140], [575, 180], [605, 220], [635, 260]].map(function(q){ return l(q[0], 290, q[0], q[1], 't d') + c(q[0], q[1], 3.5, 'fl dk c2'); }).join(''),
  p('M375 272 L385 260 L415 220 L445 180 L475 140 Q510 112 545 140 L575 180 L605 220 L635 260 L645 272', 'sk c2'),
  x(375, 308, 'A', 'b'), x(645, 308, 'B', 'b'), t(515, 40, 'pt', 'b'), t(515, 62, 'ps', 's'), v(326, 220, 'vh', 's'),
  t(515, 334, 'hs', 's')
], {m:'समोच्च मानचित्र और काट-रेखा AB|Contour map and section line AB', pt:'अनुप्रस्थ काट A–B|Cross-section A–B',
  ps:'चोटी को अनुमान से गोलाई दी गई|Summit rounded off by judgement', vh:'ऊँचाई (मी)|Height (m)',
  hs:'क्षैतिज मापक = मानचित्र का मापक|Horizontal scale = map scale'},
  'कटान बिन्दु (काले) पट्टी पर उतारे गए; हर बिन्दु से उसकी ऊँचाई तक लंब खींचा गया। ऊर्ध्वाधर अतिशयोक्ति = क्षैतिज मापक ÷ ऊर्ध्वाधर मापक।|Crossing points (black) were transferred with a paper strip; a perpendicular rises from each to its height. Vertical exaggeration = horizontal scale ÷ vertical scale.')
];

/* 3. भारतीय स्थलाकृतिक मानचित्र प्रणाली */
G[2] = [
F('चित्र 1. टोपोशीट की अंकन प्रणाली|Figure 1. Toposheet numbering system', 680, 305, [
  (function(){
    var s = '', LT = 'ABCDEFGHIJKLMNOP';
    for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++){
      var X = 50 + i * 50, Y = 50 + j * 50;
      s += r(X, Y, 50, 50, i === 2 && j === 1 ? 'fl c4' : 'bx') + x(X + 25, Y + 31, LT[i * 4 + j], 'b');
      var X2 = 290 + i * 50;
      s += r(X2, Y, 50, 50, i === 0 && j === 2 ? 'fl c3' : 'bx') + x(X2 + 25, Y + 31, String(i * 4 + j + 1));
    }
    return s;
  })(),
  r(290, 50, 200, 200, 'sk c4'),
  r(520, 80, 70, 70, 'bx'), r(590, 80, 70, 70, 'bx'), r(520, 150, 70, 70, 'fl lt c8'), r(590, 150, 70, 70, 'bx'), r(520, 80, 140, 140, 'sk c3'),
  x(555, 121, 'NW', 'b'), x(625, 121, 'NE', 'b'), x(555, 191, 'SW', 'b'), x(625, 191, 'SE', 'b'),
  a(255, 150, 284, 150), a(495, 150, 514, 150),
  x(44, 64, '32°', 'r s'), x(46, 252, '28°', 'r s'), x(50, 40, '76°', 's'), x(250, 40, '80°', 's'),
  t(150, 272, 'a1', 'b'), t(150, 292, 'a2', 's'), t(390, 272, 'b1', 'b'), t(390, 292, 'b2', 's'), t(590, 272, 'c1', 'b'), t(590, 292, 'c2', 's')
], {a1:'53 — 4° × 4°|53 — 4° × 4°', a2:'1:10,00,000 · 16 भाग A–P|1:1,000,000 · 16 parts A–P',
  b1:'53J — 1° × 1°|53J — 1° × 1°', b2:'1:2,50,000 · 16 भाग 1–16|1:250,000 · 16 parts 1–16',
  c1:'53J/3 — 15′ × 15′|53J/3 — 15′ × 15′', c2:'1:50,000 → 4 भाग (1:25,000)|1:50,000 → 4 parts (1:25,000)'},
  'अक्षर और अंक उत्तर-पश्चिम कोने से स्तंभवार ऊपर से नीचे बढ़ते हैं। उदाहरण: 30°20′ उ., 78°05′ पू. → 53J/3/SW।|Letters and numbers run column-wise from the north-west corner, top to bottom. Example: 30°20′ N, 78°05′ E → 53J/3/SW.'),
F('चित्र 2. टोपोशीट की रंग-योजना|Figure 2. Colour scheme of a toposheet', 680, 262, [
  p('M30 30 Q45 16 60 30 T90 30', 'sk c2'), t(110, 35, 'k1', 'l'),
  p('M30 70 Q45 56 60 70 T90 70', 'sk c1'), t(110, 75, 'k2', 'l'),
  r(30, 98, 60, 22, 'fl c6'), t(110, 115, 'k3', 'l'),
  r(30, 138, 60, 22, 'fl c4'), t(110, 155, 'k4', 'l'),
  r(30, 186, 60, 8, 'fl dk c8'), t(110, 195, 'k5', 'l'),
  rail(30, 230, 60), t(110, 235, 'k6', 'l')
], {k1:'भूरा — समोच्च रेखाएँ, रेत के टीले|Brown — contours, sand dunes', k2:'नीला — नदी, नहर, तालाब, कुएँ|Blue — rivers, canals, tanks, wells',
  k3:'हरा — वन एवं वनस्पति|Green — forest and vegetation', k4:'पीला — कृषि भूमि|Yellow — cultivated land',
  k5:'लाल — सड़कें, बस्तियाँ|Red — roads, settlements', k6:'काला — रेलमार्ग, सीमाएँ, नाम|Black — railways, boundaries, names'},
  'सांकेतिक; किसी भी शीट पर रंगों की पुष्टि उसकी कुंजी से करें।|Schematic; always confirm colours with the key of the sheet.')
];

/* 4. टोपोशीट की व्याख्या */
G[3] = [
F('चित्र 1. प्रमुख रूढ़ चिह्न|Figure 1. Common conventional signs', 680, 250, (function(){
  var out = [], rows = [
    function(x0, y){ return r(x0, y - 4, 60, 8, 'fl dk c8'); },
    function(x0, y){ return p('M' + x0 + ' ' + (y - 4) + 'L' + (x0 + 60) + ' ' + (y - 4), 'sk d c8', 'stroke-width:1.5') + p('M' + x0 + ' ' + (y + 4) + 'L' + (x0 + 60) + ' ' + (y + 4), 'sk d c8', 'stroke-width:1.5'); },
    function(x0, y){ return rail(x0, y, 60); },
    function(x0, y){ return p('M' + x0 + ' ' + y + 'L' + (x0 + 60) + ' ' + y, 'sk d c8', 'stroke-width:1.3'); },
    function(x0, y){ return p('M' + x0 + ' ' + y + ' Q' + (x0 + 15) + ' ' + (y - 12) + ' ' + (x0 + 30) + ' ' + y + ' T' + (x0 + 60) + ' ' + y, 'sk c1'); },
    function(x0, y){ return e(x0 + 30, y, 26, 9, 'fl c1'); },
    function(x0, y){ return c(x0 + 30, y, 5, 'fl c1'); },
    function(x0, y){ return r(x0 + 12, y - 8, 8, 8, 'fl dk c8') + r(x0 + 24, y - 4, 8, 8, 'fl dk c8') + r(x0 + 36, y - 9, 8, 8, 'fl dk c8') + r(x0 + 20, y + 5, 8, 8, 'fl dk c8') + r(x0 + 34, y + 3, 8, 8, 'fl dk c8'); },
    function(x0, y){ return r(x0, y - 10, 60, 20, 'fl lt c6') + c(x0 + 12, y, 4, 'fl c6') + c(x0 + 30, y - 3, 4, 'fl c6') + c(x0 + 48, y + 2, 4, 'fl c6'); },
    function(x0, y){ return r(x0, y - 10, 60, 20, 'fl lt c4'); },
    function(x0, y){ return p('M' + (x0 + 20) + ' ' + (y - 10) + 'L' + (x0 + 12) + ' ' + (y + 5) + 'L' + (x0 + 28) + ' ' + (y + 5) + 'Z', 'fl dk c8') + x(x0 + 34, y + 5, '2032', 'l s'); },
    function(x0, y){ return x(x0 + 30, y + 5, 'BM 345.2', 's b'); }
  ];
  rows.forEach(function(fn, k){
    var x0 = k < 6 ? 20 : 360, y = 30 + (k % 6) * 38;
    out.push(fn(x0, y), t(x0 + 78, y + 5, 'g' + (k + 1), 'l'));
  });
  return out;
})(), {g1:'पक्की सड़क|Metalled road', g2:'कच्ची सड़क|Unmetalled road', g3:'रेलमार्ग|Railway', g4:'पगडंडी|Footpath',
  g5:'नदी / नाला|River / stream', g6:'तालाब|Tank', g7:'कुआँ|Well', g8:'बस्ती (गाँव)|Settlement (village)',
  g9:'वन|Forest', g10:'कृषि भूमि|Cultivated land', g11:'त्रिकोणमितीय बिन्दु|Trig point', g12:'तल चिह्न|Bench mark'},
  'सरलीकृत, सांकेतिक चिह्न; वास्तविक शीट की कुंजी अवश्य देखें।|Simplified, schematic signs; always check the key of the actual sheet.'),
F('चित्र 2. समोच्च रेखाओं से स्थलरूपों की पहचान|Figure 2. Identifying landforms from contours', 680, 385, [
  r(5, 10, 216, 150, 't', 6), r(232, 10, 216, 150, 't', 6), r(459, 10, 216, 150, 't', 6),
  r(5, 200, 216, 150, 't', 6), r(232, 200, 216, 150, 't', 6), r(459, 200, 216, 150, 't', 6),
  c(113, 85, 58), c(113, 85, 42), c(113, 85, 26), c(113, 85, 10), c(113, 85, 2.5, 'dt'),
  e(340, 85, 95, 62), e(340, 85, 88, 56), e(340, 85, 81, 50), t(340, 90, 'ft', 's'),
  [50, 85, 120].map(function(y0, k){ return p('M472 ' + (y0 + 12) + 'L567 ' + (y0 - 22) + 'L662 ' + (y0 + 12), 'k') + x(650, y0, String(300 - k * 100), 's'); }).join(''),
  p('M567 28 L567 152', 'sk c1'),
  [240, 275, 310].map(function(y0, k){ return p('M18 ' + (y0 - 12) + 'L113 ' + (y0 + 22) + 'L208 ' + (y0 - 12), 'k') + x(32, y0 + 8, String(300 - k * 100), 's'); }).join(''),
  p('M245 235 C300 235 320 275 345 275', 'k'), p('M245 275 L345 275', 'k'), p('M245 315 C300 315 320 275 345 275', 'k'), p('M345 275 L440 275', 'k'),
  c(517, 275, 30), c(517, 275, 14), c(617, 275, 30), c(617, 275, 14), e(567, 275, 100, 55), x(567, 281, '×', 'b'),
  t(113, 180, 'f1', 'b'), t(340, 180, 'f2', 'b'), t(567, 180, 'f3', 'b'),
  t(113, 370, 'f4', 'b'), t(340, 370, 'f5', 'b'), t(567, 370, 'f6', 'b')
], {ft:'समतल शीर्ष|Flat top', f1:'शंक्वाकार पहाड़ी|Conical hill', f2:'पठार|Plateau', f3:'V-आकार घाटी|V-shaped valley',
  f4:'पर्वत-स्कंध (स्पर)|Spur', f5:'खड़ी चट्टान (क्लिफ़)|Cliff', f6:'काठी (सैडल)|Saddle (col)'},
  'घाटी में V की नोक ऊँचाई की ओर, स्पर में निचाई की ओर होती है; मान मीटर में।|In a valley the V points to higher ground, in a spur to lower ground; values in metres.')
];

/* 5. मानचित्र तैयार करना */
G[4] = [
F('चित्र 1. अपवाह मानचित्र और स्ट्रहलर धारा-क्रम|Figure 1. Drainage map and Strahler stream order', 680, 325, [
  p('M20 60 Q40 10 160 15 Q300 10 340 50 Q365 150 300 250 Q245 312 200 312 Q150 305 90 262 Q20 205 20 60 Z', 't d'),
  p('M60 45 L110 110', 'sk c1', st1), p('M150 32 L110 110', 'sk c1', st1), p('M265 35 L230 100', 'sk c1', st1), p('M318 70 L230 100', 'sk c1', st1),
  p('M330 190 L188 250', 'sk c1', st1), p('M55 215 L179 225', 'sk c1', st1),
  p('M110 110 L170 190', 'sk c1', st2), p('M230 100 L170 190', 'sk c1', st2),
  p('M170 190 L200 300', 'sk c1', st3),
  x(74, 88, '1', 'b'), x(140, 72, '1', 'b'), x(258, 70, '1', 'b'), x(280, 100, '1', 'b'), x(262, 236, '1', 'b'), x(116, 212, '1', 'b'),
  x(126, 160, '2', 'b'), x(214, 152, '2', 'b'), x(212, 286, '3', 'b'),
  t(380, 40, 'h', 'l b'),
  p('M380 70 L420 70', 'sk c1', st1), t(430, 75, 'o1', 'l s'),
  p('M380 100 L420 100', 'sk c1', st2), t(430, 105, 'o2', 'l s'),
  p('M380 130 L420 130', 'sk c1', st3), t(430, 135, 'o3', 'l s'),
  l(380, 160, 420, 160, 't d'), t(430, 165, 'o4', 'l s'),
  t(380, 205, 'n1', 'l s'), t(380, 225, 'n2', 'l s')
], {h:'स्ट्रहलर धारा-क्रम|Strahler stream order', o1:'क्रम 1: जिसमें कोई सहायक न मिले|Order 1: no tributary',
  o2:'क्रम 2: दो क्रम-1 धाराएँ मिलें|Order 2: two order-1 streams join', o3:'क्रम 3: दो क्रम-2 धाराएँ मिलें|Order 3: two order-2 streams join',
  o4:'जल विभाजक|Watershed (divide)', n1:'छोटे क्रम की धारा मिलने से क्रम|A lower-order stream joining does',
  n2:'नहीं बढ़ता (नीचे की दो धाराएँ देखें)।|not raise the order (see lower streams).'},
  'काल्पनिक बेसिन; रेखा की मोटाई धारा-क्रम के अनुसार।|Imaginary basin; line width follows stream order.'),
F('चित्र 2. बस्ती प्रतिरूप और परिवहन चिह्न|Figure 2. Settlement patterns and transport symbols', 690, 215, [
  r(10, 10, 160, 160, 't', 6), r(180, 10, 160, 160, 't', 6), r(350, 10, 160, 160, 't', 6), r(520, 10, 165, 160, 't', 6),
  [[-12,-12],[0,-14],[12,-10],[-16,0],[-4,-2],[8,2],[18,-2],[-10,12],[2,12],[14,14],[-2,24],[-22,14]].map(function(d){ return r(86 + d[0], 86 + d[1], 8, 8, 'fl dk c8'); }).join(''),
  [[-55,-50],[-10,-60],[40,-45],[-60,0],[-5,-15],[55,5],[-40,45],[15,35],[60,55],[-15,62]].map(function(d){ return r(256 + d[0], 86 + d[1], 8, 8, 'fl dk c8'); }).join(''),
  l(360, 90, 500, 90, 'sk c8'),
  [0,1,2,3,4,5,6,7].map(function(k){ return r(366 + k * 16, k % 2 ? 98 : 74, 8, 8, 'fl dk c8'); }).join(''),
  r(530, 36, 45, 7, 'fl dk c8'), t(582, 44, 'r1', 'l s'),
  p('M530 71 L575 71', 'sk d c8', 'stroke-width:1.5'), p('M530 79 L575 79', 'sk d c8', 'stroke-width:1.5'), t(582, 80, 'r2', 'l s'),
  rail(530, 110, 45), t(582, 115, 'r3', 'l s'),
  p('M530 145 L575 145', 'sk d c8', 'stroke-width:1.3'), t(582, 150, 'r4', 'l s'),
  t(90, 192, 'p1', 'b'), t(260, 192, 'p2', 'b'), t(430, 192, 'p3', 'b'), t(602, 192, 'p4', 'b')
], {p1:'संहत (गुच्छित)|Compact (clustered)', p2:'प्रकीर्ण (बिखरी)|Dispersed', p3:'रैखिक|Linear', p4:'परिवहन चिह्न|Transport symbols',
  r1:'पक्की सड़क|Metalled road', r2:'कच्ची सड़क|Unmetalled road', r3:'रेलमार्ग|Railway', r4:'पगडंडी|Footpath'},
  'लाल वर्ग = मकान/बस्ती; सांकेतिक आरेख।|Red squares = houses/settlement; schematic diagram.'),
F('चित्र 3. निकटवर्ती शीटों का सूचक और वर्ग विधि से मानचित्र बड़ा करना|Figure 3. Index of adjoining sheets and enlarging a map by squares', 680, 290, [
  [['53F/14', '53J/2', '53J/6'], ['53F/15', '53J/3', '53J/7'], ['53F/16', '53J/4', '53J/8']].map(function(row, j){
    return row.map(function(sh, i){ var X = 20 + i * 70, Y = 40 + j * 50; return r(X, Y, 70, 50, i === 1 && j === 1 ? 'fl c4' : 'bx') + x(X + 35, Y + 30, sh, i === 1 && j === 1 ? 'b' : 's'); }).join('');
  }).join(''),
  t(125, 25, 'ix', 'b'), t(125, 212, 'ixn', 's'), x(125, 232, '↑ N', 's'),
  (function(){ var s = ''; for (var k = 0; k <= 4; k++){ s += l(270 + k * 25, 90, 270 + k * 25, 190, 't') + l(270, 90 + k * 25, 370, 90 + k * 25, 't') + l(430 + k * 50, 40, 430 + k * 50, 240, 't') + l(430, 40 + k * 50, 630, 40 + k * 50, 't'); } return s; })(),
  p('M270 160 C295 140 310 110 340 120 S360 100 370 95', 'sk c1'),
  p('M430 180 C480 140 510 80 570 100 S610 60 630 50', 'sk c1'),
  a(380, 140, 420, 140),
  t(320, 215, 'o1', 'b'), t(320, 235, 'o2', 's'), t(530, 262, 'n1', 'b'), t(530, 282, 'n2', 's')
], {ix:'शीट 53J/3 का सूचक|Index to sheet 53J/3', ixn:'बीच में अध्ययन वाली शीट|Study sheet in the centre',
  o1:'मूल मानचित्र|Original map', o2:'1 सेमी के वर्ग · 1:50,000|1 cm squares · 1:50,000',
  n1:'दोगुना बड़ा मानचित्र|Map enlarged twice', n2:'2 सेमी के वर्ग · 1:25,000|2 cm squares · 1:25,000'},
  'हर वर्ग में रेखा जहाँ किनारे काटती है, वही बिन्दु बड़े वर्ग में उसी अनुपात में उतारें; नया मापक अवश्य लिखें।|Copy, square by square, the points where a line cuts the edges, in the same proportion; always write the new scale.')
];
})(window.BHUGOL = window.BHUGOL || {});
