/* भूगोल अध्ययन — अदर पेपर सिलेबस, पवन भू-आकृति विज्ञान (aeo): टॉपिक-वार चित्र (टॉपिक 0–15)।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, ac = K.ac, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v, puff = K.puff;
var R = B.FIGS.aeo = B.FIGS.aeo || [];
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }
function dots(list, rad){ return list.map(function(q){ return c(q[0], q[1], rad || 2.2, 'dt'); }).join(''); }

/* 0. पवन कब प्रभावी है और पवन पर्यावरण */
R[0] = [F('प्रभावी पवन क्रिया की दशाएँ और पवन पर्यावरण|Conditions for effective wind action and aeolian environments', 720, 320, [
  t(360, 24, 'h', 'b'),
  r(10, 36, 165, 46, 'fl lt c1', 6), t(92, 64, 'c1'),
  r(190, 36, 165, 46, 'fl lt c4', 6), t(272, 64, 'c2'),
  r(370, 36, 165, 46, 'fl lt c6', 6), t(452, 64, 'c3'),
  r(550, 36, 165, 46, 'fl lt c2', 6), t(632, 64, 'c4'),
  a(92, 82, 250, 116), a(272, 82, 320, 116), a(452, 82, 400, 116), a(632, 82, 470, 116),
  r(170, 118, 380, 50, 'fl c4', 8), t(360, 140, 'm', 'b'), t(360, 160, 'm2', 's'),
  a(360, 168, 360, 196), t(360, 214, 'e', 'b'),
  r(10, 226, 165, 36, 'bx', 6), t(92, 249, 'e1'),
  r(190, 226, 165, 36, 'bx', 6), t(272, 249, 'e2'),
  r(370, 226, 165, 36, 'bx', 6), t(452, 249, 'e3'),
  r(550, 226, 165, 36, 'bx', 6), t(632, 249, 'e4'),
  r(100, 272, 165, 36, 'bx', 6), t(182, 295, 'e5'),
  r(280, 272, 165, 36, 'bx', 6), t(362, 295, 'e6'),
  r(460, 272, 165, 36, 'bx', 6), t(542, 295, 'e7')
], {h:'प्रभावी पवन क्रिया की दशाएँ|Conditions for effective wind action',
  c1:'तेज़ व बार-बार पवन|Strong, frequent winds', c2:'सूखे, ढीले, महीन कण|Dry, loose, fine grains', c3:'विरल या शून्य वनस्पति|Sparse or no vegetation', c4:'शुष्क/अर्ध-शुष्क जलवायु|Arid / semi-arid climate',
  m:'पवन: एक भू-आकृतिक कारक|Wind as a geomorphic agent', m2:'अपरदन · परिवहन · निक्षेपण|Erosion · transport · deposition',
  e:'पवन पर्यावरण|Aeolian environments',
  e1:'उष्ण मरुस्थल|Hot deserts', e2:'शीत मरुस्थल|Cold deserts', e3:'तटीय क्षेत्र|Coasts', e4:'परिहिमनद क्षेत्र|Periglacial areas',
  e5:'नदी तल व सूखी झीलें|River beds, dry lakes', e6:'जुते हुए खेत|Ploughed farmland', e7:'अन्य ग्रह (मंगल, टाइटन)|Mars, Titan (planets)'},
  'ये चारों दशाएँ जितनी अधिक एक साथ मिलती हैं, पवन उतनी ही प्रभावी होती है; इसीलिए पवन क्रिया केवल मरुस्थलों तक सीमित नहीं है।|The more these four conditions occur together, the more effective wind becomes; that is why wind action is not confined to deserts.')];

/* 1. हैडली कोशिका और उपोष्ण उच्च दाब में मरुस्थल */
R[1] = [F('हैडली कोशिका और उष्ण मरुस्थलों की स्थिति|The Hadley cell and the location of hot deserts', 720, 330, [
  p('M0 262L720 262L720 276L0 276Z', 'fl lt c3'),
  r(267, 254, 155, 10, 'fl c4'),
  puff(130, 96, 1.2), l(112, 112, 106, 134, 't'), l(128, 112, 122, 134, 't'), l(144, 112, 138, 134, 't'),
  a(70, 240, 70, 70), a(84, 56, 356, 56), a(370, 72, 370, 236), a(356, 246, 86, 246), a(386, 246, 640, 246),
  t(220, 44, 'up', 's'), t(220, 150, 'hc', 'h'), t(225, 238, 'tw', 's'), t(515, 238, 'we', 's'),
  v(56, 160, 'ri', 's'), v(392, 160, 'sk', 's'),
  l(70, 262, 70, 274), l(370, 262, 370, 274), l(680, 262, 680, 274),
  t(70, 294, 'eq', 'b'), t(370, 294, 's30', 'b'), t(680, 294, 's60'),
  t(345, 318, 'ds', 's')
], {up:'ऊपरी वायु ध्रुव की ओर|Poleward flow aloft', hc:'हैडली कोशिका|Hadley cell', tw:'व्यापारिक पवनें (धरातल)|Trade winds (surface)', we:'पछुआ पवनें|Westerlies',
  ri:'उठती वायु: निम्न दाब, वर्षा|Rising air: low pressure, rain', sk:'अवतलित शुष्क वायु: उच्च दाब|Sinking dry air: high pressure',
  eq:'भूमध्य रेखा 0°|Equator 0°', s30:'30° अक्षांश|30° latitude', s60:'60°|60°', ds:'उष्ण मरुस्थल (लगभग 20°–35°)|Hot deserts (about 20°–35°)'},
  'उपोष्ण उच्च दाब पेटी में नीचे उतरती वायु गर्म और शुष्क होती है, इसलिए बादल नहीं बनते। ठंडी महासागरीय धाराएँ, वृष्टि-छाया और समुद्र से दूरी भी मरुस्थल बनाती हैं।|Air sinking in the subtropical high is warmed and dried, so clouds do not form. Cold ocean currents, rain shadows and distance from the sea also create deserts.')];

