/* भूगोल अध्ययन — MA सेमेस्टर II, मृदा भूगोल (soil): टॉपिक-वार चित्र।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v;
var S = B.FIGS.soil = B.FIGS.soil || [];
function f1(n){ return n.toFixed(1); }

/* 0. मृदा मंडल: चार मंडलों का मिलन-क्षेत्र */
S[0] = [F('मृदा मंडल (पेडोस्फ़ीयर): चार मंडलों का संगम|The pedosphere: where the four spheres meet', 680, 300, [
  r(250, 10, 180, 44, 'fl lt c0', 8), t(340, 38, 'at', 'b'),
  r(250, 246, 180, 44, 'fl lt c2', 8), t(340, 274, 'li', 'b'),
  r(20, 128, 180, 44, 'fl lt c1', 8), t(110, 156, 'hy', 'b'),
  r(480, 128, 180, 44, 'fl lt c6', 8), t(570, 156, 'bi', 'b'),
  c(340, 150, 64, 'fl c4'), t(340, 146, 'pe', 'b'), t(340, 166, 'pe2', 's'),
  l(340, 56, 340, 84, 'ar2'), l(340, 216, 340, 244, 'ar2'), l(202, 150, 274, 150, 'ar2'), l(478, 150, 406, 150, 'ar2'),
  t(352, 74, 'at2', 'l s'), t(352, 234, 'li2', 'l s'), t(110, 194, 'hy2', 's'), t(570, 194, 'bi2', 's')
], {at:'वायुमंडल|Atmosphere', li:'स्थलमंडल|Lithosphere', hy:'जलमंडल|Hydrosphere', bi:'जैवमंडल|Biosphere',
  pe:'मृदा मंडल|Pedosphere', pe2:'(मृदा आवरण)|(soil cover)',
  at2:'वर्षा, गैसें, ताप|Rain, gases, heat', li2:'खनिज, मूल पदार्थ|Minerals, parent material',
  hy2:'अंतःस्यंदन, निक्षालन|Infiltration, leaching', bi2:'कार्बनिक पदार्थ, जीव|Organic matter, organisms'},
  'मृदा भूगोल इसी संगम-क्षेत्र के स्थानिक अंतर का अध्ययन करता है।|Soil geography studies the spatial variation of this meeting zone.')];

/* 1. उपागमों का विकास: समय-रेखा */
(function(){
  var items = [['1840', 'y1'], ['1862', 'y2'], ['1883', 'y3'], ['1935', 'y4'], ['1941', 'y5'], ['1959', 'y6'], ['1975', 'y7'], ['2003', 'y8']], parts = [
    p('M20 100L724 100', 'k'), a(690, 100, 728, 100)];
  items.forEach(function(it, i){
    var cx = 80 + i * 84, up = i % 2 === 0;
    parts.push(c(cx, 100, 6, 'fl c' + (i % 8 + 1)), l(cx, up ? 94 : 106, cx, up ? 72 : 128, 't'));
    parts.push(x(cx, up ? 64 : 146, it[0], 'b'), t(cx, up ? 44 : 166, it[1], 's'));
  });
  S[1] = [F('मृदा भूगोल के उपागमों का विकास|Development of approaches in soil geography', 740, 190, parts,
    {y1:'लीबिग: कृषि-रसायन|Liebig: agro-chemical', y2:'फ़ैलू: भू-वैज्ञानिक|Fallou: geological', y3:'डोकुचायेव: उत्पत्तिमूलक|Dokuchaev: genetic',
      y4:'मिल्ने: कैटेना|Milne: catena', y5:'जेनी: CLORPT|Jenny: CLORPT', y6:'साइमनसन: तंत्र|Simonson: systems',
      y7:'USDA मृदा वर्गिकी|USDA Soil Taxonomy', y8:'SCORPAN: डिजिटल|SCORPAN: digital'},
    'उपागम एक-दूसरे को नकारते नहीं; बाद के उपागम पहले वालों पर ही खड़े हैं।|Approaches do not cancel one another; later ones build on the earlier.')];
})();

/* 3. मृदा निर्माण के कारक (CLORPT) */
(function(){
  var f = [['cl', 'cls', 'c1'], ['o', 'os', 'c6'], ['r', 'rs', 'c7'], ['p', 'ps', 'c2'], ['tm', 'ts', 'c5']], parts = [], tx = [262, 306, 350, 394, 438];
  f.forEach(function(q, i){
    var x0 = 10 + i * 138, cx = x0 + 64;
    parts.push(r(x0, 20, 128, 58, 'fl lt ' + q[2], 8), t(cx, 44, q[0], 'b'), t(cx, 66, q[1], 's'), a(cx, 80, tx[i], 166));
  });
  parts.push(r(225, 168, 250, 50, 'fl c4', 8), x(350, 199, 'S = f (cl, o, r, p, t)', 'h'),
    t(350, 252, 'ac', 's'), t(350, 274, 'pa', 's'));
  S[3] = [F('मृदा निर्माण के पाँच कारक (जेनी, 1941)|The five soil-forming factors (Jenny, 1941)', 700, 290, parts,
    {cl:'जलवायु|Climate', cls:'वर्षा, तापमान|Rain, temperature', o:'जीव|Organisms', os:'वनस्पति, जीव|Plants, animals',
      r:'उच्चावच|Relief', rs:'ढाल, दिशा|Slope, aspect', p:'मूल पदार्थ|Parent material', ps:'चट्टान, अवसाद|Rock, sediment',
      tm:'समय|Time', ts:'आयु, विकास|Age, development',
      ac:'सक्रिय कारक: जलवायु, जीव (ऊर्जा और पदार्थ देते हैं)|Active factors: climate, organisms (supply energy and matter)',
      pa:'निष्क्रिय कारक: मूल पदार्थ, उच्चावच, समय (जिन पर क्रिया होती है)|Passive factors: parent material, relief, time (acted upon)'},
    'चार कारक स्थिर रखकर पाँचवें का प्रभाव देखा जाता है: क्लाइमो-, टोपो-, लिथो-, क्रोनो-सीक्वेंस।|Holding four factors constant isolates the fifth: climo-, topo-, litho- and chronosequences.')];
})();

