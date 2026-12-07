/* भूगोल अध्ययन — BA सेमेस्टर I, भौतिक भूगोल (pg): टॉपिक-वार चित्र, भाग 1 (टॉपिक 0–7)।
 * BHUGOL.FIGS.pg[topicIndex] = [चित्र…]; js/figs.js इन्हें SVG में बनाता है। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं।
 * यह फ़ाइल सहायक फ़ंक्शन BHUGOL.FK भी देती है, जिन्हें figs-pg-2/3 और figs-geo उपयोग करती हैं। Static data, no storage. */
(function(B){
'use strict';
function at(c){ return c ? ' class="' + c + '"' : ''; }
var K = B.FK = {
  /* {key} लेबल वाला टेक्स्ट; c = l / r / s / b / h */
  t:function(x, y, k, c){ return '<text x="' + x + '" y="' + y + '"' + at(c) + '>{' + k + '}</text>'; },
  /* सीधा टेक्स्ट (अंक आदि, दोनों भाषाओं में समान) */
  x:function(x, y, s, c){ return '<text x="' + x + '" y="' + y + '"' + at(c) + '>' + s + '</text>'; },
  p:function(d, c, st){ return '<path d="' + d + '"' + at(c || 'k') + (st ? ' style="' + st + '"' : '') + '/>'; },
  l:function(x1, y1, x2, y2, c){ return K.p('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2, c || 'k'); },
  a:function(x1, y1, x2, y2){ return K.l(x1, y1, x2, y2, 'ar'); },
  /* रंगीन तीर: m = m1…m8 */
  ac:function(d, m){ return K.p(d, 'ar', 'stroke:var(--' + m + ');stroke-width:2.4'); },
  r:function(x, y, w, h, c, rx){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + at(c || 'bx') + '/>'; },
  c:function(cx, cy, r, c){ return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + at(c || 'k') + '/>'; },
  e:function(cx, cy, rx, ry, c){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + at(c || 'k') + '/>'; },
  /* घूमा हुआ (खड़ा) टेक्स्ट */
  v:function(x, y, k, c){ return '<text x="' + x + '" y="' + y + '" transform="rotate(-90 ' + x + ' ' + y + ')"' + at(c) + '>{' + k + '}</text>'; },
  /* बादल का गुच्छा */
  puff:function(cx, cy, s, c){ c = c || 'fl lt ns c1'; return K.c(cx - 14 * s, cy, 10 * s, c) + K.c(cx, cy - 6 * s, 13 * s, c) + K.c(cx + 14 * s, cy, 10 * s, c) + K.r(cx - 24 * s, cy, 48 * s, 10 * s, c); },
  F:function(t, w, h, parts, l, n){ var f = {t:t, w:w, h:h, d:parts.join(''), l:l || {}}; if (n) f.n = n; return f; }
};
var t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F;
B.FIGS = B.FIGS || {};
var P = B.FIGS.pg = B.FIGS.pg || [];

/* 0. भौतिक भूगोल: शाखाएँ */
P[0] = [F('भौतिक भूगोल के मंडल और शाखाएँ|Spheres and branches of physical geography', 680, 262, [
  r(240, 14, 200, 44, 'fl c1', 8), t(340, 42, 'm', 'b'),
  l(340, 58, 340, 80), l(95, 80, 585, 80), l(95, 80, 95, 100), l(255, 80, 255, 100), l(425, 80, 425, 100), l(585, 80, 585, 100),
  r(20, 100, 150, 40, 'fl lt c4', 6), t(95, 126, 's1', 'b'),
  r(180, 100, 150, 40, 'fl lt c7', 6), t(255, 126, 's2', 'b'),
  r(350, 100, 150, 40, 'fl lt c1', 6), t(425, 126, 's3', 'b'),
  r(510, 100, 150, 40, 'fl lt c3', 6), t(585, 126, 's4', 'b'),
  a(95, 140, 95, 160), a(255, 140, 255, 160), a(425, 140, 425, 160), a(585, 140, 585, 160),
  t(95, 180, 'b1'), t(95, 204, 'b2'), t(255, 180, 'b3'), t(255, 204, 'b4'),
  t(425, 180, 'b5'), t(425, 204, 'b6'), t(585, 180, 'b7'), t(585, 204, 'b8'),
  t(340, 246, 'o', 's')
], {m:'भौतिक भूगोल|Physical geography', s1:'स्थलमंडल|Lithosphere', s2:'वायुमंडल|Atmosphere', s3:'जलमंडल|Hydrosphere', s4:'जैवमंडल|Biosphere',
  b1:'भू-आकृति विज्ञान|Geomorphology', b2:'मृदा भूगोल|Soil geography', b3:'जलवायु विज्ञान|Climatology', b4:'मौसम विज्ञान|Meteorology',
  b5:'जल विज्ञान|Hydrology', b6:'समुद्र विज्ञान|Oceanography', b7:'जैव भूगोल|Biogeography', b8:'पादप व प्राणि भूगोल|Plant & animal geog.',
  o:'अन्य: हिममंडल भूगोल, पुराभूगोल, पर्यावरण भूगोल|Others: cryogeography, palaeogeography, environmental geography'},
  'चारों मंडल आपस में जुड़े हैं; भौतिक भूगोल उनके पारस्परिक संबंधों का अध्ययन करता है।|The four spheres interact; physical geography studies these interrelations.')];

/* 1. पृथ्वी की उत्पत्ति: सौर नीहारिका */
P[1] = [F('सौर नीहारिका से पृथ्वी व ग्रहों का बनना|Formation of the Earth and planets from the solar nebula', 680, 215, [
  e(85, 95, 58, 42, 'fl lt c4'), c(62, 82, 2.5, 'dt'), c(100, 78, 2.5, 'dt'), c(75, 110, 2.5, 'dt'), c(112, 104, 2.5, 'dt'), c(88, 94, 2.5, 'dt'),
  p('M45 48 Q85 30 125 48', 'ar'),
  e(255, 95, 58, 16, 'fl lt c4'), c(255, 95, 11, 'fl dk c4'), p('M215 68 Q255 54 295 68', 'ar'),
  e(425, 95, 58, 18, 't'), c(425, 95, 12, 'fl dk c4'),
  c(380, 92, 3, 'fl c2'), c(395, 104, 3, 'fl c2'), c(452, 86, 3, 'fl c2'), c(470, 100, 3, 'fl c2'), c(410, 82, 3, 'fl c2'), c(440, 108, 3, 'fl c2'),
  e(595, 95, 28, 9, 't'), e(595, 95, 44, 14, 't'), e(595, 95, 58, 19, 't'), c(595, 95, 9, 'fl dk c4'),
  c(623, 95, 4, 'fl c1'), c(560, 103, 4, 'fl c3'), c(624, 79, 4, 'fl c2'),
  a(150, 95, 190, 95), a(320, 95, 360, 95), a(490, 95, 530, 95),
  t(85, 162, 'a1', 'b'), t(85, 182, 'a2', 's'), t(255, 162, 'b1', 'b'), t(255, 182, 'b2', 's'),
  t(425, 162, 'c1', 'b'), t(425, 182, 'c2', 's'), t(595, 162, 'd1', 'b'), t(595, 182, 'd2', 's')
], {a1:'1. नीहारिका|1. Nebula', a2:'घूमता गैस-धूल मेघ|Spinning gas-dust cloud', b1:'2. संकुचन|2. Contraction', b2:'चपटी तश्तरी, आदि-सूर्य|Disc and proto-sun',
  c1:'3. ग्रहाणु|3. Planetesimals', c2:'कण जुड़कर पिंड बने|Grains clump together', d1:'4. ग्रह-मंडल|4. Planets form', d2:'≈ 4.6 अरब वर्ष पूर्व|≈ 4.6 billion years ago'},
  'आधुनिक सौर नीहारिका संकल्पना (सरलीकृत)। आरंभिक पृथ्वी पिघली हुई थी; भारी तत्व केंद्र में डूबे और परतें बनीं।|Modern solar-nebula idea (simplified). The early Earth was molten; heavy elements sank to the centre and layers formed.')];

/* 2. भूवैज्ञानिक समय सारणी */
(function(){
  var eras = [['ce', 'c1', [['q', '2.6'], ['ng', '23'], ['pg', '66']], 'lc'],
    ['me', 'c3', [['cr', '145'], ['ju', '201'], ['tr', '252']], 'lm'],
    ['pa', 'c4', [['pe', '299'], ['ca', '359'], ['de', '419'], ['si', '443'], ['or', '485'], ['cm', '541']], 'lp'],
    ['pc', 'c7', [['pr', '2500'], ['ar', '4000'], ['ha', '4600']], 'lpc']];
  var d = [t(90, 28, 'h1', 'b'), t(245, 28, 'h2', 'b'), t(365, 28, 'h3', 'b'), t(520, 28, 'h4', 'b')], y = 40, H = 24;
  eras.forEach(function(er){
    var n = er[2].length;
    d.push(r(10, y, 160, n * H, 'fl lt ' + er[1]), t(90, y + n * H / 2 + 5, er[0], 'b'));
    er[2].forEach(function(q, i){ d.push(r(170, y + i * H, 150, H), t(245, y + i * H + 17, q[0]), r(320, y + i * H, 90, H), x(365, y + i * H + 17, q[1])); });
    d.push(r(410, y, 220, n * H), t(520, y + n * H / 2 + 5, er[3], 's'));
    y += n * H;
  });
  P[2] = [F('भूवैज्ञानिक समय सारणी (सरलीकृत)|Geological time scale (simplified)', 640, 408, d, {
    h1:'महाकल्प|Era', h2:'कल्प|Period', h3:'आरंभ (Ma)|Began (Ma)', h4:'प्रमुख जीवन|Key life',
    ce:'नूतनजीव (सीनोज़ोइक)|Cenozoic', me:'मध्यजीव (मेसोज़ोइक)|Mesozoic', pa:'पुराजीव (पैलियोज़ोइक)|Palaeozoic', pc:'प्रीकैम्ब्रियन|Precambrian',
    q:'चतुर्थक|Quaternary', ng:'नियोजीन|Neogene', pg:'पैलियोजीन|Palaeogene', cr:'क्रिटेशियस|Cretaceous', ju:'जुरैसिक|Jurassic', tr:'ट्राइऐसिक|Triassic',
    pe:'पर्मियन|Permian', ca:'कार्बोनिफ़ेरस|Carboniferous', de:'डेवोनियन|Devonian', si:'सिल्यूरियन|Silurian', or:'ऑर्डोविशियन|Ordovician', cm:'कैम्ब्रियन|Cambrian',
    pr:'प्रोटेरोज़ोइक|Proterozoic', ar:'आर्कियन|Archean', ha:'हेडियन|Hadean',
    lc:'स्तनधारी, घास, मानव|Mammals, grasses, humans', lm:'डायनासोर, प्रथम पक्षी|Dinosaurs, first birds',
    lp:'मछलियाँ, उभयचर, कोयला वन|Fish, amphibians, coal forests', lpc:'सरल एककोशिकीय जीवन|Simple single-celled life'},
    'ऊपर नवीनतम, नीचे प्राचीनतम; Ma = दस लाख (मिलियन) वर्ष पूर्व। सारणी मापक के अनुसार नहीं; प्रीकैम्ब्रियन पृथ्वी के इतिहास का लगभग 88% भाग है।|Youngest at the top, oldest at the bottom; Ma = million years ago. Not to scale: the Precambrian covers about 88% of Earth history.')];
})();

/* 3. पृथ्वी की आन्तरिक संरचना */
(function(){
  function half(rr){ return 'M' + (300 - rr) + ' 280A' + rr + ' ' + rr + ' 0 0 1 ' + (300 + rr) + ' 280Z'; }
  var A = F('पृथ्वी की आन्तरिक संरचना|Interior of the Earth', 720, 330, [
    p(half(240), 'fl c4'), p(half(230), 'fl lt c2'), p(half(131), 'fl c2'), p(half(46), 'fl dk c8'), l(50, 280, 550, 280),
    l(417, 77, 555, 54, 't'), l(438, 164, 555, 124, 't'), l(382, 242, 555, 194, 't'), l(330, 268, 555, 252, 't'),
    t(560, 58, 'cr', 'l b'), t(560, 76, 'cr2', 'l s'), t(560, 128, 'mn', 'l b'), t(560, 146, 'mn2', 'l s'),
    t(560, 198, 'oc', 'l b'), t(560, 216, 'oc2', 'l s'), t(560, 256, 'ic', 'l b'), t(560, 274, 'ic2', 'l s'),
    l(70, 280, 70, 290), l(169, 280, 169, 290), l(254, 280, 254, 290),
    t(70, 306, 'd1', 's'), t(70, 322, 'k1', 's'), t(169, 306, 'd2', 's'), t(169, 322, 'k2', 's'), t(254, 306, 'd3', 's'), t(254, 322, 'k3', 's')
  ], {cr:'भूपर्पटी|Crust', cr2:'0–35 किमी (महाद्वीपीय)|0–35 km (continental)', mn:'प्रावार (मैंटल)|Mantle', mn2:'35–2900 किमी, ठोस|35–2900 km, solid',
    oc:'बाह्य क्रोड|Outer core', oc2:'2900–5150 किमी, तरल|2900–5150 km, liquid', ic:'आन्तरिक क्रोड|Inner core', ic2:'5150–6371 किमी, ठोस|5150–6371 km, solid',
    d1:'मोहो|Moho', d2:'गुटेनबर्ग|Gutenberg', d3:'लेहमन|Lehmann', k1:'35 किमी|35 km', k2:'2900 किमी|2900 km', k3:'5150 किमी|5150 km'},
    'नीचे के तीन नाम असांतत्य (परतों की सीमाएँ) हैं। भूपर्पटी की मोटाई स्पष्टता के लिए बढ़ाकर दिखाई गई है।|The three names below are discontinuities (layer boundaries). Crust thickness is exaggerated for clarity.');
  /* भूकंपीय छाया क्षेत्र: केंद्र (330,210), त्रिज्या 150 */
  var ray = [['M330 60Q361.3 123.9 426.4 95.1'], ['M330 60Q375.8 144.6 471 158.7'], ['M330 60Q385.4 163.5 477.7 236']];
  var d = [c(330, 210, 150, 'fl lt c2'), c(330, 210, 82, 'fl c2'), c(330, 210, 29, 'fl dk c8')];
  ray.forEach(function(q){
    d.push(p(q[0], 'sk c1'));
    d.push(p(q[0].replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, function(m, X, Y){ return (660 - X).toFixed(1).replace(/\.0$/, '') + ' ' + Y; }).replace('M330 60', 'M330 60'), 'sk c1'));
  });
  d.push(p('M330 60L350 131Q372 215 362 286L405 340', 'sk c1'), p('M330 60L310 131Q288 215 298 286L255 340', 'sk c1'),
    p('M474.9 248.8A150 150 0 0 1 416 332.9', 'sk c8', 'stroke-width:7'), p('M185.1 248.8A150 150 0 0 0 244 332.9', 'sk c8', 'stroke-width:7'),
    c(330, 60, 6, 'fl ns c8'), t(330, 44, 'fo', 'b'),
    x(492, 252, '105°', 'l s'), x(424, 354, '145°', 'l s'), x(168, 252, '105°', 'r s'), x(236, 354, '145°', 'r s'),
    t(330, 256, 'co', 's'), t(330, 386, 'sz', 'b'));
  var Bf = F('भूकंपीय तरंगें और छाया क्षेत्र|Seismic waves and the shadow zone', 660, 396, d,
    {fo:'भूकंप उद्गम केंद्र|Earthquake focus', co:'बाह्य क्रोड (तरल)|Outer core (liquid)', sz:'P-तरंग छाया क्षेत्र: 105° से 145°|P-wave shadow zone: 105° to 145°'},
    'नीली रेखाएँ P-तरंगों के पथ हैं। S-तरंगें तरल बाह्य क्रोड से नहीं गुज़रतीं, अतः 105° से आगे पूरा भाग S-छाया क्षेत्र है। इसी से क्रोड के तरल होने का प्रमाण मिला।|Blue lines are P-wave paths. S-waves cannot cross the liquid outer core, so everything beyond 105° is an S-wave shadow zone; this is the evidence that the outer core is liquid.');
  P[3] = [A, Bf];
})();

/* 4. चट्टानें: शैल चक्र */
P[4] = [F('शैल चक्र|The rock cycle', 700, 370, [
  r(260, 20, 160, 44, 'fl lt c8', 8), t(340, 47, 'mg', 'b'),
  r(480, 160, 160, 44, 'fl lt c2', 8), t(560, 187, 'ig', 'b'),
  r(260, 310, 160, 44, 'fl lt c4', 8), t(340, 337, 'se', 'b'),
  r(40, 160, 160, 44, 'fl lt c7', 8), t(120, 187, 'mt', 'b'),
  p('M420 42Q560 42 560 158', 'ar'), p('M560 206Q560 332 422 332', 'ar'), p('M258 332Q120 332 120 206', 'ar'), p('M120 158Q120 42 258 42', 'ar'),
  a(478, 182, 202, 182),
  t(548, 95, 'a1', 'r s'), t(520, 268, 'a2', 'r s'), t(520, 286, 'a3', 'r s'), t(150, 280, 'a4', 'l s'), t(150, 95, 'a5', 'l s'), t(340, 174, 'a6', 's')
], {mg:'मैग्मा|Magma', ig:'आग्नेय शैल|Igneous rock', se:'अवसादी शैल|Sedimentary rock', mt:'कायांतरित शैल|Metamorphic rock',
  a1:'शीतलन व ठोसीकरण|Cooling & solidifying', a2:'अपक्षय व अपरदन|Weathering & erosion', a3:'निक्षेपण, संघनन|Deposition, compaction',
  a4:'ताप एवं दाब|Heat & pressure', a5:'पिघलना|Melting', a6:'ताप एवं दाब|Heat & pressure'},
  'कोई भी शैल परिस्थिति बदलने पर दूसरे प्रकार में बदल सकती है; यह चक्र करोड़ों वर्षों में पूरा होता है।|Any rock can change into another type when conditions change; the cycle runs over millions of years.')];

/* 5. समस्थिति: एयरी और प्रैट */
(function(){
  var d = [r(20, 110, 310, 170, 'fl lt ns c2'), r(370, 110, 310, 170, 'fl lt ns c2'), l(20, 110, 330, 110, 't'), l(370, 110, 680, 110, 't')];
  [[40, 40, 208], [95, 60, 180], [150, 80, 152], [205, 70, 166], [260, 90, 138]].forEach(function(b){ d.push(r(b[0], b[1], 50, b[2] - b[1], 'fl c4')); });
  [[390, 40, 'fl lt c4'], [445, 60, 'fl c4'], [500, 80, 'fl dk c4'], [555, 70, 'fl c4'], [610, 90, 'fl dk c4']].forEach(function(b){ d.push(r(b[0], b[1], 50, 200 - b[1], b[2])); });
  d.push(l(370, 200, 680, 200, 't d'), t(175, 24, 'ai', 'b'), t(525, 24, 'pr', 'b'), t(525, 222, 'cl', 's'), t(175, 232, 'rt', 's'), t(175, 268, 'sb', 's'), t(525, 268, 'sb', 's'));
  P[5] = [F('समस्थिति: एयरी और प्रैट के मत|Isostasy: the views of Airy and Pratt', 700, 290, d,
    {ai:'एयरी: समान घनत्व, भिन्न गहराई|Airy: same density, varying depth', pr:'प्रैट: समान आधार, भिन्न घनत्व|Pratt: same base, varying density',
     cl:'क्षतिपूर्ति तल|Level of compensation', rt:'ऊँचे भाग के नीचे गहरी जड़|Deeper root under higher blocks', sb:'सघन अधःस्तर (सीमा)|Denser substratum (sima)'},
    'प्रैट के चित्र में गहरा रंग अधिक घनत्व दर्शाता है। दोनों मतों में एक गहराई पर दाब बराबर हो जाता है।|In Pratt’s panel darker shading means higher density. In both views pressure becomes equal at some depth.')];
})();

/* 6. महाद्वीपीय विस्थापन: पैंजिया */
P[6] = [F('पैंजिया और पैंथालासा (सांकेतिक)|Pangaea and Panthalassa (schematic)', 640, 320, [
  r(0, 0, 640, 320, 'wt'),
  p('M180 70L300 45L450 50L530 85L550 135L470 140L380 150L300 158L380 168L470 178L500 205L470 255L380 290L280 295L210 265L175 210L165 140Z', 'fl c3'),
  p('M190 160L300 158', 't d'),
  t(360, 105, 'la', 'b'), t(340, 235, 'go', 'b'), t(480, 165, 'te', 's'), t(560, 300, 'pt', 's'), t(90, 40, 'pt', 's')
], {la:'लॉरेशिया|Laurasia', go:'गोंडवानालैंड|Gondwanaland', te:'टेथिस सागर|Tethys Sea', pt:'पैंथालासा|Panthalassa'},
  'वेगनर (1912): लगभग 25 करोड़ वर्ष पूर्व सभी महाद्वीप पैंजिया में जुड़े थे। प्रमाण: तटरेखाओं का मेल, समान जीवाश्म (ग्लोसोप्टेरिस, मेसोसॉरस), समान चट्टानें, प्राचीन हिमानीकरण के चिह्न।|Wegener (1912): about 250 million years ago all continents were joined in Pangaea. Evidence: matching coastlines, common fossils (Glossopteris, Mesosaurus), similar rocks, traces of ancient glaciation.')];

/* 7. प्लेट विवर्तनिकी: प्लेट सीमाएँ */
P[7] = [F('प्लेट सीमाओं के तीन प्रकार|Three types of plate boundary', 720, 230, [
  r(10, 45, 220, 45, 'wt'), p('M110 80L130 80L140 175L100 175Z', 'fl c8'),
  p('M10 90L110 80L110 130L10 140Z', 'fl c4'), p('M230 90L130 80L130 130L230 140Z', 'fl c4'),
  a(95, 106, 35, 110), a(145, 106, 205, 110), a(120, 170, 120, 92),
  t(120, 25, 'dv', 'b'), t(120, 200, 'dv2', 's'), t(55, 165, 'mg', 's'),
  l(240, 20, 240, 215, 't d'), l(480, 20, 480, 215, 't d'),
  r(250, 50, 220, 30, 'wt'), p('M250 80L380 80L460 170L440 182L368 100L250 100Z', 'fl c4'),
  p('M385 80L420 55L455 50L470 55L470 130L430 125Z', 'fl c3'), p('M440 140Q446 100 440 58', 'sk c8'), p('M425 57L440 34L455 57Z', 'fl c8'),
  a(280, 90, 350, 90), l(372, 50, 380, 78, 't'), t(366, 45, 'tr', 's'),
  t(360, 25, 'cv', 'b'), t(360, 200, 'cv2', 's'),
  r(500, 45, 200, 130, 'fl lt c4'), p('M560 45L560 105', 'sk c8'), p('M640 115L640 175', 'sk c8'),
  l(560, 110, 640, 110), l(500, 110, 560, 110, 't d'), l(640, 110, 700, 110, 't d'),
  a(580, 98, 620, 98), a(620, 122, 580, 122),
  t(600, 25, 'tf', 'b'), t(600, 200, 'tf2', 's'), t(600, 218, 'pv', 's')
], {dv:'अपसारी सीमा|Divergent', dv2:'मध्य-महासागरीय कटक|Mid-ocean ridge', mg:'मैग्मा|Magma',
  cv:'अभिसारी सीमा|Convergent', cv2:'अधोगमन, गर्त, ज्वालामुखी|Subduction, trench, volcano', tr:'गर्त|Trench',
  tf:'संरक्षी सीमा|Transform', tf2:'रूपांतर भ्रंश|Transform fault', pv:'(ऊपर से दृश्य)|(plan view)'},
  'अपसारी सीमा पर नई पपड़ी बनती है, अभिसारी पर नष्ट होती है, संरक्षी पर न बनती है न नष्ट होती है।|Crust is created at divergent boundaries, destroyed at convergent ones, and neither created nor destroyed at transform boundaries.')];
})(window.BHUGOL = window.BHUGOL || {});