/* 2. देहली वेग और कण आकार (बैगनॉल्ड वक्र) */
(function(){
  function X(d){ return 80 + 200 * Math.log(d / 0.01) / Math.LN10; }
  function Y(u){ return 260 - u * 300; }
  function curve(list){ return list.map(function(q, i){ return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + Y(q[1]).toFixed(1); }).join(''); }
  var fluid = [[0.01, 0.5], [0.02, 0.35], [0.05, 0.22], [0.08, 0.19], [0.1, 0.19], [0.2, 0.23], [0.5, 0.34], [1, 0.47], [2, 0.66]];
  var impact = [[0.08, 0.15], [0.1, 0.152], [0.2, 0.184], [0.5, 0.27], [1, 0.376], [2, 0.53]];
  R[2] = [F('देहली वेग और कण आकार का संबंध|Threshold velocity and grain size', 720, 330, [
    r(X(0.0625), 30, X(2) - X(0.0625), 230, 'fl lt c4 ns'),
    l(80, 30, 80, 260), l(80, 260, 600, 260),
    l(74, Y(0.2), 80, Y(0.2)), l(74, Y(0.4), 80, Y(0.4)), l(74, Y(0.6), 80, Y(0.6)),
    x(68, Y(0.2) + 5, '0.2', 'r s'), x(68, Y(0.4) + 5, '0.4', 'r s'), x(68, Y(0.6) + 5, '0.6', 'r s'),
    l(X(0.01), 260, X(0.01), 266), l(X(0.1), 260, X(0.1), 266), l(X(1), 260, X(1), 266), l(X(2), 260, X(2), 266),
    x(X(0.01), 282, '0.01'), x(X(0.1), 282, '0.1'), x(X(1), 282, '1'), x(X(2), 282, '2'),
    p(curve(fluid), 'sk c8'), p(curve(impact), 'sk c1 d'),
    l(X(0.08), 60, X(0.08), 258, 't d'),
    t(X(0.08), 52, 'mn', 's'),
    t(150, 90, 'co', 's'), t(150, 108, 'co2', 's'),
    t(X(0.25), 245, 'sd', 'b'),
    r(558, 60, 18, 4, 'fl c8 ns'), t(582, 66, 'f1', 'l s'),
    p('M558 92L576 92', 'sk c1 d'), t(582, 96, 'f2', 'l s'),
    t(340, 306, 'xa', 's'), v(24, 145, 'ya', 's')
  ], {mn:'सबसे आसान गति: ~0.06–0.1 मिमी|Easiest to move: ~0.06–0.1 mm', co:'महीन कण: संसंजन|Fine grains: cohesion', co2:'के कारण ऊँची देहली|raises the threshold', sd:'रेत|Sand',
    f1:'तरल देहली|Fluid threshold', f2:'प्रभाव देहली|Impact threshold',
    xa:'कण का व्यास (मिमी, लघुगणकीय मापक)|Grain diameter (mm, log scale)', ya:'देहली अपरूपण वेग u*t (मी/से)|Threshold shear velocity u*t (m/s)'},
    'मोटे कणों को भार के कारण और बहुत महीन कणों को आपसी संसंजन व चिकनी सतह के कारण अधिक वेग चाहिए। गति आरंभ होने के बाद उछलते कणों के आघात से कम वेग (प्रभाव देहली) पर भी परिवहन चलता रहता है।|Coarse grains need more speed because of their weight, very fine ones because of cohesion and a smooth surface. Once motion starts, impacts of saltating grains keep transport going at a lower speed (the impact threshold).')];
})();

/* 3. पवन परिवहन की विधियाँ */
R[3] = [F('पवन द्वारा परिवहन की विधियाँ|Modes of aeolian transport', 720, 300, [
  a(200, 30, 420, 30), t(310, 22, 'w', 's'),
  p('M0 250L720 250L720 300L0 300Z', 'fl lt c4'),
  t(20, 96, 'su', 'l b'), t(20, 116, 'su2', 'l s'),
  p('M180 100Q250 70 320 100T460 100T600 100T700 96', 'sk c2 d'),
  dots([[200, 92], [262, 82], [330, 100], [400, 112], [470, 100], [540, 88], [610, 100], [680, 98]]),
  t(20, 186, 'sa', 'l b'), t(20, 206, 'sa2', 'l s'),
  ac('M180 248Q215 160 260 248', 'm2'), ac('M260 248Q300 170 345 248', 'm2'), ac('M345 248Q385 165 430 248', 'm2'),
  c(230, 182, 4, 'fl c4'), c(320, 190, 4, 'fl c4'), c(400, 186, 4, 'fl c4'),
  ac('M470 248Q485 232 500 248', 'm3'), ac('M500 248Q515 234 530 248', 'm3'), ac('M530 248Q545 232 560 248', 'm3'),
  c(610, 240, 9, 'fl c0'), c(668, 240, 9, 'fl c0'), a(598, 222, 636, 222), a(656, 222, 694, 222),
  t(515, 276, 're', 's'), t(640, 276, 'cr', 's')
], {w:'पवन|Wind', su:'निलंबन|Suspension', su2:'गाद-मृत्तिका < 0.06 मिमी|Silt & clay < 0.06 mm',
  sa:'उत्परिवर्तन (साल्टेशन)|Saltation', sa2:'रेत 0.06–0.5 मिमी (~75%)|Sand 0.06–0.5 mm (~75%)',
  re:'रेप्टेशन: छोटी उछाल|Reptation: short hops', cr:'सतह विसर्पण: 0.5–2 मिमी|Surface creep: 0.5–2 mm'},
  'उछलते कण धरातल पर गिरकर दूसरे कणों को उछालते (रेप्टेशन) और बड़े कणों को धकेलते (विसर्पण) हैं; अधिकांश रेत धरातल से 1 मीटर के भीतर चलती है।|Falling saltating grains splash others into short hops (reptation) and push larger ones along (creep); most sand moves within a metre of the ground.')];

