/* भूगोल अध्ययन — BA सेमेस्टर I, भौतिक भूगोल (pg): टॉपिक-वार चित्र, भाग 3 (टॉपिक 19–27, वायुमंडल)।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, ac = K.ac, v = K.v, puff = K.puff;
var P = B.FIGS.pg;
var CL = 'fl ns c0';

/* 19. वायुमंडल की संरचना */
P[19] = [F('वायुमंडल की परतें और तापमान|Layers of the atmosphere and temperature', 720, 360, [
  r(80, 276, 340, 34, 'fl lt ns c3'), r(80, 170, 340, 106, 'fl lt ns c1'), r(80, 86, 340, 84, 'fl lt ns c7'), r(80, 30, 340, 56, 'fl lt ns c2'),
  r(80, 212, 340, 42, 'fl ns c1', 0).replace('/>', ' style="opacity:.35"/>'),
  l(80, 276, 420, 276, 't d'), l(80, 170, 420, 170, 't d'), l(80, 86, 420, 86, 't d'),
  l(80, 30, 80, 310), l(80, 310, 420, 310),
  x(72, 315, '0', 'r s'), x(72, 281, '12', 'r s'), x(72, 175, '50', 'r s'), x(72, 91, '80', 'r s'), x(72, 35, '100', 'r s'),
  x(140, 328, '−80', 's'), x(220, 328, '−40', 's'), x(300, 328, '0', 's'), x(340, 328, '+20', 's'),
  p('M330 310L188 276L188 254L296 170L120 86L260 30', 'sk c8'),
  t(330, 238, 'oz', 's'),
  t(430, 290, 'l1', 'l b'), t(430, 306, 'l1b', 'l s'),
  t(430, 196, 'l2', 'l b'), t(430, 212, 'l2b', 'l s'),
  t(430, 124, 'l3', 'l b'), t(430, 140, 'l3b', 'l s'),
  t(430, 54, 'l4', 'l b'), t(430, 70, 'l4b', 'l s'),
  t(250, 350, 'xl', 's'), v(30, 170, 'yl', 's')
], {oz:'ओज़ोन परत (20–35 किमी)|Ozone layer (20–35 km)',
  l1:'क्षोभमंडल|Troposphere', l1b:'0–12 किमी: मौसम, बादल; ऊँचाई के साथ ठंडा|0–12 km: weather, clouds; cools with height',
  l2:'समतापमंडल|Stratosphere', l2b:'12–50 किमी: ओज़ोन; ऊँचाई के साथ गर्म|12–50 km: ozone; warms with height',
  l3:'मध्यमंडल|Mesosphere', l3b:'50–80 किमी: सबसे ठंडी परत, उल्काएँ जलती हैं|50–80 km: coldest layer, meteors burn',
  l4:'तापमंडल (आयनमंडल)|Thermosphere (ionosphere)', l4b:'80 किमी से ऊपर: रेडियो तरंगें परावर्तित|Above 80 km: reflects radio waves',
  xl:'तापमान (°C)|Temperature (°C)', yl:'ऊँचाई (किमी)|Height (km)'},
  'लाल रेखा तापमान दिखाती है। परतों के बीच की सीमाएँ क्षोभसीमा, समतापसीमा और मध्यसीमा कहलाती हैं। क्षोभसीमा की ऊँचाई विषुवत रेखा पर लगभग 18 किमी और ध्रुवों पर लगभग 8 किमी है।|The red line shows temperature. The boundaries are the tropopause, stratopause and mesopause. The tropopause is about 18 km high at the equator and about 8 km at the poles.')];

