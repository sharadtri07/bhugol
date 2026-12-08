/* भूगोल अध्ययन — MA सेमेस्टर III प्रायोगिक: टॉपिक 1–3 के नोट्स और चित्र
 * (विषयक मानचित्रण एवं प्रादेशिक विश्लेषण: विषयक मानचित्र, प्रादेशिक एटलस, कृषि-जलवायु क्षेत्र विश्लेषण)।
 * BHUGOL.PRACTICAL.ma3.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…]।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK) and practical-ma3.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma3;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, v = K.v, F = K.F;
var N = P.notes = P.notes || [], G = P.figs = P.figs || [];

/* दो पंक्तियों वाला डिब्बा */
function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}
/* उत्तर दिशा का तीर */
function north(cx, y0){ return p('M' + cx + ' ' + y0 + 'L' + (cx + 9) + ' ' + (y0 + 30) + 'L' + cx + ' ' + (y0 + 23) + 'L' + (cx - 9) + ' ' + (y0 + 30) + 'Z', 'fl dk c0') + x(cx, y0 + 48, 'N', 'b'); }
/* आलेखी मापक */
function scaleBar(x0, y0, seg, n){ var s = ''; for (var i = 0; i < n; i++) s += r(x0 + i * seg, y0, seg, 8, i % 2 ? 'bx' : 'fl dk c0'); return s; }
/* 4 × 3 इकाइयों का ग्रिड; cls[i] = वर्ग-रंग */
function grid(x0, y0, w, h, cls){ return cls.map(function(k, i){ return r(x0 + (i % 4) * w, y0 + Math.floor(i / 4) * h, w, h, k); }).join(''); }

