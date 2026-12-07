/* भूगोल अध्ययन — BA सेम VI ओल्ड सिलेबस, सुदूर संवेदन एवं GIS के मूल तत्व (प्रायोगिक) (ob_rsg): टॉपिक-वार चित्र (टॉपिक 0–21)।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v;
var R = B.FIGS.ob_rsg = B.FIGS.ob_rsg || [];
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }
function poly(list, close){ return list.map(function(q, i){ return (i ? 'L' : 'M') + (+q[0]).toFixed(1) + ' ' + (+q[1]).toFixed(1); }).join('') + (close ? 'Z' : ''); }
function sat(cx, cy){ return r(cx - 14, cy - 10, 28, 20, 'fl c0') + r(cx - 46, cy - 5, 30, 10, 'fl lt c1') + r(cx + 16, cy - 5, 30, 10, 'fl lt c1'); }
function grey(v){ return 'fill:rgb(' + v + ',' + v + ',' + v + ')'; }

/* 0. सुदूर संवेदन की प्रक्रिया और विद्युत-चुंबकीय वर्णक्रम */
(function(){
  var f1 = F('सुदूर संवेदन प्रक्रिया के घटक (A–G)|Components of the remote sensing process (A–G)', 720, 345, [
    p('M0 250L720 250L720 266L0 266Z', 'fl lt c3'),
    l(0, 130, 720, 130, 't d'),
    c(60, 56, 24, 'fl c4'),
    sat(560, 50),
    l(200, 250, 200, 228), c(200, 218, 12, 'fl c6'), r(236, 226, 30, 24, 'fl c2'), e(320, 250, 34, 5, 'wt'),
    p('M662 222Q680 246 698 222', 'k'), l(680, 236, 680, 250),
    a(82, 74, 198, 204), a(252, 222, 538, 70), a(580, 64, 670, 216),
    r(555, 290, 160, 44, 'bx', 6), r(385, 290, 160, 44, 'bx', 6), r(215, 290, 160, 44, 'bx', 6),
    a(680, 254, 680, 288), a(553, 312, 547, 312), a(383, 312, 377, 312),
    t(60, 104, 'A', 's'), t(12, 122, 'B', 'l s'), t(100, 240, 'C', 's'), t(560, 88, 'D', 's'),
    t(635, 317, 'E', 's'), t(465, 317, 'F', 's'), t(295, 317, 'G', 's')
  ], {A:'A ऊर्जा स्रोत (सूर्य)|A Energy source (sun)', B:'B वायुमंडल से होकर विकिरण|B Radiation through the atmosphere',
    C:'C लक्ष्य से अन्योन्यक्रिया|C Interaction with target', D:'D संवेदक द्वारा अभिलेखन|D Recording by the sensor',
    E:'E भू-केंद्र पर प्राप्ति|E Ground receiving station', F:'F व्याख्या व विश्लेषण|F Interpretation', G:'G अनुप्रयोग|G Application'},
    'निष्क्रिय तंत्र सूर्य के परावर्तित प्रकाश पर निर्भर हैं; रडार जैसे सक्रिय तंत्र अपनी ऊर्जा स्वयं भेजते हैं। भारत में उपग्रह आँकड़े NRSC के शादनगर (हैदराबाद) भू-केंद्र पर प्राप्त होते हैं।|Passive systems rely on reflected sunlight; active systems such as radar send their own energy. In India satellite data are received at NRSC\'s Shadnagar (Hyderabad) ground station.');
  function X(w){ return 80 + (w - 0.4) * 285.7; }
  function Y(rf){ return 320 - 3 * rf; }
  function curve(list){ return poly(list.map(function(q){ return [X(q[0]), Y(q[1])]; })); }
  var veg = [[0.45, 5], [0.55, 12], [0.65, 5], [0.72, 38], [0.8, 50], [1.1, 50], [1.4, 30], [1.6, 36], [1.9, 14], [2.2, 20], [2.5, 10]];
  var soil = [[0.45, 10], [0.55, 15], [0.65, 20], [0.8, 25], [1.1, 30], [1.6, 35], [1.9, 28], [2.2, 32], [2.5, 30]];
  var wat = [[0.45, 8], [0.55, 6], [0.65, 4], [0.75, 1], [0.9, 0], [2.5, 0]];
  var f2 = F('विद्युत-चुंबकीय वर्णक्रम और वर्णक्रमीय परावर्तन वक्र|The electromagnetic spectrum and spectral reflectance curves', 720, 380, [
    r(20, 30, 60, 30, 'fl lt c7'), r(80, 30, 30, 30, 'fl c1'), r(110, 30, 30, 30, 'fl c3'), r(140, 30, 30, 30, 'fl c8'),
    r(170, 30, 90, 30, 'fl lt c8'), r(260, 30, 100, 30, 'fl lt c2'), r(360, 30, 140, 30, 'fl lt c4'), r(500, 30, 200, 30, 'fl lt c0'),
    t(50, 50, 'uv', 's'), t(125, 22, 'vi', 's'), t(215, 50, 'ni', 's'), t(310, 50, 'sw', 's'), t(430, 50, 'ti', 's'), t(600, 50, 'mw', 's'),
    x(80, 76, '0.4'), x(170, 76, '0.7'), x(260, 76, '1.3'), x(360, 76, '3'), x(500, 76, '14 µm'), x(700, 76, '1 m', 'r'),
    r(X(0.4), 110, X(0.7) - X(0.4), 210, 'fl lt c4 ns'),
    l(80, 110, 80, 320), l(80, 320, 680, 320),
    l(74, Y(20), 80, Y(20)), l(74, Y(40), 80, Y(40)), l(74, Y(60), 80, Y(60)),
    x(70, Y(20) + 5, '20', 'r s'), x(70, Y(40) + 5, '40', 'r s'), x(70, Y(60) + 5, '60', 'r s'),
    l(X(0.5), 320, X(0.5), 326), l(X(1), 320, X(1), 326), l(X(1.5), 320, X(1.5), 326), l(X(2), 320, X(2), 326), l(X(2.5), 320, X(2.5), 326),
    x(X(0.5), 342, '0.5'), x(X(1), 342, '1.0'), x(X(1.5), 342, '1.5'), x(X(2), 342, '2.0'), x(X(2.5), 342, '2.5'),
    p(curve(veg), 'sk c6'), p(curve(soil), 'sk c2'), p(curve(wat), 'sk c1'),
    t(X(0.68), 194, 're', 'r s'), l(X(0.69), 190, X(0.72), 210, 't'),
    r(520, 120, 18, 4, 'fl c6 ns'), t(544, 126, 'g1', 'l s'), r(520, 142, 18, 4, 'fl c2 ns'), t(544, 148, 'g2', 'l s'), r(520, 164, 18, 4, 'fl c1 ns'), t(544, 170, 'g3', 'l s'),
    t(380, 370, 'xa', 's'), v(30, 215, 'ya', 's')
  ], {uv:'पराबैंगनी|UV', vi:'दृश्य 0.4–0.7|Visible 0.4–0.7', ni:'निकट अवरक्त|Near IR', sw:'लघु-तरंग अवरक्त|Short-wave IR', ti:'तापीय अवरक्त|Thermal IR', mw:'सूक्ष्म-तरंग (रडार)|Microwave (radar)',
    re:'लाल किनारा|Red edge', g1:'स्वस्थ वनस्पति|Healthy vegetation', g2:'शुष्क मृदा|Dry soil', g3:'स्वच्छ जल|Clear water',
    xa:'तरंगदैर्ध्य (µm)|Wavelength (µm)', ya:'परावर्तकता (%)|Reflectance (%)'},
    'ऊपर की पट्टी मापक के अनुसार नहीं है। वनस्पति लाल प्रकाश सोखती और निकट-अवरक्त अधिक लौटाती है; जल निकट-अवरक्त लगभग पूरा सोख लेता है। यही अंतर स्पेक्ट्रमी हस्ताक्षर है।|The top strip is not to scale. Vegetation absorbs red and returns much near-infrared; water absorbs almost all near-infrared. This difference is the spectral signature.');
  R[0] = [f1, f2];
})();

