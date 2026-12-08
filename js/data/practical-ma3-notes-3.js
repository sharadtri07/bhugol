/* भूगोल अध्ययन — MA सेमेस्टर III प्रायोगिक: टॉपिक 7–10 के नोट्स और चित्र
 * (नगरीय आँकड़ा विश्लेषण: कोटि-आकार वितरण, जनसंख्या घनत्व प्रवणता, केन्द्रीयता के माप, कार्यात्मक वर्गीकरण)।
 * BHUGOL.PRACTICAL.ma3.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…]।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK), practical-ma3.js and practical-ma3-notes-2.js. */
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
function hex(cx, cy, R, cls){ var s = ''; for (var i = 0; i < 6; i++){ var an = Math.PI / 3 * i; s += (i ? 'L' : 'M') + (cx + R * Math.cos(an)).toFixed(1) + ' ' + (cy + R * Math.sin(an)).toFixed(1); } return p(s + 'Z', cls); }

/* ---------- 7. कोटि-आकार वितरण ---------- */
var TP = [1200000, 450000, 380000, 260000, 230000, 190000];
N[6] = {
hi:['नगरों का कोटि-आकार वितरण (ज़िफ एवं बेरी–गैरिसन)', [
"किसी देश या प्रदेश के नगरों को जनसंख्या के घटते क्रम में रखने पर सबसे बड़े नगर को कोटि (रैंक) 1, दूसरे को कोटि 2, इसी प्रकार आगे की कोटियाँ मिलती हैं। कोटि-आकार नियम यह बताता है कि किसी नगर की जनसंख्या और उसकी कोटि के बीच एक नियमित संबंध होता है। जर्मन भूगोलवेत्ता फ़ेलिक्स ऑरबाख ने 1913 में इस नियमितता की ओर ध्यान दिलाया, और अमेरिकी भाषाविद जॉर्ज किंग्सले ज़िफ ने 1949 में इसे ‘न्यूनतम प्रयास के सिद्धांत’ से जोड़कर लोकप्रिय बनाया। यह प्रैक्टिकल नगरीय तंत्र के संतुलन या असंतुलन को मापने की एक सरल विधि सिखाता है।",
"ज़िफ का नियम: Pr = P1 ÷ r, जहाँ Pr कोटि r वाले नगर की जनसंख्या और P1 सबसे बड़े नगर की जनसंख्या है। अर्थात दूसरा नगर पहले का आधा, तीसरा एक-तिहाई और दसवाँ दसवाँ भाग होना चाहिए। इसका सामान्य रूप है Pr = P1 ÷ r^q, जहाँ q घातांक है। दोनों ओर लघुगणक लेने पर log Pr = log P1 − q × log r, यानी लघुगणकीय (log-log) ग्राफ़ पर बिन्दु एक सीधी रेखा पर आते हैं जिसका ढाल −q है। q = 1 आदर्श कोटि-आकार स्थिति है; q > 1 का अर्थ है बड़े नगरों का प्रभुत्व, और q < 1 का अर्थ है नगरों का आकार अपेक्षाकृत समान।",
"बेरी और गैरिसन का योगदान: अमेरिकी भूगोलवेत्ता ब्रायन बेरी और विलियम गैरिसन ने 1958 में कोटि-आकार संबंध की विभिन्न व्याख्याओं की समीक्षा की और दिखाया कि यह नियमितता अनेक छोटे-छोटे यादृच्छिक कारकों के संयुक्त प्रभाव से भी उत्पन्न हो सकती है। उन्होंने सामान्यीकृत रूप Pr = P1 ÷ r^q को वास्तविक आँकड़ों पर लागू करने और q को प्रतीपगमन (रिग्रेशन) से निकालने की विधि पर बल दिया। बाद में बेरी (1961) ने अनेक देशों के आँकड़ों से तीन प्रकार के वितरण पहचाने: कोटि-आकार (लघुगणकीय-सामान्य), प्रमुख नगरीय (प्राइमेट) और मध्यवर्ती (चित्र 3)।",
"उदाहरण (काल्पनिक प्रदेश): छह नगरों की जनसंख्या है—12,00,000; 4,50,000; 3,80,000; 2,60,000; 2,30,000 और 1,90,000। ज़िफ के अनुसार अपेक्षित जनसंख्या होगी: 12,00,000; 6,00,000; 4,00,000; 3,00,000; 2,40,000 और 2,00,000 (चित्र 1)। दूसरा नगर अपेक्षा से काफ़ी छोटा है। प्रमुखता सूचकांक (प्राइमेसी इंडेक्स) = P1 ÷ P2 = 12,00,000 ÷ 4,50,000 ≈ 2.7; मार्क जेफ़र्सन (1939) के प्रमुख नगर के विचार के अनुसार यह मान 2 से अधिक होने पर सबसे बड़ा नगर ‘प्रमुख नगर’ माना जाता है। फिर भी सभी छह बिन्दुओं पर लघुगणकीय प्रतीपगमन से q ≈ 0.99 आता है, अतः शेष तंत्र लगभग कोटि-आकार नियम के अनुरूप है।",
"q निकालने की विधि: हर नगर के लिए X = log r और Y = log P लिखें। फिर ढाल b = Σ(X − X̄)(Y − Ȳ) ÷ Σ(X − X̄)² निकालें; q = −b। स्प्रेडशीट में यह कार्य SLOPE फ़ंक्शन से आसानी से होता है। ग्राफ़ बनाते समय दोनों अक्षों पर लघुगणकीय मापक रखें या लघुगणक के मान सामान्य ग्राफ़ पेपर पर अंकित करें। साधारण अंकगणितीय ग्राफ़ पर (चित्र 2) वक्र तेज़ी से गिरता है और छोटे नगरों का अंतर स्पष्ट नहीं दिखता, जबकि लघुगणकीय ग्राफ़ पर विचलन साफ़ दिखाई देता है।",
"व्याख्या: प्रमुख नगरीय वितरण प्रायः छोटे, कम विकसित या औपनिवेशिक इतिहास वाले देशों में मिलता है, जहाँ राजधानी या मुख्य बंदरगाह में ही प्रशासन, व्यापार और उद्योग केन्द्रित हो जाते हैं। कोटि-आकार वितरण बड़े, लंबे नगरीय इतिहास वाले और आर्थिक रूप से एकीकृत देशों में अधिक मिलता है। भारत के राष्ट्रीय स्तर पर कई बड़े महानगर होने से प्रमुखता कम है, पर कुछ राज्यों में राजधानी या एक बड़ा नगर अन्य नगरों से बहुत आगे है। व्याख्या में यह भी लिखें कि नगर की परिभाषा (नगरीय समूह या केवल नगर निगम) बदलने पर परिणाम बदल सकता है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में अध्ययन क्षेत्र, नगरों की सूची, अपेक्षित और वास्तविक जनसंख्या की सारणी, अंकगणितीय तथा लघुगणकीय ग्राफ़, q और प्रमुखता सूचकांक की गणना और व्याख्या लगाएँ। जनसंख्या के आँकड़े केवल भारत की जनगणना की आधिकारिक वेबसाइट से लें; अनजान वेबसाइटों पर मिली ‘तैयार सूची’ में त्रुटियाँ और हानिकारक लिंक हो सकते हैं। डाउनलोड की गई फ़ाइल खोलने से पहले उसका नाम और प्रकार जाँचें (जैसे .xlsx, न कि .exe)। इस नोट के नगर और उनकी जनसंख्या काल्पनिक हैं।"
]],
en:['Rank-size distribution of towns (Zipf and Berry–Garrison)', [
"When the towns of a country or region are arranged in decreasing order of population, the largest town gets rank 1, the second rank 2, and so on. The rank-size rule says that there is a regular relationship between the population of a town and its rank. The German geographer Felix Auerbach drew attention to this regularity in 1913, and the American linguist George Kingsley Zipf made it popular in 1949 by linking it with his ‘principle of least effort’. This practical teaches a simple way to measure the balance or imbalance of an urban system.",
"Zipf's rule: Pr = P1 ÷ r, where Pr is the population of the town of rank r and P1 is the population of the largest town. That is, the second town should be half the first, the third one-third, and the tenth one-tenth. Its general form is Pr = P1 ÷ r^q, where q is an exponent. Taking logarithms of both sides gives log Pr = log P1 − q × log r, so on a log-log graph the points fall on a straight line with slope −q. q = 1 is the ideal rank-size state; q > 1 means the large towns dominate, and q < 1 means towns are fairly equal in size.",
"The contribution of Berry and Garrison: in 1958 the American geographers Brian Berry and William Garrison reviewed the various explanations of the rank-size relationship and showed that the regularity can also arise from the combined effect of many small random factors. They stressed applying the general form Pr = P1 ÷ r^q to real data and finding q by regression. Later Berry (1961), using data from many countries, identified three types of distribution: rank-size (lognormal), primate and intermediate (Figure 3).",
"Example (imaginary region): the populations of six towns are 1,200,000; 450,000; 380,000; 260,000; 230,000 and 190,000. By Zipf's rule the expected populations are 1,200,000; 600,000; 400,000; 300,000; 240,000 and 200,000 (Figure 1). The second town is much smaller than expected. The primacy index = P1 ÷ P2 = 1,200,000 ÷ 450,000 ≈ 2.7; following Mark Jefferson's (1939) idea of the primate city, a value above 2 marks the largest town as a ‘primate city’. Even so, a log-log regression on all six points gives q ≈ 0.99, so the rest of the system roughly follows the rank-size rule.",
"How to find q: for each town write X = log r and Y = log P. Then find the slope b = Σ(X − X̄)(Y − Ȳ) ÷ Σ(X − X̄)²; q = −b. In a spreadsheet the SLOPE function does this easily. When drawing the graph, use logarithmic scales on both axes, or plot the logarithms on ordinary graph paper. On an ordinary arithmetic graph (Figure 2) the curve falls steeply and differences among the small towns are not clear, while on a log-log graph the deviations show up plainly.",
"Interpretation: a primate distribution is often found in small, less developed countries or those with a colonial history, where administration, trade and industry gather in the capital or the main port. A rank-size distribution is more common in large, economically integrated countries with a long urban history. At the national level India has several large metropolises, so primacy is low, but in some states the capital or one big city is far ahead of the other towns. In the interpretation also note that the result can change if the definition of a town (urban agglomeration or municipal town only) changes.",
"The practical file and cyber security: include in the file the study area, the list of towns, a table of expected and actual populations, the arithmetic and log-log graphs, the calculation of q and the primacy index, and the interpretation. Take population data only from the official website of the Census of India; a ‘ready list’ found on unknown websites may contain errors and harmful links. Before opening a downloaded file, check its name and type (such as .xlsx, not .exe). The towns and populations in this note are imaginary."
]]};
function lx(rk){ return 100 + Math.log10(rk) * 600; }
function ly(pp){ return 270 - (Math.log10(pp) - 5) * 220; }
G[6] = [
F('चित्र 1. लघुगणकीय ग्राफ़: वास्तविक एवं ज़िफ अपेक्षित (काल्पनिक)|Figure 1. Log-log graph: actual and Zipf expected (imaginary)', 660, 320, [
  axes(100, 30, 620, 270),
  [1, 2, 3, 4, 5, 6].map(function(k){ return l(lx(k), 270, lx(k), 274) + x(lx(k), 290, String(k), 's'); }).join(''),
  [[100000, '1 लाख|100,000'], [200000, '2'], [500000, '5'], [1000000, '10 लाख|1,000,000']].map(function(q, i){ return l(96, ly(q[0]), 100, ly(q[0])) + (i === 0 || i === 3 ? t(92, ly(q[0]) + 5, 'y' + i, 'r s') : x(92, ly(q[0]) + 5, q[1] === '2' ? '2 L' : '5 L', 'r s')); }).join(''),
  l(lx(1), ly(1200000), lx(6), ly(200000), 'k d'),
  TP.map(function(pp, i){ return c(lx(i + 1), ly(pp), 6, 'fl dk c2'); }).join(''),
  t(360, 312, 'xa', 's'), t(470, 70, 'k1', 'l s'), t(470, 94, 'k2', 'l s'), c(462, 65, 5, 'fl dk c2'), l(450, 89, 466, 89, 'k d')
], {y0:'1 लाख|100k', y3:'10 लाख|1 M', xa:'कोटि (लघुगणकीय मापक)|Rank (log scale)', k1:'वास्तविक नगर|Actual towns', k2:'ज़िफ: Pr = P1 ÷ r|Zipf: Pr = P1 ÷ r'},
  'दूसरा नगर रेखा से काफ़ी नीचे है: P1 ÷ P2 ≈ 2.7 (प्रमुख नगर)। q ≈ 0.99।|The second town lies well below the line: P1 ÷ P2 ≈ 2.7 (primate city). q ≈ 0.99.'),
F('चित्र 2. अंकगणितीय ग्राफ़ पर वही आँकड़े|Figure 2. The same data on an arithmetic graph', 660, 300, [
  axes(100, 30, 620, 250),
  TP.map(function(pp, i){ var X = 140 + i * 85, h = pp / 1200000 * 200; return r(X - 18, 250 - h, 36, h, 'fl c2') + x(X, 268, String(i + 1), 's'); }).join(''),
  p('M' + [1, 2, 3, 4, 5, 6].map(function(k){ return (140 + (k - 1) * 85) + ' ' + (250 - 200 / k).toFixed(1); }).join(' L'), 'k d'),
  [0, 4, 8, 12].map(function(z){ var y = 250 - z / 12 * 200; return l(96, y, 100, y) + x(92, y + 5, String(z), 'r s'); }).join(''),
  v(40, 140, 'ya', 's'), t(360, 292, 'xa', 's')
], {ya:'जनसंख्या (लाख)|Population (lakh)', xa:'कोटि|Rank'},
  'स्तंभ: वास्तविक; टूटी रेखा: ज़िफ अपेक्षित। छोटे नगरों के अंतर कम स्पष्ट दिखते हैं।|Bars: actual; dashed line: Zipf expected. Differences among small towns are less clear.'),
F('चित्र 3. बेरी के तीन प्रकार के वितरण (लघुगणकीय ग्राफ़)|Figure 3. Berry’s three types of distribution (log-log)', 660, 270, [
  [0, 1, 2].map(function(i){ var X = 20 + i * 215; return axes(X + 20, 30, X + 200, 200); }).join(''),
  l(50, 40, 210, 190, 'sk c1'),
  p('M265 40 L285 120 L420 190', 'sk c2'),
  p('M480 40 L530 80 L560 160 L635 190', 'sk c7'),
  t(125, 228, 'a', 'b'), t(340, 228, 'b', 'b'), t(555, 228, 'c', 'b'),
  t(125, 252, 'a2', 's'), t(340, 252, 'b2', 's'), t(555, 252, 'c2', 's')
], {a:'कोटि-आकार|Rank-size', b:'प्रमुख नगरीय|Primate', c:'मध्यवर्ती|Intermediate',
  a2:'सीधी रेखा|straight line', b2:'शीर्ष पर तीव्र गिरावट|sharp drop at the top', c2:'मिश्रित रूप|mixed form'},
  'तीनों में क्षैतिज अक्ष पर log कोटि और ऊर्ध्वाधर पर log जनसंख्या है।|In each, log rank is on the horizontal axis and log population on the vertical.'),
F('चित्र 4. q निकालने के चरण|Figure 4. Steps to find q', 660, 220, [
  box(8, 20, 150, 62, 'fl lt c4', 's1', 's1b'), box(175, 20, 150, 62, 'fl lt c4', 's2', 's2b'),
  box(342, 20, 150, 62, 'fl lt c1', 's3', 's3b'), box(509, 20, 143, 62, 'fl lt c1', 's4', 's4b'),
  a(158, 51, 173, 51), a(325, 51, 340, 51), a(492, 51, 507, 51),
  l(580, 82, 580, 112), l(160, 112, 580, 112), a(160, 112, 160, 132), a(490, 112, 490, 132),
  box(40, 134, 240, 62, 'fl lt c3', 'o1', 'o1b'), box(370, 134, 240, 62, 'fl lt c2', 'o2', 'o2b')
], {s1:'नगर क्रमबद्ध|Rank towns', s1b:'घटती जनसंख्या|by falling population', s2:'log r, log P|log r, log P', s2b:'हर नगर के लिए|for each town',
  s3:'ढाल b|Slope b', s3b:'प्रतीपगमन / SLOPE|regression / SLOPE', s4:'q = −b|q = −b', s4b:'P1 ÷ P2 भी|and P1 ÷ P2',
  o1:'q ≈ 1|q ≈ 1', o1b:'संतुलित कोटि-आकार|balanced rank-size', o2:'q > 1 या P1 ÷ P2 > 2|q > 1 or P1 ÷ P2 > 2', o2b:'बड़े नगर का प्रभुत्व|dominance of the big city'})
];