/* ---------- 1. विषयक मानचित्र ---------- */
N[0] = {
hi:['विषयक मानचित्र', [
"विषयक मानचित्र वह मानचित्र है जो किसी एक विषय या चर के स्थानिक वितरण को स्पष्ट रूप से दिखाने के लिए बनाया जाता है, जैसे जनसंख्या घनत्व, साक्षरता, वर्षा, फ़सल, मृदा या उद्योग। सामान्य संदर्भ मानचित्र (जैसे स्थलाकृतिक मानचित्र) एक साथ अनेक वस्तुएँ दिखाता है—सड़कें, नदियाँ, बस्तियाँ और समोच्च रेखाएँ। इसके विपरीत विषयक मानचित्र में आधार मानचित्र जान-बूझकर हल्का रखा जाता है ताकि पाठक का ध्यान केवल चुने हुए विषय पर रहे। प्रादेशिक भूगोल में किसी प्रदेश की भौतिक, आर्थिक और सामाजिक विशेषताओं को समझने, उनकी आपस में तुलना करने और नियोजन के लिए समस्याग्रस्त क्षेत्र पहचानने में ये मानचित्र सबसे उपयोगी साधन हैं।",
"विषयक मानचित्रों के प्रकार (चित्र 1): आँकड़ों की प्रकृति के आधार पर ये दो वर्गों में बाँटे जाते हैं। गुणात्मक मानचित्र केवल यह बताते हैं कि किसी स्थान पर ‘क्या’ है, उसकी मात्रा नहीं—जैसे मृदा के प्रकार, प्राकृतिक वनस्पति या भाषा-क्षेत्र। इनमें अलग-अलग रंग या प्रतीक प्रयोग होते हैं जिनमें कम-अधिक का भाव नहीं होता। मात्रात्मक मानचित्र ‘कितना’ बताते हैं। इनकी प्रमुख विधियाँ हैं: (1) वर्णमात्री (कोरोप्लेथ) विधि, जिसमें प्रशासनिक इकाइयों को मान के वर्ग के अनुसार छाया दी जाती है; (2) बिन्दु विधि, जिसमें प्रत्येक बिन्दु एक निश्चित मात्रा दर्शाता है; (3) सममान रेखा (आइसोप्लेथ) विधि, जिसमें समान मान वाले स्थानों को रेखाओं से जोड़ा जाता है, जैसे समवर्षा और समताप रेखाएँ; (4) आनुपातिक प्रतीक विधि, जिसमें वृत्त या वर्ग का आकार मात्रा के अनुपात में होता है; और (5) प्रवाह मानचित्र, जिसमें रेखा की मोटाई वस्तुओं या लोगों की आवाजाही की मात्रा दिखाती है।",
"वर्णमात्री मानचित्र बनाना (चित्र 2): पहला नियम यह है कि कुल संख्या के स्थान पर दर या अनुपात प्रयोग करें, जैसे प्रति वर्ग किलोमीटर घनत्व या प्रतिशत साक्षरता; कुल संख्या दिखाने पर बड़े क्षेत्रफल वाली इकाइयाँ बिना कारण गहरी दिखेंगी। दूसरा, वर्गों की संख्या सामान्यतः 4 से 6 रखें। तीसरा, वर्गीकरण की विधि चुनें—समान अंतराल (परिसर को वर्गों की संख्या से भाग), मात्रा या चतुर्थक विधि (हर वर्ग में लगभग बराबर इकाइयाँ) अथवा प्राकृतिक विभाजन (जेंक्स विधि), जो आँकड़ों के स्वाभाविक अंतरालों पर सीमा रखती है। चौथा, एक ही रंग की हल्की से गहरी छायाएँ लें: कम मान हल्का, अधिक मान गहरा। उदाहरण: 12 काल्पनिक इकाइयों की साक्षरता 58% से 89% है। परिसर 31 है; चार वर्गों के लिए अंतराल लगभग 8 रखने पर वर्ग बनते हैं 58–65, 66–73, 74–81 और 82–89 प्रतिशत।",
"बिन्दु विधि और आनुपातिक वृत्त (चित्र 3): बिन्दु विधि में सबसे महत्वपूर्ण निर्णय बिन्दु का मान है। मान इतना रखें कि सघन क्षेत्रों में बिन्दु आपस में पूरी तरह न मिल जाएँ और विरल क्षेत्रों में भी कुछ बिन्दु दिखें। बिन्दु प्रशासनिक केन्द्र पर नहीं, बल्कि वास्तविक स्थिति पर रखे जाते हैं—जैसे फ़सल का बिन्दु कृषि भूमि पर, वन या बंजर भूमि पर नहीं। आनुपातिक वृत्त में वृत्त का क्षेत्रफल मात्रा के अनुपात में होना चाहिए, इसलिए त्रिज्या मात्रा के वर्गमूल के अनुपात में ली जाती है: r = k × √V। उदाहरण: नगर A की जनसंख्या 4 लाख और नगर B की 1 लाख है। यदि B के वृत्त की त्रिज्या 0.5 सेमी है, तो A की त्रिज्या 0.5 × √4 = 1 सेमी होगी, 2 सेमी नहीं।",
"मानचित्र के अनिवार्य अंग (चित्र 4): हर विषयक मानचित्र पर ये अंग होने चाहिए—(1) शीर्षक, जो बताए कि क्या, कहाँ और किस वर्ष का है; (2) सूचक या लीजेंड, जिसमें सभी वर्ग और प्रतीक स्पष्ट हों; (3) मापक, जिसमें आलेखी मापक बेहतर है क्योंकि मानचित्र छोटा-बड़ा करने पर भी वह सही रहता है; (4) उत्तर दिशा; (5) आँकड़ों का स्रोत और वर्ष; तथा (6) बनाने वाले का नाम और तिथि। GIS से बने मानचित्र पर प्रक्षेप का नाम भी लिखना अच्छा है। अक्षर साफ़ हों और आधार मानचित्र की रेखाएँ विषय से अधिक प्रमुख न हों।",
"GIS में कार्य-विधि और साइबर सुरक्षा: QGIS जैसे निःशुल्क, मुक्त-स्रोत सॉफ़्टवेयर में ज़िलों की सीमा-फ़ाइल (शेपफ़ाइल) को आँकड़ों की सारणी (CSV) से ज़िले के कोड द्वारा जोड़ा (join) जाता है, फिर ‘Graduated’ शैली में वर्गीकरण विधि और रंग चुने जाते हैं, और अंत में ‘Print Layout’ में शीर्षक, सूचक, मापक और उत्तर दिशा जोड़े जाते हैं। आँकड़े और सीमा-फ़ाइलें केवल आधिकारिक स्रोतों से लें, जैसे भारत की जनगणना, भारत सरकार का ओपन डेटा पोर्टल, इसरो का भुवन पोर्टल और भारतीय सर्वेक्षण विभाग। सॉफ़्टवेयर केवल उसकी आधिकारिक वेबसाइट से डाउनलोड करें; ‘क्रैक’ किए गए सॉफ़्टवेयर, अनजान लिंक या ईमेल से आई फ़ाइलें न खोलें, क्योंकि इनमें मैलवेयर हो सकता है। अपना कार्य नियमित रूप से सुरक्षित स्थान पर बैकअप करें। भारत के मानचित्र में अंतरराष्ट्रीय सीमाएँ भारतीय सर्वेक्षण विभाग के अनुसार ही दिखाएँ।",
"व्याख्या और प्रायोगिक फ़ाइल: हर मानचित्र के साथ 100–150 शब्दों की व्याख्या लिखें—किन क्षेत्रों में मान अधिक या कम हैं, वितरण का प्रतिरूप कैसा है (केन्द्रित, पेटीदार या बिखरा हुआ), और इसके संभावित कारण क्या हैं, जैसे उच्चावच, सिंचाई या नगरीकरण। विधि की सीमाएँ भी लिखें: वर्णमात्री मानचित्र पूरी इकाई में एक-सा मान दिखाता है, जबकि वास्तव में इकाई के भीतर अंतर होता है; और इकाइयों की सीमाएँ बदलने पर प्रतिरूप भी बदल सकता है। मौखिकी के संभावित प्रश्न: वर्णमात्री मानचित्र में कुल संख्या क्यों नहीं लेते? आनुपातिक वृत्त की त्रिज्या वर्गमूल से क्यों निकालते हैं? इस नोट के सभी आँकड़े केवल अभ्यास के लिए काल्पनिक हैं; अपनी फ़ाइल में वास्तविक आँकड़े और उनका स्रोत लिखें।"
]],
en:['Thematic maps', [
"A thematic map is made to show clearly the spatial distribution of one theme or variable, such as population density, literacy, rainfall, crops, soils or industry. A general reference map, such as a topographical sheet, shows many features at once: roads, rivers, settlements and contours. A thematic map, by contrast, keeps the base map deliberately light so that the reader's attention stays on the chosen theme. In regional geography these maps are the most useful tool for understanding the physical, economic and social character of a region, for comparing its parts, and for picking out problem areas for planning.",
"Types of thematic maps (Figure 1): by the nature of the data they fall into two groups. Qualitative maps only tell ‘what’ is at a place, not how much: soil types, natural vegetation or language areas, for example. They use different colours or symbols that carry no sense of more or less. Quantitative maps tell ‘how much’. Their main methods are: (1) the choropleth method, in which administrative units are shaded by the class of their value; (2) the dot method, in which each dot stands for a fixed quantity; (3) the isopleth method, in which lines join places of equal value, such as isohyets and isotherms; (4) the proportional symbol method, in which the size of a circle or square is proportional to the quantity; and (5) flow maps, in which the width of a line shows the volume of goods or people moving.",
"Making a choropleth map (Figure 2): the first rule is to use a rate or ratio instead of a total, such as density per square kilometre or percentage literacy; if totals are shown, units with a large area look dark for no real reason. Second, keep the number of classes between about 4 and 6. Third, choose a classification method: equal interval (the range divided by the number of classes), quantile (roughly the same number of units in each class), or natural breaks (the Jenks method), which puts class limits at natural gaps in the data. Fourth, use light-to-dark shades of a single colour: low values light, high values dark. Example: literacy in 12 imaginary units ranges from 58% to 89%. The range is 31; with an interval of about 8 for four classes, the classes are 58–65, 66–73, 74–81 and 82–89 per cent.",
"The dot method and proportional circles (Figure 3): in the dot method the key decision is the value of one dot. Choose it so that dots do not merge completely in dense areas and some dots still appear in sparse areas. Dots are placed where the thing actually is, not at the administrative headquarters: a crop dot goes on farmland, not on forest or barren land. In proportional circles the area of the circle must be proportional to the quantity, so the radius is taken in proportion to the square root of the quantity: r = k × √V. Example: town A has 400,000 people and town B has 100,000. If B's circle has a radius of 0.5 cm, A's radius will be 0.5 × √4 = 1 cm, not 2 cm.",
"Essential parts of a map (Figure 4): every thematic map should carry (1) a title that says what, where and for which year; (2) a key or legend with every class and symbol made clear; (3) a scale, preferably a graphic (bar) scale, because it stays correct when the map is enlarged or reduced; (4) a north arrow; (5) the data source and year; and (6) the maker's name and date. On a map made in GIS it is good practice to state the projection as well. Lettering should be clean, and the lines of the base map should never be more prominent than the theme.",
"Working in GIS, and cyber security: in free and open-source software such as QGIS, the district boundary file (shapefile) is joined to a data table (CSV) through the district code; a classification method and colours are then chosen with the ‘Graduated’ style; finally the title, legend, scale and north arrow are added in the ‘Print Layout’. Take data and boundary files only from official sources, such as the Census of India, the Government of India open data portal, ISRO's Bhuvan portal and the Survey of India. Download software only from its official website; do not open ‘cracked’ software, unknown links or files received by email, because they may carry malware. Back up your work regularly to a safe place. On maps of India, show international boundaries only as given by the Survey of India.",
"Interpretation and the practical file: with each map, write 100–150 words of interpretation: which areas have high or low values, what the pattern looks like (clustered, belt-like or scattered), and what the likely reasons are, such as relief, irrigation or urbanisation. Note the limits of the method too: a choropleth map shows one value for the whole unit, although values vary inside it, and the pattern can change if the unit boundaries change. Possible viva questions: why are totals not used in a choropleth map? Why is the radius of a proportional circle found from a square root? All figures in this note are imaginary and only for practice; in your file use real data and state its source."
]]};
G[0] = [
F('चित्र 1. विषयक मानचित्रों का वर्गीकरण|Figure 1. Classification of thematic maps', 660, 250, [
  box(220, 8, 220, 44, 'fl c4', 'top'),
  l(330, 52, 330, 70), l(110, 70, 450, 70), a(110, 70, 110, 88), a(450, 70, 450, 88),
  box(20, 90, 180, 50, 'fl lt c3', 'ql', 'qls'), box(330, 90, 240, 50, 'fl lt c1', 'qn', 'qns'),
  t(110, 168, 'qe1', 's'), t(110, 190, 'qe2', 's'), t(110, 212, 'qe3', 's'),
  l(450, 140, 450, 158), l(250, 158, 640, 158),
  [250, 347, 444, 541, 638].map(function(q){ return a(q, 158, q, 176); }).join(''),
  [['m1', 250], ['m2', 347], ['m3', 444], ['m4', 541], ['m5', 636]].map(function(q){ return r(q[1] - 46, 178, 92, 56, 'fl lt c7', 6) + t(q[1], 211, q[0], 's b'); }).join('')
], {top:'विषयक मानचित्र|Thematic maps', ql:'गुणात्मक|Qualitative', qls:'‘क्या है’|‘what is there’', qn:'मात्रात्मक|Quantitative', qns:'‘कितना है’|‘how much’',
  qe1:'मृदा के प्रकार|Soil types', qe2:'प्राकृतिक वनस्पति|Natural vegetation', qe3:'भाषा-क्षेत्र|Language areas',
  m1:'वर्णमात्री|Choropleth', m2:'बिन्दु|Dot', m3:'सममान रेखा|Isopleth', m4:'आनुपातिक|Proportional', m5:'प्रवाह|Flow'},
  'गुणात्मक मानचित्र में रंग केवल भेद दिखाते हैं; मात्रात्मक में छाया, बिन्दु, रेखा या आकार मात्रा दिखाते हैं।|In qualitative maps colours only show difference; in quantitative maps shades, dots, lines or sizes show quantity.'),
F('चित्र 2. वर्णमात्री मानचित्र: साक्षरता (काल्पनिक)|Figure 2. Choropleth map: literacy (imaginary)', 660, 300, [
  grid(30, 30, 80, 70, ['fl lt c6', 'fl c6', 'fl c6', 'fl dk c6', 'fl lt c6', 'fl c6', 'fl dk c6', 'fl dk c6', 'bx', 'fl lt c6', 'fl c6', 'fl dk c6']),
  r(30, 30, 320, 210, 'k'),
  [62, 71, 75, 86, 64, 77, 89, 83, 58, 66, 79, 84].map(function(z, i){ return x(70 + (i % 4) * 80, 70 + Math.floor(i / 4) * 70, String(z), 'b'); }).join(''),
  t(380, 40, 'kh', 'l b'),
  [['bx', '58–65'], ['fl lt c6', '66–73'], ['fl c6', '74–81'], ['fl dk c6', '82–89']].map(function(q, i){ return r(380, 54 + i * 36, 30, 24, q[0]) + x(422, 71 + i * 36, q[1] + ' %', 'l'); }).join(''),
  t(380, 222, 'm', 'l s'), t(30, 268, 'n', 'l s')
], {kh:'साक्षरता (%)|Literacy (%)', m:'समान अंतराल, 4 वर्ग|Equal interval, 4 classes', n:'हर वर्ग एक इकाई; अंक = उस इकाई की साक्षरता %|Each square is one unit; figure = its literacy %'},
  'कम मान हल्का, अधिक मान गहरा: एक ही रंग की बढ़ती छायाएँ।|Low values light, high values dark: rising shades of one colour.'),
F('चित्र 3. बिन्दु विधि एवं आनुपातिक वृत्त|Figure 3. Dot method and proportional circles', 660, 290, [
  r(20, 30, 290, 200, 'k'), l(165, 30, 165, 230, 't d'), l(20, 130, 310, 130, 't d'),
  [[40, 50], [60, 70], [50, 100], [90, 60], [120, 90], [80, 115], [140, 50], [100, 80], [130, 110], [70, 90], [110, 45], [150, 85],
   [185, 60], [240, 100], [290, 70], [60, 160], [110, 200], [200, 170], [260, 210], [230, 150]].map(function(q){ return c(q[0], q[1], 3.5, 'dt'); }).join(''),
  t(165, 256, 'd1', 's'), t(165, 278, 'd2', 's'),
  r(350, 30, 290, 200, 'k'),
  c(430, 130, 50, 'fl lt c2'), c(560, 155, 25, 'fl lt c2'), x(430, 136, 'A', 'b'), x(560, 161, 'B', 'b'),
  x(430, 200, '4,00,000', 's'), x(560, 200, '1,00,000', 's'), x(430, 222, 'r = 1 cm', 's'), x(560, 222, 'r = 0.5 cm', 's'),
  t(495, 256, 'p1', 's'), x(495, 278, 'r = k × √V', 'b')
], {d1:'1 बिन्दु = 500 हेक्टेयर गेहूँ (काल्पनिक)|1 dot = 500 hectares of wheat (imaginary)', d2:'बिन्दु कृषि भूमि पर, सघन भाग ऊपर-बाएँ|Dots on farmland; the dense part is top left',
  p1:'जनसंख्या 4 गुना → त्रिज्या 2 गुना|Population ×4 → radius ×2'},
  'वृत्त का क्षेत्रफल मात्रा के अनुपात में रखने के लिए त्रिज्या वर्गमूल से निकाली जाती है।|The radius comes from the square root so that the circle area stays proportional to the quantity.'),
F('चित्र 4. विषयक मानचित्र के अनिवार्य अंग|Figure 4. Essential parts of a thematic map', 660, 330, [
  r(10, 10, 640, 310, 'k'), r(30, 20, 600, 40, 'fl lt c4', 6), t(330, 46, 'ti', 'b'),
  p('M60 90 L180 75 L260 100 L330 85 L380 130 L360 200 L300 250 L200 270 L110 240 L70 180 Z', 'fl lt c6'),
  p('M90 120 C150 150 220 140 280 190 C310 215 330 240 340 260', 't'),
  r(430, 80, 190, 120, 'bx', 4), t(525, 102, 'lg', 'b'),
  [0, 1, 2].map(function(i){ return r(446, 114 + i * 26, 24, 18, ['fl lt c6', 'fl c6', 'fl dk c6'][i]) + t(480, 128 + i * 26, 'c' + i, 'l s'); }).join(''),
  north(470, 216), scaleBar(520, 240, 30, 3), x(520, 268, '0', 's'), x(610, 268, '30 km', 's'),
  t(30, 304, 'src', 'l s'), t(630, 304, 'by', 'r s'),
  a(395, 60, 300, 85), t(400, 72, 'bm', 'l s')
], {ti:'शीर्षक: क्या, कहाँ, कब|Title: what, where, when', lg:'सूचक|Key', c0:'निम्न|Low', c1:'मध्यम|Medium', c2:'उच्च|High',
  src:'स्रोत एवं वर्ष|Source and year', by:'निर्माता, तिथि, प्रक्षेप|Maker, date, projection', bm:'हल्का आधार मानचित्र|Light base map'},
  'शीर्षक, सूचक, आलेखी मापक, उत्तर दिशा और स्रोत के बिना मानचित्र अधूरा माना जाता है।|A map without a title, key, bar scale, north arrow and source is treated as incomplete.')
];

