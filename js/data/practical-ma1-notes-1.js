/* भूगोल अध्ययन — MA सेमेस्टर I प्रायोगिक: टॉपिक 1–5 के नोट्स और चित्र
 * (भू-आकृतियों का मानचित्रण; सांख्यिकीय विधियाँ)। टॉपिक 6–11: practical-ma1-notes-2.js।
 * BHUGOL.PRACTICAL.ma1.notes[i] = {hi:[शीर्षक, [अनुच्छेद…]], en:[title, [paragraphs…]]}; .figs[i] = [चित्र…]।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK) and practical-ma1.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma1;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;
var N = P.notes = P.notes || [], G = P.figs = P.figs || [];

/* दो पंक्तियों वाला डिब्बा */
function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}

/* ---------- 1. उच्चावच, ढाल मानचित्र एवं परिच्छेदिका (GIS) ---------- */
N[0] = {
hi:['GIS में उच्चावच मानचित्र, ढाल मानचित्र एवं उच्चावच परिच्छेदिका', [
"यह प्रैक्टिकल स्थलाकृतिक मानचित्र (टोपोशीट) पर दी गई ऊँचाई की सूचना को कंप्यूटर में लाकर तीन उत्पाद बनाना सिखाता है—उच्चावच मानचित्र, ढाल मानचित्र और उच्चावच परिच्छेदिका। BA में यही कार्य हाथ से समोच्च रेखाओं की सहायता से किया जाता था; यहाँ वही विचार GIS (भौगोलिक सूचना तंत्र) के उपकरणों से तेज़ी और शुद्धता से किया जाता है। अभ्यास के लिए QGIS जैसा कोई निःशुल्क, मुक्त-स्रोत सॉफ़्टवेयर पर्याप्त है।",
"कार्य-प्रवाह (चित्र 1): (1) आधार सामग्री—भारतीय सर्वेक्षण विभाग की 1:50,000 टोपोशीट का स्कैन, या उसी क्षेत्र का डिजिटल ऊँचाई मॉडल (DEM), जैसे SRTM या CartoDEM, जो सरकारी पोर्टलों से वैध रूप से मिलता है। (2) भू-संदर्भण (जियोरेफ़रेंसिंग)—स्कैन की गई शीट पर ग्रिड के कोनों जैसे कम से कम चार ज्ञात नियंत्रण बिन्दु (GCP) चुनकर उन्हें अक्षांश-देशांतर देना और एक प्रक्षेप (जैसे UTM) तय करना। (3) अंकीकरण—समोच्च रेखाओं को रेखा-परत (लाइन लेयर) के रूप में खींचना और हर रेखा के गुण-सारणी में उसकी ऊँचाई लिखना; बिन्दु-ऊँचाइयों को बिन्दु-परत में रखना। (4) DEM बनाना—इन रेखाओं और बिन्दुओं से TIN या इंटरपोलेशन विधि द्वारा एक रास्टर बनाना, जिसकी हर कोशिका (पिक्सेल) में ऊँचाई का मान होता है।",
"उच्चावच मानचित्र: DEM को ऊँचाई के वर्गों में बाँटकर हर वर्ग को अलग रंग दिया जाता है; इसे ऊँचाई-वर्ण विधि (लेयर टिंट) कहते हैं। सामान्यतः निचले भाग हरे, मध्यम ऊँचाई पीले-भूरे और ऊँचे भाग गहरे भूरे या सफ़ेद रंग में दिखाए जाते हैं। फिर ‘हिलशेड’ उपकरण से एक छाया-परत बनाई जाती है, मानो उत्तर-पश्चिम से 45° ऊँचाई पर प्रकाश पड़ रहा हो; इसे थोड़ी पारदर्शिता के साथ रंगीन परत के नीचे रखने पर पहाड़ियाँ और घाटियाँ उभरी हुई दिखती हैं। वर्ग-अंतराल ऐसा चुनें कि क्षेत्र का उच्चावच स्पष्ट दिखे—मैदान में 20 मी और पर्वतीय क्षेत्र में 200 मी तक।",
"ढाल मानचित्र (चित्र 3): GIS का ‘स्लोप’ उपकरण हर कोशिका के लिए आसपास की कोशिकाओं की ऊँचाई के अंतर से ढाल निकालता है, जो अंश (डिग्री) या प्रतिशत में हो सकता है (प्रतिशत ढाल = ऊँचाई का अंतर ÷ क्षैतिज दूरी × 100)। परिणाम को वर्गों में बाँटें, जैसे 0–5° मंद, 5–15° मध्यम, 15–30° तीव्र और 30° से अधिक अति तीव्र। हाथ से विधि समझने के लिए वेंटवर्थ विधि याद रखें: मानचित्र पर ग्रिड बनाकर हर वर्ग की रेखाओं को समोच्च रेखाएँ जितनी बार काटती हैं (N) वह गिना जाता है, और औसत ढाल tan θ = (N × समोच्च अंतराल) ÷ (0.637 × वर्ग में रेखाओं की कुल लंबाई) से निकलता है; 0.637 वह गुणांक है जो रेखाओं के समोच्च से तिरछा कटने का प्रभाव ठीक करता है।",
"उच्चावच परिच्छेदिका (चित्र 2): मानचित्र पर दो बिन्दुओं A और B के बीच एक खंड-रेखा खींचें। GIS में ‘प्रोफ़ाइल’ उपकरण या प्लगइन इस रेखा पर DEM के मान पढ़कर दूरी-ऊँचाई आलेख बना देता है। हाथ से बनाने पर खंड-रेखा को समोच्च रेखाएँ जहाँ काटती हैं, उन बिन्दुओं को नीचे खींचे गए आलेख पर उनकी ऊँचाई तक उतारकर जोड़ते हैं। ऊर्ध्वाधर मापक प्रायः क्षैतिज मापक से बड़ा रखा जाता है, ताकि उच्चावच दिखाई दे; इनका अनुपात ऊर्ध्वाधर अतिशयोक्ति कहलाता है। जैसे क्षैतिज मापक 1:50,000 और ऊर्ध्वाधर मापक 1:5,000 हो तो अतिशयोक्ति 10 गुना है। परिच्छेदिका से ढाल का रूप (उत्तल, अवतल, सीधा), घाटी की आकृति (V या U) और जल-विभाजक की स्थिति पहचानी जाती है।",
"मानचित्र को पूरा करना: हर मानचित्र पर शीर्षक, उत्तर दिशा, मापक-पट्टी, लेजेंड, निर्देशांक-ग्रिड, आँकड़ों का स्रोत (जैसे ‘SRTM DEM, 30 मी’) और तैयारकर्ता का नाम दें। सॉफ़्टवेयर के ‘प्रिंट लेआउट’ से मानचित्र को PDF या चित्र के रूप में निर्यात करें।",
"व्याख्या और सावधानियाँ: फ़ाइल में लिखें कि क्षेत्र की अधिकतम व न्यूनतम ऊँचाई कितनी है, उच्चावच किस दिशा में बढ़ता है, तीव्र ढाल कहाँ हैं और उनका भू-स्खलन, कृषि या बस्ती से क्या संबंध है। सावधानियाँ: सभी परतें एक ही प्रक्षेप में हों; DEM की कोशिका-आकार (जैसे 30 मी) से छोटे विवरण की अपेक्षा न करें; ढाल निकालते समय ऊँचाई और दूरी की इकाई समान हो; और केवल वैध, सार्वजनिक स्रोतों से आँकड़े लें, अनजान वेबसाइटों से फ़ाइलें डाउनलोड न करें।"
]],
en:['Relief map, slope map and relief profile in GIS', [
"This practical teaches how to bring the height information of a topographical sheet into the computer and make three products from it: a relief map, a slope map and a relief profile. At BA level the same work was done by hand from contours; here the same ideas are carried out faster and more accurately with GIS (Geographical Information System) tools. A free, open-source program such as QGIS is enough for practice.",
"Workflow (Figure 1): (1) Base material: a scan of a 1:50,000 Survey of India topographical sheet, or a digital elevation model (DEM) of the same area, such as SRTM or CartoDEM, obtained lawfully from government portals. (2) Georeferencing: choose at least four known ground control points (GCPs), such as grid corners, on the scanned sheet, give them latitude and longitude, and fix a projection (such as UTM). (3) Digitising: trace the contours as a line layer and enter each line’s height in its attribute table; keep spot heights in a point layer. (4) Building a DEM: from these lines and points, make a raster by TIN or interpolation, in which every cell (pixel) holds a height value.",
"Relief map: the DEM is divided into height classes and each class is given its own colour; this is the layer-tint method. Usually low ground is green, middle heights yellow-brown and high ground dark brown or white. A shaded layer is then made with the hillshade tool, as if light falls from the north-west at 45° altitude; placed beneath the colour layer with some transparency, it makes hills and valleys stand out. Choose a class interval that shows the relief clearly: about 20 m in plains and up to 200 m in mountains.",
"Slope map (Figure 3): the GIS slope tool calculates the slope of each cell from the height differences with its neighbouring cells, in degrees or per cent (per cent slope = height difference ÷ horizontal distance × 100). Group the result into classes such as 0–5° gentle, 5–15° moderate, 15–30° steep and over 30° very steep. To understand the manual method, remember Wentworth’s method: draw a grid on the map, count how many times the contours cross the grid lines in each square (N), and find the average slope from tan θ = (N × contour interval) ÷ (0.637 × total length of grid lines in the square); 0.637 is a factor that corrects for the lines crossing contours at an angle.",
"Relief profile (Figure 2): draw a section line between two points A and B on the map. In GIS, a profile tool or plug-in reads the DEM values along this line and draws a distance-height graph. By hand, the points where contours cross the section line are dropped onto a graph below at their heights and joined. The vertical scale is usually made larger than the horizontal scale so that the relief can be seen; their ratio is the vertical exaggeration. For example, with a horizontal scale of 1:50,000 and a vertical scale of 1:5,000, the exaggeration is 10 times. A profile reveals the shape of slopes (convex, concave, straight), the form of valleys (V or U) and the position of water divides.",
"Finishing the map: give every map a title, north arrow, scale bar, legend, coordinate grid, data source (for example ‘SRTM DEM, 30 m’) and the name of the person who prepared it. Export the map as a PDF or image from the software’s print layout.",
"Interpretation and precautions: in the file, state the maximum and minimum heights, the direction in which relief rises, where the steep slopes are and how they relate to landslides, farming or settlement. Precautions: keep all layers in the same projection; do not expect detail finer than the DEM cell size (such as 30 m); use the same units for height and distance when calculating slope; and take data only from lawful public sources, never downloading files from unknown websites."
]]};
G[0] = [
F('चित्र 1. GIS में उच्चावच विश्लेषण का कार्य-प्रवाह|Figure 1. Workflow of relief analysis in GIS', 660, 230, [
  box(8, 20, 140, 58, 'fl lt c1', 'b1a', 'b1b'), box(175, 20, 140, 58, 'fl lt c1', 'b2a', 'b2b'),
  box(342, 20, 140, 58, 'fl lt c1', 'b3a', 'b3b'), box(510, 20, 140, 58, 'fl lt c4', 'b4a', 'b4b'),
  a(148, 49, 173, 49), a(315, 49, 340, 49), a(482, 49, 508, 49),
  l(580, 78, 580, 118), l(110, 118, 580, 118), a(110, 118, 110, 158), a(330, 118, 330, 158), a(550, 118, 550, 158),
  box(10, 160, 200, 58, 'fl lt c6', 'o1a', 'o1b'), box(230, 160, 200, 58, 'fl lt c2', 'o2a', 'o2b'), box(450, 160, 200, 58, 'fl lt c7', 'o3a', 'o3b')
], {b1a:'टोपोशीट|Topo sheet', b1b:'स्कैन या DEM|scan, or a DEM', b2a:'भू-संदर्भण|Georeference', b2b:'GCP व प्रक्षेप|GCPs, projection',
  b3a:'अंकीकरण|Digitise', b3b:'समोच्च, बिन्दु-ऊँचाई|contours, spot heights', b4a:'DEM बनाना|Build DEM', b4b:'TIN / इंटरपोलेशन|TIN / interpolation',
  o1a:'उच्चावच मानचित्र|Relief map', o1b:'ऊँचाई-वर्ण + हिलशेड|layer tints + hillshade', o2a:'ढाल मानचित्र|Slope map', o2b:'अंश या प्रतिशत में|degrees or per cent',
  o3a:'उच्चावच परिच्छेदिका|Relief profile', o3b:'खंड-रेखा पर ऊँचाई|heights along a section'}),
F('चित्र 2. समोच्च रेखाओं से उच्चावच परिच्छेदिका|Figure 2. Relief profile from contours', 660, 405, [
  e(300, 95, 240, 80, 't'), e(300, 95, 180, 62, 't'), e(300, 95, 115, 44, 't'), e(300, 95, 55, 24, 't'),
  x(544, 88, '100', 'l s'), x(484, 88, '200', 'l s'), x(419, 88, '300', 'l s'), x(359, 88, '400', 'l s'),
  l(40, 95, 580, 95, 'k'), c(300, 95, 3.5, 'dt'), x(300, 84, '438', 's'), x(28, 100, 'A', 'b'), x(594, 100, 'B', 'b'),
  [60, 120, 185, 245, 355, 415, 480, 540].map(function(q, i){ var y = [330, 290, 250, 210, 210, 250, 290, 330][i]; return l(q, 98, q, y, 't d'); }).join(''),
  p('M40 346 L60 330 L120 290 L185 250 L245 210 L300 195 L355 210 L415 250 L480 290 L540 330 L580 346 L580 370 L40 370 Z', 'fl lt c2'),
  l(30, 205, 30, 370), l(30, 370, 600, 370),
  [0, 100, 200, 300, 400].map(function(z){ var y = 370 - z * 0.4; return l(26, y, 30, y) + x(22, y + 4, String(z), 'r s'); }).join(''),
  x(28, 388, 'A', 'b'), x(580, 388, 'B', 'b'), t(330, 388, 'dist', 's'), t(36, 194, 'ht', 'l s')
], {dist:'खंड-रेखा AB पर दूरी|Distance along AB', ht:'ऊँचाई (मी)|Height (m)'},
  'ऊपर: समोच्च रेखाएँ (मी) और खंड-रेखा AB; नीचे: कटान-बिन्दुओं को उनकी ऊँचाई तक उतारकर बनी परिच्छेदिका। ऊर्ध्वाधर अतिशयोक्ति = क्षैतिज मापक का हर ÷ ऊर्ध्वाधर मापक का हर।|Top: contours (m) and section line AB; bottom: the profile made by dropping each crossing to its height. Vertical exaggeration = horizontal scale denominator ÷ vertical scale denominator.'),
F('चित्र 3. ढाल मानचित्र के वर्ग (सांकेतिक)|Figure 3. Slope map classes (schematic)', 660, 260, [
  [[0,0,1,1,2,3],[0,1,1,2,3,3],[0,0,1,2,2,3],[0,0,0,1,1,2]].map(function(row, j){ return row.map(function(k, i){ return r(30 + i * 50, 30 + j * 50, 50, 50, 'fl ' + ['c6', 'c4', 'c2', 'c8'][k]); }).join(''); }).join(''),
  r(30, 30, 300, 200, 'k'),
  r(380, 34, 26, 20, 'fl c6'), t(416, 49, 'k1', 'l s'), r(380, 70, 26, 20, 'fl c4'), t(416, 85, 'k2', 'l s'),
  r(380, 106, 26, 20, 'fl c2'), t(416, 121, 'k3', 'l s'), r(380, 142, 26, 20, 'fl c8'), t(416, 157, 'k4', 'l s'),
  t(380, 200, 'wf', 'l s'), x(380, 222, 'tan θ = (N × CI) ÷ (0.637 × L)', 'l s')
], {k1:'0–5°: मंद|0–5°: gentle', k2:'5–15°: मध्यम|5–15°: moderate', k3:'15–30°: तीव्र|15–30°: steep', k4:'30° से अधिक: अति तीव्र|over 30°: very steep',
  wf:'हाथ से औसत ढाल (वेंटवर्थ):|Manual mean slope (Wentworth):'},
  'हर वर्ग DEM की एक कोशिका-समूह को दर्शाता है; दाईं ओर (पहाड़ी की ओर) ढाल बढ़ता है। CI = समोच्च अंतराल, L = वर्ग में ग्रिड-रेखाओं की लंबाई।|Each square stands for a group of DEM cells; slope increases to the right (towards the hill). CI = contour interval, L = length of grid lines in the square.')
];

