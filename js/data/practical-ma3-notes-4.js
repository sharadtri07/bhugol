/* भूगोल अध्ययन — MA सेमेस्टर III प्रायोगिक: टॉपिक 11–15 के नोट्स और चित्र
 * (जनसंख्या आँकड़ों का निरूपण एवं विश्लेषण: घनत्व-वृद्धि-प्रक्षेपण, आयु-लिंग पिरामिड, प्रवृत्ति आरेख, लॉरेंज वक्र, घनत्व मानचित्र)।
 * BHUGOL.PRACTICAL.ma3.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…]।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं। भारत/उत्तराखंड के आँकड़े जनगणना के प्रकाशित मान हैं; अभ्यास के आँकड़े काल्पनिक हैं।
 * Static data, plain text only. Keep after figs-pg-1.js (BHUGOL.FK), practical-ma3.js and practical-ma3-notes-3.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma3;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, v = K.v, F = K.F;
var N = P.notes = P.notes || [], G = P.figs = P.figs || [];

function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}
function axes(x0, y0, x1, y1){ return l(x0, y0, x0, y1) + l(x0, y1, x1, y1); }
function yt(x0, vals, f, lab){ return vals.map(function(z){ var y = f(z); return l(x0 - 4, y, x0, y) + x(x0 - 8, y + 5, lab ? lab(z) : String(z), 'r s'); }).join(''); }

/* ---------- 11. जनसंख्या घनत्व, वृद्धि एवं प्रक्षेपण ---------- */
N[10] = {
hi:['जनसंख्या घनत्व, वृद्धि एवं प्रक्षेपण', [
"जनसंख्या भूगोल के प्रायोगिक कार्य में सबसे पहले तीन मूल माप सीखे जाते हैं: घनत्व (जनसंख्या भूमि पर कितनी सघन है), वृद्धि (समय के साथ जनसंख्या कितनी बढ़ी) और प्रक्षेपण (वर्तमान प्रवृत्ति बनी रहे तो भविष्य में जनसंख्या कितनी होगी)। ये तीनों माप विद्यालय, अस्पताल, आवास, जल और रोज़गार जैसी सुविधाओं की योजना के लिए आवश्यक हैं। इनके आँकड़े मुख्यतः भारत की जनगणना से मिलते हैं, जो हर दस वर्ष पर होती है।",
"घनत्व के प्रकार (चित्र 1): (1) अंकगणितीय घनत्व = कुल जनसंख्या ÷ कुल क्षेत्रफल (व्यक्ति प्रति वर्ग किमी)। 2011 में भारत का घनत्व 382 और उत्तराखंड का 189 व्यक्ति प्रति वर्ग किमी था। (2) कायिक (फ़िज़ियोलॉजिकल) घनत्व = कुल जनसंख्या ÷ कृषि योग्य (बोई गई) भूमि; यह भूमि पर वास्तविक दबाव अधिक अच्छे से दिखाता है, विशेषकर पर्वतीय क्षेत्रों में जहाँ बड़ा भाग वन और हिमाच्छादित है। (3) कृषि घनत्व = कृषि पर निर्भर जनसंख्या ÷ कृषि योग्य भूमि; यह कृषि की उत्पादकता और ग्रामीण दबाव का संकेत देता है।",
"वृद्धि के माप: दशकीय वृद्धि दर = (P2 − P1) ÷ P1 × 100, जहाँ P1 और P2 दो क्रमिक जनगणनाओं की जनसंख्या है। भारत की जनसंख्या 2001 में 102.87 करोड़ और 2011 में 121.09 करोड़ थी, अतः दशकीय वृद्धि = 18.22 ÷ 102.87 × 100 ≈ 17.7%। वार्षिक घातांकीय वृद्धि दर r = ln(P2 ÷ P1) ÷ t; यहाँ r = ln(1.177) ÷ 10 ≈ 0.0163, यानी लगभग 1.63% प्रति वर्ष। दुगुना होने का समय (डबलिंग टाइम) ≈ 70 ÷ (प्रतिशत में r); 1.63% पर लगभग 43 वर्ष। भारत की दशकीय वृद्धि 1971 में 24.8% के आसपास अधिकतम थी और 2011 तक घटकर 17.7% हो गई (चित्र 4)।",
"प्रक्षेपण की विधियाँ (चित्र 2): (1) अंकगणितीय (रैखिक) विधि—हर दशक में जनसंख्या उतनी ही संख्या से बढ़ती है जितनी पिछले दशक में बढ़ी: Pt = P0 + n × d। (2) ज्यामितीय विधि—हर दशक में जनसंख्या उसी प्रतिशत से बढ़ती है: Pt = P0 × (1 + g)^n, जहाँ g दशकीय वृद्धि दर (दशमलव में) और n दशकों की संख्या है। (3) घातांकीय विधि—निरंतर वृद्धि मानकर Pt = P0 × e^(rt)। ज्यामितीय और घातांकीय विधियाँ ऊपर मुड़ता हुआ वक्र देती हैं, जबकि अंकगणितीय विधि सीधी रेखा देती है।",
"उदाहरण (काल्पनिक ज़िला, क्षेत्रफल 4,000 वर्ग किमी): जनसंख्या 2001 में 9,00,000 और 2011 में 10,35,000। घनत्व 2011 = 10,35,000 ÷ 4,000 ≈ 259 व्यक्ति/वर्ग किमी। दशकीय वृद्धि = 1,35,000 ÷ 9,00,000 × 100 = 15%। अंकगणितीय प्रक्षेपण: 2021 = 10,35,000 + 1,35,000 = 11,70,000; 2031 = 13,05,000। ज्यामितीय प्रक्षेपण: 2021 = 10,35,000 × 1.15 = 11,90,250; 2031 = 11,90,250 × 1.15 ≈ 13,68,800। वार्षिक r = ln 1.15 ÷ 10 ≈ 1.4%, अतः दुगुना होने का समय लगभग 50 वर्ष (चित्र 3)।",
"व्याख्या और सीमाएँ: प्रक्षेपण भविष्यवाणी नहीं, बल्कि ‘यदि प्रवृत्ति बनी रहे तो’ वाला अनुमान है। वास्तव में जन्म दर घटने, प्रवास और नीतियों के कारण वृद्धि दर बदलती रहती है; उदाहरण के लिए भारत की वृद्धि दर पिछले दशकों में लगातार घटी है, इसलिए 2001–11 की दर से आगे का ज्यामितीय प्रक्षेपण वास्तविकता से अधिक आ सकता है। अधिक शुद्ध प्रक्षेपण के लिए जनांकिकीविद ‘घटक विधि’ (कोहोर्ट-कंपोनेंट) अपनाते हैं, जिसमें आयु-वर्गवार जन्म, मृत्यु और प्रवास को अलग-अलग जोड़ा जाता है। उत्तराखंड के पर्वतीय ज़िलों में प्रवास के कारण कुछ ज़िलों की वृद्धि बहुत कम रही है, इसलिए वहाँ प्रक्षेपण सावधानी से करें।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में अध्ययन क्षेत्र, घनत्व के तीनों प्रकार की गणना, दशकीय वृद्धि की सारणी, प्रक्षेपण की दोनों विधियों की तुलना करता ग्राफ़ और व्याख्या लगाएँ। आँकड़े केवल भारत की जनगणना की आधिकारिक वेबसाइट और राज्य सरकार की सांख्यिकी प्रकाशनों से लें; सोशल मीडिया पर फैले ‘आँकड़ों’ पर भरोसा न करें। डाउनलोड की गई फ़ाइलों को खोलने से पहले एंटीवायरस से जाँचें। इस नोट में भारत और उत्तराखंड के आँकड़े जनगणना के प्रकाशित मान हैं, जबकि ज़िले का उदाहरण काल्पनिक है।"
]],
en:['Population density, growth and projection', [
"In practical work in population geography three basic measures are learnt first: density (how closely population is packed on the land), growth (how much population has increased over time) and projection (what the population will be in future if the present trend continues). All three are needed to plan amenities such as schools, hospitals, housing, water and jobs. Their data come mainly from the Census of India, held every ten years.",
"Types of density (Figure 1): (1) arithmetic density = total population ÷ total area (persons per sq km). In 2011 the density of India was 382 and that of Uttarakhand 189 persons per sq km. (2) Physiological density = total population ÷ cultivable (sown) land; it shows the real pressure on land better, especially in hill areas where a large part is forest or under snow. (3) Agricultural density = population dependent on farming ÷ cultivable land; it indicates farm productivity and rural pressure.",
"Measures of growth: decadal growth rate = (P2 − P1) ÷ P1 × 100, where P1 and P2 are the populations at two successive censuses. India's population was 102.87 crore (1,028.7 million) in 2001 and 121.09 crore (1,210.9 million) in 2011, so decadal growth = 18.22 ÷ 102.87 × 100 ≈ 17.7%. The annual exponential growth rate r = ln(P2 ÷ P1) ÷ t; here r = ln(1.177) ÷ 10 ≈ 0.0163, about 1.63% a year. Doubling time ≈ 70 ÷ (r in per cent); at 1.63% about 43 years. India's decadal growth peaked at about 24.8% in 1971 and fell to 17.7% by 2011 (Figure 4).",
"Methods of projection (Figure 2): (1) the arithmetic (linear) method: each decade the population grows by the same number as in the last decade: Pt = P0 + n × d. (2) The geometric method: each decade the population grows by the same percentage: Pt = P0 × (1 + g)^n, where g is the decadal growth rate (as a decimal) and n the number of decades. (3) The exponential method: assuming continuous growth, Pt = P0 × e^(rt). The geometric and exponential methods give an upward-bending curve, while the arithmetic method gives a straight line.",
"Example (imaginary district, area 4,000 sq km): population 900,000 in 2001 and 1,035,000 in 2011. Density in 2011 = 1,035,000 ÷ 4,000 ≈ 259 persons/sq km. Decadal growth = 135,000 ÷ 900,000 × 100 = 15%. Arithmetic projection: 2021 = 1,035,000 + 135,000 = 1,170,000; 2031 = 1,305,000. Geometric projection: 2021 = 1,035,000 × 1.15 = 1,190,250; 2031 = 1,190,250 × 1.15 ≈ 1,368,800. Annual r = ln 1.15 ÷ 10 ≈ 1.4%, so the doubling time is about 50 years (Figure 3).",
"Interpretation and limits: a projection is not a prediction but an estimate of what happens ‘if the trend continues’. In reality the growth rate keeps changing because of falling birth rates, migration and policy; India's growth rate, for example, has fallen steadily in recent decades, so a geometric projection at the 2001–11 rate may come out higher than reality. For more accurate projections demographers use the cohort-component method, which adds births, deaths and migration separately for each age group. In the hill districts of Uttarakhand migration has kept growth very low in some districts, so make projections there with care.",
"The practical file and cyber security: include in the file the study area, the calculation of all three types of density, a table of decadal growth, a graph comparing both projection methods, and the interpretation. Take data only from the official website of the Census of India and state government statistical publications; do not trust ‘figures’ circulating on social media. Scan downloaded files with antivirus before opening them. In this note the figures for India and Uttarakhand are published census values, while the district example is imaginary."
]]};
G[10] = [
F('चित्र 1. घनत्व के तीन प्रकार|Figure 1. Three types of density', 660, 230, [
  box(10, 20, 200, 60, 'fl lt c1', 'd1', 'd1b'), box(230, 20, 200, 60, 'fl lt c6', 'd2', 'd2b'), box(450, 20, 200, 60, 'fl lt c4', 'd3', 'd3b'),
  t(110, 112, 'f1', 's b'), t(330, 112, 'f2', 's b'), t(550, 112, 'f3', 's b'),
  t(110, 136, 'g1', 's'), t(330, 136, 'g2', 's'), t(550, 136, 'g3', 's'),
  r(60, 160, 540, 54, 'bx', 6), t(330, 184, 'ex', 's b'), t(330, 204, 'ex2', 's')
], {d1:'अंकगणितीय|Arithmetic', d1b:'कुल भूमि पर|on total land', d2:'कायिक|Physiological', d2b:'कृषि भूमि पर|on farmland', d3:'कृषि|Agricultural', d3b:'कृषक जनसंख्या|farm population',
  f1:'कुल जन. ÷ कुल क्षेत्र|Total pop. ÷ total area', f2:'कुल जन. ÷ बोई भूमि|Total pop. ÷ sown land', f3:'कृषक जन. ÷ बोई भूमि|Farm pop. ÷ sown land',
  g1:'सामान्य तुलना|general comparison', g2:'भूमि पर वास्तविक दबाव|real pressure on land', g3:'ग्रामीण दबाव|rural pressure',
  ex:'2011: भारत 382, उत्तराखंड 189 व्यक्ति/वर्ग किमी|2011: India 382, Uttarakhand 189 persons/sq km', ex2:'स्रोत: भारत की जनगणना 2011|Source: Census of India 2011'}),
F('चित्र 2. अंकगणितीय और ज्यामितीय वृद्धि (सांकेतिक)|Figure 2. Arithmetic and geometric growth (schematic)', 660, 280, [
  axes(80, 30, 620, 240),
  l(80, 200, 600, 110, 'sk c1'),
  p('M80 200 C250 185 420 150 600 50', 'sk c2'),
  t(610, 104, 'ar', 'r s b'), t(560, 46, 'ge', 'r s b'),
  t(350, 268, 'xa', 's'), v(30, 135, 'ya', 's'),
  x(250, 90, 'Pt = P0 + n d', 'l s'), x(250, 70, 'Pt = P0 (1 + g)ⁿ', 'l s')
], {ar:'अंकगणितीय: सीधी रेखा|Arithmetic: straight line', ge:'ज्यामितीय: ऊपर मुड़ता वक्र|Geometric: curve bending up', xa:'समय|Time', ya:'जनसंख्या|Population'}),
F('चित्र 3. काल्पनिक ज़िले का प्रक्षेपण|Figure 3. Projection for the imaginary district', 660, 300, [
  axes(90, 30, 620, 250),
  [[2001, 9.0], [2011, 10.35]].map(function(q, i){ var X = 160 + i * 130, h = (q[1] - 8) * 40; return r(X - 22, 250 - h, 44, h, 'fl c1') + x(X, 244 - h, q[1].toFixed(2), 's b') + x(X, 270, String(q[0]), 's'); }).join(''),
  [[2021, 11.70, 11.90], [2031, 13.05, 13.69]].map(function(q, i){ var X = 420 + i * 130, h1 = (q[1] - 8) * 40, h2 = (q[2] - 8) * 40;
    return r(X - 46, 250 - h1, 40, h1, 'fl lt c1') + r(X + 6, 250 - h2, 40, h2, 'fl lt c2') + x(X - 26, 244 - h1, q[1].toFixed(2), 's') + x(X + 26, 244 - h2, q[2].toFixed(2), 's') + x(X, 270, String(q[0]), 's'); }).join(''),
  yt(90, [8, 10, 12], function(z){ return 250 - (z - 8) * 40; }),
  v(34, 140, 'ya', 's'),
  r(110, 280, 16, 12, 'fl c1'), t(132, 291, 'k1', 'l s'), r(280, 280, 16, 12, 'fl lt c1'), t(302, 291, 'k2', 'l s'), r(450, 280, 16, 12, 'fl lt c2'), t(472, 291, 'k3', 'l s')
], {ya:'जनसंख्या (लाख)|Population (lakh)', k1:'जनगणना|Census', k2:'अंकगणितीय|Arithmetic', k3:'ज्यामितीय|Geometric'},
  'y-अक्ष 8 लाख से आरंभ। ज्यामितीय विधि अधिक मान देती है।|The y-axis starts at 8 lakh. The geometric method gives higher values.'),
F('चित्र 4. भारत की दशकीय वृद्धि दर (%), 1951–2011|Figure 4. India’s decadal growth rate (%), 1951–2011', 660, 300, [
  axes(80, 30, 620, 250),
  [[1951, 13.31], [1961, 21.64], [1971, 24.80], [1981, 24.66], [1991, 23.87], [2001, 21.54], [2011, 17.70]].map(function(q, i){ var X = 120 + i * 72, h = q[1] * 7.5; return r(X - 22, 250 - h, 44, h, 'fl c7') + x(X, 244 - h, q[1].toFixed(1), 's b') + x(X, 270, String(q[0]), 's'); }).join(''),
  yt(80, [0, 10, 20, 30], function(z){ return 250 - z * 7.5; }),
  v(30, 140, 'ya', 's')
], {ya:'दशकीय वृद्धि (%)|Decadal growth (%)'},
  'स्रोत: भारत की जनगणना। 1971 के बाद वृद्धि दर लगातार घटी है।|Source: Census of India. The growth rate has fallen steadily since 1971.')
];