/* 4. साइमनसन का मृदा-जनन मॉडल */
S[4] = [F('मृदा-जनन की चार प्रक्रियाएँ (साइमनसन, 1959)|Four groups of pedogenic processes (Simonson, 1959)', 680, 320, [
  r(270, 50, 140, 220, 'fl lt c4'), p('M262 50L418 50', 'sk c6'),
  l(270, 110, 410, 110, 't d'), l(270, 190, 410, 190, 't d'),
  x(340, 86, 'A', 'b'), x(340, 156, 'B', 'b'), x(340, 236, 'C', 'b'),
  a(305, 12, 305, 46), a(375, 12, 375, 46), t(290, 22, 'ad', 'r b'), t(290, 40, 'ads', 'r s'),
  a(340, 272, 340, 302), t(354, 296, 'lo', 'l b'), t(354, 314, 'los', 'l s'),
  p('M416 90Q456 120 416 168', 'ar'), t(462, 124, 'tr', 'l b'), t(462, 142, 'trs', 'l s'),
  p('M264 130Q228 158 264 196', 'ar'), t(226, 154, 'tf', 'r b'), t(226, 172, 'tfs', 'r s')
], {ad:'योग|Additions', ads:'वर्षा, धूल, पत्तियाँ|Rain, dust, litter', lo:'ह्रास|Losses', los:'निक्षालन, अपरदन, गैसें|Leaching, erosion, gases',
  tr:'स्थानांतरण|Translocations', trs:'अवक्षालन → संक्षालन|Eluviation → illuviation',
  tf:'रूपांतरण|Transformations', tfs:'खनिज → मृत्तिका, कूड़ा → ह्यूमस|Mineral → clay, litter → humus'},
  'सभी मृदाओं में चारों प्रक्रियाएँ चलती हैं; उनकी सापेक्ष तीव्रता ही मृदाओं को अलग बनाती है।|All four act in every soil; their relative intensity makes soils differ.')];

/* 5. मृदा परिच्छेदिका */
(function(){
  var L = [[20, 45, 'fl dk c6', 'O', 'n0', 'd0', 28], [45, 115, 'fl dk c0', 'A', 'n1', 'd1', 72], [115, 160, 'fl lt c0', 'E', 'n2', 'd2', 132],
    [160, 250, 'fl c2', 'B', 'n3', 'd3', 198], [250, 320, 'fl lt c4', 'C', 'n4', 'd4', 280], [320, 370, 'fl c0', 'R', 'n5', 'd5', 340]], parts = [];
  L.forEach(function(q){
    parts.push(r(60, q[0], 180, q[1] - q[0], q[2]), x(150, (q[0] + q[1]) / 2 + 5, q[3], 'b'), t(268, q[6], q[4], 'l b'), t(268, q[6] + 18, q[5], 'l s'));
  });
  [80, 96, 120, 150, 176, 204, 226].forEach(function(gx, i){ parts.push(l(gx, 20, gx + (i % 2 ? 4 : -4), 6, 'sk c6')); });
  parts.push(c(96, 282, 8, 'fl lt c0'), c(190, 300, 10, 'fl lt c0'), c(140, 268, 6, 'fl lt c0'),
    l(110, 320, 100, 370, 't'), l(180, 320, 196, 370, 't'), l(60, 346, 240, 346, 't'),
    p('M54 45L44 45L44 250L54 250', 'k'), v(34, 148, 'so', 'b'));
  S[5] = [F('एक आदर्श मृदा परिच्छेदिका के संस्तर|Horizons of an idealised soil profile', 680, 380, parts,
    {n0:'O — कार्बनिक संस्तर|O — Organic horizon', d0:'पत्तियाँ, आंशिक सड़ा कूड़ा|Leaves, partly decayed litter',
      n1:'A — ऊपरी मृदा|A — Topsoil', d1:'ह्यूमस-युक्त, गहरा रंग, सर्वाधिक जैविक क्रिया|Humus-rich, dark, most biological activity',
      n2:'E — अवक्षालन संस्तर|E — Eluvial horizon', d2:'हल्का रंग; मृत्तिका, Fe, Al बह गए|Pale; clay, Fe, Al washed out',
      n3:'B — संक्षालन संस्तर (उप-मृदा)|B — Illuvial horizon (subsoil)', d3:'मृत्तिका, Fe-Al, CaCO₃ का संचय|Accumulation of clay, Fe-Al, CaCO₃',
      n4:'C — मूल पदार्थ|C — Parent material', d4:'आंशिक अपक्षयित चट्टान|Partly weathered rock',
      n5:'R — आधार शैल|R — Bedrock', d5:'अपक्षयरहित कठोर चट्टान|Unweathered hard rock', so:'सोलम|Solum'},
    'वास्तविक मृदाओं में सभी संस्तर नहीं मिलते; जैसे कृषि भूमि में O और कई मृदाओं में E अनुपस्थित रहता है।|Real soils rarely show every horizon; farmland usually lacks O, and many soils lack E.')];
})();