/* ---------- 2. पोलिश लीजेंड प्रणाली ---------- */
N[1] = {
hi:['पोलिश लीजेंड प्रणाली द्वारा भू-आकृतिक मानचित्र', [
"भू-आकृतिक मानचित्र वह विशेष मानचित्र है जो केवल ऊँचाई नहीं, बल्कि भू-आकृतियों का रूप, आकार, उत्पत्ति और आयु भी दिखाता है। स्थलाकृतिक मानचित्र बताता है कि ‘कहाँ कितना ऊँचा है’, जबकि भू-आकृतिक मानचित्र बताता है कि ‘वहाँ कौन-सी भू-आकृति है, वह कैसे बनी और कब बनी’। ऐसे मानचित्र भू-स्खलन संभावित क्षेत्रों, बाढ़ मैदान, सड़क-योजना और भूमि उपयोग नियोजन में बहुत उपयोगी हैं।",
"पोलिश लीजेंड प्रणाली: बीसवीं सदी के मध्य में पोलैंड के भू-आकृतिविदों, विशेषकर एम. क्लिमाशेव्स्की, ने विस्तृत भू-आकृतिक मानचित्रण के लिए एक व्यवस्थित लीजेंड विकसित किया। बाद में अंतरराष्ट्रीय भूगोल संघ (IGU) के भू-आकृतिक सर्वेक्षण एवं मानचित्रण आयोग की चर्चाओं में भी इस प्रकार के लीजेंड पर विचार हुआ। इस प्रणाली का मूल विचार यह है कि एक ही मानचित्र पर हर भू-आकृति की चार-पाँच विशेषताएँ एक साथ पढ़ी जा सकें।",
"लीजेंड के घटक (चित्र 1): (1) आकृति-विवरण (मॉर्फोग्राफी)—भू-आकृति का बाहरी रूप, जैसे कगार, शिखर-रेखा, शंकु, सीढ़ी (वेदिका), जिसे रेखा-चिह्नों और प्रतीकों से दिखाया जाता है। (2) आकृति-मापन (मॉर्फोमेट्री)—ऊँचाई, सापेक्ष ऊँचाई, ढाल और कगार की ऊँचाई, जो अंकों या चिह्न के आकार से बताए जाते हैं। (3) उत्पत्ति (मॉर्फोजेनेसिस)—भू-आकृति किस प्रक्रम से बनी: अंतर्जात (विवर्तनिक, ज्वालामुखी) या बहिर्जात (अनाच्छादन, नदी, हिमनद, पवन, कार्स्ट, समुद्री) अथवा मानवकृत; यह प्रायः रंग से दिखाई जाती है, अर्थात हर उत्पत्ति-समूह का अपना रंग होता है। (4) आयु (मॉर्फोक्रोनोलॉजी)—भू-आकृति कब बनी, जिसे उसी रंग की हल्की-गहरी छाया या अक्षर-संकेत से दिखाते हैं। (5) शैल-संरचना—नीचे की चट्टान या निक्षेप का प्रकार, जिसे पृष्ठभूमि के प्रतिरूप से दिखाया जा सकता है।",
"मानचित्र बनाने के चरण: (1) आधार मानचित्र—टोपोशीट या DEM से समोच्च रेखाएँ, अपवाह और मुख्य बस्तियाँ लें। (2) प्रारंभिक व्याख्या—उपग्रह चित्र, हवाई फ़ोटो, ढाल मानचित्र और उच्चावच परिच्छेदिकाओं से संभावित भू-आकृतियों की सीमाएँ खींचें। (3) क्षेत्र सर्वेक्षण—भू-आकृतियों की जाँच, निक्षेपों का अवलोकन, कगार की ऊँचाई का मापन और फ़ोटो। (4) वर्गीकरण—हर भू-आकृति को उत्पत्ति-समूह और आयु के अनुसार वर्ग दें। (5) अंतिम मानचित्र—GIS में बहुभुज (क्षेत्र), रेखा (कगार, शिखर) और बिन्दु (शंकु, झरना) परतें बनाकर लीजेंड के अनुसार रंग और चिह्न दें।",
"उदाहरण (चित्र 2): एक पर्वतीय नदी-घाटी के मानचित्र में बीच में नदी और उसका बाढ़ मैदान (नवीनतम नदीय भू-आकृति), उसके दोनों ओर ऊँची नदी-वेदिकाएँ (पुरानी नदीय भू-आकृति), एक सहायक नदी का जलोढ़ पंख और बाहर की ओर अनाच्छादन से बने पहाड़ी ढाल दिखते हैं। बाढ़ मैदान और वेदिका के बीच तथा वेदिका और पहाड़ी ढाल के बीच कगार-चिह्न (दाँतेदार रेखा) बनाए गए हैं, जिनके दाँते ढाल की ओर हैं। नदीय भू-आकृतियाँ एक रंग-परिवार में हैं; नई आकृति गहरी और पुरानी हल्की छाया में दिखाई जा सकती है।",
"व्याख्या: फ़ाइल में लिखें कि क्षेत्र में कौन-सी उत्पत्ति वाली भू-आकृतियाँ अधिक हैं, कौन-सी सबसे नई हैं, और कौन-से भाग बाढ़, भू-स्खलन या अपरदन के प्रति संवेदनशील हैं। जैसे निचली वेदिका और बाढ़ मैदान बाढ़ से प्रभावित हो सकते हैं, जबकि तीव्र पहाड़ी ढाल भू-स्खलन के लिए संवेदनशील हैं।",
"सावधानियाँ: विभिन्न देशों और संस्थाओं में भू-आकृतिक लीजेंड के रंग और चिह्न कुछ अलग होते हैं; अभ्यास में वही लीजेंड प्रयोग करें जो आपके शिक्षक ने दिया है और उसे मानचित्र के साथ लगाएँ। इस नोट के चित्र सांकेतिक हैं; उनके रंग किसी मानक तालिका की प्रतिलिपि नहीं, केवल विचार समझाने के लिए हैं। मानचित्र पर शीर्षक, मापक, उत्तर दिशा, स्रोत और सर्वेक्षण की तिथि अवश्य दें।"
]],
en:['Geomorphological map by the Polish Legend System', [
"A geomorphological map is a special map that shows not just height but also the form, size, origin and age of landforms. A topographical map tells ‘how high is each place’, whereas a geomorphological map tells ‘which landform is there, how it formed and when’. Such maps are very useful for landslide-prone areas, floodplains, road planning and land-use planning.",
"The Polish Legend System: in the mid-twentieth century Polish geomorphologists, especially M. Klimaszewski, developed a systematic legend for detailed geomorphological mapping. Legends of this kind were later also discussed by the International Geographical Union (IGU) commission on geomorphological survey and mapping. The basic idea of the system is that four or five characteristics of every landform can be read together on one map.",
"Components of the legend (Figure 1): (1) morphography, the outward form of the landform, such as a scarp, crest line, cone or terrace, shown with line signs and symbols; (2) morphometry, height, relative height, slope and scarp height, shown with figures or by the size of the sign; (3) morphogenesis, the process that formed the landform: endogenic (tectonic, volcanic), exogenic (denudational, fluvial, glacial, aeolian, karst, marine) or man-made, usually shown by colour, each genetic group having its own colour; (4) morphochronology, when the landform formed, shown by lighter or darker shades of the same colour or by letter codes; and (5) lithology, the type of underlying rock or deposit, which can be shown by a background pattern.",
"Steps in making the map: (1) base map: take contours, drainage and main settlements from a topographical sheet or DEM; (2) preliminary interpretation: draw the likely boundaries of landforms from satellite images, air photographs, slope maps and relief profiles; (3) field survey: check landforms, observe deposits, measure scarp heights and take photographs; (4) classification: assign each landform to a genetic group and an age; and (5) final map: in GIS, make polygon (areas), line (scarps, crests) and point (cones, springs) layers and give them colours and signs according to the legend.",
"Example (Figure 2): a map of a mountain river valley shows the river and its floodplain in the middle (the youngest fluvial landform), higher river terraces on both sides (older fluvial landforms), the alluvial fan of a tributary, and denudational hill slopes further out. Scarp signs (toothed lines) are drawn between the floodplain and the terrace and between the terrace and the hill slope, with the teeth pointing down the slope. Fluvial landforms are in one colour family; the younger form can be shown in a deeper shade and the older in a lighter one.",
"Interpretation: in the file, state which genetic types of landforms dominate, which are the youngest, and which parts are sensitive to floods, landslides or erosion. For example, the lower terrace and the floodplain may be affected by floods, while steep hill slopes are sensitive to landslides.",
"Precautions: the colours and signs of geomorphological legends differ somewhat between countries and institutions; in practice, use the legend given by your teacher and attach it to the map. The figures in this note are schematic; their colours are not copied from any standard table and only explain the idea. Always give the title, scale, north direction, source and date of survey on the map."
]]};
function scarp(x0, y0, y1, dx){ var s = l(x0, y0, x0, y1, 'k'); for (var y = y0 + 6; y < y1; y += 14) s += l(x0, y, x0 + dx, y + 4, 'k'); return s; }
G[1] = [
F('चित्र 1. पोलिश लीजेंड के घटक|Figure 1. Components of the Polish legend', 660, 222, [
  box(210, 8, 240, 44, 'fl c4', 'top'),
  l(330, 52, 330, 74), l(70, 74, 590, 74), [70, 200, 330, 460, 590].map(function(q){ return a(q, 74, q, 96); }).join(''),
  box(8, 98, 124, 116, 'fl lt c1', 'm1'), t(70, 186, 'm1b', 's'), t(70, 206, 'm1c', 's'),
  box(138, 98, 124, 116, 'fl lt c3', 'm2'), t(200, 186, 'm2b', 's'), t(200, 206, 'm2c', 's'),
  box(268, 98, 124, 116, 'fl lt c6', 'm3'), t(330, 186, 'm3b', 's'), t(330, 206, 'm3c', 's'),
  box(398, 98, 124, 116, 'fl lt c7', 'm4'), t(460, 186, 'm4b', 's'), t(460, 206, 'm4c', 's'),
  box(528, 98, 124, 116, 'fl lt c2', 'm5'), t(590, 186, 'm5b', 's'), t(590, 206, 'm5c', 's')
], {top:'भू-आकृतिक मानचित्र|Geomorphological map', m1:'रूप|Form', m1b:'मॉर्फोग्राफी:|morphography:', m1c:'रेखा-चिह्न|line signs',
  m2:'माप|Size', m2b:'मॉर्फोमेट्री:|morphometry:', m2c:'अंक, आकार|figures, size', m3:'उत्पत्ति|Origin', m3b:'मॉर्फोजेनेसिस:|morphogenesis:', m3c:'रंग|colour',
  m4:'आयु|Age', m4b:'मॉर्फोक्रोनोलॉजी:|chronology:', m4c:'रंग की छाया|shade of colour', m5:'शैल|Rock', m5b:'लिथोलॉजी:|lithology:', m5c:'प्रतिरूप|pattern'}),
F('चित्र 2. नदी-घाटी का सांकेतिक भू-आकृतिक मानचित्र|Figure 2. Schematic geomorphological map of a river valley', 660, 340, [
  r(20, 20, 400, 300, 'fl lt c0'),
  r(120, 20, 200, 300, 'fl lt c4'), r(170, 20, 100, 300, 'fl c6'),
  p('M215 20 C245 60 190 100 220 140 S250 220 205 260 S230 300 220 320', 'sk c1'),
  p('M20 92 C60 100 90 120 128 140', 'sk c1', 'stroke-width:2'), p('M112 128 Q150 104 168 140 Q150 178 112 150 Z', 'fl c2'),
  scarp(170, 20, 320, 8), scarp(270, 20, 320, -8), scarp(120, 20, 320, 8), scarp(320, 20, 320, -8),
  p('M60 20 L60 320', 'k d'), p('M380 20 L380 320', 'k d'), p('M54 236 L66 236 L60 224 Z', 'fl dk c0'), x(70, 240, '842', 'l s'),
  r(20, 20, 400, 300, 'k'),
  r(440, 26, 26, 18, 'fl c6'), t(476, 40, 'g1', 'l s'), r(440, 58, 26, 18, 'fl lt c4'), t(476, 72, 'g2', 'l s'),
  r(440, 90, 26, 18, 'fl c2'), t(476, 104, 'g3', 'l s'), r(440, 122, 26, 18, 'fl lt c0'), t(476, 136, 'g4', 'l s'),
  l(453, 156, 453, 180, 'k'), l(453, 162, 461, 166, 'k'), l(453, 174, 461, 178, 'k'), t(476, 173, 'g5', 'l s'),
  p('M440 205 L466 205', 'sk c1'), t(476, 210, 'g6', 'l s'), l(440, 240, 466, 240, 'k d'), t(476, 245, 'g7', 'l s'),
  p('M447 282 L459 282 L453 270 Z', 'fl dk c0'), t(476, 282, 'g8', 'l s')
], {g1:'बाढ़ मैदान (नवीन)|Floodplain (young)', g2:'नदी-वेदिका (पुरानी)|River terrace (older)', g3:'जलोढ़ पंख|Alluvial fan', g4:'अनाच्छादित पहाड़ी ढाल|Denudational hill slope',
  g5:'कगार (दाँते ढाल की ओर)|Scarp (teeth point downslope)', g6:'नदी|River', g7:'शिखर-रेखा|Crest line', g8:'स्थानिक ऊँचाई (मी)|Spot height (m)'},
  'रंग उत्पत्ति-समूह को, छाया आयु को और रेखा-चिह्न रूप को दर्शाते हैं। रंग केवल सांकेतिक हैं।|Colour shows the genetic group, shade the age and line signs the form. Colours are only schematic.')
];