/* ---------- 12. आयु-लिंग पिरामिड ---------- */
var AG = [['0–9', 9.5, 9.0], ['10–19', 10.0, 9.4], ['20–29', 8.6, 8.8], ['30–39', 7.0, 7.3], ['40–49', 5.4, 5.6], ['50–59', 3.9, 4.1], ['60–69', 2.6, 2.9], ['70+', 1.8, 2.2]];
N[11] = {
hi:['आयु-लिंग पिरामिड', [
"आयु-लिंग पिरामिड किसी जनसंख्या की आयु और लिंग संरचना को दिखाने वाला एक विशेष दंड-आरेख है। इसमें क्षैतिज दंड ऊपर-नीचे रखे जाते हैं: सबसे नीचे सबसे कम आयु-वर्ग और ऊपर अधिक आयु-वर्ग। ऊर्ध्वाधर केन्द्र-रेखा के बाईं ओर पुरुष और दाईं ओर स्त्रियाँ दिखाई जाती हैं। पिरामिड के आकार से एक नज़र में पता चल जाता है कि जनसंख्या युवा है या वृद्ध, बढ़ रही है या स्थिर, और उस पर प्रवास, युद्ध, महामारी या जन्म दर में परिवर्तन का क्या प्रभाव पड़ा है।",
"बनाने की विधि (चित्र 1): (1) जनगणना से पाँच-वर्षीय (0–4, 5–9, …) या दस-वर्षीय आयु-वर्गों में पुरुष और स्त्री जनसंख्या लें; अंतिम वर्ग खुला रखें, जैसे 70+ या 80+। (2) हर वर्ग के पुरुषों और स्त्रियों को कुल जनसंख्या के प्रतिशत में बदलें—वर्ग के पुरुष ÷ कुल जनसंख्या × 100। प्रतिशत लेने से अलग आकार की जनसंख्याओं की तुलना संभव होती है। (3) क्षैतिज अक्ष पर केन्द्र से दोनों ओर समान मापक लें, जैसे 1 सेमी = 1%। (4) सभी दंडों की ऊँचाई समान रखें और उनके बीच अंतर न छोड़ें। (5) पुरुष और स्त्री के लिए अलग रंग, शीर्षक, स्रोत और वर्ष लिखें।",
"पिरामिड के तीन मूल प्रकार (चित्र 2): (1) विस्तारशील (एक्सपैन्सिव)—चौड़ा आधार और संकरा शिखर; ऊँची जन्म दर और ऊँची मृत्यु दर वाली, तेज़ी से बढ़ती युवा जनसंख्या; जनांकिकीय संक्रमण की दूसरी अवस्था के देश। (2) स्थिर (स्टेशनरी)—लगभग समान चौड़ाई वाले आयु-वर्ग, ऊपर धीरे-धीरे संकरा; कम जन्म दर और कम मृत्यु दर; जनसंख्या लगभग स्थिर। (3) संकुचनशील (कंस्ट्रिक्टिव)—आधार मध्य भाग से संकरा; जन्म दर बहुत कम, वृद्धों का अनुपात अधिक, जैसे जापान और कई यूरोपीय देश। भारत का पिरामिड धीरे-धीरे विस्तारशील से स्थिर की ओर बदल रहा है, क्योंकि जन्म दर घटी है।",
"सम्बद्ध सूचक (चित्र 3): (1) निर्भरता अनुपात = (0–14 वर्ष + 65 वर्ष से ऊपर की जनसंख्या) ÷ (15–64 वर्ष की जनसंख्या) × 100; यह बताता है कि हर 100 कार्यशील आयु वालों पर कितने आश्रित हैं। इसे बाल निर्भरता और वृद्ध निर्भरता में भी बाँटा जाता है। (2) लिंगानुपात—भारत में प्रति 1000 पुरुषों पर स्त्रियों की संख्या; 2011 में भारत का लिंगानुपात 943 और उत्तराखंड का 963 था। (3) माध्यिका आयु—वह आयु जिससे आधी जनसंख्या छोटी और आधी बड़ी है। उदाहरण (काल्पनिक): 0–14 वर्ष 28%, 15–64 वर्ष 65% और 65+ वर्ष 7% है; तब निर्भरता अनुपात = (28 + 7) ÷ 65 × 100 ≈ 54।",
"पिरामिड में ‘दरारें’ और ‘उभार’ (चित्र 4): पिरामिड की असामान्यताएँ इतिहास बताती हैं। किसी आयु-वर्ग में अचानक कमी किसी पुराने युद्ध, अकाल या महामारी का संकेत हो सकती है, और किसी वर्ग का उभार ‘बेबी बूम’ का। प्रवास का प्रभाव बहुत स्पष्ट दिखता है: उत्तराखंड के कई पर्वतीय गाँवों में 20–40 वर्ष के पुरुषों की संख्या कम दिखती है, क्योंकि वे रोज़गार के लिए मैदानी नगरों में जाते हैं, जबकि ऐसे नगरों के पिरामिड में यही आयु-वर्ग, विशेषकर पुरुष, अधिक चौड़ा होता है। सैन्य छावनी या विश्वविद्यालय नगर में भी कुछ आयु-वर्ग असामान्य रूप से बड़े दिखते हैं।",
"व्याख्या और सावधानियाँ: व्याख्या में पिरामिड का प्रकार, आधार और शिखर की चौड़ाई, निर्भरता अनुपात, लिंगानुपात और किसी असामान्य उभार या दरार के संभावित कारण लिखें। भारत में आयु बताने में ‘अंक वरीयता’ (जैसे 30, 40, 50 जैसी पूर्ण संख्याएँ बताने की प्रवृत्ति) की समस्या है, इसलिए एक-एक वर्ष के स्थान पर पाँच-वर्षीय वर्ग बेहतर रहते हैं। दो क्षेत्रों या दो वर्षों की तुलना के लिए पिरामिडों को एक के ऊपर एक रखा जा सकता है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में आयु-वर्गवार आँकड़ों की सारणी, प्रतिशत की गणना, पिरामिड, निर्भरता अनुपात और लिंगानुपात की गणना तथा व्याख्या लगाएँ। आँकड़े जनगणना की आधिकारिक वेबसाइट की आयु सारणियों से लें। यदि आप अपने गाँव या मोहल्ले का सर्वेक्षण करके पिरामिड बनाते हैं, तो केवल समेकित संख्याएँ रखें; किसी व्यक्ति का नाम, आयु या पता फ़ाइल में या ऑनलाइन न डालें, और सर्वेक्षण से पहले लोगों की सहमति लें। इस नोट के पिरामिड के आँकड़े काल्पनिक हैं; भारत और उत्तराखंड के लिंगानुपात जनगणना 2011 के प्रकाशित मान हैं।"
]],
en:['Age-sex pyramid', [
"An age-sex pyramid is a special bar diagram that shows the age and sex structure of a population. Horizontal bars are stacked one above another: the youngest age group at the bottom and older groups above. Males are shown to the left of a vertical centre line and females to the right. The shape of the pyramid shows at a glance whether the population is young or old, growing or stable, and what effect migration, war, epidemics or changes in the birth rate have had on it.",
"How to draw it (Figure 1): (1) take male and female population from the census in five-year (0–4, 5–9, …) or ten-year age groups; keep the last group open, such as 70+ or 80+. (2) Convert the males and females of each group into percentages of the total population: males in the group ÷ total population × 100. Using percentages makes it possible to compare populations of different sizes. (3) On the horizontal axis use the same scale on both sides of the centre, such as 1 cm = 1%. (4) Keep all bars of the same height and leave no gaps between them. (5) Use different colours for males and females, and write the title, source and year.",
"The three basic types of pyramid (Figure 2): (1) expansive: a broad base and a narrow top; a fast-growing young population with high birth and death rates; countries in the second stage of the demographic transition. (2) Stationary: age groups of nearly equal width, narrowing slowly upward; low birth and death rates; a nearly stable population. (3) Constrictive: the base narrower than the middle; a very low birth rate and a high share of the elderly, as in Japan and many European countries. India's pyramid is slowly changing from expansive towards stationary as the birth rate has fallen.",
"Related indicators (Figure 3): (1) dependency ratio = (population aged 0–14 + population above 65) ÷ (population aged 15–64) × 100; it tells how many dependants there are for every 100 people of working age. It is also split into child and old-age dependency. (2) Sex ratio: in India, the number of females per 1000 males; in 2011 it was 943 for India and 963 for Uttarakhand. (3) Median age: the age below which half the population lies and above which the other half. Example (imaginary): 0–14 years 28%, 15–64 years 65% and 65+ years 7%; the dependency ratio = (28 + 7) ÷ 65 × 100 ≈ 54.",
"‘Notches’ and ‘bulges’ in the pyramid (Figure 4): irregularities in a pyramid tell its history. A sudden shortfall in an age group can point to an old war, famine or epidemic, and a bulge to a ‘baby boom’. The effect of migration shows very clearly: in many hill villages of Uttarakhand men aged 20–40 appear fewer, because they go to towns in the plains for work, while in the pyramids of such towns the same age groups, especially males, are wider. In a military cantonment or a university town, too, some age groups look unusually large.",
"Interpretation and precautions: in the interpretation write the type of pyramid, the width of the base and the top, the dependency ratio, the sex ratio, and the likely causes of any unusual bulge or notch. In India age reporting suffers from ‘digit preference’ (the habit of stating round figures such as 30, 40 or 50), so five-year groups work better than single years. To compare two areas or two years, pyramids can be overlaid on each other.",
"The practical file and cyber security: include in the file the table of age-group data, the calculation of percentages, the pyramid, the calculation of the dependency ratio and sex ratio, and the interpretation. Take data from the age tables on the official census website. If you draw a pyramid from a survey of your own village or neighbourhood, keep only aggregated numbers; do not put any person's name, age or address in the file or online, and take people's consent before the survey. The pyramid data in this note are imaginary; the sex ratios of India and Uttarakhand are published Census 2011 values."
]]};
function pyr(cx, y0, bh, k, rows, cm, cf){
  return rows.map(function(q, i){ var y = y0 - (i + 1) * bh; return r(cx - q[0] * k, y, q[0] * k, bh, 'fl ' + cm) + r(cx, y, q[1] * k, bh, 'fl ' + cf); }).join('');
}
G[11] = [
F('चित्र 1. आयु-लिंग पिरामिड (काल्पनिक जनसंख्या)|Figure 1. Age-sex pyramid (imaginary population)', 660, 340, [
  pyr(330, 290, 30, 22, AG.map(function(q){ return [q[1], q[2]]; }), 'c1', 'c5'),
  AG.map(function(q, i){ return x(98, 290 - i * 30 - 10, q[0], 'r s b'); }).join(''),
  l(330, 40, 330, 290, 'k'), l(100, 290, 560, 290, 'k'),
  [-10, -5, 0, 5, 10].map(function(z){ var X = 330 + z * 22; return l(X, 290, X, 295) + x(X, 310, String(Math.abs(z)), 's'); }).join(''),
  t(200, 30, 'm', 'b'), t(460, 30, 'f', 'b'), t(330, 332, 'xa', 's')
], {m:'पुरुष|Males', f:'स्त्रियाँ|Females', xa:'कुल जनसंख्या का प्रतिशत|Per cent of total population'},
  'बाईं ओर आयु-वर्ग; केन्द्र-रेखा के दोनों ओर समान मापक।|Age groups at the left; the same scale on both sides of the centre line.'),
F('चित्र 2. पिरामिड के तीन मूल प्रकार|Figure 2. Three basic types of pyramid', 660, 270, [
  p('M110 40 L60 210 L160 210 Z', 'fl lt c2'), p('M110 40 L160 210', 'k'),
  p('M330 40 L300 70 L290 120 L285 210 L375 210 L370 120 L360 70 Z', 'fl lt c3'),
  p('M550 40 L515 70 L500 120 L505 170 L520 210 L580 210 L595 170 L600 120 L585 70 Z', 'fl lt c7'),
  l(110, 40, 110, 210, 't d'), l(330, 40, 330, 210, 't d'), l(550, 40, 550, 210, 't d'),
  t(110, 234, 'a', 'b'), t(330, 234, 'b', 'b'), t(550, 234, 'c', 'b'),
  t(110, 256, 'a2', 's'), t(330, 256, 'b2', 's'), t(550, 256, 'c2', 's')
], {a:'विस्तारशील|Expansive', b:'स्थिर|Stationary', c:'संकुचनशील|Constrictive',
  a2:'ऊँची जन्म-मृत्यु दर|high birth and death rates', b2:'कम जन्म-मृत्यु दर|low birth and death rates', c2:'बहुत कम जन्म दर|very low birth rate'}),
F('चित्र 3. निर्भरता अनुपात के घटक (काल्पनिक)|Figure 3. Components of the dependency ratio (imaginary)', 660, 250, [
  r(40, 60, 28 * 5.8, 60, 'fl lt c4'), r(40 + 28 * 5.8, 60, 65 * 5.8, 60, 'fl c3'), r(40 + 93 * 5.8, 60, 7 * 5.8, 60, 'fl lt c7'),
  x(40 + 14 * 5.8, 96, '0–14: 28%', 's b'), x(40 + 60.5 * 5.8, 96, '15–64: 65%', 's b'), x(40 + 96.5 * 5.8, 46, '65+: 7%', 's b'),
  t(330, 160, 'f', 'b'), x(330, 190, '(28 + 7) ÷ 65 × 100 ≈ 54', 'b'), t(330, 220, 'm', 's')
], {f:'निर्भरता अनुपात = (0–14 + 65+) ÷ (15–64) × 100|Dependency ratio = (0–14 + 65+) ÷ (15–64) × 100', m:'हर 100 कार्यशील आयु वालों पर 54 आश्रित|54 dependants for every 100 people of working age'}),
F('चित्र 4. प्रवास का प्रभाव: पर्वतीय गाँव और मैदानी नगर (सांकेतिक)|Figure 4. Effect of migration: hill village and plains town (schematic)', 660, 300, [
  pyr(170, 250, 26, 13, [[9, 9], [8.5, 8.5], [4.5, 8], [4, 7], [5.5, 6], [4.5, 5], [3.5, 4]], 'c1', 'c5'),
  pyr(490, 250, 26, 13, [[7.5, 7], [8, 7.5], [12, 9], [11, 8.5], [7, 6], [4, 3.5], [2.5, 2.5]], 'c1', 'c5'),
  l(170, 60, 170, 250, 'k'), l(490, 60, 490, 250, 'k'),
  t(170, 276, 'a', 'b'), t(490, 276, 'b', 'b'), t(60, 165, 'gap', 's b'), t(640, 44, 'bulge', 'r s b'),
  a(78, 172, 110, 186), a(630, 52, 592, 180)
], {a:'पर्वतीय गाँव|Hill village', b:'मैदानी नगर|Plains town', gap:'युवा पुरुष कम|Fewer young men', bulge:'युवा पुरुष अधिक|More young men'},
  'बाईं ओर नीला: पुरुष; दाईं ओर गुलाबी: स्त्रियाँ। 20–40 वर्ष के पुरुषों का प्रवास दोनों पिरामिडों को बदल देता है।|Blue left: males; pink right: females. Migration of men aged 20–40 reshapes both pyramids.')
];