/* 6. गठन त्रिभुज + संरचना के प्रकार */
(function(){
  function pt(cl, si, sa){ return [(sa * 80 + si * 400 + cl * 240) / 100, (sa * 330 + si * 330 + cl * 53) / 100]; }
  function seg(A, Bp){ return 'M' + f1(A[0]) + ' ' + f1(A[1]) + 'L' + f1(Bp[0]) + ' ' + f1(Bp[1]); }
  var parts = [p('M80 330L400 330L240 53Z', 'fl lt c4')], k, d = '';
  for (k = 20; k < 100; k += 20){
    d += seg(pt(k, 0, 100 - k), pt(k, 100 - k, 0)) + seg(pt(0, k, 100 - k), pt(100 - k, k, 0)) + seg(pt(0, 100 - k, k), pt(100 - k, 0, k));
  }
  parts.push(p(d, 't d'));
  [['lo', 20, 40, 40, 'c2'], ['cy', 60, 20, 20, 'c8'], ['sd', 5, 5, 90, 'c4'], ['sl', 15, 65, 20, 'c1'], ['sn', 10, 25, 65, 'c3'], ['cl', 34, 33, 33, 'c7']].forEach(function(q){
    var P = pt(q[1], q[2], q[3]);
    parts.push(c(f1(P[0]), f1(P[1]), 6, 'fl ' + q[4]), t(f1(P[0]), f1(P[1] - 10), q[0], 's b'));
  });
  parts.push(t(240, 40, 'vc', 'b'), t(70, 352, 'vs', 'b'), t(410, 352, 'vi', 'b'),
    t(138, 186, 'ac', 'r s'), t(342, 186, 'ai', 'l s'), t(240, 372, 'as', 's'),
    t(585, 70, 'ps', 'b'),
    c(490, 118, 22, 'fl c4'), t(530, 114, 'p1', 'l b'), x(530, 132, '2.0 – 0.05 mm', 'l s'),
    c(490, 188, 10, 'fl c2'), t(530, 184, 'p2', 'l b'), x(530, 202, '0.05 – 0.002 mm', 'l s'),
    c(490, 250, 3, 'fl c8'), t(530, 246, 'p3', 'l b'), x(530, 264, '< 0.002 mm', 'l s'));
  var T = F('गठन त्रिभुज (सरलीकृत) और कणों के आकार|Texture triangle (simplified) and particle sizes', 720, 385, parts,
    {lo:'दोमट|Loam', cy:'मृत्तिका|Clay', sd:'बलुई|Sand', sl:'सिल्टी दोमट|Silt loam', sn:'बलुई दोमट|Sandy loam', cl:'मृत्तिका दोमट|Clay loam',
      vc:'100% मृत्तिका|100% clay', vs:'100% रेत|100% sand', vi:'100% सिल्ट|100% silt',
      ac:'मृत्तिका % ↑|Clay % ↑', ai:'सिल्ट % ↓|Silt % ↓', as:'← रेत %|← Sand %',
      ps:'कणों का आकार (USDA)|Particle sizes (USDA)', p1:'रेत|Sand', p2:'सिल्ट|Silt', p3:'मृत्तिका|Clay'},
    'जालरेखाएँ 20% के अंतर पर हैं; बिंदु प्रत्येक वर्ग का एक प्रतिनिधि संघटन दिखाते हैं, पूरी वर्ग-सीमाएँ नहीं। दोमट ≈ 40% रेत, 40% सिल्ट, 20% मृत्तिका।|Grid lines are at 20% steps; dots show one typical composition per class, not full class boundaries. Loam ≈ 40% sand, 40% silt, 20% clay.');

  var sp = [], i, j;
  function cx0(n){ return 10 + n * 140; }
  for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) sp.push(c(cx0(0) + 22 + j * 26 + (i % 2) * 10, 38 + i * 26, 10 + ((i + j) % 3) * 1.5, 'fl c4'));
  for (i = 0; i < 7; i++) sp.push(r(cx0(1) + 8 + (i % 2) * 12, 26 + i * 15, 96 - (i % 3) * 8, 9, 'fl c0', 2));
  for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) sp.push(r(cx0(2) + 10 + j * 38, 24 + i * 36, 32, 30, 'fl c2', 3));
  for (j = 0; j < 4; j++) sp.push(r(cx0(3) + 8 + j * 29, 24 + (j % 2) * 4, 24, 104 - (j % 2) * 4, 'fl c7', 1));
  for (j = 0; j < 4; j++){ var X0 = cx0(4) + 8 + j * 29; sp.push(p('M' + X0 + ' 128L' + X0 + ' 42Q' + (X0 + 12) + ' 18 ' + (X0 + 24) + ' 42L' + (X0 + 24) + ' 128Z', 'fl c1')); }
  ['g', 'pl', 'bl', 'pr', 'co'].forEach(function(k2, n){ sp.push(t(cx0(n) + 60, 156, k2, 'b'), t(cx0(n) + 60, 176, k2 + 's', 's')); });
  var U = F('मृदा संरचना के प्रमुख प्रकार|Main types of soil structure', 700, 190, sp,
    {g:'कणिकामय|Granular', gs:'A संस्तर, घास-मैदान|A horizon, grassland', pl:'प्लेटी|Platy', pls:'E संस्तर, संहनन|E horizon, compaction',
      bl:'खंडमय|Blocky', bls:'B संस्तर|B horizon', pr:'प्रिज़्मीय|Prismatic', prs:'शुष्क प्रदेश B|Dry-region B',
      co:'स्तंभाकार|Columnar', cos:'सोडियम-युक्त मृदा|Sodic soils'},
    'कणिकामय संरचना कृषि के लिए सर्वोत्तम है; प्लेटी और संहत संरचना जल और जड़ों को रोकती है।|Granular structure is best for farming; platy and massive structure block water and roots.');
  S[6] = [T, U];
})();

