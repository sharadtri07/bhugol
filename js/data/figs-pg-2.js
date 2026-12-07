/* भूगोल अध्ययन — BA सेमेस्टर I, भौतिक भूगोल (pg): टॉपिक-वार चित्र, भाग 2 (टॉपिक 8–18)।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, ac = K.ac, v = K.v;
var P = B.FIGS.pg;
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }

/* 8. नदी स्थलरूप */
(function(){
  var A = F('नदी की तीन अवस्थाएँ: अनुदैर्ध्य परिच्छेदिका|Three stages of a river: long profile', 720, 300, [
    r(600, 246, 120, 54, 'wt'),
    p('M30 50Q160 200 380 236L600 246L600 300L30 300Z', 'fl lt c4'),
    p('M30 50Q160 200 380 236L600 246', 'sk c1'),
    p('M600 246L628 249L650 256L656 266L640 276L600 282Z', 'fl c4'), p('M600 252L650 259M600 263L654 266M600 273L640 276', 'sk c1', 'stroke-width:1.5'),
    l(220, 14, 220, 300, 't d'), l(450, 14, 450, 300, 't d'),
    t(120, 30, 's1', 'b'), t(335, 30, 's2', 'b'), t(560, 30, 's3', 'b'),
    t(120, 262, 'f1', 's'), t(120, 282, 'f2', 's'),
    t(335, 268, 'f3', 's'), t(335, 288, 'f4', 's'),
    t(525, 274, 'f5', 's'), t(525, 292, 'f6', 's'),
    t(680, 240, 'se', 's'), t(640, 290, 'dl', 's')
  ], {s1:'ऊपरी (युवा) अवस्था|Upper (youth) course', s2:'मध्य (प्रौढ़) अवस्था|Middle (mature) course', s3:'निचली (वृद्ध) अवस्था|Lower (old) course',
    f1:'V-आकार घाटी, गॉर्ज,|V-shaped valley, gorge,', f2:'जलप्रपात, जलगर्तिका|waterfall, pothole',
    f3:'विसर्प, गोखुर झील,|Meanders, oxbow lake,', f4:'बाढ़ मैदान|floodplain',
    f5:'प्राकृतिक तटबंध,|Levees,', f6:'वितरिकाएँ|distributaries', se:'सागर|Sea', dl:'डेल्टा|Delta'},
    'ऊपरी भाग में ढाल तीव्र है और नदी नीचे की ओर (ऊर्ध्व) अपरदन करती है; मध्य भाग में पार्श्व अपरदन बढ़ता है; निचले भाग में निक्षेपण प्रमुख है।|The upper course is steep and the river cuts downward (vertical erosion); lateral erosion grows in the middle course; deposition dominates the lower course.');
  var m = [['M10 120C45 120 45 60 85 60C125 60 125 120 160 120', 'm1'],
    ['M10 140C100 140 0 35 85 35C170 35 70 140 160 140', 'm2'],
    ['M10 140C130 140 -20 30 85 30C190 30 40 140 160 140', 'm3']];
  var d = [];
  m.forEach(function(q, i){ d.push(g(i * 185, 0, [p(q[0], 'sk c1', 'stroke-width:7'), t(85, 182, q[1], 's')])); });
  d.push(g(555, 0, [p('M10 140L160 140', 'sk c1', 'stroke-width:7'), p('M62 120C40 85 30 30 85 30C140 30 130 85 108 120', 'sk c1', 'stroke-width:7'),
    p('M56 128L114 128', 'sk c4', 'stroke-width:5'), t(85, 82, 'ox', 's'), t(85, 182, 'm4', 's')]));
  d.push(a(160, 90, 182, 90), a(345, 90, 367, 90), a(530, 90, 552, 90));
  var Bf = F('विसर्प से गोखुर झील का बनना (ऊपर से दृश्य)|From meander to oxbow lake (plan view)', 720, 195, d,
    {m1:'1. विसर्प|1. Meander', m2:'2. मोड़ बढ़ता है|2. Loop grows', m3:'3. ग्रीवा पतली|3. Neck narrows', m4:'4. ग्रीवा कटी|4. Neck cut', ox:'गोखुर झील|Oxbow lake'},
    'बाहरी किनारे पर अपरदन और भीतरी किनारे पर निक्षेपण से मोड़ बढ़ता जाता है। बाढ़ के समय नदी ग्रीवा को काटकर सीधी बहने लगती है और छूटा हुआ मोड़ गोखुर झील बन जाता है।|Erosion on the outer bank and deposition on the inner bank enlarge the loop. During a flood the river cuts through the neck, and the abandoned loop becomes an oxbow lake.');
  P[8] = [A, Bf];
})();