/* ---------- 13. प्रवृत्ति आरेख ---------- */
var IN = [[1901, 23.84], [1911, 25.21], [1921, 25.13], [1931, 27.90], [1941, 31.87], [1951, 36.11], [1961, 43.92], [1971, 54.82], [1981, 68.33], [1991, 84.64], [2001, 102.87], [2011, 121.09]];
N[12] = {
hi:['प्रवृत्ति आरेख', [
"प्रवृत्ति आरेख (ट्रेंड ग्राफ़) समय के साथ किसी चर में होने वाले परिवर्तन को दिखाने वाला रेखा-ग्राफ़ है। क्षैतिज अक्ष (x) पर समय—वर्ष, दशक या जनगणना—और ऊर्ध्वाधर अक्ष (y) पर चर का मान—जैसे जनसंख्या, साक्षरता दर, लिंगानुपात या नगरीय जनसंख्या का प्रतिशत—रखा जाता है। बिन्दुओं को सीधी रेखाओं से जोड़ने पर परिवर्तन की दिशा (बढ़ना या घटना), गति (तेज़ या धीमी) और उतार-चढ़ाव स्पष्ट दिखते हैं। जनसंख्या भूगोल में यह सबसे अधिक प्रयोग होने वाला आरेख है।",
"बनाने के नियम (चित्र 1): (1) समय को हमेशा x-अक्ष पर रखें और अंतराल समान रखें—यदि आँकड़े हर 10 वर्ष के हैं तो हर दशक के बीच समान दूरी हो। (2) y-अक्ष का मापक ऐसा चुनें कि ग्राफ़ पृष्ठ के अधिकांश भाग का उपयोग करे; यदि y-अक्ष शून्य से आरंभ न हो, तो अक्ष पर टूट (ज़िग-ज़ैग) चिह्न दिखाएँ। (3) दोनों अक्षों के नाम और मात्रक लिखें। (4) एक से अधिक चर हों तो अलग रंग या रेखा-शैली और सूचक प्रयोग करें। (5) शीर्षक, क्षेत्र, समयावधि और स्रोत लिखें।",
"उदाहरण—भारत की जनसंख्या, 1901–2011 (करोड़ में, जनगणना): 1901 में 23.84, 1911 में 25.21, 1921 में 25.13, 1931 में 27.90, 1941 में 31.87, 1951 में 36.11, 1961 में 43.92, 1971 में 54.82, 1981 में 68.33, 1991 में 84.64, 2001 में 102.87 और 2011 में 121.09। ग्राफ़ (चित्र 1) में चार चरण दिखते हैं: 1901–21 में लगभग स्थिर जनसंख्या (1921 में थोड़ी कमी, जिसे ‘महान विभाजक वर्ष’ कहा जाता है, क्योंकि 1918 की इन्फ़्लूएंज़ा महामारी और अकाल का प्रभाव था); 1921–51 में धीमी लेकिन निरंतर वृद्धि; 1951–81 में तीव्र वृद्धि (मृत्यु दर तेज़ी से घटी, जन्म दर ऊँची रही); और 1981 के बाद ऊँची पर धीरे-धीरे घटती वृद्धि दर।",
"अंकगणितीय और अर्ध-लघुगणकीय मापक (चित्र 2): साधारण (अंकगणितीय) ग्राफ़ निरपेक्ष वृद्धि दिखाता है—1951 के बाद वक्र तेज़ी से ऊपर उठता है। अर्ध-लघुगणकीय (सेमी-लॉग या अनुपात) ग्राफ़ में y-अक्ष लघुगणकीय होता है, इसलिए रेखा का ढाल वृद्धि दर दिखाता है: समान प्रतिशत वृद्धि वाली अवधियाँ समान ढाल वाली सीधी रेखा बनाती हैं। भारत के अर्ध-लघुगणकीय ग्राफ़ में 1951–81 का भाग सबसे तीव्र है और 1991–2011 का ढाल थोड़ा कम होता दिखता है, जो वृद्धि दर में गिरावट का संकेत है—यह साधारण ग्राफ़ में नहीं दिखता।",
"चल माध्य से सहज बनाना (चित्र 3): वार्षिक आँकड़ों (जैसे वार्षिक वर्षा या जन्म दर) में बहुत उतार-चढ़ाव होता है जो प्रवृत्ति को छिपा देता है। तीन-वर्षीय चल माध्य में हर वर्ष का मान उस वर्ष, उससे पिछले और अगले वर्ष के औसत से बदला जाता है; पाँच-वर्षीय चल माध्य में पाँच वर्षों का औसत। उदाहरण (काल्पनिक जन्म दर, प्रति हज़ार): 30, 27, 29, 26, 27, 24, 25, 22। तीन-वर्षीय चल माध्य: (30 + 27 + 29) ÷ 3 ≈ 28.7, फिर 27.3, 27.3, 25.7, 25.3, 23.7। ध्यान दें कि पहले और अंतिम वर्ष का चल माध्य नहीं बनता।",
"न्यूनतम वर्ग विधि से प्रवृत्ति रेखा (चित्र 4): सीधी प्रवृत्ति रेखा y = a + b x, जहाँ b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² और a = ȳ − b x̄। उदाहरण (काल्पनिक नगर की साक्षरता %): वर्ष-संकेत x = 1, 2, 3, 4, 5 (पाँच जनगणनाएँ) और y = 52, 58, 63, 70, 77। x̄ = 3, ȳ = 64; विचलनों के गुणनफल का योग = (−2)(−12) + (−1)(−6) + 0 + (1)(6) + (2)(13) = 62; Σ(x − x̄)² = 10; अतः b = 6.2 और a = 64 − 18.6 = 45.4। अर्थात हर जनगणना में साक्षरता लगभग 6.2 प्रतिशत-अंक बढ़ी है। स्प्रेडशीट में SLOPE और INTERCEPT फ़ंक्शन यही मान देते हैं।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में आँकड़ों की सारणी, साधारण और अर्ध-लघुगणकीय प्रवृत्ति आरेख, चल माध्य या प्रवृत्ति रेखा की गणना और 150–200 शब्दों की व्याख्या लगाएँ, जिसमें चरणों और उनके कारणों को बताएँ। जनसंख्या आँकड़े भारत की जनगणना की आधिकारिक वेबसाइट से लें। ऑनलाइन ग्राफ़ बनाने वाली अनजान वेबसाइटों पर अपने आँकड़े या व्यक्तिगत जानकारी अपलोड करने के स्थान पर ऑफ़लाइन स्प्रेडशीट या ग्राफ़ पेपर का प्रयोग करें। भारत के आँकड़े जनगणना के प्रकाशित मान हैं; जन्म दर और साक्षरता के उदाहरण काल्पनिक हैं।"
]],
en:['Trend graph', [
"A trend graph is a line graph showing change in a variable over time. Time (years, decades or censuses) is placed on the horizontal (x) axis and the value of the variable (such as population, literacy rate, sex ratio or the percentage of urban population) on the vertical (y) axis. Joining the points with straight lines makes the direction of change (rising or falling), its speed (fast or slow) and its ups and downs clear. In population geography it is the most widely used diagram.",
"Rules for drawing it (Figure 1): (1) always put time on the x-axis with equal intervals; if data are for every 10 years, each decade should be the same distance apart. (2) Choose the y-axis scale so that the graph uses most of the page; if the y-axis does not start at zero, show a break (zig-zag) mark on the axis. (3) Name both axes and give their units. (4) For more than one variable, use different colours or line styles and a key. (5) Write the title, area, period and source.",
"Example, India's population 1901–2011 (in crore, census): 23.84 in 1901, 25.21 in 1911, 25.13 in 1921, 27.90 in 1931, 31.87 in 1941, 36.11 in 1951, 43.92 in 1961, 54.82 in 1971, 68.33 in 1981, 84.64 in 1991, 102.87 in 2001 and 121.09 in 2011. The graph (Figure 1) shows four phases: a nearly stationary population in 1901–21 (with a slight fall in 1921, called the ‘year of the great divide’, due to the 1918 influenza epidemic and famines); slow but steady growth in 1921–51; rapid growth in 1951–81 (death rates fell fast while birth rates stayed high); and, after 1981, a high but slowly falling growth rate.",
"Arithmetic and semi-log scales (Figure 2): an ordinary (arithmetic) graph shows absolute growth; after 1951 the curve rises steeply. In a semi-logarithmic (semi-log, or ratio) graph the y-axis is logarithmic, so the slope of the line shows the rate of growth: periods with the same percentage growth form straight lines of the same slope. On India's semi-log graph the 1951–81 part is the steepest and the slope of 1991–2011 looks slightly lower, a sign of the falling growth rate that the ordinary graph does not show.",
"Smoothing with a moving average (Figure 3): annual data (such as yearly rainfall or birth rate) fluctuate a great deal, which hides the trend. In a three-year moving average the value of each year is replaced by the average of that year, the year before and the year after; in a five-year moving average, by the average of five years. Example (imaginary birth rate, per thousand): 30, 27, 29, 26, 27, 24, 25, 22. The three-year moving average: (30 + 27 + 29) ÷ 3 ≈ 28.7, then 27.3, 27.3, 25.7, 25.3, 23.7. Note that no moving average is formed for the first and last years.",
"A trend line by the least-squares method (Figure 4): the straight trend line is y = a + b x, where b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² and a = ȳ − b x̄. Example (literacy % of an imaginary town): time codes x = 1, 2, 3, 4, 5 (five censuses) and y = 52, 58, 63, 70, 77. x̄ = 3, ȳ = 64; the sum of products of deviations = (−2)(−12) + (−1)(−6) + 0 + (1)(6) + (2)(13) = 62; Σ(x − x̄)² = 10; so b = 6.2 and a = 64 − 18.6 = 45.4. That is, literacy rose by about 6.2 percentage points each census. In a spreadsheet the SLOPE and INTERCEPT functions give the same values.",
"The practical file and cyber security: include in the file the data table, the ordinary and semi-log trend graphs, the calculation of the moving average or trend line, and 150–200 words of interpretation describing the phases and their causes. Take population data from the official website of the Census of India. Instead of uploading your data or personal details to unknown online graph-making websites, use an offline spreadsheet or graph paper. The figures for India are published census values; the birth-rate and literacy examples are imaginary."
]]};
function tx(yr){ return 90 + (yr - 1901) * 4.8; }
G[12] = [
F('चित्र 1. भारत की जनसंख्या, 1901–2011 (साधारण मापक)|Figure 1. Population of India, 1901–2011 (arithmetic scale)', 660, 310, [
  axes(90, 30, 640, 250),
  p('M' + IN.map(function(q){ return tx(q[0]) + ' ' + (250 - q[1] * 1.7).toFixed(1); }).join(' L'), 'sk c1'),
  IN.map(function(q){ return c(tx(q[0]), 250 - q[1] * 1.7, 4, 'fl dk c1'); }).join(''),
  IN.filter(function(q, i){ return i % 2 === 0 || i === 11; }).map(function(q){ return x(tx(q[0]), 270, String(q[0]), 's'); }).join(''),
  yt(90, [40, 80, 120], function(z){ return 250 - z * 1.7; }),
  t(tx(1911), 190, 'p1', 's'), t(tx(1981) - 40, 120, 'p3', 'r s'),
  v(30, 140, 'ya', 's'), t(365, 298, 'xa', 's')
], {p1:'1921: हल्की कमी|1921: slight fall', p3:'1951–81: तीव्र वृद्धि|1951–81: rapid growth', ya:'जनसंख्या (करोड़)|Population (crore)', xa:'जनगणना वर्ष|Census year'},
  'स्रोत: भारत की जनगणना।|Source: Census of India.'),
F('चित्र 2. वही आँकड़े अर्ध-लघुगणकीय मापक पर|Figure 2. The same data on a semi-log scale', 660, 310, [
  axes(90, 30, 640, 250),
  p('M' + IN.map(function(q){ return tx(q[0]) + ' ' + (250 - (Math.log10(q[1]) - 1.3) * 250).toFixed(1); }).join(' L'), 'sk c7'),
  IN.map(function(q){ return c(tx(q[0]), 250 - (Math.log10(q[1]) - 1.3) * 250, 4, 'fl dk c7'); }).join(''),
  IN.filter(function(q, i){ return i % 2 === 0 || i === 11; }).map(function(q){ return x(tx(q[0]), 270, String(q[0]), 's'); }).join(''),
  yt(90, [25, 50, 100], function(z){ return 250 - (Math.log10(z) - 1.3) * 250; }),
  v(30, 140, 'ya', 's'), t(365, 298, 'xa', 's'), t(tx(1961), 130, 'n', 'r s')
], {ya:'जनसंख्या (करोड़, लघुगणकीय)|Population (crore, log)', xa:'जनगणना वर्ष|Census year', n:'ढाल = वृद्धि दर|Slope = growth rate'},
  'y-अक्ष पर 25 से 50 और 50 से 100 की दूरी बराबर है।|On the y-axis the distance from 25 to 50 equals that from 50 to 100.'),
F('चित्र 3. तीन-वर्षीय चल माध्य (काल्पनिक जन्म दर)|Figure 3. Three-year moving average (imaginary birth rate)', 660, 290, [
  axes(80, 30, 620, 240),
  p('M' + [30, 27, 29, 26, 27, 24, 25, 22].map(function(z, i){ return (110 + i * 70) + ' ' + (240 - (z - 18) * 15); }).join(' L'), 'k d'),
  [30, 27, 29, 26, 27, 24, 25, 22].map(function(z, i){ return c(110 + i * 70, 240 - (z - 18) * 15, 4, 'dt') + x(110 + i * 70, 260, String(i + 1), 's'); }).join(''),
  p('M' + [28.7, 27.3, 27.3, 25.7, 25.3, 23.7].map(function(z, i){ return (180 + i * 70) + ' ' + (240 - (z - 18) * 15).toFixed(1); }).join(' L'), 'sk c2'),
  yt(80, [20, 25, 30], function(z){ return 240 - (z - 18) * 15; }),
  t(350, 282, 'xa', 's'), v(30, 135, 'ya', 's'),
  l(420, 50, 450, 50, 'k d'), t(456, 55, 'k1', 'l s'), l(420, 74, 450, 74, 'sk c2'), t(456, 79, 'k2', 'l s')
], {xa:'वर्ष|Year', ya:'जन्म दर (प्रति हज़ार)|Birth rate (per 1000)', k1:'वार्षिक मान|Annual values', k2:'3-वर्षीय चल माध्य|3-year moving average'}),
F('चित्र 4. न्यूनतम वर्ग प्रवृत्ति रेखा (काल्पनिक साक्षरता)|Figure 4. Least-squares trend line (imaginary literacy)', 660, 290, [
  axes(80, 30, 620, 240),
  [52, 58, 63, 70, 77].map(function(z, i){ return c(160 + i * 100, 240 - (z - 40) * 5, 6, 'fl dk c3') + x(160 + i * 100, 230 - (z - 40) * 5 - 6, String(z), 's') + x(160 + i * 100, 260, String(i + 1), 's'); }).join(''),
  l(110, 240 - (45.4 + 6.2 * 0.5 - 40) * 5, 610, 240 - (45.4 + 6.2 * 5.5 - 40) * 5, 'sk c2'),
  yt(80, [40, 60, 80], function(z){ return 240 - (z - 40) * 5; }),
  r(110, 40, 230, 40, 'bx', 6), x(225, 66, 'y = 45.4 + 6.2 x', 'b'),
  t(350, 282, 'xa', 's'), v(30, 135, 'ya', 's')
], {xa:'जनगणना संकेत x|Census code x', ya:'साक्षरता (%)|Literacy (%)'},
  'हरे बिन्दु: वास्तविक मान; नारंगी रेखा: प्रवृत्ति रेखा।|Green dots: actual values; orange line: trend line.')
];