/* 1. तापीय सुदूर संवेदन: दैनिक ताप-चक्र */
(function(){
  function X(hh){ return 70 + hh * 25; }
  function Y(T){ return 270 - 6 * T; }
  function curve(list){ return poly(list.map(function(q){ return [X(q[0]), Y(q[1])]; })); }
  var soil = [[0, 12], [3, 9], [6, 7], [9, 18], [12, 30], [14, 33], [16, 31], [18, 23], [21, 16], [24, 12]];
  var wat = [[0, 20], [3, 19], [6, 18], [9, 19], [12, 22], [15, 24], [18, 23], [21, 21], [24, 20]];
  R[1] = [F('दैनिक ताप-चक्र और तापीय संक्रमण|Diurnal temperature cycle and thermal crossover', 720, 330, [
    r(X(9.4), 40, X(18) - X(9.4), 230, 'fl lt c4 ns'),
    l(70, 40, 70, 270), l(70, 270, 670, 270),
    p(curve(soil), 'sk c2'), p(curve(wat), 'sk c1'),
    c(X(9.4), Y(19.3), 6, 'fl c8'), c(X(18), Y(23), 6, 'fl c8'),
    l(X(0), 270, X(0), 276), l(X(6), 270, X(6), 276), l(X(12), 270, X(12), 276), l(X(18), 270, X(18), 276), l(X(24), 270, X(24), 276),
    x(X(0), 292, '0'), x(X(6), 292, '6'), x(X(12), 292, '12'), x(X(18), 292, '18'), x(X(24), 292, '24'),
    t(X(13.7), 52, 'dy', 'b'), t(X(13.7), 75, 'dy2', 's'),
    t(X(3), 100, 'nt', 'b'), t(X(3), 123, 'nt2', 's'),
    t(X(9.4), Y(19.3) + 30, 'cx', 's'),
    r(520, 200, 18, 4, 'fl c2 ns'), t(544, 206, 'k1', 'l s'), r(520, 222, 18, 4, 'fl c1 ns'), t(544, 228, 'k2', 'l s'),
    t(370, 318, 'xa', 's'), v(40, 155, 'ya', 's')
  ], {dy:'दिन|Day', dy2:'मृदा/चट्टान अधिक गर्म: चित्र में चमकीली|Soil/rock hotter: bright in image',
    nt:'रात|Night', nt2:'जल अपेक्षाकृत गर्म|Water relatively warmer',
    cx:'तापीय संक्रमण|Thermal crossover', k1:'शुष्क मृदा|Dry soil', k2:'जल|Water',
    xa:'स्थानीय समय (घंटे)|Local time (hours)', ya:'धरातलीय ताप (°C)|Surface temperature (°C)'},
    'जल का तापीय जड़त्व अधिक है, इसलिए वह धीरे गर्म और धीरे ठंडा होता है। तापीय संक्रमण के समय दोनों का ताप लगभग बराबर होने से वे तापीय प्रतिबिंब में अलग नहीं दिखते।|Water has high thermal inertia, so it warms and cools slowly. Near the crossover both have about the same temperature and look alike in a thermal image.')];
})();

/* 2. रडार ज्यामिति */
R[2] = [F('रडार की पार्श्व-दृष्टि ज्यामिति: अग्रलघुकरण, उलट-छाया और छाया|Side-looking radar geometry: foreshortening, layover and shadow', 720, 320, [
  sat(60, 26),
  l(60, 36, 200, 260, 't d'), l(60, 36, 395, 120, 't d'), l(60, 36, 600, 140, 't d'), p('M600 140L720 165', 't d'),
  p('M600 140L720 165L720 260L615 260Z', 'fl lt c0 ns'),
  p('M0 260L720 260', 'k'),
  p('M200 260L262 190L330 260Z', 'fl c3'),
  p('M380 260L395 120L460 260Z', 'fl c3'),
  p('M500 260L600 140L615 260Z', 'fl c3'),
  t(262, 180, 'f1', 'b'), t(262, 286, 'f2', 's'),
  t(400, 108, 'l1', 'b'), t(420, 286, 'l2', 's'),
  t(668, 236, 's1', 'b'), t(600, 306, 's2', 's'),
  t(150, 92, 'sr', 'l s'),
  t(110, 286, 'nr', 's')
], {f1:'अग्रलघुकरण|Foreshortening', f2:'रडार-मुखी ढाल छोटा व चमकीला|Slope facing radar: short, bright',
  l1:'उलट-छाया (लेओवर)|Layover', l2:'शिखर आधार से पहले दर्ज|Top recorded before base',
  s1:'छाया|Shadow', s2:'पिछला ढाल किरण से छिपा: कोई संकेत नहीं|Back slope hidden from beam: no signal',
  sr:'तिरछी दूरी (स्लैंट रेंज)|Slant range', nr:'निकट परास|Near range'},
  'रडार सीधे नीचे नहीं, बगल की ओर देखता है और दूरी को प्रतिध्वनि के लौटने के समय से मापता है। इसलिए पर्वतीय क्षेत्रों में ये विकृतियाँ आती हैं।|Radar looks sideways, not straight down, and measures distance by echo return time; hence these distortions in mountainous terrain.')];

/* 3. दृश्य व्याख्या के तत्व; मानक FCC */
(function(){
  var parts = [];
  function cell(i, icon){
    var x0 = 6 + (i % 4) * 178, y0 = 22 + Math.floor(i / 4) * 150, cx = x0 + 85;
    parts.push(r(x0, y0, 170, 140, 'bx', 8), g(x0, y0, icon), t(cx, y0 + 106, 'n' + i, 'b'), t(cx, y0 + 126, 'e' + i, 's'));
  }
  cell(0, [r(25, 20, 40, 50, 'fl lt c0'), r(65, 20, 40, 50, 'fl c0'), r(105, 20, 40, 50, 'fl dk c0')]);
  cell(1, [l(20, 30, 150, 30, 'sk c1'), p('M20 70Q50 45 80 70T150 66', 'sk c1')]);
  cell(2, [r(25, 50, 14, 14, 'fl c2'), r(45, 50, 14, 14, 'fl c2'), r(65, 50, 14, 14, 'fl c2'), r(95, 22, 55, 42, 'fl c2')]);
  cell(3, [[0, 1, 2, 3].map(function(rw){ return [0, 1, 2, 3, 4, 5].map(function(cl){ return c(35 + cl * 20, 20 + rw * 16, 5, 'fl c6'); }).join(''); }).join('')]);
  cell(4, [[[20, 28], [34, 24], [48, 30], [28, 42], [42, 46], [56, 40], [24, 58], [38, 62], [54, 56], [70, 30], [68, 50]].map(function(q){ return c(q[0], q[1], 7, 'fl c6'); }).join(''), r(95, 22, 55, 46, 'wt')]);
  cell(5, [r(40, 20, 16, 50, 'fl c0'), p('M56 70L130 70L114 56L56 56Z', 'fl dk c0 ns'), l(20, 70, 150, 70)]);
  cell(6, [l(15, 52, 155, 52, 'k'), l(15, 60, 155, 60, 'k'), [25, 45, 65, 85, 105, 125, 145].map(function(q){ return l(q, 48, q, 64, 't'); }).join(''), r(60, 20, 50, 22, 'fl c2')]);
  cell(7, [r(25, 22, 60, 44, 'fl lt c3'), r(85, 22, 60, 44, 'fl lt c3'), p('M40 58L55 34L70 58Z', 'fl c3'), p('M100 58L118 34L133 58Z', 'fl c3')]);
  R[3] = [
    F('दृश्य व्याख्या के आठ तत्व|Eight elements of visual interpretation', 720, 330, parts, {
      n0:'1. वर्ण/रंग|1. Tone / colour', e0:'चमक या रंग का अंतर|Brightness or colour',
      n1:'2. आकृति|2. Shape', e1:'नहर सीधी, नदी घुमावदार|Canal straight, river winding',
      n2:'3. आकार|3. Size', e2:'मकान छोटे, कारख़ाना बड़ा|Houses small, factory large',
      n3:'4. प्रतिरूप|4. Pattern', e3:'बाग़ की नियमित पंक्तियाँ|Regular orchard rows',
      n4:'5. गठन|5. Texture', e4:'वन खुरदरा, जल चिकना|Forest rough, water smooth',
      n5:'6. छाया|6. Shadow', e5:'ऊँचाई और रूप का अनुमान|Clue to height and form',
      n6:'7. स्थिति/साहचर्य|7. Site / association', e6:'रेल लाइन के पास स्टेशन|Station beside railway',
      n7:'8. ऊँचाई/उच्चावच|8. Height / relief', e7:'त्रिविम दर्शन से बोध|Seen in stereo pairs'}),
    F('मानक मिथ्या रंग संयोजन (FCC)|Standard false colour composite (FCC)', 720, 250, [
      r(30, 30, 170, 40, 'fl lt c0', 6), t(115, 56, 'b1', 'b'),
      r(30, 90, 170, 40, 'fl lt c0', 6), t(115, 116, 'b2', 'b'),
      r(30, 150, 170, 40, 'fl lt c0', 6), t(115, 176, 'b3', 'b'),
      a(202, 50, 300, 50), a(202, 110, 300, 110), a(202, 170, 300, 170),
      r(302, 30, 120, 40, 'fl c8', 6), t(362, 56, 'r1', 'b'),
      r(302, 90, 120, 40, 'fl c3', 6), t(362, 116, 'r2', 'b'),
      r(302, 150, 120, 40, 'fl c1', 6), t(362, 176, 'r3', 'b'),
      l(470, 20, 470, 220, 't'),
      t(595, 30, 'h', 'b'),
      r(490, 46, 30, 24, 'fl c8'), t(530, 64, 'v1', 'l s'),
      r(490, 82, 30, 24, 'fl dk c1'), t(530, 100, 'v2', 'l s'),
      r(490, 118, 30, 24, 'fl lt c1'), t(530, 136, 'v3', 'l s'),
      r(490, 154, 30, 24, 'fl lt c2'), t(530, 172, 'v4', 'l s'),
      t(250, 232, 'nt', 's')
    ], {b1:'निकट-अवरक्त बैंड|Near-infrared band', b2:'लाल बैंड|Red band', b3:'हरा बैंड|Green band',
      r1:'लाल|Red', r2:'हरा|Green', r3:'नीला|Blue', h:'FCC में दिखावट|Appearance in FCC',
      v1:'स्वस्थ वनस्पति: चटक लाल|Healthy vegetation: bright red', v2:'गहरा स्वच्छ जल: गहरा नीला/काला|Deep clear water: dark blue/black',
      v3:'नगर/निर्मित क्षेत्र: नीला-हरा|Built-up area: cyan / blue-grey', v4:'बंजर/रेत: सफ़ेद-पीला|Bare soil / sand: white-yellow',
      nt:'बैंड को प्रदर्शन के रंग से जोड़ना|Assigning bands to display colours'})
  ];
})();

