/* भूगोल अध्ययन — MA सेमेस्टर III, नदी भू-आकृति विज्ञान (flu): टॉपिक-वार चित्र।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v, puff = K.puff;
var R = B.FIGS.flu = B.FIGS.flu || [];
var CL = 'fl ns c0';
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }
function pts(list){ return list.map(function(q, i){ return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); }

/* 1. जल चक्र */
R[1] = [F('जल चक्र|The hydrological cycle', 720, 320, [
  r(470, 230, 250, 90, 'wt'),
  p('M0 230L100 150L200 110L300 170L470 230L470 320L0 320Z', 'fl lt c3'),
  p('M205 116Q240 160 300 172Q380 196 468 228', 'sk c1', 'stroke-width:2.5'),
  c(650, 40, 22, 'fl c4'),
  puff(200, 62, 1.4, CL), puff(520, 92, 1.2, CL),
  l(180, 86, 175, 112, 't'), l(196, 86, 191, 112, 't'), l(212, 86, 207, 112, 't'), l(228, 86, 223, 112, 't'),
  l(90, 158, 90, 140), c(90, 133, 10, 'fl c6'),
  a(590, 226, 560, 122), a(470, 80, 280, 70), a(98, 124, 130, 92), a(320, 186, 440, 222), a(240, 168, 240, 240), a(270, 284, 465, 290),
  t(592, 172, 'ev', 'l s'), t(375, 58, 'cd', 's'), t(170, 108, 'pr', 'r s'), t(66, 104, 'tp', 's'),
  t(390, 192, 'ro', 's'), t(248, 222, 'in', 'l s'), t(360, 306, 'gw', 's'), t(600, 282, 'oc', 's')
], {ev:'वाष्पीकरण|Evaporation', cd:'संघनन व बादलों का संचलन|Condensation and cloud movement', pr:'वर्षण|Precipitation',
  tp:'वाष्पोत्सर्जन|Transpiration', ro:'सतही अपवाह|Surface runoff', in:'अंतःस्यंदन|Infiltration', gw:'भूजल प्रवाह|Groundwater flow', oc:'महासागर|Ocean'},
  'नदियाँ जल चक्र का स्थलीय निकास हैं: वर्षा का जो भाग वाष्पित या भूमि में अवशोषित नहीं होता, वह सतही और उप-सतही अपवाह बनकर नदियों से समुद्र तक लौटता है।|Rivers are the land outlet of the cycle: the part of rainfall that is not evaporated or absorbed returns to the sea through rivers as surface and subsurface runoff.')];

/* 2. अपवाह का विकास: धारा क्रम और हॉर्टन की अपरदन-मुक्त पट्टी */
(function(){
  function s(d, w){ return p(d, 'sk c1', 'stroke-width:' + w); }
  var Fa = F('अपवाह बेसिन और धारा क्रम (स्ट्रालर विधि)|Drainage basin and stream order (Strahler method)', 720, 320, [
    p('M360 300L240 262L160 150L170 32L300 14L440 18L570 40L560 150L470 250Z', 't d'),
    s('M190 42L250 110M290 30L250 110M430 36L470 120M540 52L470 120M262 232L360 230M500 184L418 158', 2),
    s('M250 110L360 180M470 120L360 180', 4.5), s('M360 180L360 298', 7.5),
    x(208, 76, '1', 's'), x(282, 66, '1', 's'), x(440, 74, '1', 's'), x(518, 82, '1', 's'), x(300, 224, '1', 's'), x(474, 160, '1', 's'),
    x(292, 136, '2', 'b'), x(426, 142, '2', 'b'), x(374, 250, '3', 'b'),
    c(360, 300, 5, 'fl ns c8'), t(380, 304, 'ou', 'l s'),
    p('M600 60L640 60', 'sk c1', 'stroke-width:2'), t(650, 65, 'o1', 'l s'), p('M600 90L640 90', 'sk c1', 'stroke-width:4.5'), t(650, 95, 'o2', 'l s'),
    p('M600 120L640 120', 'sk c1', 'stroke-width:7.5'), t(650, 125, 'o3', 'l s'), p('M600 150L640 150', 't d'), t(650, 155, 'wd', 'l s')
  ], {ou:'निकास|Outlet', o1:'क्रम 1|Order 1', o2:'क्रम 2|Order 2', o3:'क्रम 3|Order 3', wd:'जल-विभाजक|Divide'},
    'दो समान क्रम की धाराएँ मिलने पर क्रम एक बढ़ता है (1 + 1 = 2); छोटे क्रम की धारा मिलने से क्रम नहीं बदलता। हॉर्टन के नियम: क्रम बढ़ने पर धाराओं की संख्या ज्यामितीय रूप से घटती और औसत लंबाई बढ़ती है।|When two streams of the same order join, the order rises by one (1 + 1 = 2); a lower-order tributary does not change it. Horton’s laws: as order rises, stream numbers fall and mean lengths grow geometrically.');
  function Y(x0){ return x0 <= 200 ? 60 + 0.11 * (x0 - 20) : 80 + 160 * Math.pow((x0 - 200) / 480, 1.6); }
  var prof = [], q;
  for (q = 20; q <= 680; q += 10) prof.push([q, Y(q)]);
  var d = [p(pts(prof) + 'L680 280L20 280Z', 'fl lt c4'), p(pts(prof), 'k')];
  for (q = 230; q < 660; q += 36){ var dd = 3 + 12 * (q - 200) / 480, y0 = Y(q), y1 = Y(q + 12); d.push(p('M' + q + ' ' + y0.toFixed(1) + 'L' + (q + 6) + ' ' + ((y0 + y1) / 2 + dd).toFixed(1) + 'L' + (q + 12) + ' ' + y1.toFixed(1), 'sk c1', 'stroke-width:2')); }
  d.push(p('M20 40L20 32L200 32L200 40', 'k'), t(110, 24, 'xc', 's'), t(30, 104, 'dv', 'l s'), t(430, 112, 'rl', 's'), c(680, 240, 6, 'fl ns c1'), t(676, 262, 'st', 'r s'));
  var Fb = F('हॉर्टन: अपरदन-मुक्त पट्टी और रिलों का बनना|Horton: the belt of no erosion and the start of rills', 700, 280, d, {
    xc:'अपरदन-मुक्त पट्टी (क्रांतिक दूरी Xc)|Belt of no erosion (critical distance Xc)', dv:'जल-विभाजक|Divide', rl:'रिल और नालियाँ|Rills and gullies', st:'नदी|Stream'},
    'जल-विभाजक के पास बहते जल की परत पतली होती है और उसमें मिट्टी काटने की शक्ति नहीं होती। क्रांतिक दूरी के बाद जल की गहराई और वेग बढ़ने से रिल बनते हैं, जो आगे नालियों और धाराओं में बदलते हैं।|Near the divide the sheet of flowing water is thin and cannot cut the soil. Beyond the critical distance, greater depth and velocity start rills, which grow into gullies and streams.');
  R[2] = [Fa, Fb];
})();