/* ---------- 14. लॉरेंज वक्र ---------- */
var LZ = [[0, 0], [30, 8], [55, 20], [75, 40], [90, 65], [100, 100]];
N[13] = {
hi:['लॉरेंज वक्र', [
"लॉरेंज वक्र किसी वस्तु के वितरण में असमानता या संकेन्द्रण दिखाने वाला आरेख है। अमेरिकी अर्थशास्त्री मैक्स ओ. लॉरेंज ने 1905 में आय और संपत्ति के असमान वितरण को दिखाने के लिए इसे प्रस्तुत किया था। भूगोल में इसका उपयोग यह दिखाने के लिए होता है कि जनसंख्या क्षेत्रफल पर कितनी असमान रूप से फैली है, या भूमि, उद्योग, नगरीय जनसंख्या और आय जैसी वस्तुएँ विभिन्न प्रशासनिक इकाइयों में कितनी केन्द्रित हैं। इसके साथ निकाला जाने वाला गिनी गुणांक असमानता को एक संख्या में व्यक्त करता है।",
"वक्र बनाने की विधि (चित्र 1): उदाहरण के लिए जनसंख्या और क्षेत्रफल का वितरण लें। (1) हर इकाई (ज़िला या विकासखंड) के क्षेत्रफल और जनसंख्या को कुल का प्रतिशत बनाएँ। (2) इकाइयों को घनत्व (जनसंख्या % ÷ क्षेत्रफल %) के बढ़ते क्रम में रखें। (3) दोनों के संचयी प्रतिशत निकालें। (4) एक वर्गाकार ग्राफ़ पर x-अक्ष पर संचयी क्षेत्रफल % और y-अक्ष पर संचयी जनसंख्या % (दोनों 0 से 100) रखें। (5) (0, 0) से (100, 100) तक विकर्ण खींचें—यह ‘पूर्ण समानता की रेखा’ है। (6) संचयी बिन्दुओं को (0, 0) से आरंभ करके जोड़ें; यही लॉरेंज वक्र है।",
"उदाहरण (काल्पनिक प्रदेश, 5 ज़िले): ज़िलों का क्षेत्रफल प्रतिशत 30, 25, 20, 15 और 10, तथा जनसंख्या प्रतिशत 8, 12, 20, 25 और 35 है। घनत्व अनुपात (जनसंख्या % ÷ क्षेत्रफल %) 0.27, 0.48, 1.0, 1.67 और 3.5 है, अतः ज़िले पहले से ही बढ़ते क्रम में हैं। संचयी क्षेत्रफल: 30, 55, 75, 90, 100; संचयी जनसंख्या: 8, 20, 40, 65, 100। इन बिन्दुओं को ग्राफ़ पर अंकित करें। वक्र समानता-रेखा से काफ़ी नीचे है: क्षेत्रफल के 55% भाग में केवल 20% जनसंख्या रहती है, जबकि शेष 45% क्षेत्रफल में 80% जनसंख्या है।",
"गिनी गुणांक (चित्र 2): समानता-रेखा और लॉरेंज वक्र के बीच के क्षेत्र (A) को समानता-रेखा के नीचे के कुल क्षेत्र (A + B) से भाग देने पर गिनी गुणांक G = A ÷ (A + B) मिलता है। इसका मान 0 (पूर्ण समानता) से 1 (पूर्ण असमानता) तक होता है। व्यवहार में समलंब (ट्रेपेज़ियम) सूत्र प्रयोग होता है: G = 1 − Σ (Xk − Xk−1)(Yk + Yk−1), जहाँ X और Y संचयी अनुपात (दशमलव में) हैं। उदाहरण में: 0.30 × 0.08 = 0.024; 0.25 × 0.28 = 0.070; 0.20 × 0.60 = 0.120; 0.15 × 1.05 = 0.1575; 0.10 × 1.65 = 0.165; योग = 0.5365, अतः G ≈ 1 − 0.54 = 0.46—मध्यम से अधिक असमानता।",
"तुलना (चित्र 3): दो प्रदेशों या दो वर्षों के लॉरेंज वक्र एक ही ग्राफ़ पर खींचकर तुलना की जाती है: जो वक्र समानता-रेखा से जितना दूर है, उसमें असमानता उतनी अधिक है। उदाहरण के लिए एक मैदानी राज्य में जनसंख्या अपेक्षाकृत समान रूप से फैली हो सकती है, जबकि उत्तराखंड जैसे पर्वतीय राज्य में जनसंख्या मैदानी और घाटी वाले ज़िलों में केन्द्रित है और उच्च पर्वतीय ज़िलों में बहुत विरल है, इसलिए उसका वक्र अधिक नीचे झुका होगा। समय के साथ नगरीकरण बढ़ने पर भी वक्र प्रायः समानता-रेखा से दूर होता जाता है।",
"अन्य उपयोग और सीमाएँ (चित्र 4): यही विधि भूमि-जोतों के आकार, आय, औद्योगिक रोज़गार या नगरीय जनसंख्या के संकेन्द्रण के लिए भी प्रयोग होती है—हर बार इकाइयों को ‘अनुपात’ के बढ़ते क्रम में रखना आवश्यक है। सीमाएँ: (1) परिणाम इस पर निर्भर करता है कि इकाइयाँ कितनी बड़ी हैं; छोटी इकाइयाँ (विकासखंड) प्रायः ज़िलों की तुलना में अधिक असमानता दिखाती हैं। (2) दो अलग आकार के वक्र एक ही गिनी मान दे सकते हैं, इसलिए गिनी के साथ वक्र भी देखें। (3) लॉरेंज वक्र यह नहीं बताता कि असमान इकाइयाँ मानचित्र पर कहाँ हैं; इसके लिए साथ में मानचित्र आवश्यक है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में आँकड़ों की सारणी, प्रतिशत, क्रमबद्धता, संचयी प्रतिशत, लॉरेंज वक्र, गिनी गुणांक की गणना और व्याख्या लगाएँ। आँकड़े जनगणना और राज्य की सांख्यिकी पुस्तिका जैसे आधिकारिक स्रोतों से लें। स्प्रेडशीट में गणना करते समय कोशिकाओं के सूत्र स्वयं लिखें और फ़ाइल का बैकअप रखें; अनजान ईमेल से आई स्प्रेडशीट में ‘मैक्रो सक्षम करें’ का संदेश आए तो उसे सक्षम न करें। इस नोट के ज़िलों के आँकड़े काल्पनिक हैं।"
]],
en:['Lorenz curve', [
"A Lorenz curve is a diagram that shows inequality or concentration in the distribution of something. The American economist Max O. Lorenz introduced it in 1905 to show the unequal distribution of income and wealth. In geography it is used to show how unevenly population is spread over area, or how concentrated land, industry, urban population or income are among administrative units. The Gini coefficient worked out with it expresses inequality as a single number.",
"How to draw the curve (Figure 1): take, for example, the distribution of population and area. (1) Turn the area and population of each unit (district or block) into percentages of the total. (2) Arrange the units in increasing order of density (population % ÷ area %). (3) Work out the cumulative percentages of both. (4) On a square graph put cumulative area % on the x-axis and cumulative population % on the y-axis (both 0 to 100). (5) Draw the diagonal from (0, 0) to (100, 100); this is the ‘line of perfect equality’. (6) Join the cumulative points starting from (0, 0); this is the Lorenz curve.",
"Example (imaginary region, 5 districts): the area percentages of the districts are 30, 25, 20, 15 and 10, and the population percentages 8, 12, 20, 25 and 35. The density ratios (population % ÷ area %) are 0.27, 0.48, 1.0, 1.67 and 3.5, so the districts are already in increasing order. Cumulative area: 30, 55, 75, 90, 100; cumulative population: 8, 20, 40, 65, 100. Plot these points on the graph. The curve lies well below the equality line: 55% of the area holds only 20% of the population, while the remaining 45% of the area holds 80%.",
"The Gini coefficient (Figure 2): dividing the area between the equality line and the Lorenz curve (A) by the total area under the equality line (A + B) gives the Gini coefficient G = A ÷ (A + B). Its value runs from 0 (perfect equality) to 1 (perfect inequality). In practice the trapezium formula is used: G = 1 − Σ (Xk − Xk−1)(Yk + Yk−1), where X and Y are cumulative proportions (as decimals). In the example: 0.30 × 0.08 = 0.024; 0.25 × 0.28 = 0.070; 0.20 × 0.60 = 0.120; 0.15 × 1.05 = 0.1575; 0.10 × 1.65 = 0.165; sum = 0.5365, so G ≈ 1 − 0.54 = 0.46, a moderate-to-high inequality.",
"Comparison (Figure 3): Lorenz curves for two regions or two years are drawn on the same graph to compare them: the farther a curve lies from the equality line, the greater the inequality. For example, population may be spread fairly evenly in a plains state, while in a hill state such as Uttarakhand it is concentrated in the plains and valley districts and very sparse in the high mountain districts, so its curve would sag lower. As urbanisation grows over time, the curve also usually moves away from the equality line.",
"Other uses and limits (Figure 4): the same method is used for the size of landholdings, income, industrial employment or the concentration of urban population; each time the units must be arranged in increasing order of the ‘ratio’. Limits: (1) the result depends on how big the units are; small units (blocks) usually show more inequality than districts. (2) Two curves of different shapes can give the same Gini value, so look at the curve along with the Gini. (3) A Lorenz curve does not show where the unequal units lie on the map; a map is needed alongside for that.",
"The practical file and cyber security: include in the file the data table, percentages, ordering, cumulative percentages, the Lorenz curve, the calculation of the Gini coefficient and the interpretation. Take data from official sources such as the census and the state statistical handbook. When calculating in a spreadsheet, write the cell formulas yourself and keep a backup of the file; if a spreadsheet from an unknown email asks you to ‘enable macros’, do not enable them. The district data in this note are imaginary."
]]};
function zx(q){ return 80 + q * 2.2; }
function zy(q){ return 250 - q * 2.2; }
G[13] = [
F('चित्र 1. लॉरेंज वक्र: जनसंख्या एवं क्षेत्रफल (काल्पनिक)|Figure 1. Lorenz curve: population and area (imaginary)', 660, 300, [
  r(zx(0), zy(100), 220, 220, 'bx'), l(zx(0), zy(0), zx(100), zy(100), 'k d'),
  p('M' + LZ.map(function(q){ return zx(q[0]) + ' ' + zy(q[1]); }).join(' L'), 'sk c2'),
  LZ.slice(1, 5).map(function(q){ return c(zx(q[0]), zy(q[1]), 5, 'fl dk c2') + x(zx(q[0]) + 6, zy(q[1]) + 16, '(' + q[0] + ', ' + q[1] + ')', 'l s'); }).join(''),
  [0, 50, 100].map(function(z){ return x(zx(z), 270, String(z), 's') + x(zx(0) - 8, zy(z) + 5, String(z), 'r s'); }).join(''),
  t(zx(50), 292, 'xa', 's'), v(30, 140, 'ya', 's'),
  t(340, 60, 'k1', 'l s'), t(340, 86, 'k2', 'l s'), l(320, 55, 336, 55, 'k d'), l(320, 81, 336, 81, 'sk c2'),
  t(340, 140, 'n1', 'l s'), t(340, 164, 'n2', 'l s')
], {xa:'संचयी क्षेत्रफल (%)|Cumulative area (%)', ya:'संचयी जनसंख्या (%)|Cumulative population (%)',
  k1:'पूर्ण समानता की रेखा|Line of perfect equality', k2:'लॉरेंज वक्र|Lorenz curve',
  n1:'55% क्षेत्र में केवल 20% जनसंख्या|Only 20% of people on 55% of area', n2:'शेष 45% क्षेत्र में 80% जनसंख्या|80% of people on the other 45%'}),
F('चित्र 2. गिनी गुणांक: क्षेत्र A और B|Figure 2. Gini coefficient: areas A and B', 660, 300, [
  p('M' + zx(0) + ' ' + zy(0) + ' L' + zx(100) + ' ' + zy(100) + ' L' + LZ.slice().reverse().map(function(q){ return zx(q[0]) + ' ' + zy(q[1]); }).join(' L') + ' Z', 'fl lt c8'),
  p('M' + LZ.map(function(q){ return zx(q[0]) + ' ' + zy(q[1]); }).join(' L') + ' L' + zx(100) + ' ' + zy(0) + ' Z', 'fl lt c1'),
  r(zx(0), zy(100), 220, 220, 'k'),
  x(zx(48), zy(35), 'A', 'h'), x(zx(80), zy(18), 'B', 'h'),
  r(340, 50, 290, 140, 'bx', 6), x(485, 80, 'G = A ÷ (A + B)', 'b'), x(485, 112, 'G = 1 − Σ ΔX (Yk + Yk−1)', 's'), x(485, 142, 'G ≈ 1 − 0.5365 ≈ 0.46', 'b'),
  t(485, 172, 'r', 's')
], {r:'0 = पूर्ण समानता, 1 = पूर्ण असमानता|0 = perfect equality, 1 = perfect inequality'}),
F('चित्र 3. दो प्रदेशों की तुलना (सांकेतिक)|Figure 3. Comparing two regions (schematic)', 660, 300, [
  r(zx(0), zy(100), 220, 220, 'bx'), l(zx(0), zy(0), zx(100), zy(100), 'k d'),
  p('M' + zx(0) + ' ' + zy(0) + ' C' + zx(40) + ' ' + zy(22) + ' ' + zx(75) + ' ' + zy(55) + ' ' + zx(100) + ' ' + zy(100), 'sk c3'),
  p('M' + zx(0) + ' ' + zy(0) + ' C' + zx(60) + ' ' + zy(6) + ' ' + zx(90) + ' ' + zy(25) + ' ' + zx(100) + ' ' + zy(100), 'sk c7'),
  l(320, 80, 350, 80, 'sk c3'), t(356, 85, 'k1', 'l s'), l(320, 110, 350, 110, 'sk c7'), t(356, 115, 'k2', 'l s'),
  t(320, 170, 'n', 'l s'), t(zx(50), 292, 'xa', 's')
], {k1:'प्रदेश X: कम असमानता|Region X: less inequality', k2:'प्रदेश Y: अधिक असमानता|Region Y: more inequality',
  n:'समानता-रेखा से दूरी = असमानता|Distance from equality line = inequality', xa:'संचयी क्षेत्रफल (%)|Cumulative area (%)'}),
F('चित्र 4. लॉरेंज वक्र बनाने के चरण|Figure 4. Steps in drawing a Lorenz curve', 660, 230, [
  box(8, 20, 150, 62, 'fl lt c4', 's1', 's1b'), box(175, 20, 150, 62, 'fl lt c4', 's2', 's2b'),
  box(342, 20, 150, 62, 'fl lt c1', 's3', 's3b'), box(509, 20, 143, 62, 'fl lt c1', 's4', 's4b'),
  a(158, 51, 173, 51), a(325, 51, 340, 51), a(492, 51, 507, 51),
  p('M580 82 L580 112 L250 112 L250 132', 'ar'), p('M580 112 L470 112 L470 132', 'ar'),
  box(150, 134, 200, 62, 'fl lt c3', 's5', 's5b'), box(370, 134, 200, 62, 'fl lt c2', 's6', 's6b')
], {s1:'1. प्रतिशत|1. Percentages', s1b:'क्षेत्रफल, जनसंख्या|area, population', s2:'2. क्रम|2. Order', s2b:'अनुपात बढ़ते क्रम में|by rising ratio',
  s3:'3. संचयी %|3. Cumulative %', s3b:'दोनों का|of both', s4:'4. ग्राफ़|4. Graph', s4b:'विकर्ण + बिन्दु|diagonal + points',
  s5:'5. गिनी|5. Gini', s5b:'समलंब सूत्र|trapezium formula', s6:'6. व्याख्या|6. Interpret', s6b:'मानचित्र के साथ|with a map'})
];