/* 9. शुष्क (पवन) स्थलरूप */
P[9] = [F('पवन द्वारा बने प्रमुख स्थलरूप|Main landforms made by wind', 740, 270, [
  l(20, 220, 230, 220),
  p('M98 220L106 150Q100 130 80 120L70 96Q80 70 125 68Q170 70 180 96L170 120Q150 130 144 150L152 220Z', 'fl c4'),
  a(20, 185, 85, 185), a(20, 205, 92, 205), t(50, 172, 'wd', 's'),
  t(125, 250, 'mr', 'b'),
  l(250, 220, 480, 220),
  p('M255 220Q300 218 320 170Q365 70 405 170Q425 218 475 220Z', 'fl c4'),
  t(365, 250, 'in', 'b'),
  p('M650 60Q560 70 560 140Q560 210 650 220Q595 190 595 140Q595 90 650 60Z', 'fl c4'),
  a(500, 140, 548, 140), t(522, 128, 'wd', 's'),
  t(605, 140, 'sf', 'l s'), t(600, 250, 'bc', 'b'), t(600, 266, 'pv', 's')
], {wd:'पवन|Wind', mr:'छत्रक शिला|Mushroom rock', in:'इन्सेलबर्ग|Inselberg', sf:'फिसलन ढाल|Slip face', bc:'बरखान|Barchan', pv:'(ऊपर से दृश्य)|(plan view)'},
  'छत्रक शिला का निचला भाग अधिक घिसता है क्योंकि रेत के कण भूमि के पास ही उड़ते हैं (अपघर्षण)। बरखान अर्धचंद्राकार टीला है जिसके सींग पवन की दिशा में होते हैं।|The base of a mushroom rock wears faster because sand grains fly close to the ground (abrasion). A barchan is a crescent dune whose horns point downwind.')];

/* 10. हिमनद स्थलरूप */
P[10] = [F('नदी घाटी और हिमनद घाटी|River valley and glacial valley', 700, 250, [
  p('M20 60L150 215L280 60L280 240L20 240Z', 'fl lt c4'), c(150, 210, 5, 'fl ns c1'),
  t(150, 34, 'vv', 'b'),
  p('M400 60L420 80Q430 215 530 215Q630 215 640 80L660 60L660 240L400 240Z', 'fl lt c4'),
  p('M432 150Q445 205 530 205Q615 205 628 150Z', 'fl lt c1'),
  t(530, 34, 'uv', 'b'), t(530, 185, 'ic', 's')
], {vv:'नदी घाटी: V-आकार|River valley: V-shaped', uv:'हिमनद घाटी: U-आकार|Glacial valley: U-shaped', ic:'हिमनद|Glacier'},
  'हिमनद घाटी के तल और दीवारों दोनों को घिसता है, इसलिए घाटी चौड़ी, गहरी और खड़ी दीवारों वाली (U-आकार) बनती है। सहायक घाटियाँ ऊँचाई पर रह जाती हैं: लटकती घाटियाँ।|A glacier grinds both the floor and the walls, so the valley becomes wide, deep and steep-sided (U-shaped). Tributary valleys are left high above it: hanging valleys.'),
  F('पर्वतीय हिमनद के स्थलरूप (पार्श्व दृश्य)|Landforms of a mountain glacier (side view)', 720, 290, [
  p('M20 60L60 36L90 70Q100 150 140 150Q170 150 176 128L200 140Q300 200 450 225L700 240L700 290L20 290Z', 'fl lt c4'),
  p('M176 126Q300 172 456 214L450 225Q300 200 200 140Z', 'fl c1'),
  e(138, 146, 26, 5, 'wt'),
  p('M452 226Q468 204 490 229Z', 'fl c2'),
  e(600, 238, 16, 3, 'wt'), c(530, 233, 2, 'dt'), c(555, 235, 2, 'dt'), c(640, 238, 2, 'dt'), c(670, 239, 2, 'dt'),
  t(60, 24, 'hn', 's'), t(138, 186, 'cq', 's'), t(320, 150, 'gl', 's'),
  l(470, 214, 492, 180, 't'), t(495, 176, 'mo', 'l s'), t(600, 270, 'op', 's'), t(600, 225, 'kt', 's')
], {hn:'हॉर्न (गिरिशृंग)|Horn', cq:'सर्क व टार्न झील|Cirque with tarn', gl:'घाटी हिमनद|Valley glacier', mo:'अंतस्थ हिमोढ़|Terminal moraine',
  op:'हिमनद-जलोढ़ मैदान|Outwash plain', kt:'केतली झील|Kettle lake'},
  'ऊपरी भाग में अपरदन (सर्क, अरेत, हॉर्न, U-घाटी) और निचले भाग में निक्षेपण (हिमोढ़, ड्रमलिन, एस्कर, जलोढ़ मैदान) होता है।|Erosion dominates the upper part (cirque, arête, horn, U-valley) and deposition the lower part (moraines, drumlins, eskers, outwash plain).')];

