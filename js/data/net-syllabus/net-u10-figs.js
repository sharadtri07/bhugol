/* NET इकाई 10 (भारत का भूगोल): चित्र और मानचित्र। चित्र नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…], BHUGOL.NET_MAPS[इकाई][टॉपिक] = भारत का मानचित्र।
 * अनेक मानचित्र इसी साइट के maps-ind.js (BHUGOL.MAPS.ind) से दोबारा लिए गए हैं; maps-ind.js और net-u5-figs.js के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, N = B.FN, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, X = K.x, T = N.T, V = N.V, G = N.G, line = N.line, axes = N.axes, dash = N.dash;
function box(cx, y, w, h, cl, s1, s2){ return r(cx - w / 2, y, w, h, cl, 6) + T(cx, y + h / 2 + (s2 ? -4 : 5), s1, 'b') + (s2 ? T(cx, y + h / 2 + 15, s2, 's') : ''); }
function map(A, f){ return A.map(f).join(''); }
/* समय-रेखा: [वर्ष, 'हि|en', रंग]; नाम बारी-बारी से ऊपर और नीचे */
function tl(A, w){ var s = l(30, 130, w - 30, 130), d = (w - 100) / (A.length - 1); return s + map(A, function(q, i){ var x = 50 + i * d, up = i % 2 === 0; return l(x, 130, x, up ? 92 : 168) + c(x, 130, 8, 'fl ' + q[2]) + X(x, up ? 62 : 188, String(q[0]), 'b') + T(x, up ? 82 : 208, q[1], 's'); }); }

/* 1. उत्तर-दक्षिण काट */
var section = G('दक्षिण से उत्तर: भारत की एक काट|From south to north: a cut across India', 700, 300, [
  p('M30 250L60 226L110 180L150 196L230 178L320 190L370 176L400 214L520 226L540 206L556 222L580 160L600 178L624 70L640 100L656 60L672 96L684 90V260H30Z', 'fl lt c4'), p('M400 214L520 226V250Q460 262 400 240Z', 'fl c3'), p('M572 180L580 160L600 178L624 70L640 100L656 60L672 96L684 90V240H560Z', 'fl lt c7'), p('M616 100L624 70L640 100L656 60L668 88L650 96L640 112L628 96Z', 'fl c0'), l(30, 250, 684, 250),
  T(220, 158, 'प्रायद्वीपीय पठार|Peninsular plateau', 'b s'), T(220, 226, 'पुरानी कठोर चट्टान|Old hard rock', 's'), T(460, 200, 'उत्तरी मैदान|Northern plain', 'b s'), T(460, 246, 'जलोढ़|Alluvium', 's'), T(530, 188, 'शिवालिक|Siwalik', 's'), T(606, 46, 'महान हिमालय|Great Himalaya', 'b s'), T(60, 274, 'दक्षिण|South', 's'), T(650, 274, 'उत्तर|North', 's')],
  'ऊँचाई बहुत बढ़ाकर दिखाई गई है। मैदान वह गड्ढा है जिसे नदियों ने भर दिया।|Height is much exaggerated. The plain is a trough that rivers have filled.');

/* 2. प्रयाग */
var prayag = G('पंच प्रयाग: गंगा कैसे बनती है|Panch Prayag: how the Ganga is made', 680, 330, [
  line([[600, 40], [540, 70], [470, 100], [390, 136], [310, 176], [230, 220]], 'm1', 0, 4), line([[620, 86], [540, 70]], 'm3'), line([[570, 150], [470, 100]], 'm3'), line([[480, 186], [390, 136]], 'm3'), line([[270, 60], [310, 176]], 'm3'), line([[100, 90], [160, 170], [230, 220]], 'm2', 0, 4), line([[230, 220], [190, 300]], 'm8', 0, 6),
  map([[540, 70], [470, 100], [390, 136], [310, 176], [230, 220]], function(q){ return c(q[0], q[1], 7, 'fl c8'); }),
  T(534, 56, 'विष्णुप्रयाग|Vishnuprayag', 'r b s'), T(462, 90, 'नंदप्रयाग|Nandprayag', 'r b s'), T(382, 124, 'कर्णप्रयाग|Karnaprayag', 'r b s'), T(324, 190, 'रुद्रप्रयाग|Rudraprayag', 'l b s'), T(246, 234, 'देवप्रयाग|Devprayag', 'l b s'), T(590, 28, 'अलकनंदा|Alaknanda', 's'), T(628, 98, 'धौलीगंगा|Dhauliganga', 's'), T(580, 166, 'नंदाकिनी|Nandakini', 's'), T(490, 204, 'पिंडर|Pindar', 's'), T(268, 48, 'मंदाकिनी|Mandakini', 's'), T(96, 78, 'भागीरथी|Bhagirathi', 's'), T(206, 300, 'यहाँ से नाम गंगा|From here the name is Ganga', 'l b s')],
  'दिशाएँ और दूरियाँ सांकेतिक हैं।|Directions and distances are schematic.');