/* 4. अंकीय प्रतिबिंब: DN मैट्रिक्स और कंट्रास्ट विस्तार */
(function(){
  var dn = [[62, 70, 78, 96, 110, 118], [66, 74, 90, 104, 112, 116], [70, 82, 98, 100, 92, 84], [76, 88, 94, 86, 78, 72], [84, 92, 88, 76, 68, 64], [90, 86, 80, 70, 64, 60]];
  var parts = [];
  dn.forEach(function(row, i){ row.forEach(function(v, j){
    var gv = Math.round(110 + (v - 60) * 2.2);
    parts.push(p('M' + (30 + j * 40) + ' ' + (40 + i * 38) + 'h40v38h-40Z', 'bx', grey(gv)), '<text x="' + (50 + j * 40) + '" y="' + (65 + i * 38) + '" style="fill:#111">' + v + '</text>');
  }); });
  var bins = [[60, 4], [70, 7], [80, 9], [90, 8], [100, 5], [110, 3], [118, 2]];
  function hx(v){ return 340 + v * 1.4; }
  bins.forEach(function(q){
    parts.push(r(hx(q[0]) - 4, 140 - q[1] * 9, 8, q[1] * 9, 'fl c0'));
    var s = (q[0] - 60) / 60 * 255;
    parts.push(r(hx(s) - 4, 280 - q[1] * 9, 8, q[1] * 9, 'fl c1'));
  });
  parts.push(l(330, 140, 710, 140), l(330, 280, 710, 280),
    x(hx(0), 156, '0', 's'), x(hx(255), 156, '255', 's'), x(hx(0), 296, '0', 's'), x(hx(255), 296, '255', 's'),
    t(520, 40, 'h1', 'b'), t(520, 182, 'h2', 'b'),
    t(150, 290, 'px', 's'), t(150, 308, 'px2', 's'));
  R[4] = [F('अंकीय प्रतिबिंब: पिक्सेल, अंकीय मान (DN) और कंट्रास्ट विस्तार|A digital image: pixels, digital numbers (DN) and contrast stretch', 720, 320, parts, {
    h1:'पहले: मान 60–118 तक सिमटे (धुँधला)|Before: values bunched in 60–118 (dull)',
    h2:'रैखिक विस्तार के बाद: 0–255 में फैले|After linear stretch: spread over 0–255',
    px:'हर खाना एक पिक्सेल; अंक = DN|Each cell is a pixel; number = DN', px2:'(8-बिट: 0–255)|(8-bit: 0–255)'},
    'कंट्रास्ट विस्तार DN के मूल मान नहीं बदलता, केवल प्रदर्शन में उन्हें पूरे 0–255 परास में फैलाता है, जिससे वस्तुएँ स्पष्ट दिखती हैं।|A contrast stretch does not change the stored DNs; it only spreads them over the full 0–255 display range so features stand out.')];
})();

/* 5. वर्गीकरण: फ़ीचर स्पेस में वर्ग */
(function(){
  function pts(cx, cy, list){ return list.map(function(q){ return c(cx + q[0], cy + q[1], 3, 'dt'); }).join(''); }
  var sp = [[-14, -6], [-6, 8], [4, -10], [10, 4], [-2, 0], [14, -2], [-10, 12], [6, 12]];
  R[5] = [F('पर्यवेक्षित वर्गीकरण: फ़ीचर स्पेस और न्यूनतम दूरी नियम|Supervised classification: feature space and the minimum-distance rule', 720, 320, [
    l(60, 30, 60, 280), l(60, 280, 480, 280),
    e(100, 250, 34, 18, 'fl lt c1'), pts(100, 250, sp), c(100, 250, 5, 'fl c1'),
    e(320, 170, 46, 30, 'fl lt c2'), pts(320, 170, sp), c(320, 170, 5, 'fl c2'),
    e(130, 80, 40, 30, 'fl lt c6'), pts(130, 80, sp), c(130, 80, 5, 'fl c6'),
    c(205, 140, 7, 'fl c8'), x(205, 145, '?', 'b'),
    l(205, 140, 130, 80, 't d'), l(205, 140, 320, 170, 't d'), l(205, 140, 100, 250, 't d'),
    t(100, 290, 'w', 's'), t(380, 210, 's', 's'), t(195, 42, 'v', 's'), t(222, 128, 'q', 'l s'),
    t(270, 308, 'xa', 's'), v(36, 155, 'ya', 's'),
    l(500, 20, 500, 300, 't'),
    t(610, 40, 'h', 'b'),
    t(515, 74, 's1', 'l s'), t(515, 104, 's2', 'l s'), t(515, 134, 's3', 'l s'), t(515, 164, 's4', 'l s'),
    t(610, 214, 'u', 'b'), t(515, 240, 'u1', 'l s'), t(515, 262, 'u2', 'l s')
  ], {w:'जल|Water', s:'मृदा|Soil', v:'वनस्पति|Vegetation', q:'अज्ञात पिक्सेल → वनस्पति|Unknown pixel → vegetation',
    xa:'लाल बैंड का मान|Red band value', ya:'निकट-अवरक्त बैंड का मान|Near-infrared band value',
    h:'पर्यवेक्षित वर्गीकरण|Supervised classification',
    s1:'1. प्रशिक्षण स्थल चुनें|1. Choose training sites', s2:'2. वर्ग-हस्ताक्षर (औसत) बनाएँ|2. Build class signatures', s3:'3. नियम लगाएँ (न्यूनतम दूरी)|3. Apply a rule (min. distance)', s4:'4. सटीकता का मूल्यांकन|4. Assess accuracy',
    u:'अपर्यवेक्षित|Unsupervised', u1:'K-माध्य/ISODATA से समूह,|K-means / ISODATA clusters,', u2:'बाद में नाम दें|named afterwards'},
    'हर पिक्सेल को उस वर्ग में रखा जाता है जिसके औसत (बड़ा बिंदु) से उसकी दूरी सबसे कम हो। अधिकतम संभाविता विधि वर्गों के फैलाव को भी ध्यान में रखती है।|Each pixel goes to the class whose mean (large dot) is nearest. The maximum-likelihood method also takes the spread of each class into account.')];
})();