/* 4. पवन अपरदन की प्रक्रियाएँ */
R[4] = [F('पवन अपरदन की तीन प्रक्रियाएँ|The three processes of wind erosion', 720, 290, [
  g(0, 0, [
    t(115, 36, 'd1', 'b'), t(115, 56, 'd2', 's'),
    a(20, 100, 120, 100),
    p('M10 200L80 200Q115 232 150 200L220 200L220 250L10 250Z', 'fl lt c4'),
    e(95, 212, 7, 4, 'fl c0'), e(122, 218, 7, 4, 'fl c0'), e(140, 208, 6, 4, 'fl c0'),
    a(100, 205, 110, 150), a(128, 208, 145, 155),
    dots([[106, 168], [112, 182], [140, 172], [134, 190], [150, 140]], 2),
    t(115, 275, 'd3', 's')
  ]),
  l(237, 30, 237, 280, 't'),
  g(245, 0, [
    t(115, 36, 'b1', 'b'), t(115, 56, 'b2', 's'),
    l(0, 250, 230, 250),
    p('M90 250Q104 225 96 200L92 140Q120 110 165 125L178 200Q168 225 182 250Z', 'fl c0'),
    a(10, 236, 84, 236), a(10, 216, 88, 216), a(10, 196, 88, 196),
    dots([[30, 236], [55, 236], [40, 216], [65, 216], [35, 196]], 2.4),
    t(115, 275, 'b3', 's')
  ]),
  l(482, 30, 482, 280, 't'),
  g(490, 0, [
    t(115, 36, 'c1', 'b'), t(115, 56, 'c2', 's'),
    p('M40 150L65 135L82 160L60 182L36 170Z', 'fl c4'), p('M150 140L178 150L172 178L142 176L136 155Z', 'fl c4'),
    a(84, 160, 106, 160), a(134, 162, 112, 162),
    a(110, 190, 110, 212), c(110, 232, 16, 'fl c4'),
    t(115, 275, 'c3', 's')
  ])
], {d1:'अपवाहन|Deflation', d2:'ढीले महीन कणों को उठाना|Lifting of loose fine grains', d3:'गर्त और कुट्टिम बनते हैं|Makes hollows and pavements',
  b1:'अपघर्षण|Abrasion', b2:'उड़ती रेत से घिसाई|Sandblasting by moving grains', b3:'धरातल से ~1 मी तक सर्वाधिक|Strongest within ~1 m of ground',
  c1:'सन्निघर्षण|Attrition', c2:'कण आपस में टकराते हैं|Grains strike each other', c3:'गोल, पाले जैसे कण|Rounded, frosted grains'})];

/* 5. पवन अपरदन से निर्मित स्थलरूप */
R[5] = [
  F('अपघर्षण से बने स्थलरूप|Landforms of abrasion', 720, 290, [
    g(0, 0, [
      t(115, 36, 'm1', 'b'),
      l(0, 250, 230, 250),
      p('M95 250Q108 215 104 180Q80 170 70 140Q80 105 120 100Q165 105 172 140Q160 170 136 180Q132 215 145 250Z', 'fl c2'),
      a(10, 232, 88, 232), a(10, 212, 92, 212),
      t(115, 275, 'm2', 's')
    ]),
    l(237, 30, 237, 280, 't'),
    g(245, 0, [
      t(115, 36, 'z1', 'b'),
      l(0, 250, 230, 250),
      r(18, 110, 80, 24, 'fl dk c0'), p('M24 134L92 134L86 250L30 250Z', 'fl lt c2'),
      r(132, 110, 80, 24, 'fl dk c0'), p('M138 134L206 134L200 250L144 250Z', 'fl lt c2'),
      t(115, 94, 'z2', 's'), l(80, 98, 70, 110, 't'), l(150, 98, 160, 110, 't'),
      t(115, 196, 'z3', 's'), t(115, 240, 'z4', 's'),
      t(115, 275, 'z5', 's')
    ]),
    l(482, 30, 482, 280, 't'),
    g(490, 0, [
      t(115, 36, 'y1', 'b'),
      a(10, 96, 100, 96),
      l(0, 250, 230, 250),
      p('M15 250Q26 172 66 160Q140 166 222 250Z', 'fl c2'),
      t(60, 148, 'y2', 's'), t(170, 196, 'y3', 's'),
      t(115, 275, 'y4', 's')
    ])
  ], {m1:'छत्रक शिला|Mushroom rock', m2:'नीचे से अधिक घिसी, पतली गर्दन|Base cut thin by abrasion',
    z1:'ज्यूजेन|Zeugen', z2:'कठोर शीर्ष परत|Hard cap rock', z3:'कोमल शैल|Soft rock', z4:'खाँचा|Furrow', z5:'मेज़नुमा कटकें|Tabular ridges',
    y1:'यारडांग|Yardang', y2:'कुंद मुख|Blunt end', y3:'पतली पूँछ|Tapering tail', y4:'पवन के समांतर सुव्यवस्थित कटक|Streamlined ridge parallel to wind'},
    'ज्यूजेन क्षैतिज कठोर-कोमल परतों में बनते हैं, जबकि यारडांग ऊर्ध्वाधर परतों के पवन के समांतर होने पर।|Zeugen form in horizontal hard and soft layers, yardangs where vertical bands run parallel to the wind.'),
  F('अपवाहन से बने स्थलरूप और वेंटिफ़ैक्ट|Landforms of deflation, and ventifacts', 720, 300, [
    a(20, 50, 200, 50), t(110, 40, 'w', 's'),
    p('M0 170L120 170Q180 252 260 252Q330 252 380 170L470 170L470 290L0 290Z', 'fl lt c4'),
    e(14, 166, 9, 5, 'fl c0'), e(34, 166, 9, 5, 'fl c0'), e(54, 166, 9, 5, 'fl c0'), e(74, 166, 9, 5, 'fl c0'), e(94, 166, 9, 5, 'fl c0'), e(112, 167, 8, 5, 'fl c0'),
    l(0, 236, 470, 236, 't d'),
    e(262, 244, 52, 7, 'wt'),
    l(330, 214, 330, 186), c(330, 180, 10, 'fl c6'), l(205, 222, 205, 196), c(205, 190, 9, 'fl c6'),
    t(98, 124, 'p1', 'b'), t(98, 144, 'p2', 's'),
    t(312, 120, 'h1', 'b'), t(312, 140, 'h2', 's'),
    t(420, 228, 'wt', 's'),
    l(482, 30, 482, 290, 't'),
    t(605, 60, 'v0', 'b'),
    a(500, 150, 530, 175),
    p('M510 230L556 184L618 204L600 234L520 236Z', 'fl c0'), l(556, 184, 540, 232, 't'),
    p('M640 232L672 172L708 232Z', 'fl c0'), l(672, 172, 674, 232, 't'),
    t(560, 262, 'v1', 's'), t(640, 284, 'v2', 's')
  ], {w:'पवन|Wind', p1:'मरुस्थलीय कुट्टिम (रेग)|Desert pavement (reg)', p2:'महीन कण उड़े, कंकड़ बचे|Fines blown off, pebbles left',
    h1:'अपवाहन गर्त|Deflation hollow', h2:'भौम जल तक पहुँचे तो मरूद्यान|Oasis where water table is reached', wt:'भौम जल स्तर|Water table',
    v0:'वेंटिफ़ैक्ट|Ventifacts', v1:'आइनकांटर (एक फलक)|Einkanter (one facet)', v2:'ड्राइकांटर (तीन फलक)|Dreikanter (3 facets)'},
    'अपवाहन गर्त तब तक गहरा होता है जब तक भौम जल स्तर, कंकड़ों की परत या कठोर चट्टान न आ जाए।|A deflation hollow deepens until the water table, a pebble layer or hard rock is reached.')
];