/* 20. सूर्यातप: पृथ्वी का ऊष्मा बजट */
P[20] = [F('पृथ्वी का ऊष्मा बजट (100 इकाई सूर्यातप)|Earth’s heat budget (100 units of insolation)', 700, 340, [
  r(0, 0, 700, 60, 'fl lt ns c7'), r(0, 60, 700, 140, 'fl lt ns c1'), r(0, 200, 700, 40, 'fl lt c4'),
  t(690, 22, 'sp', 'r s'), t(690, 80, 'at', 'r s'), t(690, 226, 'gr', 'r s'),
  ac('M70 15L70 196', 'm4'), x(78, 36, '100', 'l b'),
  ac('M130 196L130 15', 'm4'), x(138, 36, '35', 'l b'),
  ac('M190 15L190 130', 'm4'), x(198, 36, '14', 'l b'),
  ac('M250 15L250 196', 'm4'), x(258, 36, '51', 'l b'),
  ac('M430 200L430 15', 'm8'), x(438, 36, '17', 'l b'),
  ac('M500 200L500 120', 'm8'), x(508, 150, '34', 'l b'),
  ac('M570 120L570 15', 'm8'), x(578, 36, '48', 'l b'),
  t(20, 262, 'k1', 'l s'), t(20, 280, 'k2', 'l s'), t(20, 298, 'k3', 'l s'), t(20, 316, 'k4', 'l s'),
  t(380, 262, 'k5', 'l s'), t(380, 280, 'k6', 'l s'), t(380, 298, 'k7', 'l s'), t(380, 316, 'k8', 'l b')
], {sp:'अंतरिक्ष|Space', at:'वायुमंडल|Atmosphere', gr:'भूतल|Ground',
  k1:'100: आने वाला सौर विकिरण (लघु तरंग)|100: incoming solar radiation (short wave)', k2:'35: परावर्तित, एल्बिडो (बादल, हिम, कण)|35: reflected, albedo (clouds, snow, particles)',
  k3:'14: वायुमंडल द्वारा अवशोषित|14: absorbed by the atmosphere', k4:'51: भूतल द्वारा अवशोषित|51: absorbed by the ground',
  k5:'17: भूतल से सीधे अंतरिक्ष में|17: from ground straight to space', k6:'34: भूतल से वायुमंडल में|34: from ground to the atmosphere',
  k7:'48: वायुमंडल से अंतरिक्ष में (14 + 34)|48: from the atmosphere to space (14 + 34)', k8:'बाहर गई कुल ऊर्जा: 35 + 17 + 48 = 100|Total out: 35 + 17 + 48 = 100'},
  'पीले तीर लघु तरंग सौर विकिरण और लाल तीर दीर्घ तरंग पार्थिव विकिरण हैं। जितनी ऊर्जा आती है उतनी ही लौट जाती है, इसलिए पृथ्वी का औसत तापमान लगभग स्थिर रहता है।|Yellow arrows are short-wave solar radiation, red arrows long-wave terrestrial radiation. As much energy leaves as arrives, so Earth’s average temperature stays nearly constant.')];

/* 21. तापमान: सामान्य ह्रास दर और तापमान व्युत्क्रमण */
P[21] = [F('सामान्य ह्रास दर और तापमान व्युत्क्रमण|Normal lapse rate and temperature inversion', 700, 300, [
  l(60, 30, 60, 250), l(60, 250, 320, 250), p('M270 250L100 50', 'sk c8'),
  t(190, 30, 'n1', 'b'), t(200, 146, 'n2', 'l s'), t(190, 272, 'xl', 's'), v(36, 140, 'yl', 's'),
  r(400, 170, 260, 80, 'fl lt ns c1'), l(380, 30, 380, 250), l(380, 250, 660, 250),
  p('M440 250L580 170L450 50', 'sk c8'),
  t(520, 30, 'i1', 'b'), t(605, 212, 'i2', 'l s'), t(530, 286, 'i3', 's'), t(520, 272, 'xl', 's'), v(356, 140, 'yl', 's')
], {n1:'सामान्य स्थिति|Normal', n2:'≈ 6.5 °C प्रति किमी|≈ 6.5 °C per km', i1:'तापमान व्युत्क्रमण|Temperature inversion',
  i2:'व्युत्क्रमण परत|Inversion layer', i3:'नीचे ठंडी वायु, ऊपर गर्म|Cold air below, warm air above', xl:'तापमान →|Temperature →', yl:'ऊँचाई →|Height →'},
  'सामान्यतः ऊँचाई बढ़ने पर तापमान घटता है। लंबी, साफ़ और शांत शीत रातों में भूमि तेज़ी से ठंडी होती है, इसलिए नीचे की वायु ऊपर से ठंडी हो जाती है; पर्वतीय घाटियों में ठंडी वायु नीचे बैठने से पाला और कोहरा पड़ता है।|Normally temperature falls with height. On long, clear, calm winter nights the ground cools fast, so the air near it becomes colder than the air above; in mountain valleys cold air drains down, bringing frost and fog.')];