/* 3. चार ऋतुएँ */
var seasons = G('वर्ष की चार ऋतुएँ|Four seasons of the year', 700, 230, [
  map([['शीत|Cold', 'दिसंबर–फ़रवरी|December–February', 'पश्चिमी विक्षोभ|Western disturbances', 'c1'], ['ग्रीष्म|Hot', 'मार्च–मई|March–May', 'लू, आँधी|Loo, dust storms', 'c2'], ['मानसून|Monsoon', 'जून–सितंबर|June–September', 'लगभग 75% वर्षा|About 75% of rain', 'c3'], ['मानसून का लौटना|Retreat of monsoon', 'अक्टूबर–दिसंबर|October–December', 'चक्रवात, तमिलनाडु वर्षा|Cyclones, Tamil Nadu rain', 'c4']], function(q, i){ var x = 96 + i * 169; return r(x - 74, 40, 148, 120, 'fl lt ' + q[3], 8) + T(x, 68, q[0], 'b s') + T(x, 96, q[1], 's') + T(x, 134, q[2], 's') + (i < 3 ? a(x + 74, 100, x + 95, 100) : ''); }), p('M603 160V196H96V162', 'ar'), T(350, 216, 'और फिर वही चक्र|And then the same cycle', 's')]);

/* 4. मानसून की कड़ी */
var chain = G('मानसून कैसे बनता है|How the monsoon is made', 700, 350, [
  p('M40 270H300L330 262H660V310H40Z', 'fl lt c0'), p('M40 270H318V310H40Z', 'fl c1'), p('M470 262Q520 170 570 172H640V262Z', 'fl lt c4'), T(170, 296, 'हिंद महासागर|Indian Ocean', 's'), T(400, 290, 'भारत|India', 'b s'), T(596, 220, 'हिमालय और तिब्बत|Himalaya and Tibet', 's'),
  a(80, 236, 290, 236), a(290, 226, 400, 206), T(190, 224, 'नम दक्षिण-पश्चिमी हवा|Moist south-west wind', 'b s'), T(90, 256, 'मैस्करीन उच्च दाब|Mascarene High', 's'), a(420, 240, 420, 120), a(446, 240, 446, 120), T(434, 256, 'निम्न दाब|Low pressure', 'b s'),
  e(436, 100, 60, 22, 'fl lt c1'), T(436, 104, 'बादल और वर्षा|Clouds and rain', 's'), a(600, 164, 600, 84), T(610, 130, 'गर्म हवा ऊपर|Hot air rises', 'l s'), a(560, 52, 220, 52), T(390, 40, 'उष्ण पूर्वी जेट (14 से 16 किमी)|Tropical easterly jet (14 to 16 km)', 'b s'), a(200, 70, 120, 200), T(116, 130, 'दक्षिण में उतरती हवा|Air sinking in the south', 's')],
  'नीचे हवा भारत की ओर आती है, ऊपर लौट जाती है: एक विशाल पहिया।|Below, air comes to India, above it goes back: one huge wheel.');
var m26 = G('2026 का मानसून: क्षेत्रवार वर्षा|The monsoon of 2026: rainfall by region', 640, 320, [
  axes(80, 260, 610, 30, 'क्षेत्र|Region', 'औसत का %|% of average'), map([['देश|Country', 87, 'c8'], ['उत्तर-पश्चिम|North-west', 94, 'c1'], ['मध्य|Central', 97, 'c1'], ['पूर्व-पूर्वोत्तर|East, north-east', 74, 'c2'], ['दक्षिण|South', 76, 'c2']], function(q, i){ var x = 104 + i * 100; return r(x, 260 - q[1] * 2, 62, q[1] * 2, 'fl ' + q[2], 3) + X(x + 31, 282 - q[1] * 2, q[1] + '%', 'b s') + T(x + 31, 278, q[0], 's'); }), dash(80, 60, 610, 60), T(600, 50, 'सामान्य = 100|Normal = 100', 'r s')],
  'एल नीनो वाले वर्ष में भी सब क्षेत्रों पर बराबर असर नहीं पड़ा।|Even in an El Niño year the effect was not equal on all regions.');

/* 5. जेट */
var jet = G('सर्दी और गर्मी में जेट धाराएँ|Jet streams in winter and summer', 700, 300, [
  T(180, 30, 'सर्दी|Winter', 'b'), T(520, 30, 'गर्मी|Summer', 'b'), l(350, 20, 350, 280), map([0, 340], function(d){ return p('M' + (30 + d) + ' 250H' + (190 + d) + 'L' + (220 + d) + ' 170L' + (240 + d) + ' 186L' + (258 + d) + ' 150H' + (320 + d) + 'V270H' + (30 + d) + 'Z', 'fl lt c4'); }),
  e(180, 96, 34, 18, 'fl c1'), e(290, 96, 34, 18, 'fl c1'), T(180, 70, 'दक्षिणी शाखा|Southern branch', 's'), T(290, 130, 'उत्तरी शाखा|Northern branch', 's'), a(180, 116, 206, 160), T(110, 160, 'पश्चिमी विक्षोभ|Western disturbances', 's'), T(110, 180, 'वर्षा और हिम|rain and snow', 's'),
  e(630, 96, 34, 18, 'fl c1'), T(626, 130, 'पछुवा जेट उत्तर में|Westerly jet in the north', 's'), e(440, 90, 44, 20, 'fl c8'), T(440, 60, 'उष्ण पूर्वी जेट|Tropical easterly jet', 'b s'), a(400, 226, 500, 226), T(450, 212, 'मानसून|Monsoon', 's'), T(100, 268, 'दक्षिण भारत|South India', 's'), T(290, 268, 'तिब्बत|Tibet', 's'), T(440, 268, 'दक्षिण भारत|South India', 's'), T(630, 268, 'तिब्बत|Tibet', 's')],
  'नीला: पछुवा (पश्चिम से पूर्व); लाल: पूर्वी (पूर्व से पश्चिम)। दोनों काग़ज़ के भीतर-बाहर की दिशा में बहती हैं।|Blue: westerly (west to east); red: easterly (east to west). Both flow into or out of the page.');