/* 6. धूल: स्रोत, परिवहन, निक्षेपण */
R[6] = [F('धूल का उत्सर्जन, परिवहन और निक्षेपण|Dust emission, transport and deposition', 720, 300, [
  p('M0 240L430 240L430 300L0 300Z', 'fl lt c4'), r(430, 240, 290, 60, 'wt'),
  p('M60 232Q100 120 220 92Q400 62 700 70L700 112Q450 112 300 150Q180 190 150 236Z', 'fl lt c2 ns'),
  e(95, 240, 60, 6, 'fl c0'),
  ac('M50 236Q62 220 74 236', 'm2'), ac('M80 236Q92 218 104 236', 'm2'), ac('M110 236Q122 220 134 236', 'm2'),
  a(150, 200, 180, 150),
  a(260, 96, 600, 76),
  a(250, 150, 258, 234), a(330, 140, 340, 234),
  puff(640, 40, 1.1, 'fl lt ns c0'), l(628, 58, 620, 232, 't'), l(646, 58, 638, 232, 't'), l(664, 58, 656, 232, 't'),
  a(560, 112, 570, 236),
  t(330, 40, 'tr', 'b'), t(330, 62, 'tr2', 's'),
  t(95, 266, 'src', 's'), t(95, 284, 'src2', 's'),
  t(130, 172, 'sb', 'r s'),
  t(290, 266, 'co', 's'), t(290, 284, 'co2', 's'),
  t(575, 266, 'fi', 's'), t(575, 284, 'fi2', 's')
], {tr:'लंबी दूरी का परिवहन|Long-range transport', tr2:'हज़ारों किमी तक|Over thousands of km',
  src:'स्रोत: सूखी झील (प्लाया)|Source: dry lake (playa)', src2:'जैसे बोडेले, थार|e.g. Bodélé, Thar', sb:'उछलते रेत कण धूल उठाते हैं|Saltating sand lifts dust',
  co:'मोटी धूल (20–60 µm) पास गिरती|Coarse dust (20–60 µm) falls near', co2:'→ लोएस|→ loess',
  fi:'महीन धूल (< 10 µm) दूर|Fine dust (< 10 µm) travels far', fi2:'शुष्क व वर्षा द्वारा निक्षेपण|Dry and wet (rain) deposition'},
  'महीन कण आपस में चिपके रहते हैं, इसलिए वे प्रायः सीधे नहीं उठते; उछलते रेत कणों का आघात उन्हें मुक्त करता है।|Fine particles stick together and seldom lift directly; impacts of saltating sand set them free.')];

/* 7. लोएस */
R[7] = [F('लोएस का निर्माण और लोएस–पुरामृदा क्रम|Formation of loess and the loess–palaeosol sequence', 720, 310, [
  p('M0 110L60 110Q92 150 110 200L0 200Z', 'fl lt c1'),
  p('M0 200L470 200L470 290L0 290Z', 'fl lt c3'),
  p('M110 200Q130 196 150 200', 'sk c1'), p('M112 204Q135 210 160 203', 'sk c1'), p('M118 196Q136 190 156 196', 'sk c1'),
  p('M170 200Q250 156 310 160Q400 170 470 190L470 200Z', 'fl c4'),
  a(90, 76, 340, 76), dots([[130, 92], [180, 86], [230, 96], [280, 88], [320, 100]]),
  t(40, 98, 'g', 's'), t(215, 66, 'w', 's'),
  t(130, 228, 'o', 's'), t(320, 150, 'l', 'b'), t(330, 228, 'th', 's'),
  l(492, 20, 492, 300, 't'),
  t(600, 26, 'c0', 'b'),
  r(520, 40, 70, 34, 'fl c4'), r(520, 74, 70, 16, 'fl dk c2'),
  r(520, 90, 70, 40, 'fl c4'), r(520, 130, 70, 16, 'fl dk c2'),
  r(520, 146, 70, 44, 'fl c4'), r(520, 190, 70, 16, 'fl dk c2'),
  r(520, 206, 70, 50, 'fl c4'),
  l(590, 58, 604, 58, 't'), t(608, 54, 'c1', 'l s'), t(608, 73, 'c1b', 'l s'),
  l(590, 82, 604, 96, 't'), t(608, 100, 'c2', 'l s'), t(608, 119, 'c2b', 'l s'),
  a(510, 256, 510, 44), v(504, 150, 'c3', 's')
], {g:'हिमनद|Glacier', w:'पवन|Wind', o:'हिमनद-धौत मैदान (गाद स्रोत)|Outwash plain (silt source)', l:'लोएस आवरण|Loess blanket',
  th:'पवन की दिशा में पतला व महीन|Thinner and finer downwind',
  c0:'लोएस–पुरामृदा क्रम|Loess–palaeosol sequence', c1:'लोएस|Loess', c1b:'(हिमकाल, शुष्क)|(glacial, dry)',
  c2:'पुरामृदा|Palaeosol', c2b:'(अंतर्हिमकाल, आर्द्र)|(interglacial, humid)', c3:'नया|Younger'},
  'चीन के लोएस पठार में लोएस और पुरामृदा की बारी-बारी परतें पिछले लगभग 26 लाख वर्षों की जलवायु का क्रमबद्ध अभिलेख हैं।|On China\'s Loess Plateau, alternating loess and palaeosol layers record about the last 2.6 million years of climate.')];