/* ---------- 8. नगरीय क्षेत्र में जनसंख्या घनत्व प्रवणता ---------- */
var RD = [[0.5, 30000], [1.5, 22000], [2.5, 15000], [3.5, 10000], [4.5, 7000], [5.5, 5000]];
N[7] = {
hi:['नगरीय क्षेत्र में जनसंख्या घनत्व प्रवणता', [
"अधिकांश नगरों में जनसंख्या घनत्व केन्द्रीय व्यापारिक क्षेत्र (CBD) या पुराने नगर-केन्द्र के आसपास सबसे अधिक होता है और बाहरी उपनगरों की ओर घटता जाता है। केन्द्र से दूरी के साथ घनत्व के इस घटने की दर को घनत्व प्रवणता (डेंसिटी ग्रेडिएंट) कहते हैं। यह नगर की आंतरिक संरचना, भूमि-मूल्य, परिवहन सुविधा और नगरीय फैलाव को समझने का एक महत्वपूर्ण माप है। केन्द्र के पास भूमि महँगी होने से लोग छोटे आवासों और बहुमंज़िला भवनों में अधिक सघनता से रहते हैं, जबकि दूर सस्ती भूमि पर बड़े भूखंड और कम घनत्व मिलता है।",
"कोलिन क्लार्क का मॉडल: ब्रिटिश अर्थशास्त्री कोलिन क्लार्क ने 1951 में अनेक नगरों के आँकड़ों से दिखाया कि घनत्व केन्द्र से दूरी के साथ ऋणात्मक घातांकीय रूप में घटता है: Dx = D0 × e^(−bx)। यहाँ Dx केन्द्र से x किमी दूरी पर घनत्व, D0 केन्द्र पर (सैद्धांतिक) घनत्व, e प्राकृतिक लघुगणक का आधार (≈ 2.718) और b घनत्व प्रवणता है। दोनों ओर प्राकृतिक लघुगणक लेने पर ln Dx = ln D0 − b × x, यानी अर्ध-लघुगणकीय ग्राफ़ (y-अक्ष लघुगणकीय, x-अक्ष साधारण) पर बिन्दु एक सीधी रेखा बनाते हैं जिसका ढाल −b है। बड़ा b तीव्र गिरावट और सघन, संकुचित नगर दिखाता है; छोटा b फैले हुए नगर का संकेत है।",
"आँकड़े तैयार करना (चित्र 1): नगर के मानचित्र पर CBD को केन्द्र मानकर 1-1 किमी के अंतर पर संकेन्द्री वलय (रिंग) बनाएँ। जनगणना में वार्ड-स्तरीय जनसंख्या और वार्ड का क्षेत्रफल लें। जिस वलय में जो वार्ड (या उनका अधिकांश भाग) आता है, उनकी कुल जनसंख्या को कुल क्षेत्रफल से भाग देकर उस वलय का घनत्व निकालें। वलय की दूरी x उसके मध्य से लें, जैसे 0–1 किमी वलय के लिए 0.5 किमी। GIS में यह कार्य ‘बफ़र’ और ‘इंटरसेक्ट’ उपकरणों से अधिक शुद्धता से किया जा सकता है।",
"उदाहरण (काल्पनिक नगर): छह वलयों का घनत्व (व्यक्ति प्रति वर्ग किमी) है: 0.5 किमी पर 30,000; 1.5 पर 22,000; 2.5 पर 15,000; 3.5 पर 10,000; 4.5 पर 7,000 और 5.5 पर 5,000। साधारण ग्राफ़ पर यह एक घटता हुआ वक्र है (चित्र 2)। प्राकृतिक लघुगणक लेने पर मान लगभग 10.31, 10.00, 9.62, 9.21, 8.85 और 8.52 आते हैं, जो दूरी के साथ लगभग समान दर से घटते हैं (चित्र 3)। पहले और अंतिम बिन्दु से ढाल = (8.52 − 10.31) ÷ 5 ≈ −0.36, अतः b ≈ 0.36 प्रति किमी और D0 ≈ e^10.49 ≈ 36,000। इसका अर्थ है कि हर किलोमीटर पर घनत्व लगभग 30% घटता है (e^−0.36 ≈ 0.70), और लगभग हर 1.9 किमी (ln 2 ÷ b) पर आधा हो जाता है।",
"समय के साथ परिवर्तन और अन्य मॉडल (चित्र 4): पश्चिमी नगरों के अध्ययनों में पाया गया कि परिवहन सुधरने और उपनगरीकरण बढ़ने के साथ b घटता है—वक्र समतल होता है—और केन्द्र का घनत्व भी कम होता है, क्योंकि केन्द्र में दुकानें और कार्यालय आवासों का स्थान ले लेते हैं। ब्रूस न्यूलिंग (1969) ने इसके लिए द्विघाती मॉडल दिया, जिसमें केन्द्र पर घनत्व एक ‘गड्ढा’ (क्रेटर) बनाता है और अधिकतम घनत्व केन्द्र से कुछ दूरी पर होता है। भारतीय नगरों में पुराने घने केन्द्र प्रायः अभी भी बहुत ऊँचा घनत्व रखते हैं, जबकि बाहरी भागों में अनियोजित फैलाव तेज़ी से हो रहा है।",
"व्याख्या और सीमाएँ: व्याख्या में b और D0 के मान, उनका अर्थ, और नियम से विचलन वाले वलयों के कारण लिखें—जैसे नदी, पहाड़ी, छावनी क्षेत्र, औद्योगिक क्षेत्र या बड़ी सरकारी भूमि जहाँ आवास कम हैं, अथवा किसी उपनगर का द्वितीयक केन्द्र जहाँ घनत्व फिर बढ़ जाता है। सीमाएँ: वार्डों की सीमाएँ वलयों से मेल नहीं खातीं; सकल घनत्व में खुले क्षेत्र भी शामिल होते हैं, इसलिए संभव हो तो केवल आवासीय भूमि पर ‘शुद्ध घनत्व’ भी निकालें। पर्वतीय नगरों जैसे देहरादून या नैनीताल में उच्चावच के कारण वितरण संकेन्द्री के स्थान पर घाटी के साथ लंबा हो सकता है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में नगर का मानचित्र और वलय, वलय-वार सारणी (x, जनसंख्या, क्षेत्रफल, घनत्व, ln D), साधारण तथा अर्ध-लघुगणकीय ग्राफ़, b और D0 की गणना और व्याख्या लगाएँ। वार्ड के आँकड़े जनगणना या नगर निगम की आधिकारिक वेबसाइट से लें। ऑनलाइन मानचित्र सेवाओं से आधार मानचित्र लेते समय उनकी उपयोग-शर्तों का पालन करें और स्रोत लिखें; किसी के घर का पता या निजी जानकारी फ़ाइल में न डालें। इस नोट के मान काल्पनिक हैं।"
]],
en:['Population density gradient in urban areas', [
"In most cities population density is highest around the central business district (CBD) or the old city core and falls towards the outer suburbs. The rate at which density falls with distance from the centre is called the density gradient. It is an important measure for understanding the internal structure of a city, land values, transport access and urban sprawl. Near the centre land is costly, so people live more densely in small dwellings and multi-storey buildings, while farther out cheaper land allows larger plots and lower density.",
"Colin Clark's model: in 1951 the British economist Colin Clark showed from data for many cities that density falls with distance from the centre in a negative exponential form: Dx = D0 × e^(−bx). Here Dx is the density at x km from the centre, D0 is the (theoretical) density at the centre, e is the base of natural logarithms (≈ 2.718), and b is the density gradient. Taking natural logarithms of both sides gives ln Dx = ln D0 − b × x, so on a semi-log graph (logarithmic y-axis, ordinary x-axis) the points form a straight line with slope −b. A large b shows a steep fall and a dense, compact city; a small b points to a spread-out city.",
"Preparing the data (Figure 1): on a map of the city, take the CBD as the centre and draw concentric rings at 1 km intervals. Take ward-level population and ward area from the census. Find the density of each ring by dividing the total population of the wards (or the larger parts of wards) falling in it by their total area. Take the distance x of a ring from its middle, such as 0.5 km for the 0–1 km ring. In GIS this can be done more accurately with the ‘buffer’ and ‘intersect’ tools.",
"Example (imaginary city): the densities of six rings (persons per sq km) are 30,000 at 0.5 km; 22,000 at 1.5; 15,000 at 2.5; 10,000 at 3.5; 7,000 at 4.5 and 5,000 at 5.5. On an ordinary graph this is a falling curve (Figure 2). Their natural logarithms are about 10.31, 10.00, 9.62, 9.21, 8.85 and 8.52, which fall at a nearly steady rate with distance (Figure 3). From the first and last points the slope = (8.52 − 10.31) ÷ 5 ≈ −0.36, so b ≈ 0.36 per km and D0 ≈ e^10.49 ≈ 36,000. This means density falls by about 30% every kilometre (e^−0.36 ≈ 0.70) and halves roughly every 1.9 km (ln 2 ÷ b).",
"Change over time and other models (Figure 4): studies of Western cities found that as transport improves and suburbanisation grows, b falls (the curve flattens) and the density at the centre also drops, because shops and offices replace homes in the core. Bruce Newling (1969) gave a quadratic model for this, in which density forms a ‘crater’ at the centre and the maximum lies some distance away from it. In Indian cities the old dense cores often still have very high density, while unplanned sprawl is growing fast at the edges.",
"Interpretation and limits: in the interpretation write the values of b and D0, what they mean, and the reasons for rings that depart from the rule, such as a river, hill, cantonment, industrial area or large government land with little housing, or a secondary suburban centre where density rises again. Limits: ward boundaries do not match the rings; gross density includes open land too, so where possible also work out a ‘net density’ on residential land only. In hill cities such as Dehradun or Nainital, relief may stretch the pattern along a valley instead of making it concentric.",
"The practical file and cyber security: include in the file a map of the city with the rings, a ring-wise table (x, population, area, density, ln D), the ordinary and semi-log graphs, the calculation of b and D0, and the interpretation. Take ward data from the official website of the census or the municipal corporation. When taking a base map from online map services, follow their terms of use and state the source; do not put anyone's home address or personal details in the file. The values in this note are imaginary."
]]};
function gx2(d){ return 90 + d * 95; }
G[7] = [
F('चित्र 1. CBD के चारों ओर संकेन्द्री वलय|Figure 1. Concentric rings around the CBD', 660, 300, [
  [3, 2, 1].map(function(k, i){ return c(200, 150, k * 45, 'fl ' + ['lt c2', 'c2', 'dk c2'][i]); }).join(''),
  c(200, 150, 6, 'dt'), x(200, 140, 'CBD', 's b'),
  x(200 + 45 - 22, 155, '1', 's b'), x(200 + 90 - 22, 155, '2', 's b'), x(200 + 135 - 22, 155, '3', 's b'),
  p('M90 60 L160 40 L240 70 L230 120 L150 110 Z', 't d'), p('M260 180 L330 170 L340 250 L270 260 Z', 't d'),
  t(400, 70, 'n1', 'l s'), t(400, 100, 'n2', 'l s'), t(400, 130, 'n3', 'l s'), t(400, 160, 'n4', 'l s'), t(400, 200, 'n5', 'l s'), t(400, 224, 'n6', 'l s')
], {n1:'वलय 1: 0–1 किमी (x = 0.5)|Ring 1: 0–1 km (x = 0.5)', n2:'वलय 2: 1–2 किमी (x = 1.5)|Ring 2: 1–2 km (x = 1.5)', n3:'वलय 3: 2–3 किमी (x = 2.5)|Ring 3: 2–3 km (x = 2.5)',
  n4:'टूटी रेखाएँ: वार्ड सीमाएँ|Dashed lines: ward boundaries', n5:'वलय का घनत्व =|Ring density =', n6:'कुल जनसंख्या ÷ कुल क्षेत्रफल|total population ÷ total area'}),
F('चित्र 2. दूरी के साथ घनत्व: साधारण ग्राफ़ (काल्पनिक)|Figure 2. Density with distance: ordinary graph (imaginary)', 660, 300, [
  axes(90, 30, 640, 250),
  p('M' + RD.map(function(q){ return gx2(q[0]) + ' ' + (250 - q[1] / 150); }).join(' L'), 'sk c2'),
  RD.map(function(q){ return c(gx2(q[0]), 250 - q[1] / 150, 5, 'fl dk c2') + x(gx2(q[0]), 268, String(q[0]), 's'); }).join(''),
  [0, 10000, 20000, 30000].map(function(z){ var y = 250 - z / 150; return l(86, y, 90, y) + x(82, y + 5, String(z / 1000) + 'k', 'r s'); }).join(''),
  t(365, 292, 'xa', 's'), v(30, 140, 'ya', 's')
], {xa:'CBD से दूरी (किमी)|Distance from CBD (km)', ya:'घनत्व (व्यक्ति/वर्ग किमी)|Density (persons/sq km)'},
  'घनत्व केन्द्र के पास तेज़ी से और बाहर धीरे-धीरे घटता है।|Density falls fast near the centre and slowly farther out.'),
F('चित्र 3. अर्ध-लघुगणकीय ग्राफ़: क्लार्क का मॉडल|Figure 3. Semi-log graph: Clark’s model', 660, 300, [
  axes(90, 30, 640, 250),
  l(gx2(0), 250 - (10.49 - 8.3) * 90, gx2(5.7), 250 - (10.49 - 0.36 * 5.7 - 8.3) * 90, 'k d'),
  RD.map(function(q){ var y = 250 - (Math.log(q[1]) - 8.3) * 90; return c(gx2(q[0]), y, 5, 'fl dk c2') + x(gx2(q[0]) + 8, y - 8, Math.log(q[1]).toFixed(2), 'l s'); }).join(''),
  [0, 1, 2, 3, 4, 5].map(function(d){ return x(gx2(d), 268, String(d), 's'); }).join(''),
  t(365, 292, 'xa', 's'), v(30, 140, 'ya', 's'),
  r(400, 40, 230, 66, 'bx', 6), x(515, 64, 'ln Dx = ln D0 − b x', 'b'), x(515, 92, 'b ≈ 0.36,  D0 ≈ 36,000', 's')
], {xa:'CBD से दूरी (किमी)|Distance from CBD (km)', ya:'ln (घनत्व)|ln (density)'},
  'बिन्दु लगभग सीधी रेखा पर हैं; रेखा का ढाल −b है।|The points lie almost on a straight line; its slope is −b.'),
F('चित्र 4. समय के साथ प्रवणता में परिवर्तन (सांकेतिक)|Figure 4. Change in the gradient over time (schematic)', 660, 290, [
  axes(80, 30, 640, 240),
  p('M80 50 C160 120 260 190 620 225', 'sk c2'),
  p('M80 110 C200 150 350 190 620 215', 'sk c1'),
  p('M80 160 C120 120 170 110 220 125 C330 160 450 195 620 212', 'sk c7'),
  t(170, 82, 'e1', 'l s b'), t(360, 158, 'e2', 'l s b'), t(90, 190, 'e3', 'l s b'),
  t(360, 268, 'xa', 's'), v(30, 135, 'ya', 's')
], {e1:'पहले: तीव्र प्रवणता|Earlier: steep gradient', e2:'बाद में: समतल (उपनगरीकरण)|Later: flatter (suburbanisation)', e3:'न्यूलिंग: केन्द्र पर गड्ढा|Newling: crater at centre',
  xa:'केन्द्र से दूरी|Distance from centre', ya:'घनत्व|Density'},
  'लाल: पुराना सघन नगर; नीला: फैलता नगर; बैंगनी: केन्द्र में आवास घटने पर ‘गड्ढा’।|Red: older compact city; blue: spreading city; purple: a ‘crater’ as homes leave the core.')
];