/* 3. वाहिका परिवर्तन */
(function(){
  var pan = [
    [p('M10 90C40 30 80 30 105 90C130 150 170 150 200 90', 'sk c0', 'stroke-dasharray:7 5'), p('M10 96C50 18 95 18 122 98C149 178 192 170 212 110', 'sk c1', 'stroke-width:6'), a(72, 40, 82, 26), a(146, 140, 158, 156), 'c1'],
    [p('M20 130C130 130 -20 30 115 30C250 30 100 130 210 130', 'sk c0', 'stroke-dasharray:7 5'), p('M20 130L210 130', 'sk c1', 'stroke-width:6'), '', 'c2'],
    [p('M20 60Q120 60 210 100', 'sk c0', 'stroke-dasharray:7 5'), p('M20 60Q60 60 90 64Q130 118 210 152', 'sk c1', 'stroke-width:6'), c(90, 64, 5, 'fl ns c8'), 'c3']];
  var d = pan.map(function(q, i){ return g(i * 240, 0, [q[0], q[1], q[2], t(115, 186, q[3], 'b')]); });
  d.push(p('M520 200L560 200', 'sk c0', 'stroke-dasharray:7 5'), t(566, 205, 'old', 'l s'), p('M520 222L560 222', 'sk c1', 'stroke-width:6'), t(566, 227, 'new', 'l s'));
  d.push(t(115, 205, 's1', 's'), t(355, 205, 's2', 's'));
  R[3] = [F('वाहिका परिवर्तन के तीन रूप (ऊपर से दृश्य)|Three forms of channel change (plan view)', 720, 235, d, {
    c1:'पार्श्व खिसकाव|Lateral migration', c2:'ग्रीवा कटाव (कटऑफ़)|Neck cutoff', c3:'मार्ग परिवर्तन (अवल्शन)|Avulsion',
    s1:'विसर्प नीचे और बाहर खिसकते हैं|Bends move down and out', s2:'मोड़ छूटकर गोखुर झील|Loop left as an oxbow lake', old:'पुराना मार्ग|Old course', new:'नया मार्ग|New course'},
    'लाल बिंदु वह स्थान है जहाँ बाढ़ में तटबंध टूटकर नदी नया मार्ग पकड़ती है। कोसी नदी पिछले लगभग 200 वर्षों में 100 किमी से अधिक पश्चिम की ओर खिसकी है; ब्रह्मपुत्र का तल 1950 के असम भूकंप के बाद ऊपर उठ गया।|The red dot is where a levee breaks in a flood and the river takes a new course. The Kosi has shifted more than 100 km westward over about 200 years; the bed of the Brahmaputra rose after the 1950 Assam earthquake.')];
})();

