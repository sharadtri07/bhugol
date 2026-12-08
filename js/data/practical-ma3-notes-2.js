/* भूगोल अध्ययन — MA सेमेस्टर III प्रायोगिक: टॉपिक 4–6 के नोट्स और चित्र
 * (नदी भू-आकृतिक विश्लेषण: हैक का प्रवाह प्रवणता सूचकांक, वेग एवं विसर्जन, ज़िंग आकार विश्लेषण)।
 * BHUGOL.PRACTICAL.ma3.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…]।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK), practical-ma3.js and practical-ma3-notes-1.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma3;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;
var N = P.notes = P.notes || [], G = P.figs = P.figs || [];

function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}
function axes(x0, y0, x1, y1){ return l(x0, y0, x0, y1) + l(x0, y1, x1, y1); }

/* ---------- 4. हैक का प्रवाह प्रवणता सूचकांक ---------- */
N[3] = {
hi:['हैक का प्रवाह प्रवणता सूचकांक (SL सूचकांक)', [
"किसी नदी की अनुदैर्ध्य परिच्छेदिका (स्रोत से मुहाने तक ऊँचाई का प्रोफ़ाइल) सामान्यतः अवतल होती है: स्रोत के पास ढाल तीव्र और नीचे की ओर क्रमशः मंद। यदि किसी भाग में ढाल अचानक बढ़ जाए, तो उसका कोई कारण होता है—कठोर चट्टान की पट्टी, सक्रिय भ्रंश, उत्थान, भू-स्खलन का मलबा या किसी बड़ी सहायक नदी का संगम। अमेरिकी भू-आकृतिविद जॉन टी. हैक ने 1973 में ऐसे असामान्य भागों को पहचानने के लिए प्रवाह प्रवणता सूचकांक (Stream-Length Gradient Index, SL) प्रस्तावित किया। केवल ढाल देखना पर्याप्त नहीं, क्योंकि स्रोत के पास ढाल स्वाभाविक रूप से अधिक होता है; SL सूचकांक ढाल को स्रोत से दूरी से गुणा करके इस प्रभाव को संतुलित करता है।",
"सूत्र (चित्र 1): SL = (ΔH ÷ ΔL) × L। यहाँ ΔH नदी के किसी खंड (रीच) के दोनों सिरों की ऊँचाई का अंतर है, ΔL उस खंड की नदी-मार्ग के साथ लंबाई है, और L स्रोत (जल-विभाजक) से उस खंड के मध्य-बिन्दु तक नदी-मार्ग की कुल लंबाई है। ΔH ÷ ΔL उस खंड का स्थानीय ढाल है। यदि ΔH, ΔL और L तीनों मीटर में हों तो SL का मात्रक भी मीटर होता है। पूरी नदी के लिए एक संतुलित (ग्रेडेड) सूचकांक K = (स्रोत की ऊँचाई − अंतिम बिन्दु की ऊँचाई) ÷ ln (कुल लंबाई) भी निकाला जाता है, और SL ÷ K अनुपात से विभिन्न नदियों की तुलना की जाती है।",
"आँकड़े प्राप्त करना (चित्र 2): भारतीय सर्वेक्षण विभाग की 1:50,000 टोपोशीट या किसी DEM (जैसे SRTM या CartoDEM) पर नदी का मुख्य मार्ग चिह्नित करें। स्रोत से नीचे की ओर हर समोच्च रेखा जहाँ नदी को काटती है, वहाँ तक की दूरी नदी-मार्ग के साथ मापें—हाथ से धागे या मानचित्र-मापी (ओपिसोमीटर) से, या GIS में रेखा की लंबाई से। दो क्रमिक समोच्च रेखाओं के बीच का भाग एक खंड है; उसका ΔH समोच्च अंतराल के बराबर होता है। समोच्च रेखाएँ घाटी में ‘V’ आकार बनाती हैं जिसका शीर्ष ऊपर की ओर (स्रोत की ओर) होता है; इसी से नदी के कटान-बिन्दु सही पहचाने जाते हैं।",
"उदाहरण (काल्पनिक नदी, समोच्च अंतराल 100 मी): स्रोत 1950 मी पर है। 1800 मी की समोच्च रेखा स्रोत से 1.0 किमी पर, 1700 मी 1.8 किमी पर, 1600 मी 3.3 किमी पर, 1500 मी 3.7 किमी पर, 1400 मी 6.2 किमी पर और 1300 मी 9.7 किमी पर है। खंड 1 (1800–1700): ΔL = 800 मी, L = 1400 मी, SL = (100 ÷ 800) × 1400 = 175। खंड 2: ΔL = 1500, L = 2550, SL = 170। खंड 3: ΔL = 400, L = 3500, SL = 875। खंड 4: ΔL = 2500, L = 4950, SL = 198। खंड 5: ΔL = 3500, L = 7950, SL = 227। संतुलित सूचकांक K = (1950 − 1300) ÷ ln 9700 = 650 ÷ 9.18 ≈ 71।",
"व्याख्या (चित्र 3 और 4): खंड 3 का SL (875) अन्य खंडों (170–227) से लगभग चार से पाँच गुना है, और SL ÷ K लगभग 12 है, जबकि शेष खंडों में यह लगभग 2.4–3.2 है। अतः 1600–1500 मी के बीच नदी पर एक स्पष्ट ढाल-विच्छेद (निक-पॉइंट) है। इसके संभावित कारणों की जाँच भूवैज्ञानिक मानचित्र से करें: क्या यहाँ क्वार्टज़ाइट या ग्रेनाइट जैसी कठोर चट्टान की पट्टी है? क्या कोई भ्रंश या थ्रस्ट नदी को काटता है? क्या यहाँ भू-स्खलन ने घाटी को आंशिक रूप से अवरुद्ध किया है? हिमालय जैसे सक्रिय क्षेत्रों में मुख्य थ्रस्टों के पास SL मान प्रायः ऊँचे मिलते हैं, इसलिए यह सूचकांक सक्रिय विवर्तनिकी के अध्ययन में बहुत उपयोगी है।",
"सावधानियाँ और सीमाएँ: (1) L हमेशा स्रोत से खंड के मध्य-बिन्दु तक लें, खंड के अंत तक नहीं। (2) सभी दूरियाँ नदी-मार्ग के साथ मापें, सीधी रेखा में नहीं। (3) बहुत छोटे खंडों में मापन की छोटी त्रुटि भी SL को बहुत बदल सकती है, इसलिए DEM से काम करते समय समान ऊँचाई-अंतराल या समान दूरी वाले खंड लें। (4) ऊँचा SL केवल संकेत है, प्रमाण नहीं; कारण की पुष्टि भूविज्ञान मानचित्र और क्षेत्र-अवलोकन से ही करें। (5) बड़ी सहायक नदी के संगम के बाद विसर्जन बढ़ने से भी परिच्छेदिका बदलती है, इसका ध्यान रखें।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में अध्ययन क्षेत्र का मानचित्र, नदी और समोच्च रेखाओं वाला आरेख, गणना की सारणी (खंड, ΔH, ΔL, L, SL, SL ÷ K), अनुदैर्ध्य परिच्छेदिका और SL का दूरी के साथ ग्राफ़ लगाएँ, फिर 150–200 शब्दों में व्याख्या लिखें। DEM केवल आधिकारिक पोर्टलों से लें, जैसे इसरो का भुवन पोर्टल या अमेरिकी भू-सर्वेक्षण (USGS) का EarthExplorer, और इसके लिए बने अपने खाते का पासवर्ड किसी से साझा न करें। अनजान वेबसाइटों से ‘तैयार’ DEM या सॉफ़्टवेयर प्लग-इन डाउनलोड न करें। इस नोट के सभी मान काल्पनिक हैं और केवल विधि समझाने के लिए हैं।"
]],
en:['Hack’s stream-gradient index (SL index)', [
"The longitudinal profile of a river (its height profile from source to mouth) is usually concave: steep near the source and gradually gentler downstream. If the gradient suddenly rises in some part, there is a reason for it: a band of hard rock, an active fault, uplift, landslide debris, or the junction of a large tributary. In 1973 the American geomorphologist John T. Hack proposed the stream-length gradient index (SL) to pick out such anomalous parts. Looking at the gradient alone is not enough, because the gradient is naturally high near the source; the SL index balances this effect by multiplying the gradient by the distance from the source.",
"Formula (Figure 1): SL = (ΔH ÷ ΔL) × L. Here ΔH is the difference in height between the two ends of a reach of the river, ΔL is the length of that reach along the channel, and L is the total channel length from the source (divide) to the midpoint of that reach. ΔH ÷ ΔL is the local gradient of the reach. If ΔH, ΔL and L are all in metres, SL is also in metres. For the whole river a graded index K = (height of the source − height of the last point) ÷ ln (total length) is also worked out, and the ratio SL ÷ K is used to compare different rivers.",
"Getting the data (Figure 2): mark the main channel of the river on a 1:50,000 Survey of India topographical sheet or on a DEM (such as SRTM or CartoDEM). Going downstream from the source, measure along the channel the distance to each point where a contour crosses the river: by hand with a thread or a map measurer (opisometer), or in GIS as the length of a line. The part between two successive contours is one reach; its ΔH equals the contour interval. Contours form a ‘V’ in a valley with its apex pointing upstream (towards the source); this helps to identify the crossing points correctly.",
"Example (imaginary river, contour interval 100 m): the source is at 1950 m. The 1800 m contour is 1.0 km from the source, 1700 m at 1.8 km, 1600 m at 3.3 km, 1500 m at 3.7 km, 1400 m at 6.2 km and 1300 m at 9.7 km. Reach 1 (1800–1700): ΔL = 800 m, L = 1400 m, SL = (100 ÷ 800) × 1400 = 175. Reach 2: ΔL = 1500, L = 2550, SL = 170. Reach 3: ΔL = 400, L = 3500, SL = 875. Reach 4: ΔL = 2500, L = 4950, SL = 198. Reach 5: ΔL = 3500, L = 7950, SL = 227. The graded index K = (1950 − 1300) ÷ ln 9700 = 650 ÷ 9.18 ≈ 71.",
"Interpretation (Figures 3 and 4): the SL of reach 3 (875) is about four to five times that of the other reaches (170–227), and SL ÷ K is about 12, against roughly 2.4–3.2 in the rest. So there is a clear break of slope (knickpoint) on the river between 1600 and 1500 m. Check its likely causes on a geological map: is there a band of hard rock such as quartzite or granite? Does a fault or thrust cross the river? Has a landslide partly blocked the valley? In active areas such as the Himalaya, SL values are often high near the main thrusts, which is why this index is very useful in studying active tectonics.",
"Precautions and limits: (1) always take L from the source to the midpoint of the reach, not to its end. (2) Measure all distances along the channel, not in a straight line. (3) In very short reaches even a small measuring error can change SL a great deal, so when working from a DEM use reaches with equal height intervals or equal lengths. (4) A high SL is only a signal, not proof; confirm the cause only from the geological map and field observation. (5) Remember that the profile also changes when discharge increases below the junction of a large tributary.",
"The practical file and cyber security: in the file include a map of the study area, a diagram of the river and contours, the calculation table (reach, ΔH, ΔL, L, SL, SL ÷ K), the longitudinal profile and a graph of SL against distance, and then write 150–200 words of interpretation. Take DEMs only from official portals such as ISRO's Bhuvan portal or the US Geological Survey's EarthExplorer, and do not share the password of the account you make for this. Do not download ‘ready-made’ DEMs or software plug-ins from unknown websites. All values in this note are imaginary and only explain the method."
]]};
var DK = [[0, 1950], [1.0, 1800], [1.8, 1700], [3.3, 1600], [3.7, 1500], [6.2, 1400], [9.7, 1300]];
function px(d){ return 60 + d * 55; }
function py(h){ return 40 + (1960 - h) * 0.3; }
G[3] = [
F('चित्र 1. SL सूचकांक के घटक|Figure 1. Terms of the SL index', 660, 270, [
  p('M40 40 C140 120 260 175 380 200 C470 218 560 228 630 232', 'sk c1'),
  l(300, 184, 300, 214, 'k d'), l(300, 214, 420, 214, 'k d'), l(420, 207, 420, 214, 'k d'),
  t(292, 202, 'dh', 'r b'), t(360, 232, 'dl', 'b'), c(360, 206, 4, 'dt'),
  p('M40 254 L360 254', 'ar2'), t(200, 248, 'L', 'b'), l(360, 210, 360, 258, 't d'),
  t(40, 30, 'src', 'l s'), t(630, 222, 'mo', 'r s'),
  r(430, 40, 210, 90, 'bx', 6), x(535, 70, 'SL = (ΔH ÷ ΔL) × L', 'b'), t(535, 96, 'g', 's'), t(535, 118, 'u', 's')
], {dh:'ΔH|ΔH', dl:'ΔL|ΔL', L:'L: स्रोत से मध्य-बिन्दु|L: source to midpoint', src:'स्रोत|Source', mo:'नीचे की ओर|Downstream',
  g:'ΔH ÷ ΔL = खंड का ढाल|ΔH ÷ ΔL = gradient of reach', u:'सभी मीटर में → SL मीटर में|all in metres → SL in metres'},
  'L खंड के मध्य-बिन्दु तक मापा जाता है, अंत तक नहीं।|L is measured to the midpoint of the reach, not to its end.'),
F('चित्र 2. समोच्च रेखाओं से खंड निर्धारण (काल्पनिक नदी)|Figure 2. Reaches from contour crossings (imaginary river)', 660, 272, [
  p('M' + px(0) + ' 120 C120 110 160 132 210 122 C280 108 330 134 400 124 C470 114 540 130 ' + px(9.7) + ' 122', 'sk c1'),
  DK.slice(1).map(function(q, i){ var X = px(q[0]); return p('M' + (X + 34) + ' 40 L' + X + ' 122 L' + (X + 34) + ' 200', 't') + x(X + 34, i % 2 ? 17 : 39, String(q[1]), 's') + x(X, i % 2 ? 236 : 220, q[0].toFixed(1), 's'); }).join(''),
  c(px(0), 120, 5, 'dt'), t(px(0), 150, 'src', 's'),
  t(330, 262, 'km', 's'), x(px(3.5), 180, '3', 'b')
], {src:'स्रोत 1950|Source 1950', km:'स्रोत से नदी-मार्ग के साथ दूरी (किमी); ऊपर: समोच्च (मी)|Distance from source along channel (km); top: contours (m)'},
  'समोच्च रेखाओं का ‘V’ ऊपर की ओर इशारा करता है; 1600 और 1500 मी की रेखाएँ बहुत पास हैं (खंड 3)।|The ‘V’ of the contours points upstream; the 1600 and 1500 m lines are very close (reach 3).'),
F('चित्र 3. खंडों का SL मान|Figure 3. SL value of each reach', 660, 300, [
  axes(80, 30, 620, 250),
  [175, 170, 875, 198, 227].map(function(s, i){ var h = s * 0.23, X = 120 + i * 100; return r(X - 26, 250 - h, 52, h, i === 2 ? 'fl dk c8' : 'fl c1') + x(X, 245 - h, String(s), 'b') + x(X, 270, String(i + 1), 's'); }).join(''),
  [0, 200, 400, 600, 800].map(function(z){ var y = 250 - z * 0.23; return l(76, y, 80, y) + x(72, y + 5, String(z), 'r s'); }).join(''),
  l(80, 250 - 71 * 0.23, 620, 250 - 71 * 0.23, 'k d'), t(615, 250 - 71 * 0.23 - 6, 'k', 'r s'),
  t(350, 292, 'xa', 's'), v(24, 140, 'ya', 's'), t(420, 70, 'an', 'l s b')
], {k:'K ≈ 71|K ≈ 71', xa:'खंड संख्या|Reach number', ya:'SL (मी)|SL (m)', an:'खंड 3: SL ÷ K ≈ 12|Reach 3: SL ÷ K ≈ 12'},
  'खंड 3 का असामान्य रूप से ऊँचा मान ढाल-विच्छेद (निक-पॉइंट) का संकेत है।|The unusually high value of reach 3 points to a knickpoint.'),
F('चित्र 4. ऊँचे SL मान के संभावित कारण|Figure 4. Possible causes of a high SL value', 660, 260, [
  [0, 1, 2].map(function(i){ var X = 20 + i * 215;
    return r(X, 20, 200, 180, 'bx', 6) + p('M' + (X + 10) + ' 50 C' + (X + 50) + ' 80 ' + (X + 80) + ' 95 ' + (X + 95) + ' 100 L' + (X + 110) + ' 145 C' + (X + 140) + ' 160 ' + (X + 170) + ' 168 ' + (X + 190) + ' 170', 'sk c1'); }).join(''),
  r(110, 95, 18, 95, 'fl dk c0'), l(325, 30, 345, 190, 'k'), l(330, 70, 320, 74, 'k'), l(338, 130, 328, 134, 'k'),
  p('M535 90 L565 90 L575 150 L530 150 Z', 'fl c4'), c(545, 110, 5, 'fl c0'), c(560, 130, 6, 'fl c0'),
  t(120, 225, 'c1', 'b'), t(335, 225, 'c2', 'b'), t(550, 225, 'c3', 'b'),
  t(120, 248, 'c1b', 's'), t(335, 248, 'c2b', 's'), t(550, 248, 'c3b', 's')
], {c1:'कठोर चट्टान|Hard rock', c2:'भ्रंश / उत्थान|Fault / uplift', c3:'भू-स्खलन मलबा|Landslide debris',
  c1b:'क्वार्टज़ाइट, ग्रेनाइट|quartzite, granite', c2b:'सक्रिय विवर्तनिकी|active tectonics', c3b:'घाटी आंशिक अवरुद्ध|valley partly blocked'},
  'तीनों में परिच्छेदिका पर एक तीव्र ढाल वाला भाग बनता है; कारण की पुष्टि भूविज्ञान मानचित्र और क्षेत्र-कार्य से करें।|Each makes a steep step on the profile; confirm the cause from the geological map and fieldwork.')
];