/* 6. GIS के घटक और कार्य */
(function(){
  var pos = [[180, 40], [295, 118], [250, 246], [110, 246], [65, 118]], parts = [c(180, 150, 46, 'fl c1'), t(180, 156, 'm', 'b')];
  pos.forEach(function(q, i){ parts.push(l(180 + (q[0] - 180) * 0.42, 150 + (q[1] - 150) * 0.42, 180 + (q[0] - 180) * 0.78, 150 + (q[1] - 150) * 0.78), r(q[0] - 58, q[1] - 17, 116, 34, 'fl lt c' + (i + 2), 6), t(q[0], q[1] + 6, 'c' + i)); });
  parts.push(l(370, 20, 370, 290, 't'), t(545, 26, 'h', 'b'));
  for (var i = 0; i < 5; i++){ parts.push(r(420, 40 + i * 50, 250, 36, 'bx', 6), t(545, 64 + i * 50, 'f' + i)); if (i < 4) parts.push(a(545, 76 + i * 50, 545, 90 + i * 50)); }
  R[6] = [F('GIS के घटक और कार्य|Components and functions of GIS', 720, 300, parts, {
    m:'GIS|GIS', c0:'हार्डवेयर|Hardware', c1:'सॉफ़्टवेयर|Software', c2:'आँकड़े|Data', c3:'लोग|People', c4:'विधियाँ|Methods',
    h:'GIS के कार्य|Functions of GIS', f0:'आँकड़ा प्रविष्टि (इनपुट)|Data input', f1:'भंडारण और प्रबंधन|Storage and management',
    f2:'परिवर्तन (प्रक्षेप, प्रारूप)|Manipulation (projection, format)', f3:'विश्लेषण (बफ़र, अधिचित्रण)|Analysis (buffer, overlay)', f4:'प्रदर्शन व आउटपुट (मानचित्र)|Display and output (maps)'},
    'आँकड़े GIS का सबसे महत्वपूर्ण और सबसे महँगा घटक हैं; प्रशिक्षित लोग और सही विधियाँ ही उन्हें उपयोगी सूचना में बदलते हैं।|Data are the most important and most expensive component; trained people and sound methods turn them into useful information.')];
})();

/* 7. स्थानिक आँकड़ों के प्रकार */
R[7] = [F('स्थानिक आँकड़ों के मूल ज्यामितीय रूप|Basic geometric forms of spatial data', 720, 280, [
  g(0, 0, [r(8, 20, 165, 150, 'bx', 8), c(50, 60, 6, 'fl c8'), c(110, 80, 6, 'fl c8'), c(70, 130, 6, 'fl c8'), c(140, 140, 6, 'fl c8'), c(140, 50, 6, 'fl c8'), t(90, 198, 'n0', 'b'), t(90, 218, 'd0', 's'), t(90, 238, 'e0', 's')]),
  g(180, 0, [r(8, 20, 165, 150, 'bx', 8), p('M20 150Q60 120 80 90T160 40', 'sk c1'), p('M20 60L90 100L165 120', 'k'), t(90, 198, 'n1', 'b'), t(90, 218, 'd1', 's'), t(90, 238, 'e1', 's')]),
  g(360, 0, [r(8, 20, 165, 150, 'bx', 8), p('M24 40L90 34L100 90L40 110Z', 'fl c3'), p('M100 90L160 60L162 150L80 158L40 110Z', 'fl c4'), t(90, 198, 'n2', 'b'), t(90, 218, 'd2', 's'), t(90, 238, 'e2', 's')]),
  g(540, 0, [r(8, 20, 165, 150, 'bx', 8), e(90, 95, 70, 58, 'fl lt c6'), e(92, 95, 50, 40, 'fl c6'), e(95, 95, 28, 22, 'fl dk c6'), t(90, 198, 'n3', 'b'), t(90, 218, 'd3', 's'), t(90, 238, 'e3', 's')]),
  t(360, 270, 'z', 's')
], {n0:'बिंदु|Point', d0:'शून्य-विमीय|Zero-dimensional', e0:'कुआँ, विद्यालय|Well, school',
  n1:'रेखा (चाप)|Line (arc)', d1:'एक-विमीय: लंबाई|One-dimensional: length', e1:'नदी, सड़क|River, road',
  n2:'बहुभुज|Polygon', d2:'द्वि-विमीय: क्षेत्रफल|Two-dimensional: area', e2:'झील, ज़िला|Lake, district',
  n3:'पृष्ठ (सतह)|Surface', d3:'सतत परिवर्ती मान|Continuously varying', e3:'ऊँचाई, ताप, वर्षा|Elevation, temperature, rain',
  z:'प्रत्येक वस्तु = स्थानिक आँकड़ा (कहाँ) + गुणधर्म आँकड़ा (क्या)|Each feature = spatial data (where) + attribute data (what)'})];

/* 8. रास्टर और वेक्टर */
(function(){
  function VX(u){ return 30 + u * 30; }
  function VY(v){ return 40 + v * 24; }
  var lake = [[5.2, 1.2], [7.6, 0.8], [8.8, 2.2], [8, 3.6], [5.6, 3.4]], river = [[0, 6.6], [2, 5.8], [3.5, 4.6], [5.4, 3.3]];
  var parts = [r(28, 38, 302, 196, 'bx'),
    p(poly(lake.map(function(q){ return [VX(q[0]), VY(q[1])]; }), true), 'wt'), p(poly(lake.map(function(q){ return [VX(q[0]), VY(q[1])]; }), true), 'k'),
    p(poly(river.map(function(q){ return [VX(q[0]), VY(q[1])]; })), 'sk c1'),
    c(VX(2.4), VY(1.6), 6, 'fl c8'),
    t(VX(2.4), VY(1.6) - 12, 'wl', 's'), t(VX(7), VY(2.4), 'lk', 's'), t(VX(1.6), VY(5.2) - 10, 'rv', 's'),
    t(180, 262, 'v1', 'b'), t(180, 282, 'v2', 's')];
  var cells = {}, k;
  [[5, 1], [6, 1], [7, 1], [5, 2], [6, 2], [7, 2], [8, 2], [6, 3], [7, 3]].forEach(function(q){ cells[q[0] + ',' + q[1]] = 'wt'; });
  [[0, 6], [1, 6], [2, 5], [3, 4], [4, 3]].forEach(function(q){ cells[q[0] + ',' + q[1]] = 'fl c1'; });
  cells['2,1'] = 'fl c8';
  for (var cl = 0; cl < 10; cl++) for (var rw = 0; rw < 8; rw++){ k = cl + ',' + rw; parts.push(r(400 + cl * 24, 40 + rw * 24, 24, 24, cells[k] || 'bx')); }
  parts.push(t(520, 262, 'r1', 'b'), t(520, 282, 'r2', 's'), a(338, 136, 392, 136));
  R[8] = [F('एक ही दृश्य: वेक्टर और रास्टर मॉडल में|The same scene in the vector and raster models', 720, 300, parts, {
    wl:'कुआँ|Well', lk:'झील|Lake', rv:'नदी|River',
    v1:'वेक्टर|Vector', v2:'बिंदु, रेखा, बहुभुज: (x, y) निर्देशांक|Points, lines, polygons as (x, y) coordinates',
    r1:'रास्टर|Raster', r2:'खानों (पिक्सेल) का जाल; खाने का आकार = विभेदन|Grid of cells; cell size = resolution'},
    'वेक्टर सीमाएँ सटीक और फ़ाइल छोटी रखता है; रास्टर सतत आँकड़ों (उपग्रह चित्र, DEM) और अधिचित्रण गणना के लिए सरल है, पर सीमाएँ सीढ़ीनुमा हो जाती हैं।|Vector keeps boundaries precise and files small; raster is simpler for continuous data (images, DEMs) and overlay arithmetic, but boundaries become stepped.')];
})();

/* 9. आँकड़ा संग्रह और रूपांतरण */
R[9] = [F('GIS में आँकड़ा संग्रह और रूपांतरण|Data capture and conversion for GIS', 720, 300, [
  r(10, 20, 220, 130, 'fl lt c3', 8), t(120, 44, 'p', 'b'), t(120, 70, 'p1', 's'), t(120, 92, 'p2', 's'), t(120, 114, 'p3', 's'), t(120, 136, 'p4', 's'),
  r(10, 160, 220, 130, 'fl lt c4', 8), t(120, 184, 's', 'b'), t(120, 210, 's1', 's'), t(120, 232, 's2', 's'), t(120, 254, 's3', 's'), t(120, 276, 's4', 's'),
  a(232, 85, 288, 130), a(232, 225, 288, 170),
  r(290, 90, 200, 120, 'fl lt c1', 8), t(390, 116, 'c', 'b'), t(390, 142, 'c1', 's'), t(390, 164, 'c2', 's'), t(390, 186, 'c3', 's'),
  a(492, 150, 548, 150),
  e(620, 100, 60, 14, 'fl c1'), p('M560 100L560 200Q620 228 680 200L680 100', 'fl c1'), e(620, 100, 60, 14, 'fl lt c1'),
  t(620, 160, 'db', 'b'), t(620, 246, 'db2', 's')
], {p:'प्राथमिक संग्रह|Primary capture', p1:'GNSS/GPS सर्वेक्षण|GNSS / GPS survey', p2:'उपग्रह चित्र, हवाई फ़ोटो|Satellite images, aerial photos', p3:'ड्रोन, लाइडार|Drone, LiDAR', p4:'क्षेत्र सर्वेक्षण, मोबाइल ऐप|Field survey, mobile apps',
  s:'द्वितीयक संग्रह|Secondary capture', s1:'काग़ज़ी मानचित्र की स्कैनिंग|Scanning paper maps', s2:'अंकीकरण (डिजिटाइज़िंग)|Digitising', s3:'जनगणना/तालिका आँकड़े|Census / tabular data', s4:'उपलब्ध अंकीय परतें|Existing digital layers',
  c:'रूपांतरण|Conversion', c1:'भू-संदर्भन|Georeferencing', c2:'रास्टर → वेक्टर (वेक्टरीकरण)|Raster → vector', c3:'वेक्टर → रास्टर (रास्टरीकरण)|Vector → raster',
  db:'GIS डेटाबेस|GIS database', db2:'सत्यापन व मेटाडेटा के बाद|After checking and metadata'})];