/* 4. प्रवाह के प्रकार और वेग वितरण */
(function(){
  var d = [r(20, 40, 300, 120, 'wt'), r(380, 40, 300, 120, 'wt')];
  for (var y = 60; y <= 140; y += 20) d.push(a(40, y, 296, y));
  d.push(p('M396 64Q426 44 456 70T516 66T576 76T656 60', 'ar'), p('M396 104Q430 128 470 100T540 110T600 96T660 112', 'ar'), p('M396 142Q440 126 486 146T570 136T660 146', 'ar'),
    p('M452 86a10 10 0 1 1 14 4', 'ar'), p('M560 122a10 10 0 1 0 -14 4', 'ar'), p('M612 86a9 9 0 1 1 12 4', 'ar'),
    t(170, 182, 'lm', 'b'), t(170, 200, 'lm2', 's'), t(530, 182, 'tb', 'b'), t(530, 200, 'tb2', 's'));
  var Fa = F('स्तरीय और विक्षुब्ध प्रवाह|Laminar and turbulent flow', 700, 210, d, {
    lm:'स्तरीय (लेमिनार) प्रवाह|Laminar flow', lm2:'परतें समानांतर; बहुत मंद, उथला जल|Parallel layers; very slow, shallow water',
    tb:'विक्षुब्ध (टर्बुलेंट) प्रवाह|Turbulent flow', tb2:'भँवर और मिश्रण; लगभग सभी नदियाँ|Eddies and mixing; almost all rivers'},
    'रेनॉल्ड्स संख्या (Re) बताती है कि प्रवाह स्तरीय होगा या विक्षुब्ध। विक्षुब्धता ही महीन कणों को निलंबन में रखती है और तल को काटती है। फ़्रूड संख्या (Fr) 1 से कम हो तो प्रवाह शांत (उप-क्रांतिक) और अधिक हो तो तीव्र (अति-क्रांतिक) होता है।|The Reynolds number (Re) tells whether flow is laminar or turbulent. Turbulence keeps fine grains in suspension and scours the bed. A Froude number (Fr) below 1 means tranquil (subcritical) flow, above 1 rapid (supercritical) flow.');
  var H = 145, prof = [];
  function vel(h){ var s = 150 * Math.log(1 + h / 5) / Math.log(1 + H / 5); return h > 128 ? s * (1 - 0.03 * (h - 128) / 17) : s; }
  for (var h = 0; h <= H; h += 5) prof.push([450 + vel(h), 185 - h]);
  var d2 = [p('M40 40L360 40Q330 180 200 185Q70 180 40 40Z', 'wt'), p('M40 40L360 40Q330 180 200 185Q70 180 40 40', 'k'),
    p('M80 40Q200 172 320 40', 't'), p('M128 40Q200 124 272 40', 't'), e(200, 60, 40, 13, 't'), c(200, 58, 4, 'fl ns c8'),
    l(206, 58, 250, 96, 't'), t(254, 100, 'mx', 'l s'), t(200, 205, 'cs', 's'),
    l(450, 40, 450, 186), l(440, 186, 690, 186), l(440, 40, 690, 40, 't d'), p(pts(prof), 'sk c8')];
  [20, 50, 80, 110, 138].forEach(function(h){ d2.push(a(450, 185 - h, 450 + vel(h) - 3, 185 - h)); });
  d2.push(c(450 + vel(58), 127, 4, 'fl ns c3'), t(444, 131, 'av', 'r s'), t(690, 202, 'bd', 'r s'), t(690, 34, 'ws', 'r s'), t(570, 222, 'vl', 's'));
  var Fb = F('वाहिका में वेग का वितरण|Velocity distribution in a channel', 720, 232, d2, {
    mx:'अधिकतम वेग (सतह से कुछ नीचे)|Maximum velocity (just below the surface)', cs:'अनुप्रस्थ काट: समवेग रेखाएँ|Cross-section: isovels',
    av:'औसत वेग|Mean velocity', bd:'तल|Bed', ws:'जल सतह|Water surface', vl:'ऊर्ध्वाधर वेग परिच्छेदिका →|Vertical velocity profile →'},
    'तल और किनारों के घर्षण से वहाँ वेग सबसे कम है। औसत वेग सतह से लगभग 0.6 गहराई पर मिलता है, इसलिए धारा-मापी (करेंट मीटर) वहीं रखा जाता है।|Friction makes velocity lowest at the bed and banks. Mean velocity occurs at about 0.6 of the depth below the surface, which is where a current meter is placed.');
  R[4] = [Fa, Fb];
})();