/* ---------- 5. वेग एवं विसर्जन ---------- */
N[4] = {
hi:['नदी का वेग एवं विसर्जन', [
"विसर्जन (Q) किसी नदी के किसी अनुप्रस्थ काट से प्रति सेकंड बहने वाले जल का आयतन है, जिसे घन मीटर प्रति सेकंड (m³/s या क्यूमेक) में मापते हैं। इसका मूल सूत्र है Q = A × V, जहाँ A अनुप्रस्थ काट का क्षेत्रफल (वर्ग मीटर) और V जल का औसत वेग (मीटर प्रति सेकंड) है। विसर्जन से ही बाढ़ का आकलन, सिंचाई और जल-विद्युत योजनाएँ, अपरदन और अवसाद-परिवहन की क्षमता तथा नदी के जल-बजट का अध्ययन होता है। इसलिए नदी भू-आकृति विज्ञान के क्षेत्र-कार्य में किसी छोटी धारा का वेग और विसर्जन मापना एक मूल अभ्यास है।",
"अनुप्रस्थ काट का क्षेत्रफल (चित्र 1): धारा के एक सीधे, समान चौड़ाई वाले भाग को चुनें जहाँ भँवर या बड़े पत्थर कम हों। एक किनारे से दूसरे किनारे तक मापक-फीता तानें और कुल चौड़ाई मापें। फिर निश्चित अंतराल (जैसे हर 1 मीटर) पर ऊर्ध्वाधर बिन्दु तय करें और हर बिन्दु पर मापक-छड़ से गहराई नापें। मध्य-खंड विधि में हर बिन्दु को एक पट्टी का प्रतिनिधि माना जाता है: पट्टी का क्षेत्रफल = गहराई × पट्टी की चौड़ाई। सभी पट्टियों का योग कुल क्षेत्रफल A है। उदाहरण: 6 मी चौड़ी धारा में 1, 2, 3, 4 और 5 मी पर गहराइयाँ 0.3, 0.6, 0.8, 0.5 और 0.3 मी हैं; हर पट्टी 1 मी चौड़ी है, अतः A = 2.5 वर्ग मी।",
"प्लव (फ़्लोट) विधि से वेग (चित्र 2): धारा के किनारे 20 मी की दूरी पर दो रेखाएँ (ऊपरी और निचली) चिह्नित करें। ऊपरी रेखा से थोड़ा ऊपर एक हल्की तैरने वाली वस्तु—जैसे संतरे का छिलका या छोटी लकड़ी—धारा के बीच में छोड़ें और ऊपरी से निचली रेखा तक पहुँचने का समय विराम-घड़ी से नापें। कम से कम तीन बार दोहराकर औसत लें। मान लें औसत समय 25 सेकंड है; तब सतही वेग = 20 ÷ 25 = 0.8 मी/से। सतह पर जल तली की तुलना में तेज़ बहता है, इसलिए औसत वेग के लिए सतही वेग को लगभग 0.85 (सामान्यतः 0.8 से 0.9 के बीच) से गुणा करते हैं: V ≈ 0.85 × 0.8 = 0.68 मी/से। अतः Q = 2.5 × 0.68 ≈ 1.7 घन मी/से।",
"धारा-मापी और वेग का वितरण (चित्र 3): अधिक शुद्ध मापन के लिए धारा-मापी (करंट मीटर) प्रयोग होता है, जिसकी पंखुड़ी जल के वेग के अनुसार घूमती है। उथले जल में हर ऊर्ध्वाधर पर सतह से 0.6 गहराई पर लिया गया वेग उस ऊर्ध्वाधर का औसत वेग माना जाता है; गहरे जल में 0.2 और 0.8 गहराई के वेगों का औसत लिया जाता है। तली और किनारों पर घर्षण के कारण वेग सबसे कम होता है, जबकि अधिकतम वेग प्रायः बीच में सतह से थोड़ा नीचे होता है। मोड़ों पर अधिकतम वेग की रेखा बाहरी किनारे की ओर खिसक जाती है, इसलिए वहाँ अपरदन अधिक होता है।",
"मैनिंग सूत्र से जाँच: जब सीधा मापन संभव न हो (जैसे बाढ़ के बाद पुराने जल-चिह्नों से), तब वेग मैनिंग सूत्र से आँका जाता है: V = (1 ÷ n) × R^(2/3) × S^(1/2)। यहाँ R जलीय त्रिज्या = A ÷ P (P = गीली परिधि, यानी जल के संपर्क में तली और किनारों की लंबाई), S जल-सतह का ढाल और n मैनिंग का खुरदुरापन गुणांक है, जो चिकनी तली में कम और पत्थरों वाली पहाड़ी धारा में अधिक होता है। उदाहरण: A = 2.5, P ≈ 6.6 मी, अतः R ≈ 0.38 मी; S = 0.002 और n = 0.035 लेने पर V ≈ (1 ÷ 0.035) × 0.525 × 0.045 ≈ 0.67 मी/से, जो प्लव विधि के परिणाम के बहुत निकट है।",
"स्तर-विसर्जन वक्र (चित्र 4): किसी स्थायी मापन स्थल पर अलग-अलग जल-स्तरों पर विसर्जन मापकर स्तर (गेज की ऊँचाई) और विसर्जन का ग्राफ़ बनाया जाता है, जिसे रेटिंग वक्र कहते हैं। एक बार वक्र बन जाने पर केवल जल-स्तर पढ़कर विसर्जन का अनुमान लगाया जा सकता है; केन्द्रीय जल आयोग के मापन केन्द्र यही करते हैं। यह वक्र सीधी रेखा नहीं होता, क्योंकि स्तर बढ़ने पर क्षेत्रफल और वेग दोनों बढ़ते हैं। अवसाद जमा होने या तली कटने से वक्र समय के साथ बदलता है, इसलिए उसे समय-समय पर पुनः जाँचना पड़ता है।",
"सुरक्षा, फ़ाइल और साइबर सुरक्षा: क्षेत्र-कार्य केवल शिक्षक की देखरेख में, समूह में और कम जल वाले मौसम में करें; घुटनों से गहरे या तेज़ बहाव वाले जल में न उतरें, और वर्षा या बाँध से पानी छोड़े जाने की सूचना पर तुरंत किनारे पर आ जाएँ। फ़ाइल में स्थल का विवरण, अनुप्रस्थ काट का आरेख, गहराई और समय की सारणी, गणनाएँ और व्याख्या लिखें। तस्वीरें या स्थान-निर्देशांक ऑनलाइन साझा करते समय अपने साथियों की अनुमति लें और निजी जानकारी न डालें। विसर्जन के आधिकारिक आँकड़े भारत-WRIS जैसे सरकारी पोर्टल से ही लें। इस नोट के मान काल्पनिक हैं।"
]],
en:['River velocity and discharge', [
"Discharge (Q) is the volume of water flowing through a cross-section of a river each second, measured in cubic metres per second (m³/s, or cumecs). Its basic formula is Q = A × V, where A is the area of the cross-section (square metres) and V is the mean velocity of the water (metres per second). Discharge is the basis for assessing floods, planning irrigation and hydropower, judging the capacity for erosion and sediment transport, and studying the water budget of a river. So measuring the velocity and discharge of a small stream is a basic exercise of fieldwork in fluvial geomorphology.",
"Area of the cross-section (Figure 1): choose a straight part of the stream of even width with few eddies or boulders. Stretch a measuring tape from one bank to the other and measure the total width. Then fix verticals at a set interval (such as every 1 metre) and measure the depth at each with a graduated staff. In the mid-section method each vertical stands for one strip: area of the strip = depth × width of the strip. The sum of all strips is the total area A. Example: in a stream 6 m wide, the depths at 1, 2, 3, 4 and 5 m are 0.3, 0.6, 0.8, 0.5 and 0.3 m; each strip is 1 m wide, so A = 2.5 sq m.",
"Velocity by the float method (Figure 2): mark two lines (upper and lower) 20 m apart along the bank. Release a light floating object, such as orange peel or a small stick, in mid-stream a little above the upper line and time its travel from the upper to the lower line with a stopwatch. Repeat at least three times and take the average. Suppose the mean time is 25 seconds; the surface velocity is then 20 ÷ 25 = 0.8 m/s. Water at the surface moves faster than near the bed, so for the mean velocity the surface velocity is multiplied by about 0.85 (usually between 0.8 and 0.9): V ≈ 0.85 × 0.8 = 0.68 m/s. So Q = 2.5 × 0.68 ≈ 1.7 cubic m/s.",
"The current meter and the distribution of velocity (Figure 3): for more accurate measurement a current meter is used, whose rotor turns according to the speed of the water. In shallow water the velocity at 0.6 of the depth below the surface is taken as the mean velocity of that vertical; in deep water the average of the velocities at 0.2 and 0.8 of the depth is used. Velocity is lowest at the bed and banks because of friction, while the maximum is usually in mid-channel a little below the surface. At bends the line of maximum velocity shifts towards the outer bank, so erosion is greater there.",
"A check with Manning's formula: when direct measurement is not possible (for example, from old high-water marks after a flood), velocity is estimated with Manning's formula: V = (1 ÷ n) × R^(2/3) × S^(1/2). Here R is the hydraulic radius = A ÷ P (P = wetted perimeter, the length of bed and banks in contact with water), S is the slope of the water surface, and n is Manning's roughness coefficient, low for a smooth bed and high for a bouldery mountain stream. Example: A = 2.5 and P ≈ 6.6 m, so R ≈ 0.38 m; taking S = 0.002 and n = 0.035 gives V ≈ (1 ÷ 0.035) × 0.525 × 0.045 ≈ 0.67 m/s, very close to the float result.",
"The stage-discharge curve (Figure 4): at a fixed gauging site, discharge is measured at different water levels and a graph of stage (gauge height) against discharge is drawn; this is called the rating curve. Once the curve exists, discharge can be estimated just by reading the water level; the gauging stations of the Central Water Commission do exactly this. The curve is not a straight line, because both area and velocity increase as the stage rises. The curve changes over time as sediment is deposited or the bed is scoured, so it has to be checked again from time to time.",
"Safety, the file and cyber security: do fieldwork only under a teacher's supervision, in a group and in the low-water season; do not enter water deeper than the knees or flowing fast, and move to the bank at once if it rains or water release from a dam is announced. In the file, record a description of the site, a diagram of the cross-section, tables of depths and times, the calculations and the interpretation. Ask your classmates' permission before sharing photographs or location coordinates online, and do not post personal information. Take official discharge data only from government portals such as India-WRIS. The values in this note are imaginary."
]]};
var DEP = [0, 0.3, 0.6, 0.8, 0.5, 0.3, 0];
G[4] = [
F('चित्र 1. अनुप्रस्थ काट: मध्य-खंड विधि (काल्पनिक)|Figure 1. Cross-section: mid-section method (imaginary)', 660, 280, [
  [1, 2, 3, 4, 5].map(function(i){ return r(60 + (i - 0.5) * 90, 60, 90, DEP[i] * 200, 'fl lt c1'); }).join(''),
  p('M60 60 ' + DEP.map(function(d, i){ return 'L' + (60 + i * 90) + ' ' + (60 + d * 200); }).join(' '), 'k'),
  l(40, 60, 620, 60, 'sk c1'),
  [1, 2, 3, 4, 5].map(function(i){ var X = 60 + i * 90; return l(X, 60, X, 60 + DEP[i] * 200, 'k d') + x(X + 4, 58 + DEP[i] * 100, DEP[i] + ' m', 'l s') + x(X, 40, i + ' m', 's'); }).join(''),
  x(60, 40, '0', 's'), x(600, 40, '6 m', 's'),
  t(330, 260, 'a', 'b')
], {a:'A = 1 × (0.3 + 0.6 + 0.8 + 0.5 + 0.3) = 2.5 वर्ग मी|A = 1 × (0.3 + 0.6 + 0.8 + 0.5 + 0.3) = 2.5 sq m'},
  'हर ऊर्ध्वाधर एक 1 मी चौड़ी पट्टी का प्रतिनिधि है (हल्का नीला)।|Each vertical represents a strip 1 m wide (light blue).'),
F('चित्र 2. प्लव विधि से सतही वेग|Figure 2. Surface velocity by the float method', 660, 262, [
  p('M20 60 C200 50 450 70 640 58 L640 190 C450 200 200 182 20 192 Z', 'wt'),
  p('M20 60 C200 50 450 70 640 58', 'k'), p('M20 192 C200 182 450 200 640 190', 'k'),
  l(170, 40, 170, 210, 'k d'), l(490, 40, 490, 210, 'k d'), t(170, 32, 'up', 's b'), t(490, 32, 'lo', 's b'),
  p('M170 226 L490 226', 'ar2'), x(330, 244, '20 m', 'b'),
  c(130, 125, 8, 'fl c2'), a(150, 125, 460, 125), c(470, 125, 8, 'fl lt c2'),
  t(330, 112, 'fl', 's'), t(330, 152, 'calc', 's')
], {up:'ऊपरी रेखा|Upper line', lo:'निचली रेखा|Lower line', fl:'तैरती वस्तु, धारा के बीच|Float, mid-stream',
  calc:'20 ÷ 25 से = 0.8 मी/से; औसत V ≈ 0.85 × 0.8 = 0.68|20 ÷ 25 s = 0.8 m/s; mean V ≈ 0.85 × 0.8 = 0.68'}),
F('चित्र 3. एक ऊर्ध्वाधर पर वेग का वितरण|Figure 3. Velocity distribution in a vertical', 660, 290, [
  l(120, 40, 120, 250, 'k'), l(100, 250, 560, 250, 'k'), l(100, 40, 560, 40, 'sk c1'),
  p('M120 250 C220 245 330 160 400 90 C415 70 418 55 416 40', 'sk c2'),
  [[0.2, 'v2'], [0.6, 'v6'], [0.8, 'v8']].map(function(q){ var y = 40 + q[0] * 210; return l(120, y, 600, y, 't d') + t(600, y - 5, q[1], 'r s'); }).join(''),
  x(410, 60, '↑ max', 's b'), t(200, 272, 'bed', 's'),
  v(80, 145, 'dp', 's'), t(380, 200, 'vel', 's')
], {v2:'0.2 d|0.2 d', v6:'0.6 d ≈ औसत|0.6 d ≈ mean', v8:'0.8 d|0.8 d', bed:'तली: घर्षण से न्यूनतम|Bed: lowest due to friction',
  dp:'गहराई|Depth', vel:'वेग →|Velocity →'},
  'उथले जल में 0.6 गहराई पर वेग; गहरे जल में 0.2 और 0.8 गहराई का औसत।|In shallow water use velocity at 0.6 depth; in deep water the mean of 0.2 and 0.8 depth.'),
F('चित्र 4. स्तर-विसर्जन (रेटिंग) वक्र (सांकेतिक)|Figure 4. Stage-discharge (rating) curve (schematic)', 660, 290, [
  axes(80, 30, 620, 240),
  p('M80 220 C200 150 360 95 600 60', 'sk c1'),
  [[130, 192], [210, 152], [300, 122], [400, 98], [520, 76]].map(function(q){ return c(q[0], q[1], 5, 'fl dk c2'); }).join(''),
  l(80, 110, 340, 110, 'k d'), l(340, 110, 340, 240, 'k d'), c(340, 110, 6, 'fl c8'),
  t(90, 102, 'rd', 'l s b'), t(350, 228, 'es', 'l s b'),
  t(350, 268, 'xa', 's'), v(30, 135, 'ya', 's')
], {rd:'जल-स्तर पढ़ें|Read the stage', es:'विसर्जन का अनुमान|Estimate discharge', xa:'विसर्जन Q (घन मी/से)|Discharge Q (cubic m/s)', ya:'जल-स्तर (मी)|Stage (m)'},
  'नारंगी बिन्दु: विभिन्न स्तरों पर मापा गया विसर्जन; वक्र से केवल स्तर पढ़कर Q मिलता है।|Orange dots: discharge measured at different stages; the curve gives Q from the stage alone.')
];

