/* भूगोल अध्ययन — MA सेमेस्टर I प्रायोगिक: सभी 11 टॉपिक्स का विस्तार (लगभग 800 शब्द) और अतिरिक्त चित्र।
 * पहले के नोट्स (practical-ma1-notes-1.js, -2.js) का कोई अनुच्छेद हटाया या बदला नहीं जाता: नए अनुच्छेद हर टॉपिक के
 * अंतिम अनुच्छेद से ठीक पहले जोड़े जाते हैं और नए चित्र पुराने चित्रों के बाद (हर टॉपिक में कम से कम 4 चित्र)।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after practical-ma1-notes-1.js and practical-ma1-notes-2.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma1;
if (!K || !P || !P.notes || P.notes.length !== 11 || !P.figs) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;
var N = P.notes, G = P.figs;
/* नए अनुच्छेद अंतिम अनुच्छेद से पहले जोड़ना (पुराना पाठ जस का तस रहता है) */
function add(i, hi, en){
  [['hi', hi], ['en', en]].forEach(function(q){ var ps = N[i][q[0]][1]; Array.prototype.splice.apply(ps, [ps.length - 1, 0].concat(q[1])); });
}
function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}
function axes(x0, y0, x1, y1){ return l(x0, y0, x0, y1) + l(x0, y1, x1, y1); }

/* ---------- 1. उच्चावच, ढाल, परिच्छेदिका ---------- */
add(0, [
"हिलशेड और ढाल-दिशा (चित्र 4): हिलशेड में हर कोशिका की चमक इस पर निर्भर करती है कि उसका ढाल प्रकाश की ओर है या उससे विपरीत। प्रकाश की दिशा (एज़िमथ) सामान्यतः 315° अर्थात उत्तर-पश्चिम और ऊँचाई 45° रखी जाती है। इसी DEM से ‘ढाल-दिशा’ (एस्पेक्ट) मानचित्र भी बनता है, जो बताता है कि ढाल किस दिशा की ओर मुख किए है। हिमालय में दक्षिणमुखी ढाल अधिक धूप पाते हैं, इसलिए वहाँ बस्तियाँ और खेती अधिक मिलती हैं, जबकि उत्तरमुखी ढाल ठंडे, नम और घने वन वाले होते हैं।",
"वेंटवर्थ विधि का उदाहरण: 1 किमी × 1 किमी के एक वर्ग में दो क्षैतिज और दो ऊर्ध्वाधर ग्रिड-रेखाएँ हैं, जिनकी कुल लंबाई L = 2,000 मी है। इन रेखाओं को समोच्च रेखाएँ कुल 12 बार काटती हैं और समोच्च अंतराल 20 मी है। tan θ = (12 × 20) ÷ (0.637 × 2,000) = 240 ÷ 1,274 ≈ 0.188, अतः औसत ढाल θ ≈ 10.7°।"
], [
"Hillshade and aspect (Figure 4): in a hillshade, the brightness of each cell depends on whether its slope faces the light or away from it. The light direction (azimuth) is usually set at 315°, the north-west, and its altitude at 45°. The same DEM also gives an aspect map, which shows the direction each slope faces. In the Himalaya, south-facing slopes receive more sunshine, so settlements and farming are commoner there, while north-facing slopes are cooler, moister and more densely forested.",
"An example of Wentworth’s method: a 1 km × 1 km square has two horizontal and two vertical grid lines with a total length L = 2,000 m. Contours cross these lines 12 times in all, and the contour interval is 20 m. tan θ = (12 × 20) ÷ (0.637 × 2,000) = 240 ÷ 1,274 ≈ 0.188, so the mean slope θ ≈ 10.7°."
]);
G[0].push(
F('चित्र 4. हिलशेड: प्रकाश की दिशा और ढाल की चमक|Figure 4. Hillshade: light direction and slope brightness', 660, 260, [
  p('M40 220 L180 90 L250 140 L360 60 L520 220 Z', 'fl lt c0'),
  p('M40 220 L180 90 L180 220 Z', 'fl lt c4'), p('M250 140 L360 60 L360 220 L250 220 Z', 'fl lt c4'),
  p('M180 90 L250 140 L250 220 L180 220 Z', 'fl dk c0'), p('M360 60 L520 220 L360 220 Z', 'fl dk c0'),
  p('M40 220 L180 90 L250 140 L360 60 L520 220', 'k'), l(30, 220, 540, 220, 'k'),
  a(70, 30, 130, 90), a(250, 20, 310, 80), x(60, 26, '☀', 'h'), t(150, 30, 'li', 'l s'),
  t(110, 200, 'br', 's'), t(450, 200, 'dk', 's'),
  t(580, 70, 'az', 's b'), t(580, 92, 'az2', 's'), t(580, 120, 'al', 's b'), t(580, 142, 'al2', 's')
], {li:'प्रकाश: उत्तर-पश्चिम से|light from the north-west', br:'प्रकाश की ओर: चमकीला|facing light: bright', dk:'विपरीत: छायादार|facing away: shaded',
  az:'दिशा (एज़िमथ)|Azimuth', az2:'315°|315°', al:'ऊँचाई|Altitude', al2:'45°|45°'},
  'हल्के भाग प्रकाश की ओर और गहरे भाग विपरीत दिशा में मुख किए ढाल हैं; यही छाया उभार का आभास देती है।|Light parts are slopes facing the light and dark parts face away; this shading gives the impression of relief.')
);