var peak = G('शिखर जल: पहले बढ़त, फिर कमी|Peak water: first a rise, then a fall', 620, 300, [
  axes(80, 240, 570, 30, 'समय|Time', 'हिमनद से नदी का जल|River water from glaciers'), line([[90, 180], [170, 170], [250, 130], [320, 84], [380, 100], [450, 160], [550, 214]], 'm1'), dash(320, 84, 320, 240), T(320, 70, 'शिखर जल|Peak water', 'b s'), T(180, 122, 'बर्फ़ तेज़ी से पिघलती है|Ice melts fast', 's'), T(500, 130, 'बर्फ़ ही कम बची|Little ice left', 's')],
  'नदी में अधिक जल देखकर निश्चिंत न हों; वह जमा पूँजी के ख़र्च होने का चिह्न हो सकता है।|Do not be at ease on seeing more water in the river; it may be a sign of savings being spent.');

/* 6. भूजल */
var gw = G('भूजल: जमा और ख़र्च (2025)|Groundwater: deposit and spending (2025)', 640, 250, [
  r(40, 60, 520, 50, 'fl lt c1', 4), r(40, 60, 315, 50, 'fl c1', 4), T(197, 90, 'उपयोग 247 अरब घन मीटर|Use 247 billion cubic metres', 'b s'), T(458, 90, 'बचा भाग 161|Remaining 161', 's'), T(300, 44, 'निकालने योग्य: 408 अरब घन मीटर|Can be taken out: 408 billion cubic metres', 's'),
  r(40, 160, 520, 40, 'fl lt c3', 4), r(504, 160, 56, 40, 'fl c8', 4), T(270, 185, '6,762 आकलन इकाइयाँ|6,762 assessment units', 's'), T(532, 220, '730 अति-दोहित (10.8%)|730 over-exploited (10.8%)', 'b s')],
  'पूरे देश का औसत 60.6% ठीक लगता है, पर पंजाब, हरियाणा और राजस्थान में स्थिति बहुत अलग है।|The average of the country, 60.6%, looks all right, but in Punjab, Haryana and Rajasthan the state is very different.');

/* 7. घनत्व */
var dens = G('वही ज़िला, दो घनत्व|The same district, two densities', 640, 270, [
  r(50, 40, 200, 160, 'fl lt c4', 4), r(50, 40, 50, 160, 'fl c3', 4), T(75, 124, 'खेत|Farm', 's'), T(176, 124, 'वन, ढाल, चट्टान|Forest, slope, rock', 's'), T(150, 224, '2,000 वर्ग किमी, खेती 500|2,000 sq km, farmland 500', 's'), T(150, 246, 'जनसंख्या 6,00,000|Population 600,000', 's'),
  r(330, 150, 80, 50, 'fl c1', 3), r(480, 40, 80, 160, 'fl c8', 3), l(310, 200, 600, 200), X(370, 140, '300', 'b'), X(520, 32, '1,200', 'b'), T(370, 224, 'गणितीय|Arithmetic', 'b s'), T(520, 224, 'कायिक|Physiological', 'b s')],
  'दंड की ऊँचाई मापक के अनुसार नहीं; असली अंतर चार गुना है।|The height of bars is not to scale; the real difference is four times.');

/* 8. दशकीय वृद्धि */
var DG = [5.8, -.3, 11, 14.2, 13.3, 21.5, 24.8, 24.7, 23.9, 21.5, 17.7];
var decade = G('दशकीय वृद्धि दर, 1901–2011|Decadal growth rate, 1901–2011', 700, 330, [
  axes(70, 260, 670, 30, 'दशक का अंतिम वर्ष|Last year of the decade', 'वृद्धि %|Growth %'), map(DG, function(v, i){ var x = 84 + i * 52, h = Math.abs(v) * 7.6; return r(x, v < 0 ? 260 : 260 - h, 36, Math.max(h, 3), 'fl ' + (i < 2 ? 'c0' : i < 5 ? 'c1' : i < 8 ? 'c8' : 'c4'), 2) + X(x + 18, (v < 0 ? 252 : 252 - h), String(v).replace('-', '−'), 's') + X(x + 18, 276, String(1911 + i * 10), 's'); }), T(170, 120, '1921: महान विभाजक|1921: great divide', 'b s'), a(154, 128, 154, 236)],
  'धूसर: स्थिर; नीला: निरंतर; लाल: तीव्र; पीला: घटती दर।|Grey: stagnant; blue: steady; red: rapid; yellow: falling rate.');

