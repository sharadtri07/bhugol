/* NET इकाई 9 (भौगोलिक तकनीकें): चित्र। सब नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं (जहाँ अंक दिए हैं वे नोट्स के उदाहरण से)।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; net-u5-figs.js (औज़ार BHUGOL.FN) के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, N = B.FN, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, X = K.x, T = N.T, V = N.V, G = N.G, line = N.line, fn = N.fn, axes = N.axes, dash = N.dash;
function box(cx, y, w, h, cl, s1, s2){ return r(cx - w / 2, y, w, h, cl, 6) + T(cx, y + h / 2 + (s2 ? -4 : 5), s1, 'b') + (s2 ? T(cx, y + h / 2 + 15, s2, 's') : ''); }
function map(A, f){ return A.map(f).join(''); }

/* 1. आँकड़ों का वर्गीकरण */
var data = G('भौगोलिक आँकड़े: दो तरह से बाँटें|Geographical data: divided in two ways', 680, 300, [
  box(340, 20, 200, 40, 'fl c0', 'भौगोलिक आँकड़े|Geographical data'), a(290, 60, 180, 92), a(390, 60, 500, 92),
  box(170, 94, 220, 44, 'fl lt c1', 'किस बारे में?|About what?'), box(510, 94, 220, 44, 'fl lt c2', 'कहाँ से आए?|From where?'),
  a(130, 138, 90, 170), a(210, 138, 250, 170), a(470, 138, 430, 170), a(550, 138, 590, 170),
  box(88, 172, 150, 60, 'fl c1', 'स्थानिक|Spatial', 'अक्षांश, सीमा|Latitude, boundary'), box(252, 172, 150, 60, 'fl c1', 'अस्थानिक|Non-spatial', 'जनसंख्या, नाम|Population, name'),
  box(428, 172, 150, 60, 'fl c2', 'प्राथमिक|Primary', 'स्वयं जुटाए|Collected oneself'), box(592, 172, 150, 60, 'fl c2', 'द्वितीयक|Secondary', 'जनगणना, IMD|Census, IMD'),
  T(170, 262, 'दोनों मिलकर GIS की परत बनाते हैं|The two together make a GIS layer', 's'), T(510, 262, 'दोनों की गुणवत्ता जाँचें|Test the quality of both', 's')],
  'एक ही आँकड़ा दोनों वर्गों में आता है: अपने हाथ से GPS से नापा कुआँ स्थानिक भी है और प्राथमिक भी।|One and the same datum falls in both classes: a well measured by oneself with GPS is both spatial and primary.');

/* 2. मापक */
var scale = G('मापक बदलने से क्या बदलता है|What changes when scale changes', 680, 300, [
  map([[120, 'c3', '1:5,000'], [340, 'c4', '1:50,000'], [560, 'c1', '1:10,00,000']], function(q){ return r(q[0] - 90, 50, 180, 150, 'fl lt ' + q[1], 4) + (q[0] === 560 ? T(560, 36, '1:10,00,000|1:1,000,000', 'b s') : X(q[0], 36, q[2], 'b s')); }),
  map([[50, 70, 44, 26], [110, 66, 36, 40], [160, 80, 34, 24], [56, 140, 38, 40], [150, 142, 44, 34]], function(q){ return r(q[0], q[1], q[2], q[3], 'fl c2', 2); }), l(30, 122, 210, 122),
  p('M296 90L332 82L372 96L384 140L340 160L300 140Z', 'fl c2'), l(250, 172, 430, 120), p('M250 70Q300 110 284 200'),
  c(520, 100, 5, 'fl c8'), c(590, 90, 5, 'fl c8'), c(560, 150, 7, 'fl c8'), c(620, 160, 4, 'fl c8'), l(560, 150, 590, 90), l(560, 150, 520, 100), l(560, 150, 620, 160),
  T(120, 224, 'एक-एक घर|Each house', 's'), T(340, 224, 'गाँव एक आकृति|Village as a shape', 's'), T(560, 224, 'गाँव एक बिंदु|Village as a point', 's'),
  a(60, 262, 620, 262), T(120, 252, 'बड़ा मापक|Large scale', 's'), T(560, 252, 'छोटा मापक|Small scale', 's'), T(340, 284, 'क्षेत्र बढ़ता है, विवरण घटता है|Area grows, detail lessens', 's')],
  'हर संख्या 1 से बड़े हर वाला भिन्न है; हर (नीचे की संख्या) जितना छोटा, मापक उतना बड़ा।|Each scale is a fraction; the smaller the lower number, the larger the scale.');

/* 3. आनुपातिक वृत्त और जेन्क्स */
var prop = G('आनुपातिक वृत्त: त्रिज्या वर्गमूल से|Proportional circles: radius by the square root', 640, 270, [
  c(110, 178, 25, 'fl lt c1'), c(250, 153, 50, 'fl lt c1'), c(460, 128, 75, 'fl lt c1'), X(110, 183, '1', 'b'), X(250, 158, '4', 'b'), X(460, 133, '9', 'b'), l(50, 203, 590, 203),
  T(110, 226, 'त्रिज्या 1|Radius 1', 's'), T(250, 226, 'त्रिज्या 2|Radius 2', 's'), T(460, 226, 'त्रिज्या 3|Radius 3', 's'), T(320, 30, 'वृत्त के भीतर: जनसंख्या (लाख) 1, 4, 9|Inside the circle: population (lakh) 1, 4, 9', 's')],
  'जनसंख्या 9 गुनी, पर त्रिज्या केवल 3 गुनी; तभी क्षेत्रफल सही अनुपात में रहता है।|The population is 9 times but the radius only 3 times; only then is the area in the right ratio.');