/* 22–23. वायुदाब पेटियाँ और ग्रहीय पवनें: एक ही ग्लोब */
function globe(cx, cy){
  var R = 170, d = [c(cx, cy, R, 'fl lt c1')];
  [60, 30, 0, -30, -60].forEach(function(la){
    var y = cy - R * la / 90, dy = y - cy, hw = Math.sqrt(R * R - dy * dy);
    d.push(l((cx - hw).toFixed(1), y.toFixed(1), (cx + hw).toFixed(1), y.toFixed(1), la ? 't d' : 'k'));
    d.push(x((cx - hw + 6).toFixed(1), (y - 5).toFixed(1), Math.abs(la) + '°', 'l s'));
  });
  return d;
}
(function(){
  var cx = 220, cy = 210, R = 170, d = globe(cx, cy), L = {};
  var belts = [[90, 'H', 'c2', 'b1'], [60, 'L', 'c1', 'b2'], [30, 'H', 'c2', 'b3'], [0, 'L', 'c1', 'b4'], [-30, 'H', 'c2', 'b3'], [-60, 'L', 'c1', 'b2'], [-90, 'H', 'c2', 'b1']];
  belts.forEach(function(b){
    var y = cy - R * b[0] / 90, yy = b[0] === 90 ? y + 22 : b[0] === -90 ? y - 22 : y;
    d.push(c(cx, yy, 13, 'fl ' + b[2]), x(cx, yy + 5, b[1], 'b'));
    d.push(l(cx + 16, yy, 420, yy, 't'), t(426, yy + 5, b[3], 'l s'));
  });
  P[22] = [F('विश्व की वायुदाब पेटियाँ (सांकेतिक)|World pressure belts (schematic)', 720, 400, d, {
    b1:'ध्रुवीय उच्च दाब|Polar high', b2:'उप-ध्रुवीय निम्न दाब (60°)|Sub-polar low (60°)',
    b3:'उपोष्ण उच्च दाब, अश्व अक्षांश (30°)|Subtropical high, horse latitudes (30°)', b4:'विषुवतीय निम्न दाब, डोलड्रम (0°)|Equatorial low, doldrums (0°)'},
    'H = उच्च दाब, L = निम्न दाब। विषुवतीय निम्न और ध्रुवीय उच्च दाब तापीय कारणों से बनते हैं; उपोष्ण उच्च और उप-ध्रुवीय निम्न दाब गतिक (पृथ्वी के घूर्णन व वायु के अवतलन/उत्थान) कारणों से। सूर्य के उत्तरायण-दक्षिणायन के साथ पेटियाँ 5°–10° खिसकती हैं।|H = high pressure, L = low pressure. The equatorial low and polar highs are thermal; the subtropical highs and sub-polar lows are dynamic (Earth’s rotation, sinking and rising air). The belts shift 5°–10° with the overhead sun.')];
})();

