/* NET इकाई 4 (पर्यावरण भूगोल): चित्र। इस फ़ाइल में बने चित्र नए और मौलिक हैं, बाकी साइट के अपने पुराने सेट से; इसलिए figs-*.js के बाद लोड करें।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। आरेख सांकेतिक हैं, मापक के अनुसार नहीं। */
(function(B){
'use strict';
var K = B.FK, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, lab = {}, n = 0;
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }
function old(paper, i, j){ var s = B.FIGS && B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }

/* 2. ऊर्जा का पिरामिड और 10% नियम */
var rows = [['शीर्ष मांसाहारी|Top carnivores', '10', 90, 'fl c8'], ['मांसाहारी|Carnivores', '100', 200, 'fl c2'], ['शाकाहारी|Herbivores', '1,000', 320, 'fl c5'], ['उत्पादक|Producers', '10,000', 440, 'fl c3']];
var energy = G('ऊर्जा का पिरामिड और 10% नियम|Pyramid of energy and the 10% law', 660, 330, [].concat.apply([], rows.map(function(q, i){
  var y = 30 + i * 62, w = q[2];
  return [r(300 - w / 2, y, w, 50, q[3], 4), T(300, y + (i ? 21 : 20), i ? q[0] : q[1], 'b'), i ? T(300, y + 40, q[1], 's') : T(236, y + 30, q[0], 'r'),
    a(300 + w / 2 + 8, y + 25, 300 + w / 2 + 58, y + 25)];
})).concat([T(420, 60, 'ऊष्मा (श्वसन)|Heat (respiration)', 'l s'), T(300, 306, 'सूर्य की ऊर्जा का लगभग 1% पौधों में|About 1% of solar energy enters plants', 's')]),
  'अंक सांकेतिक इकाइयाँ हैं। हर स्तर की लगभग 90% ऊर्जा ऊष्मा और अपशिष्ट में जाती है, इसलिए यह पिरामिड हमेशा सीधा रहता है।|Figures are notional units. About 90% of the energy of each level goes in heat and waste, so this pyramid is always upright.');

/* 3. कार्बन चक्र: भंडार और अभिवाह */
function box(cx, y, w, s, v, cl){ return r(cx - w / 2, y, w, 52, cl, 6) + T(cx, y + 22, s, 'b') + T(cx, y + 42, v, 's'); }
var carbon = G('कार्बन चक्र: भंडार और उनके बीच गति|The carbon cycle: stores and movement between them', 700, 400, [
  box(350, 20, 230, 'वायुमंडल|Atmosphere', '880', 'fl lt c0'), box(130, 190, 200, 'वनस्पति और मृदा|Vegetation and soil', '3,000–3,500', 'fl c3'),
  box(570, 190, 200, 'महासागर|Ocean', '38,000', 'fl c1'), box(350, 320, 240, 'शैल और जीवाश्म ईंधन|Rock and fossil fuel', 'सबसे बड़ा, धीमा भंडार|Largest, slowest store', 'fl c2'),
  a(245, 76, 110, 184), a(160, 184, 290, 78), T(140, 116, 'प्रकाश-संश्लेषण|Photosynthesis', 'r s'), T(236, 152, 'श्वसन, अपघटन|Respiration, decay', 'l s'),
  a(455, 76, 590, 184), a(545, 184, 415, 78), T(560, 116, 'घुलना|Dissolving', 'l s'), T(476, 170, 'निकलना|Release', 'r s'),
  a(350, 314, 350, 78), T(358, 250, 'दहन, ज्वालामुखी|Burning, volcanoes', 'l s'), a(560, 248, 476, 326), T(536, 296, 'अवसाद|Sediment', 'l s'), a(140, 248, 224, 326), T(164, 296, 'दबना|Burial', 'r s')],
  'अंक अरब टन कार्बन में लगभग मान हैं। मानव ने दबे कार्बन को तेज़ी से वायुमंडल में लौटाकर इस चक्र का संतुलन बदला है।|Figures are approximate, in billion tonnes of carbon. People have upset the balance by quickly returning buried carbon to the atmosphere.');

/* 1. ताप और वर्षा से बायोम */
function bio(px, y, w, h, cl, s, t){ return r(px, y, w, h, cl, 8) + T(px + w / 2, y + h / 2 + (t ? -2 : 5), s, 'b') + (t ? T(px + w / 2, y + h / 2 + 16, t, 's') : ''); }
var biome = G('ताप और वर्षा से बनते बायोम|Biomes made by temperature and rainfall', 660, 370, [
  a(70, 320, 640, 320), a(70, 320, 70, 20), T(355, 348, 'वर्षा: कम से अधिक|Rainfall: low to high', 's'), T(82, 24, 'ऊपर की ओर अधिक गर्म|Warmer upwards', 'l s'),
  bio(84, 40, 150, 74, 'fl c4', 'उष्ण मरुस्थल|Hot desert'), bio(244, 40, 170, 74, 'fl lt c4', 'सवाना|Savanna'), bio(424, 40, 200, 74, 'fl c3', 'वर्षा वन|Rain forest'),
  bio(84, 124, 150, 64, 'fl lt c2', 'भूमध्यसागरीय|Mediterranean', 'शुष्क ग्रीष्म|Dry summer'), bio(244, 124, 170, 64, 'fl lt c3', 'घास भूमि|Grassland', 'स्टेपी, प्रेयरी|Steppe, prairie'), bio(424, 124, 200, 64, 'fl lt c6', 'पर्णपाती वन|Deciduous forest'),
  bio(164, 198, 360, 48, 'fl c1', 'टैगा (शंकुधारी वन)|Taiga (coniferous forest)'), bio(84, 256, 330, 48, 'fl c0', 'टुंड्रा (काई, लाइकेन)|Tundra (moss, lichen)')],
  'आरेख सांकेतिक है। एक ही ताप पर वर्षा बदलने से मरुस्थल सवाना और फिर वर्षा वन बन जाता है; एक ही वर्षा पर ठंड बढ़ने से वन टैगा और टुंड्रा में बदलता है।|The diagram is schematic. At one temperature more rain turns desert into savanna and then rain forest; as cold increases, forest gives way to taiga and tundra.');

/* 4. खाद्य जाल और तीन पिरामिड */
function org(cx, cy, s, cl){ return r(cx - 48, cy - 17, 96, 34, cl, 16) + T(cx, cy + 5, s); }
var web = G('घास भूमि का खाद्य जाल|Food web of a grassland', 660, 350, [
  org(330, 316, 'घास|Grass', 'fl c3'), org(110, 226, 'हिरण|Deer', 'fl lt c4'), org(260, 226, 'खरगोश|Hare', 'fl lt c4'), org(410, 226, 'चूहा|Mouse', 'fl lt c4'), org(560, 226, 'टिड्डा|Grasshopper', 'fl lt c4'),
  org(260, 130, 'लोमड़ी|Fox', 'fl lt c2'), org(410, 130, 'साँप|Snake', 'fl lt c2'), org(560, 130, 'मेंढक|Frog', 'fl lt c2'), org(110, 40, 'बाघ|Tiger', 'fl lt c8'), org(410, 40, 'उल्लू|Owl', 'fl lt c8'),
  a(284, 304, 140, 246), a(312, 298, 274, 246), a(350, 298, 396, 246), a(378, 304, 530, 246), a(110, 208, 110, 60), a(260, 208, 260, 150), a(386, 208, 292, 150), a(410, 208, 410, 150), a(560, 208, 560, 150), a(510, 130, 462, 130), a(410, 112, 410, 60), l(452, 210, 484, 172), l(484, 172, 484, 88), a(484, 88, 452, 60)],
  'तीर भोजन से खाने वाले की ओर, यानी ऊर्जा की दिशा में है। चूहे तीन शिकारियों का भोजन हैं; वे घटें तो लोमड़ी खरगोश पर निर्भर हो सकती है। यही विकल्प जाल को टिकाऊ बनाते हैं।|Arrows run from food to eater, that is, in the direction of energy. Mice feed three hunters; if they decline the fox can turn to hares. Such choices make the web endure.');
function pyr(cx, w){ return w.map(function(v, i){ return r(cx - v / 2, 170 - i * 36, v, 32, 'fl c' + [3, 4, 2, 8][i], 3); }).join(''); }
var pyramids = G('तीन पारिस्थितिक पिरामिड|Three ecological pyramids', 660, 270, [
  pyr(110, [180, 120, 70, 30]), pyr(330, [50, 110, 150]), pyr(550, [180, 110, 60, 24]),
  T(110, 34, 'संख्या: घास भूमि|Number: grassland', 'b'), T(330, 34, 'जैवभार: समुद्र|Biomass: sea', 'b'), T(550, 34, 'ऊर्जा: सभी तंत्र|Energy: all systems', 'b'),
  T(110, 228, 'सीधा|Upright'), T(330, 228, 'उलटा|Inverted'), T(550, 228, 'हमेशा सीधा|Always upright'), T(330, 256, 'नीचे से ऊपर: उत्पादक, शाकाहारी, मांसाहारी, शीर्ष मांसाहारी|From below: producers, herbivores, carnivores, top carnivores', 's')],
  'समुद्र में पादप प्लवक का भार किसी एक क्षण में कम होता है, पर वे बहुत तेज़ी से बनते हैं; इसलिए जैवभार का पिरामिड उलटा दिखता है। ऊर्जा का पिरामिड कभी उलटा नहीं होता।|In the sea the weight of phytoplankton at any one moment is small, but they are produced very fast; so the biomass pyramid looks inverted. The energy pyramid is never inverted.');

/* 5. साझा संसाधन: तीन रास्ते */
function card(px, cl, h, q1, q2, res){ return r(px, 96, 196, 158, cl, 8) + T(px + 98, 122, h, 'b') + T(px + 98, 152, q1, 's') + T(px + 98, 174, q2, 's') + l(px + 16, 192, px + 180, 192) + T(px + 98, 224, res); }
var commons = G('साझा चरागाह का भविष्य: तीन रास्ते|The future of a common pasture: three ways', 660, 270, [
  r(220, 14, 220, 40, 'fl c3', 8), T(330, 40, 'साझा चरागाह|Common pasture', 'b'), a(270, 56, 130, 92), a(330, 56, 330, 92), a(390, 56, 530, 92),
  card(20, 'fl lt c8', 'खुली पहुँच|Open access', 'कोई नियम नहीं|No rules', 'हर कोई पशु बढ़ाता है|Everyone adds animals', 'परिणाम: बरबादी|Result: ruin'),
  card(232, 'fl lt c4', 'राज्य या निजी स्वामी|State or private owner', 'हार्डिन (1968)|Hardin (1968)', 'बाहर से नियंत्रण|Control from outside', 'स्थानीय हक घट सकता है|Local rights may shrink'),
  card(444, 'fl lt c3', 'समुदाय के नियम|Community rules', 'ओस्ट्रॉम (1990)|Ostrom (1990)', 'सीमा, निगरानी, दंड|Limits, watch, penalty', 'लंबे समय तक सुरक्षित|Can last for centuries')],
  'साझा होना ही बरबादी का कारण नहीं है; नियम का न होना कारण है। उत्तराखंड की वन पंचायत तीसरे रास्ते का उदाहरण है।|Sharing is not itself the cause of ruin; the absence of rules is. The van panchayat of Uttarakhand is an example of the third way.');

/* 6. नैतिक समुदाय का फैलता घेरा */
var circles = G('नैतिकता का फैलता घेरा|The widening circle of ethics', 660, 350, [
  c(200, 176, 160, 'fl lt c3'), c(200, 206, 122, 'fl lt c4'), c(200, 236, 84, 'fl lt c2'), c(200, 266, 48, 'fl c8'),
  T(200, 271, 'मनुष्य|People', 'b'), T(200, 188, 'संवेदनशील जीव|Sentient beings', 's'), T(200, 118, 'सभी जीव|All living things', 's'), T(200, 50, 'भूमि और पूरा तंत्र|Land and whole system', 's'),
  l(248, 266, 400, 290, 'k d'), l(270, 190, 400, 214, 'k d'), l(262, 112, 400, 138, 'k d'), l(290, 50, 400, 62, 'k d'),
  T(408, 288, 'मानव-केंद्रित: पिंचो|Anthropocentric: Pinchot', 'l b'), T(408, 308, 'प्रकृति उपयोग के लिए|Nature is for use', 'l s'), T(408, 212, 'संवेदना-केंद्रित: सिंगर|Sentience-centred: Singer', 'l b'), T(408, 232, 'जो पीड़ा सह सके|Whoever can suffer', 'l s'),
  T(408, 136, 'जीव-केंद्रित: टेलर|Biocentric: Taylor', 'l b'), T(408, 156, 'हर जीव का मूल्य|Every living being counts', 'l s'), T(408, 60, 'पारिस्थितिकी-केंद्रित|Ecocentric', 'l b'), T(408, 80, 'लियोपोल्ड, नेस|Leopold, Naess', 'l s')],
  'हर बड़ा घेरा छोटे को अपने में रखता है। प्रश्न यही है कि हमारा कर्तव्य किस घेरे तक जाता है। गहन पारिस्थितिकी सबसे बड़े घेरे को चुनती है।|Each larger circle holds the smaller within it. The question is how far our duty reaches. Deep ecology chooses the largest circle.');

/* 7. नगरीय ऊष्मा द्वीप और सुपोषण */
var island = G('नगरीय ऊष्मा द्वीप: रात का ताप|Urban heat island: temperature at night', 660, 310, [
  p('M40 170C120 168 150 150 200 130C250 108 270 70 320 62C350 58 370 62 390 76C410 92 420 98 440 96C480 94 520 156 620 170', 'k', 'stroke:var(--m8);stroke-width:3'),
  l(20, 262, 640, 262), r(292, 196, 22, 66, 'fl c0'), r(318, 180, 24, 82, 'fl c0'), r(346, 204, 22, 58, 'fl c0'), r(196, 236, 22, 26, 'fl c2'), r(226, 236, 22, 26, 'fl c2'), r(456, 236, 22, 26, 'fl c2'), r(486, 236, 22, 26, 'fl c2'),
  c(402, 238, 13, 'fl c3'), c(424, 238, 13, 'fl c3'), l(402, 251, 402, 262), l(424, 251, 424, 262), c(70, 240, 12, 'fl c3'), l(70, 252, 70, 262), c(600, 240, 12, 'fl c3'), l(600, 252, 600, 262),
  T(84, 284, 'गाँव, खेत|Village, fields'), T(222, 284, 'उपनगर|Suburb'), T(328, 284, 'नगर केंद्र|City centre', 'b'), T(414, 284, 'पार्क|Park'), T(492, 284, 'उपनगर|Suburb'), T(596, 284, 'गाँव|Village'),
  T(330, 44, 'सबसे गर्म|Warmest', 'b'), T(60, 156, 'ठंडा|Cooler', 's'), T(456, 86, 'पार्क पर ताप कम|Cooler over the park', 'l s')],
  'पक्की सतह और भवन दिन की ऊष्मा रात में धीरे छोड़ते हैं, इसलिए नगर केंद्र सबसे गर्म रहता है। वृक्ष और खुली भूमि ताप घटाते हैं। वक्र सांकेतिक है।|Paved surfaces and buildings give out the heat of the day slowly at night, so the city centre stays warmest. Trees and open land lower the temperature. The curve is schematic.');
function step(px, y, w, cl, s1, s2){ return r(px, y, w, 58, cl, 8) + T(px + w / 2, y + 25, s1, 'b') + T(px + w / 2, y + 46, s2, 's'); }
var eutro = G('सुपोषण के चरण|Steps of eutrophication', 660, 200, [
  step(14, 20, 192, 'fl lt c4', '1. खाद और मलजल|1. Fertiliser and sewage', 'नाइट्रेट, फ़ॉस्फ़ेट जल में|Nitrate, phosphate enter'), a(208, 49, 230, 49), step(234, 20, 192, 'fl lt c3', '2. शैवाल फैलते हैं|2. Algae spread', 'नीचे प्रकाश नहीं पहुँचता|Light is cut off below'), a(428, 49, 450, 49), step(454, 20, 192, 'fl lt c0', '3. शैवाल मरते हैं|3. Algae die', 'जीवाणु उन्हें सड़ाते हैं|Bacteria decay them'),
  a(550, 80, 550, 114), step(454, 118, 192, 'fl lt c1', '4. ऑक्सीजन घटती है|4. Oxygen falls', 'BOD बढ़ता है|BOD rises'), a(452, 147, 430, 147), step(234, 118, 192, 'fl lt c8', '5. मछलियाँ मरती हैं|5. Fish die', 'मृत क्षेत्र बनता है|A dead zone forms')],
  'मछलियाँ विष से नहीं, ऑक्सीजन की कमी से मरती हैं।|The fish die not of poison but of lack of oxygen.');

/* 8. पर्यावरण कानून का ढाँचा */
function band(y, cl, h, s1, s2){ return r(30, y, 600, 66, cl, 8) + T(48, y + 40, h, 'l b') + T(212, y + 28, s1, 'l s') + T(212, y + 50, s2, 'l s'); }
var law = G('भारत में पर्यावरण कानून का ढाँचा|Structure of environmental law in India', 660, 350, [
  band(14, 'fl lt c7', 'संविधान|Constitution', 'अनुच्छेद 48A: राज्य का निर्देश; 51A(g): नागरिक का कर्तव्य|Art. 48A: duty of the State; 51A(g): duty of the citizen', 'अनुच्छेद 21: स्वच्छ जल-वायु जीवन के अधिकार में|Art. 21: clean air and water in the right to life'), a(110, 82, 110, 94),
  band(98, 'fl lt c1', 'संसद|Parliament', 'जल 1974, वन 1980, वायु 1981|Water 1974, Forest 1980, Air 1981', 'पर्यावरण (संरक्षण) अधिनियम 1986: छत्र कानून|Environment (Protection) Act 1986: umbrella law'), a(110, 166, 110, 178),
  band(182, 'fl lt c4', 'न्यायालय, NGT|Courts, NGT', 'प्रदूषणकर्ता भुगतान करे; सावधानी; लोक न्यास|Polluter pays; precaution; public trust', 'राष्ट्रीय हरित अधिकरण (2010)|National Green Tribunal (2010)'), a(110, 250, 110, 262),
  band(266, 'fl lt c3', 'नीति, कार्यक्रम|Policy, schemes', 'वन नीति 1988, पर्यावरण नीति 2006|Forest Policy 1988, Environment Policy 2006', 'प्रोजेक्ट टाइगर, नमामि गंगे, NCAP|Project Tiger, Namami Gange, NCAP')],
  'ऊपर के तीन स्तर कानूनी रूप से लागू होते हैं। नीति और कार्यक्रम दिशा तथा धन देते हैं, पर उनके उल्लंघन पर सीधे दंड नहीं है।|The upper three levels have legal force. Policies and programmes give direction and money, but there is no direct penalty for breaking them.');

/* 9. संधि के पाँच चरण */
function stage(i, cl, s1, s2){ var px = 12 + i * 130; return r(px, 60, 112, 60, cl, 8) + T(px + 56, 95, s1, 'b') + K.x(px + 56, 44, i + 1, 'b') + T(px + 56, 144, s2[0], 's') + T(px + 56, 162, s2[1], 's') + (i < 4 ? a(px + 113, 90, px + 127, 90) : ''); }
var treaty = G('संधि कैसे बनती और लागू होती है|How a treaty is made and applied', 660, 230, [
  stage(0, 'fl lt c1', 'वार्ता|Negotiation', ['पाठ तय होता है|The text is', '(अंगीकरण)|adopted']), stage(1, 'fl lt c1', 'हस्ताक्षर|Signature', ['सैद्धांतिक|Agreement in', 'सहमति|principle']), stage(2, 'fl c4', 'अनुसमर्थन|Ratification', ['देश कानूनी रूप|The country is', 'से बँधता है|now bound']), stage(3, 'fl lt c3', 'लागू होना|In force', ['तय संख्या पूरी|Enough countries', 'होने पर|have ratified']), stage(4, 'fl lt c3', 'COP', ['समीक्षा और|Review and', 'नए निर्णय|new decisions']),
  T(330, 208, 'उदाहरण: पेरिस समझौता, अंगीकरण 2015, लागू 2016|Example: Paris Agreement, adopted 2015, in force 2016')],
  'सबसे महत्वपूर्ण चरण तीसरा है। केवल हस्ताक्षर से देश पूरी तरह नहीं बँधता।|The third step is the most important. Signature alone does not fully bind a country.');

/* 10. स्टॉकहोम से पेरिस तक */
var ev = [['1972', 'स्टॉकहोम सम्मेलन; UNEP का जन्म|Stockholm Conference; birth of UNEP', 1], ['1987', 'ब्रंटलैंड रिपोर्ट: सतत विकास की परिभाषा|Brundtland Report: sustainable development defined', 2], ['1992', 'रियो: एजेंडा 21, UNFCCC, CBD|Rio: Agenda 21, UNFCCC, CBD', 3], ['1997', 'क्योटो प्रोटोकॉल: विकसित देशों के लक्ष्य|Kyoto Protocol: targets for developed countries', 4], ['2012', 'रियो+20: सतत विकास लक्ष्यों की तैयारी|Rio+20: the way to the SDGs', 5], ['2015', '17 सतत विकास लक्ष्य; पेरिस समझौता|17 SDGs; Paris Agreement', 6], ['2023', 'दुबई: पहला वैश्विक आकलन|Dubai: first global stocktake', 7]];
var road = G('स्टॉकहोम से आज तक: कालक्रम|From Stockholm to today: a timeline', 660, 310, [l(130, 24, 130, 290)].concat(ev.map(function(q, i){ var y = 30 + i * 42; return c(130, y, 8, 'fl c' + q[2]) + K.x(108, y + 5, q[0], 'r b') + T(152, y + 5, q[1], 'l'); })),
  'क्रम को इस कहानी से याद रखें: पहले चिंता, फिर परिभाषा, फिर योजना, फिर बाध्यकारी लक्ष्य और अंत में सबकी भागीदारी।|Remember the order as a story: first concern, then definition, then a plan, then binding targets and at last everyone’s participation.');

B.NET_FIGS = B.NET_FIGS || {};
B.NET_FIGS[3] = [
  set(biome),
  set(energy),
  set(carbon, old('soil', 10)),
  set(web, pyramids),
  set(commons),
  set(circles),
  set(island, eutro),
  set(law),
  set(treaty),
  set(road)
];
})(window.BHUGOL = window.BHUGOL || {});