/* 11. सागरीय (तटीय) स्थलरूप */
P[11] = [F('तटीय अपरदन के स्थलरूप|Landforms of coastal erosion', 720, 260, [
  r(200, 170, 180, 90, 'wt'), l(200, 170, 380, 170, 't d'),
  p('M20 60L200 60L204 148Q194 160 206 172L210 192L380 216L380 260L20 260Z', 'fl lt c4'),
  l(204, 100, 255, 90, 't'), t(260, 94, 'cl', 'l s'),
  l(201, 160, 255, 136, 't'), t(260, 140, 'nt', 'l s'),
  t(280, 244, 'wp', 's'), t(376, 164, 'sl', 'r s'), t(110, 30, 'h1', 'b'),
  r(400, 170, 300, 90, 'wt'),
  p('M400 60L560 60L560 170L530 170Q520 120 492 120Q462 120 455 170L400 170Z', 'fl lt c4'),
  p('M600 92L640 92L646 170L594 170Z', 'fl lt c4'),
  t(492, 150, 'ar', 's'), t(620, 80, 'st', 's'), t(480, 48, 'hd', 's'), t(550, 30, 'h2', 'b')
], {cl:'समुद्री भृगु (क्लिफ़)|Sea cliff', nt:'तरंग-घर्षित खाँच|Wave-cut notch', wp:'तरंग-घर्षित चबूतरा|Wave-cut platform', sl:'समुद्र तल|Sea level',
  ar:'मेहराब|Arch', st:'स्तंभ (स्टैक)|Stack', hd:'शीर्षस्थल (हेडलैंड)|Headland', h1:'अनुप्रस्थ काट|Cross-section', h2:'सामने से दृश्य|Front view'},
  'तरंगें भृगु के आधार पर खाँच काटती हैं; ऊपरी भाग ढहता है और भृगु पीछे हटता है। शीर्षस्थल में गुफा → मेहराब → स्तंभ का क्रम बनता है।|Waves cut a notch at the base of the cliff; the overhang collapses and the cliff retreats. A headland passes through cave → arch → stack.'),
  F('तटीय निक्षेपण के स्थलरूप (ऊपर से दृश्य)|Landforms of coastal deposition (plan view)', 720, 230, [
  r(0, 0, 720, 230, 'wt'),
  p('M0 120L250 120Q300 200 375 200Q450 200 500 120L560 120Q610 165 720 175L720 230L0 230Z', 'fl lt c3'),
  p('M250 121L500 121', 'sk c4', 'stroke-width:7'),
  p('M560 121Q640 112 690 132', 'sk c4', 'stroke-width:7'),
  a(40, 92, 200, 92), t(120, 80, 'ld', 's'),
  t(375, 165, 'lg', 'b'), t(375, 108, 'br', 's'), t(640, 100, 'sp', 's'), t(120, 180, 'ln', 's'), t(120, 40, 'se', 's')
], {ld:'तटीय (तट-समांतर) प्रवाह|Longshore drift', lg:'लैगून|Lagoon', br:'रोधिका (बार)|Bar', sp:'स्पिट (भू-जिह्वा)|Spit', ln:'स्थल|Land', se:'समुद्र|Sea'},
  'तट के साथ बहती रेत खुले सागर में जिह्वा जैसी आकृति (स्पिट) बनाती है; खाड़ी के मुहाने पर रोधिका बनने से पीछे लैगून बन जाता है (जैसे चिल्का)।|Sand moved along the coast builds a tongue into open water (spit); a bar across a bay mouth encloses a lagoon behind it (e.g. Chilika).')];