/* ---------- 9. केन्द्रीयता के माप ---------- */
N[8] = {
hi:['केन्द्रीयता के माप', [
"केन्द्रीयता किसी बस्ती का वह महत्व है जो उसे अपने आसपास के क्षेत्र (पृष्ठ प्रदेश) को वस्तुएँ और सेवाएँ देने के कारण मिलता है। दो नगरों की जनसंख्या समान होने पर भी उनकी केन्द्रीयता अलग हो सकती है: एक प्रशासनिक और बाज़ार केन्द्र दूर-दूर के गाँवों को सेवा देता है, जबकि उतना ही बड़ा औद्योगिक नगर मुख्यतः अपने कारख़ानों के लिए जाना जाता है। केन्द्रीयता का माप बस्तियों का पदानुक्रम (हायरार्की) बनाने, सेवा-केन्द्रों की योजना बनाने और विकास में पिछड़े क्षेत्र पहचानने में सहायक है।",
"सैद्धांतिक आधार—क्रिस्टालर और लॉश (चित्र 1 और 2): वाल्टर क्रिस्टालर (1933) ने केन्द्रीय स्थान सिद्धांत में बताया कि हर सेवा की एक न्यूनतम माँग-सीमा (थ्रेशोल्ड) और अधिकतम पहुँच (रेंज) होती है, और समतल मैदान पर बाज़ार क्षेत्र षट्भुजाकार बनते हैं। जर्मन अर्थशास्त्री ऑगस्ट लॉश (1940) ने इसे अधिक लचीला बनाया: उन्होंने हर वस्तु के लिए अलग आकार के षट्भुज-जाल माने और उन्हें एक बड़े केन्द्रीय महानगर के चारों ओर इस प्रकार घुमाकर रखा कि अधिक से अधिक केन्द्र एक-दूसरे पर पड़ें। इससे महानगर के चारों ओर छह ‘नगर-समृद्ध’ और छह ‘नगर-विरल’ क्षेत्र (सेक्टर) बनते हैं। लॉश के अनुसार किसी स्थान की केन्द्रीयता इस बात से जानी जा सकती है कि कितने बाज़ार-जालों के केन्द्र वहाँ मिलते हैं, यानी वह कितनी प्रकार की सेवाएँ देता है।",
"प्रायोगिक माप 1—कार्यात्मक सूचकांक (चित्र 3): सबसे प्रचलित व्यावहारिक विधि में हर सेवा (कार्य) को उसकी दुर्लभता के अनुसार भार दिया जाता है। स्थान-गुणांक C = (t ÷ T) × 100, जहाँ t = उस कार्य की एक इकाई और T = पूरे अध्ययन क्षेत्र में उस कार्य की कुल इकाइयाँ। अर्थात जो सेवा कम स्थानों पर है, उसकी हर इकाई का भार अधिक होता है। किसी बस्ती का केन्द्रीयता सूचकांक = उसके सभी कार्यों की इकाइयों × संबंधित भार का योग। यह विधि भूगोलवेत्ता डब्ल्यू. के. डी. डेविस (1967) के कार्यात्मक सूचकांक के रूप में प्रसिद्ध है।",
"उदाहरण (काल्पनिक विकासखंड, 4 बस्तियाँ, 3 कार्य): क्षेत्र में कुल 20 प्राथमिक विद्यालय, 5 बैंक शाखाएँ और 2 अस्पताल हैं। अतः भार: विद्यालय = 100 ÷ 20 = 5, बैंक = 100 ÷ 5 = 20, अस्पताल = 100 ÷ 2 = 50। बस्ती A में 6 विद्यालय, 3 बैंक और 2 अस्पताल हैं: सूचकांक = 6×5 + 3×20 + 2×50 = 190। B में 5, 1, 0: 25 + 20 = 45। C में 4, 1, 0: 20 + 20 = 40। D में 5, 0, 0: 25। इस प्रकार A प्रथम श्रेणी का केन्द्र है, B और C दूसरी श्रेणी के, और D निम्न श्रेणी का (चित्र 4)। ध्यान दें कि D में विद्यालय B के बराबर हैं, फिर भी बैंक न होने से उसकी केन्द्रीयता कम है।",
"प्रायोगिक माप 2—क्रिस्टालर की टेलीफ़ोन विधि और अन्य: क्रिस्टालर ने टेलीफ़ोन कनेक्शनों से केन्द्रीयता मापी थी: Z = Tz − Ez × (Tg ÷ Eg), जहाँ Tz और Ez किसी स्थान के टेलीफ़ोन और जनसंख्या, तथा Tg और Eg पूरे क्षेत्र के टेलीफ़ोन और जनसंख्या हैं। अर्थात स्थान में औसत से जितने अधिक टेलीफ़ोन हैं, उतना ही वह दूसरों को सेवा देता है। आज टेलीफ़ोन के स्थान पर बैंक, अस्पताल, विद्यालय, बाज़ार और परिवहन संपर्कों की संख्या, बस सेवाओं की आवृत्ति या सेवा के लिए आने वाले लोगों के सर्वेक्षण का उपयोग होता है।",
"व्याख्या: बस्तियों को सूचकांक के घटते क्रम में रखकर उनके बीच बड़े अंतराल पर श्रेणियाँ बनाएँ। श्रेणियाँ मानचित्र पर अलग-अलग आकार के प्रतीकों से दिखाएँ और देखें कि उच्च श्रेणी के केन्द्र सड़कों के संगम, घाटी के तल या मैदान-पहाड़ की सीमा पर तो नहीं हैं। उत्तराखंड जैसे पर्वतीय क्षेत्रों में कठिन भू-भाग के कारण बाज़ार-क्षेत्र षट्भुजाकार न होकर घाटियों के साथ लंबे होते हैं, और कम जनसंख्या पर भी किसी घाटी-केन्द्र की केन्द्रीयता ऊँची हो सकती है। व्याख्या में उन बस्तियों को भी पहचानें जहाँ सेवाओं की कमी है।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में अध्ययन क्षेत्र का मानचित्र, कार्यों की सूची, बस्ती-कार्य आव्यूह (मैट्रिक्स), भार की गणना, केन्द्रीयता सूचकांक की सारणी, पदानुक्रम का आरेख और मानचित्र लगाएँ। सुविधाओं के आँकड़े जनगणना की ग्राम निर्देशिका, ज़िला सांख्यिकी पुस्तिका या सरकारी पोर्टलों से लें। यदि सर्वेक्षण से जानकारी लें, तो उत्तरदाताओं की सहमति लें और उनका नाम या फ़ोन नंबर प्रकाशित न करें। इस नोट की बस्तियाँ और संख्याएँ काल्पनिक हैं।"
]],
en:['Measures of centrality', [
"Centrality is the importance a settlement gains by providing goods and services to its surrounding area (its hinterland). Two towns of equal population can differ in centrality: an administrative and market centre serves villages far around, while an industrial town of the same size is known mainly for its factories. Measuring centrality helps to build a hierarchy of settlements, to plan service centres, and to identify areas left behind in development.",
"The theoretical basis, Christaller and Lösch (Figures 1 and 2): in central place theory Walter Christaller (1933) explained that every service has a minimum demand (threshold) and a maximum reach (range), and that on a uniform plain market areas become hexagonal. The German economist August Lösch (1940) made this more flexible: he took a separate net of hexagons of a different size for each good and rotated the nets around a large central metropolis so that as many centres as possible coincide. This gives six ‘city-rich’ and six ‘city-poor’ sectors around the metropolis. In Lösch's view the centrality of a place can be judged by how many market nets have their centres there, that is, how many kinds of service it offers.",
"Practical measure 1, the functional index (Figure 3): the most common practical method weights each service (function) by how scarce it is. The location coefficient C = (t ÷ T) × 100, where t = one unit of the function and T = the total units of that function in the whole study area. So each unit of a service found in only a few places carries more weight. The centrality index of a settlement = the sum of the units of each of its functions × the weight of that function. This method is known as the functional index of the geographer W. K. D. Davies (1967).",
"Example (imaginary block, 4 settlements, 3 functions): the area has 20 primary schools, 5 bank branches and 2 hospitals in all. So the weights are: school = 100 ÷ 20 = 5, bank = 100 ÷ 5 = 20, hospital = 100 ÷ 2 = 50. Settlement A has 6 schools, 3 banks and 2 hospitals: index = 6×5 + 3×20 + 2×50 = 190. B has 5, 1, 0: 25 + 20 = 45. C has 4, 1, 0: 20 + 20 = 40. D has 5, 0, 0: 25. So A is a first-order centre, B and C are second-order, and D is lower-order (Figure 4). Note that D has as many schools as B, yet it ranks lower because it has no bank.",
"Practical measure 2, Christaller's telephone method and others: Christaller measured centrality from telephone connections: Z = Tz − Ez × (Tg ÷ Eg), where Tz and Ez are the telephones and population of a place, and Tg and Eg those of the whole region. So the more telephones a place has above the average, the more it serves others. Today, in place of telephones, the numbers of banks, hospitals, schools, markets and transport links, the frequency of bus services, or surveys of people coming for services are used.",
"Interpretation: arrange the settlements in decreasing order of the index and form orders at the big gaps between them. Show the orders on a map with symbols of different sizes and see whether the high-order centres lie at road junctions, on valley floors or at the plain-hill margin. In hilly areas such as Uttarakhand, rugged terrain makes market areas long and valley-shaped rather than hexagonal, and a valley centre may have high centrality even with a small population. In the interpretation, also identify the settlements that lack services.",
"The practical file and cyber security: include in the file a map of the study area, the list of functions, the settlement-function matrix, the calculation of weights, the table of centrality indices, a hierarchy diagram and a map. Take data on amenities from the Census village directory, the district statistical handbook or government portals. If information comes from a survey, get the respondents' consent and do not publish their names or phone numbers. The settlements and numbers in this note are imaginary."
]]};
var CI = [['A', 190], ['B', 45], ['C', 40], ['D', 25]];
G[8] = [
F('चित्र 1. विभिन्न आकार के षट्भुज बाज़ार-क्षेत्र (सांकेतिक)|Figure 1. Hexagonal market areas of different sizes (schematic)', 660, 300, [
  [[0, 0], [1, 0], [-1, 0], [0.5, 0.866], [-0.5, 0.866], [0.5, -0.866], [-0.5, -0.866]].map(function(q){ return hex(200 + q[0] * 104, 150 + q[1] * 104, 60, 't'); }).join(''),
  hex(200, 150, 120, 'sk c2'),
  [[0, 0], [1, 0], [-1, 0], [0.5, 0.866], [-0.5, 0.866], [0.5, -0.866], [-0.5, -0.866]].map(function(q, i){ return c(200 + q[0] * 104, 150 + q[1] * 104, i ? 5 : 9, i ? 'fl c1' : 'fl dk c2'); }).join(''),
  t(400, 80, 'k1', 'l s'), t(400, 110, 'k2', 'l s'), t(400, 140, 'k3', 'l s'), t(400, 190, 'k4', 'l s'), t(400, 214, 'k5', 'l s'),
  l(380, 105, 396, 105, 'sk c2'), l(380, 75, 396, 75, 't')
], {k1:'छोटा जाल: सामान्य सेवा|Small net: common service', k2:'बड़ा जाल: दुर्लभ सेवा|Large net: scarce service', k3:'बड़ा बिन्दु: दोनों का केन्द्र|Big dot: centre of both',
  k4:'लॉश: अनेक जाल एक केन्द्र पर|Lösch: many nets meet at one centre', k5:'→ अधिक केन्द्रीयता|→ higher centrality'}),
F('चित्र 2. लॉश के नगर-समृद्ध एवं नगर-विरल क्षेत्र (सांकेतिक)|Figure 2. Lösch’s city-rich and city-poor sectors (schematic)', 660, 300, [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(i){ var a0 = i * Math.PI / 6, a1 = a0 + Math.PI / 6, R = 120;
    return p('M200 150 L' + (200 + R * Math.cos(a0)).toFixed(1) + ' ' + (150 + R * Math.sin(a0)).toFixed(1) + ' A' + R + ' ' + R + ' 0 0 1 ' + (200 + R * Math.cos(a1)).toFixed(1) + ' ' + (150 + R * Math.sin(a1)).toFixed(1) + ' Z', i % 2 ? 'fl lt c0' : 'fl c4'); }).join(''),
  c(200, 150, 10, 'fl dk c2'),
  [0, 2, 4, 6, 8, 10].map(function(i){ var an = (i + 0.5) * Math.PI / 6; return [55, 85, 105].map(function(d){ return c(200 + d * Math.cos(an), 150 + d * Math.sin(an), 4, 'dt'); }).join(''); }).join(''),
  [1, 3, 5, 7, 9, 11].map(function(i){ var an = (i + 0.5) * Math.PI / 6; return c(200 + 90 * Math.cos(an), 150 + 90 * Math.sin(an), 4, 'dt'); }).join(''),
  r(400, 70, 24, 18, 'fl c4'), t(432, 84, 'k1', 'l s'), r(400, 104, 24, 18, 'fl lt c0'), t(432, 118, 'k2', 'l s'),
  t(400, 170, 'k3', 'l s'), t(400, 194, 'k4', 'l s')
], {k1:'नगर-समृद्ध क्षेत्र (6)|City-rich sector (6)', k2:'नगर-विरल क्षेत्र (6)|City-poor sector (6)', k3:'केन्द्र: महानगर|Centre: metropolis', k4:'बिन्दु: नगर|Dots: towns'}),
F('चित्र 3. कार्यात्मक सूचकांक: भार और योग (काल्पनिक)|Figure 3. Functional index: weights and totals (imaginary)', 660, 300, [
  r(20, 20, 300, 130, 'bx', 6), x(170, 46, 'C = (t ÷ T) × 100', 'b'),
  t(40, 78, 'w1', 'l s'), t(40, 104, 'w2', 'l s'), t(40, 130, 'w3', 'l s'),
  axes(370, 30, 640, 250),
  CI.map(function(q, i){ var h = q[1] * 1.0, X = 410 + i * 60; return r(X - 18, 250 - h, 36, h, 'fl ' + (i ? 'c1' : 'dk c2')) + x(X, 244 - h, String(q[1]), 's b') + x(X, 268, q[0], 'b'); }).join(''),
  t(505, 292, 'xa', 's'),
  t(40, 180, 'a1', 'l s'), t(40, 206, 'a2', 'l s'), t(40, 232, 'a3', 'l s'), t(40, 258, 'a4', 'l s')
], {w1:'विद्यालय: 100 ÷ 20 = 5|School: 100 ÷ 20 = 5', w2:'बैंक: 100 ÷ 5 = 20|Bank: 100 ÷ 5 = 20', w3:'अस्पताल: 100 ÷ 2 = 50|Hospital: 100 ÷ 2 = 50',
  a1:'A: 6×5 + 3×20 + 2×50 = 190|A: 6×5 + 3×20 + 2×50 = 190', a2:'B: 5×5 + 1×20 = 45|B: 5×5 + 1×20 = 45', a3:'C: 4×5 + 1×20 = 40|C: 4×5 + 1×20 = 40', a4:'D: 5×5 = 25|D: 5×5 = 25',
  xa:'बस्ती और सूचकांक|Settlement and index'}),