/* ---------- 3. सहसंबंध ---------- */
N[2] = {
hi:['सहसंबंध: कार्ल पियर्सन एवं स्पीयरमैन कोटि सहसंबंध', [
"भूगोल में अक्सर यह जानना होता है कि दो चर साथ-साथ कैसे बदलते हैं—जैसे वर्षा और फ़सल की उपज, ऊँचाई और तापमान, या साक्षरता और जन्म दर। सहसंबंध (कोरिलेशन) वह सांख्यिकीय माप है जो दो चरों के बीच संबंध की दिशा और शक्ति को −1 से +1 के बीच एक संख्या में बताता है। +1 पूर्ण धनात्मक, −1 पूर्ण ऋणात्मक और 0 संबंध का अभाव दर्शाता है।",
"पहला कदम—प्रकीर्ण आरेख (चित्र 1): गणना से पहले दोनों चरों को ग्राफ़ पर बिन्दुओं के रूप में अंकित करें। यदि बिन्दु बाएँ से दाएँ ऊपर उठते हैं तो संबंध धनात्मक है, नीचे गिरते हैं तो ऋणात्मक, और बिखरे हों तो संबंध नहीं है। यह आरेख यह भी दिखाता है कि संबंध सीधी रेखा जैसा है या वक्र, और कोई असामान्य बिन्दु तो नहीं।",
"कार्ल पियर्सन का गुणनघूर्ण सहसंबंध (r): यह तब उपयुक्त है जब दोनों चर मापे गए संख्यात्मक मान हों और उनका संबंध लगभग सीधी रेखा जैसा हो। सूत्र: r = Σ(dx·dy) ÷ √(Σdx² × Σdy²), जहाँ dx = x − x̄ और dy = y − ȳ, अर्थात हर मान का अपने माध्य से विचलन।",
"हल किया गया उदाहरण (चित्र 2): पाँच गाँवों में वार्षिक वर्षा x (सौ मिमी में) 6, 7, 8, 9, 10 और गेहूँ की उपज y (क्विंटल प्रति हेक्टेयर) 20, 24, 26, 24, 26 है (आँकड़े काल्पनिक)। माध्य x̄ = 8 और ȳ = 24। विचलन dx = −2, −1, 0, 1, 2 और dy = −4, 0, 2, 0, 2। गुणनफल dx·dy = 8, 0, 0, 0, 4, जिनका योग 12 है। Σdx² = 10 और Σdy² = 16 + 0 + 4 + 0 + 4 = 24। अतः r = 12 ÷ √(10 × 24) = 12 ÷ 15.49 ≈ 0.77। निष्कर्ष: वर्षा और उपज में प्रबल धनात्मक सहसंबंध है।",
"स्पीयरमैन कोटि सहसंबंध (ρ): जब आँकड़े कोटि (रैंक) के रूप में हों—जैसे जिलों का विकास-क्रम—या मान बहुत विषम हों, तब कोटियों के आधार पर सहसंबंध निकाला जाता है। सूत्र: ρ = 1 − (6Σd²) ÷ (n(n² − 1)), जहाँ d दोनों कोटियों का अंतर और n जोड़ों की संख्या है। उदाहरण: पाँच जिलों की साक्षरता की कोटियाँ 1, 2, 3, 4, 5 और प्रति व्यक्ति आय की कोटियाँ 2, 1, 4, 3, 5 हैं। अंतर d = −1, 1, −1, 1, 0; Σd² = 4। ρ = 1 − (6 × 4) ÷ (5 × 24) = 1 − 0.2 = 0.8, अर्थात प्रबल धनात्मक संबंध। यदि दो मान बराबर हों तो उन्हें उनकी कोटियों का औसत दिया जाता है, जैसे दोनों को 3.5।",
"व्याख्या का सामान्य पैमाना: 0 से 0.3 तक दुर्बल, 0.3 से 0.7 तक मध्यम और 0.7 से 1 तक प्रबल संबंध (ऋणात्मक के लिए भी यही, केवल चिह्न उलटा)। r² को निर्धारण गुणांक कहते हैं; ऊपर के उदाहरण में r² ≈ 0.6, अर्थात उपज के अंतर का लगभग 60% भाग वर्षा के अंतर से जुड़ा है। छोटे नमूने में r की सार्थकता का परीक्षण t-परीक्षण से भी किया जाता है (टॉपिक 3 देखें)।",
"सावधानियाँ: सहसंबंध का अर्थ कारण-संबंध नहीं है; दो चर किसी तीसरे कारण से भी साथ बदल सकते हैं। पियर्सन r केवल सीधी रेखीय संबंध मापता है; वक्र संबंध में यह कम दिख सकता है। एक-दो असामान्य मान r को बहुत बदल देते हैं, इसलिए पहले प्रकीर्ण आरेख अवश्य देखें। फ़ाइल में आँकड़ों का स्रोत, सारणी, आरेख, गणना और निष्कर्ष क्रम से लिखें।"
]],
en:['Correlation: Karl Pearson’s and Spearman’s rank correlation', [
"In geography we often need to know how two variables change together, such as rainfall and crop yield, altitude and temperature, or literacy and birth rate. Correlation is a statistical measure that expresses the direction and strength of the relationship between two variables as a single number between −1 and +1. +1 means perfect positive, −1 perfect negative and 0 no relationship.",
"First step, the scatter diagram (Figure 1): before calculating, plot the two variables as points on a graph. If the points rise from left to right the relationship is positive, if they fall it is negative, and if they are scattered there is no relationship. The diagram also shows whether the relationship is straight-line or curved, and whether there are any unusual points.",
"Karl Pearson’s product-moment correlation (r): suitable when both variables are measured numerical values and their relationship is roughly a straight line. Formula: r = Σ(dx·dy) ÷ √(Σdx² × Σdy²), where dx = x − x̄ and dy = y − ȳ, the deviation of each value from its mean.",
"Worked example (Figure 2): in five villages, annual rainfall x (in hundreds of mm) is 6, 7, 8, 9, 10 and wheat yield y (quintals per hectare) is 20, 24, 26, 24, 26 (imaginary data). Means: x̄ = 8 and ȳ = 24. Deviations: dx = −2, −1, 0, 1, 2 and dy = −4, 0, 2, 0, 2. Products dx·dy = 8, 0, 0, 0, 4, summing to 12. Σdx² = 10 and Σdy² = 16 + 0 + 4 + 0 + 4 = 24. So r = 12 ÷ √(10 × 24) = 12 ÷ 15.49 ≈ 0.77. Conclusion: rainfall and yield are strongly positively correlated.",
"Spearman’s rank correlation (ρ): when data are ranks, such as the development order of districts, or when values are very skewed, correlation is found from ranks. Formula: ρ = 1 − (6Σd²) ÷ (n(n² − 1)), where d is the difference between the two ranks and n the number of pairs. Example: the literacy ranks of five districts are 1, 2, 3, 4, 5 and their per-capita income ranks 2, 1, 4, 3, 5. Differences d = −1, 1, −1, 1, 0; Σd² = 4. ρ = 1 − (6 × 4) ÷ (5 × 24) = 1 − 0.2 = 0.8, a strong positive relationship. Tied values are given the average of their ranks, for example 3.5 each.",
"A common scale for interpretation: 0 to 0.3 weak, 0.3 to 0.7 moderate and 0.7 to 1 strong (the same for negative values, with the sign reversed). r² is the coefficient of determination; in the example above r² ≈ 0.6, meaning about 60% of the variation in yield is associated with variation in rainfall. In small samples, the significance of r is also tested with a t-test (see Topic 3).",
"Precautions: correlation does not mean causation; two variables may change together because of a third cause. Pearson’s r measures only straight-line relationships and may understate a curved one. One or two unusual values can change r greatly, so always look at the scatter diagram first. In the file, write the data source, table, diagram, calculation and conclusion in order."
]]};
var JIT = [5, -8, 3, -4, 9, -6, 2, -3, 7, -5];
function scat(x0, kind){
  var s = l(x0, 30, x0, 180) + l(x0, 180, x0 + 170, 180);
  for (var i = 0; i < 10; i++){
    var px = x0 + 12 + i * 15, py = kind === 1 ? 165 - i * 13 + JIT[i] : kind === -1 ? 50 + i * 13 + JIT[i] : 105 + JIT[(i * 3) % 10] * 6;
    s += c(px, py, 4, 'fl dk c1');
  }
  return s;
}
G[2] = [
F('चित्र 1. प्रकीर्ण आरेख और सहसंबंध के प्रकार|Figure 1. Scatter diagrams and types of correlation', 660, 240, [
  scat(30, 1), scat(250, -1), scat(470, 0),
  t(115, 202, 's1', 'b'), t(335, 202, 's2', 'b'), t(555, 202, 's3', 'b'),
  x(115, 230, 'r ≈ +0.9', 's'), x(335, 230, 'r ≈ −0.9', 's'), x(555, 230, 'r ≈ 0', 's')
], {s1:'धनात्मक|Positive', s2:'ऋणात्मक|Negative', s3:'संबंध नहीं|No relationship'}),
F('चित्र 2. पियर्सन r की गणना (उदाहरण)|Figure 2. Calculating Pearson’s r (example)', 660, 300, [
  ['x', 'y', 'dx', 'dy', 'dx·dy', 'dx²', 'dy²'].map(function(z, i){ return x(40 + i * 50, 40, z, 'b'); }).join(''),
  [[6,20,-2,-4,8,4,16],[7,24,-1,0,0,1,0],[8,26,0,2,0,0,4],[9,24,1,0,0,1,0],[10,26,2,2,4,4,4]].map(function(row, j){
    return row.map(function(z, i){ return x(40 + i * 50, 72 + j * 28, String(z).replace('-', '−'), ''); }).join(''); }).join(''),
  l(15, 50, 365, 50, 't'), l(15, 192, 365, 192, 't'),
  x(40, 214, '40', 'b'), x(90, 214, '120', 'b'), x(240, 214, '12', 'b'), x(290, 214, '10', 'b'), x(340, 214, '24', 'b'), t(140, 214, 'sum', 'b'),
  x(190, 252, 'r = 12 ÷ √(10 × 24) ≈ 0.77', 'b'), t(190, 280, 'mn', 's'),
  l(410, 50, 410, 250), l(410, 250, 640, 250),
  [6, 7, 8, 9, 10].map(function(z){ var px = 420 + (z - 6) * 50; return x(px, 268, String(z), 's'); }).join(''),
  [20, 24, 28].map(function(z){ var py = 250 - (z - 18) * 20; return x(404, py + 4, String(z), 'r s'); }).join(''),
  [[6,20],[7,24],[8,26],[9,24],[10,26]].map(function(q){ return c(420 + (q[0] - 6) * 50, 250 - (q[1] - 18) * 20, 5, 'fl dk c1'); }).join(''),
  t(525, 290, 'xa', 's'), v(380, 150, 'ya', 's')
], {sum:'योग|Sum', mn:'x̄ = 8, ȳ = 24|x̄ = 8, ȳ = 24', xa:'वर्षा x (सौ मिमी)|Rainfall x (100 mm)', ya:'उपज y (क्वि./हे.)|Yield y (q/ha)'},
  'काल्पनिक आँकड़े; केवल विधि समझाने के लिए।|Imaginary data, only to explain the method.')
];