/* 12. कार्स्ट स्थलरूप */
P[12] = [F('कार्स्ट स्थलरूप (अनुप्रस्थ काट)|Karst landforms (cross-section)', 720, 300, [
  p('M20 70L250 70Q268 70 280 112Q292 70 310 70L460 70Q482 70 500 100Q530 132 560 100Q578 70 600 70L700 70L700 290L20 290Z', 'fl lt c4'),
  l(20, 120, 250, 120, 't'), l(560, 140, 700, 140, 't'), l(20, 250, 700, 250, 't'), l(520, 200, 700, 200, 't'), l(20, 190, 240, 190, 't'),
  p('M30 69L118 69', 'sk c1'), r(115, 70, 9, 85, 'wt'),
  p('M276 112L290 112L302 156L290 158Z', 'wt'),
  e(380, 190, 120, 40, 'bx'),
  p('M315 157L320 180L325 157Z', 'fl c7'), p('M340 152L345 176L350 152Z', 'fl c7'), p('M365 151L370 170L375 151Z', 'fl c7'),
  p('M325 226L330 205L335 226Z', 'fl c7'), p('M355 229L360 210L365 229Z', 'fl c7'),
  p('M425 154L435 154L432 190L437 226L423 226L428 190Z', 'fl c7'),
  t(120, 55, 'sw', 's'), t(280, 55, 'sh', 's'), t(530, 55, 'uv', 's'),
  t(395, 196, 'cv', 'b'),
  l(318, 165, 245, 133, 't'), t(240, 137, 'stc', 'r s'),
  l(330, 215, 245, 241, 't'), t(240, 245, 'stg', 'r s'),
  l(434, 205, 520, 236, 't'), t(525, 240, 'pl', 'l s')
], {sw:'निगल छिद्र|Swallow hole', sh:'घोल रंध्र (डोलाइन)|Sinkhole (doline)', uv:'उवाला|Uvala', cv:'गुफा|Cave',
  stc:'आश्चुताश्म (स्टैलेक्टाइट)|Stalactite', stg:'निश्चुताश्म (स्टैलेग्माइट)|Stalagmite', pl:'स्तंभ|Pillar'},
  'चूना पत्थर कार्बन डाइऑक्साइड मिले वर्षा-जल में घुलता है। छत से टपकते जल से आश्चुताश्म नीचे लटकते हैं, फ़र्श पर निश्चुताश्म ऊपर उठते हैं और दोनों मिलकर स्तंभ बनाते हैं।|Limestone dissolves in rainwater carrying carbon dioxide. Dripping water builds stalactites hanging from the roof and stalagmites rising from the floor; when they meet they form a pillar.')];

/* 13. महासागरीय नितल का उच्चावच */
P[13] = [F('महासागरीय नितल की परिच्छेदिका (सांकेतिक)|Profile of the ocean floor (schematic)', 760, 285, [
  r(60, 40, 700, 205, 'wt'), l(60, 40, 760, 40, 't d'),
  p('M20 30L70 44L170 58L210 150L240 185L300 200L350 200L380 125L410 200L440 200L460 120L490 120L510 200L560 200Q600 120 620 95L630 110L640 95Q660 120 700 200L720 200L735 238L750 200L760 200L760 285L20 285Z', 'fl lt c4'),
  t(756, 34, 'sl', 'r s'), t(40, 20, 'ld', 's'),
  t(115, 255, 'sh', 's'), t(205, 274, 'sp', 's'), t(280, 255, 'ri', 's'), t(380, 274, 'sm', 's'),
  t(475, 255, 'gy', 's'), t(525, 274, 'ab', 's'), t(630, 255, 'mr', 's'), t(735, 274, 'tr', 's')
], {sl:'समुद्र तल|Sea level', ld:'स्थल|Land', sh:'महाद्वीपीय मग्नतट|Continental shelf', sp:'महाद्वीपीय ढाल|Continental slope', ri:'महाद्वीपीय उत्थान|Continental rise',
  sm:'समुद्री टीला|Seamount', gy:'गायोट|Guyot', ab:'वितलीय मैदान|Abyssal plain', mr:'मध्य-महासागरीय कटक|Mid-ocean ridge', tr:'गर्त|Trench'},
  'ऊर्ध्वाधर मापक बहुत बढ़ाया गया है। मग्नतट औसतन 200 मीटर गहराई तक है; वितलीय मैदान 3000–6000 मीटर पर; सबसे गहरा मेरियाना गर्त (लगभग 11 किमी) है। गायोट चपटे शीर्ष वाला समुद्री टीला है।|Vertical scale is greatly exaggerated. The shelf reaches about 200 m depth; abyssal plains lie at 3000–6000 m; the deepest point is the Mariana Trench (about 11 km). A guyot is a flat-topped seamount.')];