F('चित्र 4. केन्द्रीयता के आधार पर बस्तियों का पदानुक्रम|Figure 4. Settlement hierarchy by centrality', 660, 270, [
  p('M330 20 L420 90 L240 90 Z', 'fl dk c2'), p('M240 98 L420 98 L510 168 L150 168 Z', 'fl c4'), p('M150 176 L510 176 L600 246 L60 246 Z', 'fl lt c1'),
  t(330, 76, 'o1', 's b'), t(330, 140, 'o2', 's b'), t(330, 218, 'o3', 's b'),
  t(440, 56, 'e1', 'l s'), t(530, 134, 'e2', 'l s'), t(610, 212, 'e3', 'l s')
], {o1:'A (190)|A (190)', o2:'B (45), C (40)|B (45), C (40)', o3:'D (25) और अन्य गाँव|D (25) and other villages',
  e1:'प्रथम श्रेणी: कम, बड़े|1st order: few, large', e2:'द्वितीय श्रेणी|2nd order', e3:'निम्न|Lower'},
  'ऊपर की श्रेणी में बस्तियाँ कम पर सेवाएँ अधिक; नीचे बस्तियाँ अधिक पर सेवाएँ कम।|Higher orders have fewer settlements but more services; lower orders have many settlements with few services.')
];