/* ---------- 2. पोलिश लीजेंड ---------- */
add(1, [
"उत्पत्ति-समूह और उनके उदाहरण (चित्र 4): अंतर्जात समूह में भ्रंश-कगार, उत्थित खंड और ज्वालामुखी शंकु; अनाच्छादन समूह में पहाड़ी ढाल, अपक्षय-मलबा, भू-स्खलन के निशान और मलबा-शंकु; नदीय समूह में बाढ़ मैदान, वेदिका, जलोढ़ पंख और गॉर्ज; हिमनदीय समूह में सर्क, U-घाटी, हिमोढ़ और बहिर्वाह मैदान; पवनीय समूह में बालू-टीले और अपवाहन गर्त; कार्स्ट समूह में घोल-रंध्र और गुफा-मुख; तथा मानवकृत समूह में खदान, तटबंध और सीढ़ीदार खेत आते हैं। एक ही समूह की पुरानी और नई भू-आकृति को एक ही रंग की हल्की-गहरी छाया से अलग किया जाता है।",
"रेखा-चिह्न और माप (चित्र 3): कगार को दाँतेदार रेखा से, तीखे शिखर को मोटी रेखा से और गोल शिखर को बिन्दुदार रेखा से दिखाया जाता है। अवनालिका (गली) को तीर-जैसे छोटे चिह्न से, भू-स्खलन की ऊपरी दरार को अर्धचंद्राकार रेखा से और शंकु को छोटे त्रिकोण से दिखाते हैं। मॉर्फोमेट्री के लिए कगार के पास उसकी ऊँचाई (जैसे ‘8 मी’) लिखी जाती है, और ढाल-वर्ग अलग पतली छायांकन-परत से दिखाए जा सकते हैं, ताकि मुख्य रंग—जो उत्पत्ति बताते हैं—छिपें नहीं।",
"क्षेत्र-जाँच सूची: क्षेत्र में हर बिन्दु पर GPS स्थिति, भू-आकृति का नाम, अनुमानित उत्पत्ति, निक्षेप का प्रकार (गोलाश्म, बालू, गाद, मलबा), ढाल, सक्रिय प्रक्रम (जैसे अपरदन या स्खलन) और फ़ोटो-संख्या लिखें। बाद में इन्हें GIS की बिन्दु-परत बनाकर मानचित्र की सीमाओं की पुष्टि करें। हर फ़ोटो में पैमाने के लिए कोई वस्तु (जैसे हथौड़ा या व्यक्ति) रखें और फ़ोटो की दिशा भी लिखें।"
], [
"Genetic groups and examples (Figure 4): the endogenic group includes fault scarps, uplifted blocks and volcanic cones; the denudational group hill slopes, weathering debris, landslide scars and debris cones; the fluvial group floodplains, terraces, alluvial fans and gorges; the glacial group cirques, U-shaped valleys, moraines and outwash plains; the aeolian group sand dunes and deflation hollows; the karst group sinkholes and cave entrances; and the man-made group quarries, embankments and terraced fields. Older and younger landforms of the same group are told apart by lighter and deeper shades of one colour.",
"Line signs and measurements (Figure 3): a scarp is shown by a toothed line, a sharp crest by a thick line and a rounded crest by a dotted line. A gully is shown by a small arrow-like sign, the head scarp of a landslide by a crescent-shaped line and a cone by a small triangle. For morphometry, the height of a scarp (such as ‘8 m’) is written beside it, and slope classes can be shown by a separate thin hatching layer so that the main colours, which show origin, are not hidden.",
"Field checklist: at each point in the field, record the GPS position, name of the landform, likely origin, type of deposit (boulders, sand, silt, debris), slope, active processes (such as erosion or sliding) and photo number. Later make these into a GIS point layer to confirm the boundaries on the map."
]);
G[1].push(
F('चित्र 3. भू-आकृतिक मानचित्र के कुछ रेखा-चिह्न (सांकेतिक)|Figure 3. Some line signs of a geomorphological map (schematic)', 660, 250, [
  (function(){ var s = l(30, 40, 150, 40, 'k'); for (var q = 36; q < 150; q += 14) s += l(q, 40, q + 4, 50, 'k'); return s; })(), t(170, 45, 's1', 'l s'),
  p('M30 90 L150 90', 'k', 'stroke-width:4'), t(170, 95, 's2', 'l s'),
  p('M30 140 L150 140', 'k', 'stroke-dasharray:2 6;stroke-width:3'), t(170, 145, 's3', 'l s'),
  p('M30 190 Q90 160 150 190', 'k'), t(170, 195, 's4', 'l s'),
  p('M360 50 L360 30 M352 38 L360 30 L368 38 M380 50 L380 30 M372 38 L380 30 L388 38', 'k'), t(410, 45, 's5', 'l s'),
  p('M352 100 L368 100 L360 86 Z', 'fl dk c0'), t(410, 95, 's6', 'l s'),
  p('M340 140 L390 140', 'sk c1'), t(410, 145, 's7', 'l s'),
  x(365, 196, '8 m', 'b'), t(410, 195, 's8', 'l s')
], {s1:'कगार (दाँते नीचे की ओर)|Scarp (teeth downslope)', s2:'तीखा शिखर|Sharp crest', s3:'गोल शिखर|Rounded crest', s4:'भू-स्खलन का शीर्ष|Landslide head scarp',
  s5:'अवनालिका (गली)|Gully', s6:'शंकु|Cone', s7:'स्थायी धारा|Perennial stream', s8:'कगार की ऊँचाई|Scarp height'},
  'ये चिह्न केवल उदाहरण हैं; अभ्यास में शिक्षक द्वारा दिया गया लीजेंड अपनाएँ।|These signs are only examples; in practice follow the legend given by your teacher.'),
F('चित्र 4. उत्पत्ति-समूह और आयु की छाया (सांकेतिक)|Figure 4. Genetic groups and shades of age (schematic)', 660, 300, [
  t(330, 24, 'hd', 's b'), t(250, 50, 'o', 's'), t(340, 50, 'm', 's'), t(430, 50, 'y', 's'),
  [['g1', 'c1'], ['g2', 'c6'], ['g3', 'c0'], ['g4', 'c4'], ['g5', 'c3'], ['g6', 'c8'], ['g7', 'c7']].map(function(q, i){
    var y = 62 + i * 32; return t(190, y + 19, q[0], 'r s') + r(215, y, 70, 24, 'fl lt ' + q[1]) + r(305, y, 70, 24, 'fl ' + q[1]) + r(395, y, 70, 24, 'fl dk ' + q[1]);
  }).join('')
], {hd:'हल्की छाया = पुरानी, गहरी छाया = नई (उदाहरण)|Light shade = older, deep shade = younger (example)', o:'पुरानी|Older', m:'मध्य|Middle', y:'नई|Younger',
  g1:'हिमनदीय|Glacial', g2:'नदीय|Fluvial', g3:'अनाच्छादन|Denudational', g4:'पवनीय|Aeolian', g5:'कार्स्ट|Karst', g6:'अंतर्जात|Endogenic', g7:'मानवकृत|Man-made'},
  'रंगों का चुनाव केवल उदाहरण है, किसी मानक तालिका की प्रतिलिपि नहीं।|The choice of colours is only an example, not a copy of any standard table.')
);

/* ---------- 3. सहसंबंध ---------- */
add(2, [
"स्पीयरमैन विधि के चरण (चित्र 3): (1) दोनों चरों को अलग-अलग कोटि दें—सबसे बड़े मान को 1 (या सबसे छोटे को 1, पर दोनों चरों में एक ही नियम); (2) हर जोड़े के लिए d = कोटि₁ − कोटि₂ निकालें; (3) d² लिखें और उनका योग करें; जाँच के लिए Σd सदा शून्य होना चाहिए; (4) सूत्र में मान रखें। सारणी साफ़ बनाने से गणना की भूल तुरंत पकड़ में आती है।",
"सार्थकता की जाँच—एक महत्वपूर्ण सीख: ऊपर के उदाहरण में r ≈ 0.775 ‘प्रबल’ दिखता है, पर केवल 5 जोड़े हैं। t = r√(n − 2) ÷ √(1 − r²) = 0.775 × 1.732 ÷ √(1 − 0.601) ≈ 1.342 ÷ 0.632 ≈ 2.12। df = n − 2 = 3 पर 0.05 स्तर (दो-पुच्छीय) का क्रांतिक मान लगभग 3.18 है। चूँकि 2.12 कम है, यह सहसंबंध सांख्यिकीय रूप से सार्थक नहीं माना जाएगा। अर्थात छोटे नमूने में ऊँचा r भी संयोग हो सकता है; इसलिए प्रैक्टिकल में कम से कम 15–30 जोड़े लेने का प्रयास करें और r के साथ उसकी सार्थकता भी लिखें।",
"सहसंबंध का पैमाना (चित्र 4) −1 से +1 तक एक रेखा के रूप में याद रखें: बीच में शून्य, दोनों ओर दुर्बल, मध्यम और प्रबल क्षेत्र। भौगोलिक उदाहरण: ऊँचाई और तापमान में प्रबल ऋणात्मक, वन क्षेत्र और भू-स्खलन घटनाओं में प्रायः ऋणात्मक, तथा नगरीकरण और साक्षरता में प्रायः धनात्मक संबंध मिलता है।"
], [
"Steps of Spearman’s method (Figure 3): (1) rank each variable separately, giving 1 to the largest value (or to the smallest, but with the same rule for both variables); (2) find d = rank₁ − rank₂ for each pair; (3) write d² and add them; as a check, Σd must always be zero; and (4) put the values into the formula. A neat table makes calculation errors easy to catch.",
"Testing significance, an important lesson: in the example above, r ≈ 0.775 looks ‘strong’, but there are only 5 pairs. t = r√(n − 2) ÷ √(1 − r²) = 0.775 × 1.732 ÷ √(1 − 0.601) ≈ 1.342 ÷ 0.632 ≈ 2.12. At df = n − 2 = 3, the critical value at the 0.05 level (two-tailed) is about 3.18. Since 2.12 is smaller, this correlation is not considered statistically significant. In other words, even a high r can be chance in a small sample; so try to take at least 15–30 pairs in the practical and report the significance along with r.",
"Remember the scale of correlation (Figure 4) as a line from −1 to +1: zero in the middle, with weak, moderate and strong zones on either side. Geographical examples: altitude and temperature show a strong negative relationship, forest cover and landslide events are often negatively related, and urbanisation and literacy are often positively related."
]);
G[2].push(
F('चित्र 3. स्पीयरमैन कोटि सहसंबंध की सारणी|Figure 3. Table for Spearman’s rank correlation', 660, 260, [
  t(80, 36, 'd', 'b'), t(200, 36, 'r1', 'b'), t(320, 36, 'r2', 'b'), x(420, 36, 'd', 'b'), x(500, 36, 'd²', 'b'),
  l(20, 46, 560, 46, 't'),
  [['A', 1, 2], ['B', 2, 1], ['C', 3, 4], ['D', 4, 3], ['E', 5, 5]].map(function(q, i){ var y = 72 + i * 26, d = q[1] - q[2];
    return x(80, y, q[0], '') + x(200, y, String(q[1]), '') + x(320, y, String(q[2]), '') + x(420, y, String(d).replace('-', '−'), '') + x(500, y, String(d * d), ''); }).join(''),
  l(20, 196, 560, 196, 't'), t(80, 218, 'sm', 'b'), x(420, 218, '0', 'b'), x(500, 218, '4', 'b'),
  x(330, 250, 'ρ = 1 − (6 × 4) ÷ (5 × 24) = 0.8', 'b')
], {d:'ज़िला|District', r1:'साक्षरता कोटि|Literacy rank', r2:'आय कोटि|Income rank', sm:'योग|Sum'},
  'जाँच: Σd = 0 होना चाहिए। आँकड़े काल्पनिक।|Check: Σd must be 0. Imaginary data.'),
F('चित्र 4. सहसंबंध गुणांक का पैमाना|Figure 4. Scale of the correlation coefficient', 660, 200, [
  r(40, 70, 97, 34, 'fl dk c8'), r(137, 70, 78, 34, 'fl c8'), r(215, 70, 115, 34, 'fl lt c8'),
  r(330, 70, 115, 34, 'fl lt c1'), r(445, 70, 78, 34, 'fl c1'), r(523, 70, 97, 34, 'fl dk c1'),
  l(40, 104, 620, 104, 'k'),
  [[-1, 40], [-0.7, 137], [-0.3, 215], [0, 330], [0.3, 445], [0.7, 523], [1, 620]].map(function(q){ return l(q[1], 104, q[1], 112) + x(q[1], 130, (q[0] > 0 ? '+' : '') + String(q[0]).replace('-', '−'), 's'); }).join(''),
  t(88, 60, 'st', 's'), t(176, 60, 'md', 's'), t(272, 60, 'wk', 's'), t(388, 60, 'wk', 's'), t(484, 60, 'md', 's'), t(572, 60, 'st', 's'),
  t(185, 160, 'ng', 'b'), t(475, 160, 'ps', 'b')
], {st:'प्रबल|strong', md:'मध्यम|moderate', wk:'दुर्बल|weak', ng:'ऋणात्मक संबंध|Negative relationship', ps:'धनात्मक संबंध|Positive relationship'},
  'यह पैमाना केवल सामान्य मार्गदर्शन है; सार्थकता नमूने के आकार पर भी निर्भर करती है।|This scale is only a general guide; significance also depends on sample size.')
);