/* 8. बालुका स्तूप: संरचना और वर्गीकरण */
(function(){
  function col(cx, cy, kind){
    var o = [];
    if (kind === 0) o.push(p('M' + (cx + 25) + ' ' + (cy - 38) + 'Q' + (cx - 45) + ' ' + cy + ' ' + (cx + 25) + ' ' + (cy + 38) + 'Q' + (cx - 8) + ' ' + cy + ' ' + (cx + 25) + ' ' + (cy - 38) + 'Z', 'fl c4'));
    if (kind === 1) [-28, 0, 28].forEach(function(d){ var X = cx + d; o.push(p('M' + X + ' ' + (cy - 42) + 'Q' + (X + 9) + ' ' + (cy - 21) + ' ' + X + ' ' + cy + 'Q' + (X - 9) + ' ' + (cy + 21) + ' ' + X + ' ' + (cy + 42), 'sk c4', 'stroke-width:6')); });
    if (kind === 2) [-28, 0, 28].forEach(function(d){ var Y = cy + d; o.push(p('M' + (cx - 55) + ' ' + Y + 'Q' + (cx - 20) + ' ' + (Y - 7) + ' ' + cx + ' ' + Y + 'Q' + (cx + 25) + ' ' + (Y + 7) + ' ' + (cx + 55) + ' ' + Y, 'sk c4', 'stroke-width:6')); });
    if (kind === 3) { [[30, -38], [-36, -30], [40, 26], [-32, 34], [2, 44]].forEach(function(q){ o.push(p('M' + cx + ' ' + cy + 'Q' + (cx + q[0] * 0.3) + ' ' + (cy + q[1] * 0.7) + ' ' + (cx + q[0]) + ' ' + (cy + q[1]), 'sk c4', 'stroke-width:6')); }); o.push(c(cx, cy, 11, 'fl c4')); }
    if (kind === 4) { o.push(p('M' + (cx - 38) + ' ' + (cy - 30) + 'L' + (cx + 2) + ' ' + (cy - 30) + 'Q' + (cx + 40) + ' ' + (cy - 30) + ' ' + (cx + 40) + ' ' + cy + 'Q' + (cx + 40) + ' ' + (cy + 30) + ' ' + (cx + 2) + ' ' + (cy + 30) + 'L' + (cx - 38) + ' ' + (cy + 30), 'sk c4', 'stroke-width:7'));
      o.push(c(cx - 40, cy - 30, 6, 'fl c6'), c(cx - 40, cy + 30, 6, 'fl c6'), c(cx - 20, cy - 38, 5, 'fl c6'), c(cx - 20, cy + 38, 5, 'fl c6')); }
    return o.join('');
  }
  function winds(cx, y, kind){
    if (kind === 2) return a(cx - 30, y - 12, cx + 22, y) + a(cx - 30, y + 12, cx + 22, y);
    if (kind === 3) return a(cx - 40, y, cx - 10, y) + a(cx + 40, y - 10, cx + 12, y - 2) + a(cx, y + 22, cx, y + 6);
    return a(cx - 30, y, cx + 30, y);
  }
  var xs = [72, 216, 360, 504, 648], parts = [];
  xs.forEach(function(cx, i){ parts.push(t(cx, 30, 'n' + i, 'b'), col(cx, 110, i), winds(cx, 190, i), t(cx, 232, 'w' + i, 's'), t(cx, 252, 's' + i, 's')); });
  parts.push(l(144, 20, 144, 260, 't'), l(288, 20, 288, 260, 't'), l(432, 20, 432, 260, 't'), l(576, 20, 576, 260, 't'));
  R[8] = [
    F('बालुका स्तूप की संरचना (अनुप्रस्थ परिच्छेद)|Structure of a sand dune (cross-section)', 720, 290, [
      a(30, 56, 210, 56), t(120, 46, 'w', 's'),
      p('M0 240L720 240', 'k'),
      p('M20 240L440 120L470 118L651 240Z', 'fl c4'),
      ac('M150 206Q172 186 194 198', 'm2'), ac('M250 178Q272 158 294 170', 'm2'), ac('M350 150Q372 130 394 142', 'm2'),
      a(490, 140, 540, 176), a(520, 140, 570, 176),
      p('M690 232Q700 176 640 168', 'ar'),
      t(220, 214, 'st', 'b'), t(100, 232, 'a1', 's'),
      t(455, 104, 'cr', 's'),
      t(715, 100, 'sf', 'r'), t(715, 80, 'sf2', 'r s'),
      t(250, 270, 'er', 's'), t(560, 270, 'de', 's'),
      t(715, 128, 'ed', 'r s')
    ], {w:'पवन|Wind', st:'पवनाभिमुख ढाल (स्टॉस)|Windward (stoss) slope', a1:'5°–15°|5°–15°', cr:'शिखर|Crest',
      sf:'स्लिप फ़ेस (पवनविमुख)|Slip face (lee)', sf2:'~30°–34° (विश्राम कोण)|~30°–34° (angle of repose)',
      er:'अपरदन: रेत ऊपर चढ़ती है|Erosion: sand climbs up', de:'निक्षेपण: रेत खिसकती है|Deposition: sand avalanches',
      ed:'प्रवाह पृथक्करण|Flow separation'},
      'ऊर्ध्वाधर मापक बढ़ाकर दिखाया गया है। शिखर पर जमा रेत विश्राम कोण पार करते ही स्लिप फ़ेस से नीचे खिसक जाती है।|Vertical scale exaggerated. Sand piled at the crest slides down the slip face once the angle of repose is exceeded.'),
    F('मुख्य स्तूप प्रकार (ऊपर से दृश्य) और पवन प्रणाली|Main dune types (plan view) and their wind regimes', 720, 270, parts, {
      n0:'बरखान|Barchan', n1:'अनुप्रस्थ|Transverse', n2:'रैखिक (सीफ़)|Linear (seif)', n3:'तारा|Star', n4:'परवलयिक|Parabolic',
      w0:'एक दिशा की पवन|One wind direction', w1:'एक दिशा की पवन|One wind direction', w2:'दो दिशाओं की पवन|Two wind directions', w3:'अनेक दिशाओं की पवन|Many wind directions', w4:'एक दिशा + वनस्पति|One direction + plants',
      s0:'सीमित रेत|Little sand', s1:'प्रचुर रेत|Abundant sand', s2:'मध्यम–प्रचुर रेत|Moderate–abundant sand', s3:'प्रचुर रेत|Abundant sand', s4:'आंशिक वनस्पति|Partial vegetation'},
      'मैकी (1979) के अनुसार स्तूप का प्रकार मुख्यतः पवन दिशा की परिवर्तनशीलता और रेत की उपलब्धता पर निर्भर है। चित्रों में पवन बाएँ से दाएँ।|After McKee (1979), dune type depends mainly on the variability of wind direction and sand supply. Wind from left to right in the sketches.')
  ];
})();