/* 10. भू-संबंधपरक (geo-relational) मॉडल */
R[10] = [F('भू-संबंधपरक मॉडल: बहुभुज और गुणधर्म तालिका ID से जुड़ते हैं|Geo-relational model: polygons and attribute table linked by ID', 720, 280, [
  p('M30 40L150 30L170 120L90 150L40 120Z', 'fl lt c3'), p('M150 30L270 50L260 140L170 120Z', 'fl lt c4'), p('M40 120L90 150L170 120L260 140L240 230L60 220Z', 'fl lt c2'),
  x(95, 90, '1', 'b'), x(212, 90, '2', 'b'), x(150, 190, '3', 'b'),
  t(150, 258, 'sp', 's'),
  r(370, 50, 60, 34, 'fl c1'), r(430, 50, 140, 34, 'fl c1'), r(570, 50, 140, 34, 'fl c1'),
  t(400, 72, 'h0', 'b'), t(500, 72, 'h1', 'b'), t(640, 72, 'h2', 'b'),
  r(370, 84, 60, 34, 'bx'), r(430, 84, 140, 34, 'bx'), r(570, 84, 140, 34, 'bx'),
  r(370, 118, 60, 34, 'bx'), r(430, 118, 140, 34, 'bx'), r(570, 118, 140, 34, 'bx'),
  r(370, 152, 60, 34, 'bx'), r(430, 152, 140, 34, 'bx'), r(570, 152, 140, 34, 'bx'),
  x(400, 106, '1'), t(500, 106, 'a1'), x(640, 106, '16,96,694'),
  x(400, 140, '2'), t(500, 140, 'a2'), x(640, 140, '18,90,422'),
  x(400, 174, '3'), t(500, 174, 'a3'), x(640, 174, '6,18,931'),
  p('M110 92Q240 0 366 100', 'ar d'),
  t(540, 220, 'at', 's'), t(540, 240, 'pk', 's')
], {sp:'स्थानिक भाग (सांकेतिक आकृतियाँ)|Spatial part (schematic shapes)', h0:'ID|ID', h1:'नाम|Name', h2:'जनसंख्या 2011|Population 2011',
  a1:'देहरादून|Dehradun', a2:'हरिद्वार|Haridwar', a3:'टिहरी|Tehri',
  at:'गुणधर्म भाग: संबंधपरक तालिका (DBMS)|Attribute part: relational table (DBMS)', pk:'ID = प्राथमिक कुंजी, जिससे दोनों जुड़ते हैं|ID = primary key that joins the two'},
  'जनसंख्या आँकड़े जनगणना 2011 के ज़िला-स्तरीय योग हैं; बहुभुज ज़िलों के वास्तविक आकार नहीं, केवल सांकेतिक हैं।|Populations are Census 2011 district totals; the polygons are schematic, not the real district shapes.')];

/* 11. टोपोलॉजी: चाप-नोड संरचना */
R[11] = [F('टोपोलॉजी: चाप-नोड संरचना और बाएँ-दाएँ बहुभुज|Topology: arc–node structure with left and right polygons', 720, 300, [
  r(20, 20, 420, 260, 'fl lt c0 ns'),
  p('M300 60Q100 50 110 150Q120 250 300 240Z', 'fl lt c3'),
  p('M300 60Q420 60 410 150Q400 245 300 240Z', 'fl lt c4'),
  p('M300 60L300 236', 'ar'), p('M300 240Q120 250 110 150Q100 52 296 60', 'ar'), p('M300 60Q420 60 410 150Q400 245 304 240', 'ar'),
  c(300, 60, 7, 'fl c8'), c(300, 240, 7, 'fl c8'),
  x(316, 54, 'N1', 'l b'), x(316, 262, 'N2', 'l b'),
  x(300, 150, 'a1', 'r s'), x(96, 150, 'a2', 'r s'), x(424, 150, 'a3', 'l s'),
  x(200, 150, 'A', 'h'), x(360, 150, 'B', 'h'), x(48, 44, 'O', 'h'), t(48, 64, 'o', 'l s'),
  r(470, 60, 48, 30, 'fl c1'), r(518, 60, 48, 30, 'fl c1'), r(566, 60, 48, 30, 'fl c1'), r(614, 60, 48, 30, 'fl c1'), r(662, 60, 48, 30, 'fl c1'),
  t(494, 80, 'c0', 's'), t(542, 80, 'c1', 's'), t(590, 80, 'c2', 's'), t(638, 80, 'c3', 's'), t(686, 80, 'c4', 's'),
  [['a1', 'N1', 'N2', 'B', 'A'], ['a2', 'N2', 'N1', 'O', 'A'], ['a3', 'N1', 'N2', 'O', 'B']].map(function(row, i){
    return row.map(function(v, j){ return r(470 + j * 48, 90 + i * 30, 48, 30, 'bx') + x(494 + j * 48, 110 + i * 30, v); }).join('');
  }).join(''),
  t(590, 210, 'n1', 's'), t(590, 230, 'n2', 's'), t(590, 250, 'n3', 's')
], {o:'बाहरी क्षेत्र|Outside', c0:'चाप|Arc', c1:'से|From', c2:'तक|To', c3:'बायाँ|Left', c4:'दायाँ|Right',
  n1:'संयोजकता: चाप नोड पर जुड़ते हैं|Connectivity: arcs meet at nodes', n2:'आसन्नता: बाएँ-दाएँ बहुभुज|Adjacency: left/right polygons', n3:'साझा सीमा a1 केवल एक बार संग्रहीत|Shared boundary a1 stored once'},
  'चाप की दिशा (से-नोड → तक-नोड) में चलते हुए बाईं और दाईं ओर के बहुभुज दर्ज होते हैं; इसी से सॉफ़्टवेयर पड़ोसी बहुभुज पहचानता है।|Walking along an arc from its from-node to its to-node, the polygons on the left and right are recorded; this is how software knows neighbours.')];

/* 12. DEM */
(function(){
  var grid = [[310, 330, 350, 340], [320, 360, 390, 370], [300, 340, 380, 360], [280, 300, 320, 330]], parts = [];
  parts.push(p('M20 130Q150 100 300 115Q450 130 700 95', 'sk c3'),
    r(180, 70, 40, 38, 'fl c0'), l(400, 123, 400, 98), c(400, 88, 14, 'fl c6'), r(520, 62, 30, 52, 'fl c0'),
    p('M20 128Q100 110 178 108L180 68L222 68L224 106Q300 110 384 116Q388 70 416 78L418 120Q480 118 518 112L520 58L552 58L554 110Q620 102 700 92', 'k d'),
    t(715, 50, 'ds', 'r s'), t(715, 140, 'dt', 'r s'), t(200, 56, 'nd', 's'));
  grid.forEach(function(row, i){ row.forEach(function(v, j){ parts.push(r(30 + j * 46, 170 + i * 30, 46, 30, 'bx'), x(53 + j * 46, 190 + i * 30, String(v), 's')); }); });
  var tp = [[270, 175], [340, 170], [420, 190], [300, 230], [380, 225], [270, 285], [350, 285], [425, 270]];
  [[0, 1, 3], [1, 4, 3], [1, 2, 4], [0, 3, 5], [3, 6, 5], [3, 4, 6], [4, 7, 6], [2, 7, 4]].forEach(function(tri){ parts.push(p(poly(tri.map(function(k){ return tp[k]; }), true), 'fl lt c4')); });
  tp.forEach(function(q){ parts.push(c(q[0], q[1], 4, 'dt')); });
  parts.push(p('M500 230Q520 170 600 172Q690 175 680 235Q670 290 590 288Q510 286 500 230Z', 'sk c2'),
    p('M535 230Q545 195 600 196Q655 198 650 235Q645 266 595 265Q540 264 535 230Z', 'sk c2'),
    p('M570 230Q575 215 600 216Q625 218 622 233Q618 246 598 245Q572 244 570 230Z', 'sk c2'),
    x(600, 184, '100', 's'), x(600, 208, '200', 's'), x(600, 236, '300', 's'),
    t(122, 312, 'g1', 'b'), t(348, 312, 'g2', 'b'), t(595, 312, 'g3', 'b'));
  R[12] = [F('DSM बनाम DTM, और DEM के तीन रूप|DSM versus DTM, and three forms of a DEM', 720, 325, parts, {
    ds:'DSM: ऊपरी सतह|DSM: top surface', dt:'DTM: नंगी भूमि|DTM: bare ground', nd:'DSM − DTM = भवन/वृक्ष की ऊँचाई|DSM − DTM = height of buildings/trees',
    g1:'रास्टर (ग्रिड) DEM|Raster (grid) DEM', g2:'TIN (त्रिभुज जाल)|TIN (triangle network)', g3:'समोच्च रेखाएँ|Contour lines'},
    'ग्रिड DEM सबसे प्रचलित है; TIN समतल भागों में कम और ऊबड़-खाबड़ भागों में अधिक बिंदु रखता है। DEM से ढाल, ढाल-दिशा, जलागम और दृश्यता निकाली जाती है।|The grid DEM is most common; a TIN uses few points on flat ground and many on rugged ground. Slope, aspect, watersheds and viewsheds are derived from a DEM.')];
})();