/* ---------- 2. प्रादेशिक एटलस ---------- */
N[1] = {
hi:['प्रादेशिक एटलस', [
"एटलस मानचित्रों का एक क्रमबद्ध संग्रह है। प्रादेशिक एटलस किसी एक प्रदेश—जैसे एक राज्य, ज़िला, नदी बेसिन या पर्वतीय क्षेत्र—के विभिन्न पक्षों के मानचित्रों को एक निश्चित योजना के अनुसार प्रस्तुत करता है। इसकी विशेषता यह है कि सभी मानचित्र एक ही आधार मानचित्र, एक जैसे मापक और एक समान रंग-योजना पर बनते हैं, और उनके साथ छोटा पाठ, सारणियाँ और आरेख भी होते हैं। इससे पाठक एक प्लेट से दूसरी प्लेट की तुलना आसानी से कर पाता है और प्रदेश का समग्र चित्र बनता है। भारत में राष्ट्रीय एटलस एवं विषयक मानचित्रण संगठन (NATMO), कोलकाता, जिसकी स्थापना 1956 में प्रो. एस. पी. चटर्जी के नेतृत्व में हुई, राष्ट्रीय एटलस के साथ अनेक राज्य और ज़िला स्तरीय विषयक मानचित्र तैयार करता रहा है।",
"एटलस के प्रकार: (1) सामान्य या संदर्भ एटलस, जिसमें मुख्यतः स्थान, सीमाएँ और भौतिक लक्षण होते हैं; (2) विषयक या नियोजन एटलस, जो संसाधन, जनसंख्या और विकास जैसे विषयों पर केन्द्रित होता है; (3) विद्यालयी एटलस; (4) राष्ट्रीय, प्रादेशिक और ज़िला एटलस, जो क्षेत्र के आकार के अनुसार होते हैं; तथा (5) डिजिटल या वेब एटलस, जिसमें मानचित्र स्क्रीन पर खुलते हैं और परतें चालू-बंद की जा सकती हैं। इस प्रैक्टिकल में विद्यार्थी अपने ज़िले या राज्य का एक छोटा विषयक प्रादेशिक एटलस बनाता है।",
"एटलस की संरचना (चित्र 1): एक अच्छा प्रादेशिक एटलस प्रायः इन खंडों में बँटा होता है—(1) परिचय: स्थिति, विस्तार और प्रशासनिक विभाग; (2) भौतिक पर्यावरण: उच्चावच, अपवाह, भूविज्ञान, जलवायु, मृदा और प्राकृतिक वनस्पति; (3) संसाधन एवं अर्थव्यवस्था: भूमि उपयोग, कृषि, सिंचाई, खनिज, उद्योग और परिवहन; (4) जनसंख्या एवं समाज: घनत्व, वृद्धि, साक्षरता, लिंगानुपात और नगरीकरण; (5) विकास एवं नियोजन: सुविधाएँ, आपदा-संवेदनशील क्षेत्र और विकास के सूचकांक। अंत में स्थान-नामों की अनुक्रमणिका (गज़ेटियर) और आँकड़ों के स्रोतों की सूची दी जाती है।",
"बनाने के चरण (चित्र 2): (1) प्रदेश की सीमा और एटलस का उद्देश्य तय करना; (2) विषयों और प्लेटों की सूची बनाना; (3) एक बार आधार मानचित्र तैयार करना—ज़िला या विकासखंड सीमाएँ, मुख्य नदियाँ और मुख्यालय—और सभी प्लेटों में वही आधार प्रयोग करना; (4) आँकड़े एकत्र करना, जैसे जनगणना, कृषि गणना, भारत मौसम विज्ञान विभाग और राज्य की सांख्यिकी पुस्तिका से, तथा आवश्यकता हो तो क्षेत्र सर्वेक्षण से; (5) आँकड़ों को एक ही वर्ष और एक ही इकाई में लाना; (6) हर विषय के लिए उपयुक्त विधि चुनना और प्लेट बनाना; (7) हर प्लेट के साथ छोटा व्याख्यात्मक पाठ लिखना; (8) जाँच, संपादन और अंत में मुद्रण या डिजिटल प्रकाशन।",
"एकरूपता के नियम (चित्र 3 और 4): हर प्लेट में शीर्षक, सूचक, उत्तर दिशा, मापक और स्रोत-पट्टी एक ही स्थान पर रखें, ताकि पाठक को हर पृष्ठ पर इन्हें खोजना न पड़े। एक विषय-परिवार के लिए एक रंग-परिवार रखें, जैसे जल के लिए नीला, वनस्पति के लिए हरा और जनसंख्या के लिए नारंगी-भूरा। जिन मानचित्रों की आपस में तुलना होनी है, जैसे दो जनगणना वर्षों का घनत्व, उनमें वर्ग-सीमाएँ बिल्कुल समान रखें; अन्यथा एक ही रंग दोनों मानचित्रों में अलग मान दिखाएगा और तुलना भ्रामक हो जाएगी। पूरे प्रदेश के मानचित्र एक मापक पर हों और किसी छोटे भाग का विस्तार बड़े मापक के इनसेट में दिखाया जाए।",
"उदाहरण—उत्तराखंड का लघु एटलस: राज्य के 13 ज़िलों को आधार बनाकर 8–10 प्लेटें बनाई जा सकती हैं: स्थिति एवं प्रशासनिक विभाग, उच्चावच, अपवाह, वार्षिक वर्षा, वन आवरण, भूमि उपयोग, जनसंख्या घनत्व, साक्षरता, लिंगानुपात और प्रमुख पर्यटन एवं तीर्थ स्थल। उच्चावच और जनसंख्या घनत्व की प्लेटें साथ रखने पर यह स्पष्ट दिखता है कि मैदानी और दून घाटी वाले ज़िलों—हरिद्वार, ऊधम सिंह नगर और देहरादून—में घनत्व अधिक है, जबकि ऊँचे पर्वतीय ज़िलों में यह बहुत कम है। एटलस का मूल्य इन्हीं संबंधों को दिखाने में है।",
"डिजिटल एटलस, साइबर सुरक्षा और मौलिकता: QGIS की ‘Atlas’ सुविधा से एक ही लेआउट से हर ज़िले का अलग पृष्ठ अपने-आप बनाया और PDF में निकाला जा सकता है। आँकड़े और सीमा-फ़ाइलें केवल आधिकारिक पोर्टलों से लें और अनजान वेबसाइटों से फ़ाइलें डाउनलोड न करें। यदि आपने क्षेत्र सर्वेक्षण किया है, तो एटलस में केवल समेकित आँकड़े रखें; किसी परिवार का नाम, मोबाइल नंबर या पता न छापें और न ऑनलाइन डालें। दूसरों के प्रकाशित मानचित्र की हू-ब-हू नकल न करें; अपने मानचित्र स्वयं बनाएँ और हर प्लेट पर आँकड़ों का स्रोत लिखें। मूल्यांकन में प्रायः योजना की स्पष्टता, आधार मानचित्र की शुद्धता, विधियों का सही चयन, प्लेटों की एकरूपता और व्याख्या की गुणवत्ता देखी जाती है। इस नोट के चित्र और मान सांकेतिक हैं।"
]],
en:['Regional atlas', [
"An atlas is an ordered collection of maps. A regional atlas presents maps of many aspects of one region, such as a state, a district, a river basin or a hill area, according to a fixed plan. Its special feature is that all maps are drawn on the same base map, at similar scales and in one consistent colour scheme, together with short text, tables and diagrams. This lets the reader compare one plate with another easily and builds an overall picture of the region. In India the National Atlas and Thematic Mapping Organisation (NATMO), Kolkata, founded in 1956 under Prof. S. P. Chatterjee, has prepared the National Atlas along with many state- and district-level thematic maps.",
"Types of atlas: (1) the general or reference atlas, mainly showing places, boundaries and physical features; (2) the thematic or planning atlas, focused on themes such as resources, population and development; (3) the school atlas; (4) national, regional and district atlases, named by the size of the area; and (5) the digital or web atlas, in which maps open on a screen and layers can be switched on and off. In this practical the student makes a small thematic regional atlas of his or her own district or state.",
"Structure of an atlas (Figure 1): a good regional atlas is usually divided into these sections: (1) introduction: location, extent and administrative divisions; (2) physical environment: relief, drainage, geology, climate, soils and natural vegetation; (3) resources and economy: land use, agriculture, irrigation, minerals, industry and transport; (4) population and society: density, growth, literacy, sex ratio and urbanisation; (5) development and planning: amenities, hazard-prone areas and development indices. At the end come an index of place names (gazetteer) and a list of data sources.",
"Steps in making it (Figure 2): (1) fix the boundary of the region and the purpose of the atlas; (2) list the themes and plates; (3) prepare the base map once (district or block boundaries, main rivers and headquarters) and use the same base on every plate; (4) collect data, for example from the Census, the Agricultural Census, the India Meteorological Department and the state statistical handbook, and from a field survey if needed; (5) bring all data to the same year and the same units; (6) choose a suitable method for each theme and draw the plate; (7) write a short explanatory text with each plate; (8) check, edit and finally print or publish digitally.",
"Rules of uniformity (Figures 3 and 4): keep the title, key, north arrow, scale and source strip in the same place on every plate, so the reader does not have to search for them on each page. Use one colour family for one family of themes, such as blue for water, green for vegetation and orange-brown for population. For maps that are to be compared, such as density in two census years, keep the class limits exactly the same; otherwise the same colour will stand for different values on the two maps and the comparison will mislead. Maps of the whole region should share one scale, and a detail of a small part should be shown as a larger-scale inset.",
"Example, a small atlas of Uttarakhand: taking the state's 13 districts as the base, 8–10 plates can be made: location and administrative divisions, relief, drainage, annual rainfall, forest cover, land use, population density, literacy, sex ratio, and the main tourist and pilgrim centres. Placing the relief and population density plates side by side shows clearly that the plains and Doon valley districts (Haridwar, Udham Singh Nagar and Dehradun) have high density, while the high mountain districts have very low density. The value of an atlas lies in showing such relationships.",
"Digital atlas, cyber security and originality: the ‘Atlas’ feature of QGIS can produce a separate page for every district from one layout and export them to PDF. Take data and boundary files only from official portals, and do not download files from unknown websites. If you carried out a field survey, keep only aggregated figures in the atlas; do not print or post online any household's name, mobile number or address. Do not copy other people's published maps as they are; draw your own maps and state the data source on every plate. Assessment usually looks at the clarity of the plan, the accuracy of the base map, the correct choice of methods, the uniformity of the plates and the quality of interpretation. The figures and values in this note are schematic."
]]};
G[1] = [
F('चित्र 1. प्रादेशिक एटलस की संरचना|Figure 1. Structure of a regional atlas', 660, 260, [
  box(200, 8, 260, 44, 'fl c4', 'top'),
  l(330, 52, 330, 70), l(70, 70, 590, 70), [70, 200, 330, 460, 590].map(function(q){ return a(q, 70, q, 88); }).join(''),
  [['s1', 'c0'], ['s2', 'c3'], ['s3', 'c6'], ['s4', 'c2'], ['s5', 'c7']].map(function(q, i){ var cx = 70 + i * 130;
    return box(cx - 62, 90, 124, 44, 'fl lt ' + q[1], q[0]) + t(cx, 158, q[0] + 'a', 's') + t(cx, 178, q[0] + 'b', 's') + t(cx, 198, q[0] + 'c', 's'); }).join(''),
  r(120, 214, 420, 36, 'bx', 6), t(330, 238, 'end', 's b')
], {top:'प्रादेशिक एटलस|Regional atlas', s1:'परिचय|Introduction', s1a:'स्थिति, विस्तार|Location, extent', s1b:'प्रशासनिक|Administrative', s1c:'विभाग|divisions',
  s2:'भौतिक|Physical', s2a:'उच्चावच, अपवाह|Relief, drainage', s2b:'जलवायु, मृदा|Climate, soils', s2c:'वनस्पति|Vegetation',
  s3:'अर्थव्यवस्था|Economy', s3a:'भूमि उपयोग, कृषि|Land use, farming', s3b:'खनिज, उद्योग|Minerals, industry', s3c:'परिवहन|Transport',
  s4:'जनसंख्या|Population', s4a:'घनत्व, वृद्धि|Density, growth', s4b:'साक्षरता|Literacy', s4c:'लिंगानुपात, नगर|Sex ratio, towns',
  s5:'विकास|Development', s5a:'सुविधाएँ|Amenities', s5b:'आपदा क्षेत्र|Hazard zones', s5c:'विकास सूचकांक|Indices',
  end:'अंत में: अनुक्रमणिका (गज़ेटियर) एवं स्रोत|At the end: index (gazetteer) and sources'}),
F('चित्र 2. प्रादेशिक एटलस बनाने के चरण|Figure 2. Steps in making a regional atlas', 660, 230, [
  [['st1', 'st1b', 'c4'], ['st2', 'st2b', 'c4'], ['st3', 'st3b', 'c1'], ['st4', 'st4b', 'c1']].map(function(q, i){ return box(8 + i * 163, 20, 148, 62, 'fl lt ' + q[2], q[0], q[1]); }).join(''),
  a(156, 51, 169, 51), a(319, 51, 332, 51), a(482, 51, 495, 51),
  p('M580 82 L580 112 L82 112 L82 138', 'ar'),
  [['st5', 'st5b', 'c3'], ['st6', 'st6b', 'c6'], ['st7', 'st7b', 'c6'], ['st8', 'st8b', 'c7']].map(function(q, i){ return box(8 + i * 163, 140, 148, 62, 'fl lt ' + q[2], q[0], q[1]); }).join(''),
  a(156, 171, 169, 171), a(319, 171, 332, 171), a(482, 171, 495, 171)
], {st1:'1. उद्देश्य|1. Purpose', st1b:'प्रदेश की सीमा|region boundary', st2:'2. विषय-सूची|2. Theme list', st2b:'प्लेटों की योजना|plan of plates',
  st3:'3. आधार मानचित्र|3. Base map', st3b:'एक बार, सब में वही|once, same for all', st4:'4. आँकड़े|4. Data', st4b:'जनगणना, IMD, सर्वेक्षण|Census, IMD, survey',
  st5:'5. मानकीकरण|5. Standardise', st5b:'एक वर्ष, एक इकाई|one year, one unit', st6:'6. प्लेटें|6. Plates', st6b:'उचित विधि|suitable method',
  st7:'7. पाठ|7. Text', st7b:'हर प्लेट की व्याख्या|note for each plate', st8:'8. प्रकाशन|8. Publish', st8b:'जाँच, PDF / मुद्रण|check, PDF / print'}),
F('चित्र 3. एटलस प्लेट का मानक पृष्ठ-विन्यास|Figure 3. Standard page layout of an atlas plate', 660, 320, [
  r(140, 10, 380, 300, 'k'), r(155, 22, 350, 34, 'fl lt c4', 4), t(330, 45, 'ti', 'b'),
  r(155, 66, 240, 190, 'fl lt c0', 4), t(275, 165, 'mp', 'b'),
  r(405, 66, 100, 120, 'bx', 4), t(455, 130, 'lg', 's b'),
  north(455, 196), r(155, 264, 160, 34, 'bx', 4), t(235, 286, 'sc', 's'),
  r(325, 264, 180, 34, 'bx', 4), t(415, 286, 'sr', 's'),
  t(125, 45, 'n1', 'r s'), t(125, 165, 'n2', 'r s'), t(535, 130, 'n3', 'l s'), t(535, 220, 'n4', 'l s'), t(535, 286, 'n5', 'l s'), t(125, 286, 'n6', 'r s')
], {ti:'प्लेट 7: जनसंख्या घनत्व, 2011|Plate 7: Population density, 2011', mp:'मानचित्र क्षेत्र|Map area', lg:'सूचक|Key',
  sc:'आलेखी मापक|Bar scale', sr:'स्रोत, वर्ष|Source, year',
  n1:'हर प्लेट: ऊपर|Every plate: top', n2:'एक ही आधार|Same base', n3:'हर बार दाईं ओर|Always right', n4:'उत्तर दिशा|North arrow', n5:'नीचे दाईं ओर|Bottom right', n6:'नीचे बाईं ओर|Bottom left'},
  'सभी प्लेटों में अंगों का एक-सा स्थान एटलस को पढ़ने में सरल बनाता है।|The same position of parts on every plate makes the atlas easy to read.'),
F('चित्र 4. तुलना के लिए समान वर्ग-सीमाएँ (काल्पनिक)|Figure 4. Same class limits for comparison (imaginary)', 660, 300, [
  t(150, 24, 'y1', 'b'), t(420, 24, 'y2', 'b'),
  grid(40, 36, 55, 55, ['fl lt c2', 'fl lt c2', 'bx', 'bx', 'fl c2', 'fl lt c2', 'bx', 'bx', 'fl dk c2', 'fl c2', 'fl lt c2', 'bx']), r(40, 36, 220, 165, 'k'),
  grid(310, 36, 55, 55, ['fl c2', 'fl lt c2', 'fl lt c2', 'bx', 'fl dk c2', 'fl c2', 'bx', 'bx', 'fl dk c2', 'fl dk c2', 'fl c2', 'fl lt c2']), r(310, 36, 220, 165, 'k'),
  [['bx', '0–100'], ['fl lt c2', '101–300'], ['fl c2', '301–600'], ['fl dk c2', '601+']].map(function(q, i){ return r(560, 50 + i * 34, 26, 22, q[0]) + x(592, 66 + i * 34, q[1], 'l s'); }).join(''),
  t(560, 196, 'u', 'l s'), t(285, 236, 'n1', 's'), t(285, 260, 'n2', 's')
], {y1:'जनगणना वर्ष 1|Census year 1', y2:'जनगणना वर्ष 2|Census year 2', u:'व्यक्ति/वर्ग किमी|persons/sq km',
  n1:'दोनों मानचित्रों में एक ही सूचक और वर्ग-सीमाएँ|One key and the same class limits on both maps', n2:'इसलिए गहराता रंग = वास्तविक वृद्धि|so a darker shade = a real increase'},
  'अलग-अलग वर्ग-सीमाएँ रखने पर समान रंग दो मानचित्रों में अलग मान दिखाएगा।|With different class limits the same colour would mean different values on the two maps.')
];