/* 9. बरखान और परवलयिक स्तूप */
R[9] = [F('बरखान और परवलयिक स्तूप (ऊपर से दृश्य)|Barchan and parabolic dunes (plan view)', 720, 310, [
  a(300, 24, 440, 24), t(370, 16, 'w', 's'),
  p('M260 44Q20 150 260 256Q130 150 260 44Z', 'fl c4'),
  p('M260 44Q105 150 260 256Q130 150 260 44Z', 'fl dk c4'),
  t(132, 154, 'ws', 'r s'), t(214, 150, 'sf', 'l s'),
  t(270, 46, 'hn', 'l s'), t(270, 262, 'hn', 'l s'),
  t(180, 296, 'tb', 'b'),
  l(352, 40, 352, 280, 't'),
  p('M392 62L476 62Q640 62 640 150Q640 238 476 238L392 238L392 214L476 214Q604 214 604 150Q604 86 476 86L392 86Z', 'fl c4'),
  p('M604 150Q604 86 520 76Q640 62 640 150Q640 238 520 224Q604 214 604 150Z', 'fl dk c4'),
  c(392, 74, 7, 'fl c6'), c(392, 226, 7, 'fl c6'), c(412, 52, 6, 'fl c6'), c(412, 248, 6, 'fl c6'), c(440, 54, 5, 'fl c6'), c(440, 246, 5, 'fl c6'),
  t(500, 154, 'bo', 's'), t(530, 276, 'am', 's'), t(660, 150, 'ns', 'l s'),
  t(530, 296, 'tp', 'b')
], {w:'पवन|Wind', ws:'पवनाभिमुख ढाल|Windward slope', sf:'स्लिप फ़ेस|Slip face', hn:'सींग (पवन की दिशा में)|Horn (points downwind)', tb:'बरखान|Barchan',
  bo:'अपवाहन गर्त|Deflation hollow', am:'भुजाएँ वनस्पति से स्थिर|Arms held by vegetation', ns:'नासिका|Nose', tp:'परवलयिक|Parabolic'},
  'बरखान के सींग पवन की दिशा में आगे निकलते हैं, जबकि परवलयिक स्तूप की भुजाएँ पवन की विपरीत दिशा (पीछे) में रहती हैं। गहरे रंग का भाग स्लिप फ़ेस है।|Barchan horns point downwind, while the arms of a parabolic dune trail upwind. The darker part is the slip face.')];

/* 10. रैखिक (सीफ़) और तारा स्तूप */
(function(){
  var ridges = [110, 160, 210].map(function(y){ return p('M30 ' + y + 'Q90 ' + (y - 12) + ' 150 ' + y + 'Q210 ' + (y + 12) + ' 270 ' + y + 'Q300 ' + (y - 6) + ' 330 ' + y, 'sk c4', 'stroke-width:8'); }).join('');
  var arms = [[50, -75, 20, -40], [-70, -70, -40, -30], [100, 35, 60, 15], [-60, 85, -40, 45], [30, 95, 25, 50]].map(function(q){
    return p('M540 165Q' + (540 + q[2]) + ' ' + (165 + q[3]) + ' ' + (540 + q[0]) + ' ' + (165 + q[1]), 'sk c4', 'stroke-width:8');
  }).join('');
  R[10] = [F('रैखिक (सीफ़) और तारा स्तूप (ऊपर से दृश्य)|Linear (seif) and star dunes (plan view)', 720, 320, [
    ridges,
    a(40, 30, 110, 74), a(40, 290, 110, 246),
    p('M170 62L320 62', 'ar d'),
    t(130, 34, 'w1', 'l s'), t(130, 284, 'w2', 'l s'), t(245, 52, 'rs', 's'),
    t(180, 312, 't1', 'b'),
    l(370, 20, 370, 300, 't'),
    arms, c(540, 165, 14, 'fl c4'),
    a(400, 165, 440, 165), a(690, 110, 650, 130), a(540, 30, 540, 62), a(650, 285, 620, 255),
    t(540, 20, 's1', 's'), t(540, 312, 't2', 'b')
  ], {w1:'ऋतु 1 की पवन|Season-1 wind', w2:'ऋतु 2 की पवन|Season-2 wind', rs:'परिणामी दिशा|Resultant direction', t1:'रैखिक (सीफ़) स्तूप|Linear (seif) dunes',
    s1:'तीन या अधिक दिशाओं की पवन|Winds from three or more directions', t2:'तारा स्तूप|Star dune'},
    'दो दिशाओं की ऋतुगत पवनों के बीच सीफ़ कटकें परिणामी दिशा के समांतर लंबी होती हैं; बदलती पवनें रेत को केंद्र पर जमा कर तारा स्तूप की भुजाएँ बनाती हैं।|Between two seasonal winds, seif ridges extend parallel to the resultant; shifting winds pile sand at a centre and build the arms of a star dune.')];
})();

/* 11. स्तूप गतिकी */
R[11] = [F('स्तूप पर पवन प्रवाह, स्तूप का खिसकना और आंतरिक संरचना|Airflow over a dune, dune migration and internal structure', 720, 320, [
  p('M10 200Q200 172 380 124Q450 104 700 150', 't'),
  p('M10 140Q250 120 395 96Q500 86 700 110', 't'),
  p('M10 72Q300 62 400 56Q520 56 700 66', 'ar'),
  p('M0 260L720 260', 'k'),
  p('M40 260L380 150L410 148L560 260Z', 'fl c4'),
  l(380, 166, 498, 254, 't'), l(350, 176, 456, 254, 't'), l(320, 186, 414, 256, 't'),
  p('M120 260L460 150L490 148L640 260', 'k d'),
  p('M470 182Q540 170 572 222Q548 250 492 236', 'ar'),
  a(300, 286, 420, 286),
  t(395, 40, 'su', 's'), t(150, 222, 'er', 's'), t(345, 248, 'cs', 's'), t(715, 160, 'ed', 'r s'),
  t(360, 308, 'mg', 's')
], {su:'शिखर पर प्रवाह तेज़ (1.5–2 गुना)|Flow speeds up at the crest (1.5–2×)', er:'पवनाभिमुख ढाल पर अपरदन|Erosion on the stoss',
  cs:'तिरछी परतें (क्रॉस-स्तर)|Cross-strata', ed:'पृथक्करण भँवर|Separation eddy',
  mg:'स्तूप पवन की दिशा में खिसकता है (बाद की स्थिति धराशायी रेखा)|The dune migrates downwind (later position dashed)'},
  'स्तूप के आगे बढ़ने की दर लगभग उसकी ऊँचाई के व्युत्क्रमानुपाती होती है: छोटे बरखान बड़े स्तूपों से तेज़ चलते हैं। स्लिप फ़ेस पर बनी तिरछी परतों का झुकाव पुरानी पवन दिशा बताता है।|Migration rate varies roughly inversely with dune height: small barchans move faster than large dunes. The dip of cross-strata laid on the slip face records past wind direction.')];