/* 13. भू-संदर्भन */
R[13] = [F('भू-संदर्भन: भू-नियंत्रण बिंदुओं (GCP) से स्कैन मानचित्र को निर्देशांक देना|Georeferencing: giving a scanned map coordinates with ground control points (GCPs)', 720, 300, [
  p('M40 70L270 40L300 230L70 260Z', 'fl lt c4'),
  p('M80 150Q150 120 190 160T280 140', 'sk c1'), p('M120 80L160 230', 'k'),
  c(62, 80, 6, 'fl c8'), c(262, 56, 6, 'fl c8'), c(285, 220, 6, 'fl c8'), c(82, 244, 6, 'fl c8'),
  x(62, 100, '(12, 40)', 's'), x(262, 76, '(8, 610)', 's'), x(270, 214, '(560, 640)', 'r s'), x(110, 240, '(590, 30)', 'l s'),
  t(170, 286, 'sc', 's'),
  a(310, 140, 412, 140), t(360, 128, 'tr', 's'), t(360, 164, 'tr2', 's'),
  r(430, 50, 250, 200, 'bx'),
  l(430, 116, 680, 116, 't d'), l(430, 183, 680, 183, 't d'), l(513, 50, 513, 250, 't d'), l(597, 50, 597, 250, 't d'),
  p('M460 150Q520 118 560 156T670 136', 'sk c1'), p('M490 66L530 236', 'k'),
  c(450, 70, 6, 'fl c8'), c(660, 70, 6, 'fl c8'), c(660, 230, 6, 'fl c8'), c(450, 230, 6, 'fl c8'),
  x(430, 42, '78°00′E', 'l s'), x(680, 42, '78°15′E', 'r s'), x(424, 74, '30°30′N', 'r s'), x(424, 234, '30°15′N', 'r s'),
  t(555, 286, 'gc', 's')
], {sc:'स्कैन मानचित्र: पिक्सेल (पंक्ति, स्तंभ)|Scanned map: pixel (row, column)', tr:'रूपांतरण|Transformation', tr2:'(बहुपद, क्रम 1)|(polynomial, order 1)',
  gc:'वास्तविक निर्देशांक (देशांतर, अक्षांश)|Real coordinates (lon, lat)'},
  'कम से कम 4–6 GCP पूरे मानचित्र पर फैलाकर (चारों कोने और बीच के ग्रिड-बिंदु) लें। RMSE जितनी कम, भू-संदर्भन उतना अच्छा; सामान्यतः यह एक पिक्सेल से कम होनी चाहिए। निर्देशांक केवल उदाहरण हैं।|Take at least 4–6 GCPs spread over the whole map (four corners and inner grid points). The lower the RMSE the better; usually it should be under one pixel. Coordinates are only an example.')];

/* 14. अंकीकरण की त्रुटियाँ */
(function(){
  function panel(dx, body, k){ return g(dx, 0, [r(8, 20, 165, 150, 'bx', 8)].concat(body, [t(90, 198, 'n' + k, 'b'), t(90, 218, 'e' + k, 's')])); }
  R[14] = [F('अंकीकरण: स्नैपिंग और सामान्य त्रुटियाँ|Digitising: snapping and common errors', 720, 240, [
    panel(0, [l(40, 95, 90, 95, 'sk c1'), l(90, 40, 90, 150, 'sk c2'), c(90, 95, 18, 'k d'), c(90, 95, 5, 'fl c8')], 0),
    panel(180, [l(40, 95, 78, 95, 'sk c1'), l(90, 40, 90, 150, 'sk c2'), c(78, 95, 5, 'fl c8')], 1),
    panel(360, [l(40, 95, 112, 95, 'sk c1'), l(90, 40, 90, 150, 'sk c2'), c(112, 95, 5, 'fl c8')], 2),
    panel(540, [p('M30 40L95 40L92 150L30 150Z', 'fl lt c3'), p('M100 40L160 40L160 150L96 150Z', 'fl lt c4'), p('M95 40L100 40L96 150L92 150Z', 'fl c8 ns')], 3)
  ], {n0:'सही: स्नैप|Correct: snapped', e0:'सहनशीलता के भीतर नोड से जुड़ी|Joined within tolerance',
    n1:'अंडरशूट|Undershoot', e1:'रेखा पहुँची नहीं: खाली अंतर|Line falls short: a gap',
    n2:'ओवरशूट|Overshoot', e2:'रेखा पार निकली: लटकता सिरा|Line runs past: a dangle',
    n3:'स्लिवर|Sliver', e3:'साझा सीमा दो बार खींचने से|Shared edge drawn twice'},
    'स्नैपिंग सहनशीलता (धराशायी वृत्त) के भीतर क्लिक करने पर नया बिंदु पास के नोड या शीर्ष से अपने आप जुड़ जाता है; साझा सीमा दोबारा न खींचें।|With snapping, a click inside the tolerance (dashed circle) joins the new vertex to the nearby node automatically; do not redraw shared boundaries.')];
})();

/* 15. मानचित्र लेआउट के तत्व */
R[15] = [F('मानचित्र लेआउट के आवश्यक तत्व|Essential elements of a map layout', 720, 340, [
  r(170, 20, 380, 300, 'bx', 4),
  r(186, 32, 348, 30, 'fl lt c1', 4), t(360, 53, 'tt', 'b'),
  r(186, 72, 260, 190, 'bx'),
  p('M210 100L300 88L360 120L420 110L430 200L380 250L250 240L200 180Z', 'fl lt c3'), p('M230 120Q300 160 330 220', 'sk c1'),
  l(186, 120, 192, 120, 't'), l(186, 180, 192, 180, 't'), l(260, 262, 260, 256, 't'), l(360, 262, 360, 256, 't'),
  r(456, 72, 78, 64, 'bx'), p('M470 82L520 86L516 120L480 126Z', 'fl lt c0'), r(490, 98, 10, 10, 'fl c8'),
  r(456, 146, 78, 116, 'bx'), r(464, 158, 14, 10, 'fl lt c3'), l(484, 163, 526, 163, 't'), r(464, 178, 14, 10, 'fl c1'), l(484, 183, 526, 183, 't'), r(464, 198, 14, 10, 'fl c8'), l(484, 203, 526, 203, 't'),
  p('M420 90l-7 22l7-5l7 5z', 'fl c0'), x(420, 128, 'N', 's'),
  r(200, 274, 40, 8, 'fl c0'), r(240, 274, 40, 8, 'bx'), r(280, 274, 40, 8, 'fl c0'), x(200, 298, '0', 's'), x(320, 298, '6 km', 's'),
  l(380, 290, 534, 290, 't'), l(380, 302, 500, 302, 't'),
  l(168, 47, 120, 47, 't'), t(112, 52, 'tt2', 'r s'),
  l(168, 170, 120, 170, 't'), t(112, 175, 'mf', 'r s'),
  l(168, 120, 120, 100, 't'), t(112, 105, 'gr', 'r s'),
  l(198, 290, 120, 250, 't'), t(112, 255, 'sb', 'r s'),
  l(410, 100, 380, 86, 't'),
  l(552, 104, 590, 104, 't'), t(598, 109, 'in', 'l s'),
  l(552, 200, 590, 200, 't'), t(598, 205, 'lg', 'l s'),
  l(552, 296, 558, 296, 't'), t(564, 301, 'src', 'l s'),
  t(380, 82, 'na', 'r s')
], {tt:'देहरादून ज़िला: भूमि उपयोग, 2024|Dehradun District: Land Use, 2024', tt2:'1. शीर्षक|1. Title', mf:'2. मानचित्र भाग|2. Map frame', gr:'6. ग्रिड/ग्रेटिक्यूल|6. Grid / graticule',
  sb:'4. रेखीय मापनी|4. Scale bar', in:'7. स्थिति-मानचित्र|7. Inset map', lg:'3. संकेत-सूची|3. Legend', src:'8. स्रोत, CRS, निर्माता, तिथि|8. Source, CRS, date', na:'5. उत्तर|5. North'},
  'सबसे महत्वपूर्ण वस्तु सबसे प्रमुख दिखे (दृश्य पदानुक्रम); संकेत-सूची में केवल प्रयुक्त प्रतीक रखें। मुद्रण के लिए 300 dpi पर निर्यात करें।|Make the most important feature most prominent (visual hierarchy); keep only symbols actually used in the legend. Export at 300 dpi for print.')];