/* ---------- 4. प्रतीपगमन एवं कारक विश्लेषण ---------- */
N[3] = {
hi:['रैखिक प्रतीपगमन विश्लेषण एवं कारक विश्लेषण', [
"सहसंबंध बताता है कि दो चर कितने जुड़े हैं; प्रतीपगमन (रिग्रेशन) एक कदम आगे जाकर बताता है कि एक चर के बदलने पर दूसरा कितना बदलेगा, और इसी के आधार पर अनुमान लगाया जा सकता है। कारक विश्लेषण इससे भी आगे, बहुत-से परस्पर जुड़े चरों को कुछ मूल ‘कारकों’ में समेटता है। दोनों ही प्रादेशिक विश्लेषण और नियोजन में बहुत उपयोगी हैं।",
"सरल रैखिक प्रतीपगमन: इसमें एक स्वतंत्र चर x (कारण माना गया) और एक आश्रित चर y (प्रभाव) होता है। संबंध को सीधी रेखा y = a + bx से दिखाया जाता है, जहाँ b ढाल या प्रतीपगमन गुणांक है—x के एक इकाई बढ़ने पर y में औसत परिवर्तन—और a अंतःखंड है, अर्थात x = 0 पर y का मान। यह रेखा ‘न्यूनतम वर्ग विधि’ से ऐसे खींची जाती है कि बिन्दुओं की रेखा से ऊर्ध्वाधर दूरियों (अवशेषों) के वर्गों का योग न्यूनतम हो।",
"सूत्र: b = Σ(dx·dy) ÷ Σdx² और a = ȳ − b·x̄। हल किया गया उदाहरण (चित्र 1): पिछले टॉपिक के वर्षा-उपज आँकड़ों में Σ(dx·dy) = 12, Σdx² = 10, x̄ = 8 और ȳ = 24। अतः b = 12 ÷ 10 = 1.2 और a = 24 − 1.2 × 8 = 14.4। प्रतीपगमन रेखा: y = 14.4 + 1.2x। अर्थ: वर्षा में 100 मिमी की वृद्धि पर उपज औसतन 1.2 क्विंटल प्रति हेक्टेयर बढ़ती है। अनुमान: x = 11 (1100 मिमी) होने पर y = 14.4 + 13.2 = 27.6 क्विंटल प्रति हेक्टेयर।",
"रेखा खींचना और अवशेष: आलेख पर दो x मानों के लिए y निकालकर दो बिन्दु अंकित करें और उन्हें जोड़ें; रेखा सदा (x̄, ȳ) से होकर गुज़रती है। हर वास्तविक बिन्दु और रेखा के बीच का ऊर्ध्वाधर अंतर ‘अवशेष’ है—जैसे x = 7 पर वास्तविक उपज 24 है जबकि रेखा 22.8 बताती है, अतः अवशेष +1.2। अवशेषों का मानचित्र बनाने पर पता चलता है कि कौन-से स्थान अपेक्षा से बेहतर या कमज़ोर हैं, और इसके कारण खोजे जा सकते हैं। r² (यहाँ लगभग 0.6) बताता है कि रेखा आँकड़ों के अंतर का कितना भाग समझाती है।",
"सावधानी: प्रतीपगमन से अनुमान आँकड़ों की सीमा के भीतर ही भरोसेमंद है; बहुत दूर तक बढ़ाकर अनुमान (जैसे 3000 मिमी वर्षा) गलत हो सकता है। x और y को उलटने पर रेखा बदल जाती है, इसलिए पहले तय करें कि कौन-सा चर आश्रित है।",
"कारक विश्लेषण (चित्र 2): मान लीजिए किसी राज्य के सभी विकास-खंडों के लिए दस-बारह चर हैं—जनसंख्या घनत्व, साक्षरता, नगरीय जनसंख्या, वन क्षेत्र, औसत ढाल, वर्षा आदि। इनमें से कई आपस में जुड़े हैं। कारक विश्लेषण इनके सहसंबंध आव्यूह (मैट्रिक्स) से कुछ छिपे ‘कारक’ निकालता है, जिनसे अधिकतर चर गहराई से जुड़े होते हैं। चरण: (1) चरों को मानकीकृत करना (z-मान), क्योंकि इकाइयाँ भिन्न हैं; (2) सहसंबंध आव्यूह बनाना; (3) कारक निकालना, प्रायः प्रमुख घटक विधि से; (4) कितने कारक रखें—सामान्य नियम है कि जिनका आइगेन मान 1 से अधिक हो; (5) वैरिमैक्स जैसे घूर्णन से कारकों को अधिक स्पष्ट करना; (6) कारक-भार (लोडिंग) देखकर कारकों का नाम रखना; (7) हर क्षेत्र के कारक-अंक (फ़ैक्टर स्कोर) निकालकर उनका मानचित्र बनाना।",
"व्याख्या का उदाहरण: यदि घनत्व, साक्षरता और नगरीय जनसंख्या का भार कारक 1 पर अधिक है (जैसे 0.8 से ऊपर), तो उसे ‘विकास स्तर’ कहा जा सकता है; यदि वन क्षेत्र, ढाल और वर्षा कारक 2 पर अधिक हैं, तो वह ‘पर्वतीय वातावरण’ कारक है। चित्र 2 के भार केवल उदाहरण हैं। गणना हाथ से कठिन है, इसलिए प्रैक्टिकल में स्प्रेडशीट या R, PAST, जैसे सांख्यिकीय सॉफ़्टवेयर का प्रयोग किया जाता है; फ़ाइल में चरों की सूची, सहसंबंध आव्यूह, आइगेन मान, भार-सारणी, कारक-अंक का मानचित्र और निष्कर्ष लगाएँ।"
]],
en:['Linear regression analysis and factor analysis', [
"Correlation tells how closely two variables are linked; regression goes a step further and tells how much one variable changes when the other changes, so that estimates can be made. Factor analysis goes further still, condensing many interrelated variables into a few underlying ‘factors’. Both are very useful in regional analysis and planning.",
"Simple linear regression: it has one independent variable x (taken as the cause) and one dependent variable y (the effect). The relationship is shown by the straight line y = a + bx, where b is the slope or regression coefficient, the average change in y for a one-unit rise in x, and a is the intercept, the value of y when x = 0. The line is fitted by the least-squares method, so that the sum of the squares of the vertical distances of the points from the line (the residuals) is the smallest possible.",
"Formulas: b = Σ(dx·dy) ÷ Σdx² and a = ȳ − b·x̄. Worked example (Figure 1): for the rainfall-yield data of the previous topic, Σ(dx·dy) = 12, Σdx² = 10, x̄ = 8 and ȳ = 24. So b = 12 ÷ 10 = 1.2 and a = 24 − 1.2 × 8 = 14.4. Regression line: y = 14.4 + 1.2x. Meaning: for every 100 mm more rainfall, yield rises on average by 1.2 quintals per hectare. Estimate: for x = 11 (1100 mm), y = 14.4 + 13.2 = 27.6 quintals per hectare.",
"Drawing the line and residuals: find y for two x values, plot the two points and join them; the line always passes through (x̄, ȳ). The vertical difference between each actual point and the line is its residual. For example, at x = 7 the actual yield is 24 while the line gives 22.8, so the residual is +1.2. A map of residuals shows which places do better or worse than expected, and the reasons can then be looked for. r² (about 0.6 here) tells how much of the variation in the data the line explains.",
"Caution: regression estimates are reliable only within the range of the data; extending them far beyond it (for example to 3000 mm of rain) can be wrong. Swapping x and y changes the line, so first decide which variable is dependent.",
"Factor analysis (Figure 2): suppose there are ten or twelve variables for all development blocks of a state: population density, literacy, urban population, forest cover, mean slope, rainfall and so on. Many of them are interrelated. Factor analysis extracts a few hidden ‘factors’ from their correlation matrix, to which most variables are strongly linked. Steps: (1) standardise the variables (z-scores), because their units differ; (2) build the correlation matrix; (3) extract factors, usually by the principal component method; (4) decide how many factors to keep, a common rule being those with an eigenvalue greater than 1; (5) make the factors clearer by a rotation such as varimax; (6) name the factors by looking at their loadings; and (7) calculate the factor score of each area and map it.",
"An example of interpretation: if density, literacy and urban population load highly on Factor 1 (say above 0.8), it can be called ‘level of development’; if forest cover, slope and rainfall load highly on Factor 2, it is a ‘mountain setting’ factor. The loadings in Figure 2 are only examples. The calculation is hard by hand, so in the practical a spreadsheet or statistical software such as R or PAST is used; in the file, attach the list of variables, correlation matrix, eigenvalues, loading table, a map of factor scores and the conclusions."
]]};
function RX(z){ return 80 + (z - 6) * 90; } function RY(z){ return 280 - (z - 18) * 22; }
G[3] = [
F('चित्र 1. प्रतीपगमन रेखा y = 14.4 + 1.2x और अवशेष|Figure 1. Regression line y = 14.4 + 1.2x and residuals', 660, 340, [
  l(60, 60, 60, 280), l(60, 280, 560, 280),
  [6, 7, 8, 9, 10, 11].map(function(z){ return l(RX(z), 280, RX(z), 285) + x(RX(z), 300, String(z), 's'); }).join(''),
  [18, 20, 22, 24, 26, 28].map(function(z){ return l(55, RY(z), 60, RY(z)) + x(50, RY(z) + 4, String(z), 'r s'); }).join(''),
  p('M' + RX(6) + ' ' + RY(21.6) + ' L' + RX(11) + ' ' + RY(27.6), 'sk c8', 'stroke-width:2.4'),
  [[6,20],[7,24],[8,26],[9,24],[10,26]].map(function(q){ var yl = 14.4 + 1.2 * q[0]; return l(RX(q[0]), RY(q[1]), RX(q[0]), RY(yl), 't d') + c(RX(q[0]), RY(q[1]), 5, 'fl dk c1'); }).join(''),
  c(RX(11), RY(27.6), 6, 'bx'), x(RX(11) - 12, RY(27.6) - 8, '27.6', 'r s'), c(RX(8), RY(24), 4, 'fl dk c8'), t(RX(8) + 10, RY(24) + 22, 'mean', 'l s'),
  x(80, 42, 'y = 14.4 + 1.2x', 'l b'), x(80, 68, 'r² ≈ 0.6', 'l s'),
  t(310, 325, 'xa', 's'), v(18, 170, 'ya', 's'),
  c(585, 110, 5, 'fl dk c1'), t(597, 115, 'k1', 'l s'), l(580, 140, 590, 140, 't d'), l(585, 132, 585, 150, 't d'), t(597, 145, 'k2', 'l s'),
  c(585, 175, 6, 'bx'), t(597, 180, 'k3', 'l s')
], {mean:'(x̄, ȳ) = (8, 24)|(x̄, ȳ) = (8, 24)', xa:'वर्षा x (सौ मिमी)|Rainfall x (100 mm)', ya:'उपज y (क्वि./हे.)|Yield y (q/ha)', k1:'वास्तविक|Actual', k2:'अवशेष|Residual', k3:'अनुमान|Estimate'},
  'रेखा (x̄, ȳ) से गुज़रती है; खाली वृत्त x = 11 पर अनुमानित उपज है। आँकड़े काल्पनिक।|The line passes through (x̄, ȳ); the open circle is the estimated yield at x = 11. Imaginary data.'),
F('चित्र 2. कारक विश्लेषण: अनेक चर, कुछ कारक|Figure 2. Factor analysis: many variables, a few factors', 660, 300, [
  ['v1', 'v2', 'v3', 'v4', 'v5', 'v6'].map(function(k, i){ return box(20, 22 + i * 44, 200, 32, 'fl lt ' + (i < 3 ? 'c1' : 'c6'), k); }).join(''),
  e(530, 82, 115, 40, 'fl lt c1'), t(530, 74, 'f1', 'b'), t(530, 100, 'f1b', 's'),
  e(530, 222, 115, 40, 'fl lt c6'), t(530, 214, 'f2', 'b'), t(530, 240, 'f2b', 's'),
  [[0, 82, '0.86'], [1, 82, '0.78'], [2, 82, '0.91'], [3, 222, '0.82'], [4, 222, '0.88'], [5, 222, '0.64']].map(function(q){
    var y0 = 38 + q[0] * 44; return a(222, y0, 412, q[1]) + x(232, y0 - 5 + (q[1] - y0) * 0.05, q[2], 'l s b'); }).join('')
], {v1:'जनसंख्या घनत्व|Population density', v2:'साक्षरता दर|Literacy rate', v3:'नगरीय जनसंख्या %|Urban population %',
  v4:'वन क्षेत्र %|Forest cover %', v5:'औसत ढाल|Mean slope', v6:'वार्षिक वर्षा|Annual rainfall',
  f1:'कारक 1|Factor 1', f1b:'विकास स्तर|level of development', f2:'कारक 2|Factor 2', f2b:'पर्वतीय वातावरण|mountain setting'},
  'तीरों पर लिखी संख्याएँ कारक-भार (लोडिंग) हैं; ये केवल उदाहरण हैं।|Numbers on the arrows are factor loadings; they are only examples.')
];