/* 4. कौन-सा आरेख कब */
var charts = G('किस प्रश्न के लिए कौन-सा आरेख|Which diagram for which question', 700, 300, [
  map([[24, 'c1'], [196, 'c2'], [368, 'c3'], [540, 'c4']], function(q){ return r(q[0], 20, 140, 170, 'fl lt c0', 6); }),
  map([[40, 60], [66, 100], [92, 80], [118, 120]], function(q){ return r(q[0], 176 - q[1], 20, q[1], 'fl c1', 2); }), l(34, 176, 148, 176),
  N.sector(266, 105, 0, 56, 0, 162, 'fl c2'), N.sector(266, 105, 0, 56, 162, 270, 'fl c4'), N.sector(266, 105, 0, 56, 270, 360, 'fl c3'),
  l(382, 176, 496, 176), l(382, 176, 382, 36), line([[388, 150], [410, 130], [432, 140], [454, 90], [476, 74], [492, 50]], 'm3'),
  map([[554, 24], [578, 60], [602, 110], [626, 80], [650, 34]], function(q){ return r(q[0], 176 - q[1], 24, q[1], 'fl c7'); }), l(548, 176, 676, 176),
  T(94, 214, 'दंड|Bars', 'b s'), T(94, 234, 'अलग वस्तुओं की तुलना|Comparing separate things', 's'), T(266, 214, 'वृत्त|Pie', 'b s'), T(266, 234, 'कुल के भाग|Parts of a whole', 's'), T(438, 214, 'रेखा|Line', 'b s'), T(438, 234, 'समय में बदलाव|Change in time', 's'), T(610, 214, 'हिस्टोग्राम|Histogram', 'b s'), T(610, 234, 'लगातार वर्ग|Continuous classes', 's'),
  T(350, 278, 'दंडों के बीच जगह रहती है, हिस्टोग्राम में नहीं|Bars have gaps between them, a histogram has none', 's')]);

/* 5. रैस्टर और वेक्टर */
var RC = ['....WW..', '...WW...', '..WW....', '.WW..FF.', 'WW..FFF.', 'W...FFF.'];
var rv = G('वही ज़मीन: रैस्टर और वेक्टर|The same ground: raster and vector', 680, 330, [
  T(170, 30, 'रैस्टर: हर ख़ाने में एक मान|Raster: one value in each cell', 'b s'), T(510, 30, 'वेक्टर: बिंदु, रेखा, बहुभुज|Vector: point, line, polygon', 'b s'),
  map(RC, function(s, j){ return map(s.split(''), function(ch, i){ return r(50 + i * 30, 50 + j * 34, 30, 34, 'fl ' + (ch === 'W' ? 'c1' : ch === 'F' ? 'c3' : 'lt c0')); }); }),
  r(390, 50, 240, 204, 'fl lt c0'), line([[560, 50], [530, 92], [490, 130], [448, 172], [410, 214], [394, 254]], 'm1', 0, 5), p('M520 158L590 150L604 200L590 246L514 250L506 206Z', 'fl c3'), c(456, 86, 7, 'fl c8'),
  T(470, 90, 'कुआँ (बिंदु)|Well (point)', 'l s'), T(400, 156, 'नदी|River', 'l s'), T(555, 206, 'वन|Forest', 's'),
  T(170, 282, 'सीढ़ी जैसी सीमा; गणना आसान|Stepped boundary; easy arithmetic', 's'), T(510, 282, 'चिकनी सीमा; गुण तालिका में|Smooth boundary; attributes in a table', 's')],
  'छोटी कोशिका लेने पर रैस्टर की सीमा सुधरती है, पर फ़ाइल बड़ी हो जाती है।|With smaller cells the boundary of a raster improves, but the file becomes large.');

/* 6. विद्यालय की जगह */
var overlay = G('अधिचित्रण: विद्यालय की जगह कैसे मिली|Overlay: how the place for the school was found', 700, 350, [
  map([['ढाल 15° से कम|Slope below 15°', 'c4', 60], ['सड़क से 500 मी. के भीतर|Within 500 m of road', 'c2', 130], ['नाले से 100 मी. बाहर|Beyond 100 m of stream', 'c1', 200]], function(q){ return p('M60 ' + (q[2] + 40) + 'L130 ' + q[2] + 'H330L260 ' + (q[2] + 40) + 'Z', 'fl lt ' + q[1]) + T(346, q[2] + 24, q[0], 'l s'); }),
  p('M120 88L160 66H250L214 92Z', 'fl c4'), p('M110 156L150 134H240L220 164H120Z', 'fl c2'), p('M150 226L190 206H300L260 236H150Z', 'fl c1'), a(195, 246, 195, 282),
  p('M60 324L130 284H330L260 324Z', 'fl lt c0'), p('M150 308L186 290H232L206 310Z', 'fl c3'), T(346, 308, 'जहाँ तीनों = 1, वही स्थान (हरा)|Where all three = 1, there is the place (green)', 'l b s'),
  T(195, 34, 'हर परत में हाँ = 1, नहीं = 0|In each layer yes = 1, no = 0', 's')],
  'तीनों परतों का गुणा: एक भी 0 हो तो उत्तर 0।|The three layers are multiplied: if even one is 0 the answer is 0.');