/* 9. प्रजनन की कड़ी */
var fert = G('छोटे परिवार तक की राह|The road to a small family', 700, 230, [
  map([['स्त्री शिक्षा|Women’s education', 'c1'], ['देर से विवाह|Later marriage', 'c4'], ['स्वस्थ शिशु|Healthy infants', 'c3'], ['छोटा परिवार|Smaller family', 'c5']], function(q, i){ var x = 96 + i * 169; return box(x, 50, 142, 54, 'fl lt ' + q[1], q[0]) + (i < 3 ? a(x + 71, 77, x + 98, 77) : ''); }), p('M603 104V160H96V106', 'ar'), T(350, 182, 'कम बच्चे: बेटी की पढ़ाई पर अधिक ध्यान|Fewer children: more care for a daughter’s schooling', 's')],
  'यह चक्र ज़ोर-ज़बरदस्ती से नहीं, अवसर से चलता है।|This cycle runs not by force but by opportunity.');

/* 10. खाद्यान्न */
var grain = G('खाद्यान्न 2025–26 (करोड़ टन)|Foodgrains 2025–26 (crore tonnes)', 660, 250, [
  map([['चावल|Rice', 15.52, 'c1'], ['गेहूँ|Wheat', 12.21, 'c4'], ['मक्का|Maize', 5.5, 'c2'], ['दालें|Pulses', 2.7, 'c3']], function(q, i){ var y = 36 + i * 44; return T(116, y + 19, q[0], 'r s') + r(126, y, q[1] * 28, 28, 'fl ' + q[2], 3) + X(136 + q[1] * 28, y + 19, String(q[1]), 'l b s'); }), l(126, 24, 126, 214), T(380, 236, 'कुल 37.85; शेष में ज्वार, बाजरा, रागी, जौ|Total 37.85; the rest is jowar, bajra, ragi, barley', 's')],
  '1 करोड़ टन = 1 crore = 10 million tonnes। मक्का और दाल के अंक लगभग हैं।|1 crore tonnes = 10 million tonnes. Figures of maize and pulses are approximate.');

/* 11. वीवर */
var weaver = G('वीवर: सबसे छोटा विचलन चुनो|Weaver: choose the smallest deviation', 640, 270, [
  map([['गेहूँ 50|Wheat 50', 50, 'c4'], ['धान 40|Rice 40', 40, 'c1'], ['गन्ना 10|Sugarcane 10', 10, 'c3']], function(q, i){ return r(40 + i * 64, 210 - q[1] * 3, 50, q[1] * 3, 'fl ' + q[2], 3) + T(65 + i * 64, 230, q[0], 's'); }), l(30, 210, 230, 210), dash(30, 60, 160, 60), T(136, 50, 'दो फसल का मानक 50|Standard for two crops 50', 's'),
  map([['एक फसल|One crop', '2,500', 'c0'], ['दो फसल|Two crops', '50', 'c8'], ['तीन फसल|Three crops', '289', 'c0']], function(q, i){ return r(310, 50 + i * 56, 280, 42, 'fl lt ' + q[2], 5) + T(330, 76 + i * 56, q[0], 'l s') + X(566, 76 + i * 56, q[1], 'r b'); }), T(450, 236, '50 सबसे छोटा: गेहूँ-धान प्रदेश|50 is smallest: wheat and rice region', 'b s')]);

/* 12. फसल गहनता */
var inten = G('फसल गहनता कैसे निकालें|How to find cropping intensity', 640, 260, [
  r(60, 40, 200, 60, 'fl c1', 3), T(160, 75, 'खरीफ़: 100 हेक्टेयर|Kharif: 100 hectares', 's'), r(60, 120, 120, 60, 'fl c4', 3), r(180, 120, 80, 60, 'fl lt c0', 3), T(120, 155, 'रबी: 60|Rabi: 60', 's'), T(220, 155, 'ख़ाली|Empty', 's'), T(160, 210, 'वही खेत, दो ऋतुएँ|The same field, two seasons', 's'), a(280, 110, 340, 110), T(360, 84, 'शुद्ध बोया = 100|Net sown = 100', 'l s'), T(360, 112, 'कुल बोया = 100 + 60 = 160|Gross sown = 100 + 60 = 160', 'l s'), T(360, 146, 'गहनता = 160%|Intensity = 160%', 'l b')]);

/* 13. तीन खिड़कियाँ */
var three = G('खेती की उपज तीनों के मेल से|The yield of farming comes from the meeting of three', 640, 330, [
  c(240, 130, 88, 'fl lt c3'), c(350, 130, 88, 'fl lt c1'), c(295, 218, 88, 'fl lt c4'), T(206, 104, 'पर्यावरण|Environment', 'b s'), T(206, 124, 'वर्षा, मिट्टी|Rain, soil', 's'), T(386, 104, 'तकनीक|Technology', 'b s'), T(386, 124, 'बीज, पंप|Seed, pump', 's'), T(295, 256, 'संस्था|Institution', 'b s'), T(295, 276, 'भूमि, ऋण|Land, credit', 's'), T(295, 166, 'अच्छी उपज|Good yield', 'b s'), a(470, 230, 340, 176), T(476, 236, 'एक भी हटे तो|If even one goes', 'l s'), T(476, 256, 'बीच का भाग छोटा|the middle part shrinks', 'l s')]);