/* ---------- 4. प्रतीपगमन एवं कारक विश्लेषण ---------- */
add(3, [
"गणना की सारणी (चित्र 3): प्रतीपगमन को व्यवस्थित करने के लिए हर स्थान के लिए x, y, अनुमानित मान ŷ = a + bx और अवशेष (y − ŷ) की सारणी बनाएँ। उदाहरण में ŷ क्रमशः 21.6, 22.8, 24.0, 25.2 और 26.4 तथा अवशेष −1.6, +1.2, +2.0, −1.2 और −0.4 हैं। अवशेषों का योग सदा लगभग शून्य होता है—यह गणना की अच्छी जाँच है। धनात्मक अवशेष वाले गाँव (जैसे तीसरा) अपेक्षा से अधिक उपज दे रहे हैं।",
"बहु-प्रतीपगमन की झलक: वास्तविकता में उपज केवल वर्षा पर नहीं, बल्कि सिंचाई, उर्वरक और मिट्टी पर भी निर्भर करती है। तब y = a + b₁x₁ + b₂x₂ + … के रूप में कई स्वतंत्र चरों वाला समीकरण बनाया जाता है, जिसकी गणना सॉफ़्टवेयर से की जाती है।",
"स्क्री आलेख (चित्र 4): कारकों की संख्या तय करने के लिए आइगेन मानों को घटते क्रम में आलेखित किया जाता है। मान लीजिए छह चरों के आइगेन मान 3.1, 1.8, 0.5, 0.3, 0.2 और 0.1 हैं (योग 6, अर्थात चरों की संख्या)। पहले दो मान 1 से अधिक हैं और आलेख में उनके बाद वक्र ‘कोहनी’ की तरह सपाट हो जाता है, इसलिए दो कारक रखे जाते हैं। ये दोनों मिलकर कुल प्रसरण का (3.1 + 1.8) ÷ 6 ≈ 82% भाग समझाते हैं।"
], [
"The calculation table (Figure 3): to organise a regression, make a table of x, y, the estimated value ŷ = a + bx and the residual (y − ŷ) for each place. In the example, ŷ is 21.6, 22.8, 24.0, 25.2 and 26.4, and the residuals are −1.6, +1.2, +2.0, −1.2 and −0.4. The residuals always add up to about zero, which is a good check on the calculation. Villages with positive residuals (such as the third) yield more than expected.",
"A glimpse of multiple regression: in reality, yield depends not only on rainfall but also on irrigation, fertiliser and soil. An equation with several independent variables, y = a + b₁x₁ + b₂x₂ + …, is then built and calculated with software.",
"The scree plot (Figure 4): to decide the number of factors, eigenvalues are plotted in decreasing order. Suppose six variables have eigenvalues of 3.1, 1.8, 0.5, 0.3, 0.2 and 0.1 (total 6, the number of variables). The first two are greater than 1, and after them the curve flattens like an ‘elbow’, so two factors are kept. Together they explain (3.1 + 1.8) ÷ 6 ≈ 82% of the total variance."
]);
G[3].push(
F('चित्र 3. अनुमानित मान और अवशेषों की सारणी|Figure 3. Table of estimated values and residuals', 660, 240, [
  x(90, 36, 'x', 'b'), x(190, 36, 'y', 'b'), x(310, 36, 'ŷ = 14.4 + 1.2x', 'b'), t(480, 36, 'rs', 'b'),
  l(30, 46, 600, 46, 't'),
  [[6, 20], [7, 24], [8, 26], [9, 24], [10, 26]].map(function(q, i){ var y = 72 + i * 26, yh = 14.4 + 1.2 * q[0], rr = q[1] - yh;
    return x(90, y, String(q[0]), '') + x(190, y, String(q[1]), '') + x(310, y, yh.toFixed(1), '') + x(480, y, (rr > 0 ? '+' : rr < 0 ? '−' : '') + Math.abs(rr).toFixed(1), rr >= 0 ? 'b' : ''); }).join(''),
  l(30, 196, 600, 196, 't'), t(190, 220, 'sm', 'b'), x(480, 220, '0.0', 'b')
], {rs:'अवशेष y − ŷ|Residual y − ŷ', sm:'अवशेषों का योग|Sum of residuals'},
  'धनात्मक अवशेष = अपेक्षा से अधिक उपज; ऋणात्मक = अपेक्षा से कम। आँकड़े काल्पनिक।|Positive residual = yield above expectation; negative = below. Imaginary data.'),
F('चित्र 4. स्क्री आलेख: कितने कारक रखें?|Figure 4. Scree plot: how many factors to keep?', 660, 280, [axes(70, 30, 600, 230), 
  [0, 1, 2, 3].map(function(z){ var y = 230 - z * 55; return l(66, y, 70, y) + x(62, y + 4, String(z), 'r s'); }).join(''),
  l(70, 175, 600, 175, 'k d'), t(595, 168, 'kz', 'r s'),
  p('M' + [3.1, 1.8, 0.5, 0.3, 0.2, 0.1].map(function(z, i){ return (110 + i * 90) + ' ' + (230 - z * 55).toFixed(1); }).join(' L'), 'sk c7'),
  [3.1, 1.8, 0.5, 0.3, 0.2, 0.1].map(function(z, i){ var xx = 110 + i * 90, y = 230 - z * 55; return c(xx, y, 5, 'fl dk ' + (z > 1 ? 'c8' : 'c0')) + x(xx, 250, String(i + 1), 's') + x(xx + 12, y - 8, String(z), 'l s'); }).join(''),
  t(335, 272, 'xa', 's'), v(24, 130, 'ya', 's'), t(330, 110, 'el', 'l s')
], {kz:'आइगेन मान = 1 (कैसर नियम)|Eigenvalue = 1 (Kaiser rule)', xa:'कारक क्रमांक|Factor number', ya:'आइगेन मान|Eigenvalue', el:'‘कोहनी’ के बाद सपाट: 2 कारक रखें|Flat after the ‘elbow’: keep 2 factors'},
  'लाल बिन्दु = 1 से अधिक आइगेन मान वाले कारक। आँकड़े काल्पनिक।|Red dots = factors with eigenvalue above 1. Imaginary data.')
);