/* 7. DSM और DTM */
var dsm = G('DSM और DTM का अंतर|The difference of DSM and DTM', 680, 310, [
  p('M40 250Q140 200 240 216T440 170T640 206V280H40Z', 'fl lt c4'), line([[40, 250], [90, 229], [140, 217], [190, 213], [240, 216], [300, 216], [350, 204], [400, 184], [440, 170], [500, 164], [560, 178], [640, 206]], 'm2'),
  map([[130, 216], [170, 213], [210, 214]], function(q){ return r(q[0] - 4, q[1] - 30, 8, 30, 'fl c2') + c(q[0], q[1] - 50, 25, 'fl c3'); }), r(420, 108, 60, 62, 'fl c0'), r(500, 126, 50, 44, 'fl c0'),
  line([[40, 246], [96, 224], [104, 158], [130, 138], [170, 136], [212, 138], [238, 160], [244, 210], [300, 210], [350, 198], [412, 176], [414, 102], [484, 102], [486, 160], [494, 160], [496, 120], [554, 120], [558, 172], [640, 202]], 'm8', 1, 2.5),
  T(300, 90, 'DSM: पेड़ और भवन की छत तक|DSM: up to trees and roofs', 'b s'), T(330, 246, 'DTM: नंगी ज़मीन|DTM: bare ground', 'b s'), T(340, 300, 'DSM − DTM = वस्तु की ऊँचाई (812 − 800 = 12 मीटर)|DSM − DTM = height of the thing (812 − 800 = 12 metres)', 's')]);
var d8 = G('DEM से बहाव: सबसे नीचे पड़ोसी की ओर|Flow from a DEM: towards the lowest neighbour', 560, 280, [
  map([[78, 72, 69], [74, 67, 56], [69, 53, 44]], function(R, j){ return map(R, function(v, i){ return r(50 + i * 70, 40 + j * 70, 70, 70, 'fl ' + (i === 1 && j === 1 ? 'c4' : v === 44 ? 'c1' : 'lt c0')) + X(85 + i * 70, (i === 1 && j === 1 ? 134 : 80) + (i === 1 && j === 1 ? 0 : j * 70), String(v), 'b'); }); }),
  a(170, 160, 206, 196), T(300, 70, 'बीच की कोशिका: 67 मीटर|Middle cell: 67 metres', 'l s'), T(300, 100, 'आठ पड़ोसियों की जाँच|Eight neighbours are tested', 'l s'), T(300, 130, 'सबसे नीचा: 44, दक्षिण-पूर्व|Lowest: 44, south-east', 'l s'), T(300, 160, 'जल उसी ओर बहेगा|Water will flow that way', 'l b s')],
  'तिरछी कोशिका की दूरी अधिक (1.41 गुनी) होती है; सॉफ़्टवेयर ढाल निकालते समय इसका ध्यान रखता है।|The distance to a diagonal cell is greater (1.41 times); software takes care of this when finding slope.');

/* 8. जियोइड और UTM */
var geoid = G('तीन सतहें: ज़मीन, जियोइड, दीर्घवृत्ताभ|Three surfaces: ground, geoid, ellipsoid', 680, 290, [
  p('M30 130Q110 120 160 66Q200 20 250 88Q300 140 380 150L430 196Q520 220 650 196V260H30Z', 'fl lt c4'), p('M405 168H650V196Q520 220 430 196Z', 'fl c1'),
  line([[30, 176], [110, 160], [200, 148], [290, 156], [380, 166], [500, 168], [650, 168]], 'm1', 0, 3), line([[30, 186], [180, 176], [340, 172], [500, 176], [650, 188]], 'm8', 1, 2.5),
  T(276, 70, 'ज़मीन (स्थलाकृति)|Ground (topography)', 'l b s'), T(480, 152, 'जियोइड = औसत समुद्र तल|Geoid = mean sea level', 'l b s'), T(150, 214, 'दीर्घवृत्ताभ: गणित की सतह|Ellipsoid: surface of mathematics', 'l b s'), T(590, 212, 'सागर|Sea', 's')],
  'GPS दीर्घवृत्ताभ से ऊँचाई देता है; टोपोशीट की ऊँचाई समुद्र तल (जियोइड) से होती है, इसलिए दोनों में अंतर आता है।|GPS gives height from the ellipsoid; the height on a toposheet is from sea level (geoid), so the two differ.');
var utm = G('भारत के UTM क्षेत्र|UTM zones of India', 660, 230, [
  map([42, 43, 44, 45, 46, 47], function(z, i){ return r(40 + i * 96, 60, 96, 90, 'fl ' + (z === 44 ? 'c2' : i % 2 ? 'lt c1' : 'lt c3')) + X(88 + i * 96, 112, String(z), 'b'); }) + map([66, 72, 78, 84, 90, 96, 102], function(d, i){ return X(40 + i * 96, 172, d + '°', 's'); }),
  T(330, 42, 'हर क्षेत्र 6° चौड़ा|Each zone 6° wide', 's'), T(330, 200, 'पूर्वी देशांतर|East longitude', 's'), a(234, 28, 234, 60), T(228, 26, 'देहरादून 78.03° पूर्व|Dehradun 78.03° east', 'r s')],
  'देहरादून क्षेत्र 43 और 44 की सीमा के ठीक पास है; थोड़ा पश्चिम जाते ही क्षेत्र बदल जाता है।|Dehradun is very near the boundary of zones 43 and 44; on going a little west the zone changes.');