/* ---------- 15. घनत्व मानचित्र ---------- */
var UK = [['हरिद्वार|Haridwar', 817], ['ऊधम सिंह नगर|Udham Singh Nagar', 648], ['देहरादून|Dehradun', 549], ['नैनीताल|Nainital', 225], ['अल्मोड़ा|Almora', 198],
  ['टिहरी गढ़वाल|Tehri Garhwal', 170], ['चम्पावत|Champawat', 147], ['पौड़ी गढ़वाल|Pauri Garhwal', 129], ['रुद्रप्रयाग|Rudraprayag', 119], ['बागेश्वर|Bageshwar', 116],
  ['पिथौरागढ़|Pithoragarh', 69], ['चमोली|Chamoli', 49], ['उत्तरकाशी|Uttarkashi', 41]];
N[14] = {
hi:['जनसंख्या घनत्व मानचित्र', [
"जनसंख्या घनत्व मानचित्र यह दिखाता है कि किसी प्रदेश के विभिन्न भागों में प्रति वर्ग किलोमीटर कितने लोग रहते हैं। यह जनसंख्या भूगोल का सबसे मूल विषयक मानचित्र है, क्योंकि घनत्व का वितरण उच्चावच, जलवायु, जल की उपलब्धता, मृदा, कृषि, उद्योग, परिवहन और नगरीकरण—सभी के संयुक्त प्रभाव को दर्शाता है। घनत्व मानचित्र मुख्यतः तीन विधियों से बनते हैं: वर्णमात्री (कोरोप्लेथ), बिन्दु और सममान रेखा (आइसोप्लेथ)। इस प्रैक्टिकल में उत्तराखंड के ज़िलों के आँकड़ों से घनत्व मानचित्र बनाने की विधि समझाई गई है।",
"चरण (चित्र 1): (1) अध्ययन क्षेत्र और इकाई तय करें—राज्य के लिए ज़िले, ज़िले के लिए विकासखंड या तहसील। (2) हर इकाई की जनसंख्या और क्षेत्रफल जनगणना से लें और घनत्व = जनसंख्या ÷ क्षेत्रफल निकालें। (3) घनत्वों को बढ़ते क्रम में रखकर परिसर देखें और 4–5 वर्ग बनाएँ। (4) विधि चुनें और मानचित्र बनाएँ। (5) शीर्षक, सूचक, मापक, उत्तर दिशा और स्रोत जोड़ें। (6) व्याख्या लिखें।",
"उदाहरण—उत्तराखंड के ज़िलों का घनत्व, 2011 (व्यक्ति प्रति वर्ग किमी, जनगणना) (चित्र 2): हरिद्वार 817, ऊधम सिंह नगर 648, देहरादून 549, नैनीताल 225, अल्मोड़ा 198, टिहरी गढ़वाल 170, चम्पावत 147, पौड़ी गढ़वाल 129, रुद्रप्रयाग 119, बागेश्वर 116, पिथौरागढ़ 69, चमोली 49 और उत्तरकाशी 41; राज्य का औसत 189। परिसर 41 से 817 है, यानी लगभग बीस गुना का अंतर। इतने विषम वितरण में समान अंतराल के वर्ग ठीक नहीं रहते, क्योंकि अधिकांश ज़िले एक ही निचले वर्ग में चले जाएँगे; इसलिए यहाँ असमान पर अर्थपूर्ण वर्ग लेना बेहतर है: 100 से कम, 100–200, 200–500 और 500 से अधिक।",
"वर्गों के अनुसार ज़िले: 100 से कम—उत्तरकाशी, चमोली, पिथौरागढ़ (उच्च हिमालयी, सीमांत ज़िले); 100–200—बागेश्वर, रुद्रप्रयाग, पौड़ी, चम्पावत, टिहरी, अल्मोड़ा (मध्य हिमालयी पर्वतीय ज़िले); 200–500—नैनीताल (पर्वत और भाबर दोनों भाग); 500 से अधिक—देहरादून, ऊधम सिंह नगर, हरिद्वार (दून घाटी, तराई और गंगा के मैदान)। वर्णमात्री मानचित्र में इन वर्गों को हल्के से गहरे रंग की छायाओं में भरें। मानचित्र स्पष्ट दिखाएगा कि घनत्व दक्षिण के मैदानी भाग से उत्तर के उच्च हिमालय की ओर तेज़ी से घटता है।",
"सममान रेखा विधि (चित्र 3): घनत्व को एक सतत सतह मानकर समान घनत्व वाले स्थानों को रेखाओं से जोड़ा जाता है। हर इकाई का घनत्व उसके केन्द्र-बिन्दु पर लिखा जाता है; फिर दो पड़ोसी बिन्दुओं के बीच रेखीय अंतर्वेशन से यह निकाला जाता है कि कोई विशेष मान (जैसे 200) कहाँ पड़ेगा। उदाहरण: यदि बिन्दु P पर 120 और Q पर 520 है, और PQ की दूरी 4 सेमी है, तो 200 की रेखा P से (200 − 120) ÷ (520 − 120) × 4 = 0.8 सेमी पर पड़ेगी। यह विधि घनत्व के क्रमिक परिवर्तन को अच्छे से दिखाती है, पर प्रशासनिक सीमाओं पर अचानक परिवर्तन को छिपा देती है।",
"बिन्दु विधि और तुलना (चित्र 4): बिन्दु विधि में हर बिन्दु एक निश्चित संख्या (जैसे 5,000 व्यक्ति) दिखाता है और बिन्दुओं को बस्तियों के वास्तविक स्थान पर रखा जाता है। इससे इकाई के भीतर का वितरण भी दिखता है—जैसे किसी पर्वतीय ज़िले में लोग घाटियों में केन्द्रित हैं और ऊँचे ढाल लगभग खाली हैं—जो वर्णमात्री मानचित्र में नहीं दिखता। व्याख्या में घनत्व के प्रतिरूप को भौतिक कारकों (ऊँचाई, ढाल, हिमाच्छादन, वन) और मानवीय कारकों (मैदान में कृषि, उद्योग, नगर, सड़कें, पर्वतीय क्षेत्रों से प्रवास) से जोड़ें।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में घनत्व की सारणी, वर्गों का निर्धारण, कम से कम एक वर्णमात्री और एक सममान रेखा या बिन्दु मानचित्र, तथा व्याख्या लगाएँ। आँकड़े भारत की जनगणना की आधिकारिक वेबसाइट से और सीमा-फ़ाइलें भुवन या भारतीय सर्वेक्षण विभाग जैसे आधिकारिक स्रोतों से लें; अनजान वेबसाइटों की सीमा-फ़ाइलों में गलत सीमाएँ या हानिकारक फ़ाइलें हो सकती हैं। राज्य और देश की सीमाएँ भारतीय सर्वेक्षण विभाग के अनुसार ही दिखाएँ। इस नोट में उत्तराखंड के घनत्व जनगणना 2011 के प्रकाशित मान हैं; चित्र 3 और 4 सांकेतिक हैं।"
]],
en:['Population density map', [
"A population density map shows how many people live per square kilometre in different parts of a region. It is the most basic thematic map of population geography, because the distribution of density reflects the combined effect of relief, climate, water availability, soils, agriculture, industry, transport and urbanisation. Density maps are mainly made by three methods: choropleth, dot and isopleth. This practical explains how to make a density map from district data for Uttarakhand.",
"Steps (Figure 1): (1) fix the study area and the unit: districts for a state, blocks or tehsils for a district. (2) Take the population and area of each unit from the census and work out density = population ÷ area. (3) Arrange the densities in increasing order, look at the range, and form 4–5 classes. (4) Choose a method and draw the map. (5) Add the title, key, scale, north arrow and source. (6) Write the interpretation.",
"Example, density of Uttarakhand's districts, 2011 (persons per sq km, census) (Figure 2): Haridwar 817, Udham Singh Nagar 648, Dehradun 549, Nainital 225, Almora 198, Tehri Garhwal 170, Champawat 147, Pauri Garhwal 129, Rudraprayag 119, Bageshwar 116, Pithoragarh 69, Chamoli 49 and Uttarkashi 41; the state average is 189. The range is 41 to 817, a difference of about twenty times. In such a skewed distribution equal-interval classes do not work well, because most districts would fall into the one lowest class; so it is better here to take unequal but meaningful classes: below 100, 100–200, 200–500, and above 500.",
"Districts by class: below 100: Uttarkashi, Chamoli, Pithoragarh (high Himalayan border districts); 100–200: Bageshwar, Rudraprayag, Pauri, Champawat, Tehri, Almora (middle Himalayan hill districts); 200–500: Nainital (both hill and Bhabar parts); above 500: Dehradun, Udham Singh Nagar, Haridwar (the Doon valley, the Tarai and the Ganga plains). In a choropleth map fill these classes with shades from light to dark. The map will show clearly that density falls sharply from the plains in the south towards the high Himalaya in the north.",
"The isopleth method (Figure 3): density is treated as a continuous surface and places of equal density are joined by lines. The density of each unit is written at its centre point; then linear interpolation between two neighbouring points shows where a given value (such as 200) will fall. Example: if point P has 120 and Q has 520, and PQ is 4 cm long, the 200 line falls (200 − 120) ÷ (520 − 120) × 4 = 0.8 cm from P. This method shows gradual change in density well, but hides sudden changes at administrative boundaries.",
"The dot method and comparison (Figure 4): in the dot method each dot shows a fixed number (such as 5,000 people), and dots are placed at the actual location of settlements. This also shows the distribution inside a unit (for example, in a hill district people are concentrated in the valleys while the high slopes are nearly empty), which a choropleth map does not show. In the interpretation, link the density pattern to physical factors (height, slope, snow cover, forest) and human factors (farming, industry, towns and roads in the plains; migration from the hills).",
"The practical file and cyber security: include in the file the density table, the choice of classes, at least one choropleth map and one isopleth or dot map, and the interpretation. Take data from the official website of the Census of India and boundary files from official sources such as Bhuvan or the Survey of India; boundary files from unknown websites may contain wrong boundaries or harmful files. Show state and national boundaries only as given by the Survey of India. In this note the densities of Uttarakhand are published Census 2011 values; Figures 3 and 4 are schematic."
]]};
G[14] = [
F('चित्र 1. घनत्व मानचित्र बनाने के चरण|Figure 1. Steps in making a density map', 660, 220, [
  box(8, 20, 200, 62, 'fl lt c4', 's1', 's1b'), box(230, 20, 200, 62, 'fl lt c4', 's2', 's2b'), box(452, 20, 200, 62, 'fl lt c1', 's3', 's3b'),
  a(208, 51, 228, 51), a(430, 51, 450, 51),
  p('M552 82 L552 110 L108 110 L108 134', 'ar'),
  box(8, 136, 200, 62, 'fl lt c3', 's4', 's4b'), box(230, 136, 200, 62, 'fl lt c6', 's5', 's5b'), box(452, 136, 200, 62, 'fl lt c2', 's6', 's6b'),
  a(208, 167, 228, 167), a(430, 167, 450, 167)
], {s1:'1. इकाई|1. Unit', s1b:'ज़िला / विकासखंड|district / block', s2:'2. घनत्व|2. Density', s2b:'जनसंख्या ÷ क्षेत्रफल|population ÷ area', s3:'3. वर्ग|3. Classes', s3b:'4–5, परिसर देखकर|4–5, after the range',
  s4:'4. विधि|4. Method', s4b:'वर्णमात्री / बिन्दु / सममान|choropleth / dot / isopleth', s5:'5. अंग|5. Map parts', s5b:'शीर्षक, सूचक, मापक|title, key, scale', s6:'6. व्याख्या|6. Interpret', s6b:'कारणों सहित|with causes'}),
F('चित्र 2. उत्तराखंड: ज़िलों का जनसंख्या घनत्व, 2011|Figure 2. Uttarakhand: population density of districts, 2011', 660, 470, [
  UK.map(function(q, i){ var y = 20 + i * 32, w = q[1] * 0.5, cl = q[1] > 500 ? 'fl dk c2' : q[1] > 200 ? 'fl c2' : q[1] >= 100 ? 'fl lt c2' : 'bx';
    return t(200, y + 18, 'd' + i, 'r s') + r(210, y, w, 22, cl) + x(216 + w, y + 17, String(q[1]), 'l s b'); }).join(''),
  l(210, 14, 210, 440, 'k'), l(210 + 189 * 0.5, 14, 210 + 189 * 0.5, 440, 'k d'), t(210 + 189 * 0.5 + 6, 448, 'avg', 'l s'),
  [['bx', '< 100'], ['fl lt c2', '100–200'], ['fl c2', '200–500'], ['fl dk c2', '> 500']].map(function(q, i){ return r(470 + (i % 2) * 90, 330 + Math.floor(i / 2) * 30, 22, 16, q[0]) + x(498 + (i % 2) * 90, 343 + Math.floor(i / 2) * 30, q[1], 'l s'); }).join('')
], (function(){ var L = {avg:'राज्य औसत 189|State average 189'}; UK.forEach(function(q, i){ L['d' + i] = q[0]; }); return L; })(),
  'स्रोत: भारत की जनगणना 2011 (व्यक्ति/वर्ग किमी)। रंग वर्णमात्री वर्गों को दर्शाते हैं।|Source: Census of India 2011 (persons/sq km). Colours show the choropleth classes.'),
F('चित्र 3. सममान रेखा के लिए अंतर्वेशन (सांकेतिक)|Figure 3. Interpolation for isopleths (schematic)', 660, 300, [
  [[80, 60, 40], [240, 50, 120], [420, 70, 520], [580, 60, 820], [120, 200, 90], [300, 190, 200], [480, 210, 650]].map(function(q){ return c(q[0], q[1], 5, 'dt') + x(q[0], q[1] - 10, String(q[2]), 's b'); }).join(''),
  l(240, 50, 420, 70, 't d'),
  p('M260 20 C270 80 290 150 300 190 C305 230 300 260 295 280', 'sk c2'), x(268, 22, '200', 'l s b'),
  p('M140 20 C150 80 150 140 130 200 C120 240 120 260 118 280', 'sk c1'), x(146, 22, '100', 'l s b'),
  p('M470 20 C470 90 460 150 455 200 C452 240 452 260 452 280', 'sk c7'), x(478, 22, '500', 'l s b'),
  r(30, 236, 600, 56, 'bx', 6), x(330, 258, '120 → 520,  PQ = 4 cm:  (200 − 120) ÷ (520 − 120) × 4 = 0.8 cm', 's b'), t(330, 282, 'n', 's')
], {n:'200 की रेखा P (120) से 0.8 सेमी पर|The 200 line is 0.8 cm from P (120)'}),
F('चित्र 4. वर्णमात्री और बिन्दु मानचित्र की तुलना (सांकेतिक)|Figure 4. Choropleth and dot map compared (schematic)', 660, 290, [
  r(20, 30, 290, 200, 'fl lt c2'), r(20, 30, 290, 200, 'k'),
  r(350, 30, 290, 200, 'bx'),
  p('M370 220 C420 170 470 150 520 120 C560 95 600 70 630 40', 't'), p('M380 225 C430 180 480 160 525 132', 't'),
  [[400, 200], [410, 195], [420, 188], [430, 182], [445, 175], [460, 168], [470, 162], [485, 155], [500, 145], [512, 138], [395, 210], [425, 196], [455, 178], [540, 118], [565, 100]].map(function(q){ return c(q[0], q[1], 3.5, 'dt'); }).join(''),
  x(165, 135, '150', 'h'), t(165, 160, 'one', 's'),
  t(165, 254, 'a', 'b'), t(495, 254, 'b', 'b'), t(165, 278, 'a2', 's'), t(495, 278, 'b2', 's'), t(560, 60, 'hi', 's')
], {one:'पूरे ज़िले का एक मान|one value for the whole district', a:'वर्णमात्री|Choropleth', b:'बिन्दु|Dot',
  a2:'इकाई के भीतर अंतर छिपता है|hides variation inside the unit', b2:'घाटी में लोग, ढाल खाली|people in the valley, slopes empty', hi:'ऊँचे ढाल|high slopes'},
  'एक ही पर्वतीय ज़िला दोनों विधियों से। 1 बिन्दु = 5,000 व्यक्ति (सांकेतिक)।|The same hill district by both methods. 1 dot = 5,000 people (schematic).')
];