/* 5. वाहिका बल */
(function(){
  function bed(x0){ return 90 + 0.2258 * (x0 - 40); }
  var d = [p('M40 30L660 170L660 230L40 90Z', 'wt'), p('M40 90L660 230L660 300L40 300Z', 'fl lt c4'), l(40, 90, 660, 230), l(40, 30, 660, 170, 't d'),
    p('M280 ' + bed(280).toFixed(1) + 'L380 ' + bed(380).toFixed(1) + 'L380 ' + (bed(380) - 60).toFixed(1) + 'L280 ' + (bed(280) - 60).toFixed(1) + 'Z', 'fl c1'),
    a(330, 126, 330, 218), a(330, 126, 408, 143.6), a(330, 157.5, 252, 140),
    l(40, 90, 170, 90, 't d'), p('M150 90A110 110 0 0 1 147 114', 't'), x(160, 108, 'θ', 's'),
    t(338, 206, 'w', 'l s'), t(412, 150, 'ws', 'l s'), t(246, 158, 'fr', 'r s'),
    t(350, 262, 'fm', 'b'), t(350, 284, 'fm2', 's')];
  R[5] = [F('बहते जल पर लगने वाले बल|Forces on flowing water', 700, 300, d, {
    w:'W (भार)|W (weight)', ws:'W sinθ: चालक बल|W sinθ: driving force', fr:'तल का घर्षण: प्रतिरोधी बल|Bed friction: resisting force',
    fm:'तल अपरूपण प्रतिबल τ₀ = ρ g R S|Bed shear stress τ₀ = ρ g R S', fm2:'ρ = जल घनत्व, g = गुरुत्व, R = जलीय त्रिज्या, S = ढाल|ρ = water density, g = gravity, R = hydraulic radius, S = slope'},
    'नीला खंड जल का एक भाग है। गुरुत्व का ढाल के समानांतर घटक जल को आगे धकेलता है और तल का घर्षण रोकता है; स्थिर प्रवाह में दोनों बराबर होते हैं। गहराई या ढाल बढ़ने पर तल पर अपरूपण प्रतिबल बढ़ता है और नदी अधिक काटती है।|The blue block is a parcel of water. The downslope component of gravity pushes it and bed friction resists; in steady flow the two balance. Greater depth or slope raises the shear stress on the bed, so the river erodes more.')];
})();

/* 6. अवसाद भार */
(function(){
  var d = [r(20, 40, 680, 160, 'wt'), r(20, 200, 680, 60, 'fl lt c4'), a(30, 28, 170, 28), t(100, 18, 'fl', 's'),
    x(100, 104, 'Ca²⁺', 's'), x(150, 84, 'HCO₃⁻', 's'), x(92, 144, 'Na⁺', 's'), x(150, 128, 'SiO₂', 's'),
    t(120, 62, 'dl', 'b'), t(300, 62, 'sl', 'b'), t(560, 62, 'bl', 'b')];
  [[236, 92], [262, 130], [288, 104], [310, 160], [334, 82], [352, 138], [248, 168], [280, 78], [322, 116], [364, 98], [300, 140], [270, 154], [340, 170]].forEach(function(q){ d.push(c(q[0], q[1], 2.2, 'dt')); });
  d.push(p('M410 198Q428 150 446 198Q462 158 478 198', 'ar', 'stroke-dasharray:4 4'), c(410, 194, 5, 'fl c4'), c(478, 194, 5, 'fl c4'),
    c(560, 188, 11, 'fl c4'), p('M548 168A16 16 0 0 1 576 172', 'ar'),
    p('M630 200L640 183L668 181L675 200Z', 'fl c4'), a(632, 174, 672, 174),
    t(444, 140, 'sa', 's'), t(560, 156, 'ro', 's'), t(652, 162, 'tr', 's'));
  R[6] = [F('नदी भार के प्रकार|Types of river load', 720, 270, d, {
    fl:'प्रवाह|Flow', dl:'घुलित भार|Dissolved load', sl:'निलंबित भार|Suspended load', bl:'तल भार|Bed load',
    sa:'उच्छलन (साल्टेशन)|Saltation', ro:'लुढ़कना|Rolling', tr:'घसीटना (कर्षण)|Sliding (traction)'},
    'मैदानी नदियों में निलंबित भार सबसे अधिक होता है; तल भार प्रायः ठोस भार का 5–15% होता है, पर्वतीय नदियों में अधिक। घुलित भार चूना-पत्थर वाले आर्द्र प्रदेशों में अधिक होता है।|Suspended load is the largest in most plains rivers; bed load is usually 5–15% of the solid load, more in mountain rivers. Dissolved load is high in humid limestone areas.')];
})();

