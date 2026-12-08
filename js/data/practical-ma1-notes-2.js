/* भूगोल अध्ययन — MA सेमेस्टर I प्रायोगिक: टॉपिक 6–11 के नोट्स और चित्र
 * (जलवायु आँकड़ों पर आधारित अभ्यास; काल-निर्धारण तकनीकें)। टॉपिक 1–5: practical-ma1-notes-1.js।
 * पाठ मौलिक है; चित्र मौलिक व सांकेतिक हैं; उदाहरण के आँकड़े काल्पनिक हैं। Static data, plain text only.
 * Keep after figs-pg-1.js (BHUGOL.FK) and practical-ma1.js. */
(function(B){
'use strict';
var K = B.FK, P = B.PRACTICAL && B.PRACTICAL.ma1;
if (!K || !P) return;
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, v = K.v, F = K.F;
var N = P.notes = P.notes || [], G = P.figs = P.figs || [];
function box(x0, y0, w, h, cls, k1, k2){
  return r(x0, y0, w, h, cls, 6) + (k2 ? t(x0 + w / 2, y0 + h / 2 - 6, k1, 'b') + t(x0 + w / 2, y0 + h / 2 + 18, k2, 's') : t(x0 + w / 2, y0 + h / 2 + 5, k1, 'b'));
}

/* ---------- 6. तापमान में परिवर्तन: LST एवं SST ---------- */
N[5] = {
hi:['तापमान में परिवर्तन: स्थलीय सतह तापमान (LST) एवं समुद्री सतह तापमान (SST)', [
"जलवायु परिवर्तन का सबसे सीधा संकेत तापमान में दीर्घकालिक वृद्धि है। इस प्रैक्टिकल में दो प्रकार के आँकड़ों से तापमान परिवर्तन का विश्लेषण किया जाता है: (1) स्थलीय सतह तापमान (Land Surface Temperature, LST), जो उपग्रह द्वारा भूमि की ऊपरी सतह के ताप-विकिरण से निकाला जाता है; और (2) समुद्री सतह तापमान (Sea Surface Temperature, SST)। ध्यान दें कि LST वायु का तापमान नहीं, बल्कि सतह (छत, सड़क, मिट्टी, वनस्पति) का तापमान है; दिन में यह वायु तापमान से काफ़ी अधिक हो सकता है।",
"LST निकालने की विधि (चित्र 1): Landsat 8/9 उपग्रह के तापीय अवरक्त बैंड 10 का उपयोग सामान्य है। (1) अंकीय मान (DN) को विकिरण में बदलें: L = ML × Qcal + AL, जहाँ ML और AL उपग्रह-दृश्य की मेटाडेटा फ़ाइल में दिए होते हैं। (2) विकिरण से चमक-तापमान: BT = K2 ÷ ln(K1 ÷ L + 1) − 273.15 (°C में); K1 और K2 भी मेटाडेटा में होते हैं। (3) उत्सर्जकता ε—सतह कितनी कुशलता से ताप छोड़ती है; यह प्रायः NDVI (वनस्पति सूचकांक) से अनुमानित की जाती है, क्योंकि वनस्पति, मिट्टी और जल की उत्सर्जकता अलग है। (4) अंत में LST = BT ÷ (1 + (λ × BT ÷ ρ) × ln ε), जहाँ λ बैंड की तरंगदैर्घ्य (लगभग 10.9 माइक्रोमीटर) और ρ ≈ 14,388 माइक्रोमीटर·केल्विन है; यहाँ BT केल्विन में लिया जाता है। GIS के रास्टर कैलकुलेटर में ये चरण क्रम से किए जाते हैं। MODIS जैसे उपग्रहों के तैयार LST उत्पाद भी उपलब्ध हैं।",
"LST अभ्यास: एक ही नगर के दो वर्षों (जैसे 2000 और 2020) के, एक ही ऋतु और लगभग एक ही समय के, बादल-रहित दृश्य लें। दोनों LST मानचित्र एक ही रंग-मापनी पर बनाएँ और अंतर-मानचित्र (बाद का − पहले का) तैयार करें। प्रायः निर्मित क्षेत्र, औद्योगिक भाग और खुली भूमि गर्म, तथा जलाशय और हरित क्षेत्र ठंडे दिखते हैं; नगर और आसपास के ग्रामीण भाग के तापमान-अंतर को ‘नगरीय ऊष्मा द्वीप’ कहते हैं। LST और NDVI का सहसंबंध भी निकाला जा सकता है।",
"SST के आँकड़े: समुद्र का तापमान जहाज़ों, स्थिर और तैरते बोया, Argo प्लव तथा उपग्रहों से मापा जाता है। अनेक संस्थाएँ इनसे मासिक ग्रिड आँकड़े बनाती हैं, जैसे NOAA का OISST और ब्रिटेन का HadISST। इनसे अरब सागर, बंगाल की खाड़ी या प्रशांत महासागर के किसी क्षेत्र का क्षेत्रीय औसत निकाला जा सकता है। उदाहरण के लिए मध्य-पूर्वी प्रशांत के निनो-3.4 क्षेत्र का SST विचलन एल-निनो और ला-निना की पहचान में प्रयोग होता है, जिसका भारतीय मानसून से संबंध अध्ययन किया जाता है।",
"विचलन (एनॉमली) और प्रवृत्ति (चित्र 2): दीर्घकालिक परिवर्तन देखने के लिए किसी आधार-अवधि (जैसे 1991–2020) का औसत निकालकर हर वर्ष का विचलन = उस वर्ष का माध्य − आधार माध्य निकाला जाता है। उदाहरण (काल्पनिक): आधार माध्य 24.6°C है और 2016 से 2020 के वार्षिक माध्य 24.9, 25.1, 24.7, 25.0 और 25.3°C हैं; विचलन +0.3, +0.5, +0.1, +0.4 और +0.7°C हुए। प्रवृत्ति निकालने के लिए वर्ष को x और विचलन को y मानकर प्रतीपगमन रेखा का ढाल b निकालें (टॉपिक 2 देखें): यहाँ b = 0.7 ÷ 10 = 0.07°C प्रति वर्ष, अर्थात लगभग 0.7°C प्रति दशक। इतने छोटे आँकड़ों से निष्कर्ष नहीं निकालना चाहिए; वास्तविक अभ्यास में कम से कम 30 वर्षों के आँकड़े लें। 5-वर्षीय चल-माध्य बनाकर अल्पकालिक उतार-चढ़ाव को समतल करें।",
"प्रस्तुति: विचलन को दंड-आरेख में दिखाएँ—धनात्मक लाल और ऋणात्मक नीला—और उस पर प्रवृत्ति-रेखा खींचें। मानचित्र और आलेख पर आँकड़ों का स्रोत, अवधि, आधार-अवधि और इकाई अवश्य लिखें।",
"व्याख्या और सावधानियाँ: बताएँ कि तापमान किस दर से बदल रहा है, सबसे गर्म वर्ष कौन-से हैं, और नगरीकरण, वन-कटाई या महासागरीय घटनाओं से इसका क्या संबंध हो सकता है। LST के दृश्य बादल-रहित हों और उनकी तिथि-ऋतु मेल खाती हो; विभिन्न उपग्रहों या आँकड़ा-स्रोतों को मिलाने से पहले उनकी तुलनीयता जाँचें; और उपग्रह आँकड़े केवल आधिकारिक पोर्टलों (जैसे USGS या ISRO के भुवन) से अपने खाते से डाउनलोड करें।"
]],
en:['Changes in temperature: land surface temperature (LST) and sea surface temperature (SST)', [
"The most direct sign of climate change is a long-term rise in temperature. In this practical, temperature change is analysed with two kinds of data: (1) land surface temperature (LST), derived by satellites from the thermal radiation of the ground surface; and (2) sea surface temperature (SST). Note that LST is not air temperature but the temperature of the surface itself (roofs, roads, soil, vegetation); by day it can be much higher than air temperature.",
"Deriving LST (Figure 1): the thermal infrared band 10 of Landsat 8/9 is commonly used. (1) Convert digital numbers (DN) to radiance: L = ML × Qcal + AL, where ML and AL are given in the scene’s metadata file. (2) From radiance to brightness temperature: BT = K2 ÷ ln(K1 ÷ L + 1) − 273.15 (in °C); K1 and K2 are also in the metadata. (3) Emissivity ε, how efficiently a surface emits heat, is usually estimated from NDVI (the vegetation index), because vegetation, soil and water have different emissivities. (4) Finally LST = BT ÷ (1 + (λ × BT ÷ ρ) × ln ε), where λ is the band wavelength (about 10.9 micrometres) and ρ ≈ 14,388 micrometre-kelvin; here BT is taken in kelvin. These steps are done in order with the GIS raster calculator. Ready-made LST products from satellites such as MODIS are also available.",
"LST exercise: take cloud-free scenes of one city for two years (for example 2000 and 2020), in the same season and at about the same time. Make both LST maps on the same colour scale and prepare a difference map (later minus earlier). Built-up areas, industrial zones and bare land usually appear hot, and water bodies and green areas cool; the temperature difference between a city and its rural surroundings is called the urban heat island. The correlation between LST and NDVI can also be calculated.",
"SST data: sea temperature is measured by ships, moored and drifting buoys, Argo floats and satellites. Several agencies turn these into monthly gridded data, such as NOAA’s OISST and the UK’s HadISST. From these, a regional average can be calculated for the Arabian Sea, the Bay of Bengal or any part of the Pacific. For example, the SST anomaly of the Niño-3.4 region in the east-central Pacific is used to identify El Niño and La Niña, whose link with the Indian monsoon is studied.",
"Anomaly and trend (Figure 2): to see long-term change, the average of a baseline period (such as 1991–2020) is calculated and each year’s anomaly = that year’s mean − the baseline mean. Example (imaginary): the baseline mean is 24.6 °C and the annual means for 2016 to 2020 are 24.9, 25.1, 24.7, 25.0 and 25.3 °C; the anomalies are +0.3, +0.5, +0.1, +0.4 and +0.7 °C. For the trend, take year as x and anomaly as y and find the slope b of the regression line (see Topic 2): here b = 0.7 ÷ 10 = 0.07 °C per year, about 0.7 °C per decade. No conclusion should be drawn from so few data; in real exercises use at least 30 years. Smooth short-term ups and downs with a 5-year moving average.",
"Presentation: show anomalies as a bar diagram, positive in red and negative in blue, and draw the trend line over it. Always write the data source, period, baseline period and unit on maps and graphs.",
"Interpretation and precautions: state the rate at which temperature is changing, which are the warmest years, and how this may relate to urbanisation, deforestation or ocean events. LST scenes should be cloud-free and matched in date and season; check comparability before combining different satellites or data sources; and download satellite data only from official portals (such as USGS or ISRO’s Bhuvan) with your own account."
]]};
var ANO = [-0.25, -0.05, -0.18, 0.02, -0.12, 0.08, -0.02, 0.15, -0.06, 0.22, 0.1, 0.28, 0.05, 0.3, 0.18, 0.42, 0.33, 0.25, 0.48, 0.55];
G[5] = [
F('चित्र 1. Landsat तापीय बैंड से LST निकालने के चरण|Figure 1. Steps to derive LST from the Landsat thermal band', 660, 150, [
  box(4, 20, 124, 70, 'fl lt c1', 's1', 's1b'), box(136, 20, 124, 70, 'fl lt c1', 's2', 's2b'), box(268, 20, 124, 70, 'fl lt c1', 's3', 's3b'),
  box(400, 20, 124, 70, 'fl lt c6', 's4', 's4b'), box(532, 20, 124, 70, 'fl c8', 's5', 's5b'),
  a(128, 55, 134, 55), a(260, 55, 266, 55), a(392, 55, 398, 55), a(524, 55, 530, 55),
  t(330, 125, 'nt', 's')
], {s1:'बैंड 10|Band 10', s1b:'अंकीय मान DN|digital number', s2:'विकिरण L|Radiance L', s2b:'ML × DN + AL|ML × DN + AL', s3:'चमक-ताप BT|Brightness T', s3b:'K1, K2 से|from K1, K2',
  s4:'उत्सर्जकता ε|Emissivity ε', s4b:'NDVI से|from NDVI', s5:'LST|LST', s5b:'ε से सुधार|corrected by ε', nt:'ML, AL, K1, K2 उपग्रह-दृश्य की मेटाडेटा फ़ाइल में मिलते हैं|ML, AL, K1, K2 are found in the scene metadata file'}),
F('चित्र 2. वार्षिक तापमान विचलन और प्रवृत्ति (काल्पनिक)|Figure 2. Annual temperature anomaly and trend (imaginary)', 660, 300, [
  l(60, 40, 60, 260), l(60, 170, 620, 170, 'k'),
  [-0.4, -0.2, 0, 0.2, 0.4, 0.6].map(function(z){ var y = 170 - z * 200; return l(56, y, 60, y) + x(52, y + 4, (z > 0 ? '+' : '') + z.toFixed(1).replace('-', '−'), 'r s'); }).join(''),
  ANO.map(function(z, i){ var xx = 72 + i * 27, h = Math.abs(z) * 200; return r(xx, (z >= 0 ? 170 - h : 170).toFixed(1), 20, h.toFixed(1), 'fl ' + (z >= 0 ? 'c8' : 'c1')); }).join(''),
  p('M82 ' + (170 - (-0.17) * 200).toFixed(1) + ' L595 ' + (170 - 0.45 * 200).toFixed(1), 'k d'),
  [0, 4, 9, 14, 19].map(function(i){ return x(82 + i * 27, 285, String(2001 + i), 's'); }).join(''),
  t(470, 50, 'tr', 'l s'), v(20, 150, 'ya', 's')
], {tr:'प्रवृत्ति-रेखा|Trend line', ya:'विचलन (°C)|Anomaly (°C)'},
  'शून्य रेखा = आधार-अवधि का माध्य; लाल = सामान्य से गर्म, नीला = सामान्य से ठंडा वर्ष।|Zero line = baseline mean; red = warmer than normal, blue = cooler than normal.')
];

/* ---------- 7. वर्षा में विचलन ---------- */
N[6] = {
hi:['वर्षा में विचलन (परिवर्तनशीलता)', [
"भारत में वर्षा वर्ष-दर-वर्ष बहुत बदलती है, और यही परिवर्तनशीलता कृषि, जल-आपूर्ति, बाढ़ और सूखे को नियंत्रित करती है। इस प्रैक्टिकल में किसी स्टेशन या ज़िले के दीर्घकालिक वर्षा आँकड़ों से वर्षा का सामान्य मान, उसका विचलन और परिवर्तनशीलता मापी जाती है। आँकड़े भारत मौसम विज्ञान विभाग (IMD) के प्रकाशनों या सरकारी आँकड़ा पोर्टलों से लिए जा सकते हैं।",
"मुख्य माप: (1) माध्य (सामान्य) वर्षा x̄ = Σx ÷ n। (2) मानक विचलन σ = √(Σ(x − x̄)² ÷ n), जो बताता है कि वार्षिक वर्षा माध्य से औसतन कितनी हटती है। (3) परिवर्तन गुणांक CV = (σ ÷ x̄) × 100; यह प्रतिशत में परिवर्तनशीलता बताता है और अलग-अलग वर्षा वाले स्थानों की तुलना संभव बनाता है। सामान्यतः जहाँ वर्षा कम होती है वहाँ CV अधिक होता है—जैसे पश्चिमी राजस्थान में बहुत अधिक और पूर्वोत्तर भारत में कम। (4) प्रतिशत विचलन = (वास्तविक − सामान्य) ÷ सामान्य × 100।",
"हल किया गया उदाहरण (चित्र 1, काल्पनिक आँकड़े): किसी स्टेशन की 10 वर्षों की वार्षिक वर्षा (मिमी) 1000, 850, 1200, 950, 700, 1100, 1300, 900, 800 और 1200 है। योग 10,000, अतः x̄ = 1000 मिमी। विचलन 0, −150, +200, −50, −300, +100, +300, −100, −200, +200; इनके वर्गों का योग 3,45,000। σ = √(3,45,000 ÷ 10) = √34,500 ≈ 185.7 मिमी। CV = 185.7 ÷ 1000 × 100 ≈ 18.6%। प्रतिशत विचलन सीधे 0, −15, +20, −5, −30, +10, +30, −10, −20, +20 हैं, क्योंकि सामान्य 1000 है। (नमूने के लिए कुछ पुस्तकें n के स्थान पर n − 1 से भाग देती हैं; फ़ाइल में अपनाई गई विधि लिखें।)",
"वर्गीकरण: IMD वर्षा को सामान्य से विचलन के आधार पर वर्गों में बाँटता है—सामान्य से 20% या अधिक ‘अधिक (एक्सेस)’, −19% से +19% तक ‘सामान्य’, −20% से −59% तक ‘कम (डेफ़िशिएंट)’, −60% से −99% तक ‘बहुत कम’ और −100% ‘वर्षा नहीं’। उदाहरण में 1200 और 1300 मिमी वाले वर्ष ‘अधिक’, 700 और 800 मिमी वाले ‘कम’ और शेष ‘सामान्य’ हैं।",
"मानचित्र और आलेख: (1) विचलन दंड-आरेख (चित्र 2)—हर वर्ष का प्रतिशत विचलन दंड के रूप में, ±19% की ‘सामान्य पट्टी’ छायांकित। (2) चल-माध्य—3 या 5 वर्षों का औसत बनाकर दीर्घकालिक प्रवृत्ति देखना। (3) मासिक वितरण—हर महीने का माध्य और CV निकालकर यह देखना कि मानसून के कौन-से महीने अधिक अनिश्चित हैं। (4) कई स्टेशनों के CV निकालकर समान CV वाले स्थानों को जोड़ने वाली रेखाओं (आइसोप्लेथ) से परिवर्तनशीलता का मानचित्र बनाना।",
"आगे का विश्लेषण: शुष्क और आर्द्र वर्षों की बारंबारता गिनें; लगातार दो-तीन कम वर्षा वाले वर्षों (सूखा-क्रम) को पहचानें; मानकीकृत विचलन z = (x − x̄) ÷ σ निकालें, जो मानक वर्षा सूचकांक (SPI) जैसी विधियों का सरल रूप है; और यदि आँकड़े हों तो वर्षा तथा फ़सल उपज का सहसंबंध निकालें।",
"व्याख्या और सावधानियाँ: लिखें कि स्टेशन की वर्षा कितनी विश्वसनीय है, कितने वर्ष कम या अधिक वर्षा वाले रहे, और इसका कृषि या जल-प्रबंधन पर क्या प्रभाव है। आँकड़ों में छूटे वर्ष हों तो उन्हें बिना बताए न भरें; स्टेशन का स्थान बदलने या मापक-यंत्र बदलने से श्रेणी में कृत्रिम अंतर आ सकता है; और विचलन बताते समय यह अवश्य लिखें कि ‘सामान्य’ किस अवधि का औसत है।"
]],
en:['Variation in rainfall', [
"Rainfall in India varies greatly from year to year, and this variability controls farming, water supply, floods and droughts. In this practical, the normal rainfall, its departures and its variability are measured from long-term rainfall data of a station or district. Data can be taken from publications of the India Meteorological Department (IMD) or from government data portals.",
"Main measures: (1) mean (normal) rainfall x̄ = Σx ÷ n; (2) standard deviation σ = √(Σ(x − x̄)² ÷ n), which tells how far annual rainfall departs from the mean on average; (3) coefficient of variation CV = (σ ÷ x̄) × 100, which gives variability as a percentage and allows places with different rainfall to be compared; generally, CV is higher where rainfall is low, very high in western Rajasthan and lower in north-east India; and (4) percentage departure = (actual − normal) ÷ normal × 100.",
"Worked example (Figure 1, imaginary data): the annual rainfall (mm) of a station for 10 years is 1000, 850, 1200, 950, 700, 1100, 1300, 900, 800 and 1200. The total is 10,000, so x̄ = 1000 mm. Deviations are 0, −150, +200, −50, −300, +100, +300, −100, −200, +200; the sum of their squares is 345,000. σ = √(345,000 ÷ 10) = √34,500 ≈ 185.7 mm. CV = 185.7 ÷ 1000 × 100 ≈ 18.6%. Percentage departures are simply 0, −15, +20, −5, −30, +10, +30, −10, −20, +20, since the normal is 1000. (For a sample, some books divide by n − 1 instead of n; state the method used in the file.)",
"Classification: the IMD groups rainfall by its departure from normal: 20% or more above normal is ‘excess’, −19% to +19% ‘normal’, −20% to −59% ‘deficient’, −60% to −99% ‘large deficient’ and −100% ‘no rain’. In the example, the years with 1200 and 1300 mm are ‘excess’, those with 700 and 800 mm ‘deficient’ and the rest ‘normal’.",
"Maps and graphs: (1) a departure bar diagram (Figure 2): each year’s percentage departure as a bar, with the ±19% ‘normal band’ shaded; (2) moving averages: averages over 3 or 5 years to see the long-term trend; (3) monthly distribution: the mean and CV of each month, to see which monsoon months are most uncertain; and (4) a variability map: CV for many stations, joined by lines of equal CV (isopleths).",
"Further analysis: count how often dry and wet years occur; identify runs of two or three deficient years in a row (drought spells); calculate the standardised anomaly z = (x − x̄) ÷ σ, a simple form of methods such as the Standardised Precipitation Index (SPI); and, if data exist, correlate rainfall with crop yield.",
"Interpretation and precautions: state how dependable the station’s rainfall is, how many years were deficient or excess, and how this affects farming or water management. Do not silently fill missing years in the data; a change of station site or instrument can create an artificial jump in the series; and when giving departures, always state the period over which the ‘normal’ was averaged."
]]};
var RF = [1000, 850, 1200, 950, 700, 1100, 1300, 900, 800, 1200];
G[6] = [
F('चित्र 1. वर्षा परिवर्तनशीलता की गणना (उदाहरण)|Figure 1. Calculating rainfall variability (example)', 660, 275, [
  t(70, 30, 'yr', 'b'), t(160, 30, 'rf', 'b'), t(250, 30, 'dv', 'b'), t(345, 30, 'dv2', 'b'), t(440, 30, 'pc', 'b'),
  l(20, 40, 490, 40, 't'),
  RF.map(function(z, i){ var y = 58 + i * 19, d = z - 1000; return x(70, y, String(i + 1), 's') + x(160, y, String(z), 's') + x(250, y, (d > 0 ? '+' : '') + String(d).replace('-', '−'), 's') + x(345, y, String(d * d), 's') + x(440, y, (d > 0 ? '+' : '') + String(d / 10).replace('-', '−'), 's'); }).join(''),
  l(20, 240, 490, 240, 't'), t(70, 260, 'sm', 'b'), x(160, 260, '10000', 'b'), x(345, 260, '345000', 'b'),
  r(510, 60, 140, 140, 'fl lt c4', 6), x(580, 90, 'x̄ = 1000', 'b'), x(580, 125, 'σ ≈ 185.7', 'b'), x(580, 160, 'CV ≈ 18.6%', 'b'), t(580, 188, 'un', 's')
], {yr:'वर्ष|Year', rf:'वर्षा (मिमी)|Rain (mm)', dv:'x − x̄|x − x̄', dv2:'(x − x̄)²|(x − x̄)²', pc:'विचलन %|Departure %', sm:'योग|Sum', un:'(मिमी में)|(in mm)'},
  'काल्पनिक आँकड़े; σ में n = 10 से भाग दिया गया है।|Imaginary data; σ is divided by n = 10.'),
F('चित्र 2. वार्षिक वर्षा का प्रतिशत विचलन|Figure 2. Percentage departure of annual rainfall', 660, 300, [
  r(60, 140 - 19 * 3.5, 560, 38 * 3.5, 'fl lt c3'), l(60, 30, 60, 250), l(60, 140, 620, 140, 'k'),
  l(60, 140 - 20 * 3.5, 620, 140 - 20 * 3.5, 't d'), l(60, 140 + 20 * 3.5, 620, 140 + 20 * 3.5, 't d'),
  [-30, -20, 0, 20, 30].map(function(z){ var y = 140 - z * 3.5; return x(54, y + 4, (z > 0 ? '+' : '') + String(z).replace('-', '−'), 'r s'); }).join(''),
  RF.map(function(z, i){ var d = (z - 1000) / 10, h = Math.abs(d) * 3.5, xx = 78 + i * 54; return r(xx, d >= 0 ? 140 - h : 140, 34, h || 1.5, 'fl ' + (d >= 20 ? 'c1' : d <= -20 ? 'c8' : 'c0')) + x(xx + 17, 262, String(i + 1), 's'); }).join(''),
  t(610, 66, 'ex', 'r s'), t(610, 226, 'df', 'r s'), t(610, 128, 'nm', 'r s'), t(340, 288, 'yr', 's'), v(20, 140, 'ya', 's')
], {ex:'अधिक (+20% या अधिक)|Excess (+20% or more)', df:'कम (−20% से −59%)|Deficient (−20% to −59%)', nm:'सामान्य पट्टी ±19%|Normal band ±19%', yr:'वर्ष क्रमांक|Year number', ya:'विचलन (%)|Departure (%)'},
  'नीले दंड अधिक वर्षा, लाल दंड कम वर्षा और धूसर दंड सामान्य वर्ष दर्शाते हैं।|Blue bars are excess years, red bars deficient years and grey bars normal years.')
];

/* ---------- 8. हिम पिघलन एवं समुद्र तल वृद्धि ---------- */
N[7] = {
hi:['हिम का पिघलना एवं समुद्र तल में वृद्धि', [
"तापमान बढ़ने का एक बड़ा परिणाम हिमनदों और हिम-आवरण का घटना तथा समुद्र तल का ऊपर उठना है। हिमालय के हिमनद गंगा, सिंधु और ब्रह्मपुत्र जैसी नदियों को जल देते हैं, जबकि भारत की लंबी तटरेखा पर करोड़ों लोग रहते हैं। इस प्रैक्टिकल में मानचित्रों, उपग्रह चित्रों और आँकड़ों से इन दोनों परिवर्तनों को मापना सीखा जाता है।",
"हिमनद के पीछे हटने का मापन (चित्र 1): हिमनद का निचला सिरा ‘थूथन’ (स्नाउट) कहलाता है। अलग-अलग वर्षों के स्रोत लें—पुरानी टोपोशीट और Landsat या Sentinel के बादल-रहित, ग्रीष्म-अंत के दृश्य। सभी को एक ही प्रक्षेप में भू-संदर्भित करें, हर वर्ष की थूथन-रेखा और हिमनद की सीमा अंकीकृत करें, और घाटी की मध्य-रेखा के साथ थूथनों के बीच की दूरी मापें। पीछे हटने की दर = दूरी ÷ वर्षों का अंतर। उदाहरण (काल्पनिक): 1990 से 2020 के बीच थूथन 450 मी पीछे हटा, तो औसत दर 450 ÷ 30 = 15 मी प्रति वर्ष। इसी प्रकार हिमनद के क्षेत्रफल का प्रतिशत परिवर्तन = (नया − पुराना) ÷ पुराना × 100 निकालें।",
"हिम-आवरण का मानचित्रण: सामान्यीकृत अंतर हिम सूचकांक NDSI = (हरा − लघु-तरंग अवरक्त) ÷ (हरा + लघु-तरंग अवरक्त)। हिम हरे प्रकाश को अधिक और लघु-तरंग अवरक्त को कम परावर्तित करता है, इसलिए हिम का NDSI ऊँचा होता है; सामान्यतः 0.4 से अधिक मान को हिम माना जाता है। Landsat 8/9 में ये क्रमशः बैंड 3 और बैंड 6 हैं। विभिन्न वर्षों के एक ही महीने के हिम-आवरण क्षेत्र की तुलना करें। ध्यान रहे कि बादल और मलबे से ढका हिमनद (डेब्री-कवर्ड) भ्रम पैदा कर सकते हैं।",
"द्रव्यमान संतुलन की संकल्पना: हिमनद ऊपरी संचय क्षेत्र में हिम जोड़ता है और निचले क्षरण क्षेत्र में पिघलकर खोता है। जिस वर्ष पिघलन संचय से अधिक हो, उसका द्रव्यमान संतुलन ऋणात्मक होता है, और ऐसे वर्ष लगातार हों तो थूथन पीछे हटता है। हिम-रेखा (संचय और क्षरण क्षेत्रों की सीमा) की ऊँचाई का ऊपर उठना भी गर्म होती जलवायु का संकेत है।",
"समुद्र तल वृद्धि: इसके दो मुख्य कारण हैं—गर्म होने से समुद्री जल का तापीय प्रसार, और हिमनदों व ग्रीनलैंड-अंटार्कटिका की हिम-चादरों के पिघलने से अतिरिक्त जल। समुद्र तल ज्वार-मापी केंद्रों और 1993 से उपग्रह तुंगतामापी (अल्टीमीटर) से मापा जाता है। IPCC की छठी आकलन रिपोर्ट के अनुसार 1901 से 2018 के बीच वैश्विक औसत समुद्र तल लगभग 0.20 मी बढ़ा, और 2006–2018 में वृद्धि की दर लगभग 3.7 मिमी प्रति वर्ष रही।",
"अभ्यास 1—ज्वार-मापी आँकड़े: किसी तटीय केंद्र (जैसे मुंबई या चेन्नई) के वार्षिक माध्य समुद्र तल के आँकड़े लेकर आलेख बनाएँ और प्रतीपगमन रेखा के ढाल से वृद्धि की दर (मिमी प्रति वर्ष) निकालें। स्थानीय भूमि का धँसना या उठना भी इस दर को प्रभावित करता है, इसलिए परिणाम ‘सापेक्ष’ समुद्र तल वृद्धि है।",
"अभ्यास 2—डूब क्षेत्र का मानचित्र (चित्र 2): तटीय DEM लेकर GIS में 0.5 मी, 1 मी और 2 मी ऊँचाई तक के क्षेत्रों को चुनें और उनका क्षेत्रफल, उनमें आने वाली बस्तियाँ, सड़कें और कृषि भूमि निकालें। चित्र 2 में देखें कि मंद ढाल वाले तट पर थोड़ी-सी वृद्धि भी बड़ी दूरी तक भूमि डुबो देती है, जबकि खड़ी ढाल वाला तट कम प्रभावित होता है। यह विधि सरल ‘बाथटब’ मॉडल है; इसमें तटबंध, ज्वार, तूफ़ान-लहर और नदी-संपर्क का ध्यान नहीं रखा जाता, इसलिए परिणाम को संकेत मात्र मानें।",
"फ़ाइल और सावधानियाँ: हर मानचित्र पर तिथि और स्रोत लिखें; DEM की ऊर्ध्वाधर शुद्धता प्रायः कुछ मीटर होती है, इसलिए 0.5 मी जैसे छोटे अंतर पर सतर्क निष्कर्ष लिखें। उपग्रह आँकड़े केवल आधिकारिक पोर्टलों से लें, और अंत में लिखें कि इन परिवर्तनों का जल-संसाधन, आपदा जोखिम और तटीय बस्तियों पर क्या प्रभाव हो सकता है।"
]],
en:['Ice melting and sea level rise', [
"A major result of rising temperature is the shrinking of glaciers and snow cover and the rise of sea level. Himalayan glaciers feed rivers such as the Ganga, Indus and Brahmaputra, while crores of people live along India’s long coastline. In this practical, both changes are measured from maps, satellite images and data.",
"Measuring glacier retreat (Figure 1): the lower end of a glacier is its snout. Take sources from different years: old topographical sheets and cloud-free, late-summer Landsat or Sentinel scenes. Georeference all of them to one projection, digitise each year’s snout line and glacier boundary, and measure the distance between the snouts along the valley centre line. Rate of retreat = distance ÷ number of years. Example (imaginary): between 1990 and 2020 the snout retreated 450 m, so the mean rate is 450 ÷ 30 = 15 m per year. Similarly calculate the percentage change in glacier area = (new − old) ÷ old × 100.",
"Mapping snow cover: Normalised Difference Snow Index NDSI = (green − shortwave infrared) ÷ (green + shortwave infrared). Snow reflects green light strongly and shortwave infrared weakly, so snow has a high NDSI; values above about 0.4 are usually taken as snow. In Landsat 8/9 these are bands 3 and 6. Compare the snow-covered area for the same month in different years. Note that clouds and debris-covered glaciers can cause confusion.",
"The idea of mass balance: a glacier gains snow in its upper accumulation zone and loses it by melting in its lower ablation zone. In a year when melting exceeds accumulation, the mass balance is negative, and if such years continue, the snout retreats. A rise in the height of the snow line (the boundary between accumulation and ablation zones) is also a sign of a warming climate.",
"Sea level rise: it has two main causes: thermal expansion of sea water as it warms, and extra water from melting glaciers and the Greenland and Antarctic ice sheets. Sea level is measured by tide gauges and, since 1993, by satellite altimeters. According to the IPCC Sixth Assessment Report, global mean sea level rose by about 0.20 m between 1901 and 2018, and the rate of rise in 2006–2018 was about 3.7 mm per year.",
"Exercise 1, tide-gauge data: take the annual mean sea level data of a coastal station (such as Mumbai or Chennai), draw a graph, and find the rate of rise (mm per year) from the slope of the regression line. Local sinking or uplift of the land also affects this rate, so the result is ‘relative’ sea level rise.",
"Exercise 2, an inundation map (Figure 2): take a coastal DEM and, in GIS, select areas up to 0.5 m, 1 m and 2 m in height, and calculate their area and the settlements, roads and farmland within them. Figure 2 shows that on a gently sloping coast even a small rise floods land far inland, while a steep coast is less affected. This is a simple ‘bathtub’ model; it ignores embankments, tides, storm surges and river connections, so treat the result only as an indication.",
"File and precautions: write the date and source on every map; the vertical accuracy of a DEM is often a few metres, so be cautious in conclusions about small differences such as 0.5 m. Take satellite data only from official portals, and end by writing what these changes may mean for water resources, disaster risk and coastal settlements."
]]};
G[7] = [
F('चित्र 1. हिमनद के थूथन का पीछे हटना (सांकेतिक)|Figure 1. Retreat of a glacier snout (schematic)', 660, 300, [
  p('M20 40 L240 60 L620 70 L620 230 L240 240 L20 260 Z', 'fl lt c0'),
  p('M20 80 C150 90 250 110 300 120 C330 150 330 160 300 180 C250 190 150 210 20 220 Z', 'fl lt c1'),
  p('M300 120 C340 130 380 135 400 140 L400 160 C380 165 340 170 300 180', 'fl lt c1', 'opacity:0.55'),
  p('M400 140 C430 143 460 145 480 148 L480 152 C460 155 430 157 400 160', 'fl lt c1', 'opacity:0.3'),
  p('M300 120 C330 150 330 160 300 180', 'k'), p('M400 140 C415 150 415 152 400 160', 'k d'), p('M480 148 C490 150 490 150 480 152', 'k d'),
  p('M485 150 C530 152 570 158 620 150', 'sk c1', 'stroke-width:2'),
  x(480, 132, '1990', 's b'), x(400, 124, '2005', 's b'), x(300, 104, '2020', 's b'),
  p('M300 205 L480 205', 'ar2'), x(390, 222, '450 m', 'b'), t(390, 250, 'rt', 's'),
  t(120, 150, 'gl', 'b'), t(560, 140, 'rv', 's')
], {rt:'दर = 450 ÷ 30 = 15 मी/वर्ष|rate = 450 ÷ 30 = 15 m/yr', gl:'हिमनद|Glacier', rv:'हिमनदी धारा|Meltwater stream'},
  'ठोस रेखा = वर्तमान थूथन; टूटी रेखाएँ = पुराने वर्षों के थूथन। आँकड़े काल्पनिक।|Solid line = present snout; broken lines = snouts of earlier years. Imaginary data.'),
F('चित्र 2. समुद्र तल वृद्धि: मंद और तीव्र ढाल वाले तट|Figure 2. Sea level rise: gentle and steep coasts', 660, 290, [
  p('M20 200 L300 140 L300 250 L20 250 Z', 'fl lt c2'), p('M20 165 L135 165 L135 250 L20 250 Z', 'fl lt c1', 'opacity:0.6'),
  l(20, 180, 300, 180, 't d'), l(20, 165, 300, 165, 'k d'), r(20, 180, 75, 70, 'wt'), p('M20 200 L300 140', 'k'),
  t(160, 40, 'g1', 'b'), x(305, 169, '+1 m', 'l s'), t(24, 240, 'now', 'l s'), p('M95 210 L135 210', 'ar2'), t(142, 214, 'ls', 'l s'),
  p('M360 250 L360 200 L460 200 L520 80 L640 80 L640 250 Z', 'fl lt c2'),
  l(360, 180, 640, 180, 't d'), l(360, 165, 640, 165, 'k d'), r(360, 180, 100, 70, 'wt'), r(360, 165, 112, 15, 'wt', 0), p('M360 200 L460 200 L520 80 L640 80', 'k'),
  t(500, 40, 'g2', 'b'), x(625, 160, '+1 m', 'r s'), t(500, 270, 'sm', 's')
], {g1:'मंद ढाल: बड़ा भाग डूबता है|Gentle slope: a wide strip floods', g2:'तीव्र ढाल: कम भाग डूबता है|Steep slope: a narrow strip floods',
  now:'वर्तमान तल|Present level', ls:'डूबने वाली भूमि|Flooded land', sm:'(चट्टानी तट)|(rocky coast)'},
  'टूटी पतली रेखा = वर्तमान समुद्र तल; टूटी मोटी रेखा = 1 मी अधिक। सरल ‘बाथटब’ मॉडल, ऊर्ध्वाधर पैमाना बढ़ाकर।|Thin broken line = present sea level; thick broken line = 1 m higher. Simple ‘bathtub’ model, vertical scale exaggerated.')
];

/* ---------- 9. रेडियोकार्बन ---------- */
N[8] = {
hi:['रेडियोकार्बन काल-निर्धारण के आँकड़ों पर प्रायोगिक फ़ाइल', [
"पुराभूगोल में झीलों, दलदलों, नदी-वेदिकाओं, हिमोढ़ों और गुफाओं के निक्षेपों से अतीत के पर्यावरण का पुनर्निर्माण किया जाता है। इसके लिए यह जानना आवश्यक है कि निक्षेप कितना पुराना है। रेडियोकार्बन (कार्बन-14) काल-निर्धारण पिछले लगभग 50,000 वर्षों के जैविक पदार्थों की आयु बताने की सबसे प्रचलित विधि है। पाठ्यक्रम के अनुसार इस प्रैक्टिकल में प्रयोगशाला कार्य नहीं, बल्कि प्रकाशित (उपलब्ध) रेडियोकार्बन तिथियों का संकलन, गणना और व्याख्या करके फ़ाइल बनानी है।",
"सिद्धांत (चित्र 1): वायुमंडल में ब्रह्मांडीय किरणों के प्रभाव से नाइट्रोजन से कार्बन-14 बनता है, जो कार्बन डाइऑक्साइड के रूप में पौधों में और भोजन-शृंखला द्वारा सभी जीवों में पहुँचता है। जीवित रहते हुए जीव में C-14 का अनुपात वायुमंडल जैसा रहता है। मृत्यु के बाद नया C-14 आना बंद हो जाता है और उपस्थित C-14 रेडियोधर्मी क्षय से घटता जाता है। इसकी अर्ध-आयु लगभग 5,730 वर्ष है—अर्थात हर 5,730 वर्ष में शेष C-14 आधा रह जाता है।",
"सरल गणना: यदि नमूने में आज के जीवित पदार्थ की तुलना में 25% C-14 बचा है, तो दो अर्ध-आयु बीत चुकी हैं (100 → 50 → 25), अतः आयु ≈ 2 × 5,730 = 11,460 वर्ष। सामान्य सूत्र: आयु = (अर्ध-आयु ÷ 0.693) × ln(N₀ ÷ N), जहाँ N₀ ÷ N प्रारंभिक और वर्तमान C-14 का अनुपात है। ध्यान दें कि प्रयोगशालाएँ परंपरा से ‘परंपरागत रेडियोकार्बन आयु’ लिबी की पुरानी अर्ध-आयु 5,568 वर्ष पर देती हैं (आयु = 8,033 × ln(N₀ ÷ N)); उसी 25% वाले नमूने की परंपरागत आयु लगभग 11,140 वर्ष होगी। इसलिए प्रकाशित आयु को बदलना नहीं, बल्कि सही ढंग से पढ़ना सीखें।",
"प्रकाशित तिथि को पढ़ना: एक सामान्य तिथि इस प्रकार लिखी होती है—‘5200 ± 60 14C वर्ष BP’। यहाँ BP का अर्थ ‘वर्तमान से पहले’ है, जहाँ ‘वर्तमान’ = 1950 ई. माना जाता है; ± 60 मापन की अनिश्चितता (एक मानक विचलन) है। साथ में प्रयोगशाला-कोड, नमूने का पदार्थ (लकड़ी का कोयला, लकड़ी, पीट, शंख, अस्थि), गहराई और δ13C सुधार दिया होता है। वायुमंडल में C-14 का स्तर अतीत में बदलता रहा, इसलिए रेडियोकार्बन आयु को कैलिब्रेशन वक्र (जैसे IntCal) से ‘कैलेंडर आयु’ में बदला जाता है, जो ‘cal BP’ में लिखी जाती है।",
"फ़ाइल की तैयारी: (1) किसी क्षेत्र—जैसे हिमालय की कोई झील या गंगा के मैदान का कोई दलदल—के बारे में शोध-पत्रों या पुस्तकों से रेडियोकार्बन तिथियाँ एकत्र करें और हर स्रोत का पूरा संदर्भ लिखें। (2) सारणी बनाएँ: क्रमांक, स्थल, अक्षांश-देशांतर, प्रयोगशाला-कोड, पदार्थ, गहराई (मी), 14C आयु BP ± त्रुटि, कैलिब्रेटेड आयु और स्रोत। (3) तिथियों से आयु-गहराई आलेख बनाएँ (चित्र 2): x-अक्ष पर आयु और y-अक्ष पर गहराई (नीचे की ओर बढ़ती)। (4) अवसादन दर निकालें: दो तिथियों के बीच गहराई का अंतर ÷ आयु का अंतर।",
"उदाहरण (काल्पनिक): एक झील-कोर में 0.6 मी पर 1,200 BP, 1.2 मी पर 2,400 BP, 2.4 मी पर 5,200 BP और 3.0 मी पर 7,000 BP। 1.2 से 2.4 मी के बीच दर = 1.2 मी ÷ 2,800 वर्ष ≈ 0.43 मिमी प्रति वर्ष; 2.4 से 3.0 मी के बीच = 0.6 मी ÷ 1,800 वर्ष ≈ 0.33 मिमी प्रति वर्ष। दरों में अंतर जलवायु या अपरदन में बदलाव का संकेत हो सकता है, जिसकी पुष्टि पराग, कणाकार आदि अन्य प्रमाणों से की जाती है।",
"सावधानियाँ और सीमाएँ: लगभग 50,000 वर्ष से पुराने पदार्थ में C-14 इतना कम बचता है कि मापा नहीं जा सकता; नई जड़ों या भू-जल से संदूषण आयु को कम दिखा सकता है; पुराने चूना-पत्थर के कार्बन वाले जल में बने शंख ‘अधिक पुराने’ दिख सकते हैं (रिज़र्वायर प्रभाव); और 1950 के बाद परमाणु परीक्षणों ने वायुमंडलीय C-14 बढ़ा दिया। फ़ाइल में हर संख्या का स्रोत दें—दूसरों की प्रकाशित तिथियाँ सारणी में संदर्भ सहित लेना वैध है, पर उनके लेख का पाठ अपने नाम से न लिखें।"
]],
en:['Practical file on radiocarbon dating data', [
"In palaeogeography, past environments are reconstructed from deposits in lakes, swamps, river terraces, moraines and caves. For this we must know how old a deposit is. Radiocarbon (carbon-14) dating is the most widely used method for dating organic material from roughly the last 50,000 years. As the syllabus says, this practical involves not laboratory work but compiling, calculating and interpreting published (existing) radiocarbon dates to prepare a file.",
"Principle (Figure 1): cosmic rays produce carbon-14 from nitrogen in the atmosphere; as carbon dioxide it enters plants and, through food chains, all living things. While alive, an organism keeps the same proportion of C-14 as the atmosphere. After death no new C-14 enters and the C-14 present decreases by radioactive decay. Its half-life is about 5,730 years: every 5,730 years the remaining C-14 halves.",
"A simple calculation: if a sample keeps 25% of the C-14 of living material today, two half-lives have passed (100 → 50 → 25), so its age ≈ 2 × 5,730 = 11,460 years. General formula: age = (half-life ÷ 0.693) × ln(N₀ ÷ N), where N₀ ÷ N is the ratio of initial to present C-14. Note that laboratories by convention report a ‘conventional radiocarbon age’ using Libby’s older half-life of 5,568 years (age = 8,033 × ln(N₀ ÷ N)); the same 25% sample would have a conventional age of about 11,140 years. So learn to read published ages correctly rather than recalculating them.",
"Reading a published date: a typical date is written as ‘5200 ± 60 14C yr BP’. BP means ‘before present’, where ‘present’ is taken as AD 1950; ± 60 is the measurement uncertainty (one standard deviation). The laboratory code, sample material (charcoal, wood, peat, shell, bone), depth and δ13C correction are also given. Because atmospheric C-14 levels changed in the past, radiocarbon ages are converted to ‘calendar ages’ with a calibration curve (such as IntCal), written as ‘cal BP’.",
"Preparing the file: (1) collect radiocarbon dates for a region, such as a Himalayan lake or a swamp in the Ganga plain, from research papers or books, and write the full reference of each source; (2) make a table: serial number, site, latitude-longitude, laboratory code, material, depth (m), 14C age BP ± error, calibrated age and source; (3) draw an age-depth graph from the dates (Figure 2), with age on the x-axis and depth on the y-axis (increasing downwards); and (4) calculate sedimentation rates: difference in depth between two dates ÷ difference in age.",
"Example (imaginary): in a lake core, 1,200 BP at 0.6 m, 2,400 BP at 1.2 m, 5,200 BP at 2.4 m and 7,000 BP at 3.0 m. Between 1.2 and 2.4 m the rate = 1.2 m ÷ 2,800 years ≈ 0.43 mm per year; between 2.4 and 3.0 m = 0.6 m ÷ 1,800 years ≈ 0.33 mm per year. A difference in rates may signal a change in climate or erosion, to be confirmed with other evidence such as pollen and grain size.",
"Precautions and limits: material older than about 50,000 years keeps too little C-14 to measure; contamination from young roots or groundwater can make ages look younger; shells formed in water carrying carbon from old limestone can look ‘too old’ (the reservoir effect); and nuclear tests after 1950 raised atmospheric C-14. Give the source of every number in the file: using other people’s published dates in a table with references is lawful, but do not copy the text of their articles as your own."
]]};
G[8] = [
F('चित्र 1. कार्बन-14 का क्षय वक्र|Figure 1. Decay curve of carbon-14', 660, 300, [
  l(70, 30, 70, 250), l(70, 250, 620, 250),
  [0, 25, 50, 75, 100].map(function(z){ var y = 250 - z * 2; return l(66, y, 70, y) + x(62, y + 4, String(z), 'r s'); }).join(''),
  [0, 1, 2, 3, 4, 5].map(function(k){ var xx = 70 + k * 100; return l(xx, 250, xx, 254) + x(xx, 270, String(k * 5730), 's'); }).join(''),
  p('M' + (function(){ var s = []; for (var k = 0; k <= 5.01; k += 0.1) s.push((70 + k * 100).toFixed(1) + ' ' + (250 - 200 * Math.pow(0.5, k)).toFixed(1)); return s.join(' L'); })(), 'sk c8'),
  [[1, 50], [2, 25], [3, 12.5]].map(function(q){ var xx = 70 + q[0] * 100, y = 250 - q[1] * 2; return l(70, y, xx, y, 't d') + l(xx, y, xx, 250, 't d') + c(xx, y, 4, 'fl dk c8'); }).join(''),
  x(180, 146, '50%', 'l s b'), x(280, 196, '25%', 'l s b'), x(380, 221, '12.5%', 'l s b'),
  t(345, 292, 'xa', 's'), v(22, 140, 'ya', 's'), t(450, 80, 'hl', 'l s')
], {xa:'मृत्यु के बाद बीते वर्ष|Years since death', ya:'शेष C-14 (%)|C-14 remaining (%)', hl:'अर्ध-आयु ≈ 5,730 वर्ष|Half-life ≈ 5,730 years'},
  'हर अर्ध-आयु पर शेष C-14 आधा हो जाता है; 25% शेष = लगभग 11,460 वर्ष।|C-14 halves with each half-life; 25% left = about 11,460 years.'),
F('चित्र 2. झील-कोर का आयु-गहराई आलेख (काल्पनिक)|Figure 2. Age-depth graph of a lake core (imaginary)', 660, 320, [
  r(20, 40, 50, 240, 'fl lt c2'), [0.6, 1.2, 2.4, 3.0].map(function(d){ var y = 40 + d * 80; return l(20, y, 70, y, 'k') + c(45, y, 4, 'fl dk c8'); }).join(''),
  t(45, 30, 'core', 's b'),
  l(140, 40, 140, 280), l(140, 40, 620, 40),
  [0, 2000, 4000, 6000, 8000].map(function(z){ var xx = 140 + z * 0.06; return l(xx, 36, xx, 40) + x(xx, 30, String(z), 's'); }).join(''),
  [0, 1, 2, 3].map(function(d){ var y = 40 + d * 80; return l(136, y, 140, y) + x(132, y + 4, String(d), 'r s'); }).join(''),
  p('M140 40 L' + [[1200, 0.6], [2400, 1.2], [5200, 2.4], [7000, 3.0]].map(function(q){ return (140 + q[0] * 0.06) + ' ' + (40 + q[1] * 80); }).join(' L'), 'sk c1'),
  [[1200, 0.6], [2400, 1.2], [5200, 2.4], [7000, 3.0]].map(function(q){ return c(140 + q[0] * 0.06, 40 + q[1] * 80, 5, 'fl dk c8'); }).join(''),
  x(300, 175, '≈ 0.43 mm/yr', 'l s b'), x(490, 248, '≈ 0.33 mm/yr', 'l s b'),
  t(380, 306, 'xa', 's'), v(100, 160, 'ya', 's')
], {core:'कोर|Core', xa:'आयु (14C वर्ष BP); ऊपर अंकित|Age (14C yr BP), scale at top', ya:'गहराई (मी)|Depth (m)'},
  'लाल बिन्दु = तिथि वाले नमूने; रेखा का ढाल अवसादन दर बताता है।|Red dots = dated samples; the slope of the line gives the sedimentation rate.')
];

/* ---------- 10. वृक्ष-वलय एवं वार्व ---------- */
N[9] = {
hi:['वृद्धिशील विधियाँ: वृक्ष-वलय काल-निर्धारण एवं वार्व कालक्रम', [
"कुछ प्राकृतिक अभिलेख हर वर्ष एक नई परत जोड़ते हैं, जैसे पेड़ का वार्षिक वलय या ठंडी झील की वार्षिक तलछट-परत। इन परतों को गिनकर सीधे कैलेंडर वर्षों में आयु निकाली जा सकती है; इसलिए इन्हें ‘वृद्धिशील’ (इंक्रीमेंटल) विधियाँ कहते हैं। ये बहुत सटीक होती हैं और रेडियोकार्बन कैलिब्रेशन में भी सहायक हैं।",
"वृक्ष-वलय (डेंड्रोक्रोनोलॉजी): शीतोष्ण और पर्वतीय क्षेत्रों में पेड़ हर वर्ष एक वलय बनाता है। बसंत-ग्रीष्म की तेज़ वृद्धि से बनी चौड़ी, हल्की ‘प्रारंभिक लकड़ी’ और देर-ग्रीष्म-पतझड़ की धीमी वृद्धि से बनी संकरी, गहरी ‘अंतिम लकड़ी’ मिलकर एक वार्षिक वलय बनाते हैं (चित्र 1)। अनुकूल वर्ष (उचित वर्षा या ताप) में वलय चौड़ा और प्रतिकूल वर्ष (सूखा, अधिक ठंड) में संकरा होता है। इस विधि की नींव बीसवीं सदी के आरंभ में अमेरिकी खगोलशास्त्री ए. ई. डगलस ने रखी।",
"नमूना लेना और मापन: जीवित पेड़ को काटे बिना ‘इंक्रीमेंट बोरर’ (एक खोखली बरमा) से छाल से केंद्र (पिथ) तक एक पतला बेलनाकार कोर निकाला जाता है, सामान्यतः छाती की ऊँचाई पर, हर पेड़ से दो दिशाओं में। कोर को लकड़ी की पट्टी पर चिपकाकर रेती-कागज़ से चिकना किया जाता है, ताकि वलय स्पष्ट दिखें। फिर सूक्ष्मदर्शी के नीचे बाहर से भीतर की ओर वलय गिने जाते हैं—सबसे बाहरी पूरा वलय नमूना लेने का वर्ष होता है—और हर वलय की चौड़ाई मापी जाती है।",
"क्रॉस-डेटिंग (चित्र 2): केवल गिनना पर्याप्त नहीं, क्योंकि कभी कोई वलय बनता ही नहीं (गायब वलय) या एक वर्ष में दो वलय बन जाते हैं (छद्म वलय)। इसलिए कई पेड़ों के चौड़े-संकरे वलयों के प्रतिरूप का मिलान किया जाता है; जैसे किसी विशेष सूखे वर्ष का संकरा वलय सभी पेड़ों में दिखेगा। जीवित पेड़ों के ज्ञात वर्षों वाले क्रम को पुराने भवनों की लकड़ी या दबे हुए तनों के प्रतिरूप से जोड़कर कालक्रम को सैकड़ों-हज़ारों वर्ष पीछे तक बढ़ाया जाता है। साधारण ‘स्केलेटन प्लॉट’ में केवल संकरे वलयों को रेखाओं से अंकित करके मिलान किया जाता है।",
"उपयोग: वलय-चौड़ाई को आयु-प्रभाव हटाकर ‘वलय-चौड़ाई सूचकांक’ में बदला जाता है और उसका वर्षा या तापमान से सहसंबंध निकालकर अतीत की जलवायु का पुनर्निर्माण किया जाता है। हिमालय में देवदार जैसे शंकुधारी पेड़ों पर ऐसे अनेक अध्ययन हुए हैं। इससे सूखे, बाढ़, भू-स्खलन, हिमनद की प्रगति और वन-अग्नि जैसी घटनाओं के वर्ष भी निकाले जाते हैं।",
"वार्व कालक्रम (चित्र 3): ‘वार्व’ स्वीडिश शब्द है, जिसका अर्थ है वार्षिक परत। हिमनदों के पास की झीलों में ग्रीष्म में पिघलन-जल मोटा, हल्के रंग का गाद-बालू लाता है, जबकि सर्दी में झील जम जाने पर पानी शांत रहता है और महीन, गहरे रंग की मृत्तिका धीरे-धीरे बैठती है। हल्की और गहरी परत का एक जोड़ा एक वर्ष है। स्वीडिश भूवैज्ञानिक जेरार्ड डी गीयर ने उन्नीसवीं सदी के अंत और बीसवीं के आरंभ में वार्वों को गिनकर और अलग-अलग झीलों के क्रमों का मिलान करके हिमयुग के अंत में बर्फ़ के पीछे हटने का कालक्रम बनाया।",
"वार्व प्रैक्टिकल: प्रकाशित झील-कोर चित्रों या दिए गए नमूना-चित्रों पर (1) परत-जोड़े पहचानें, (2) ऊपर से नीचे गिनें, (3) हर जोड़े की मोटाई मापें और (4) मोटाई का आलेख बनाएँ। मोटी वार्व अधिक पिघलन या अधिक अपरदन वाले वर्ष का संकेत है। यदि ऊपरी परत का वर्ष ज्ञात है (जैसे कोर लेने का वर्ष), तो हर परत को कैलेंडर वर्ष दिया जा सकता है।",
"सावधानियाँ और फ़ाइल: वलय या वार्व न दिखने, टूटने या गड़बड़ होने पर गिनती में भूल हो सकती है, इसलिए सदा कई नमूनों से क्रॉस-डेटिंग करें। पेड़ से कोर लेने के लिए वन विभाग की अनुमति लें, और हर नमूने का स्थान, प्रजाति, ऊँचाई और तिथि लिखें। फ़ाइल में वलय/वार्व की गिनती की सारणी, मोटाई का आलेख, क्रॉस-डेटिंग चित्र और निष्कर्ष लगाएँ।"
]],
en:['Incremental methods: tree-ring dating and varve chronology', [
"Some natural records add a new layer every year, such as a tree’s annual ring or the annual sediment layer of a cold lake. By counting these layers, age can be found directly in calendar years; hence they are called incremental methods. They are very precise and also help in calibrating radiocarbon dates.",
"Tree rings (dendrochronology): in temperate and mountain regions a tree forms one ring each year. Wide, light ‘earlywood’ from fast growth in spring and summer and narrow, dark ‘latewood’ from slow growth in late summer and autumn together make one annual ring (Figure 1). In a favourable year (adequate rain or warmth) the ring is wide, and in an unfavourable year (drought, severe cold) it is narrow. The method was founded in the early twentieth century by the American astronomer A. E. Douglass.",
"Sampling and measurement: without cutting a living tree, a thin cylindrical core is taken from bark to centre (pith) with an increment borer (a hollow drill), usually at breast height and in two directions per tree. The core is glued onto a wooden strip and smoothed with sandpaper so that the rings show clearly. Then, under a microscope, rings are counted from the outside inwards (the outermost complete ring is the year of sampling) and the width of each ring is measured.",
"Cross-dating (Figure 2): counting alone is not enough, because sometimes a ring does not form (a missing ring) or two form in one year (a false ring). So the pattern of wide and narrow rings is matched across many trees; for example, the narrow ring of a particular drought year will appear in all trees. By linking the dated sequence of living trees with the pattern in timber from old buildings or buried trunks, the chronology is extended back hundreds or thousands of years. In a simple ‘skeleton plot’, only the narrow rings are marked with lines and matched.",
"Uses: ring widths are converted to a ‘ring-width index’ by removing the age effect, and their correlation with rainfall or temperature is used to reconstruct past climate. Many such studies have been made on Himalayan conifers such as deodar. The years of events such as droughts, floods, landslides, glacier advances and forest fires are also found this way.",
"Varve chronology (Figure 3): ‘varve’ is a Swedish word meaning an annual layer. In lakes near glaciers, summer meltwater brings thick, light-coloured silt and sand, while in winter, when the lake freezes, the water is still and fine, dark clay settles slowly. A pair of one light and one dark layer is one year. The Swedish geologist Gerard De Geer, in the late nineteenth and early twentieth centuries, counted varves and matched the sequences of different lakes to build a chronology of ice retreat at the end of the Ice Age.",
"Varve practical: on published lake-core photographs or given sample drawings, (1) identify the layer pairs, (2) count them from top to bottom, (3) measure the thickness of each pair, and (4) graph the thickness. A thick varve indicates a year of more melting or more erosion. If the year of the top layer is known (such as the year the core was taken), each layer can be given a calendar year.",
"Precautions and the file: unclear, broken or disturbed rings or varves can cause counting errors, so always cross-date with several samples. Get permission from the forest department before coring trees, and record the location, species, altitude and date of each sample. In the file, attach a table of ring or varve counts, a thickness graph, a cross-dating diagram and conclusions."
]]};
var RW = [7, 9, 4, 8, 3, 9, 8, 5, 10, 6, 2, 7];
function rings(){ var s = '', k; for (k = 12; k >= 1; k--){ var rr = 8 + k * 10 + (k % 3); s += e(150, 150, rr, rr * 0.93, k % 2 ? 'fl lt c4' : 'fl lt c2'); } return s; }
G[9] = [
F('चित्र 1. तने का अनुप्रस्थ काट, कोर और वार्षिक वलय|Figure 1. Cross-section of a trunk, a core and annual rings', 660, 300, [
  rings(), e(150, 150, 132, 123, 'k'), c(150, 150, 3, 'dt'),
  r(150, 146, 132, 8, 'fl c0'), t(150, 290, 'cs', 's'),
  r(330, 120, 300, 40, 'fl lt c4'),
  RW.map(function(w, i){ var xx = 335 + i * 24.5; return r(xx, 120, w * 1.6, 40, 'fl dk c2') ; }).join(''),
  t(480, 110, 'bk', 's'), x(335, 180, '←', 's'), t(345, 180, 'pt', 'l s'), t(620, 180, 'br', 'r s'),
  r(340, 220, 30, 16, 'fl lt c4'), t(378, 233, 'ew', 'l s'), r(500, 220, 12, 16, 'fl dk c2'), t(520, 233, 'lw', 'l s'),
  t(480, 270, 'one', 's')
], {cs:'अनुप्रस्थ काट; धूसर पट्टी = कोर|Cross-section; grey strip = core', bk:'कोर (बड़ा करके)|Core (enlarged)', pt:'केंद्र (पिथ)|Pith', br:'छाल की ओर|Towards bark',
  ew:'प्रारंभिक लकड़ी|Earlywood', lw:'अंतिम लकड़ी|Latewood', one:'एक हल्की + एक गहरी पट्टी = एक वर्ष|One light + one dark band = one year'}),
F('चित्र 2. क्रॉस-डेटिंग से कालक्रम बढ़ाना|Figure 2. Extending a chronology by cross-dating', 660, 260, [
  t(20, 30, 'a1', 'l b'), t(20, 140, 'a2', 'l b'),
  [3, 6, 2, 5, 7, 2, 6, 6, 3, 7, 5, 2, 6, 4].map(function(z, i){ return r(160 + i * 26, 90 - z * 7, 18, z * 7, 'fl ' + (z <= 2 ? 'c8' : 'c1')); }).join(''),
  [5, 4, 6, 3, 6, 3, 6, 2, 5, 7, 2, 6, 6, 3].map(function(z, i){ return r(30 + i * 26, 200 - z * 7, 18, z * 7, 'fl ' + (z <= 2 ? 'c8' : 'c2')); }).join(''),
  l(155, 92, 530, 92, 't'), l(25, 202, 400, 202, 't'),
  [2, 5].map(function(i){ return l(169 + i * 26, 96, 169 + i * 26, 132, 'k d'); }).join(''),
  t(445, 230, 'ov', 's'), x(530, 108, '2024', 'r s'), t(30, 222, 'old', 'l s')
], {a1:'जीवित पेड़ (वर्ष ज्ञात)|Living tree (years known)', a2:'पुरानी लकड़ी (वर्ष अज्ञात)|Old timber (years unknown)',
  ov:'लाल (संकरे) वलयों का प्रतिरूप मिलाकर दोनों क्रम जोड़े गए|The pattern of red (narrow) rings links the two series', old:'← कालक्रम पीछे की ओर बढ़ा|← chronology extended back'},
  'हर दंड एक वर्ष के वलय की चौड़ाई है; आँकड़े सांकेतिक।|Each bar is one year’s ring width; schematic values.'),
F('चित्र 3. वार्व: हिमनदी झील की वार्षिक परतें|Figure 3. Varves: annual layers of a glacial lake', 660, 335, [
  [16, 10, 22, 12, 18, 9, 14, 20, 11, 15].reduce(function(acc, th, i){
    var y = acc.y; th = th * 1.4; var s = acc.s + r(120, y, 160, th, 'fl lt c4') + r(120, y + th, 160, 7, 'fl dk c0') + x(300, y + th / 2 + 8, String(i + 1), 'l s');
    return {y:y + th + 7, s:s};
  }, {y:20, s:''}).s,
  r(120, 20, 160, 276, 'k'),
  r(360, 60, 26, 18, 'fl lt c4'), t(396, 74, 'su', 'l s'), r(360, 100, 26, 8, 'fl dk c0'), t(396, 109, 'wi', 'l s'),
  t(360, 150, 'cnt', 'l s'), t(360, 175, 'th', 'l s'), t(360, 200, 'yr', 'l s'), x(330, 30, '↓', 'b'), t(200, 322, 'top', 's')
], {su:'ग्रीष्म: मोटी, हल्की गाद-बालू|Summer: thick, light silt and sand', wi:'शीत: पतली, गहरी मृत्तिका|Winter: thin, dark clay',
  cnt:'हल्की + गहरी परत = 1 वर्ष|Light + dark layer = 1 year', th:'मोटी परत = अधिक पिघलन का वर्ष|Thick layer = year of more melting', yr:'ऊपर से नीचे गिनें: 10 वार्व = 10 वर्ष|Count top to bottom: 10 varves = 10 years',
  top:'झील-कोर (ऊपर = नवीनतम)|Lake core (top = youngest)'})
];

/* ---------- 11. OSL एवं TSL ---------- */
N[10] = {
hi:['आयु-आकलन काल-निर्धारण: OSL एवं TSL विधियाँ', [
"रेडियोकार्बन केवल जैविक पदार्थ पर और लगभग 50,000 वर्ष तक काम करता है। परंतु बालू के टीले, नदी-वेदिकाएँ, हिमोढ़, तटीय कगारें और लोएस जैसे निक्षेपों में प्रायः जैविक पदार्थ नहीं होता। इनकी आयु ‘संदीप्ति’ (ल्यूमिनेसेंस) विधियों से निकाली जाती है: प्रकाशीय उद्दीप्त संदीप्ति (Optically Stimulated Luminescence, OSL) और तापीय उद्दीप्त संदीप्ति (Thermally Stimulated Luminescence, TSL), जिसे प्रायः थर्मोल्यूमिनेसेंस (TL) कहते हैं। ये विधियाँ यह बताती हैं कि खनिज कण अंतिम बार कब धूप में आए थे या कब गर्म किए गए थे।",
"सिद्धांत—‘संदीप्ति घड़ी’ (चित्र 1): क्वार्ट्ज़ और फ़ेल्डस्पार के कण आसपास की मिट्टी में उपस्थित यूरेनियम, थोरियम, पोटैशियम और ब्रह्मांडीय किरणों से निरंतर हल्का विकिरण ग्रहण करते हैं। इससे इलेक्ट्रॉन क्रिस्टल के दोषों (‘जालों’) में फँसकर जमा होते जाते हैं, मानो घड़ी चल रही हो। जब कण धूप में आता है (OSL) या 300–500°C तक गर्म होता है (TL), फँसे इलेक्ट्रॉन मुक्त हो जाते हैं और घड़ी शून्य हो जाती है। निक्षेप के दबने के बाद संचय फिर शुरू होता है। प्रयोगशाला में कण को प्रकाश या ताप से उद्दीप्त करने पर फँसे इलेक्ट्रॉन प्रकाश के रूप में ऊर्जा छोड़ते हैं; इस प्रकाश की मात्रा दबे रहने के समय के अनुपात में होती है।",
"आयु का सूत्र: आयु = समतुल्य मात्रा (De) ÷ मात्रा-दर। De वह कुल विकिरण मात्रा है जो कण ने दबे रहने के दौरान ग्रहण की, जिसे ग्रे (Gy) में मापा जाता है; प्रयोगशाला में ज्ञात विकिरण देकर संदीप्ति-संकेत की तुलना से यह निकाला जाता है। मात्रा-दर प्रति हज़ार वर्ष मिलने वाली मात्रा (Gy/ka) है, जो नमूने और आसपास के U, Th, K की मात्रा, ब्रह्मांडीय विकिरण और नमी से निकाली जाती है। उदाहरण (काल्पनिक): De = 30 Gy और मात्रा-दर = 3 Gy/ka हो, तो आयु = 30 ÷ 3 = 10 ka, अर्थात लगभग 10,000 वर्ष। यदि नमी अधिक हो तो जल कुछ विकिरण सोख लेता है और मात्रा-दर घटती है; इसीलिए नमी का सही मान आवश्यक है।",
"OSL और TL में अंतर: OSL में प्रकाश से उद्दीप्त किया जाता है और यह धूप से शून्य हुए अवसादों—पवन-जनित बालू, नदी और तटीय निक्षेप—के लिए उपयुक्त है; क्वार्ट्ज़ OSL से सामान्यतः कुछ दशकों से लगभग 1–2 लाख वर्ष तक की आयु निकाली जाती है, सीमा नमूने की विकिरण-दर पर निर्भर करती है। TL में ताप से उद्दीप्त किया जाता है और यह आग में पके पदार्थों—मृद्भांड, ईंट, जली हुई चकमक, ज्वालामुखी से गर्म हुई परत—की आयु के लिए विशेष उपयोगी है; अवसादों में भी इसका प्रयोग हुआ है, पर धूप से TL संकेत धीरे और कम पूर्णता से शून्य होता है।",
"नमूना लेने की विधि (चित्र 2): नमूना ऐसा हो कि उस पर बिलकुल प्रकाश न पड़े। ताज़ा काटे गए खंड-मुख पर अपारदर्शी स्टील या PVC नली को हथौड़े से भीतर ठोका जाता है, फिर निकालकर दोनों सिरे तुरंत काले ढक्कन या टेप से बंद किए जाते हैं। साथ में मात्रा-दर और नमी के लिए नली के आसपास से अलग थैली में मिट्टी ली जाती है। हर नमूने की गहराई, स्थान (GPS), निक्षेप का प्रकार और फ़ोटो दर्ज किए जाते हैं। प्रयोगशाला में नली खोलने का काम लाल या एम्बर प्रकाश में होता है, और बाहरी किनारों की मिट्टी, जो प्रकाश में आ सकती थी, हटा दी जाती है।",
"प्रायोगिक फ़ाइल: (1) सिद्धांत और ‘संदीप्ति घड़ी’ का चित्र; (2) प्रकाशित OSL/TL तिथियों की सारणी—स्थल, निक्षेप, गहराई, De ± त्रुटि, मात्रा-दर ± त्रुटि, आयु (ka) ± त्रुटि और स्रोत; (3) दिए गए De और मात्रा-दर से आयु की गणना के अभ्यास; (4) एक खंड-परिच्छेद चित्र, जिसमें परतों के साथ उनकी OSL आयु अंकित हो; और (5) निष्कर्ष, जैसे किसी नदी-वेदिका या टीले के बनने का काल और उसका जलवायु से संबंध।",
"सीमाएँ और सावधानियाँ: यदि निक्षेप दबने से पहले पूरी तरह धूप में नहीं आया (जैसे तेज़ बहाव या गहरे जल में शीघ्र जमा अवसाद), तो पुराना संकेत बचा रहता है और आयु अधिक दिखती है—इसे ‘आंशिक ब्लीचिंग’ कहते हैं। बहुत पुराने नमूनों में जाल भर जाने से संकेत ‘संतृप्त’ हो जाता है। फ़ेल्डस्पार का संकेत समय के साथ थोड़ा रिसता है (असामान्य क्षय)। इसलिए परिणाम सदा त्रुटि-सीमा के साथ लिखें और संभव हो तो अन्य विधियों से मिलान करें।"
]],
en:['Age-estimate dating: OSL and TSL methods', [
"Radiocarbon works only on organic material and up to about 50,000 years. But deposits such as sand dunes, river terraces, moraines, coastal cliffs and loess often contain no organic matter. Their age is found by luminescence methods: Optically Stimulated Luminescence (OSL) and Thermally Stimulated Luminescence (TSL), usually called thermoluminescence (TL). These methods tell when mineral grains were last exposed to sunlight or last heated.",
"Principle, the ‘luminescence clock’ (Figure 1): grains of quartz and feldspar constantly receive weak radiation from uranium, thorium and potassium in the surrounding soil and from cosmic rays. This makes electrons become trapped and accumulate in crystal defects (‘traps’), as if a clock were running. When a grain is exposed to sunlight (OSL) or heated to 300–500 °C (TL), the trapped electrons are released and the clock is reset to zero. After the deposit is buried, accumulation starts again. In the laboratory, when the grains are stimulated by light or heat, the trapped electrons release their energy as light; the amount of this light is proportional to the time of burial.",
"The age equation: age = equivalent dose (De) ÷ dose rate. De is the total radiation dose the grains received while buried, measured in grays (Gy); in the laboratory it is found by comparing the luminescence signal with that produced by known doses. The dose rate is the dose received per thousand years (Gy/ka), worked out from the U, Th and K content of the sample and its surroundings, cosmic radiation and moisture. Example (imaginary): with De = 30 Gy and a dose rate of 3 Gy/ka, age = 30 ÷ 3 = 10 ka, about 10,000 years. If moisture is high, water absorbs some radiation and the dose rate falls; this is why the correct moisture value is essential.",
"Difference between OSL and TL: OSL uses light for stimulation and suits sediments reset by sunlight, such as wind-blown sand and river and coastal deposits; quartz OSL usually dates from a few decades to about 100,000–200,000 years, the limit depending on the sample’s dose rate. TL uses heat for stimulation and is especially useful for materials fired in the past, such as pottery, bricks, burnt flint and layers heated by volcanoes; it has also been used on sediments, but sunlight resets the TL signal more slowly and less completely.",
"Sampling (Figure 2): the sample must receive no light at all. An opaque steel or PVC tube is hammered into a freshly cleaned section face, then taken out and both ends are at once sealed with black caps or tape. Soil from around the tube is collected in a separate bag for dose rate and moisture. The depth, location (GPS), type of deposit and a photograph of each sample are recorded. In the laboratory, tubes are opened under red or amber light, and the soil at the outer ends, which might have seen light, is removed.",
"Practical file: (1) the principle and a ‘luminescence clock’ diagram; (2) a table of published OSL/TL dates: site, deposit, depth, De ± error, dose rate ± error, age (ka) ± error and source; (3) exercises calculating ages from given De and dose rates; (4) a section diagram with layers and their OSL ages marked; and (5) conclusions, such as the period when a river terrace or dune formed and its link with climate.",
"Limits and precautions: if a deposit was not fully exposed to sunlight before burial (such as sediment laid down quickly by fast flow or in deep water), an old signal remains and the age looks too old; this is called partial bleaching. In very old samples the traps fill up and the signal becomes ‘saturated’. The feldspar signal leaks slightly over time (anomalous fading). So always write results with their error limits and, where possible, check them against other methods."
]]};
G[10] = [
F('चित्र 1. संदीप्ति घड़ी: संचय और शून्य होना|Figure 1. The luminescence clock: build-up and resetting', 660, 280, [
  l(60, 30, 60, 220), l(60, 220, 620, 220),
  p('M60 200 L180 90 L190 215 L200 215 L380 120 L390 215 L400 215 L560 110', 'sk c7'),
  r(170, 28, 40, 190, 'fl lt c4'), r(370, 28, 40, 190, 'fl lt c4'), r(540, 120, 70, 98, 'fl lt c1'),
  x(190, 48, '☀', 'h'), x(390, 48, '☀', 'h'),
  t(110, 70, 'b1', 's'), t(290, 100, 'b1', 's'), t(190, 245, 'z', 's'), t(390, 245, 'z', 's'), t(575, 136, 'lab', 's'), t(575, 162, 'lab2', 's'),
  t(340, 270, 'xa', 's'), v(26, 125, 'ya', 's')
], {b1:'दबा: संकेत बढ़ता|buried: signal builds', z:'धूप/ताप: शून्य|light or heat: reset', lab:'नमूना|sample', lab2:'मापा गया|measured', xa:'समय →|Time →', ya:'संदीप्ति संकेत|Luminescence signal'},
  'नमूने में मापा गया अंतिम संकेत केवल अंतिम बार दबने के बाद का समय बताता है।|The final signal measured in the sample gives only the time since its last burial.'),
F('चित्र 2. OSL नमूना लेना और आयु का सूत्र|Figure 2. OSL sampling and the age equation', 660, 290, [
  r(20, 30, 300, 230, 'fl lt c2'), l(20, 100, 320, 100, 't'), l(20, 170, 320, 170, 't'), r(20, 30, 300, 230, 'k'),
  r(20, 120, 120, 26, 'fl dk c0'), r(10, 120, 12, 26, 'fl c8'), r(138, 120, 12, 26, 'fl c8'),
  t(170, 70, 'l1', 's'), t(160, 138, 'l2', 'l s'), t(170, 215, 'l3', 's'), t(80, 165, 'tb', 's'),
  r(360, 50, 280, 90, 'fl lt c4', 8), t(500, 82, 'eq', 'b'), t(500, 118, 'eq2', 's b'),
  r(360, 160, 280, 90, 'fl lt c6', 8), t(500, 192, 'ex', 'b'), x(500, 228, '30 Gy ÷ 3 Gy/ka = 10 ka', 'b')
], {l1:'ऊपरी परत|Upper layer', l2:'नमूने वाली बालू परत|Sampled sand layer', l3:'निचली परत|Lower layer', tb:'अपारदर्शी नली, सिरे बंद|Opaque tube, ends sealed',
  eq:'आयु का सूत्र|Age equation', eq2:'आयु (ka) = De (Gy) ÷ मात्रा-दर (Gy/ka)|Age (ka) = De (Gy) ÷ dose rate (Gy/ka)', ex:'उदाहरण (काल्पनिक)|Example (imaginary)'},
  'लाल सिरे = काले ढक्कन; नली प्रकाश से बचाकर खंड-मुख में ठोकी जाती है।|Red ends = black caps; the tube is driven into the section face, shielded from light.')
];
})(window.BHUGOL = window.BHUGOL || {});