/* 14. तीन वर्गीकरण */
var acz = G('तीन मिलते-जुलते नाम, तीन संख्याएँ|Three names much alike, three numbers', 680, 230, [
  map([['15', 'योजना आयोग|Planning Commission', 'योजना के लिए|For planning', 'c1'], ['127', 'ICAR (NARP)|ICAR (NARP)', 'शोध केंद्र के लिए|For research centres', 'c4'], ['20', 'NBSS और LUP|NBSS and LUP', 'मिट्टी और नमी पर|On soil and moisture', 'c3']], function(q, i){ var x = 126 + i * 214; return r(x - 94, 36, 188, 140, 'fl lt ' + q[3], 8) + X(x, 84, q[0], 'b') + T(x, 118, q[1], 'b s') + T(x, 146, q[2], 's'); }), T(340, 208, 'पहले दो कृषि-जलवायु, तीसरा कृषि-पारिस्थितिक|The first two agro-climatic, the third agro-ecological', 's')]);

/* 15. हरित क्रांति */
var green = G('हरित क्रांति: पूरी पोटली|Green Revolution: the full package', 680, 330, [
  c(340, 160, 60, 'fl c3'), T(340, 156, 'बौना बीज|Dwarf seed', 'b s'), T(340, 176, 'HYV|HYV', 's'),
  map([[120, 60, 'सिंचाई|Irrigation', 'c1'], [120, 160, 'उर्वरक|Fertiliser', 'c4'], [120, 260, 'कीटनाशक|Pesticide', 'c7'], [560, 60, 'मशीन|Machine', 'c0'], [560, 160, 'ऋण|Credit', 'c5'], [560, 260, 'समर्थन मूल्य|Support price', 'c2']], function(q){ var L = q[0] < 340; return box(q[0], q[1] - 22, 150, 44, 'fl lt ' + q[3], q[2]) + a(L ? 197 : 483, q[1], L ? (q[1] === 160 ? 278 : 292) : (q[1] === 160 ? 402 : 388), q[1] === 160 ? 160 : q[1] < 160 ? 118 : 202); }), T(340, 312, 'एक हटा तो बाक़ी का लाभ घटा|If one is removed the gain of the rest falls', 's')]);

/* 16. चार स्तंभ */
var pillars = G('खाद्य सुरक्षा के चार स्तंभ|Four pillars of food security', 680, 310, [
  p('M60 90L340 24L620 90Z', 'fl lt c4'), T(340, 72, 'खाद्य सुरक्षा|Food security', 'b'), map([['उपलब्धता|Availability', 'अन्न है?|Is there grain?', 'c3'], ['पहुँच|Access', 'ख़रीद सकते हैं?|Can they buy?', 'c2'], ['उपयोग|Utilisation', 'शरीर को मिला?|Did the body get it?', 'c1'], ['स्थिरता|Stability', 'हर मौसम में?|In every season?', 'c7']], function(q, i){ var x = 126 + i * 143; return r(x - 62, 100, 124, 140, 'fl lt ' + q[2], 3) + T(x, 160, q[0], 'b s') + T(x, 188, q[1], 's'); }), r(50, 246, 580, 20, 'fl c0', 3), T(340, 292, 'भारत में पहला स्तंभ मज़बूत है, तीसरा सबसे कमज़ोर|In India the first pillar is strong, the third the weakest', 's')]);

/* 17. औद्योगिक विकास */
var ind = G('औद्योगिक विकास की समय-रेखा|Time line of industrial development', 700, 240, [tl([[1951, 'पहली योजना|First Plan', 'c0'], [1956, 'भारी उद्योग|Heavy industry', 'c1'], [1980, 'आंशिक ढील|Partial easing', 'c4'], [1991, 'उदारीकरण|Liberalisation', 'c2'], [2014, 'मेक इन इंडिया|Make in India', 'c3'], [2020, 'PLI|PLI', 'c7']], 700)], 'वर्षों के बीच की दूरी मापक के अनुसार नहीं।|Gaps between years are not to scale.');

/* 18. समूहन */
var agg = G('उद्योग एक जगह क्यों जमते हैं|Why industries gather in one place', 660, 310, [
  c(330, 150, 56, 'fl c2'), T(330, 146, 'पहला|First', 'b s'), T(330, 166, 'कारख़ाना|factory', 'b s'), map([[140, 70, 'पुर्ज़े बनाने वाले|Makers of parts', 'c1'], [520, 70, 'कुशल श्रमिक|Skilled workers', 'c3'], [140, 230, 'बैंक और बाज़ार|Banks and market', 'c4'], [520, 230, 'सड़क और बिजली|Roads and power', 'c5']], function(q){ var L = q[0] < 330, U = q[1] < 150; return box(q[0], q[1] - 24, 176, 48, 'fl lt ' + q[3], q[2]) + a(L ? 282 : 378, U ? 120 : 180, L ? 226 : 434, U ? 92 : 208) ; }), p('M140 206V96', 'ar'), p('M520 96V206', 'ar'), T(330, 292, 'हर नया आने वाला अगले के लिए जगह और सस्ती बनाता है|Each newcomer makes the place cheaper for the next', 's')]);