/* मौखिकी (वाइवा) के संभावित प्रश्न */
N[10].hi[1].push("मौखिकी के संभावित प्रश्न: (1) अंकगणितीय और कायिक घनत्व में क्या अंतर है, और पर्वतीय राज्य के लिए कौन-सा अधिक उपयोगी है? (2) दशकीय वृद्धि दर का सूत्र लिखिए। (3) दुगुना होने का समय ‘70 के नियम’ से कैसे निकालते हैं? (4) अंकगणितीय और ज्यामितीय प्रक्षेपण में कौन-सा अधिक मान देता है और क्यों? (5) प्रक्षेपण और भविष्यवाणी में क्या अंतर है? (6) 1921 को भारत की जनसंख्या में ‘महान विभाजक वर्ष’ क्यों कहा जाता है?");
N[10].en[1].push("Possible viva questions: (1) how does arithmetic density differ from physiological density, and which is more useful for a hill state? (2) Write the formula for the decadal growth rate. (3) How is doubling time found with the ‘rule of 70’? (4) Which gives the higher value, arithmetic or geometric projection, and why? (5) How does a projection differ from a prediction? (6) Why is 1921 called the ‘year of the great divide’ in India's population?");
N[11].hi[1].push("मौखिकी के संभावित प्रश्न: (1) पिरामिड में प्रतिशत क्यों लेते हैं, निरपेक्ष संख्या क्यों नहीं? (2) विस्तारशील और संकुचनशील पिरामिड में अंतर बताइए। (3) निर्भरता अनुपात का सूत्र लिखिए। (4) पर्वतीय गाँवों के पिरामिड में युवा पुरुषों की कमी क्यों दिखती है? (5) ‘अंक वरीयता’ क्या है?");
N[11].en[1].push("Possible viva questions: (1) why are percentages used in a pyramid rather than absolute numbers? (2) Distinguish expansive and constrictive pyramids. (3) Write the formula for the dependency ratio. (4) Why do pyramids of hill villages show a shortage of young men? (5) What is ‘digit preference’?");
N[12].hi[1].push("मौखिकी के संभावित प्रश्न: (1) अर्ध-लघुगणकीय ग्राफ़ का लाभ क्या है? (2) चल माध्य क्यों लिया जाता है? (3) न्यूनतम वर्ग रेखा में b का क्या अर्थ है? (4) y-अक्ष शून्य से आरंभ न हो तो क्या दिखाना चाहिए?");
N[12].en[1].push("Possible viva questions: (1) what is the advantage of a semi-log graph? (2) Why is a moving average taken? (3) What does b mean in a least-squares line? (4) What should be shown if the y-axis does not start at zero?");
N[13].hi[1].push("मौखिकी के संभावित प्रश्न: (1) पूर्ण समानता की रेखा क्या है? (2) इकाइयों को किस क्रम में रखते हैं और क्यों? (3) गिनी गुणांक 0 और 1 का क्या अर्थ है? (4) लॉरेंज वक्र की दो सीमाएँ बताइए।");
N[13].en[1].push("Possible viva questions: (1) what is the line of perfect equality? (2) In what order are the units arranged, and why? (3) What do Gini values of 0 and 1 mean? (4) State two limits of the Lorenz curve.");
N[14].hi[1].push("मौखिकी के संभावित प्रश्न: (1) उत्तराखंड में सबसे अधिक और सबसे कम घनत्व वाले ज़िले कौन-से हैं और क्यों? (2) विषम वितरण में समान अंतराल के वर्ग क्यों उपयुक्त नहीं होते? (3) सममान रेखा के लिए अंतर्वेशन कैसे करते हैं? (4) बिन्दु विधि वर्णमात्री विधि से किस प्रकार बेहतर है? (5) घनत्व के प्रतिरूप में प्रवास की क्या भूमिका है? उत्तर देते समय अपने मानचित्र की ओर संकेत करें और आँकड़ों का स्रोत अवश्य बताएँ।");
N[14].en[1].push("Possible viva questions: (1) which districts of Uttarakhand have the highest and lowest density, and why? (2) Why are equal-interval classes unsuitable for a skewed distribution? (3) How is interpolation done for isopleths? (4) In what way is the dot method better than the choropleth method? (5) What role does migration play in the density pattern? When answering, point to your own map and always state the source of the data.");
N[14].hi[1].push("सावधानी: वर्णमात्री मानचित्र में घनत्व ही भरें, कुल जनसंख्या नहीं; और सूचक में वर्गों की सीमाएँ एक-दूसरे पर चढ़ें नहीं (जैसे 100–200 और 201–500)।");
N[14].en[1].push("Caution: fill a choropleth map with density, not total population; and in the key make sure class limits do not overlap (for example 100–200 and 201–500).");
})(window.BHUGOL = window.BHUGOL || {});