(function(){
  var cx = 200, cy = 210, R = 170, d = globe(cx, cy);
  function yl(la){ return cy - R * la / 90; }
  /* नीचे-बाएँ (उ.-पू. से), ऊपर-दाएँ (द.-प. से), ऊपर-बाएँ (द.-पू. से), नीचे-दाएँ (उ.-प. से) */
  function dl(x0, y0){ return a(x0 + 22, y0 - 11, x0 - 22, y0 + 11); }
  function ur(x0, y0){ return a(x0 - 22, y0 + 11, x0 + 22, y0 - 11); }
  function ul(x0, y0){ return a(x0 + 22, y0 + 11, x0 - 22, y0 - 11); }
  function dr(x0, y0){ return a(x0 - 22, y0 - 11, x0 + 22, y0 + 11); }
  [150, 250].forEach(function(x0){
    d.push(dl(x0, yl(75)), ur(x0, yl(45)), dl(x0, yl(15)), ul(x0, yl(-15)), dr(x0, yl(-45)), ul(x0, yl(-75)));
  });
  [[75, 'w1'], [45, 'w2'], [15, 'w3'], [-15, 'w4'], [-45, 'w2'], [-75, 'w1']].forEach(function(q){
    var y = yl(q[0]); d.push(l(292, y, 400, y, 't'), t(406, y + 5, q[1], 'l s'));
  });
  var A = F('ग्रहीय (स्थायी) पवनें|Planetary (permanent) winds', 720, 400, d, {
    w1:'ध्रुवीय पूर्वी पवनें|Polar easterlies', w2:'पछुआ पवनें (पश्चिमी)|Westerlies', w3:'उ.-पू. व्यापारिक पवनें|NE trade winds', w4:'द.-पू. व्यापारिक पवनें|SE trade winds'},
    'पवनें उच्च दाब से निम्न दाब की ओर चलती हैं। कोरिऑलिस बल के कारण वे उत्तरी गोलार्ध में दाईं ओर और दक्षिणी गोलार्ध में बाईं ओर मुड़ जाती हैं (फ़ेरल का नियम)।|Winds blow from high to low pressure. The Coriolis force turns them to the right in the northern hemisphere and to the left in the southern hemisphere (Ferrel’s law).');
  var Bf = F('समुद्री समीर और स्थलीय समीर|Sea breeze and land breeze', 700, 230, [
    r(10, 150, 160, 40, 'fl lt c4'), r(170, 150, 170, 40, 'wt'), c(40, 25, 11, 'fl c4'),
    a(290, 135, 70, 135), a(50, 130, 50, 62), a(70, 50, 290, 50), a(310, 62, 310, 130),
    t(90, 176, 'hl', 's'), t(255, 176, 'cs', 's'), t(175, 216, 'sb', 'b'),
    l(350, 14, 350, 225, 't d'),
    r(360, 150, 160, 40, 'fl lt c4'), r(520, 150, 170, 40, 'wt'), c(670, 25, 9, 'fl c0'),
    a(400, 135, 640, 135), a(660, 130, 660, 62), a(640, 50, 400, 50), a(380, 62, 380, 130),
    t(440, 176, 'cl', 's'), t(605, 176, 'ws', 's'), t(525, 216, 'lb', 'b')
  ], {hl:'भूमि गर्म (निम्न दाब)|Land warm (low)', cs:'समुद्र ठंडा (उच्च दाब)|Sea cool (high)', sb:'दिन: समुद्री समीर|Day: sea breeze',
    cl:'भूमि ठंडी (उच्च दाब)|Land cool (high)', ws:'समुद्र गर्म (निम्न दाब)|Sea warm (low)', lb:'रात: स्थलीय समीर|Night: land breeze'},
    'स्थल जल की तुलना में जल्दी गर्म और जल्दी ठंडा होता है, इसलिए दिन में पवन समुद्र से स्थल की ओर और रात में स्थल से समुद्र की ओर चलती है।|Land heats and cools faster than water, so by day the wind blows from sea to land and at night from land to sea.');
  P[23] = [A, Bf];
})();