/* 9. SDSS */
var sdss = G('स्थानिक निर्णय सहायता तंत्र|A spatial decision support system', 680, 310, [
  box(110, 30, 170, 52, 'fl lt c1', 'आँकड़ा आधार|Database', 'परतें, तालिका|Layers, tables'), box(110, 110, 170, 52, 'fl lt c2', 'मॉडल आधार|Model base', 'गणना के नियम|Rules of reckoning'), box(110, 190, 170, 52, 'fl lt c3', 'ज्ञान आधार|Knowledge base', 'विशेषज्ञ, भार|Experts, weights'),
  a(196, 56, 250, 112), a(196, 136, 250, 136), a(196, 216, 250, 160), box(320, 106, 136, 60, 'fl c4', 'विकल्पों की तुलना|Comparing choices'), a(390, 136, 436, 136), box(500, 106, 122, 60, 'fl lt c7', 'पटल|Interface', 'नक्शा, अंक|Map, scores'), a(562, 136, 596, 136), c(630, 126, 18, 'fl c5'), p('M602 180Q630 140 658 180Z', 'fl c5'), T(626, 204, 'मनुष्य|Person', 'b s'),
  p('M630 214V276H320V170', 'ar'), T(475, 268, 'भार बदलो और फिर देखो|Change the weights and see again', 's')],
  'निर्णय मनुष्य लेता है, तंत्र केवल परिणाम दिखाता है।|The person takes the decision, the system only shows the results.');

/* 10. वर्णक्रमी हस्ताक्षर, मापक */
var sig = G('वर्णक्रमी हस्ताक्षर|Spectral signatures', 660, 370, [
  r(96, 40, 96, 270, 'fl lt c4'), r(192, 40, 190, 270, 'fl lt c5'), axes(80, 310, 620, 30, 'तरंगदैर्घ्य (माइक्रोमीटर)|Wavelength (micrometre)', 'परावर्तन %|Reflectance %'),
  line([[96, 300], [130, 284], [150, 294], [180, 298], [200, 200], [220, 140], [300, 130], [382, 150], [430, 200], [470, 180], [520, 260], [560, 220], [600, 250]], 'm3'), line([[96, 286], [192, 248], [300, 214], [430, 186], [470, 192], [560, 180], [600, 190]], 'm2'), line([[96, 280], [130, 286], [192, 302], [300, 308], [600, 309]], 'm1'),
  T(144, 58, 'दृश्य|Visible', 's'), T(287, 58, 'निकट अवरक्त|Near infrared', 's'), T(500, 58, 'लघुतरंग अवरक्त|Shortwave infrared', 's'), T(300, 116, 'स्वस्थ वनस्पति|Healthy vegetation', 'b s'), T(500, 162, 'सूखी मिट्टी|Dry soil', 'b s'), T(330, 298, 'साफ़ जल|Clear water', 'b s')],
  'लाल और निकट अवरक्त के बीच की खड़ी छलाँग केवल हरी पत्ती में मिलती है; NDVI इसी को नापता है।|The steep jump between red and near infrared is found only in a green leaf; NDVI measures this.');
var overlapF = G('वायु फोटो का मापक और ढकाव|Scale and overlap of aerial photographs', 660, 330, [
  c(190, 50, 6, 'fl c8'), c(320, 50, 6, 'fl c8'), a(70, 50, 150, 50), T(110, 38, 'उड़ान|Flight', 's'),
  p('M190 56L60 250H320Z', 'fl lt c1'), p('M320 56L190 250H450Z', 'fl lt c2'), l(40, 250, 480, 250), dash(190, 56, 190, 250), p('M190 262V276H320V262'), T(255, 296, 'दोनों में दिखता भाग: त्रिविम दृश्य|Part seen in both: stereo view', 's'),
  T(500, 90, 'मापक = f ÷ (H − h)|Scale = f ÷ (H − h)', 'l b s'), T(500, 120, 'f = 0.15 मीटर|f = 0.15 metre', 'l s'), T(500, 144, 'H − h = 3,000 मीटर|H − h = 3,000 metres', 'l s'), T(500, 168, '= 1:20,000|= 1:20,000', 'l b s'), T(198, 150, 'ऊँचाई|Height', 'l s')],
  'चित्र में ढकाव लगभग आधा दिखाया है; व्यवहार में आगे का ढकाव लगभग 60% रखते हैं।|The overlap is drawn at about half; in practice a forward overlap of about 60% is kept.');