/* 7. सामर्थ्य, उत्थापन, क्रांतिक कर्षण बल: हजल्सट्रॉम वक्र और कण पर बल */
(function(){
  function X(dmm){ return 80 + (Math.log(dmm) / Math.LN10 + 3) * 90; }
  function Y(vc){ return 260 - (Math.log(vc) / Math.LN10 + 1) * 55; }
  function crv(list){ return pts(list.map(function(q){ return [X(q[0]), Y(q[1])]; })); }
  var ero = [[0.001, 150], [0.003, 95], [0.01, 60], [0.03, 38], [0.1, 25], [0.3, 20], [1, 25], [3, 45], [10, 90], [30, 160], [100, 300], [300, 520], [1000, 800]];
  var dep = [[0.015, 0.1], [0.05, 0.4], [0.1, 0.8], [0.3, 2.5], [1, 8], [3, 22], [10, 60], [30, 120], [100, 200], [300, 330], [1000, 600]];
  var d = [l(80, 40, 80, 260), l(80, 260, 620, 260)];
  [0.001, 0.01, 0.1, 1, 10, 100, 1000].forEach(function(q){ d.push(l(X(q), 260, X(q), 266), x(X(q), 280, String(q), 's')); });
  [[0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1000']].forEach(function(q){ d.push(l(74, Y(q[0]), 80, Y(q[0])), x(70, Y(q[0]) + 5, q[1], 'r s')); });
  d.push(p(crv(ero), 'sk c8'), p(crv(dep), 'sk c1'),
    t(220, 78, 'er', 'b'), t(215, 200, 'tp', 'b'), t(520, 196, 'dp', 'b'),
    t(X(0.0015), 298, 'g1', 's'), t(X(0.02), 298, 'g2', 's'), t(X(0.5), 298, 'g3', 's'), t(X(12), 298, 'g4', 's'), t(X(400), 298, 'g5', 's'),
    t(350, 318, 'xl', 's'), v(26, 150, 'yl', 's'), p('M410 226L444 226', 'sk c8'), t(450, 231, 'ec', 'l s'), p('M410 246L444 246', 'sk c1'), t(450, 251, 'sc', 'l s'));
  var Fa = F('हजल्सट्रॉम वक्र (1935)|The Hjulström curve (1935)', 640, 326, d, {
    er:'अपरदन|Erosion', tp:'परिवहन|Transport', dp:'निक्षेपण|Deposition',
    g1:'मृत्तिका|Clay', g2:'गाद|Silt', g3:'बालू|Sand', g4:'बजरी|Gravel', g5:'गोलाश्म|Boulders',
    xl:'कण का आकार (मिमी, लघुगणकीय)|Grain size (mm, log scale)', yl:'प्रवाह वेग (सेमी/से)|Flow velocity (cm/s)',
    ec:'क्रांतिक अपरदन वेग|Critical erosion velocity', sc:'निक्षेपण (निषदन) वेग|Settling velocity'},
    'मध्यम बालू (लगभग 0.2–0.5 मिमी) सबसे कम वेग पर उठ जाती है। महीन मृत्तिका के कण आपस में चिपके रहते हैं, इसलिए उन्हें उठाने के लिए अधिक वेग चाहिए, पर एक बार उठने पर वे बहुत धीमे प्रवाह में भी निलंबित रहते हैं।|Medium sand (about 0.2–0.5 mm) is lifted at the lowest velocity. Fine clay particles stick together, so they need a higher velocity to be lifted, but once lifted they stay suspended even in very slow flow.');
  var d2 = [];
  [[60, 110], [85, 95], [110, 75], [135, 50], [160, 26]].forEach(function(q){ d2.push(a(40, q[0], 40 + q[1], q[0])); });
  d2.push(t(95, 40, 'fp', 's'));
  for (var gx = 180; gx <= 480; gx += 30) if (gx !== 330) d2.push(c(gx, 200, 14, 'fl lt c4'));
  d2.push(l(160, 214, 500, 214), c(330, 178, 22, 'fl c4'),
    a(354, 178, 430, 178), a(330, 154, 330, 92), a(296, 186, 296, 240),
    t(436, 182, 'dr', 'l s'), t(338, 100, 'lf', 'l s'), t(288, 236, 'wt', 'r s'));
  var Fb = F('तल पर पड़े कण पर लगने वाले बल|Forces on a grain lying on the bed', 640, 250, d2, {
    fp:'वेग तल की ओर घटता है|Velocity falls towards the bed', dr:'कर्षण बल F_D|Drag force F_D', lf:'उत्थापन बल F_L|Lift force F_L', wt:'भार (जल में प्रभावी)|Weight (submerged)'},
    'कण के ऊपर वेग अधिक और दाब कम होता है, नीचे वेग कम और दाब अधिक (बर्नूली प्रभाव), इसलिए उत्थापन बल बनता है। जब कर्षण और उत्थापन मिलकर भार और घर्षण से अधिक हो जाते हैं (क्रांतिक कर्षण बल), कण हिलने लगता है। सामर्थ्य: वेग दोगुना होने पर लगभग चार गुना व्यास का कण हिल सकता है।|Above the grain velocity is higher and pressure lower than below it (the Bernoulli effect), which creates lift. When drag and lift together exceed weight and friction (the critical tractive force), the grain starts to move. Competence: doubling the velocity moves a grain about four times the diameter.');
  R[7] = [Fa, Fb];
})();

/* 8. जलीय ज्यामिति */
R[8] = [F('जलीय ज्यामिति: एक स्थान पर (लियोपोल्ड व मैडॉक, 1953)|Hydraulic geometry at a station (Leopold and Maddock, 1953)', 700, 300, [
  l(80, 20, 80, 260), l(80, 260, 460, 260),
  p('M100 110L440 22', 'sk c3'), p('M100 190L440 74', 'sk c2'), p('M100 250L440 114', 'sk c1'),
  t(450, 27, 'w', 'l s'), t(450, 79, 'v', 'l s'), t(450, 119, 'd', 'l s'),
  t(270, 284, 'xl', 's'), v(40, 140, 'yl', 's'),
  t(470, 190, 'sm', 'l b'), t(470, 212, 'sm2', 'l s'), t(470, 234, 'sm3', 'l s')
], {w:'चौड़ाई w = aQ⁰·²⁶|Width w = aQ⁰·²⁶', v:'वेग v = kQ⁰·³⁴|Velocity v = kQ⁰·³⁴', d:'गहराई d = cQ⁰·⁴⁰|Depth d = cQ⁰·⁴⁰',
  xl:'विसर्जन Q (लघुगणकीय) →|Discharge Q (log) →', yl:'w, d, v (लघुगणकीय)|w, d, v (log)',
  sm:'b + f + m = 1|b + f + m = 1', sm2:'क्योंकि Q = w × d × v|because Q = w × d × v', sm3:'(0.26 + 0.40 + 0.34 = 1)|(0.26 + 0.40 + 0.34 = 1)'},
  'लघुगणकीय ग्राफ़ पर रेखा का ढाल ही घातांक है। एक स्थान पर विसर्जन बढ़ने से गहराई सबसे तेज़ और चौड़ाई सबसे धीमे बढ़ती है (खड़े किनारों के कारण)। अनुप्रवाह दिशा में यह क्रम बदल जाता है: चौड़ाई सबसे तेज़ (b ≈ 0.5), फिर गहराई (f ≈ 0.4), और वेग लगभग स्थिर (m ≈ 0.1)।|On log scales the slope of each line is the exponent. At a station, depth grows fastest and width slowest as discharge rises (because of steep banks). Downstream the order changes: width grows fastest (b ≈ 0.5), then depth (f ≈ 0.4), while velocity stays nearly constant (m ≈ 0.1).')];

/* 9. थालवेग, कुंड और रिफ़ल */
(function(){
  var up = [], lo = [], th = [], xx;
  function cy(x0){ return 130 + 70 * Math.sin(2 * Math.PI * (x0 - 20) / 300); }
  for (xx = 20; xx <= 680; xx += 6){ var y0 = cy(xx); up.push([xx, y0 - 20]); lo.push([xx, y0 + 20]); th.push([xx, y0 + 13 * Math.sin(2 * Math.PI * (xx - 20) / 300)]); }
  var d = [p(pts(up) + lo.slice().reverse().map(function(q){ return 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + 'Z', 'wt'),
    p(pts(up), 'k'), p(pts(lo), 'k'), p(pts(th), 'sk c8', 'stroke-dasharray:7 5;stroke-width:2.5')];
  [95, 245, 395, 545].forEach(function(px){ var s = Math.sin(2 * Math.PI * (px - 20) / 300); d.push(x(px, cy(px) + 13 * s - 26 * s + 5, 'P', 'b')); });
  [170, 320, 470, 620].forEach(function(px){ d.push(x(px + 18, cy(px) - 28, 'R', 'b')); });
  d.push(t(350, 252, 'lg', 's'));
  var Fa = F('विसर्पी नदी में थालवेग (ऊपर से दृश्य)|The thalweg in a meandering river (plan view)', 700, 262, d, {
    lg:'लाल रेखा = थालवेग;  P = कुंड (पूल);  R = उथला भाग (रिफ़ल)|Red line = thalweg;  P = pool;  R = riffle'},
    'थालवेग मोड़ों पर बाहरी (अवतल) किनारे के पास रहता है, जहाँ गहरे कुंड बनते हैं, और दो मोड़ों के बीच दूसरी ओर पार करता है, जहाँ उथला रिफ़ल बनता है। लगातार रिफ़ल प्रायः 5–7 वाहिका-चौड़ाई की दूरी पर मिलते हैं।|At bends the thalweg hugs the outer (concave) bank, where deep pools form, and crosses over between bends, where a shallow riffle forms. Successive riffles are usually 5–7 channel widths apart.');
  var bed = [], ws = [];
  for (xx = 20; xx <= 680; xx += 5){ var base = 70 + 0.09 * (xx - 20); bed.push([xx, base + 40 + 12 * Math.sin(2 * Math.PI * (xx - 20) / 130)]); ws.push([xx, base]); }
  var d2 = [p(pts(ws) + bed.slice().reverse().map(function(q){ return 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + 'Z', 'wt'),
    p(pts(bed) + 'L680 215L20 215Z', 'fl lt c4'), p(pts(ws), 'k')];
  for (var k = 0; k < 5; k++){ var px = 20 + 130 * k + 97.5, pr = 20 + 130 * k + 32.5, b1 = 70 + 0.09 * (px - 20) + 52, b2 = 70 + 0.09 * (pr - 20) + 28;
    if (px < 680) d2.push(t(px, b1 + 22, 'pl', 's')); if (pr < 680) d2.push(t(pr, b2 + 22, 'rf', 's')); }
  d2.push(t(660, 54, 'wsl', 'r s'));
  var Fb = F('कुंड–रिफ़ल क्रम (अनुदैर्ध्य काट)|Pool–riffle sequence (long section)', 700, 215, d2, {pl:'कुंड|Pool', rf:'रिफ़ल|Riffle', wsl:'जल सतह|Water surface'},
    'नदी के तल में गहरे कुंड और उथले रिफ़ल बारी-बारी से आते हैं; पूरी नदी की परिच्छेदिका फिर भी ऊपर की ओर अवतल रहती है क्योंकि नीचे की ओर विसर्जन बढ़ता और कण का आकार घटता है।|Deep pools and shallow riffles alternate along the bed; the river’s whole profile still stays concave upward because discharge grows and grain size shrinks downstream.');
  R[9] = [Fa, Fb];
})();

/* 10. वाहिका प्रतिरूप */
(function(){
  var mea = [], yy;
  for (yy = 10; yy <= 170; yy += 4) mea.push([85 + 38 * Math.sin(2 * Math.PI * (yy - 10) / 80), yy]);
  var pans = [
    [p('M85 10L85 170', 'sk c1', 'stroke-width:12')],
    [p(pts(mea), 'sk c1', 'stroke-width:10')],
    [r(30, 10, 110, 160, 'wt'), e(62, 40, 14, 22, 'fl c4'), e(108, 58, 16, 26, 'fl c4'), e(78, 98, 18, 20, 'fl c4'), e(122, 118, 12, 20, 'fl c4'), e(58, 140, 16, 18, 'fl c4'), e(100, 156, 14, 12, 'fl c4')],
    [p('M85 10Q40 50 50 90Q60 130 85 170', 'sk c1', 'stroke-width:6'), p('M85 10Q130 50 120 90Q110 130 85 170', 'sk c1', 'stroke-width:6'), p('M50 90Q85 92 120 90', 'sk c1', 'stroke-width:4'),
      e(85, 55, 26, 30, 'fl c3'), e(85, 128, 24, 30, 'fl c3')]];
  var names = [['p1', 'q1'], ['p2', 'q2'], ['p3', 'q3'], ['p4', 'q4']];
  var d = pans.map(function(q, i){ return g(i * 175, 0, q.concat([t(85, 196, names[i][0], 'b'), t(85, 214, names[i][1], 's')])); });
  var Fa = F('वाहिका प्रतिरूप (ऊपर से दृश्य)|Channel patterns (plan view)', 700, 222, d, {
    p1:'सीधी|Straight', q1:'वक्रता 1.1 से कम|Sinuosity below 1.1', p2:'विसर्पी|Meandering', q2:'वक्रता 1.5 से अधिक|Sinuosity above 1.5',
    p3:'गुंफित (ब्रेडेड)|Braided', q3:'चौड़ी, उथली; अधिक भार|Wide, shallow; heavy load', p4:'शाखित (ऐनास्टोमोज़िंग)|Anastomosing', q4:'स्थिर, वनस्पति वाले द्वीप|Stable, vegetated islands'},
    'वक्रता = वाहिका की लंबाई ÷ घाटी की लंबाई। अधिक ढाल, अधिक तल भार और कमज़ोर किनारे गुंफित प्रतिरूप बनाते हैं (जैसे ब्रह्मपुत्र); मंद ढाल, महीन भार और मज़बूत किनारे विसर्प (जैसे गंगा का निचला भाग)।|Sinuosity = channel length ÷ valley length. Steep slope, heavy bed load and weak banks give a braided pattern (e.g. the Brahmaputra); gentle slope, fine load and strong banks give meanders (e.g. the lower Ganga).');
  var cl = [], xx;
  for (xx = 50; xx <= 650; xx += 5) cl.push([xx, 130 + 75 * Math.sin(2 * Math.PI * (xx - 50) / 400)]);
  var d2 = [p(pts(cl), 'sk c1', 'stroke-width:14'),
    l(36, 55, 350, 55, 't d'), l(36, 205, 150, 205, 't d'), p('M30 57L30 203', 'ar2'), v(20, 130, 'am', 's'),
    l(150, 212, 150, 240, 't'), l(550, 212, 550, 240, 't'), p('M152 232L548 232', 'ar2'), t(350, 226, 'wl', 's'),
    c(550, 151, 54, 't d'), l(550, 151, 550, 198, 't'), c(550, 151, 3, 'dt'), t(560, 140, 'rc', 'l s'),
    t(350, 30, 'wd', 's')];
  var Fb = F('विसर्प की ज्यामिति|Geometry of a meander', 700, 250, d2, {
    am:'आयाम A|Amplitude A', wl:'तरंगदैर्ध्य λ|Wavelength λ', rc:'वक्रता त्रिज्या Rc|Radius of curvature Rc', wd:'w = वाहिका की चौड़ाई|w = channel width'},
    'प्राकृतिक नदियों में लगभग: λ ≈ 10–14 w, Rc ≈ 2–3 w और λ ≈ 4.7 Rc (लियोपोल्ड व वोल्मन)। यानी बड़ी नदी के विसर्प भी उसी अनुपात में बड़े होते हैं।|In natural rivers roughly: λ ≈ 10–14 w, Rc ≈ 2–3 w and λ ≈ 4.7 Rc (Leopold and Wolman). So a big river has proportionally big meanders.');
  R[10] = [Fa, Fb];
})();

/* 11. साम्यावस्था परिच्छेदिका: बाँध का प्रभाव */
(function(){
  function bz(tt){ var u = 1 - tt; return [u * u * 30 + 2 * u * tt * 250 + tt * tt * 680, u * u * 60 + 2 * u * tt * 210 + tt * tt * 240]; }
  function old(x0){ var lo = 0, hi = 1; for (var i = 0; i < 40; i++){ var m = (lo + hi) / 2; if (bz(m)[0] < x0) lo = m; else hi = m; } return bz((lo + hi) / 2)[1]; }
  function bump(x0, a0, pk, b0, hgt){ if (x0 <= a0 || x0 >= b0) return 0; return x0 < pk ? hgt * (x0 - a0) / (pk - a0) : hgt * (b0 - x0) / (b0 - pk); }
  function nw(x0){ return old(x0) - bump(x0, 230, 330, 356, 20) + bump(x0, 366, 392, 540, 16); }
  var oldP = [], newP = [], xx, Ls = old(360) - 45;
  for (xx = 30; xx <= 680; xx += 5){ oldP.push([xx, old(xx)]); newP.push([xx, nw(xx)]); }
  var tail = 30; for (xx = 30; xx < 356; xx += 1) if (nw(xx) >= Ls){ tail = xx; break; }
  var wat = [[tail, Ls], [356, Ls]]; for (xx = 356; xx >= tail; xx -= 4) wat.push([xx, nw(xx)]);
  var dep = []; for (xx = 230; xx <= 356; xx += 4) dep.push([xx, nw(xx)]); for (xx = 356; xx >= 230; xx -= 4) dep.push([xx, old(xx)]);
  var ers = []; for (xx = 366; xx <= 540; xx += 4) ers.push([xx, old(xx)]); for (xx = 540; xx >= 366; xx -= 4) ers.push([xx, nw(xx)]);
  var d = [p(pts(newP) + 'L680 290L30 290Z', 'fl lt c4'), p(pts(wat) + 'Z', 'wt'), p(pts(dep) + 'Z', 'fl c2'), p(pts(ers) + 'Z', 'fl lt ns c8'),
    p(pts(newP), 'k'), p(pts(oldP), 't d'),
    r(356, Ls - 6, 10, old(360) - Ls + 12, 'fl c0'),
    t(361, Ls - 14, 'dm', 's'), l(290, Ls - 14, 300, Ls + 4, 't'), t(290, Ls - 18, 'rs', 'r s'),
    l(300, old(300) - 6, 210, 212, 't'), t(206, 216, 'ag', 'r s'),
    l(400, nw(400) + 2, 470, 262, 't'), t(474, 266, 'dg', 'l s'),
    p('M470 40L510 40', 't d'), t(518, 45, 'op', 'l s'), p('M470 64L510 64', 'k'), t(518, 69, 'np', 'l s')];
  R[11] = [F('साम्यावस्था परिच्छेदिका और बाँध का प्रभाव|The equilibrium profile and the effect of a dam', 720, 290, d, {
    dm:'बाँध|Dam', rs:'जलाशय|Reservoir', ag:'अवसाद जमाव: तल ऊपर उठता है|Sediment builds up: bed rises',
    dg:'स्वच्छ जल से तल का कटाव|Clear water scours the bed', op:'पहले की साम्यावस्था परिच्छेदिका|Former graded profile', np:'बाँध के बाद नई परिच्छेदिका|New profile after the dam'},
    'साम्यावस्था (श्रेणीबद्ध) नदी में ढाल इतना ही होता है कि ऊपर से आया अवसाद आगे बह जाए; न शुद्ध अपरदन, न शुद्ध निक्षेपण (मैकिन, 1948)। बाँध यह संतुलन तोड़ता है: जलाशय में अवसाद जमता है और नीचे अवसाद-रहित जल तल को काटता है, जब तक नई साम्यावस्था न बन जाए।|In a graded river the slope is just enough to pass on the sediment supplied from above, with no net erosion or deposition (Mackin, 1948). A dam upsets this balance: sediment settles in the reservoir and sediment-free water below scours the bed until a new equilibrium is reached.')];
})();
})(window.BHUGOL = window.BHUGOL || {});