/* 14. महासागरीय लवणता: अक्षांशीय वितरण */
P[14] = [F('अक्षांश के अनुसार सतही लवणता|Surface salinity by latitude', 640, 290, [
  l(80, 250, 600, 250), l(80, 60, 80, 250),
  l(80, 220, 600, 220, 't d'), l(80, 190, 600, 190, 't d'), l(80, 160, 600, 160, 't d'), l(80, 130, 600, 130, 't d'), l(80, 100, 600, 100, 't d'),
  x(72, 225, '33', 'r s'), x(72, 195, '34', 'r s'), x(72, 165, '35', 'r s'), x(72, 135, '36', 'r s'), x(72, 105, '37', 'r s'),
  p('M100 220L140 205L180 166L220 136L260 133L300 168L340 160L380 152L420 133L460 142L500 166L540 184L580 190', 'sk c1'),
  t(100, 268, 'n60', 's'), t(220, 268, 'n30', 's'), t(340, 268, 'eq', 's'), t(460, 268, 's30', 's'), t(580, 268, 's60', 's'),
  t(250, 118, 'ev', 's'), t(430, 118, 'ev', 's'), t(340, 181, 'rn', 's'), t(150, 238, 'ic', 's'),
  t(340, 286, 'xl', 's'), v(30, 155, 'yl', 's')
], {n60:'60° उ|60° N', n30:'30° उ|30° N', eq:'0°', s30:'30° द|30° S', s60:'60° द|60° S',
  ev:'अधिक वाष्पीकरण|High evaporation', rn:'अधिक वर्षा|Heavy rain', ic:'हिम पिघलना|Melting ice', xl:'अक्षांश|Latitude', yl:'लवणता (‰)|Salinity (‰)'},
  'औसत लवणता लगभग 35‰ है। सर्वाधिक लवणता उपोष्ण कटिबंध (20°–30°) में है जहाँ आकाश साफ़ और वाष्पीकरण अधिक है; विषुवत रेखा पर वर्षा और ध्रुवों की ओर हिम पिघलने से लवणता घटती है।|Average salinity is about 35‰. It peaks in the subtropics (20°–30°) where skies are clear and evaporation is high; it falls at the equator because of heavy rain and towards the poles because of melting ice.')];

/* 15. महासागरीय जल का तापमान: ऊर्ध्वाधर वितरण */
P[15] = [F('गहराई के साथ महासागरीय तापमान|Ocean temperature with depth', 720, 330, [
  r(100, 40, 320, 12, 'fl lt ns c2'), r(100, 52, 320, 108, 'fl lt ns c4'), r(100, 160, 320, 120, 'fl lt ns c1'),
  l(100, 40, 420, 40), l(100, 40, 100, 280), l(100, 280, 420, 280, 't'),
  x(92, 45, '0', 'r s'), x(92, 165, '1000', 'r s'), x(92, 205, '2000', 'r s'), x(92, 285, '4000', 'r s'),
  x(100, 298, '0', 's'), x(200, 298, '10', 's'), x(300, 298, '20', 's'), x(400, 298, '30', 's'),
  p('M370 40L370 52Q340 62 300 76Q240 96 200 112Q165 135 150 160Q135 185 130 200L120 280', 'sk c8'),
  p('M122 40L118 120L112 280', 'sk c7', 'stroke-dasharray:6 5'),
  t(318, 92, 'lo', 'l s'), t(126, 250, 'hi', 'l s'),
  t(430, 50, 'm1', 'l s'), t(430, 106, 'm2', 'l s'), t(430, 124, 'm3', 'l s'), t(430, 225, 'm4', 'l s'),
  t(260, 322, 'xl', 's'), v(30, 160, 'yl', 's')
], {lo:'निम्न अक्षांश|Low latitudes', hi:'उच्च अक्षांश|High latitudes',
  m1:'मिश्रित सतही परत|Mixed surface layer', m2:'ताप-प्रवणता परत|Thermocline', m3:'(तापमान तेज़ी से घटता है)|(temperature falls fast)', m4:'गहन ठंडी परत (2–4 °C)|Deep cold layer (2–4 °C)',
  xl:'तापमान (°C)|Temperature (°C)', yl:'गहराई (मीटर)|Depth (m)'},
  'गहराई का मापक 1000 मीटर के बाद संकुचित है। उच्च अक्षांशों में सतह भी ठंडी होती है, इसलिए वहाँ ताप-प्रवणता परत लगभग नहीं होती।|The depth axis is compressed below 1000 m. At high latitudes the surface is also cold, so there is hardly any thermocline.')];