/* 11. वायु फोटो के प्रकार */
var oblique = G('कैमरे का कोण और ज़मीन का आकार|Angle of the camera and the shape of the ground', 700, 320, [
  c(110, 50, 7, 'fl c8'), p('M110 58L60 170H160Z', 'fl lt c1'), dash(110, 58, 110, 170), c(280, 50, 7, 'fl c8'), p('M280 58L290 170H420Z', 'fl lt c2'), dash(280, 58, 280, 170), c(480, 50, 7, 'fl c8'), p('M480 58L530 170H690V74Z', 'fl lt c3'), dash(480, 58, 480, 170), l(30, 170, 690, 170),
  r(74, 200, 72, 56, 'fl c1'), p('M322 200H378L396 256H304Z', 'fl c2'), r(550, 196, 110, 64, 'fl lt c0'), l(550, 210, 660, 210), p('M590 218H620L646 256H564Z', 'fl c3'),
  T(110, 30, 'ऊर्ध्वाधर|Vertical', 'b s'), T(290, 30, 'निम्न तिर्यक|Low oblique', 'b s'), T(520, 30, 'उच्च तिर्यक|High oblique', 'b s'), T(110, 284, 'वर्ग वर्ग ही रहा|A square stays a square', 's'), T(350, 284, 'समलंब, क्षितिज नहीं|Trapezium, no horizon', 's'), T(600, 284, 'क्षितिज दिखता है|Horizon is seen', 's')],
  'ऊपर: कैमरे की दृष्टि; नीचे: वर्गाकार खेत चित्र में कैसा दिखेगा।|Above: the view of the camera; below: how a square field will look in the photograph.');

/* 12. प्रसंस्करण का क्रम */
var dip = G('कच्चे अंक से उपयोगी नक्शे तक|From raw numbers to a useful map', 700, 250, [
  map([['कच्चा चित्र|Raw image', 'केवल अंक|Only numbers', 'c0'], ['सुधार|Correction', 'धुंध, स्थान|Haze, place', 'c1'], ['संवर्धन|Enhancement', 'कंट्रास्ट, NDVI|Contrast, NDVI', 'c4'], ['वर्गीकरण|Classification', 'वन, जल, खेत|Forest, water, field', 'c3'], ['जाँच|Testing', '86 ÷ 100 सही|86 ÷ 100 right', 'c2']], function(q, i){ var x = 78 + i * 136; return box(x, 60, 118, 70, 'fl lt ' + q[2], q[0], q[1]) + (i < 4 ? a(x + 59, 95, x + 77, 95) : ''); }),
  p('M622 132V186H486V134', 'ar'), T(554, 206, 'शुद्धता कम हो तो नमूने सुधारो|If accuracy is low improve the samples', 's'), T(200, 170, 'यहाँ तक मशीन का काम अधिक|Up to here mostly the work of the machine', 's'), T(350, 34, 'हर चरण अगले की नींव है|Each step is the foundation of the next', 's')]);

/* 13. त्रिपार्श्वन */
var gps = G('त्रिपार्श्वन: दूरी से स्थान|Trilateration: place from distance', 680, 340, [
  c(180, 130, 96, 'k'), c(330, 130, 100, 'k'), c(256, 240, 84, 'k'), map([[180, 130, '1'], [330, 130, '2'], [256, 240, '3']], function(q){ return r(q[0] - 9, q[1] - 9, 18, 18, 'fl c1', 3) + X(q[0], q[1] - 16, q[2], 'b s'); }), c(253, 158, 8, 'fl c8'),
  a(420, 80, 268, 152), T(428, 76, 'आप यहाँ हैं|You are here', 'l b s'), T(440, 130, 'एक उपग्रह: गोले पर कहीं|One satellite: somewhere on a sphere', 'l s'), T(440, 158, 'दो: वृत्त पर|Two: on a circle', 'l s'), T(440, 186, 'तीन: दो बिंदुओं में एक|Three: one of two points', 'l s'), T(440, 214, 'चौथा: घड़ी की ग़लती सुधारे|Fourth: corrects the clock', 'l s'), T(440, 256, 'दूरी = प्रकाश की गति × समय|Distance = speed of light × time', 'l b s')],
  'काग़ज़ पर वृत्त बनाए हैं; अंतरिक्ष में ये गोले हैं।|Circles are drawn on paper; in space they are spheres.');

/* 14. लॉरेंज़ और विषमता */
var skew = G('धनात्मक विषमता: औसत क्यों भटकाता है|Positive skew: why the average misleads', 620, 330, [
  axes(70, 270, 580, 30, 'आय|Income', 'लोगों की संख्या|Number of people'), p('M76 268C120 266 130 60 180 60C240 60 250 220 360 250C440 264 520 268 570 268Z', 'fl lt c1'),
  dash(180, 60, 180, 270), dash(226, 110, 226, 270), dash(280, 210, 280, 270), T(180, 48, 'बहुलक|Mode', 'b s'), T(236, 106, 'माध्यिका|Median', 'l b s'), T(290, 206, 'माध्य|Mean', 'l b s'), T(440, 150, 'कुछ बहुत धनी लोग माध्य को दाएँ खींचते हैं|A few very rich people pull the mean to the right', 's'), a(440, 160, 480, 250)],
  'ऐसे वितरण में माध्यिका आम आदमी की दशा अधिक सही बताती है।|In such a distribution the median tells the state of the common person better.');