/* 19. नीति */
var pol = G('औद्योगिक नीति: 1956 और 1991|Industrial policy: 1956 and 1991', 680, 300, [
  T(180, 34, '1956: राज्य आगे|1956: the state ahead', 'b'), T(510, 34, '1991: बाज़ार आगे|1991: the market ahead', 'b'), l(345, 20, 345, 280),
  r(60, 60, 240, 56, 'fl c8', 4), T(180, 93, 'क: 17 उद्योग, केवल राज्य|A: 17 industries, state alone', 's'), r(60, 126, 240, 56, 'fl c4', 4), T(180, 159, 'ख: 12 उद्योग, दोनों|B: 12 industries, both', 's'), r(60, 192, 240, 56, 'fl lt c1', 4), T(180, 225, 'ग: बाक़ी, पर लाइसेंस से|C: the rest, but by licence', 's'),
  r(390, 60, 240, 24, 'fl c8', 4), T(510, 77, 'आरक्षित 17 से 8|Reserved: 17 to 8', 's'), r(390, 94, 240, 154, 'fl lt c3', 4), T(510, 150, 'निजी और विदेशी के लिए खुला|Open to private and foreign', 's'), T(510, 176, 'अधिकतर लाइसेंस समाप्त|Most licences ended', 's')],
  'डिब्बों की ऊँचाई सांकेतिक है।|The height of boxes is schematic.');

/* 20. जाल */
var beta = G('बीटा सूचकांक: एक सड़क टूटे तो?|Beta index: what if one road breaks?', 660, 270, [
  line([[70, 60], [130, 100], [190, 140], [250, 180]], 'm2'), map([[70, 60], [130, 100], [190, 140], [250, 180]], function(q){ return c(q[0], q[1], 9, 'fl c2'); }), T(160, 214, '4 नगर, 3 सड़कें: 0.75|4 towns, 3 roads: 0.75', 'b s'), T(160, 238, 'घाटी: एक टूटी, सब बंद|Valley: one breaks, all shut', 's'), X(170, 112, '×', 'b'),
  line([[400, 70], [520, 50], [590, 120], [510, 180], [410, 160], [400, 70]], 'm1'), line([[520, 50], [510, 180]], 'm1'), map([[400, 70], [520, 50], [590, 120], [510, 180], [410, 160]], function(q){ return c(q[0], q[1], 9, 'fl c1'); }), T(500, 214, '5 नगर, 6 सड़कें: 1.2|5 towns, 6 roads: 1.2', 'b s'), T(500, 238, 'मैदान: दूसरा रास्ता है|Plain: there is another way', 's')]);

/* 21. व्यापार */
var trade = G('भारत का व्यापार 2025–26 (अरब डॉलर)|India’s trade 2025–26 (billion dollars)', 660, 330, [
  axes(80, 270, 620, 30, 'मद|Item', 'अरब डॉलर|Billion dollars'), map([['केवल वस्तु|Goods only', 441.8, 775, 333.2, 130], ['वस्तु और सेवा|Goods and services', 860.1, 979.4, 119.3, 370]], function(q){ return r(q[4], 270 - q[1] * .21, 80, q[1] * .21, 'fl c3', 3) + r(q[4] + 90, 270 - q[2] * .21, 80, q[2] * .21, 'fl c8', 3) + X(q[4] + 40, 262 - q[1] * .21, q[1].toFixed(1), 'b s') + X(q[4] + 130, 262 - q[2] * .21, q[2].toFixed(1), 'b s') + T(q[4] + 85, 290, q[0], 's'); }), T(208, 60, 'घाटा 333.2|Deficit 333.2', 's'), T(408, 40, 'घाटा 119.3|Deficit 119.3', 's')],
  'हरा: निर्यात; लाल: आयात। सेवाएँ घाटे का बड़ा भाग भर देती हैं।|Green: exports; red: imports. Services fill a large part of the deficit.');

/* 22. मिर्डल */
var core = G('पश्चधावन और प्रसार|Backwash and spread', 680, 300, [
  c(180, 130, 70, 'fl c2'), T(180, 126, 'नगर|Town', 'b'), T(180, 148, 'केंद्र|Core', 's'), c(520, 130, 70, 'fl lt c3'), T(520, 126, 'गाँव|Village', 'b'), T(520, 148, 'परिधि|Periphery', 's'), a(450, 100, 250, 100), T(350, 88, 'युवा, धन, कौशल|Youth, money, skill', 'b s'), T(350, 68, 'पश्चधावन (पहले)|Backwash (first)', 's'), a(250, 164, 450, 164), T(350, 186, 'सड़क, नौकरी, माँग|Roads, jobs, demand', 'b s'), T(350, 206, 'प्रसार (बाद में, यदि नीति हो)|Spread (later, if there is policy)', 's'), T(350, 262, 'नियोजन का काम: नीचे का तीर ऊपर वाले से मोटा बनाना|The work of planning: to make the lower arrow thicker than the upper', 's')]);