/* 7. मृदा के घटक और मृदा जल की अवस्थाएँ */
S[7] = [F('मृदा के घटक और मृदा जल की अवस्थाएँ|Soil components and forms of soil water', 700, 236, [
  t(40, 28, 'r1', 'l b'),
  r(40, 40, 279, 40, 'fl c2'), r(319, 40, 31, 40, 'fl dk c6'), r(350, 40, 155, 40, 'fl c1'), r(505, 40, 155, 40, 'fl lt c0'),
  t(179, 98, 'm1', 's'), t(334, 98, 'm2', 's'), t(427, 98, 'm3', 's'), t(582, 98, 'm4', 's'),
  t(40, 146, 'r2', 'l b'), t(660, 146, 'r3', 'r s'),
  r(40, 160, 200, 36, 'fl lt c0'), r(240, 160, 230, 36, 'fl c3'), r(470, 160, 190, 36, 'fl lt c1'),
  t(140, 183, 'w1', 's'), t(355, 183, 'w2', 's'), t(565, 183, 'w3', 's'),
  l(240, 154, 240, 204, 'k'), l(470, 154, 470, 204, 'k'), l(660, 154, 660, 204, 'k'),
  t(240, 222, 'k1', 's'), t(470, 222, 'k2', 's'), t(660, 222, 'k3', 'r s')
], {r1:'आदर्श दोमट ऊपरी मृदा (आयतन के अनुसार)|Ideal loamy topsoil (by volume)',
  m1:'खनिज कण 45%|Mineral matter 45%', m2:'कार्बनिक 5%|Organic 5%', m3:'जल 25%|Water 25%', m4:'वायु 25%|Air 25%',
  r2:'मृदा जल की अवस्थाएँ|Forms of soil water', r3:'नमी बढ़ती है →|Moisture increases →',
  w1:'अनुपलब्ध (आर्द्रताग्राही)|Unavailable (hygroscopic)', w2:'उपलब्ध जल (केशिका)|Available water (capillary)', w3:'गुरुत्वीय (बह जाता है)|Gravitational (drains)',
  k1:'स्थायी म्लानि बिंदु (−15 बार)|Wilting point (−15 bar)', k2:'क्षेत्र क्षमता (−0.33 बार)|Field capacity (−0.33 bar)', k3:'संतृप्ति|Saturation'},
  'जल और वायु का अनुपात मौसम के साथ बदलता है; दोनों मिलकर छिद्र-स्थान भरते हैं।|The shares of water and air change with the weather; together they fill the pore space.')];