/* ---------- 5. परिकल्पना परीक्षण ---------- */
add(4, [
"t-परीक्षण का हल किया गया उदाहरण: 10 पर्वतीय परिवारों की औसत भूमि-जोत 1.2 हे. (मानक विचलन 0.4) और 10 मैदानी परिवारों की 1.6 हे. (मानक विचलन 0.5) है। H0: दोनों की औसत जोत समान है। t = (1.6 − 1.2) ÷ √(0.4²/10 + 0.5²/10) = 0.4 ÷ √(0.016 + 0.025) = 0.4 ÷ 0.202 ≈ 1.98। df = 10 + 10 − 2 = 18 पर 0.05 का दो-पुच्छीय क्रांतिक मान लगभग 2.10 है। 1.98 इससे कम है, अतः H0 अस्वीकार करने का आधार नहीं—दिखने वाला 0.4 हे. का अंतर इतने छोटे नमूने में संयोग भी हो सकता है। बड़े नमूने से फिर जाँच करनी चाहिए।",
"ANOVA को समझना (चित्र 4): तीन ऊँचाई-क्षेत्रों के गाँवों की उपज को तीन स्तंभों में बिन्दुओं से दिखाएँ। यदि स्तंभों के माध्य एक-दूसरे से बहुत दूर हैं और हर स्तंभ के बिन्दु अपने माध्य के पास सघन हैं, तो ‘बीच का अंतर’ ‘भीतर के अंतर’ से बड़ा है और F बड़ा होगा। यदि हर समूह के बिन्दु बहुत फैले हैं, तो माध्यों का अंतर स्पष्ट नहीं होगा और F छोटा रहेगा। यही ANOVA का मूल विचार है।"
], [
"A worked t-test: the average landholding of 10 hill households is 1.2 ha (standard deviation 0.4) and of 10 plains households 1.6 ha (standard deviation 0.5). H0: the average holdings are equal. t = (1.6 − 1.2) ÷ √(0.4²/10 + 0.5²/10) = 0.4 ÷ √(0.016 + 0.025) = 0.4 ÷ 0.202 ≈ 1.98. At df = 10 + 10 − 2 = 18, the two-tailed critical value at 0.05 is about 2.10. Since 1.98 is smaller, there is no ground to reject H0; the apparent 0.4 ha difference may be chance in such a small sample. It should be tested again with a larger sample.",
"Understanding ANOVA (Figure 4): show the yields of villages in three altitude zones as dots in three columns. If the column means are far apart and the dots in each column cluster near their own mean, the ‘between’ variation is larger than the ‘within’ variation and F will be large. If the dots of every group are widely spread, the difference between means will not be clear and F will stay small. This is the basic idea of ANOVA."
]);
G[4].push(
F('चित्र 4. ANOVA: समूहों के बीच और भीतर का अंतर|Figure 4. ANOVA: variation between and within groups', 660, 290, [
  t(170, 26, 'h1', 'b'), t(500, 26, 'h2', 'b'),
  [[0, [[60, 4], [64, 6], [57, 5], [62, 3]], [[44, 5], [47, 3], [41, 6], [45, 4]], [[28, 5], [31, 4], [26, 6], [29, 3]]], [330, [[64, 4], [40, 6], [52, 5], [30, 3]], [[58, 5], [36, 3], [48, 6], [25, 4]], [[50, 5], [22, 4], [42, 6], [62, 3]]]].map(function(set){
    var dx = set[0], s = axes(dx + 40, 40, dx + 300, 240);
    [1, 2, 3].forEach(function(g){ var xx = dx + 40 + g * 65, pts = set[g], m = pts.reduce(function(acc, q){ return acc + q[0]; }, 0) / 4, ym = 240 - m * 3;
      s += l(xx - 22, ym, xx + 22, ym, 'k') + pts.map(function(q, k){ return c(xx - 9 + k * 6, 240 - q[0] * 3, 4, 'fl dk ' + ['c1', 'c6', 'c2'][g - 1]); }).join('') + x(xx, 260, ['A', 'B', 'C'][g - 1], 's b'); });
    return s;
  }).join(''),
  t(170, 282, 'f1', 's'), t(500, 282, 'f2', 's')
], {h1:'F बड़ा: समूह स्पष्ट अलग|Large F: groups clearly apart', h2:'F छोटा: अंतर अस्पष्ट|Small F: difference unclear', f1:'माध्य दूर, बिन्दु सघन|means apart, dots tight', f2:'बिन्दु बहुत फैले|dots widely spread'},
  'काली रेखा = समूह का माध्य; A, B, C = तीन ऊँचाई-क्षेत्र। आँकड़े काल्पनिक।|Black line = group mean; A, B, C = three altitude zones. Imaginary data.')
);

/* ---------- 6. तापमान परिवर्तन ---------- */
add(5, [
"नगरीय ऊष्मा द्वीप की परिच्छेदिका (चित्र 3): LST मानचित्र पर ग्रामीण क्षेत्र से नगर के केंद्र होते हुए दूसरी ओर के ग्रामीण क्षेत्र तक एक रेखा खींचें और उस पर LST के मान पढ़ें। सामान्यतः खेत और वन वाले भाग ठंडे, नगर का किनारा गर्म और घना बसा केंद्र सबसे गर्म होता है; बीच में कोई बड़ा पार्क या झील हो तो वहाँ तापमान अचानक गिरता है। नगर-केंद्र और ग्रामीण भाग के औसत LST का अंतर ऊष्मा द्वीप की तीव्रता है।",
"LST और NDVI (चित्र 4): हर कोशिका का NDVI और LST लेकर प्रकीर्ण आरेख बनाएँ। सामान्यतः घनी वनस्पति (ऊँचा NDVI) वाले भाग ठंडे होते हैं, क्योंकि पौधे वाष्पोत्सर्जन से ऊष्मा उपयोग करते हैं; इसलिए संबंध प्रायः ऋणात्मक मिलता है।",
"5-वर्षीय चल-माध्य की गणना: पहले पाँच वर्षों के मानों का औसत निकालकर उसे तीसरे वर्ष के सामने लिखें; फिर एक वर्ष आगे खिसककर अगले पाँच का औसत चौथे वर्ष के सामने—यही क्रम अंत तक चलाएँ।"
], [
"Urban heat island profile (Figure 3): draw a line on the LST map from the countryside through the city centre to the countryside on the other side, and read the LST values along it. Usually fields and forests are cool, the city edge warm and the densely built centre hottest; a large park or lake on the way causes a sudden drop. The difference between the mean LST of the city centre and the countryside is the intensity of the heat island.",
"LST and NDVI (Figure 4): take the NDVI and LST of each cell and draw a scatter diagram. Areas with dense vegetation (high NDVI) are usually cooler, because plants use heat in transpiration, so the relationship is usually negative.",
"Calculating a 5-year moving average: average the first five years and write the result against the third year; then move one year forward and write the average of the next five against the fourth year, continuing to the end."
]);
G[5].push(
F('चित्र 3. नगरीय ऊष्मा द्वीप: LST परिच्छेदिका (सांकेतिक)|Figure 3. Urban heat island: LST profile (schematic)', 660, 280, [
  r(60, 205, 110, 25, 'fl c6'), r(170, 205, 90, 25, 'fl lt c0'), r(260, 205, 70, 25, 'fl dk c0'), r(330, 205, 40, 25, 'fl c6'), r(370, 205, 80, 25, 'fl dk c0'), r(450, 205, 90, 25, 'fl lt c0'), r(540, 205, 80, 25, 'fl c6'),
  axes(60, 30, 620, 205),
  p('M60 165 C110 160 150 150 190 120 S250 70 290 62 L330 70 L350 120 L370 72 C400 60 430 68 460 110 S540 158 620 165', 'sk c8'),
  [26, 30, 34, 38].map(function(z){ var y = 205 - (z - 24) * 12; return l(56, y, 60, y) + x(52, y + 4, String(z), 'r s'); }).join(''),
  t(115, 250, 'ru', 's'), t(215, 250, 'sb', 's'), t(300, 250, 'cb', 's'), t(358, 272, 'pk', 'l s'), t(500, 250, 'sb', 's'), t(580, 250, 'ru', 's'),
  a(350, 255, 350, 234), t(330, 28, 'pe', 's b'), v(20, 120, 'ya', 's')
], {ru:'ग्रामीण|Rural', sb:'उपनगर|Suburb', cb:'घना केंद्र|Dense centre', pk:'पार्क/झील|Park or lake', pe:'नगर-केंद्र सबसे गर्म|City centre hottest', ya:'LST (°C)|LST (°C)'},
  'नीचे की पट्टी भूमि उपयोग दिखाती है: हरा = वनस्पति, गहरा = घना निर्मित क्षेत्र।|The strip at the bottom shows land use: green = vegetation, dark = dense built-up area.'),
F('चित्र 4. NDVI और LST का ऋणात्मक संबंध (सांकेतिक)|Figure 4. Negative relationship between NDVI and LST (schematic)', 660, 280, [axes(70, 30, 600, 230), 
  [0, 0.2, 0.4, 0.6, 0.8].map(function(z){ var xx = 70 + z * 625; return l(xx, 230, xx, 234) + x(xx, 250, z.toFixed(1), 's'); }).join(''),
  [25, 30, 35, 40].map(function(z){ var y = 230 - (z - 22) * 10; return l(66, y, 70, y) + x(62, y + 4, String(z), 'r s'); }).join(''),
  [3, -2, 4, -3, 1, -4, 2, 0, -1, 3, -2, 1, -3, 2, 0].map(function(j, i){ var nd = 0.03 + i * 0.05, ls = 40 - nd * 16 + j * 0.6; return c((70 + nd * 625).toFixed(1), (230 - (ls - 22) * 10).toFixed(1), 4.5, 'fl dk c3'); }).join(''),
  p('M' + (70 + 0.02 * 625) + ' ' + (230 - (40 - 0.02 * 16 - 22) * 10).toFixed(1) + ' L' + (70 + 0.74 * 625) + ' ' + (230 - (40 - 0.74 * 16 - 22) * 10).toFixed(1), 'k d'),
  t(330, 272, 'xa', 's'), v(24, 130, 'ya', 's'), t(420, 60, 'nt', 'l s')
], {xa:'NDVI (वनस्पति)|NDVI (vegetation)', ya:'LST (°C)|LST (°C)', nt:'अधिक वनस्पति → कम तापमान|More vegetation → lower temperature'},
  'हर बिन्दु एक कोशिका है; आँकड़े सांकेतिक।|Each dot is one cell; schematic values.')
);