/* ---------- 5. परिकल्पना परीक्षण ---------- */
N[4] = {
hi:['परिकल्पना परीक्षण: t, F, काई-वर्ग परीक्षण एवं प्रसरण विश्लेषण', [
"क्षेत्र-अध्ययन में हम प्रायः पूरी जनसंख्या नहीं, बल्कि उसका एक नमूना (सैम्पल) लेते हैं—जैसे 50 परिवार या 20 मौसम केंद्र। प्रश्न उठता है: नमूने में दिखा अंतर वास्तविक है या केवल संयोग? परिकल्पना परीक्षण इसका व्यवस्थित उत्तर देता है।",
"परीक्षण के चरण (चित्र 1): (1) शून्य परिकल्पना H0 लिखें—‘कोई अंतर या संबंध नहीं है’; और वैकल्पिक परिकल्पना H1—‘अंतर या संबंध है’। (2) सार्थकता स्तर α चुनें, प्रायः 0.05, अर्थात हम 5% संभावना तक की भूल स्वीकार करते हैं। (3) आँकड़ों के प्रकार के अनुसार उपयुक्त परीक्षण चुनें। (4) परीक्षण-मान (t, F या χ²) की गणना करें। (5) स्वतंत्रता की कोटि (df) के अनुसार सारणी से क्रांतिक मान देखें। (6) निर्णय—यदि गणना किया गया मान क्रांतिक मान से अधिक है तो H0 अस्वीकार करें, अन्यथा उसे अस्वीकार करने का आधार नहीं है। दो प्रकार की भूल याद रखें: सही H0 को अस्वीकार करना (प्रथम प्रकार की भूल) और गलत H0 को स्वीकार कर लेना (द्वितीय प्रकार की भूल)।",
"सामान्य वक्र और क्रांतिक क्षेत्र (चित्र 2): बड़े नमूनों में परीक्षण-मान का वितरण घंटी के आकार का होता है। दो-पुच्छीय परीक्षण में α = 0.05 पर दोनों सिरों के 2.5–2.5% भाग ‘अस्वीकृति क्षेत्र’ हैं, जिनकी सीमा ±1.96 है। गणना किया गया मान इन सिरों में पड़े तो परिणाम सार्थक माना जाता है।",
"t-परीक्षण: दो समूहों के माध्य की तुलना के लिए, विशेषकर छोटे नमूनों (लगभग 30 से कम) में। स्वतंत्र नमूनों के लिए t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂)। उदाहरण: पर्वतीय और मैदानी गाँवों के 10–10 परिवारों की औसत भूमि-जोत में अंतर की जाँच। इसी परीक्षण से सहसंबंध r की सार्थकता भी जाँची जाती है: t = r√(n − 2) ÷ √(1 − r²)।",
"F-परीक्षण: दो नमूनों के प्रसरण (वैरिएंस) की तुलना के लिए। F = बड़ा प्रसरण ÷ छोटा प्रसरण, ताकि F सदा 1 या उससे अधिक हो। उदाहरण: क्या दो मौसम केंद्रों की वार्षिक वर्षा की परिवर्तनशीलता में सार्थक अंतर है? सारणी में df₁ = n₁ − 1 और df₂ = n₂ − 1 पर क्रांतिक मान देखा जाता है।",
"काई-वर्ग परीक्षण (χ², चित्र 3): गिनती वाले (आवृत्ति) आँकड़ों के लिए, जैसे दो गुणों के बीच स्वतंत्रता की जाँच। χ² = Σ(O − E)² ÷ E, जहाँ O प्रेक्षित और E अपेक्षित आवृत्ति है; E = (पंक्ति योग × स्तंभ योग) ÷ कुल योग। उदाहरण: 50 पर्वतीय और 50 मैदानी परिवारों में से नल-जल वाले क्रमशः 30 और 45 हैं। अपेक्षित मान 37.5 और 12.5 (दोनों पंक्तियों में)। χ² = 1.5 + 4.5 + 1.5 + 4.5 = 12.0; df = (2 − 1)(2 − 1) = 1; 0.05 पर क्रांतिक मान 3.84। चूँकि 12.0 अधिक है, H0 अस्वीकार—नल-जल की उपलब्धता बस्ती के प्रकार से जुड़ी है। हर अपेक्षित आवृत्ति कम से कम 5 होनी चाहिए।",
"प्रसरण विश्लेषण (ANOVA): जब तीन या अधिक समूहों के माध्य की तुलना करनी हो—जैसे तीन ऊँचाई-क्षेत्रों में फ़सल उपज—तो बार-बार t-परीक्षण करने के बजाय ANOVA किया जाता है। कुल अंतर को दो भागों में बाँटा जाता है: समूहों के बीच का अंतर और समूहों के भीतर का अंतर। F = समूहों के बीच का माध्य-वर्ग ÷ समूहों के भीतर का माध्य-वर्ग; df क्रमशः (k − 1) और (N − k), जहाँ k समूहों की संख्या और N कुल प्रेक्षण हैं। F सार्थक हो तो कम से कम एक समूह का माध्य अलग है।",
"फ़ाइल में: हर परीक्षण के लिए समस्या, H0 व H1, α, आँकड़ों की सारणी, चरणबद्ध गणना, df, क्रांतिक मान, निर्णय और भौगोलिक निष्कर्ष लिखें। स्प्रेडशीट से गणना की जाँच करें। ध्यान रखें कि सर्वेक्षण से मिले व्यक्तिगत आँकड़े (नाम, फ़ोन) फ़ाइल या सार्वजनिक स्थान पर न डालें; केवल संक्षिप्त, बिना पहचान वाले आँकड़े प्रयोग करें।"
]],
en:['Hypothesis testing: t, F, chi-square tests and analysis of variance', [
"In field studies we usually take not the whole population but a sample of it, such as 50 households or 20 weather stations. The question then is: is a difference seen in the sample real, or only chance? Hypothesis testing answers this systematically.",
"Steps of a test (Figure 1): (1) write the null hypothesis H0, ‘there is no difference or relationship’, and the alternative hypothesis H1, ‘there is a difference or relationship’; (2) choose a significance level α, usually 0.05, meaning we accept up to a 5% chance of error; (3) choose a suitable test for the type of data; (4) calculate the test value (t, F or χ²); (5) look up the critical value in the table for the degrees of freedom (df); and (6) decide: if the calculated value exceeds the critical value, reject H0; otherwise there is no ground to reject it. Remember the two kinds of error: rejecting a true H0 (Type I error) and accepting a false H0 (Type II error).",
"The normal curve and critical regions (Figure 2): in large samples the test value has a bell-shaped distribution. In a two-tailed test at α = 0.05, 2.5% at each end forms the ‘rejection region’, bounded by ±1.96. If the calculated value falls in these tails, the result is considered significant.",
"t-test: compares the means of two groups, especially in small samples (below about 30). For independent samples, t = (x̄₁ − x̄₂) ÷ √(s₁²/n₁ + s₂²/n₂). Example: testing the difference in average landholding of 10 households each in hill and plains villages. The same test checks the significance of a correlation r: t = r√(n − 2) ÷ √(1 − r²).",
"F-test: compares the variances of two samples. F = larger variance ÷ smaller variance, so that F is always 1 or more. Example: is there a significant difference in the variability of annual rainfall at two stations? The critical value is read from the table at df₁ = n₁ − 1 and df₂ = n₂ − 1.",
"Chi-square test (χ², Figure 3): for count (frequency) data, for example testing whether two attributes are independent. χ² = Σ(O − E)² ÷ E, where O is the observed and E the expected frequency; E = (row total × column total) ÷ grand total. Example: of 50 hill and 50 plains households, 30 and 45 respectively have piped water. Expected values are 37.5 and 12.5 (in both rows). χ² = 1.5 + 4.5 + 1.5 + 4.5 = 12.0; df = (2 − 1)(2 − 1) = 1; the critical value at 0.05 is 3.84. Since 12.0 is larger, H0 is rejected: piped-water supply is linked to the type of settlement. Every expected frequency should be at least 5.",
"Analysis of variance (ANOVA): when the means of three or more groups are compared, such as crop yields in three altitude zones, ANOVA is used instead of repeated t-tests. The total variation is split into two parts: between groups and within groups. F = mean square between groups ÷ mean square within groups, with df (k − 1) and (N − k), where k is the number of groups and N the total number of observations. If F is significant, at least one group mean differs.",
"In the file: for each test, write the problem, H0 and H1, α, the data table, step-by-step calculation, df, critical value, decision and the geographical conclusion. Check calculations with a spreadsheet. Remember not to put personal survey data (names, phone numbers) in the file or anywhere public; use only summarised, anonymous data."
]]};
function bell(){
  var pts = [], z; for (z = -3.4; z <= 3.41; z += 0.1) pts.push([(330 + z * 80).toFixed(1), (220 - 170 * Math.exp(-z * z / 2)).toFixed(1)]);
  return pts;
}
function tail(lo, hi){ var q = bell().filter(function(pt){ return +pt[0] >= lo - 0.1 && +pt[0] <= hi + 0.1; }); return 'M' + q[0][0] + ' 220 L' + q.map(function(pt){ return pt.join(' '); }).join(' L') + ' L' + q[q.length - 1][0] + ' 220 Z'; }
G[4] = [
F('चित्र 1. परिकल्पना परीक्षण के चरण|Figure 1. Steps of hypothesis testing', 660, 175, [
  box(10, 10, 200, 56, 'fl lt c1', 'h1', 'h1b'), box(230, 10, 200, 56, 'fl lt c1', 'h2', 'h2b'), box(450, 10, 200, 56, 'fl lt c1', 'h3', 'h3b'),
  box(10, 108, 200, 56, 'fl lt c4', 'h4', 'h4b'), box(230, 108, 200, 56, 'fl lt c4', 'h5', 'h5b'), box(450, 108, 200, 56, 'fl lt c6', 'h6', 'h6b'),
  a(210, 38, 228, 38), a(430, 38, 448, 38), p('M550 66 L550 86 L110 86 L110 106', 'ar'), a(210, 136, 228, 136), a(430, 136, 448, 136)
], {h1:'1. परिकल्पना|1. Hypotheses', h1b:'H0 और H1 लिखें|write H0 and H1', h2:'2. सार्थकता स्तर|2. Significance', h2b:'प्रायः α = 0.05|usually α = 0.05',
  h3:'3. परीक्षण चुनें|3. Choose test', h3b:'t, F, χ² या ANOVA|t, F, χ² or ANOVA', h4:'4. गणना|4. Compute', h4b:'परीक्षण-मान निकालें|the test value',
  h5:'5. तुलना|5. Compare', h5b:'df पर क्रांतिक मान से|with critical value at df', h6:'6. निर्णय|6. Decide', h6b:'H0 अस्वीकार या नहीं|reject H0 or not'}),
F('चित्र 2. दो-पुच्छीय परीक्षण: α = 0.05|Figure 2. Two-tailed test: α = 0.05', 660, 270, [
  p(tail(58, 173.2), 'fl dk c8'), p(tail(486.8, 602), 'fl dk c8'),
  p('M' + bell().map(function(pt){ return pt.join(' '); }).join(' L'), 'k'),
  l(40, 220, 620, 220, 'k'), l(173.2, 220, 173.2, 90, 't d'), l(486.8, 220, 486.8, 90, 't d'), l(330, 220, 330, 50, 't'),
  x(173.2, 240, '−1.96', 's'), x(486.8, 240, '+1.96', 's'), x(330, 240, '0', 's'),
  t(330, 146, 'acc', 'b'), x(330, 174, '95%', 'b'), t(100, 114, 'rej', 'l s'), t(560, 114, 'rej', 'r s'), x(110, 142, '2.5%', 'b'), x(550, 142, '2.5%', 'b'),
  a(130, 146, 150, 200), a(530, 146, 510, 200)
], {acc:'स्वीकृति क्षेत्र|Acceptance region', rej:'अस्वीकृति क्षेत्र|Rejection region'},
  'गणना किया गया मान लाल सिरों में पड़े तो H0 अस्वीकार किया जाता है।|If the calculated value falls in a red tail, H0 is rejected.'),
F('चित्र 3. काई-वर्ग परीक्षण: प्रेक्षित और अपेक्षित आवृत्ति|Figure 3. Chi-square test: observed and expected frequencies', 660, 250, [
  t(165, 28, 'o', 'b'), t(495, 28, 'ex', 'b'),
  [0, 330].map(function(dx){
    var s = r(20 + dx, 40, 290, 120, 'bx') + l(20 + dx, 70, 310 + dx, 70, 't') + l(20 + dx, 100, 310 + dx, 100, 't') + l(20 + dx, 130, 310 + dx, 130, 't') +
      l(100 + dx, 40, 100 + dx, 160, 't') + l(200 + dx, 40, 200 + dx, 160, 't') + l(250 + dx, 40, 250 + dx, 160, 't');
    return s + t(150 + dx, 60, 'c1', 's b') + t(225 + dx, 60, 'c2', 's b') + t(280 + dx, 60, 'c3', 's b') + t(60 + dx, 90, 'r1', 's b') + t(60 + dx, 120, 'r2', 's b') + t(60 + dx, 150, 'c3', 's b');
  }).join(''),
  x(150, 90, '30', ''), x(225, 90, '20', ''), x(280, 90, '50', 's'), x(150, 120, '45', ''), x(225, 120, '5', ''), x(280, 120, '50', 's'), x(150, 150, '75', 's'), x(225, 150, '25', 's'), x(280, 150, '100', 's'),
  x(480, 90, '37.5', ''), x(555, 90, '12.5', ''), x(610, 90, '50', 's'), x(480, 120, '37.5', ''), x(555, 120, '12.5', ''), x(610, 120, '50', 's'), x(480, 150, '75', 's'), x(555, 150, '25', 's'), x(610, 150, '100', 's'),
  x(330, 196, 'χ² = 1.5 + 4.5 + 1.5 + 4.5 = 12.0', 'b'), t(330, 226, 'dec', 's')
], {o:'प्रेक्षित (O)|Observed (O)', ex:'अपेक्षित (E)|Expected (E)', c1:'नल-जल है|Piped water', c2:'नहीं|No', c3:'योग|Total', r1:'पर्वतीय|Hill', r2:'मैदानी|Plains',
  dec:'df = 1; क्रांतिक मान 3.84 से अधिक, इसलिए H0 अस्वीकार|df = 1; above the critical value 3.84, so H0 is rejected'},
  'E = पंक्ति योग × स्तंभ योग ÷ कुल योग; जैसे 50 × 75 ÷ 100 = 37.5। आँकड़े काल्पनिक।|E = row total × column total ÷ grand total; e.g. 50 × 75 ÷ 100 = 37.5. Imaginary data.')
];
})(window.BHUGOL = window.BHUGOL || {});