/* 16. महासागरीय धाराएँ: अटलांटिक (सांकेतिक) */
P[16] = [F('अटलांटिक महासागर की प्रमुख धाराएँ (सांकेतिक)|Main currents of the Atlantic Ocean (schematic)', 720, 400, [
  r(0, 0, 720, 400, 'wt'),
  p('M0 0L170 0L150 60L120 110L90 150L120 190L170 220L190 260L160 320L120 380L110 400L0 400Z', 'fl lt c3'),
  p('M720 0L540 0L520 60L540 110L500 150L490 190L540 210L560 260L540 320L520 380L530 400L720 400Z', 'fl lt c3'),
  l(90, 200, 540, 200, 't d'), t(345, 195, 'eq', 's'),
  ac('M470 170L220 170', 'm8'), t(345, 160, 'nec', 's'),
  ac('M192 165Q170 120 200 75', 'm8'), t(212, 122, 'gs', 'l s'),
  ac('M212 60Q350 38 500 70', 'm8'), t(350, 34, 'nad', 's'),
  ac('M505 85Q490 130 480 160', 'm1'), t(470, 122, 'cn', 'r s'),
  ac('M210 8Q190 30 172 55', 'm1'), t(222, 20, 'lb', 'l s'),
  ac('M480 230L220 230', 'm8'), t(345, 250, 'sec', 's'),
  ac('M205 245Q218 300 200 335', 'm8'), t(222, 292, 'br', 'l s'),
  ac('M210 362Q350 382 500 357', 'm1'), t(350, 394, 'wwd', 's'),
  ac('M505 340Q522 290 497 245', 'm1'), t(490, 298, 'bg', 'r s'),
  t(60, 90, 'na', 'b'), t(70, 300, 'sa', 'b'), t(630, 60, 'eu', 'b'), t(630, 260, 'af', 'b'),
  p('M575 340L620 340', 'sk c8'), t(628, 345, 'wm', 'l s'), p('M575 365L620 365', 'sk c1'), t(628, 370, 'cd', 'l s')
], {eq:'विषुवत रेखा|Equator', nec:'उत्तरी विषुवतीय धारा|North Equatorial Current', gs:'गल्फ स्ट्रीम|Gulf Stream', nad:'उत्तरी अटलांटिक प्रवाह|North Atlantic Drift',
  cn:'कनारी|Canary', lb:'लैब्राडोर|Labrador', sec:'दक्षिणी विषुवतीय धारा|South Equatorial Current', br:'ब्राज़ील|Brazil', wwd:'पछुआ पवन प्रवाह|West Wind Drift',
  bg:'बेंगुएला|Benguela', na:'उ. अमेरिका|N. America', sa:'द. अमेरिका|S. America', eu:'यूरोप|Europe', af:'अफ़्रीका|Africa', wm:'गर्म धारा|Warm', cd:'ठंडी धारा|Cold'},
  'उत्तरी गोलार्ध में धाराओं का चक्र (गायर) घड़ी की सुई की दिशा में और दक्षिणी में विपरीत दिशा में घूमता है। महासागरों के पश्चिमी तट पर गर्म और पूर्वी तट पर ठंडी धाराएँ बहती हैं।|The current loop (gyre) turns clockwise in the northern hemisphere and anticlockwise in the southern. Warm currents flow along the western side of oceans, cold currents along the eastern side.')];