/* ---------- 3. कृषि-जलवायु क्षेत्र विश्लेषण ---------- */
N[2] = {
hi:['कृषि-जलवायु क्षेत्र विश्लेषण', [
"कृषि-जलवायु प्रदेश वह भू-भाग है जिसमें जलवायु (विशेषकर वर्षा, तापमान और नमी की उपलब्धता), मृदा, स्थलाकृति और जल संसाधन लगभग एक जैसे हों, और इसलिए वहाँ एक-सी फ़सलें और कृषि पद्धतियाँ उपयुक्त हों। ऐसे प्रदेशों की पहचान का उद्देश्य है कि कृषि नियोजन पूरे देश के लिए एक जैसा न होकर क्षेत्र की क्षमता और सीमाओं के अनुसार हो—कहाँ कौन-सी फ़सल बोई जाए, कहाँ सिंचाई या जल-संरक्षण आवश्यक है, और कहाँ भूमि का उपयोग बागवानी, चारागाह या वन के लिए अधिक उचित है।",
"भारत की प्रमुख योजनाएँ (चित्र 1): (1) योजना आयोग ने 1988–89 में देश को 15 कृषि-जलवायु प्रदेशों में बाँटा: पश्चिमी हिमालय, पूर्वी हिमालय, निचला, मध्य, ऊपरी और पार-गंगा मैदान, पूर्वी, मध्य, पश्चिमी और दक्षिणी पठार एवं पहाड़ियाँ, पूर्वी तटीय मैदान, पश्चिमी तटीय मैदान एवं घाट, गुजरात के मैदान एवं पहाड़ियाँ, पश्चिमी शुष्क प्रदेश और द्वीप प्रदेश। उत्तराखंड पश्चिमी हिमालय प्रदेश में आता है। (2) भारतीय कृषि अनुसंधान परिषद (ICAR) की राष्ट्रीय कृषि अनुसंधान परियोजना (NARP) ने राज्यों के भीतर अधिक विस्तृत 127 कृषि-जलवायु क्षेत्र बनाए। (3) ICAR के राष्ट्रीय मृदा सर्वेक्षण एवं भूमि उपयोग नियोजन ब्यूरो (NBSS&LUP) ने मृदा, जैव-जलवायु और फ़सल वृद्धि अवधि के आधार पर 20 कृषि-पारिस्थितिक प्रदेश पहचाने।",
"आवश्यक आँकड़े और सूचक: मासिक वर्षा (P) और तापमान, संभाव्य वाष्पोत्सर्जन (PET—जितना जल पर्याप्त नमी होने पर भूमि और पौधों से वाष्पित हो सकता है, जिसे थॉर्नथ्वेट जैसी विधियों से तापमान के आधार पर निकाला जाता है), मृदा की जल-धारण क्षमता, ऊँचाई और ढाल, सिंचित क्षेत्र तथा वर्तमान फ़सल प्रतिरूप। दो सरल सूचक प्रयोग होते हैं। पहला, नमी सूचकांक: Im = 100 × (P − PET) ÷ PET (वार्षिक मानों से)। Im 100 से अधिक हो तो अति आर्द्र, 20 से 100 आर्द्र, 0 से 20 नम उपार्द्र, 0 से −33 शुष्क उपार्द्र, −33 से −67 अर्ध-शुष्क और −67 से कम होने पर शुष्क। दूसरा, वृद्धि अवधि (LGP): वर्ष के वे दिन जब वर्षा कम से कम आधे PET के बराबर हो (P ≥ 0.5 PET) और तापमान फ़सल के लिए अनुकूल हो; वर्षा रुकने के बाद मृदा में संचित नमी से कुछ दिन और जुड़ जाते हैं।",
"अभ्यास (चित्र 2): एक काल्पनिक पर्वतीय घाटी केन्द्र के मासिक आँकड़े (मिमी, जनवरी से दिसंबर): वर्षा P = 50, 55, 45, 25, 40, 180, 380, 360, 190, 40, 10, 20; PET = 30, 40, 70, 100, 120, 115, 95, 90, 80, 65, 45, 32। वार्षिक P = 1395 मिमी और PET = 882 मिमी है। अतः Im = 100 × (1395 − 882) ÷ 882 ≈ 58, यानी जलवायु आर्द्र है। हर महीने 0.5 PET निकालकर P से तुलना करें: अप्रैल-मई में P आधे PET से कम है, इसलिए यह सूखा काल है और रबी कटाई के बाद सिंचाई के बिना फ़सल संभव नहीं। जून से अक्टूबर तक P ≥ 0.5 PET है, और मृदा-नमी जोड़ने पर मुख्य वृद्धि अवधि लगभग 150–165 दिन बनती है, जो धान, मंडुआ और दालों के लिए पर्याप्त है। दिसंबर से मार्च तक की शीतकालीन वर्षा गेहूँ और सरसों जैसी रबी फ़सलों को सहारा देती है। ग्राफ़ में P स्तंभों, PET रेखा और 0.5 PET टूटी रेखा से दिखाया जाता है।",
"अध्यारोपण द्वारा क्षेत्र-निर्धारण (चित्र 3): GIS में हर कारक की अलग परत बनाई जाती है—नमी सूचकांक के वर्ग, वृद्धि अवधि के वर्ग, मृदा प्रकार और ऊँचाई या ढाल के वर्ग। इन परतों को अध्यारोपित (ओवरले) करने पर ऐसी इकाइयाँ बनती हैं जिनमें सभी कारक लगभग समान हों। बहुत छोटी इकाइयों को पड़ोसी समान इकाई में मिला दिया जाता है, और अंत में हर क्षेत्र को उसकी प्रमुख विशेषताओं के आधार पर नाम दिया जाता है, जैसे ‘आर्द्र, मध्यम ऊँचाई, 150–180 दिन वृद्धि अवधि, दोमट मृदा’। हाथ से यही कार्य पारदर्शी शीटों को एक के ऊपर एक रखकर किया जा सकता है।",
"उत्तराखंड का सांकेतिक उदाहरण (चित्र 4): पर्वतीय राज्यों में ऊँचाई सबसे प्रभावी कारक है, क्योंकि ऊँचाई बढ़ने पर तापमान घटता है और वृद्धि अवधि छोटी होती जाती है। मोटे तौर पर तराई-भाबर और निचली घाटियों (लगभग 1000 मीटर तक) में धान, गेहूँ, गन्ना और सब्ज़ियाँ; मध्य पर्वतीय ढालों (लगभग 1000–2000 मीटर) में सीढ़ीदार खेतों पर धान, मंडुआ, झंगोरा, दालें और फल; ऊँचे पर्वतीय क्षेत्रों (लगभग 2000–3000 मीटर) में सेब, आलू, राजमा और चौलाई; और उससे ऊपर बुग्याल (अल्पाइन चरागाह) मिलते हैं। ये सीमाएँ केवल सांकेतिक हैं; ढाल की दिशा, सिंचाई और स्थानीय जलवायु से इनमें बड़ा अंतर आता है।",
"व्याख्या, सीमाएँ और साइबर सुरक्षा: फ़ाइल में हर क्षेत्र की प्रमुख फ़सलें, समस्याएँ (जैसे मृदा अपरदन, सिंचाई की कमी, पाला) और सुझाव लिखें। सीमाएँ भी बताएँ: पर्वतीय क्षेत्रों में मौसम केन्द्र कम हैं, इसलिए आँकड़ों का अंतर्वेशन करना पड़ता है; और जलवायु परिवर्तन के साथ क्षेत्रों की सीमाएँ खिसक सकती हैं। आँकड़े केवल आधिकारिक स्रोतों से लें, जैसे भारत मौसम विज्ञान विभाग, भारत-WRIS, भुवन पोर्टल और राज्य कृषि विभाग; किसी अनजान वेबसाइट या संदेश में आए लिंक से फ़ाइल डाउनलोड न करें। इस नोट के संख्यात्मक आँकड़े काल्पनिक हैं; अपनी फ़ाइल में अपने क्षेत्र के वास्तविक आँकड़े स्रोत सहित प्रयोग करें।"
]],
en:['Agro-climatic zone analysis', [
"An agro-climatic region is a tract of land in which climate (especially rainfall, temperature and moisture availability), soils, terrain and water resources are broadly alike, so that similar crops and farming practices suit it. The aim of identifying such regions is that agricultural planning should not be the same for the whole country but should follow the potential and limits of each area: which crop should be sown where, where irrigation or water conservation is needed, and where land is better used for horticulture, pasture or forest.",
"Main schemes in India (Figure 1): (1) in 1988–89 the Planning Commission divided the country into 15 agro-climatic regions: the Western Himalayan, the Eastern Himalayan, the Lower, Middle, Upper and Trans-Gangetic plains, the Eastern, Central, Western and Southern plateaus and hills, the East Coast plains and hills, the West Coast plains and Ghats, the Gujarat plains and hills, the Western dry region and the Island region. Uttarakhand falls in the Western Himalayan region. (2) The National Agricultural Research Project (NARP) of the Indian Council of Agricultural Research (ICAR) made a more detailed set of 127 agro-climatic zones within the states. (3) ICAR's National Bureau of Soil Survey and Land Use Planning (NBSS&LUP) identified 20 agro-ecological regions based on soils, bioclimate and the length of the growing period.",
"Data and indicators needed: monthly rainfall (P) and temperature, potential evapotranspiration (PET, the water that could evaporate from land and plants if moisture were ample, worked out from temperature by methods such as Thornthwaite's), soil water-holding capacity, height and slope, irrigated area, and the present cropping pattern. Two simple indicators are used. First, the moisture index: Im = 100 × (P − PET) ÷ PET (from annual values). Im above 100 is perhumid, 20 to 100 humid, 0 to 20 moist subhumid, 0 to −33 dry subhumid, −33 to −67 semi-arid, and below −67 arid. Second, the length of growing period (LGP): the days of the year when rainfall is at least half of PET (P ≥ 0.5 PET) and temperature suits the crop; after the rains stop, moisture stored in the soil adds some more days.",
"Exercise (Figure 2): monthly data for an imaginary hill-valley station (mm, January to December): rainfall P = 50, 55, 45, 25, 40, 180, 380, 360, 190, 40, 10, 20; PET = 30, 40, 70, 100, 120, 115, 95, 90, 80, 65, 45, 32. Annual P = 1395 mm and PET = 882 mm. So Im = 100 × (1395 − 882) ÷ 882 ≈ 58, which means a humid climate. Work out 0.5 PET for each month and compare it with P: in April and May P is below half of PET, so this is the dry spell, and after the rabi harvest no crop is possible without irrigation. From June to October P ≥ 0.5 PET, and with soil moisture added the main growing period comes to about 150–165 days, enough for rice, finger millet and pulses. Winter rain from December to March supports rabi crops such as wheat and mustard. On the graph, P is drawn as bars, PET as a line and 0.5 PET as a dashed line.",
"Delimiting zones by overlay (Figure 3): in GIS a separate layer is made for each factor: classes of the moisture index, classes of the growing period, soil types, and classes of height or slope. Overlaying these layers produces units in which all factors are broadly the same. Very small units are merged with a similar neighbour, and finally each zone is named by its main features, for example ‘humid, medium altitude, 150–180-day growing period, loamy soil’. By hand, the same work can be done by laying transparent sheets one over another.",
"A schematic example from Uttarakhand (Figure 4): in mountain states altitude is the strongest factor, because temperature falls and the growing period shortens as height increases. Broadly, the Tarai-Bhabar and the low valleys (up to about 1000 m) grow rice, wheat, sugarcane and vegetables; the middle hill slopes (about 1000–2000 m) grow rice, finger millet, barnyard millet, pulses and fruit on terraced fields; the high hills (about 2000–3000 m) grow apples, potatoes, kidney beans and amaranth; and above them lie the bugyals (alpine meadows). These limits are only indicative; slope aspect, irrigation and local climate change them a great deal.",
"Interpretation, limits and cyber security: in the file, write down for each zone its main crops, problems (such as soil erosion, lack of irrigation or frost) and suggestions. State the limits as well: mountain areas have few weather stations, so data must be interpolated, and zone boundaries may shift with climate change. Take data only from official sources, such as the India Meteorological Department, India-WRIS, the Bhuvan portal and the state agriculture department; do not download files from unknown websites or from links received in messages. The numbers in this note are imaginary; in your file use real data for your own area, with sources."
]]};
var PV = [50, 55, 45, 25, 40, 180, 380, 360, 190, 40, 10, 20], EV = [30, 40, 70, 100, 120, 115, 95, 90, 80, 65, 45, 32];
function gx(i){ return 95 + i * 45; }
function gy(v){ return 270 - v * 0.5; }
G[2] = [
F('चित्र 1. भारत में कृषि-जलवायु वर्गीकरण की योजनाएँ|Figure 1. Agro-climatic classification schemes in India', 660, 240, [
  box(230, 8, 200, 44, 'fl c4', 'top'),
  l(330, 52, 330, 70), l(110, 70, 550, 70), a(110, 70, 110, 88), a(330, 70, 330, 88), a(550, 70, 550, 88),
  box(20, 90, 180, 60, 'fl lt c1', 'a1', 'a1b'), box(240, 90, 180, 60, 'fl lt c3', 'b1', 'b1b'), box(460, 90, 180, 60, 'fl lt c6', 'c1', 'c1b'),
  x(110, 184, '15', 'h'), x(330, 184, '127', 'h'), x(550, 184, '20', 'h'),
  t(110, 206, 'a2', 's'), t(330, 206, 'b2', 's'), t(550, 206, 'c2', 's'),
  t(110, 228, 'a3', 's'), t(330, 228, 'b3', 's'), t(550, 228, 'c3', 's')
], {top:'कृषि-जलवायु वर्गीकरण|Agro-climatic schemes', a1:'योजना आयोग|Planning Commission', a1b:'1988–89', b1:'ICAR: NARP|ICAR: NARP', b1b:'राज्यों के भीतर|within states',
  c1:'ICAR: NBSS&LUP|ICAR: NBSS&LUP', c1b:'मृदा + LGP|soils + LGP',
  a2:'कृषि-जलवायु प्रदेश|agro-climatic regions', b2:'कृषि-जलवायु क्षेत्र|agro-climatic zones', c2:'कृषि-पारिस्थितिक प्रदेश|agro-ecological regions',
  a3:'उत्तराखंड: पश्चिमी हिमालय|Uttarakhand: W. Himalayan', b3:'विस्तृत, ज़िला स्तर तक|detailed, near district level', c3:'वृद्धि अवधि पर आधारित|based on growing period'}),
F('चित्र 2. वर्षा, PET और वृद्धि अवधि (काल्पनिक केन्द्र)|Figure 2. Rainfall, PET and growing period (imaginary station)', 660, 330, [
  r(gx(5) - 20, 60, 225, 210, 'fl lt c3 ns'), t(gx(7), 52, 'lgp', 's b'),
  PV.map(function(v, i){ return r(gx(i) - 14, gy(v), 28, v * 0.5, 'fl c1'); }).join(''),
  p('M' + EV.map(function(v, i){ return gx(i) + ' ' + gy(v); }).join(' L'), 'sk c2'),
  p('M' + EV.map(function(v, i){ return gx(i) + ' ' + gy(v / 2); }).join(' L'), 'k d'),
  l(65, 70, 65, 270), l(65, 270, 625, 270),
  [0, 100, 200, 300, 400].map(function(z){ return l(61, gy(z), 65, gy(z)) + x(56, gy(z) + 5, String(z), 'r s'); }).join(''),
  ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map(function(m, i){ return x(gx(i), 290, m, 's'); }).join(''),
  v(22, 170, 'ya', 's'),
  r(80, 300, 22, 14, 'fl c1'), t(108, 312, 'kp', 'l s'), l(220, 307, 250, 307, 'sk c2'), t(256, 312, 'kpe', 'l s'), l(360, 307, 390, 307, 'k d'), t(396, 312, 'khp', 'l s'),
  t(gx(3) + 22, 232, 'dry', 's b')
], {lgp:'मुख्य वृद्धि अवधि: P ≥ 0.5 PET|Main growing period: P ≥ 0.5 PET', ya:'मिमी|mm', kp:'वर्षा P|Rainfall P', kpe:'PET', khp:'0.5 PET',
  dry:'सूखा काल|Dry spell'},
  'अप्रैल-मई में P आधे PET से कम; जून-अक्टूबर में अधिक। Im ≈ +58 (आर्द्र)। आँकड़े काल्पनिक।|In April–May P is below half of PET; in June–October it is above. Im ≈ +58 (humid). Imaginary data.'),
F('चित्र 3. परतों के अध्यारोपण से कृषि-जलवायु क्षेत्र|Figure 3. Agro-climatic zones by overlaying layers', 660, 330, [
  [['L1', 'c1'], ['L2', 'c3'], ['L3', 'c2'], ['L4', 'c0']].map(function(q, i){ var y0 = 30 + i * 58;
    return p('M60 ' + (y0 + 40) + ' L240 ' + (y0 + 40) + ' L290 ' + y0 + ' L110 ' + y0 + ' Z', 'fl lt ' + q[1]) + t(310, y0 + 26, q[0], 'l s b'); }).join(''),
  a(470, 150, 520, 150),
  p('M530 60 L640 60 L640 250 L530 250 Z', 'bx'),
  p('M530 60 L590 60 L600 120 L530 140 Z', 'fl c1'), p('M590 60 L640 60 L640 150 L600 120 Z', 'fl c3'),
  p('M530 140 L600 120 L640 150 L640 200 L560 210 L530 200 Z', 'fl c4'), p('M530 200 L560 210 L640 200 L640 250 L530 250 Z', 'fl c7'),
  x(560, 100, 'Z1', 'b'), x(620, 100, 'Z2', 'b'), x(585, 170, 'Z3', 'b'), x(585, 232, 'Z4', 'b'),
  t(585, 280, 'out', 's b'), t(175, 296, 'in', 's')
], {L1:'नमी सूचकांक के वर्ग|Moisture index classes', L2:'वृद्धि अवधि (दिन)|Growing period (days)', L3:'मृदा प्रकार|Soil type', L4:'ऊँचाई / ढाल|Height / slope',
  out:'समरूप क्षेत्र|Uniform zones', in:'हर कारक की अलग परत (GIS या पारदर्शी शीट)|One layer per factor (GIS or tracing sheets)'},
  'जहाँ सभी परतों के वर्ग लगभग समान हों, वह एक कृषि-जलवायु क्षेत्र बनता है।|Where the classes of all layers are broadly the same, that area forms one agro-climatic zone.'),
F('चित्र 4. उत्तराखंड: ऊँचाई के साथ कृषि क्षेत्र (सांकेतिक)|Figure 4. Uttarakhand: farming zones with altitude (schematic)', 660, 320, [
  p('M20 290 L120 285 L200 250 L280 190 L360 130 L440 80 L520 45 L600 30 L640 30 L640 300 L20 300 Z', 'fl lt c0'),
  l(20, 250, 640, 250, 't d'), l(20, 170, 640, 170, 't d'), l(20, 90, 640, 90, 't d'),
  x(30, 245, '1000 m', 'l s'), x(30, 165, '2000 m', 'l s'), x(30, 85, '3000 m', 'l s'),
  r(420, 258, 215, 34, 'fl lt c3', 4), t(527, 280, 'z1', 's b'),
  r(420, 182, 215, 56, 'fl lt c4', 4), t(527, 204, 'z2', 's b'), t(527, 226, 'z2b', 's'),
  r(100, 100, 215, 56, 'fl lt c2', 4), t(207, 122, 'z3', 's b'), t(207, 144, 'z3b', 's'),
  r(100, 22, 215, 56, 'fl lt c1', 4), t(207, 44, 'z4', 's b'), t(207, 66, 'z4b', 's'),
  t(60, 282, 'tb', 'l s')
], {z1:'धान, गेहूँ, गन्ना, सब्ज़ियाँ|Rice, wheat, sugarcane, vegetables', z2:'मध्य पर्वतीय: सीढ़ीदार खेत|Middle hills: terraced fields', z2b:'धान, मंडुआ, झंगोरा, दालें|rice, finger and barnyard millet, pulses',
  z3:'ऊँचे पर्वतीय क्षेत्र|High hills', z3b:'सेब, आलू, राजमा, चौलाई|apple, potato, rajma, amaranth', z4:'बुग्याल (अल्पाइन चरागाह)|Bugyals (alpine meadows)', z4b:'चराई, औषधीय पौधे|grazing, medicinal plants',
  tb:'तराई-भाबर|Tarai-Bhabar'},
  'ऊँचाई बढ़ने पर तापमान घटता है और वृद्धि अवधि छोटी होती है। सीमाएँ केवल सांकेतिक हैं।|Temperature falls and the growing period shortens with height. The limits are only indicative.')
];
})(window.BHUGOL = window.BHUGOL || {});