/* 12. पवन निक्षेप एवं पुरा-पर्यावरण (थार/मानसून क्षेत्र का सांकेतिक उदाहरण) */
(function(){
  function X(ka){ return 680 - ka * 620 / 30; }
  var pts = [[30, 150], [26, 196], [19, 200], [15, 150], [12.5, 172], [9, 80], [6, 96], [4, 150], [0, 160]];
  var d = pts.map(function(q, i){ return (i ? 'L' : 'M') + X(q[0]).toFixed(1) + ' ' + q[1]; }).join('');
  R[12] = [F('हिमकाल से होलोसीन तक स्तूप सक्रियता और मानसून (सांकेतिक)|Dune activity and monsoon from the glacial to the Holocene (schematic)', 720, 310, [
    r(X(26), 40, X(19) - X(26), 200, 'fl lt c2 ns'), r(X(11), 40, X(5) - X(11), 200, 'fl lt c6 ns'), r(X(4), 40, X(0) - X(4), 200, 'fl lt c4 ns'),
    l(60, 40, 60, 240), l(60, 240, 680, 240),
    p(d, 'sk c1'),
    t(X(22.5), 58, 'g1', 'b'), t(X(22.5), 80, 'g2', 's'),
    t(X(8), 210, 'h1', 'b'), t(X(8), 232, 'h2', 's'),
    t(X(2), 200, 'l1', 's'), t(X(2), 222, 'l2', 's'),
    l(X(30), 240, X(30), 246), l(X(20), 240, X(20), 246), l(X(10), 240, X(10), 246), l(X(0), 240, X(0), 246),
    x(X(30), 262, '30'), x(X(20), 262, '20'), x(X(10), 262, '10'), x(X(0), 262, '0'),
    t(370, 290, 'xa', 's'), v(44, 140, 'ya', 's')
  ], {g1:'अंतिम हिमनद अधिकतम|Last Glacial Maximum', g2:'तेज़ पवन, स्तूप सक्रिय|Strong winds, dunes active',
    h1:'आर्द्र चरण|Humid phase', h2:'स्तूप स्थिर, मृदा व झीलें|Dunes stable, soils & lakes',
    l1:'शुष्कता बढ़ी|Drier', l2:'आंशिक पुनःसक्रियता|Partial reactivation',
    xa:'हज़ार वर्ष पूर्व (ka)|Thousand years ago (ka)', ya:'मानसून की शक्ति (ऊपर = प्रबल)|Monsoon strength (up = strong)'},
    'वक्र सांकेतिक है, किसी एक अभिलेख का माप नहीं। दुर्बल मानसून और तेज़ पवन के समय स्तूप बनते हैं; प्रबल मानसून में वनस्पति, मृदा (पुरामृदा) और झीलें उन्हें स्थिर करती हैं।|The curve is schematic, not one measured record. Dunes build when the monsoon is weak and winds are strong; under a strong monsoon, plants, soils (palaeosols) and lakes stabilise them.')];
})();

/* 13. ल्यूमिनेसेंस (OSL) काल-निर्धारण का सिद्धांत */
R[13] = [F('प्रकाश-उद्दीप्त ल्यूमिनेसेंस (OSL) का सिद्धांत|Principle of optically stimulated luminescence (OSL) dating', 720, 300, [
  l(70, 40, 70, 240), l(70, 240, 540, 240),
  p('M70 100L150 100L150 238', 'sk c8'),
  p('M150 238Q300 140 520 122', 'sk c8'),
  c(110, 58, 14, 'fl c4'), l(110, 36, 110, 30), l(132, 58, 140, 58), l(88, 58, 80, 58), l(126, 42, 132, 36), l(94, 42, 88, 36),
  c(520, 122, 5, 'dt'),
  r(550, 90, 165, 64, 'bx', 6), a(526, 122, 548, 122),
  t(632, 116, 'lb', 'b'), t(632, 138, 'lb2', 's'),
  t(160, 80, 'bl', 'l s'), t(160, 98, 'bl2', 'l s'),
  t(330, 200, 'bu', 's'), t(330, 218, 'bu2', 's'),
  t(520, 108, 'sa', 'r s'),
  r(160, 254, 400, 34, 'fl lt c4', 6), t(360, 276, 'fm', 'b'),
  v(54, 140, 'ya', 's'), t(560, 244, 'xa', 'l s')
], {bl:'सूर्य प्रकाश से संकेत शून्य (विरंजन)|Sunlight empties the signal (bleaching)', bl2:'— पवन परिवहन के दौरान|— during wind transport',
  bu:'दबने पर K, U, Th व ब्रह्मांडीय विकिरण से संकेत बढ़ता है|After burial, radiation from K, U, Th and cosmic rays builds the signal', bu2:'',
  sa:'नमूना अपारदर्शी नली में|Sample in an opaque tube', lb:'प्रयोगशाला|Laboratory', lb2:'प्रकाश से उद्दीप्त कर मापन|Stimulate with light',
  fm:'आयु = समतुल्य मात्रा (De) ÷ वार्षिक मात्रा दर|Age = equivalent dose (De) ÷ annual dose rate',
  ya:'संचित संकेत|Stored signal', xa:'समय|Time'},
  'OSL यह बताता है कि रेत के कण अंतिम बार कब सूर्य प्रकाश में थे, अर्थात् स्तूप कब जमा हुआ। रेडियोकार्बन विधि केवल लगभग 50,000 वर्ष तक की कार्बनिक सामग्री के लिए उपयोगी है।|OSL tells when sand grains last saw sunlight, i.e. when the dune was laid down. Radiocarbon suits only organic material up to about 50,000 years.')];