/* 17. ज्वार-भाटा */
P[17] = [F('दीर्घ ज्वार और लघु ज्वार|Spring tide and neap tide', 700, 270, [
  c(40, 110, 28, 'fl c4'), e(200, 110, 48, 30, 'wt'), c(200, 110, 22, 'fl c3'),
  c(300, 110, 9, 'fl c0'), c(130, 110, 9, 'fl c0'),
  l(68, 110, 290, 110, 't d'),
  t(40, 158, 'su', 's'), t(200, 158, 'ea', 's'), t(300, 90, 'fm', 's'), t(130, 90, 'nm', 's'),
  t(170, 222, 'sp', 'b'), t(170, 244, 'sp2', 's'),
  l(350, 14, 350, 255, 't d'),
  c(400, 110, 28, 'fl c4'), e(560, 110, 30, 46, 'wt'), c(560, 110, 22, 'fl c3'),
  c(560, 30, 9, 'fl c0'), c(560, 190, 9, 'fl c0'), l(428, 110, 538, 110, 't d'), l(560, 39, 560, 181, 't d'),
  t(400, 158, 'su', 's'), t(596, 115, 'ea', 'l s'), t(575, 34, 'q1', 'l s'), t(575, 194, 'q2', 'l s'),
  t(525, 222, 'np', 'b'), t(525, 244, 'np2', 's')
], {su:'सूर्य|Sun', ea:'पृथ्वी|Earth', fm:'पूर्णिमा|Full moon', nm:'अमावस्या|New moon', q1:'शुक्ल अष्टमी|First quarter', q2:'कृष्ण अष्टमी|Last quarter',
  sp:'दीर्घ (वृहत्) ज्वार|Spring tide', sp2:'तीनों एक सीध में: ऊँचा ज्वार|All three in line: high tide',
  np:'लघु ज्वार|Neap tide', np2:'सूर्य-चंद्र समकोण पर: नीचा ज्वार|Sun and Moon at right angles: low tide'},
  'नीला घेरा जल का उभार है। अमावस्या और पूर्णिमा पर सूर्य और चंद्रमा का आकर्षण मिल जाता है; अष्टमी पर वे एक-दूसरे को आंशिक रूप से काट देते हैं। हर स्थान पर लगभग 12 घंटे 26 मिनट में ज्वार दोहराता है।|The blue outline is the water bulge. At new and full moon the pulls of the Sun and Moon add up; at the quarters they partly cancel. At any place high tide repeats about every 12 hours 26 minutes.')];

/* 18. प्रवाल भित्तियाँ */
P[18] = [F('प्रवाल भित्तियों के तीन प्रकार|Three types of coral reef', 720, 240, [
  r(10, 80, 225, 110, 'wt'),
  p('M10 190L10 50Q50 40 80 80L120 125L235 190Z', 'fl lt c4'),
  p('M83 80L130 80L138 92L130 132L118 122Z', 'fl c5'),
  t(122, 215, 'fr', 'b'),
  r(245, 80, 230, 110, 'wt'),
  p('M245 190L245 55Q270 45 295 80L340 110L420 150L475 190Z', 'fl lt c4'),
  p('M378 80L410 80L418 96L408 146L372 127Z', 'fl c5'),
  t(357, 96, 'lg', 's'), t(360, 215, 'ba', 'b'),
  r(485, 80, 230, 110, 'wt'),
  p('M485 190L485 165Q600 125 715 165L715 190Z', 'fl lt c4'),
  p('M518 80L548 80L555 95L548 143L515 150L510 95Z', 'fl c5'), p('M652 80L682 80L690 95L688 150L655 143L646 95Z', 'fl c5'),
  t(600, 104, 'lg', 's'), t(600, 215, 'at', 'b'),
  t(122, 30, 'fr2', 's'), t(360, 30, 'ba2', 's'), t(600, 30, 'at2', 's')
], {fr:'तटीय (झालरदार) भित्ति|Fringing reef', ba:'अवरोधक भित्ति|Barrier reef', at:'एटॉल (वलयाकार)|Atoll', lg:'लैगून|Lagoon',
  fr2:'तट से सटी|Attached to the shore', ba2:'तट से दूर, बीच में लैगून|Offshore, lagoon behind', at2:'वृत्ताकार, द्वीप नहीं|A ring, no island'},
  'प्रवाल गर्म (20 °C से अधिक), स्वच्छ, खारे और उथले (लगभग 60 मीटर से कम गहरे) जल में बढ़ते हैं। डार्विन के अवतलन सिद्धांत के अनुसार द्वीप के धीरे-धीरे डूबने से तटीय भित्ति → अवरोधक भित्ति → एटॉल बनता है।|Corals grow in warm (above 20 °C), clear, salty and shallow (under about 60 m) water. In Darwin’s subsidence theory a slowly sinking island turns a fringing reef into a barrier reef and then an atoll.')];
})(window.BHUGOL = window.BHUGOL || {});