/* ---------- 7. वर्षा में विचलन ---------- */
add(6, [
"वर्षा परिक्षेपण आरेख (चित्र 3): एक ऊर्ध्वाधर मापनी पर हर वर्ष की वर्षा को एक बिन्दु से अंकित करें। फिर मानों को आरोही क्रम में रखकर माध्यिका (बीच का मान) तथा निचली और ऊपरी चतुर्थक (Q1 और Q3) चिह्नित करें। उदाहरण के क्रमबद्ध मान 700, 800, 850, 900, 950, 1000, 1100, 1200, 1200, 1300 हैं; माध्यिका = (950 + 1000) ÷ 2 = 975 मिमी, Q1 = 850 और Q3 = 1200 मिमी। चतुर्थक विचलन = (Q3 − Q1) ÷ 2 = 175 मिमी। यह आरेख एक नज़र में बताता है कि अधिकतर वर्ष किस सीमा में रहते हैं और कौन-से वर्ष असामान्य हैं।",
"मासिक परिवर्तनशीलता (चित्र 4): भारत में कुल वर्षा का अधिकांश भाग जून से सितंबर में होता है, पर परिवर्तनशीलता महीनों में अलग है। मानसून के मुख्य महीनों (जुलाई-अगस्त) में वर्षा अधिक होने के साथ CV प्रायः कम रहता है, जबकि मानसून के आरंभ-अंत (जून, सितंबर-अक्टूबर) और शुष्क महीनों में वर्षा कम पर CV बहुत अधिक होता है। किसानों के लिए यह जानना उपयोगी है, क्योंकि बुआई और कटाई इन्हीं अनिश्चित महीनों में होती है।",
"समवर्षा-परिवर्तनशीलता मानचित्र: किसी ज़िले या राज्य के 15–20 स्टेशनों के CV निकालकर उन्हें आधार मानचित्र पर लिखें और 5% या 10% के अंतर पर समान CV वाली रेखाएँ खींचें—यही विधि BA में समवर्षा रेखाएँ खींचने में अपनाई जाती है। फिर देखें कि कौन-से भाग सूखा-प्रवण हैं। अंत में CV मानचित्र की तुलना वार्षिक वर्षा के मानचित्र से करें: प्रायः जहाँ वर्षा कम है वहीं CV अधिक मिलता है, अर्थात शुष्क क्षेत्रों की खेती दोहरे जोखिम में रहती है—कम वर्षा और अनिश्चित वर्षा।"
], [
"Rainfall dispersion diagram (Figure 3): mark each year’s rainfall as a dot on a vertical scale. Then arrange the values in ascending order and mark the median (the middle value) and the lower and upper quartiles (Q1 and Q3). The ordered values in the example are 700, 800, 850, 900, 950, 1000, 1100, 1200, 1200, 1300; median = (950 + 1000) ÷ 2 = 975 mm, Q1 = 850 and Q3 = 1200 mm. Quartile deviation = (Q3 − Q1) ÷ 2 = 175 mm. The diagram shows at a glance the range within which most years fall and which years are unusual.",
"Monthly variability (Figure 4): most of India’s rainfall comes from June to September, but variability differs between months. In the main monsoon months (July and August) rainfall is high and the CV usually low, while at the start and end of the monsoon (June, September and October) and in the dry months rainfall is low but the CV very high. This is useful for farmers, because sowing and harvesting fall in these uncertain months.",
"Map of rainfall variability: calculate the CV for 15–20 stations of a district or state, write them on a base map and draw lines of equal CV at 5% or 10% intervals, the same method used at BA level for drawing isohyets. Then see which parts are drought-prone. Finally, compare the CV map with the map of annual rainfall: CV is usually highest where rainfall is lowest, so farming in dry areas faces a double risk, low rainfall and uncertain rainfall."
]);
G[6].push(
F('चित्र 3. वर्षा परिक्षेपण आरेख|Figure 3. Rainfall dispersion diagram', 660, 320, [
  l(200, 30, 200, 290),
  [700, 800, 900, 1000, 1100, 1200, 1300].map(function(z){ var y = 290 - (z - 650) * 0.38; return l(194, y, 200, y) + x(188, y + 4, String(z), 'r s'); }).join(''),
  [[700, 0], [800, 0], [850, 0], [900, 0], [950, 0], [1000, 0], [1100, 0], [1200, -1], [1200, 1], [1300, 0]].map(function(q){ return c(240 + q[1] * 10, (290 - (q[0] - 650) * 0.38).toFixed(1), 5, 'fl dk c1'); }).join(''),
  [[975, 'md', 'c8'], [850, 'q1', 'c0'], [1200, 'q3', 'c0']].map(function(q){ var y = (290 - (q[0] - 650) * 0.38).toFixed(1); return l(215, y, 300, y, q[1] === 'md' ? 'k' : 'k d') + t(310, +y + 5, q[1], 'l s'); }).join(''),
  v(150, 160, 'ya', 's'), t(450, 300, 'qd', 's')
], {md:'माध्यिका = 975 मिमी|Median = 975 mm', q1:'Q1 = 850 मिमी|Q1 = 850 mm', q3:'Q3 = 1200 मिमी|Q3 = 1200 mm', ya:'वार्षिक वर्षा (मिमी)|Annual rainfall (mm)', qd:'चतुर्थक विचलन = (1200 − 850) ÷ 2 = 175 मिमी|Quartile deviation = (1200 − 850) ÷ 2 = 175 mm'},
  'हर बिन्दु एक वर्ष है (उदाहरण के 10 वर्ष, काल्पनिक)।|Each dot is one year (the 10 example years, imaginary).'),
F('चित्र 4. मासिक वर्षा और परिवर्तन गुणांक (सांकेतिक)|Figure 4. Monthly rainfall and coefficient of variation (schematic)', 660, 300, [
  axes(60, 30, 600, 240), l(600, 30, 600, 240),
  [15, 12, 10, 8, 20, 110, 260, 240, 150, 40, 10, 6].map(function(z, i){ var xx = 70 + i * 44; return r(xx, (240 - z * 0.75).toFixed(1), 28, (z * 0.75).toFixed(1), 'fl c1') + t(xx + 14, 258, 'm' + (i + 1), 's'); }).join(''),
  p('M' + [110, 120, 140, 150, 110, 55, 28, 30, 45, 90, 140, 150].map(function(z, i){ return (84 + i * 44) + ' ' + (240 - z * 1.2).toFixed(1); }).join(' L'), 'sk c8'),
  [0, 100, 200].map(function(z){ var y = 240 - z * 0.75; return x(54, y + 4, String(z), 'r s'); }).join(''),
  [0, 50, 100, 150].map(function(z){ var y = 240 - z * 1.2; return x(606, y + 4, String(z), 'l s'); }).join(''),
  r(80, 280, 18, 10, 'fl c1'), t(104, 290, 'k1', 'l s'), l(330, 285, 360, 285, 'sk c8'), t(366, 290, 'k2', 'l s')
], {m1:'ज|J', m2:'फ़|F', m3:'मा|M', m4:'अ|A', m5:'म|M', m6:'जू|J', m7:'जु|J', m8:'अ|A', m9:'सि|S', m10:'अ|O', m11:'न|N', m12:'दि|D',
  k1:'माध्य वर्षा (मिमी, बायाँ अक्ष)|Mean rainfall (mm, left axis)', k2:'CV % (दायाँ अक्ष)|CV % (right axis)'},
  'मानसून के मुख्य महीनों में वर्षा अधिक और CV कम; शुष्क महीनों में उलटा। मान सांकेतिक।|Main monsoon months: high rain, low CV; dry months the reverse. Schematic values.')
);