/* 23. एक कमीज़ */
var shirt = G('एक कमीज़ में पूरी दुनिया|The whole world in one shirt', 700, 230, [
  map([['कपास|Cotton', 'महाराष्ट्र|Maharashtra', 'c3'], ['रंग|Dye', 'जर्मनी|Germany', 'c7'], ['मशीन|Machine', 'जापान|Japan', 'c0'], ['सिलाई|Sewing', 'तिरुप्पुर|Tiruppur', 'c2'], ['बिक्री|Sale', 'न्यूयॉर्क|New York', 'c1']], function(q, i){ var x = 78 + i * 136; return box(x, 60, 112, 60, 'fl lt ' + q[2], q[0], q[1]) + (i < 4 ? a(x + 56, 90, x + 80, 90) : ''); }), p('M622 120V172H486V122', 'ar'), T(400, 194, 'वहाँ मंदी आई तो यहाँ नौकरी गई|A slump there, a job lost here', 'b s')]);

/* 24. आपदा */
var cycle = G('आपदा प्रबंधन का चक्र|The cycle of disaster management', 640, 340, [
  c(320, 170, 104, 'k'), map([[320, 46, 'तैयारी|Preparedness', 'अभ्यास, चेतावनी|Drill, warning', 'c3'], [510, 142, 'आपदा|Disaster', 'खोज और बचाव|Search and rescue', 'c8'], [320, 244, 'पुनर्निर्माण|Rebuilding', 'पहले से बेहतर|Better than before', 'c4'], [130, 142, 'न्यूनीकरण|Mitigation', 'मज़बूत घर, ढाल|Strong house, slope', 'c1']], function(q){ return box(q[0], q[1], 170, 56, 'fl ' + (q[4] === 'c8' ? '' : 'lt ') + q[4], q[2], q[3]); }), T(320, 166, 'जोखिम = ख़तरा ×|Risk = hazard ×', 'b s'), T(320, 186, 'सुभेद्यता ÷ सामर्थ्य|vulnerability ÷ capacity', 'b s')],
  'घड़ी की दिशा में पढ़ें। सबसे सस्ता काम वह है जो आपदा से पहले हो।|Read clockwise. The cheapest work is that done before the disaster.');

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[9] = [];
[[section], [prayag], [seasons], [chain, m26], [jet, peak], [gw], [dens], [decade], [fert], [grain], [weaver], [inten], [three], [acz], [green], [pillars], [ind], [agg], [pol], [beta], [trade], [core], [shirt], [cycle]].forEach(function(f, i){ F[i] = f; });