/* 8. मृत्तिका खनिज: 1:1 और 2:1 */
(function(){
  var parts = [], y, i;
  for (i = 0, y = 30; i < 4; i++, y += 46){
    parts.push(r(70, y, 200, 18, 'fl c2'), x(60, y + 14, 'T', 'r s'), r(70, y + 18, 200, 22, 'fl c1'), x(60, y + 34, 'O', 'r s'));
    if (i < 3) parts.push(l(90, y + 42, 250, y + 42, 't d'));
  }
  for (i = 0, y = 30; i < 2; i++, y += 92){
    parts.push(r(410, y, 200, 18, 'fl c2'), x(400, y + 14, 'T', 'r s'), r(410, y + 18, 200, 22, 'fl c1'), x(400, y + 34, 'O', 'r s'),
      r(410, y + 40, 200, 18, 'fl c2'), x(400, y + 54, 'T', 'r s'));
    if (i < 1) parts.push(c(440, y + 75, 6, 'fl c4'), c(520, y + 72, 6, 'fl c4'), c(590, y + 77, 6, 'fl c4'), x(480, y + 80, 'H₂O', 's'), x(560, y + 80, 'Ca²⁺', 's'));
  }
  parts.push(x(624, 104, '↕', 'h'),
    t(170, 236, 'k', 'b'), t(170, 256, 'k1', 's'), t(170, 274, 'k2', 's'),
    t(510, 236, 'm', 'b'), t(510, 256, 'm1', 's'), t(510, 274, 'm2', 's'), t(340, 300, 'lg', 's'));
  S[8] = [F('मृत्तिका खनिजों की परतदार संरचना|Layer structure of clay minerals', 680, 310, parts,
    {k:'केओलिनाइट (1:1)|Kaolinite (1:1)', k1:'परतें कसकर जुड़ी, CEC कम|Layers tightly bonded, low CEC', k2:'फूलती नहीं — लाल/लैटेराइट मृदा|Non-swelling — red/laterite soils',
      m:'मॉन्टमोरिलोनाइट (2:1)|Montmorillonite (2:1)', m1:'परतों के बीच जल व धनायन, CEC अधिक|Water and cations between layers, high CEC', m2:'फूलती-सिकुड़ती — काली मृदा|Shrink-swell — black soil',
      lg:'T = सिलिका चतुष्फलक परत; O = एल्युमिना अष्टफलक परत|T = silica tetrahedral sheet; O = alumina octahedral sheet'},
    'सांकेतिक चित्र; वास्तविक परतों की मोटाई लगभग 0.7 (1:1) और 1.0–1.8 नैनोमीटर (2:1) होती है।|Schematic; real layer spacing is about 0.7 nm (1:1) and 1.0–1.8 nm (2:1).')];
})();

/* 9. pH पैमाना */
(function(){
  function X(ph){ return 60 + (ph - 3) * 72.5; }
  var cls = ['fl dk c8', 'fl c8', 'fl c2', 'fl c4', 'fl c3', 'fl c1', 'fl c7', 'fl dk c7'], parts = [], i;
  for (i = 0; i < 8; i++) parts.push(r(f1(X(3 + i)), 90, 72.5, 34, cls[i]));
  for (i = 3; i <= 11; i++) parts.push(l(f1(X(i)), 124, f1(X(i)), 130, 'k'), x(f1(X(i)), 146, String(i), 's'));
  parts.push(t(60, 40, 'aa', 'l s'), t(640, 40, 'ka', 'r s'),
    t(f1(X(4.5)), 78, 'ac', 'b'), t(f1(X(7)), 78, 'ne', 'b'), t(f1(X(9.5)), 78, 'al', 'b'),
    p('M' + f1(X(6)) + ' 154L' + f1(X(6)) + ' 162L' + f1(X(7.5)) + ' 162L' + f1(X(7.5)) + ' 154', 'k'),
    t(f1(X(6.75)), 182, 'op', 's'),
    t(f1(X(5)), 216, 'e1', 's'), t(f1(X(7.6)), 216, 'e2', 's'), t(f1(X(9.9)), 216, 'e3', 's'));
  S[9] = [F('मृदा pH पैमाना और भारतीय उदाहरण|The soil pH scale with Indian examples', 700, 236, parts,
    {aa:'← अम्लीयता बढ़ती है|← Acidity increases', ka:'क्षारीयता बढ़ती है →|Alkalinity increases →',
      ac:'अम्लीय|Acidic', ne:'उदासीन|Neutral', al:'क्षारीय|Alkaline',
      op:'अधिकांश फसलों हेतु उपयुक्त: 6.0–7.5|Best for most crops: 6.0–7.5',
      e1:'लैटेराइट, पूर्वोत्तर: 4.5–5.5|Laterite, NE: 4.5–5.5', e2:'जलोढ़, काली: 7–8.5|Alluvial, black: 7–8.5', e3:'ऊसर (सोडिक): 8.5–10.5|Usar (sodic): 8.5–10.5'},
    'pH लघुगणकीय है: एक इकाई का अंतर H⁺ सांद्रता में दस गुना अंतर है।|pH is logarithmic: one unit means a tenfold change in H⁺ concentration.')];
})();

/* 10. नाइट्रोजन चक्र */
S[10] = [F('मृदा में नाइट्रोजन चक्र|The nitrogen cycle in soil', 700, 330, [
  r(250, 10, 200, 46, 'fl lt c0', 8), t(350, 39, 'n2', 'b'),
  r(20, 140, 190, 50, 'fl lt c6', 8), t(115, 170, 'pl', 'b'),
  r(255, 250, 190, 50, 'fl lt c4', 8), t(350, 280, 'nh', 'b'),
  r(490, 140, 190, 50, 'fl lt c1', 8), t(585, 170, 'no', 'b'),
  a(262, 52, 150, 138), t(186, 84, 'fx', 'r s'),
  a(130, 192, 262, 262), t(176, 250, 'mi', 'r s'),
  a(440, 262, 560, 192), t(512, 250, 'nt', 'l s'),
  a(488, 165, 212, 165), t(350, 156, 'up', 's'),
  a(560, 138, 440, 52), t(518, 84, 'dn', 'l s'),
  a(640, 192, 640, 290), t(696, 312, 'lc', 'r s')
], {n2:'वायुमंडलीय N₂|Atmospheric N₂', pl:'पौधे व कार्बनिक N|Plants & organic N', nh:'अमोनियम NH₄⁺|Ammonium NH₄⁺', no:'नाइट्रेट NO₃⁻|Nitrate NO₃⁻',
  fx:'स्थिरीकरण (राइज़ोबियम)|Fixation (Rhizobium)', mi:'खनिजीकरण|Mineralisation', nt:'नाइट्रीकरण|Nitrification',
  up:'पौधों द्वारा ग्रहण|Plant uptake', dn:'विनाइट्रीकरण|Denitrification', lc:'निक्षालन → भूजल|Leaching → groundwater'},
  'विनाइट्रीकरण जलभराव (अवायवीय दशा) में होता है और N₂O जैसी ग्रीनहाउस गैस भी छोड़ता है।|Denitrification occurs under waterlogging (anaerobic conditions) and also releases N₂O, a greenhouse gas.')];