/* 15. प्रतिचयन */
var samp = G('एक गाँव, चार नमूने|One village, four samples', 700, 270, [
  map([[24, 'सरल यादृच्छिक|Simple random', 'कहीं से भी|From anywhere'], [196, 'क्रमबद्ध|Systematic', 'हर चौथा|Every fourth'], [368, 'स्तरित|Stratified', 'हर पट्टी से|From each belt'], [540, 'गुच्छ|Cluster', 'दो पूरे टोले|Two whole hamlets']], function(q, k){ var s = r(q[0], 30, 140, 150, 'fl lt c0', 4) + (k === 2 ? r(q[0], 30, 140, 50, 'fl lt c3') + r(q[0], 80, 140, 50, 'fl lt c4') + r(q[0], 130, 140, 50, 'fl lt c1') : ''), i, j, n = 0;
    for (j = 0; j < 6; j++) for (i = 0; i < 6; i++, n++){ var on = k === 0 ? [2, 9, 10, 15, 23, 28, 30, 35].indexOf(n) >= 0 : k === 1 ? n % 4 === 1 : k === 2 ? [1, 4, 8, 13, 16, 23, 25, 28, 33].indexOf(n) >= 0 : (i < 2 && j < 2) || (i > 3 && j > 2 && j < 5); s += c(q[0] + 20 + i * 20, 43 + j * 25, on ? 7 : 3.5, on ? 'fl c8' : 'fl c0'); }
    return s + T(q[0] + 70, 204, q[1], 'b s') + T(q[0] + 70, 226, q[2], 's'); })],
  'लाल गोले चुने गए घर हैं।|Red circles are the houses chosen.');
var chi = G('काई-वर्ग: निर्णय कैसे होता है|Chi-square: how the decision is made', 620, 300, [
  axes(70, 240, 580, 30, 'χ² का मान|Value of χ²', 'संभावना|Probability'), p('M70 60C120 130 180 196 300 222C400 236 500 239 570 240H70Z', 'fl lt c1'), p('M330 226C400 236 500 239 570 240H330Z', 'fl c8'), dash(330, 80, 330, 240), T(330, 68, 'सारणी मान 5.99|Table value 5.99', 'b s'), T(200, 130, 'H₀ मान्य|H₀ accepted', 'l s'), T(400, 130, 'H₀ अस्वीकार|H₀ rejected', 'l b s'), a(500, 160, 500, 232), T(500, 152, 'हमारा मान 10|Our value 10', 's')],
  'स्वतंत्रता कोटि 2, सार्थकता 5%। 10 लाल क्षेत्र में है, इसलिए बसाव संयोग नहीं।|Degrees of freedom 2, significance 5%. 10 is in the red area, so the settlement is not by chance.');

/* 16. काल श्रेणी */
var Y = [10, 14, 12, 16, 14, 18, 16], M = [12, 14, 14, 16, 16];
var ts = G('उपज और तीन वर्षीय चल माध्य|Yield and the three-year moving average', 640, 330, [
  axes(80, 270, 600, 30, 'वर्ष|Year', 'उपज (क्विंटल)|Yield (quintals)'), line(Y.map(function(v, i){ return [120 + i * 70, 270 - (v - 6) * 17]; }), 'm1'), line(M.map(function(v, i){ return [190 + i * 70, 270 - (v - 6) * 17]; }), 'm8', 1),
  Y.map(function(v, i){ return c(120 + i * 70, 270 - (v - 6) * 17, 5, 'fl c1') + X(120 + i * 70, 270 - (v - 6) * 17 + (i % 2 ? -12 : 22), String(v), 's') + X(120 + i * 70, 288, String(i + 1), 's'); }).join(''),
  T(96, 44, 'पूरी रेखा: वास्तविक उपज|Full line: actual yield', 'l b s'), T(96, 66, 'टूटी रेखा: चल माध्य|Broken line: moving average', 'l b s')],
  'टूटी रेखा में उतार-चढ़ाव घुल गया और बढ़त साफ़ दिखी; पर पहला और अंतिम वर्ष छूट गया।|In the broken line the ups and downs have dissolved and the rise is clear; but the first and last years are lost.');

/* 17. समाश्रयण */
var px = function(v){ return 80 + v * 44; }, py = function(t){ return 280 - (t - 14) * 20; };
var reg = G('ऊँचाई और तापमान: समाश्रयण रेखा|Height and temperature: the regression line', 640, 350, [
  axes(80, 280, 590, 30, 'ऊँचाई (सौ मीटर)|Height (hundred metres)', 'तापमान °C|Temperature °C'), line([[px(1), py(25.25)], [px(11), py(16.75)]], 'm8', 0, 2.5),
  map([[2, 24], [4, 23], [6, 21], [8, 20], [10, 17]], function(q){ return c(px(q[0]), py(q[1]), 6, 'fl c1') + X(px(q[0]), 298, String(q[0]), 's'); }), dash(px(7), 280, px(7), py(20.15)), dash(80, py(20.15), px(7), py(20.15)), c(px(7), py(20.15), 5, 'fl c4'),
  T(400, 80, 'Y = 26.1 − 0.85X|Y = 26.1 − 0.85X', 'l b s'), T(400, 104, 'r = −0.98|r = −0.98', 'l s'), T(96, 184, 'X = 7 पर अनुमान 20.15|Estimate at X = 7: 20.15', 'l s')],
  'बिंदु रेखा से जितने पास, संबंध उतना पक्का। अंक केवल अभ्यास के लिए हैं।|The nearer the points to the line, the firmer the relation. The figures are for practice only.');