/* मानचित्र */
function it(n, col, hi, en, at, o){ var q = {n:n, c:col, hi:hi, en:en, at:at ? [at] : []}, k; for (k in o || {}) q[k] = o[k]; return q; }
var I = (B.MAPS || {}).ind || [];
function one(i, j){ return I[i] && (j == null ? I[i] : {title:{hi:I[i].panels[j].title.hi.replace(/^[^.]{1,2}\. /, ''), en:I[i].panels[j].title.en.replace(/^[a-z]\. /, '')}, items:I[i].panels[j].items}); }
function many(hi, en, L){ var A = 'कखगघ'; return I.length ? {title:{hi:hi, en:en}, panels:L.map(function(m, i){ return {title:{hi:A[i] + '. ' + m.title.hi, en:'abcd'[i] + '. ' + m.title.en}, items:m.items}; })} : null; }
B.NET_MAPS = B.NET_MAPS || {};
B.NET_MAPS[9] = {
0: one(0), 1: one(2), 2: one(3, 0), 3: one(3, 1),
4: {title:{hi:'हिमालय के प्रमुख हिमनद और घटनाएँ', en:'Chief glaciers and events of the Himalaya'}, items:[
  it(1, 1, 'सियाचिन (काराकोरम)', 'Siachen (Karakoram)', [77.1, 35.4]), it(2, 1, 'बड़ा शिगरी (हिमाचल)', 'Bara Shigri (Himachal)', [77.6, 32.2]), it(3, 1, 'गंगोत्री (उत्तराखंड)', 'Gangotri (Uttarakhand)', [78.6, 31.1]), it(4, 1, 'ज़ेमू (सिक्किम)', 'Zemu (Sikkim)', [87.6, 28.0]), it(5, 8, 'केदारनाथ, जून 2013', 'Kedarnath, June 2013', [78.4, 29.7], {sq:1}), it(6, 8, 'चमोली, फ़रवरी 2021', 'Chamoli, February 2021', [80.0, 30.3], {sq:1}), it(7, 8, 'दक्षिण ल्होनक, अक्टूबर 2023', 'South Lhonak, October 2023', [89.0, 27.2], {sq:1})],
  note:{hi:'गोल: हिमनद; चौकोर: आपदा। पास के चिह्न पढ़ने की सुविधा के लिए थोड़ा हटाकर रखे हैं।', en:'Circles: glaciers; squares: disasters. Marks near one another have been moved a little for easy reading.'}},
5: many('भारत के प्राकृतिक संसाधन', 'Natural resources of India', I.length ? [one(5), one(4), one(12, 0)] : []),
6: one(13, 0), 7: one(13, 1), 9: one(7, 0), 10: many('फसल प्रदेश और व्यावसायिक फसलें', 'Crop regions and commercial crops', I.length ? [one(8), one(7, 1)] : []), 11: one(9, 0),
13: {title:{hi:'भारत के 15 कृषि-जलवायु प्रदेश (योजना आयोग)', en:'The 15 agro-climatic regions of India (Planning Commission)'}, items:[
  it(1, 7, 'पश्चिमी हिमालय', 'Western Himalaya', [76.6, 33.2]), it(2, 7, 'पूर्वी हिमालय', 'Eastern Himalaya', [94.2, 27.3]), it(3, 3, 'निचला गंगा मैदान', 'Lower Ganga Plain', [88.1, 23.3]), it(4, 3, 'मध्य गंगा मैदान', 'Middle Ganga Plain', [85.0, 25.8]), it(5, 3, 'ऊपरी गंगा मैदान', 'Upper Ganga Plain', [80.0, 27.4]), it(6, 3, 'ट्रांस-गंगा मैदान', 'Trans-Ganga Plain', [75.7, 30.2]), it(7, 2, 'पूर्वी पठार और पहाड़ियाँ', 'Eastern Plateau and Hills', [83.0, 21.6]), it(8, 2, 'मध्य पठार और पहाड़ियाँ', 'Central Plateau and Hills', [78.6, 24.2]), it(9, 2, 'पश्चिमी पठार और पहाड़ियाँ', 'Western Plateau and Hills', [75.6, 20.4]), it(10, 2, 'दक्षिणी पठार और पहाड़ियाँ', 'Southern Plateau and Hills', [77.4, 15.4]), it(11, 1, 'पूर्वी तटीय मैदान और पहाड़ियाँ', 'East Coast Plains and Hills', [80.2, 14.4]), it(12, 1, 'पश्चिमी तटीय मैदान और घाट', 'West Coast Plains and Ghats', [74.6, 13.6]), it(13, 4, 'गुजरात मैदान और पहाड़ियाँ', 'Gujarat Plains and Hills', [71.6, 22.4]), it(14, 4, 'पश्चिमी शुष्क प्रदेश', 'Western Dry Region', [72.0, 26.8]), it(15, 5, 'द्वीप समूह', 'Island Region', [92.8, 12.6])],
  note:{hi:'चिह्न प्रदेश का लगभग मध्य भाग बताता है, सीमा नहीं।', en:'The mark tells the approximate middle of the region and not its boundary.'}},
16: one(11, 0), 17: one(11, 2), 19: one(17), 20: one(18), 21: one(16),
23: {title:{hi:'भारत के प्रमुख आपदा क्षेत्र', en:'Chief disaster areas of India'}, items:[
  it(1, 8, 'भूकंप और भूस्खलन: हिमालय और पूर्वोत्तर', 'Earthquake and landslide: Himalaya and north-east', [77.4, 32.6], {areas:[[[73,36],[78,34],[81,30.8],[88,28.6],[97.5,29.5],[97,27],[93.5,22],[92,23],[92,26],[88,26.6],[80.5,29],[78,30],[74,32.5]]]}), it(2, 8, 'भूकंप: कच्छ (भुज 2001)', 'Earthquake: Kachchh (Bhuj 2001)', [69.8, 23.3]), it(3, 1, 'बाढ़: गंगा-ब्रह्मपुत्र मैदान', 'Flood: Ganga-Brahmaputra plain', [85.6, 26.0], {areas:[[[79,28],[84,26.9],[88,26.4],[88.4,24.6],[84,25],[80,26.4]]]}), it(4, 4, 'सूखा: पश्चिमी राजस्थान', 'Drought: western Rajasthan', [72.2, 26.8]), it(5, 4, 'सूखा: दक्कन का वृष्टिछाया क्षेत्र', 'Drought: rain shadow of the Deccan', [76.4, 17.0], {areas:[[[74.4,20.4],[77,20],[78.4,15],[77,13.6],[75.2,15]]]}), it(6, 7, 'चक्रवात: पूर्वी तट', 'Cyclone: east coast', [86.2, 20.2], {areas:[[[88.6,22.4],[87,22.2],[84.6,20],[80,16.4],[79.2,10.4],[80.4,10.4],[82.6,16],[87.2,20.4]]]}), it(7, 7, 'चक्रवात: गुजरात तट', 'Cyclone: Gujarat coast', [70.4, 21.2]), it(8, 2, 'भूस्खलन: वायनाड 2024', 'Landslide: Wayanad 2024', [76.1, 11.7]), it(9, 5, 'सुनामी 2004: अंडमान-निकोबार', 'Tsunami 2004: Andaman and Nicobar', [92.8, 12.2])],
  note:{hi:'रंगे क्षेत्र मोटे तौर पर हैं; भूकंप का ख़तरा दूसरे भागों में भी है।', en:'Coloured areas are broad; there is a danger of earthquakes in other parts too.'}}
};
})(window.BHUGOL = window.BHUGOL || {});