/* 11. कटिबंधीय मृदाओं का ध्रुव से विषुवत तक क्रम */
(function(){
  var s = [['z1', 'v1', 'fl lt c0', 0.4], ['z2', 'v2', 'fl lt c7', 0.75], ['z3', 'v3', 'fl lt c3', 0.6], ['z4', 'v4', 'fl c0', 0.3],
    ['z5', 'v5', 'fl lt c4', 0.2], ['z6', 'v6', 'fl lt c4', 0.05], ['z7', 'v7', 'fl lt c2', 0.7], ['z8', 'v8', 'fl c2', 1]], parts = [], d = '';
  s.forEach(function(q, i){
    var x0 = 10 + i * 90, cx = x0 + 44;
    parts.push(r(x0, 50, 88, 66, q[2], 6), t(cx, 78, q[0], 's b'), t(cx, 100, q[1], 's'));
    d += (i ? 'L' : 'M') + cx + ' ' + f1(214 - q[3] * 60);
  });
  parts.push(t(10, 26, 'po', 'l b'), t(730, 26, 'eq', 'r b'), a(90, 21, 650, 21),
    l(10, 214, 730, 214, 't'), p(d, 'sk c1'), t(10, 144, 'lh', 'l s'));
  S[11] = [F('कटिबंधीय मृदाएँ: ध्रुव से विषुवत रेखा तक|Zonal soils from the pole to the equator', 740, 228, parts,
    {z1:'टुंड्रा|Tundra', v1:'काई, लाइकेन|Moss, lichen', z2:'पॉडज़ोल|Podzol', v2:'टैगा वन|Taiga', z3:'भूरी वन|Brown forest', v3:'पर्णपाती वन|Deciduous',
      z4:'चर्नोज़म|Chernozem', v4:'स्टेपी घास|Steppe', z5:'चेस्टनट|Chestnut', v5:'शुष्क घास|Dry grass', z6:'मरुस्थलीय|Desert', v6:'मरुस्थल|Desert',
      z7:'लाल-पीली|Red-yellow', v7:'उपोष्ण वन|Subtropical', z8:'लैटेराइट|Laterite', v8:'वर्षा वन|Rainforest',
      po:'ध्रुव|Pole', eq:'विषुवत रेखा|Equator', lh:'निक्षालन की सापेक्ष तीव्रता|Relative intensity of leaching'},
    'यह सरलीकृत क्रम है; महाद्वीपों पर समुद्र से दूरी और ऊँचाई इसे बदल देती है। पर्वतों पर ऊँचाई के साथ भी ऐसा ही क्रम मिलता है।|A simplified sequence; distance from the sea and altitude modify it. Mountains show a similar sequence with height.')];
})();

/* 12. USDA के बारह गण */
(function(){
  var o = [['Entisols', 'ent', 'o1', 'fl lt c3'], ['Inceptisols', 'ept', 'o2', 'fl lt c3'], ['Andisols', 'and', 'o3', 'fl lt c0'], ['Gelisols', 'el', 'o4', 'fl lt c1'],
    ['Histosols', 'ist', 'o5', 'fl lt c6'], ['Aridisols', 'id', 'o6', 'fl lt c4'], ['Vertisols', 'ert', 'o7', 'fl c0'], ['Mollisols', 'oll', 'o8', 'fl lt c7'],
    ['Alfisols', 'alf', 'o9', 'fl lt c2'], ['Spodosols', 'od', 'o10', 'fl lt c5'], ['Ultisols', 'ult', 'o11', 'fl c2'], ['Oxisols', 'ox', 'o12', 'fl c8']], parts = [];
  o.forEach(function(q, i){
    var x0 = 10 + (i % 4) * 172, y0 = 10 + Math.floor(i / 4) * 72;
    parts.push(r(x0, y0, 164, 62, q[3], 6), x(x0 + 82, y0 + 26, q[0] + ' (-' + q[1] + ')', 'b'), t(x0 + 82, y0 + 48, q[2], 's'));
  });
  parts.push(a(20, 236, 680, 236), t(20, 256, 'lo', 'l s'), t(680, 256, 'hi', 'r s'));
  S[12] = [F('USDA मृदा वर्गिकी के बारह गण|The twelve orders of USDA Soil Taxonomy', 700, 264, parts,
    {o1:'नवीन; जलोढ़, टिब्बे|Young; alluvium, dunes', o2:'प्रारंभिक; गंगा मैदान|Early; Ganga plain', o3:'ज्वालामुखी राख|Volcanic ash', o4:'स्थायी तुषार|Permafrost',
      o5:'कार्बनिक, पीट|Organic, peat', o6:'शुष्क; थार, लद्दाख|Arid; Thar, Ladakh', o7:'दरारें; काली मृदा|Cracking; black soil', o8:'घास-मैदान, गहरा ह्यूमस|Grassland, deep humus',
      o9:'Bt, क्षार अधिक; लाल मृदा|Bt, high bases; red soil', o10:'पॉडज़ोल; टैगा|Podzols; taiga', o11:'Bt, क्षार कम; केरल|Bt, low bases; Kerala', o12:'ऑक्साइड; अमेज़न|Oxides; Amazon',
      lo:'कम विकसित|Weakly developed', hi:'अत्यधिक अपक्षयित|Highly weathered'},
    'क्रम मोटे तौर पर विकास की मात्रा दिखाता है; Andisols, Gelisols और Histosols विशेष मूल पदार्थ या दशा से पहचाने जाते हैं।|The order roughly shows degree of development; Andisols, Gelisols and Histosols are defined by special parent material or conditions.')];
})();