/* 16. विभेदन के चार प्रकार */
(function(){
  var p1 = [r(10, 30, 70, 70, 'fl c3'), r(10, 30, 35, 35, 'fl dk c3'), r(45, 65, 35, 35, 'fl lt c3')];
  for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) p1.push(r(95 + i * 9, 30 + j * 9, 9, 9, ((i * 3 + j * 5) % 7 < 3) ? 'fl lt c3' : ((i + j) % 4 ? 'fl c3' : 'fl dk c3')));
  var p2 = [r(15, 30, 150, 14, 'fl c0'), x(90, 60, 'Pan', 's')];
  [0, 1, 2, 3, 4, 5].forEach(function(k){ p2.push(r(15 + k * 26, 72, 18, 14, 'fl c' + (k + 1))); });
  p2.push(x(90, 102, 'MSS', 's'));
  for (var hh = 0; hh < 30; hh++) p2.push(r(15 + hh * 5, 114, 4, 14, 'fl c' + (hh % 8 + 1)));
  var p3 = [];
  [[2, 30], [4, 62], [16, 94]].forEach(function(q){ for (var k = 0; k < q[0]; k++){ var gv = Math.round(30 + k * 200 / (q[0] - 1)); p3.push(p('M' + (15 + k * 150 / q[0]) + ' ' + q[1] + 'h' + (150 / q[0]).toFixed(2) + 'v22h-' + (150 / q[0]).toFixed(2) + 'Z', '', grey(gv))); } });
  p3.push(x(170, 46, '1-bit', 'r s'), x(170, 78, '2-bit', 'r s'), x(170, 110, '8-bit', 'r s'));
  var p4 = [l(10, 70, 170, 70)];
  [0, 1, 2, 3, 4].forEach(function(k){ p4.push(c(20 + k * 36, 70, 6, 'fl c8')); });
  p4.push(x(90, 52, '16 d', 's'));
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function(k){ p4.push(c(20 + k * 16, 110, 4, 'fl c1')); });
  p4.push(l(10, 110, 170, 110), x(90, 132, '5 d', 's'));
  R[16] = [F('विभेदन के चार प्रकार|The four kinds of resolution', 720, 250, [
    g(0, 0, p1.concat([t(90, 160, 'n0', 'b'), t(90, 182, 'e0', 's'), t(90, 202, 'f0', 's')])),
    g(180, 0, p2.concat([t(90, 160, 'n1', 'b'), t(90, 182, 'e1', 's'), t(90, 202, 'f1', 's')])),
    g(360, 0, p3.concat([t(90, 160, 'n2', 'b'), t(90, 182, 'e2', 's'), t(90, 202, 'f2', 's')])),
    g(540, 0, p4.concat([t(90, 160, 'n3', 'b'), t(90, 182, 'e3', 's'), t(90, 202, 'f3', 's')])),
    l(178, 20, 178, 220, 't'), l(358, 20, 358, 220, 't'), l(538, 20, 538, 220, 't')
  ], {n0:'स्थानिक|Spatial', e0:'एक पिक्सेल = कितना क्षेत्र|Ground area per pixel', f0:'मोटा (बाएँ) बनाम बारीक|Coarse (left) vs fine',
    n1:'वर्णक्रमीय|Spectral', e1:'बैंडों की संख्या व चौड़ाई|Number and width of bands', f1:'पैन / बहु / अति-वर्णक्रमीय|Pan / multi / hyperspectral',
    n2:'विकिरणमितीय|Radiometric', e2:'स्तर = 2^बिट|Levels = 2^bits', f2:'8-बिट = 256 स्तर|8-bit = 256 levels',
    n3:'कालिक|Temporal', e3:'पुनरावृत्ति का अंतराल|Revisit interval', f3:'लैंडसैट 16 दिन, सेंटिनल-2 5 दिन|Landsat 16 d, Sentinel-2 5 d'},
    'विभेदनों में समझौता होता है: पैनक्रोमैटिक का स्थानिक विभेदन बारीक पर वर्णक्रमीय मोटा होता है। लैंडसैट 8 और 9 मिलकर 8 दिन में दोबारा देखते हैं।|Resolutions trade off: panchromatic is spatially fine but spectrally coarse. Landsat 8 and 9 together revisit every 8 days.')];
})();

/* 17. उपग्रह आँकड़े डाउनलोड करने के चरण */
(function(){
  var parts = [];
  for (var i = 0; i < 6; i++){
    var col = i % 3, row = Math.floor(i / 3), x0 = 10 + col * 238, y0 = 24 + row * 110;
    parts.push(r(x0, y0, 220, 80, 'fl lt c' + (i + 1), 8), t(x0 + 110, y0 + 26, 'n' + i, 'b'), t(x0 + 110, y0 + 48, 'e' + i, 's'), t(x0 + 110, y0 + 68, 'f' + i, 's'));
    if (col < 2) parts.push(a(x0 + 222, y0 + 40, x0 + 236, y0 + 40));
  }
  parts.push(p('M596 106L596 116L120 116L120 132', 'ar'));
  R[17] = [F('USGS EarthExplorer से लैंडसैट चित्र डाउनलोड करने के चरण|Steps to download a Landsat image from USGS EarthExplorer', 720, 250, parts, {
    n0:'1. खाता व लॉगिन|1. Register and log in', e0:'निःशुल्क खाता बनाएँ|Create a free account', f0:'',
    n1:'2. खोज मापदंड|2. Search criteria', e1:'क्षेत्र: नाम/बहुभुज/निर्देशांक|Area: name, polygon or coords', f1:'तिथि-सीमा चुनें|Choose a date range',
    n2:'3. डेटासेट|3. Data set', e2:'Landsat 8–9 OLI/TIRS|Landsat 8–9 OLI/TIRS', f2:'Collection 2 Level-2|Collection 2 Level-2',
    n3:'4. अतिरिक्त मापदंड|4. Additional criteria', e3:'बादल-आवरण < 10%|Cloud cover < 10%', f3:'',
    n4:'5. परिणाम|5. Results', e4:'पूर्वावलोकन व फ़ुटप्रिंट देखें|Check preview and footprint', f4:'पथ/पंक्ति मिलाएँ|Match path/row',
    n5:'6. डाउनलोड|6. Download', e5:'बैंड GeoTIFF में|Bands as GeoTIFF', f5:'QGIS में खोलें|Open in QGIS'},
    'सेंटिनल-2 के लिए Copernicus Browser और भारतीय उपग्रहों के लिए भुवन/भूनिधि पर भी लगभग यही क्रम है।|The order is much the same on the Copernicus Browser for Sentinel-2 and on Bhuvan/Bhoonidhi for Indian satellites.')];
})();

/* 18. GIS सॉफ़्टवेयर: QGIS की खिड़की */
R[18] = [F('QGIS की मुख्य खिड़की के भाग|Parts of the QGIS main window', 720, 330, [
  r(150, 20, 420, 280, 'bx', 6),
  r(150, 20, 420, 22, 'fl lt c0'), r(150, 42, 420, 26, 'fl lt c1'),
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function(k){ return r(158 + k * 22, 47, 16, 16, 'fl c1', 3); }).join(''),
  r(150, 68, 110, 104, 'fl lt c3'), r(150, 172, 110, 104, 'fl lt c4'),
  l(160, 190, 240, 190, 't'), l(160, 206, 240, 206, 't'), l(160, 222, 240, 222, 't'),
  r(260, 68, 310, 208, 'bx'), p('M290 110L380 96L470 130L500 220L400 250L300 230Z', 'fl lt c3'), p('M320 140Q380 170 420 240', 'sk c1'),
  r(150, 276, 420, 24, 'fl lt c0'),
  l(148, 31, 110, 31, 't'), t(104, 36, 'mb', 'r s'),
  l(148, 55, 110, 70, 't'), t(104, 75, 'tb', 'r s'),
  l(148, 120, 110, 120, 't'), t(104, 125, 'br', 'r s'),
  l(148, 210, 110, 210, 't'), t(104, 215, 'ly', 'r s'),
  l(572, 170, 600, 170, 't'), t(606, 175, 'mc', 'l s'),
  t(360, 322, 'sb', 's')
], {mb:'मेनू बार|Menu bar', tb:'टूलबार|Toolbars', br:'ब्राउज़र पैनल|Browser panel', ly:'परत (Layers) पैनल|Layers panel',
  mc:'मानचित्र कैनवास|Map canvas', sb:'नीचे स्थिति पट्टी: निर्देशांक, मापक, CRS (EPSG)|Status bar (bottom): coordinates, scale, CRS (EPSG)'},
  'QGIS निःशुल्क और मुक्त-स्रोत है; ArcGIS Pro प्रमुख व्यावसायिक सॉफ़्टवेयर है। दोनों में यही मूल भाग होते हैं।|QGIS is free and open-source; ArcGIS Pro is the leading commercial package. Both share these basic parts.')];