/* ---------- 8. हिम पिघलन एवं समुद्र तल ---------- */
add(7, [
"NDSI का गणना-उदाहरण: किसी कोशिका में हरे बैंड का परावर्तन 0.60 और लघु-तरंग अवरक्त का 0.10 है, तो NDSI = (0.60 − 0.10) ÷ (0.60 + 0.10) = 0.50 ÷ 0.70 ≈ 0.71—यह हिम है। एक सूखी मिट्टी वाली कोशिका में ये मान 0.15 और 0.25 हों तो NDSI = −0.10 ÷ 0.40 = −0.25—यह हिम नहीं है।",
"हिमनद के क्षेत्र (चित्र 3): ऊपरी भाग संचय क्षेत्र है, जहाँ वर्ष भर में गिरी हिम पूरी पिघलती नहीं; निचला भाग क्षरण क्षेत्र है, जहाँ पिघलन अधिक है। इनकी सीमा संतुलन-रेखा कहलाती है, जिसकी ऊँचाई ग्रीष्म के अंत के उपग्रह चित्रों में हिम-रेखा से अनुमानित की जाती है। यदि कई वर्षों में यह रेखा ऊपर खिसक रही हो, तो संचय क्षेत्र छोटा हो रहा है और हिमनद का भविष्य में और पीछे हटना संभावित है।",
"ज्वार-मापी आलेख का उदाहरण (चित्र 4, काल्पनिक): किसी केंद्र पर 1990 का वार्षिक माध्य समुद्र तल एक संदर्भ-तल से 7,000 मिमी और 2020 का 7,110 मिमी है, बीच के वर्षों में उतार-चढ़ाव के साथ। प्रतीपगमन रेखा का ढाल लगभग 110 ÷ 30 ≈ 3.7 मिमी प्रति वर्ष आता है। इसी दर से अगले 50 वर्षों में लगभग 18 सेमी और वृद्धि का अनुमान होगा, पर वास्तविक भविष्य दर उत्सर्जन पर निर्भर करती है।"
], [
"An NDSI calculation: in a cell, the reflectance in the green band is 0.60 and in the shortwave infrared 0.10, so NDSI = (0.60 − 0.10) ÷ (0.60 + 0.10) = 0.50 ÷ 0.70 ≈ 0.71: this is snow. In a dry soil cell with values of 0.15 and 0.25, NDSI = −0.10 ÷ 0.40 = −0.25: not snow.",
"Zones of a glacier (Figure 3): the upper part is the accumulation zone, where the snow that falls in a year does not all melt; the lower part is the ablation zone, where melting is greater. Their boundary is the equilibrium line, whose height is estimated from the snow line in late-summer satellite images. If this line moves upward over several years, the accumulation zone is shrinking and further retreat of the glacier is likely.",
"An example tide-gauge graph (Figure 4, imaginary): at a station, the annual mean sea level in 1990 is 7,000 mm above a reference level and in 2020 7,110 mm, with ups and downs in between. The slope of the regression line comes to about 110 ÷ 30 ≈ 3.7 mm per year. At this rate about 18 cm more rise would be expected in the next 50 years, but the actual future rate depends on emissions."
]);
G[7].push(
F('चित्र 3. हिमनद के संचय और क्षरण क्षेत्र|Figure 3. Accumulation and ablation zones of a glacier', 660, 280, [
  p('M20 60 L200 50 L420 150 L640 240 L640 270 L20 270 Z', 'fl lt c0'),
  p('M30 62 L200 52 L330 110 L330 150 L200 120 L30 110 Z', 'fl c1', 'opacity:0.35'),
  p('M330 110 L520 196 L520 214 L330 150 Z', 'fl lt c1'),
  l(330, 90, 330, 170, 'k d'), t(330, 82, 'ela', 'b'),
  t(160, 95, 'acc', 'b'), t(160, 140, 'acc2', 's'), t(450, 226, 'abl', 'b'), t(450, 254, 'abl2', 's'),
  p('M520 205 C560 215 600 226 640 236', 'sk c1', 'stroke-width:2'), t(540, 190, 'sn', 'l s')
], {ela:'संतुलन-रेखा|Equilibrium line', acc:'संचय क्षेत्र|Accumulation zone', acc2:'हिम जमा होता है|snow builds up', abl:'क्षरण क्षेत्र|Ablation zone', abl2:'पिघलन अधिक|more melting', sn:'थूथन|Snout'},
  'संतुलन-रेखा का ऊपर खिसकना गर्म होती जलवायु का संकेत है।|An upward shift of the equilibrium line is a sign of a warming climate.'),
F('चित्र 4. ज्वार-मापी आँकड़े: समुद्र तल की प्रवृत्ति (काल्पनिक)|Figure 4. Tide-gauge data: sea-level trend (imaginary)', 660, 280, [axes(80, 30, 620, 230), 
  [7000, 7040, 7080, 7120].map(function(z){ var y = 230 - (z - 6980) * 1.3; return l(76, y, 80, y) + x(72, y + 4, String(z), 'r s'); }).join(''),
  [1990, 2000, 2010, 2020].map(function(z){ var xx = 100 + (z - 1990) * 16.5; return l(xx, 230, xx, 234) + x(xx, 250, String(z), 's'); }).join(''),
  p('M' + [0, 12, 5, 15, 9, 22, 18, 30, 24, 33, 41, 35, 47, 52, 44, 58, 61, 55, 68, 73, 70, 79, 85, 80, 90, 96, 92, 101, 106, 104, 110].map(function(z, i){ return (100 + i * 16.5).toFixed(1) + ' ' + (230 - (7000 + z - 6980) * 1.3).toFixed(1); }).join(' L'), 'sk c1', 'stroke-width:2'),
  p('M100 ' + (230 - 20 * 1.3).toFixed(1) + ' L595 ' + (230 - 130 * 1.3).toFixed(1), 'k d'),
  t(300, 80, 'rt', 'l s b'), t(350, 272, 'xa', 's'), v(22, 130, 'ya', 's')
], {rt:'प्रवृत्ति ≈ 3.7 मिमी/वर्ष|Trend ≈ 3.7 mm per year', xa:'वर्ष|Year', ya:'माध्य समुद्र तल (मिमी)|Mean sea level (mm)'},
  'नीली रेखा = वार्षिक माध्य; टूटी रेखा = प्रतीपगमन प्रवृत्ति।|Blue line = annual mean; broken line = regression trend.')
);