/* 13. कैटेना */
S[13] = [F('कैटेना: ढाल की स्थिति के अनुसार मृदाओं का क्रम|The catena: soils in sequence down a slope', 720, 335, [
  p('M20 90L140 90Q195 88 220 98L400 205Q450 250 520 262L700 270L700 285L20 285Z', 'fl lt c0'),
  p('M20 50L140 50Q195 52 220 80L400 180Q450 205 520 212L700 216L700 270L520 262Q450 250 400 205L220 98Q195 88 140 90L20 90Z', 'fl c4'),
  e(610, 244, 80, 12, 'fl lt ns c1'),
  t(80, 22, 's1', 'b'), t(80, 40, 'd1', 's'),
  t(300, 60, 's2', 'b'), t(300, 78, 'd2', 's'),
  t(430, 140, 's3', 'b'), t(430, 158, 'd3', 's'),
  t(520, 178, 's4', 'b'), t(510, 194, 'd4', 's'),
  t(650, 180, 's5', 'b'), t(715, 196, 'd5', 'r s'),
  t(60, 272, 'br', 'l s'), t(610, 248, 'gl', 's'),
  a(40, 305, 700, 305), t(370, 325, 'tr', 's')
], {s1:'शिखर|Summit', d1:'स्थिर, सुअपवाहित|Stable, well-drained', s2:'स्कंध|Shoulder', d2:'अपरदन सर्वाधिक|Most erosion',
  s3:'पृष्ठ ढाल|Backslope', d3:'तीव्र, पतली मृदा|Steep, thin soil', s4:'पाद ढाल|Footslope', d4:'जमाव, गहरी|Deposition, deep',
  s5:'पादतल|Toeslope', d5:'जलभराव, ग्ले|Wet, gley', br:'आधार शैल|Bedrock', gl:'ग्ले क्षेत्र|Gley zone',
  tr:'ढाल के नीचे: गहराई, मृत्तिका, नमी, लवण ↑; जल-निकास ↓|Downslope: depth, clay, moisture, salts ↑; drainage ↓'},
  'दक्षिण भारत में पहाड़ी पर लाल मृदा और घाटी में काली मृदा का क्रम कैटेना का उदाहरण है।|Red soils on hills and black soils in valleys in South India are an example of a catena.')];

/* 14. USLE */
(function(){
  var f = [['R', 'r', 'rs', 'c1'], ['K', 'k', 'ks', 'c2'], ['LS', 'ls', 'lss', 'c7'], ['C', 'cc', 'cs', 'c6'], ['P', 'pp', 'pss', 'c4']], tx = [270, 310, 350, 390, 430], parts = [];
  f.forEach(function(q, i){
    var x0 = 10 + i * 140, cx = x0 + 60;
    parts.push(r(x0, 20, 120, 72, 'fl lt ' + q[3], 8), x(cx, 46, q[0], 'h'), t(cx, 66, q[1], 's'), t(cx, 84, q[2], 's'), a(cx, 94, tx[i], 148));
    if (i < 4) parts.push(x(x0 + 130, 62, '×', 'h'));
  });
  parts.push(r(200, 150, 300, 54, 'fl c2', 8), x(350, 174, 'A = R × K × LS × C × P', 'b'), t(350, 194, 'a', 's'), t(350, 228, 'g', 's'));
  S[14] = [F('सार्वत्रिक मृदा ह्रास समीकरण (USLE) और GIS|The Universal Soil Loss Equation (USLE) in GIS', 700, 240, parts,
    {r:'वर्षा अपरदनकारिता|Rain erosivity', rs:'वर्षा आँकड़े|Rainfall data', k:'मृदा अपरदनीयता|Soil erodibility', ks:'मृदा मानचित्र|Soil map',
      ls:'ढाल कारक|Slope factor', lss:'DEM|DEM', cc:'आवरण प्रबंधन|Cover management', cs:'NDVI, भूमि उपयोग|NDVI, land use',
      pp:'संरक्षण पद्धति|Support practice', pss:'क्षेत्र सर्वेक्षण|Field survey',
      a:'वार्षिक मृदा ह्रास (टन/हे./वर्ष)|Annual soil loss (t/ha/yr)',
      g:'GIS में प्रत्येक कारक की रास्टर परत को गुणा करके अपरदन-जोखिम मानचित्र|In GIS the factor raster layers are multiplied to give an erosion-risk map'},
    'C और P कारक 0 से 1 के बीच होते हैं: घना वन और सीढ़ीदार खेत अपरदन को बहुत घटाते हैं।|C and P range from 0 to 1: dense forest and terracing cut erosion sharply.')];
})();