/* 18. संयुक्त सूचकांक */
var comp = G('तीन ज़िले, तीन सूचक, एक अंक|Three districts, three indicators, one score', 660, 320, [
  axes(70, 250, 620, 30, 'ज़िला|District', 'मान (0 से 1)|Value (0 to 1)'),
  map([[1, 1, .5, .83], [.33, .5, 1, .61], [0, 0, 0, 0]], function(R, i){ return map(R, function(v, j){ var x = 100 + i * 172 + j * 34; return r(x, 250 - v * 180 - 2, 28, v * 180 + 2, 'fl ' + ['c1', 'c5', 'c4', 'c8'][j], 2) + X(x + 14, 240 - v * 180, v === 1 || !v ? String(v) : v.toFixed(2), 's'); }); }), T(166, 268, 'अ|A', 'b s'), T(338, 268, 'ब|B', 'b s'), T(510, 268, 'स|C', 'b s'),
  map([['c1', 'साक्षरता|Literacy', 430, 60], ['c5', 'मृत्यु दर (उलटी)|Mortality (reversed)', 430, 84], ['c4', 'सड़क|Road', 430, 108], ['c8', 'संयुक्त अंक|Composite score', 430, 132]], function(q){ return r(q[2], q[3] - 10, 14, 14, 'fl ' + q[0], 2) + T(q[2] + 22, q[3] + 2, q[1], 'l s'); })],
  'ज़िला ब की सड़क सबसे अच्छी है, फिर भी कुल अंक अ का अधिक है। स का 0 केवल यह बताता है कि तीनों में वह सबसे पीछे है।|District B has the best roads, yet the total score of A is more. The 0 of C only tells that it is last of the three.');

/* 19. PCA और डेंड्रोग्राम */
var pca = G('प्रमुख घटक: बादल का सबसे लंबा रुख़|Principal component: the longest way of the cloud', 620, 320, [
  axes(70, 270, 420, 30, 'सूचक 1: बैंक|Indicator 1: banks', 'सूचक 2: सड़क|Indicator 2: roads'), map([[120, 230], [150, 214], [160, 236], [190, 190], [205, 204], [230, 176], [240, 158], [262, 170], [280, 140], [300, 150], [316, 112], [340, 120], [360, 90], [220, 206], [270, 128]], function(q){ return c(q[0], q[1], 5, 'fl c1'); }),
  a(96, 250, 396, 66), a(206, 130, 270, 230), T(410, 66, 'घटक 1: सबसे अधिक फैलाव|Component 1: greatest spread', 'l b s'), T(284, 236, 'घटक 2: समकोण पर, कम फैलाव|Component 2: at right angles, less spread', 'l s'), T(430, 130, 'दो सूचकों की जगह|In place of two indicators', 'l s'), T(430, 152, 'एक नया घटक काफ़ी|one new component is enough', 'l s')]);
var dend = G('वृक्ष आरेख (डेंड्रोग्राम)|Tree diagram (dendrogram)', 600, 300, [
  a(70, 240, 70, 30), V(44, 140, 'जुड़ने की दूरी|Distance at joining', 's'), map([110, 170, 240, 300, 400, 460], function(x, i){ return X(x, 262, 'ABCDEF'[i], 'b'); }),
  p('M110 240V204H170V240M240 240V190H300V240M400 240V216H460V240M140 204V140H270V190M205 140V60H430V216'), line([[90, 100], [500, 100]], 'm8', 1, 2), T(480, 90, 'यहाँ काटें: 2 समूह|Cut here: 2 groups', 'l s'), line([[90, 172], [500, 172]], 'm1', 1, 2), T(480, 162, 'यहाँ काटें: 3 समूह|Cut here: 3 groups', 'l s')],
  'जो ज़िले जितने नीचे जुड़ते हैं वे उतने ही मिलते-जुलते हैं। काटने की ऊँचाई शोधार्थी तय करता है।|The lower down districts join, the more alike they are. The researcher decides the height of the cut.');

/* 20. सरिता क्रम, बेसिन और बाढ़ */
function st(pts, o){ return line(pts, ['', 'm3', 'm1', 'm8'][o], 0, 1 + o * 1.6); }
var order = G('स्ट्रालर का सरिता क्रम|Strahler’s stream order', 620, 340, [
  p('M200 24Q330 10 380 90Q420 190 300 316Q140 270 90 160Q100 50 200 24Z', 'fl lt c0'),
  st([[130, 70], [170, 110]], 1), st([[190, 50], [170, 110]], 1), st([[110, 150], [160, 170]], 1), st([[130, 206], [160, 170]], 1), st([[170, 110], [230, 180]], 2), st([[160, 170], [230, 180]], 2), st([[250, 60], [290, 100]], 1), st([[330, 56], [290, 100]], 1), st([[290, 100], [300, 210]], 2), st([[370, 130], [296, 160]], 1), st([[230, 180], [300, 210]], 3), st([[300, 210], [300, 312]], 3),
  X(140, 98, '1', 's'), X(190, 84, '1', 's'), X(208, 140, '2', 'b s'), X(190, 188, '2', 'b s'), X(262, 90, '1', 's'), X(322, 84, '1', 's'), X(282, 130, '2', 'b s'), X(340, 158, '1', 's'), X(258, 212, '3', 'b s'), X(316, 270, '3', 'b s'),
  T(420, 90, '1 + 1 = 2|1 + 1 = 2', 'l b s'), T(420, 116, '2 + 2 = 3|2 + 2 = 3', 'l b s'), T(420, 142, '2 + 1 = 2|2 + 1 = 2', 'l b s'), T(420, 168, '3 + 2 = 3|3 + 2 = 3', 'l b s'), T(420, 210, 'रेखा जितनी मोटी,|The thicker the line,', 'l s'), T(420, 230, 'क्रम उतना बड़ा|the higher the order', 'l s')]);