/* ---------- 9. रेडियोकार्बन ---------- */
add(8, [
"कार्बन-14 का चक्र (चित्र 3): ऊपरी वायुमंडल में न्यूट्रॉन नाइट्रोजन-14 से टकराकर कार्बन-14 बनाते हैं; यह ऑक्सीजन से मिलकर CO₂ बनता है और प्रकाश-संश्लेषण से पौधों में, फिर शाकाहारी और मांसाहारी जीवों में पहुँचता है। जीव की मृत्यु के बाद यह ‘आदान-प्रदान’ रुक जाता है और केवल क्षय चलता है; कार्बन-14 बीटा-क्षय से फिर नाइट्रोजन-14 बन जाता है। यही कारण है कि केवल वही पदार्थ तिथि-योग्य है जिसने जीवन-काल में वायुमंडल से कार्बन लिया हो।",
"कैलिब्रेशन को समझना: मान लीजिए किसी नमूने की परंपरागत आयु 5200 ± 60 BP है। कैलिब्रेशन वक्र पर यह आयु एक नहीं, बल्कि कैलेंडर वर्षों की एक सीमा से मेल खाती है। इसलिए कैलिब्रेटेड आयु प्रायः ‘95% संभावना के साथ इतने से इतने cal BP’ के रूप में लिखी जाती है। प्रैक्टिकल में कैलिब्रेशन के लिए प्रकाशित स्रोत में दी गई कैलिब्रेटेड आयु ही उद्धृत करें, और यदि स्वयं किसी मुक्त ऑनलाइन कैलिब्रेशन कार्यक्रम का उपयोग करें तो उसका नाम और प्रयुक्त वक्र भी लिखें।",
"नमूना-सारणी का प्रारूप (चित्र 4): फ़ाइल की मुख्य सारणी में स्तंभ एक निश्चित क्रम में रखें और हर पंक्ति के अंत में स्रोत लिखें। अनिश्चितता (±) कभी न छोड़ें।"
], [
"The carbon-14 cycle (Figure 3): in the upper atmosphere, neutrons strike nitrogen-14 to form carbon-14; this combines with oxygen to form CO₂ and through photosynthesis enters plants, then herbivores and carnivores. After an organism dies this ‘exchange’ stops and only decay continues; carbon-14 turns back into nitrogen-14 by beta decay. This is why only material that took carbon from the atmosphere during its life can be dated.",
"Understanding calibration: suppose a sample has a conventional age of 5200 ± 60 BP. On the calibration curve this age matches not one calendar year but a range of calendar years. So a calibrated age is usually written as ‘from so many to so many cal BP at 95% probability’. In the practical, quote the calibrated age given in the published source, and if you use a free online calibration program yourself, write its name and the curve used.",
"Format of the sample table (Figure 4): keep the columns of the file’s main table in a fixed order and write the source at the end of each row. Never leave out the uncertainty (±), because without it the age has incomplete scientific meaning."
]);
G[8].push(
F('चित्र 3. कार्बन-14 का चक्र|Figure 3. The carbon-14 cycle', 660, 300, [
  box(230, 10, 200, 56, 'fl lt c1', 'a1', 'a2'),
  box(20, 120, 180, 56, 'fl lt c6', 'b1', 'b2'), box(240, 120, 180, 56, 'fl lt c4', 'c1', 'c2'), box(460, 120, 180, 56, 'fl lt c0', 'd1', 'd2'),
  box(240, 230, 180, 56, 'fl lt c8', 'e1', 'e2'),
  p('M240 50 C150 60 110 90 110 118', 'ar'), a(200, 148, 238, 148), a(420, 148, 458, 148), p('M550 178 C550 230 470 258 422 258', 'ar'),
  p('M330 228 C330 200 360 190 430 200 C500 210 530 120 430 70', 'ar', 'stroke-dasharray:5 5'), t(520, 92, 'rt', 'l s')
], {a1:'वायुमंडल|Atmosphere', a2:'N-14 → C-14 → CO₂|N-14 → C-14 → CO₂', b1:'पौधे|Plants', b2:'प्रकाश-संश्लेषण|photosynthesis', c1:'जीव|Animals', c2:'भोजन-शृंखला|food chain',
  d1:'मृत्यु|Death', d2:'आदान-प्रदान बंद|exchange stops', e1:'क्षय|Decay', e2:'C-14 → N-14|C-14 → N-14', rt:'नाइट्रोजन वापस|nitrogen returns'}),
F('चित्र 4. रेडियोकार्बन आँकड़ों की सारणी का प्रारूप|Figure 4. Format of the radiocarbon data table', 660, 230, [
  r(10, 30, 640, 160, 'bx'), r(10, 30, 640, 40, 'fl lt c4'),
  [10, 50, 140, 220, 300, 360, 470, 570, 650].map(function(xx){ return l(xx, 30, xx, 190, 't'); }).join(''),
  l(10, 110, 650, 110, 't'), l(10, 150, 650, 150, 't'),
  t(30, 55, 'h1', 's b'), t(95, 55, 'h2', 's b'), t(180, 55, 'h3', 's b'), t(260, 55, 'h4', 's b'), t(330, 55, 'h5', 's b'), t(415, 55, 'h6', 's b'), t(520, 55, 'h7', 's b'), t(610, 55, 'h8', 's b'),
  x(30, 95, '1', 's'), x(95, 95, '—', 's'), x(180, 95, 'XX-1234', 's'), t(260, 95, 'pt', 's'), x(330, 95, '2.4', 's'), x(415, 95, '5200 ± 60', 's'), t(520, 95, 'cal', 's'), t(610, 95, 'src', 's'),
  x(30, 135, '2', 's'), x(30, 175, '…', 's'), t(330, 215, 'nt', 's')
], {h1:'क्र.|No.', h2:'स्थल|Site', h3:'लैब कोड|Lab code', h4:'पदार्थ|Material', h5:'गहराई मी|Depth m', h6:'14C आयु BP|14C age BP', h7:'cal BP (95%)|cal BP (95%)', h8:'स्रोत|Source',
  pt:'पीट|Peat', cal:'स्रोत से|from source', src:'लेखक, वर्ष|author, year', nt:'उदाहरण-पंक्ति काल्पनिक है; हर पंक्ति में स्रोत अवश्य दें।|The example row is imaginary; give the source in every row.'})
);