/* ---------- 10. नगरों का कार्यात्मक वर्गीकरण ---------- */
var MF = [['A', 12], ['B', 18], ['C', 35], ['D', 15], ['E', 20], ['F', 14]];
N[9] = {
hi:['नगरों का कार्यात्मक वर्गीकरण (हैरिस एवं नेल्सन)', [
"हर नगर कई कार्य करता है—व्यापार, उद्योग, परिवहन, प्रशासन, शिक्षा, धार्मिक या पर्यटन सेवाएँ—पर प्रायः किसी एक या दो कार्यों में वह विशेष रूप से आगे होता है। कार्यात्मक वर्गीकरण का उद्देश्य नगरों को उनके प्रमुख कार्य के आधार पर समूहों में बाँटना है, जैसे औद्योगिक नगर, व्यापारिक नगर, प्रशासनिक नगर, परिवहन नगर या धार्मिक-पर्यटन नगर। इसका आधार प्रायः विभिन्न आर्थिक गतिविधियों में लगे कर्मियों (कार्यशील जनसंख्या) का प्रतिशत होता है, जो जनगणना से मिलता है। उत्तराखंड में ऋषिकेश और हरिद्वार धार्मिक-पर्यटन, रुद्रपुर और पंतनगर औद्योगिक तथा देहरादून प्रशासनिक-शैक्षिक कार्यों के उदाहरण माने जा सकते हैं।",
"हैरिस की विधि (1943) (चित्र 4): अमेरिकी भूगोलवेत्ता चॉन्सी डी. हैरिस ने संयुक्त राज्य अमेरिका के नगरों का वर्गीकरण किया। उन्होंने हर कार्य के लिए रोज़गार के प्रतिशत की कुछ निश्चित न्यूनतम सीमाएँ अनुभव के आधार पर तय कीं; जो नगर किसी कार्य की सीमा पार करता, उसे उस वर्ग में रखा गया। इस प्रकार उन्होंने निर्माण (मैन्युफ़ैक्चरिंग), खुदरा व्यापार, थोक व्यापार, परिवहन, खनन, विश्वविद्यालय, रिसॉर्ट-सेवानिवृत्ति और विविध (डाइवर्सिफ़ाइड) जैसे वर्ग बनाए। विधि सरल थी, पर उसकी कमी यह थी कि सीमाएँ व्यक्तिगत निर्णय पर आधारित थीं और हर नगर को केवल एक वर्ग में रखा गया।",
"नेल्सन की विधि (1955) (चित्र 1 और 2): हॉवर्ड जे. नेल्सन ने सांख्यिकीय और अधिक वस्तुनिष्ठ विधि दी। हर कार्य के लिए सभी नगरों में कर्मियों के प्रतिशत का माध्य (औसत, M) और मानक विचलन (σ) निकाला जाता है। जिस नगर में किसी कार्य का प्रतिशत M + 1σ से अधिक हो, उसे उस कार्य में विशिष्ट (स्पेशलाइज़्ड) माना जाता है। विशेषज्ञता की मात्रा σ की इकाइयों में बताई जाती है: M + 1σ से अधिक पर श्रेणी 1, M + 2σ से अधिक पर श्रेणी 2, M + 3σ से अधिक पर श्रेणी 3। एक नगर कई कार्यों में एक साथ विशिष्ट हो सकता है, जैसे ‘Mf2 T1’, और जो नगर किसी कार्य में M + 1σ पार नहीं करता, उसे ‘विविध’ कहा जाता है।",
"उदाहरण (काल्पनिक, 6 नगर): निर्माण उद्योग में कर्मियों का प्रतिशत: A 12, B 18, C 35, D 15, E 20, F 14। माध्य M = 114 ÷ 6 = 19। माध्य से विचलन: −7, −1, 16, −4, 1, −5; उनके वर्ग: 49, 1, 256, 16, 1, 25; योग 348। σ = √(348 ÷ 6) = √58 ≈ 7.6। अतः M + 1σ ≈ 26.6, M + 2σ ≈ 34.2 और M + 3σ ≈ 41.8। नगर C (35%) M + 2σ से अधिक है, इसलिए वह निर्माण कार्य में श्रेणी 2 का विशिष्ट नगर है (Mf2)। इसे z-मान से भी लिखा जा सकता है: (35 − 19) ÷ 7.6 ≈ 2.1।",
"दूसरा कार्य: व्यापार में प्रतिशत: A 14, B 25, C 10, D 12, E 16, F 13। M = 90 ÷ 6 = 15; विचलन −1, 10, −5, −3, 1, −2; वर्गों का योग 140; σ = √(140 ÷ 6) ≈ 4.8। M + 1σ ≈ 19.8 और M + 2σ ≈ 24.7। नगर B (25%) M + 2σ से ठीक ऊपर है, अतः वह व्यापार में श्रेणी 2 (T2) है। शेष चार नगर A, D, E और F किसी भी कार्य में M + 1σ पार नहीं करते, इसलिए वे ‘विविध’ नगर हैं। यही प्रक्रिया परिवहन, सेवा, प्रशासन आदि सभी कार्यों के लिए दोहराएँ और अंत में हर नगर का संकेत (जैसे Mf2, T2, D) लिखें।",
"मानचित्रण और व्याख्या (चित्र 3): नगरों को उनके प्रमुख कार्य के अनुसार अलग-अलग रंग या आकार के प्रतीकों से मानचित्र पर दिखाएँ और प्रतीक का आकार जनसंख्या के अनुपात में रखें। व्याख्या में लिखें कि औद्योगिक नगर कच्चे माल, ऊर्जा या औद्योगिक गलियारे के पास क्यों हैं, व्यापारिक नगर सड़कों के संगम पर क्यों, और धार्मिक नगर नदी-तटों या तीर्थ मार्गों पर क्यों। नेल्सन की विधि की सीमा भी लिखें: माध्य और σ केवल अध्ययन किए गए नगरों के समूह पर निर्भर करते हैं, इसलिए समूह बदलने पर वर्गीकरण बदल सकता है; और सामान्य वितरण की मान्यता हर कार्य पर लागू नहीं होती।",
"प्रायोगिक फ़ाइल और साइबर सुरक्षा: फ़ाइल में नगरों की सूची, कार्य-वार कर्मियों के प्रतिशत की सारणी, हर कार्य के M और σ की गणना, नगरों के संकेत, वितरण का आरेख और मानचित्र लगाएँ। कर्मियों के आँकड़े भारत की जनगणना की आधिकारिक वेबसाइट से लें। स्प्रेडशीट में माध्य के लिए AVERAGE और जनसंख्या मानक विचलन के लिए STDEV.P फ़ंक्शन प्रयोग कर सकते हैं। ईमेल या संदेश में आए अनजान अटैचमेंट न खोलें और अपनी फ़ाइल का नियमित बैकअप रखें। इस नोट के नगर और प्रतिशत काल्पनिक हैं।"
]],
en:['Functional classification of towns (Harris and Nelson)', [
"Every town performs many functions (trade, industry, transport, administration, education, religious or tourist services), but it is usually especially strong in one or two of them. The aim of functional classification is to group towns by their main function, such as industrial towns, trading towns, administrative towns, transport towns or religious-tourist towns. It is usually based on the percentage of workers (the working population) engaged in different economic activities, as given by the census. In Uttarakhand, Rishikesh and Haridwar can be taken as examples of religious-tourist functions, Rudrapur and Pantnagar of industrial functions, and Dehradun of administrative and educational ones.",
"Harris's method (1943) (Figure 4): the American geographer Chauncy D. Harris classified the cities of the United States. For each function he fixed certain minimum percentages of employment from experience; a city that crossed the limit for a function was placed in that class. In this way he made classes such as manufacturing, retail trade, wholesale trade, transport, mining, university, resort-retirement and diversified. The method was simple, but its weakness was that the limits rested on personal judgement and each city was placed in only one class.",
"Nelson's method (1955) (Figures 1 and 2): Howard J. Nelson gave a statistical and more objective method. For each function, the mean (average, M) and standard deviation (σ) of the percentage of workers across all towns are worked out. A town whose percentage in a function exceeds M + 1σ is taken as specialised in that function. The degree of specialisation is stated in units of σ: above M + 1σ is grade 1, above M + 2σ grade 2, above M + 3σ grade 3. A town can be specialised in several functions at once, such as ‘Mf2 T1’, and a town that does not cross M + 1σ in any function is called ‘diversified’.",
"Example (imaginary, 6 towns): percentage of workers in manufacturing: A 12, B 18, C 35, D 15, E 20, F 14. Mean M = 114 ÷ 6 = 19. Deviations from the mean: −7, −1, 16, −4, 1, −5; their squares: 49, 1, 256, 16, 1, 25; sum 348. σ = √(348 ÷ 6) = √58 ≈ 7.6. So M + 1σ ≈ 26.6, M + 2σ ≈ 34.2 and M + 3σ ≈ 41.8. Town C (35%) is above M + 2σ, so it is a grade-2 specialised manufacturing town (Mf2). This can also be written as a z-value: (35 − 19) ÷ 7.6 ≈ 2.1.",
"A second function: percentage in trade: A 14, B 25, C 10, D 12, E 16, F 13. M = 90 ÷ 6 = 15; deviations −1, 10, −5, −3, 1, −2; sum of squares 140; σ = √(140 ÷ 6) ≈ 4.8. M + 1σ ≈ 19.8 and M + 2σ ≈ 24.7. Town B (25%) is just above M + 2σ, so it is grade 2 in trade (T2). The other four towns, A, D, E and F, do not cross M + 1σ in either function, so they are ‘diversified’ towns. Repeat the same process for all functions (transport, services, administration and so on), and finally write the code of each town (such as Mf2, T2, D).",
"Mapping and interpretation (Figure 3): show the towns on a map with symbols of different colours or shapes for their main function, with symbol size in proportion to population. In the interpretation, explain why industrial towns lie near raw materials, energy or an industrial corridor, why trading towns lie at road junctions, and why religious towns lie on river banks or pilgrim routes. Note the limits of Nelson's method too: the mean and σ depend only on the group of towns studied, so the classification can change if the group changes, and the assumption of a normal distribution does not fit every function.",
"The practical file and cyber security: include in the file the list of towns, a table of the percentage of workers by function, the calculation of M and σ for each function, the code of each town, a diagram of the distribution and a map. Take worker data from the official website of the Census of India. In a spreadsheet you can use AVERAGE for the mean and STDEV.P for the population standard deviation. Do not open unknown attachments received by email or message, and back up your file regularly. The towns and percentages in this note are imaginary."
]]};
function my(z){ return 250 - z * 5; }
G[9] = [
F('चित्र 1. निर्माण कार्य में कर्मियों का प्रतिशत, M और σ (काल्पनिक)|Figure 1. Manufacturing workers (%), M and σ (imaginary)', 660, 300, [
  axes(80, 30, 570, 250),
  MF.map(function(q, i){ var X = 125 + i * 80; return r(X - 22, my(q[1]), 44, q[1] * 5, q[0] === 'C' ? 'fl dk c2' : 'fl c1') + x(X, my(q[1]) - 6, String(q[1]), 's b') + x(X, 270, q[0], 'b'); }).join(''),
  [[19, 'M = 19'], [26.6, 'M + 1σ'], [34.2, 'M + 2σ']].map(function(q){ return l(80, my(q[0]), 570, my(q[0]), 'k d') + x(576, my(q[0]) + 5, q[1], 'l s'); }).join(''),
  [0, 10, 20, 30, 40].map(function(z){ return l(76, my(z), 80, my(z)) + x(72, my(z) + 5, String(z), 'r s'); }).join(''),
  v(30, 140, 'ya', 's'), t(350, 292, 'xa', 's')
], {ya:'कर्मी (%)|Workers (%)', xa:'नगर|Town'},
  'नगर C, M + 2σ (34.2) से ऊपर है: Mf2।|Town C lies above M + 2σ (34.2): Mf2.'),
F('चित्र 2. नेल्सन की विशेषज्ञता श्रेणियाँ|Figure 2. Nelson’s grades of specialisation', 660, 260, [
  p('M40 220 C150 218 220 60 330 40 C440 60 510 218 620 220 Z', 'fl lt c1'),
  l(40, 220, 620, 220, 'k'),
  [[330, 'M'], [400, '+1σ'], [470, '+2σ'], [540, '+3σ']].map(function(q){ return l(q[0], 30, q[0], 220, 'k d') + x(q[0], 240, q[1], 's b'); }).join(''),
  t(365, 120, 'g0', 's'), t(435, 120, 'g1', 's b'), t(505, 120, 'g2', 's b'), t(580, 120, 'g3', 's b'),
  t(180, 120, 'n', 's')
], {g0:'सामान्य|Normal', g1:'श्रेणी 1|Grade 1', g2:'श्रेणी 2|Grade 2', g3:'श्रेणी 3|Grade 3', n:'अधिकांश नगर|Most towns'},
  'M + 1σ से ऊपर का भाग विशिष्ट (स्पेशलाइज़्ड) माना जाता है।|The part above M + 1σ is treated as specialised.'),
F('चित्र 3. कार्यात्मक नगरों का मानचित्रण (सांकेतिक)|Figure 3. Mapping functional towns (schematic)', 660, 300, [
  p('M40 60 L220 30 L420 50 L600 40 L620 220 L400 260 L180 250 L50 220 Z', 'fl lt c0'),
  p('M60 200 C200 170 320 190 600 120', 't'), p('M300 40 L340 250', 't d'),
  c(330, 180, 18, 'fl c2'), r(140, 160, 30, 30, 'fl c1'), p('M480 90 L500 125 L460 125 Z', 'fl c3'),
  c(250, 90, 9, 'fl lt c4'), c(540, 200, 9, 'fl lt c4'), c(420, 230, 7, 'fl lt c4'),
  c(480, 278, 7, 'fl c2'), t(492, 283, 'k1', 'l s'), r(150, 272, 14, 14, 'fl c1'), t(170, 283, 'k2', 'l s'),
  p('M330 270 L338 285 L322 285 Z', 'fl c3'), t(344, 283, 'k3', 'l s'), c(60, 278, 6, 'fl lt c4'), t(72, 283, 'k4', 'l s')
], {k1:'औद्योगिक (Mf)|Industrial (Mf)', k2:'व्यापारिक (T)|Trade (T)', k3:'धार्मिक-पर्यटन|Religious-tourist', k4:'विविध|Diversified'},
  'प्रतीक का रंग/आकार कार्य दिखाता है और प्रतीक का माप जनसंख्या।|Symbol colour/shape shows function and symbol size shows population.'),
F('चित्र 4. हैरिस और नेल्सन की विधियों की तुलना|Figure 4. Harris and Nelson methods compared', 660, 250, [
  box(20, 20, 300, 50, 'fl c4', 'h', 'hb'), box(340, 20, 300, 50, 'fl c1', 'n', 'nb'),
  [['h1', 'n1'], ['h2', 'n2'], ['h3', 'n3']].map(function(q, i){ var y = 84 + i * 54;
    return r(20, y, 300, 44, 'fl lt c4', 6) + t(170, y + 28, q[0], 's') + r(340, y, 300, 44, 'fl lt c1', 6) + t(490, y + 28, q[1], 's'); }).join('')
], {h:'हैरिस (1943)|Harris (1943)', hb:'अमेरिकी नगर|US cities', n:'नेल्सन (1955)|Nelson (1955)', nb:'सांख्यिकीय|statistical',
  h1:'निश्चित रोज़गार-सीमाएँ|Fixed employment limits', n1:'माध्य + मानक विचलन|Mean + standard deviation',
  h2:'सीमाएँ अनुभव पर आधारित|Limits based on judgement', n2:'वस्तुनिष्ठ, दोहराने योग्य|Objective, repeatable',
  h3:'हर नगर एक वर्ग में|Each town in one class', n3:'कई कार्य, श्रेणी 1–3|Several functions, grades 1–3'})
];