/* ---------- 6. ज़िंग आकार विश्लेषण ---------- */
N[5] = {
hi:['ज़िंग आकार विश्लेषण', [
"नदी तल के कंकड़-पत्थरों (गुटिकाओं) का आकार और गोलाई यह बताते हैं कि उन्होंने कितनी दूरी तय की है, किस चट्टान से बने हैं और किस प्रकार के प्रवाह में परिवहन हुआ है। स्विस वैज्ञानिक थियोडोर ज़िंग ने 1935 में कंकड़ों के आकार को उनके तीन अक्षों के अनुपात के आधार पर चार वर्गों में बाँटने की एक सरल विधि दी, जिसे ज़िंग आकार विश्लेषण कहते हैं। यह विधि सस्ती है—केवल एक वर्नियर कैलिपर या मापक की आवश्यकता होती है—और नदी, हिमनद तथा तटीय निक्षेपों की तुलना में बहुत उपयोगी है।",
"तीन अक्ष (चित्र 1): हर कंकड़ के तीन परस्पर लंबवत अक्ष मापे जाते हैं। a = सबसे लंबा अक्ष (दीर्घ अक्ष); b = मध्यम अक्ष, जो a के लंबवत सबसे बड़ी चौड़ाई है; c = सबसे छोटा अक्ष (मोटाई), जो a और b दोनों के लंबवत है। हर कंकड़ के लिए दो अनुपात निकाले जाते हैं: b/a (चौड़ाई और लंबाई का अनुपात) और c/b (मोटाई और चौड़ाई का अनुपात)। दोनों अनुपात 0 और 1 के बीच होते हैं।",
"ज़िंग आरेख और चार वर्ग (चित्र 2 और 3): b/a को क्षैतिज अक्ष पर और c/b को ऊर्ध्वाधर अक्ष पर रखकर एक वर्गाकार आरेख बनाया जाता है, जिसे 2/3 (लगभग 0.67) की रेखाओं से चार भागों में बाँटा जाता है। (1) b/a > 2/3 और c/b > 2/3: समविम या गोलाभ (इक्वेंट/स्फ़ेरॉइड), लगभग गेंद जैसा। (2) b/a > 2/3 और c/b < 2/3: चपटा या चक्राकार (ओब्लेट/डिस्क), जैसे सिक्का। (3) b/a < 2/3 और c/b < 2/3: फलकाकार (ब्लेडेड), लंबा और चपटा। (4) b/a < 2/3 और c/b > 2/3: छड़ाकार (प्रोलेट/रॉड), लंबा और मोटा।",
"उदाहरण (काल्पनिक, मिमी में): कंकड़ 1: a = 80, b = 60, c = 50 → b/a = 0.75, c/b = 0.83 → समविम। कंकड़ 2: a = 90, b = 70, c = 25 → 0.78, 0.36 → चक्राकार। कंकड़ 3: a = 100, b = 50, c = 20 → 0.50, 0.40 → फलकाकार। कंकड़ 4: a = 110, b = 55, c = 45 → 0.50, 0.82 → छड़ाकार। कंकड़ 5: a = 70, b = 56, c = 42 → 0.80, 0.75 → समविम। इन्हें आरेख पर बिन्दुओं के रूप में अंकित करें और हर वर्ग का प्रतिशत निकालें। साथ में क्रुमबीन की गोलाभता ψ = ∛(bc ÷ a²) भी निकाली जा सकती है; कंकड़ 1 के लिए ψ = ∛(3000 ÷ 6400) ≈ 0.78, यानी काफ़ी गोल।",
"नमूना लेने की विधि: नदी के किनारे या बालू-पट्टी (बार) पर 1 × 1 मी का वर्ग चिह्नित करें, या एक मापक-फीता बिछाकर हर निश्चित दूरी पर नीचे आने वाला कंकड़ उठाएँ, ताकि चयन में अपनी पसंद का पक्षपात न हो। हर स्थल से कम से कम 50 (बेहतर 100) कंकड़ लें और एक ही आकार-सीमा (जैसे 32–128 मिमी) तथा, संभव हो तो, एक ही चट्टान-प्रकार के कंकड़ मापें, क्योंकि शैल का प्रकार भी आकार को प्रभावित करता है—परतदार शेल और स्लेट से चपटे कंकड़ बनते हैं, जबकि ग्रेनाइट और क्वार्टज़ाइट से अधिक गोल। मापने के बाद कंकड़ वहीं लौटा दें।",
"व्याख्या (चित्र 4): किसी नदी के ऊपरी, मध्य और निचले भाग के तीन स्थलों की तुलना करें। सामान्यतः नीचे की ओर कंकड़ छोटे और अधिक गोल होते जाते हैं, और समविम तथा चक्राकार कंकड़ों का अनुपात बदलता है, क्योंकि परिवहन के दौरान घर्षण और टूट-फूट से किनारे घिसते हैं। तटीय पुलिन पर लहरों के आगे-पीछे खिसकाने से चक्राकार कंकड़ अधिक मिलते हैं, जबकि हिमनद निक्षेपों में कंकड़ कोणीय और विविध आकार के होते हैं। अतः ज़िंग वर्गों का प्रतिशत यह पहचानने में सहायक है कि निक्षेप नदीय, तटीय या हिमनदीय है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में नमूना स्थलों का मानचित्र, मापन की सारणी (a, b, c, b/a, c/b, वर्ग), ज़िंग आरेख, हर स्थल के वर्गों का दंड-आरेख और 150–200 शब्दों की व्याख्या लगाएँ। स्प्रेडशीट में सूत्र स्वयं लिखें; अनजान स्रोतों से मिली ‘मैक्रो’ वाली फ़ाइलें न खोलें, क्योंकि मैक्रो के माध्यम से हानिकारक कोड चल सकता है। क्षेत्र में नदी के तेज़ बहाव से दूर रहें और समूह में कार्य करें। इस नोट के मान काल्पनिक हैं; अपनी फ़ाइल में स्वयं मापे गए आँकड़े ही लिखें।"
]],
en:['Zingg shape analysis', [
"The shape and roundness of the pebbles on a river bed tell how far they have travelled, which rock they come from and in what kind of flow they were carried. In 1935 the Swiss scientist Theodor Zingg gave a simple method of dividing pebble shapes into four classes from the ratios of their three axes; it is called Zingg shape analysis. The method is cheap (only a vernier caliper or a ruler is needed) and very useful for comparing fluvial, glacial and coastal deposits.",
"The three axes (Figure 1): three mutually perpendicular axes are measured on each pebble. a = the longest axis (long axis); b = the intermediate axis, the greatest width at right angles to a; c = the shortest axis (thickness), at right angles to both a and b. Two ratios are worked out for each pebble: b/a (width to length) and c/b (thickness to width). Both ratios lie between 0 and 1.",
"The Zingg diagram and its four classes (Figures 2 and 3): a square diagram is drawn with b/a on the horizontal axis and c/b on the vertical axis, divided into four parts by lines at 2/3 (about 0.67). (1) b/a > 2/3 and c/b > 2/3: equant or spheroid, roughly like a ball. (2) b/a > 2/3 and c/b < 2/3: oblate or disc, like a coin. (3) b/a < 2/3 and c/b < 2/3: bladed, long and flat. (4) b/a < 2/3 and c/b > 2/3: prolate or rod, long and thick.",
"Example (imaginary, in mm): pebble 1: a = 80, b = 60, c = 50 → b/a = 0.75, c/b = 0.83 → equant. Pebble 2: a = 90, b = 70, c = 25 → 0.78, 0.36 → disc. Pebble 3: a = 100, b = 50, c = 20 → 0.50, 0.40 → bladed. Pebble 4: a = 110, b = 55, c = 45 → 0.50, 0.82 → rod. Pebble 5: a = 70, b = 56, c = 42 → 0.80, 0.75 → equant. Plot them as points on the diagram and work out the percentage in each class. Krumbein's sphericity ψ = ∛(bc ÷ a²) can be found too; for pebble 1, ψ = ∛(3000 ÷ 6400) ≈ 0.78, that is, fairly round.",
"How to sample: mark a 1 × 1 m square on a river bank or gravel bar, or lay a tape and pick the pebble lying under it at every fixed distance, so that your own choice does not bias the sample. Take at least 50 (better 100) pebbles from each site, and measure pebbles of one size range (such as 32–128 mm) and, where possible, one rock type, because rock type also affects shape: layered shale and slate give flat pebbles, while granite and quartzite give rounder ones. Put the pebbles back where they were after measuring.",
"Interpretation (Figure 4): compare three sites in the upper, middle and lower parts of a river. Downstream, pebbles usually become smaller and rounder, and the shares of equant and disc pebbles change, because friction and breakage during transport wear down their edges. On a coastal beach, where waves push pebbles to and fro, disc-shaped pebbles are more common, while in glacial deposits pebbles are angular and of mixed shapes. So the percentages of the Zingg classes help to tell whether a deposit is fluvial, coastal or glacial.",
"The practical file and cyber security: include in the file a map of the sampling sites, the measurement table (a, b, c, b/a, c/b, class), the Zingg diagram, a bar diagram of the classes at each site, and 150–200 words of interpretation. Write the formulas in the spreadsheet yourself; do not open files with ‘macros’ received from unknown sources, because harmful code can run through a macro. In the field, keep away from fast-flowing water and work in a group. The values in this note are imaginary; in your file write only data you measured yourself."
]]};
var ZP = [[0.75, 0.83], [0.78, 0.36], [0.50, 0.40], [0.50, 0.82], [0.80, 0.75]];
function zx(q){ return 110 + q * 300; }
function zy(q){ return 260 - q * 220; }
G[5] = [
F('चित्र 1. कंकड़ के तीन अक्ष|Figure 1. The three axes of a pebble', 660, 260, [
  e(250, 130, 170, 80, 'fl lt c4'), e(250, 130, 120, 50, 't d'),
  p('M80 130 L420 130', 'ar2'), p('M250 50 L250 210', 'ar2'),
  t(430, 136, 'aa', 'l b'), t(258, 44, 'bb', 'l b'),
  e(560, 130, 30, 80, 'fl lt c4'), p('M530 130 L590 130', 'ar2'), t(560, 236, 'cc', 'b'),
  t(250, 246, 'top', 's'), t(560, 30, 'side', 's')
], {aa:'a: दीर्घ|a: long', bb:'b: मध्यम|b: intermediate', cc:'c: मोटाई|c: thickness', top:'ऊपर से दृश्य|Top view', side:'किनारे से|Side view'},
  'तीनों अक्ष परस्पर लंबवत होते हैं; a > b > c।|The three axes are mutually perpendicular; a > b > c.'),
F('चित्र 2. ज़िंग आरेख और काल्पनिक कंकड़|Figure 2. Zingg diagram and imaginary pebbles', 660, 310, [
  r(zx(0), zy(1), 300, 220, 'bx'),
  r(zx(2 / 3), zy(1), 100, 220 / 3, 'fl lt c3'), r(zx(2 / 3), zy(2 / 3), 100, 220 * 2 / 3, 'fl lt c1'),
  r(zx(0), zy(2 / 3), 200, 220 * 2 / 3, 'fl lt c2'), r(zx(0), zy(1), 200, 220 / 3, 'fl lt c7'),
  t(zx(0.9), zy(0.93), 'eq', 's b'), t(zx(0.83), zy(0.06), 'ob', 's b'), t(zx(0.33), zy(0.06), 'bl', 's b'), t(zx(0.33), zy(0.93), 'pr', 's b'),
  ZP.map(function(q, i){ return c(zx(q[0]), zy(q[1]), 5, 'fl dk c8') + x(zx(q[0]) + 8, zy(q[1]) - 6, String(i + 1), 'l s b'); }).join(''),
  [0, 2 / 3, 1].map(function(q, i){ return x(zx(q), 280, ['0', '2/3', '1'][i], 's') + x(zx(0) - 8, zy(q) + 5, ['0', '2/3', '1'][i], 'r s'); }).join(''),
  t(zx(0.5), 302, 'xa', 's'), v(60, 150, 'ya', 's'),
  t(440, 60, 'k1', 'l s'), t(440, 84, 'k2', 'l s')
], {eq:'समविम|Equant', ob:'चक्राकार|Disc', bl:'फलकाकार|Bladed', pr:'छड़ाकार|Rod', xa:'b/a', ya:'c/b',
  k1:'लाल बिन्दु: कंकड़ 1–5|Red dots: pebbles 1–5', k2:'विभाजन रेखाएँ: 2/3|Dividing lines: 2/3'}),
F('चित्र 3. ज़िंग के चार आकार वर्ग|Figure 3. Zingg’s four shape classes', 660, 230, [
  c(85, 95, 45, 'fl lt c3'),
  e(245, 95, 60, 55, 'fl lt c1'), e(245, 160, 60, 10, 'fl lt c1'),
  e(415, 95, 80, 30, 'fl lt c2'), e(415, 160, 80, 8, 'fl lt c2'),
  e(575, 95, 75, 28, 'fl lt c7'), e(575, 160, 75, 26, 'fl lt c7'),
  t(85, 200, 'q1', 'b'), t(245, 200, 'q2', 'b'), t(415, 200, 'q3', 'b'), t(575, 200, 'q4', 'b'),
  t(85, 222, 'q1b', 's'), t(245, 222, 'q2b', 's'), t(415, 222, 'q3b', 's'), t(575, 222, 'q4b', 's')
], {q1:'समविम|Equant', q2:'चक्राकार|Disc', q3:'फलकाकार|Bladed', q4:'छड़ाकार|Rod',
  q1b:'गेंद जैसा|like a ball', q2b:'सिक्के जैसा|like a coin', q3b:'लंबा, चपटा|long, flat', q4b:'लंबा, मोटा|long, thick'},
  'ऊपर: ऊपर से दृश्य; नीचे: किनारे से दृश्य (मोटाई)।|Top: view from above; bottom: side view (thickness).'),
F('चित्र 4. नीचे की ओर आकार वर्गों में परिवर्तन (काल्पनिक)|Figure 4. Downstream change in shape classes (imaginary)', 660, 300, [
  axes(90, 30, 620, 240),
  [[20, 30, 25, 25], [32, 30, 20, 18], [45, 32, 12, 11]].map(function(s, j){
    return s.map(function(z, i){ var X = 120 + j * 170 + i * 34, h = z * 4; return r(X, 240 - h, 30, h, 'fl ' + ['c3', 'c1', 'c2', 'c7'][i]) + x(X + 15, 236 - h, String(z), 's'); }).join(''); }).join(''),
  t(185, 262, 's1', 'b'), t(355, 262, 's2', 'b'), t(525, 262, 's3', 'b'),
  [0, 20, 40].map(function(z){ var y = 240 - z * 4; return l(86, y, 90, y) + x(82, y + 5, String(z), 'r s'); }).join(''),
  v(40, 140, 'ya', 's'),
  [['c3', 'q1'], ['c1', 'q2'], ['c2', 'q3'], ['c7', 'q4']].map(function(q, i){ return r(120 + i * 130, 278, 18, 14, 'fl ' + q[0]) + t(144 + i * 130, 290, q[1], 'l s'); }).join('')
], {s1:'ऊपरी भाग|Upper reach', s2:'मध्य भाग|Middle reach', s3:'निचला भाग|Lower reach', ya:'कंकड़ (%)|Pebbles (%)',
  q1:'समविम|Equant', q2:'चक्राकार|Disc', q3:'फलकाकार|Bladed', q4:'छड़ाकार|Rod'})
];

/* मौखिकी (वाइवा) के संभावित प्रश्न */
N[5].hi[1].push("मौखिकी के संभावित प्रश्न: (1) ज़िंग वर्गीकरण में 2/3 की सीमा का क्या अर्थ है? (2) b अक्ष कैसे पहचानते हैं? (3) शेल से बने कंकड़ प्रायः किस वर्ग में आते हैं और क्यों? (4) नदी में नीचे की ओर कंकड़ों का आकार कैसे बदलता है? (5) ज़िंग विधि और क्रुमबीन गोलाभता में क्या अंतर है? उत्तर देते समय अपनी फ़ाइल के उदाहरण से समझाएँ।");
N[5].en[1].push("Possible viva questions: (1) what does the 2/3 limit mean in Zingg's classification? (2) How is the b axis identified? (3) Into which class do pebbles of shale usually fall, and why? (4) How does pebble shape change downstream in a river? (5) How does the Zingg method differ from Krumbein's sphericity? When answering, explain with an example from your own file.");
})(window.BHUGOL = window.BHUGOL || {});