/* 15. मृदा अवनयन के प्रकार */
(function(){
  var b = [['ph', 'c2', ['p1', 'p2', 'p3', 'p4']], ['ch', 'c7', ['q1', 'q2', 'q3', 'q4']], ['bi', 'c6', ['b1', 'b2', 'b3', 'b4']]], parts = [r(250, 10, 200, 40, 'fl c8', 8), t(350, 36, 'rt', 'b'), l(350, 50, 350, 64), l(120, 64, 580, 64)];
  b.forEach(function(q, i){
    var cx = 120 + i * 230;
    parts.push(l(cx, 64, cx, 80), r(cx - 100, 80, 200, 40, 'fl lt ' + q[1], 8), t(cx, 106, q[0], 'b'));
    q[2].forEach(function(k, j){ parts.push(t(cx, 148 + j * 22, k, 's')); });
  });
  parts.push(t(350, 250, 'cz', 's'));
  S[15] = [F('मृदा अवनयन के प्रकार|Types of soil degradation', 700, 262, parts,
    {rt:'मृदा अवनयन|Soil degradation', ph:'भौतिक|Physical', ch:'रासायनिक|Chemical', bi:'जैविक|Biological',
      p1:'जल व पवन अपरदन|Water & wind erosion', p2:'संहनन, पपड़ी|Compaction, crusting', p3:'जलभराव|Waterlogging', p4:'नगरीय ढकाव|Urban sealing',
      q1:'लवणीकरण, क्षारीकरण|Salinity, sodicity', q2:'अम्लीकरण|Acidification', q3:'पोषक तत्व ह्रास|Nutrient depletion', q4:'प्रदूषण (भारी धातु)|Pollution (heavy metals)',
      b1:'कार्बनिक पदार्थ ह्रास|Loss of organic matter', b2:'जैव-विविधता ह्रास|Loss of biodiversity', b3:'पराली जलाना|Stubble burning', b4:'अति रसायन उपयोग|Excess chemicals',
      cz:'कारण: वनोन्मूलन, अति-चराई, अनुचित कृषि व सिंचाई, खनन, नगरीकरण + प्राकृतिक कारक|Causes: deforestation, overgrazing, poor farming and irrigation, mining, urbanisation + natural factors'},
    'भारत में 2018-19 में लगभग 97.85 मिलियन हेक्टेयर (29.7%) भूमि अवनयन से प्रभावित थी (इसरो एटलस, 2021)।|About 97.85 million ha (29.7%) of India was affected by land degradation in 2018-19 (ISRO atlas, 2021).')];
})();

/* 16. जलागम-आधारित मृदा संरक्षण */
(function(){
  var parts = [p('M20 60L130 60L140 95L200 95L210 130L280 130L290 165L360 165L370 200L548 200Q600 240 652 200L700 200L700 270L20 270Z', 'fl lt c4'),
    p('M548 200Q600 240 652 200Z', 'wt')];
  [40, 70, 100].forEach(function(gx){ parts.push(l(gx, 60, gx, 42, 'k'), c(gx, 34, 11, 'fl c6')); });
  [[192, 89], [272, 124], [352, 159]].forEach(function(q){ parts.push(r(q[0], q[1], 9, 6, 'fl c2', 2)); });
  for (var gx = 390; gx <= 530; gx += 14) parts.push(l(gx, 200, gx, 188, 'sk c6'));
  parts.push(t(70, 18, 'f', 'b'), t(250, 76, 'tr', 'b'), t(250, 56, 'trs', 's'), t(460, 170, 'cf', 'b'), t(460, 150, 'cfs', 's'),
    t(600, 258, 'fp', 'b'), t(680, 24, 'rv', 'r s'));
  S[16] = [F('जलागम-आधारित संरक्षण: शिखर से घाटी तक|Watershed-based conservation: from ridge to valley', 720, 280, parts,
    {f:'वनीकरण|Afforestation', tr:'सीढ़ीदार खेत व मेड़|Terraces & bunds', trs:'यांत्रिक उपाय|Mechanical measures',
      cf:'समोच्च खेती, पलवार|Contour farming, mulch', cfs:'कृषि-शस्य उपाय|Agronomic measures', fp:'खेत-तालाब|Farm pond',
      rv:'शिखर → घाटी|Ridge → valley'},
    'उपचार ऊपर से नीचे की ओर किया जाता है: ऊपर वन, बीच में मेड़ और सीढ़ीदार खेत, नीचे जल-संचयन और खेती।|Treatment proceeds from top to bottom: forest above, bunds and terraces in the middle, water harvesting and farming below.')];
})();
})(window.BHUGOL = window.BHUGOL || {});