/* 19. शेपफ़ाइल के घटक */
(function(){
  var files = [['.shp', 'f0', 'c3'], ['.shx', 'f1', 'c3'], ['.dbf', 'f2', 'c3'], ['.prj', 'f3', 'c4'], ['.cpg', 'f4', 'c4']], parts = [];
  files.forEach(function(q, i){
    var x0 = 20 + i * 140;
    parts.push(p('M' + x0 + ' 40h70l20 20v90h-90Z', 'fl lt ' + q[2]), p('M' + (x0 + 70) + ' 40v20h20', 'k'), x(x0 + 45, 105, q[0], 'h'), t(x0 + 55, 178, q[1], 's'), t(x0 + 55, 198, q[1] + 'b', 's'));
  });
  parts.push(l(20, 220, 390, 220), l(20, 214, 20, 226), l(390, 214, 390, 226), t(205, 242, 'm', 'b'),
    l(440, 220, 670, 220), l(440, 214, 440, 226), l(670, 214, 670, 226), t(555, 242, 'o', 'b'));
  R[19] = [F('शेपफ़ाइल: एक परत, कई फ़ाइलें (एक ही नाम से)|A shapefile: one layer, several files (same name)', 720, 260, parts, {
    f0:'ज्यामिति|Geometry', f0b:'(निर्देशांक)|(coordinates)', f1:'ज्यामिति की|Index of the', f1b:'अनुक्रमणिका|geometry',
    f2:'गुणधर्म तालिका|Attribute table', f2b:'(dBASE)|(dBASE)', f3:'प्रक्षेप/CRS|Projection / CRS', f3b:'',
    f4:'अक्षर-कूट|Character encoding', f4b:'(UTF-8: हिंदी)|(UTF-8 for Hindi)',
    m:'अनिवार्य|Mandatory', o:'वैकल्पिक पर उपयोगी|Optional but useful'},
    'शेपफ़ाइल भेजते या कॉपी करते समय सभी संबंधित फ़ाइलें साथ रखें; .prj के बिना परत सही स्थान पर नहीं दिखेगी। एक शेपफ़ाइल में केवल एक प्रकार की ज्यामिति (बिंदु, रेखा या बहुभुज) होती है।|Keep all related files together when copying or sending; without .prj the layer will not appear in the right place. One shapefile holds only one geometry type (point, line or polygon).')];
})();

/* 20. QGIS में भू-संदर्भन और अंकीकरण के चरण */
(function(){
  var parts = [];
  for (var i = 0; i < 8; i++){
    var col = i % 4, row = Math.floor(i / 4), x0 = 6 + col * 178, y0 = 30 + row * 116;
    parts.push(r(x0, y0, 164, 86, 'fl lt c' + (row ? 3 : 1), 8), t(x0 + 82, y0 + 26, 'n' + i, 'b'), t(x0 + 82, y0 + 50, 'e' + i, 's'), t(x0 + 82, y0 + 70, 'f' + i, 's'));
    if (col < 3) parts.push(a(x0 + 166, y0 + 43, x0 + 176, y0 + 43));
  }
  parts.push(p('M622 118L622 126L88 126L88 144', 'ar'), t(360, 22, 'h1', 'b'), t(360, 254, 'h2', 'b'));
  R[20] = [F('QGIS में भू-संदर्भन और अंकीकरण: प्रायोगिक चरण|Georeferencing and digitising in QGIS: practical steps', 720, 262, parts, {
    h1:'भू-संदर्भन|Georeferencing', h2:'अंकीकरण|Digitising',
    n0:'1. जियोरेफ़रेंसर|1. Georeferencer', e0:'Layer → Georeferencer|Layer → Georeferencer', f0:'स्कैन मानचित्र खोलें|Open the scanned map',
    n1:'2. GCP जोड़ें|2. Add GCPs', e1:'4–6 बिंदु: कोने, ग्रिड|4–6 points: corners, grid', f1:'निर्देशांक भरें|Enter coordinates',
    n2:'3. सेटिंग|3. Settings', e2:'बहुपद-1, लक्ष्य CRS|Polynomial 1, target CRS', f2:'आउटपुट GeoTIFF|Output GeoTIFF',
    n3:'4. जाँच व चलाएँ|4. Check and run', e3:'RMSE देखें, फिर|Check RMSE, then', f3:'Start Georeferencing|Start Georeferencing',
    n4:'5. नई परत|5. New layer', e4:'शेपफ़ाइल/GeoPackage,|Shapefile / GeoPackage,', f4:'प्रकार व फ़ील्ड चुनें|choose type and fields',
    n5:'6. संपादन चालू|6. Toggle editing', e5:'स्नैपिंग चालू करें|Turn on snapping', f5:'',
    n6:'7. वस्तुएँ बनाएँ|7. Add features', e6:'क्लिक से शीर्ष,|Click vertices,', f6:'दायाँ-क्लिक से समाप्त|right-click to finish',
    n7:'8. सहेजें|8. Save edits', e7:'गुणधर्म भरें,|Fill attributes,', f7:'टोपोलॉजी जाँचें|check topology'})];
})();

/* 21. गुणधर्म तालिका और फ़ील्ड कैलकुलेटर */
(function(){
  var heads = [['fid', 'Integer', 60], ['name', 'Text', 120], ['type', 'Text', 110], ['pop', 'Integer', 100], ['area_km2', 'Decimal', 120], ['density', 'Decimal', 110]];
  var rows = [['1', 'gA', 'tv', '1250', '2.50', '500.0'], ['2', 'gB', 'tv', '860', '1.60', '537.5'], ['3', 'gC', 'tt', '2100', '3.00', '700.0']];
  var parts = [], x0 = 50;
  heads.forEach(function(hd, j){
    parts.push(r(x0, 30, hd[2], 34, j === 5 ? 'fl c3' : 'fl c1'), x(x0 + hd[2] / 2, 52, hd[0], 'b'), x(x0 + hd[2] / 2, 82, hd[1], 's'));
    rows.forEach(function(rw, i){
      var v = rw[j], cell = /^(g[ABC]|t[vt])$/.test(v) ? t(x0 + hd[2] / 2, 114 + i * 32, v) : x(x0 + hd[2] / 2, 114 + i * 32, v);
      parts.push(r(x0, 92 + i * 32, hd[2], 32, j === 5 ? 'fl lt c3' : 'bx'), cell);
    });
    x0 += hd[2];
  });
  parts.push(r(170, 208, 380, 40, 'fl lt c4', 6), x(360, 234, '"density" = "pop" / "area_km2"', 'b'), a(560, 228, 620, 190),
    t(110, 270, 'k1', 'l s'), t(110, 290, 'k2', 'l s'));
  R[21] = [F('गुणधर्म तालिका: फ़ील्ड, प्रकार और फ़ील्ड कैलकुलेटर|Attribute table: fields, types and the field calculator', 720, 300, parts, {
    gA:'गाँव क|Village A', gB:'गाँव ख|Village B', gC:'कस्बा ग|Town C', tv:'गाँव|Village', tt:'कस्बा|Town',
    k1:'हर पंक्ति = एक वस्तु; हर स्तंभ = एक फ़ील्ड। संख्याएँ Integer/Decimal में रखें, Text में नहीं।|Each row = one feature; each column = one field. Store numbers as Integer/Decimal, not Text.',
    k2:'हरा स्तंभ फ़ील्ड कैलकुलेटर से बना है (घनत्व = जनसंख्या ÷ क्षेत्रफल)।|The green column is computed with the field calculator (density = population ÷ area).'},
    'मान काल्पनिक उदाहरण हैं। क्षेत्रफल के लिए $area प्रयोग करें तो परत का CRS मीटर वाला (जैसे UTM 44N) होना चाहिए।|Values are made-up examples. If you use $area, the layer should be in a metre-based CRS such as UTM 44N.')];
})();
})(window.BHUGOL);