/* ---------- 10. वृक्ष-वलय एवं वार्व ---------- */
add(9, [
"वलय-चौड़ाई सूचकांक (चित्र 4): युवा पेड़ के वलय स्वाभाविक रूप से चौड़े और पुराने होने पर संकरे होते जाते हैं। इस ‘आयु-प्रभाव’ को हटाने के लिए हर वर्ष की वास्तविक चौड़ाई को उस आयु में अपेक्षित चौड़ाई (वक्र से निकाली गई) से भाग दिया जाता है: सूचकांक = वास्तविक ÷ अपेक्षित। जैसे किसी वर्ष वास्तविक चौड़ाई 0.8 मिमी और अपेक्षित 1.0 मिमी है, तो सूचकांक 0.8—अर्थात सामान्य से 20% कम वृद्धि, जो उस वर्ष के सूखे या ठंड का संकेत हो सकती है। कई पेड़ों के सूचकांकों का औसत ‘स्थल कालक्रम’ बनाता है, जिसमें 1.0 सामान्य वृद्धि है।",
"स्केलेटन प्लॉट बनाने के चरण: ग्राफ़-पेपर की पट्टी पर हर वर्ष के लिए एक खाना रखें; किसी वलय को उसके पड़ोसी वलयों की तुलना में जितना संकरा पाएँ, उतनी लंबी खड़ी रेखा बनाएँ, और सामान्य वलयों पर कुछ न बनाएँ। विभिन्न पेड़ों की पट्टियों को आगे-पीछे खिसकाकर वह स्थिति खोजें जहाँ लंबी रेखाएँ एक साथ मिलती हैं। यही क्रॉस-डेटिंग का सबसे सरल हस्त-विधि रूप है। मिलान के बाद प्रमुख संकरे वलयों के वर्ष लिखें और उन्हें मौसम विभाग के ज्ञात सूखा-वर्षों से मिलाकर देखें कि पेड़ ने जलवायु को कितनी अच्छी तरह दर्ज किया है।"
], [
"Ring-width index (Figure 4): a young tree naturally forms wide rings, which become narrower as it ages. To remove this ‘age effect’, each year’s actual width is divided by the width expected at that age (taken from a fitted curve): index = actual ÷ expected. If in some year the actual width is 0.8 mm and the expected 1.0 mm, the index is 0.8, meaning growth 20% below normal, which may signal drought or cold in that year. Averaging the indices of many trees gives a ‘site chronology’, in which 1.0 is normal growth.",
"Steps of a skeleton plot: on a strip of graph paper, keep one box for each year; for a ring narrower than its neighbours, draw a vertical line whose length matches how narrow it is, and draw nothing for normal rings. Slide the strips of different trees back and forth to find the position where the long lines coincide. This is the simplest manual form of cross-dating. After matching, write the years of the main narrow rings and compare them with the drought years known from weather records to see how well the tree has recorded the climate."
]);
G[9].push(
F('चित्र 4. वलय-चौड़ाई सूचकांक: एक सांकेतिक स्थल कालक्रम|Figure 4. Ring-width index: a schematic site chronology', 660, 280, [axes(70, 30, 620, 230), 
  [0.6, 0.8, 1.0, 1.2, 1.4].map(function(z){ var y = 230 - (z - 0.5) * 190; return l(66, y, 70, y) + x(62, y + 4, z.toFixed(1), 'r s'); }).join(''),
  l(70, 230 - 0.5 * 190, 620, 230 - 0.5 * 190, 'k d'),
  p('M' + [1.05, 0.98, 1.12, 0.9, 1.02, 0.72, 0.95, 1.1, 1.18, 1.0, 0.85, 1.06, 0.68, 0.94, 1.08, 1.15, 0.97, 1.03, 0.78, 1.0, 1.1, 0.96].map(function(z, i){ return (80 + i * 25).toFixed(0) + ' ' + (230 - (z - 0.5) * 190).toFixed(1); }).join(' L'), 'sk c6'),
  [[5, 0.72], [12, 0.68], [18, 0.78]].map(function(q){ return c(80 + q[0] * 25, (230 - (q[1] - 0.5) * 190).toFixed(1), 6, 'fl dk c8'); }).join(''),
  t(600, 122, 'nm', 'r s'), t(290, 225, 'dr', 's'), t(345, 270, 'xa', 's'), v(24, 130, 'ya', 's')
], {nm:'1.0 = सामान्य वृद्धि|1.0 = normal growth', dr:'लाल = संभावित सूखा वर्ष|Red = likely drought years', xa:'वर्ष →|Years →', ya:'वलय-चौड़ाई सूचकांक|Ring-width index'},
  'सूचकांक = वास्तविक चौड़ाई ÷ अपेक्षित चौड़ाई; मान सांकेतिक।|Index = actual width ÷ expected width; schematic values.')
);

/* ---------- 11. OSL एवं TSL ---------- */
add(10, [
"De कैसे मापा जाता है—SAR विधि का विचार (चित्र 3): क्वार्ट्ज़ OSL में प्रायः ‘एकल-अंश पुनर्जनित मात्रा’ (Single Aliquot Regenerative dose, SAR) विधि अपनाई जाती है। पहले नमूने का प्राकृतिक संकेत मापा जाता है। फिर उसी अंश को शून्य करके प्रयोगशाला में ज्ञात मात्राएँ (जैसे 10, 20, 40 Gy) दी जाती हैं और हर बार संकेत मापा जाता है। इन बिन्दुओं से ‘मात्रा-प्रतिक्रिया वक्र’ बनता है। प्राकृतिक संकेत को इस वक्र पर रखकर जिस मात्रा पर वह मेल खाता है, वही De है।",
"मात्रा-दर के स्रोत (चित्र 4): कण को विकिरण चार स्रोतों से मिलता है—आसपास के अवसाद में उपस्थित यूरेनियम, थोरियम और पोटैशियम-40 के अल्फ़ा, बीटा और गामा कण, तथा अंतरिक्ष से आने वाली ब्रह्मांडीय किरणें। यदि सूखे अवसाद की मात्रा-दर 3.3 Gy/ka हो और नमी के कारण यह लगभग 10% घटे, तो प्रयुक्त मात्रा-दर लगभग 3.0 Gy/ka होगी।"
], [
"How De is measured, the idea of the SAR method (Figure 3): for quartz OSL the Single Aliquot Regenerative dose (SAR) method is usually used. First the natural signal of the sample is measured. Then the same aliquot is reset and given known doses in the laboratory (such as 10, 20 and 40 Gy), and the signal is measured each time. These points form a ‘dose-response curve’. The natural signal is placed on this curve, and the dose at which it matches is the De.",
"Sources of the dose rate (Figure 4): a grain receives radiation from four sources: alpha, beta and gamma particles from uranium, thorium and potassium-40 in the surrounding sediment, and cosmic rays from space. Water filling the spaces between grains absorbs part of this radiation. For example, if the dose rate of the dry sediment is 3.3 Gy/ka and moisture lowers it by about 10%, the dose rate used will be about 3.0 Gy/ka, and the age rises in the same proportion."
]);
G[10].push(
F('चित्र 3. मात्रा-प्रतिक्रिया वक्र से De निकालना|Figure 3. Finding De from the dose-response curve', 660, 290, [axes(80, 30, 600, 240), 
  [0, 10, 20, 30, 40, 50].map(function(z){ var xx = 80 + z * 10; return l(xx, 240, xx, 244) + x(xx, 260, String(z), 's'); }).join(''),
  p('M80 240 C200 170 330 115 580 70', 'sk c7'),
  [[10, 199], [20, 166], [40, 116]].map(function(q){ return c(80 + q[0] * 10, q[1], 5, 'fl dk c7'); }).join(''),
  l(80, 140, 380, 140, 'k d'), l(380, 140, 380, 240, 'k d'), c(380, 140, 6, 'fl dk c8'),
  t(90, 132, 'nat', 'l s b'), x(390, 228, 'De ≈ 30 Gy', 'l b'), t(500, 175, 'reg', 's'), v(26, 135, 'ya', 's'), t(340, 284, 'xa', 's')
], {nat:'प्राकृतिक संकेत|Natural signal', reg:'बैंगनी बिन्दु: प्रयोगशाला मात्राएँ|Purple dots: laboratory doses', ya:'OSL संकेत|OSL signal', xa:'मात्रा (Gy)|Dose (Gy)'},
  'प्राकृतिक संकेत वक्र को जिस मात्रा पर काटता है, वही समतुल्य मात्रा De है। मान सांकेतिक।|The dose at which the natural signal meets the curve is the equivalent dose De. Schematic values.'),
F('चित्र 4. एक कण को मिलने वाले विकिरण के स्रोत|Figure 4. Sources of radiation reaching a grain', 660, 280, [
  r(20, 80, 620, 180, 'fl lt c2'),
  [[60, 120], [120, 200], [200, 150], [460, 120], [540, 210], [590, 140], [130, 110], [500, 240]].map(function(q){ return c(q[0], q[1], 6, 'fl c4'); }).join(''),
  c(330, 170, 22, 'fl lt c1'), t(330, 175, 'gr', 's b'),
  a(150, 120, 304, 158), a(500, 125, 354, 160), a(160, 220, 306, 182), a(330, 20, 330, 145),
  t(110, 100, 'u', 's'), t(560, 105, 'th', 's'), t(150, 245, 'k', 's'), t(360, 40, 'co', 'l s'),
  c(470, 230, 10, 'wt'), t(490, 235, 'wa', 'l s')
], {gr:'कण|Grain', u:'U (अल्फ़ा, बीटा, गामा)|U (alpha, beta, gamma)', th:'Th (अल्फ़ा, बीटा, गामा)|Th (alpha, beta, gamma)', k:'K-40 (बीटा, गामा)|K-40 (beta, gamma)',
  co:'ब्रह्मांडीय किरणें (गहराई से घटतीं)|Cosmic rays (fall with depth)', wa:'जल कुछ विकिरण सोखता है|water absorbs some radiation'},
  'मात्रा-दर = इन सभी स्रोतों का योग, नमी के अनुसार सुधारा हुआ।|Dose rate = the sum of all these sources, corrected for moisture.')
);
})(window.BHUGOL = window.BHUGOL || {});