var basin = G('बेसिन का आकार और बाढ़|Shape of the basin and the flood', 680, 320, [
  c(100, 90, 56, 'fl lt c8'), p('M100 40V146M60 70L100 100M140 70L100 100M52 104L100 124M148 104L100 124'), e(100, 236, 28, 66, 'fl lt c1'), p('M100 176V302M84 200L100 212M116 214L100 226M84 236L100 248M116 252L100 264'),
  T(172, 88, 'गोल: Rc ऊँचा|Round: high Rc', 'l s'), T(172, 238, 'लंबा: Rc 0.50|Long: Rc 0.50', 'l s'), axes(350, 270, 650, 30, 'वर्षा के बाद घंटे|Hours after rain', 'जल प्रवाह|Discharge'), line([[356, 262], [384, 250], [410, 120], [430, 60], [452, 120], [490, 216], [540, 254], [620, 262]], 'm8'), line([[356, 264], [410, 250], [470, 196], [530, 172], [580, 194], [636, 236]], 'm1'), T(446, 64, 'गोल: ऊँचा, जल्दी|Round: high, soon', 'l s'), T(550, 162, 'लंबा: नीचा, देर तक|Long: low, lasting', 's')],
  'वर्षा और क्षेत्रफल बराबर मानें; अंतर केवल आकृति से आया है।|Take rain and area as equal; the difference has come from shape alone.');

/* 21. उच्चतादर्शी वक्र, परिच्छेदिका */
var hyps = G('प्रतिशत उच्चतादर्शी वक्र|Percentage hypsometric curves', 620, 360, [
  axes(80, 290, 400, 30, 'सापेक्ष क्षेत्रफल (0 से 1)|Relative area (0 to 1)', 'सापेक्ष ऊँचाई (0 से 1)|Relative height (0 to 1)'), l(380, 290, 380, 40), l(80, 40, 380, 40),
  p('M80 40C240 44 350 90 380 290', 'k', 'fill:none;stroke-width:3;stroke:var(--m8)'), p('M80 40C120 160 320 170 380 290', 'k', 'fill:none;stroke-width:3;stroke:var(--m3)'), p('M80 40C90 230 200 270 380 290', 'k', 'fill:none;stroke-width:3;stroke:var(--m1)'),
  T(420, 90, 'लाल: युवा, समाकल 0.60 से अधिक|Red: young, integral above 0.60', 'l s'), T(420, 120, 'हरा: प्रौढ़, 0.35 से 0.60|Green: mature, 0.35 to 0.60', 'l s'), T(420, 150, 'नीला: वृद्ध, 0.35 से कम|Blue: old, below 0.35', 'l s'), T(420, 194, 'वक्र के नीचे का भाग =|The part below the curve =', 'l s'), T(420, 214, 'अभी बची हुई भूमि|land still left', 'l b s')],
  'समय के साथ नदी भूमि काटती है और वक्र नीचे झुकता जाता है।|With time rivers cut the land and the curve goes on bending down.');
var prof = G('समोच्च से परिच्छेदिका|From contours to a profile', 640, 350, [
  e(250, 90, 180, 64, 'fl lt c3'), e(240, 90, 130, 46, 'fl lt c4'), e(230, 90, 80, 29, 'fl lt c2'), e(222, 90, 36, 14, 'fl c2'), l(40, 90, 470, 90), T(30, 80, 'अ|A', 'b'), T(480, 80, 'ब|B', 'b'),
  a(40, 300, 480, 300), map([[100, 300], [200, 266], [300, 232], [400, 198]], function(q){ return X(484, q[1] + 4, String(q[0]), 'l s'); }),
  map([[70, 300], [110, 266], [150, 232], [186, 198], [258, 198], [310, 232], [370, 266], [430, 300]], function(q){ return dash(q[0], 90, q[0], q[1]) + c(q[0], q[1], 4, 'fl c8'); }), line([[70, 300], [110, 266], [150, 232], [186, 198], [222, 184], [258, 198], [310, 232], [370, 266], [430, 300]], 'm8'),
  T(516, 250, 'मीटर|metres', 'l s'), T(120, 336, 'पास समोच्च: खड़ी ढाल|Close contours: steep slope', 's'), T(390, 336, 'दूर समोच्च: हल्की ढाल|Far contours: gentle slope', 's')]);

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[8] = [];
F[0] = [data]; F[1] = [scale]; F[2] = [prop]; F[3] = [charts]; F[4] = [rv]; F[5] = [overlay]; F[6] = [dsm, d8]; F[7] = [geoid, utm]; F[8] = [sdss]; F[9] = [sig, overlapF]; F[10] = [oblique];
F[11] = [dip]; F[12] = [gps]; F[13] = [skew]; F[14] = [samp, chi]; F[15] = [ts]; F[16] = [reg]; F[17] = [comp]; F[18] = [pca, dend]; F[19] = [order, basin]; F[20] = [hyps, prof];
})(window.BHUGOL = window.BHUGOL || {});