/* मौखिकी (वाइवा) के संभावित प्रश्न */
N[6].hi[1].push("मौखिकी के संभावित प्रश्न: (1) ज़िफ के नियम का सूत्र लिखिए। (2) लघुगणकीय ग्राफ़ पर कोटि-आकार वितरण सीधी रेखा क्यों बनाता है? (3) प्रमुख नगर किसे कहते हैं और प्रमुखता सूचकांक कैसे निकालते हैं? (4) q का मान 1 से अधिक होने का क्या अर्थ है? (5) बेरी के तीन प्रकार के वितरण कौन-से हैं?");
N[6].en[1].push("Possible viva questions: (1) write the formula of Zipf's rule. (2) Why does a rank-size distribution form a straight line on a log-log graph? (3) What is a primate city, and how is the primacy index worked out? (4) What does a value of q above 1 mean? (5) What are Berry's three types of distribution?");
N[8].hi[1].push("मौखिकी के संभावित प्रश्न: (1) केन्द्रीयता और जनसंख्या आकार में क्या अंतर है? (2) थ्रेशोल्ड और रेंज का अर्थ बताइए। (3) लॉश के नगर-समृद्ध और नगर-विरल क्षेत्र कैसे बनते हैं? (4) स्थान-गुणांक में दुर्लभ सेवा का भार अधिक क्यों होता है? (5) पर्वतीय क्षेत्रों में बाज़ार-क्षेत्र षट्भुजाकार क्यों नहीं होते?");
N[8].en[1].push("Possible viva questions: (1) how does centrality differ from population size? (2) Explain threshold and range. (3) How do Lösch's city-rich and city-poor sectors arise? (4) Why does a scarce service carry more weight in the location coefficient? (5) Why are market areas not hexagonal in hill regions?");
})(window.BHUGOL = window.BHUGOL || {});