/* 24. आर्द्रता: संतृप्ति वक्र */
P[24] = [F('तापमान और जलवाष्प धारण क्षमता|Temperature and water-vapour capacity', 640, 320, [
  l(80, 270, 580, 270), l(80, 50, 80, 270),
  l(80, 230, 580, 230, 't d'), l(80, 190, 580, 190, 't d'), l(80, 150, 580, 150, 't d'), l(80, 110, 580, 110, 't d'), l(80, 70, 580, 70, 't d'),
  x(72, 275, '0', 'r s'), x(72, 235, '10', 'r s'), x(72, 195, '20', 'r s'), x(72, 155, '30', 'r s'), x(72, 115, '40', 'r s'), x(72, 75, '50', 'r s'),
  x(80, 288, '0', 's'), x(200, 288, '10', 's'), x(320, 288, '20', 's'), x(440, 288, '30', 's'), x(560, 288, '40', 's'),
  p('M80 250L140 243L200 232L260 219L320 201L380 178L440 148L500 112L560 66', 'sk c1'),
  c(440, 210, 6, 'fl ns c8'), l(440, 204, 440, 152, 't d'), l(434, 210, 292, 210, 't d'), c(290, 210, 5, 'fl ns c3'),
  t(450, 214, 'pt', 'l s'), t(446, 178, 'df', 'l s'), t(290, 252, 'dp', 's'), t(500, 96, 'sc', 'r s'),
  t(330, 312, 'xl', 's'), v(30, 160, 'yl', 's')
], {pt:'वायु: 30 °C, 15 ग्राम/घन मी|Air: 30 °C, 15 g/m³', df:'सापेक्ष आर्द्रता ≈ 15/30 = 50%|Relative humidity ≈ 15/30 = 50%',
  dp:'ओसांक ≈ 17 °C|Dew point ≈ 17 °C', sc:'संतृप्ति वक्र|Saturation curve', xl:'तापमान (°C)|Temperature (°C)', yl:'जलवाष्प (ग्राम/घन मी)|Water vapour (g/m³)'},
  'गर्म वायु अधिक जलवाष्प धारण कर सकती है। यदि वायु को बिना नमी घटाए ठंडा किया जाए तो वह ओसांक पर संतृप्त (100%) हो जाती है और संघनन से ओस, कोहरा या बादल बनते हैं।|Warm air can hold more water vapour. If air is cooled without losing moisture it becomes saturated (100%) at the dew point, and condensation forms dew, fog or clouds.')];

/* 25. बादल: ऊँचाई के अनुसार */
P[25] = [F('ऊँचाई के अनुसार बादलों के प्रकार|Cloud types by height', 720, 350, [
  l(20, 120, 520, 120, 't d'), l(20, 240, 520, 240, 't d'), l(20, 320, 700, 320),
  t(20, 30, 'th', 'l b'), t(20, 140, 'tm', 'l b'), t(20, 258, 'tl', 'l b'), t(20, 114, 'k6', 'l s'), t(20, 234, 'k2', 'l s'),
  p('M100 72Q140 48 195 54', 'sk c0'), p('M115 82Q160 62 205 70', 'sk c0'), p('M150 62Q175 52 200 44', 'sk c0'),
  c(270, 62, 5, CL), c(284, 60, 5, CL), c(298, 63, 5, CL), c(312, 60, 5, CL), c(326, 62, 5, CL), c(277, 74, 5, CL), c(291, 75, 5, CL), c(305, 74, 5, CL), c(319, 75, 5, CL),
  e(440, 70, 75, 8, 'fl lt ns c0'),
  t(150, 100, 'ci', 's'), t(298, 100, 'cc', 's'), t(440, 100, 'cs', 's'),
  r(100, 168, 170, 18, 'fl lt ns c0', 9), t(185, 212, 'as', 's'),
  puff(340, 178, 0.8, CL), puff(395, 174, 0.8, CL), t(368, 212, 'ac', 's'),
  r(80, 274, 170, 14, 'fl lt ns c0', 7), t(165, 306, 'st', 's'),
  puff(310, 276, 0.7, CL), puff(352, 272, 0.7, CL), t(332, 306, 'sc', 's'),
  puff(450, 270, 1.1, CL), t(450, 306, 'cu', 's'),
  p('M560 290Q545 260 565 230Q548 180 575 145Q560 105 585 92L540 70L690 70L632 94Q656 112 640 148Q666 185 645 228Q668 262 650 290Z', 'fl ns c0'),
  l(575, 294, 568, 316, 't'), l(600, 294, 593, 316, 't'), l(625, 294, 618, 316, 't'),
  t(612, 56, 'cb', 's')
], {th:'उच्च मेघ|High clouds', tm:'मध्य मेघ|Middle clouds', tl:'निम्न मेघ|Low clouds', k6:'≈ 6 किमी|≈ 6 km', k2:'≈ 2 किमी|≈ 2 km',
  ci:'पक्षाभ (सिरस)|Cirrus', cc:'पक्षाभ कपासी|Cirrocumulus', cs:'पक्षाभ स्तरी|Cirrostratus', as:'मध्य स्तरी|Altostratus', ac:'मध्य कपासी|Altocumulus',
  st:'स्तरी (स्ट्रेटस)|Stratus', sc:'स्तरी कपासी|Stratocumulus', cu:'कपासी (क्यूम्यलस)|Cumulus', cb:'कपासी वर्षी (क्यूम्यलोनिंबस)|Cumulonimbus'},
  'पक्षाभ मेघ हिम-कणों से बने पतले रेशे जैसे होते हैं। कपासी वर्षी मेघ धरातल से क्षोभसीमा तक ऊँचा उठता है; इसका ऊपरी भाग निहाई जैसा फैलता है और इससे गरज, बिजली, ओले व भारी वर्षा होती है।|Cirrus clouds are thin, feather-like streaks of ice crystals. A cumulonimbus rises from near the ground to the tropopause; its top spreads like an anvil and it brings thunder, lightning, hail and heavy rain.')];