/* 14. प्री-प्लीस्टोसीन से होलोसीन तक के स्तूप */
(function(){
  var cls = ['c7', 'c8', 'c2', 'c3', 'c4', 'c1', 'c6'], parts = [];
  for (var i = 0; i < 7; i++){
    var x0 = 4 + i * 120, cx = x0 + 58;
    parts.push(r(x0, 30, 116, 46, 'fl ' + cls[i], 6), t(cx, 50, 'n' + i, 'b'), t(cx, 70, 'a' + i, 's'),
      r(x0, 82, 116, 70, 'bx', 6), t(cx, 108, 'e' + i, 's'), t(cx, 128, 'f' + i, 's'));
  }
  parts.push(a(10, 172, 830, 172), t(420, 194, 'ar', 's'),
    l(4, 206, 4, 214), l(4, 214, 596, 214), l(596, 206, 596, 214), t(300, 236, 'b1', 's'),
    l(604, 206, 604, 214), l(604, 214, 836, 214), l(836, 206, 836, 214), t(720, 236, 'b2', 's'));
  R[14] = [F('भू-वैज्ञानिक काल में पवन निक्षेप (मापक के अनुसार नहीं)|Aeolian deposits through geological time (not to scale)', 840, 250, parts, {
    n0:'प्रीकैम्ब्रियन|Precambrian', a0:'> 54 करोड़ वर्ष|> 541 Ma', e0:'भारत, ऑस्ट्रेलिया,|India, Australia,', f0:'अफ़्रीका|Africa',
    n1:'पर्मियन|Permian', a1:'29–25 करोड़|290–250 Ma', e1:'न्यू रेड सैंडस्टोन,|New Red Sandstone,', f1:'रॉटलीगेंडेस|Rotliegendes',
    n2:'जुरासिक|Jurassic', a2:'20–17.5 करोड़|200–175 Ma', e2:'नवाहो सैंडस्टोन|Navajo Sandstone', f2:'(कोलोराडो पठार)|(Colorado Plateau)',
    n3:'क्रिटेशियस|Cretaceous', a3:'14.5–6.6 करोड़|145–66 Ma', e3:'बोटुकाटू (ब्राज़ील),|Botucatu (Brazil),', f3:'एट्जो (नामीबिया)|Etjo (Namibia)',
    n4:'टर्शियरी|Tertiary', a4:'~2 करोड़ (नामीब)|~20 Ma (Namib)', e4:'त्सोंडाब|Tsondab', f4:'सैंडस्टोन|Sandstone',
    n5:'प्लीस्टोसीन|Pleistocene', a5:'26 लाख–11,700|2.6 Ma–11.7 ka', e5:'हिमकाल में अर्ग|Ergs grew in', f5:'बहुत बढ़े|glacials',
    n6:'होलोसीन|Holocene', a6:'11,700 वर्ष–अब|11.7 ka–now', e6:'आर्द्र चरण में स्थिर,|Stable when humid,', f6:'बाद में पुनःसक्रिय|later reactivated',
    ar:'पुराने से नए की ओर|Older to younger', b1:'दबे, सीमेंटित पवन बलुआ पत्थर (बड़ी तिरछी परतें 25°–34°)|Buried, cemented aeolian sandstone (large cross-beds 25°–34°)',
    b2:'ढीले या स्थिर स्तूप|Loose or stabilised dunes'},
    'पुराने पवन बलुआ पत्थर अत्यधिक छिद्रिल होते हैं, इसलिए वे पेट्रोलियम, प्राकृतिक गैस और भौम जल के अच्छे भंडार हैं।|Ancient aeolian sandstones are highly porous, so they are good reservoirs of petroleum, natural gas and groundwater.')];
})();

/* 15. एओलियनाइट का निर्माण */
R[15] = [F('एओलियनाइट का निर्माण|Formation of aeolianite', 720, 310, [
  r(10, 30, 160, 96, 'fl lt c1', 8), t(90, 54, 'n1', 'b'), t(90, 76, 'd1', 's'), t(90, 96, 'e1', 's'),
  r(190, 30, 160, 96, 'fl lt c2', 8), t(270, 54, 'n2', 'b'), t(270, 76, 'd2', 's'), t(270, 96, 'e2', 's'),
  r(370, 30, 160, 96, 'fl lt c4', 8), t(450, 54, 'n3', 'b'), t(450, 76, 'd3', 's'), t(450, 96, 'e3', 's'),
  r(550, 30, 160, 96, 'fl lt c3', 8), t(630, 54, 'n4', 'b'), t(630, 76, 'd4', 's'), t(630, 96, 'e4', 's'),
  a(170, 78, 188, 78), a(350, 78, 368, 78), a(530, 78, 548, 78),
  p('M630 128Q630 168 360 168Q90 168 90 130', 'ar d'), t(360, 160, 'cy', 's'),
  p('M10 300L10 250Q80 214 150 240Q220 206 300 246L360 262L360 300Z', 'fl c4'),
  p('M10 276Q120 266 200 276Q280 284 360 280', 'sk c2 d'),
  r(360, 264, 350, 36, 'wt'),
  t(130, 230, 'ae', 's'), t(250, 296, 'ps', 's'), t(530, 286, 'se', 's'), t(540, 230, 'cl', 's'), t(540, 248, 'cl2', 's')
], {n1:'1. कार्बोनेट रेत|1. Carbonate sand', d1:'प्रवाल, शैवाल, सीप के|From corals, algae,', e1:'टुकड़े (उथला समुद्र)|shells (shallow sea)',
  n2:'2. समुद्र तल गिरा|2. Sea level falls', d2:'हिमकाल में ~120 मी तक;|Up to ~120 m in glacials;', e2:'तट-मंच खुल जाता है|shelf is exposed',
  n3:'3. तटीय स्तूप|3. Coastal dunes', d3:'समुद्र से आती पवन|Onshore winds blow', e3:'रेत भीतर ले जाती है|sand inland',
  n4:'4. सीमेंटन|4. Cementation', d4:'कार्बोनिक अम्ल घोलता,|Carbonic acid dissolves,', e4:'कैल्साइट पुनः जमता है|calcite re-precipitates',
  cy:'हिमकाल–अंतर्हिमकाल चक्रों में दोहराव|Repeated over glacial–interglacial cycles',
  ae:'एओलियनाइट कटकें|Aeolianite ridges', ps:'बीच में पुरामृदा|Palaeosol between', se:'समुद्र|Sea',
  cl:'तट, लगभग 20°–40° अक्षांश|Coasts at about 20°–40° latitude', cl2:'पर्थ, बहामास, भूमध्य सागर, पोरबंदर|Perth, Bahamas, Mediterranean, Porbandar'},
  'पर्याप्त वर्षा सीमेंटन के लिए चाहिए, पर इतनी अधिक नहीं कि सारा कार्बोनेट घुलकर बह जाए; इसलिए एओलियनाइट मुख्यतः अर्ध-शुष्क से उप-आर्द्र भूमध्यसागरीय जलवायु वाले तटों पर मिलते हैं।|Enough rain is needed for cementation, but not so much that the carbonate is washed away; so aeolianites occur mainly on coasts with semi-arid to sub-humid, Mediterranean-type climates.')];
})(window.BHUGOL);