/* 26. वर्षण: वर्षा के तीन प्रकार */
(function(){
  function rain(x0, y0, n, gap){ var s = ''; for (var i = 0; i < n; i++) s += l(x0 + i * gap, y0, x0 + i * gap - 5, y0 + 22, 'sk c1').replace('class="sk c1"', 'class="sk c1" style="stroke-width:2"'); return s; }
  P[26] = [F('वर्षा के तीन प्रकार|Three types of rainfall', 720, 260, [
    l(10, 210, 230, 210), c(30, 30, 12, 'fl c4'),
    a(90, 200, 95, 120), a(140, 200, 135, 120), puff(115, 86, 1.5, CL), rain(85, 104, 5, 14),
    t(115, 238, 'cv', 'b'),
    l(240, 14, 240, 250, 't d'),
    p('M255 210L360 80L470 210Z', 'fl lt c4'),
    a(255, 185, 300, 160), a(300, 158, 340, 112), puff(318, 72, 1.2, CL), rain(298, 88, 4, 13),
    t(325, 200, 'ww', 's'), t(410, 200, 'lw', 's'), t(360, 238, 'or', 'b'),
    l(480, 14, 480, 250, 't d'),
    l(490, 210, 715, 210), p('M715 210L715 115L520 210Z', 'fl lt c1'),
    a(540, 196, 690, 118), puff(640, 82, 1.3, CL), rain(615, 100, 4, 14),
    t(675, 196, 'ca', 's'), t(560, 140, 'wa', 's'), t(600, 238, 'cy', 'b')
  ], {cv:'संवहनीय वर्षा|Convectional', or:'पर्वतकृत वर्षा|Orographic', cy:'चक्रवातीय (वाताग्री) वर्षा|Cyclonic (frontal)',
    ww:'पवनमुखी ढाल|Windward', lw:'वृष्टि-छाया|Rain shadow', ca:'ठंडी वायु|Cold air', wa:'गर्म, नम वायु|Warm, moist air'},
    'तीनों में नम वायु ऊपर उठकर ठंडी होती है और संघनन से वर्षा होती है; अंतर केवल ऊपर उठने के कारण का है: तेज़ धूप से गर्म होना, पर्वत की बाधा, या ठंडी वायु के ऊपर चढ़ना।|In all three, moist air rises, cools and condenses into rain; only the cause of rising differs: strong surface heating, a mountain barrier, or warm air riding over cold air.')];
})();

/* 27. चक्रवात एवं प्रतिचक्रवात */
(function(){
  function rot(pt, k, cw){ var X = pt[0], Y = pt[1]; for (var i = 0; i < k; i++){ var nx = cw ? -Y : Y, ny = cw ? X : -X; X = nx; Y = ny; } return [X, Y]; }
  function spiral(cx, cy, pts, cw){
    var s = '';
    for (var k = 0; k < 4; k++){
      var q = pts.map(function(pt){ var r2 = rot(pt, k, cw); return (cx + r2[0]) + ' ' + (cy + r2[1]); });
      s += p('M' + q[0] + 'Q' + q[1] + ' ' + q[2], 'ar');
    }
    return s;
  }
  var A = F('चक्रवात और प्रतिचक्रवात (उत्तरी गोलार्ध, ऊपर से दृश्य)|Cyclone and anticyclone (northern hemisphere, plan view)', 700, 270, [
    c(170, 120, 40, 't'), c(170, 120, 70, 't'), c(170, 120, 100, 't'),
    spiral(170, 120, [[92, 10], [88, -70], [15, -62]], false),
    c(170, 120, 16, 'fl c1'), x(170, 126, 'L', 'b'), t(170, 245, 'cy', 'b'), t(170, 263, 'cy2', 's'),
    c(530, 120, 40, 't'), c(530, 120, 70, 't'), c(530, 120, 100, 't'),
    spiral(530, 120, [[18, -48], [85, -70], [92, 10]], true),
    c(530, 120, 16, 'fl c2'), x(530, 126, 'H', 'b'), t(530, 245, 'ac', 'b'), t(530, 263, 'ac2', 's')
  ], {cy:'चक्रवात: केंद्र में निम्न दाब|Cyclone: low pressure at the centre', cy2:'पवनें भीतर की ओर, घड़ी की विपरीत दिशा में|Winds spiral inward, anticlockwise',
    ac:'प्रतिचक्रवात: केंद्र में उच्च दाब|Anticyclone: high pressure at the centre', ac2:'पवनें बाहर की ओर, घड़ी की दिशा में|Winds spiral outward, clockwise'},
    'वृत्त समदाब रेखाएँ हैं। दक्षिणी गोलार्ध में दोनों की दिशा उलट जाती है। चक्रवात में वायु ऊपर उठती है (बादल, वर्षा); प्रतिचक्रवात में नीचे बैठती है (साफ़, शुष्क मौसम)।|The circles are isobars. In the southern hemisphere both directions reverse. In a cyclone air rises (clouds, rain); in an anticyclone it sinks (clear, dry weather).');
  var Bf = F('उष्णकटिबंधीय चक्रवात की अनुप्रस्थ काट|Cross-section of a tropical cyclone', 700, 250, [
    r(0, 200, 700, 50, 'wt'),
    p('M120 200Q100 150 140 120Q130 80 180 70L320 60Q332 120 316 200Z', 'fl ns c0'),
    p('M580 200Q600 150 560 120Q570 80 520 70L380 60Q368 120 384 200Z', 'fl ns c0'),
    a(30, 190, 108, 190), a(670, 190, 592, 190),
    a(190, 56, 60, 40), a(510, 56, 640, 40),
    a(290, 185, 300, 95), a(410, 185, 400, 95),
    p('M350 80L350 170', 'ar', 'stroke-dasharray:5 4'),
    t(350, 52, 'ey', 'b'), l(318, 100, 250, 30, 't'), t(246, 26, 'ew', 'r s'),
    t(80, 226, 'in', 's'), t(620, 226, 'in', 's'), t(350, 240, 'se', 's'), t(70, 72, 'of', 's'), t(630, 72, 'of', 's')
  ], {ey:'चक्षु (आई): शांत|Eye: calm', ew:'चक्षु भित्ति: तेज़ पवन, भारी वर्षा|Eye wall: strongest winds, heaviest rain',
    in:'नम वायु का अंतर्प्रवाह|Moist inflow', se:'गर्म महासागर (26 °C से अधिक)|Warm ocean (above 26 °C)', of:'बहिर्प्रवाह|Outflow'},
    'गर्म समुद्री जल से उठी जलवाष्प के संघनन से निकली गुप्त ऊष्मा इस तूफ़ान को ऊर्जा देती है; स्थल पर पहुँचकर यह कमज़ोर पड़ जाता है। भारत में इन्हें चक्रवात, अमेरिका में हरिकेन और पूर्वी एशिया में टाइफ़ून कहते हैं।|Latent heat released when vapour from warm sea water condenses powers the storm; it weakens over land. It is called a cyclone in India, a hurricane in America and a typhoon in East Asia.');
  P[27] = [A, Bf];
})();
})(window.BHUGOL = window.BHUGOL || {});
