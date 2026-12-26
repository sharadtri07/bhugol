/* NET इकाई 1 (भू-आकृति विज्ञान): चित्र और भारत का संकट-मानचित्र। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…] (js/figs.js), BHUGOL.NET_MAPS[इकाई][टॉपिक] = भारत का मानचित्र (js/maps.js)।
 * कुछ चित्र साइट के अपने पुराने सेट (pg, geo, agm, pal) से लिए गए हैं; इसलिए figs-*.js के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, ac = K.ac;
var lab = {}, n = 0;
/* 'हिंदी|English' लेबल सीधे लिखने के लिए */
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }
function old(paper, i, j){ var s = B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }
function poly(q){ return 'M' + q.map(function(z){ return z[0] + ' ' + z[1]; }).join('L'); }

/* 1. विचार का कालक्रम */
var steps = [['1912', 'वेगनर: महाद्वीपीय विस्थापन|Wegener: continental drift', 1], ['1928–31', 'होम्स: मैंटल में संवहन धाराएँ|Holmes: convection currents in the mantle', 2],
  ['1937', 'डु टॉइट: गोंडवाना के विस्तृत प्रमाण|du Toit: detailed Gondwana evidence', 3], ['1960–62', 'हेस: सागर-नितल प्रसरण|Hess: sea-floor spreading', 4],
  ['1963', 'वाइन–मैथ्यूज़: चुंबकीय पट्टियाँ|Vine and Matthews: magnetic stripes', 5], ['1965', 'विल्सन: रूपांतर भ्रंश|Wilson: transform faults', 7],
  ['1967–68', 'मैकेंज़ी, मॉर्गन, ले पिचॉन: प्लेट विवर्तनिकी|McKenzie, Morgan, Le Pichon: plate tectonics', 8]];
var timeline = G('विस्थापन से प्लेट विवर्तनिकी तक: कालक्रम|From drift to plate tectonics: a timeline', 600, 290,
  [a(130, 14, 130, 284)].concat(steps.map(function(s, i){ var y = 34 + i * 37; return c(130, y, 8, 'fl c' + s[2]) + x(112, y + 5, s[0], 'r b') + T(152, y + 5, s[1], 'l'); })));

/* 2. चुंबकीय पट्टियाँ और तप्त स्थल */
var stripes = (function(){
  var w = [34, 40, 26, 48, 36, 56], d = [], o = 0;
  w.forEach(function(k, i){ var cl = i % 2 ? 'bx' : 'fl c1'; d.push(r(330 + o, 62, k, 78, cl), r(330 - o - k, 62, k, 78, cl)); o += k; });
  return G('मध्य-महासागरीय कटक के दोनों ओर सममित चुंबकीय पट्टियाँ|Symmetrical magnetic stripes on both sides of a mid-ocean ridge', 660, 300, d.concat([
    r(90, 140, 480, 34, 'fl lt c4'), p('M318 260L318 176L330 140L342 176L342 260Z', 'fl c8'), l(330, 50, 330, 140, 'k d'), T(330, 40, 'कटक का अक्ष|Ridge axis', 'b'),
    a(290, 196, 180, 196), a(370, 196, 480, 196), T(190, 222, 'प्लेट दूर जाती है|Plate moves away', 's'), T(470, 222, 'प्लेट दूर जाती है|Plate moves away', 's'), T(330, 282, 'ऊपर उठता मैग्मा|Rising magma', 's'),
    T(84, 105, 'पुराना|Older', 'r s'), T(576, 105, 'पुराना|Older', 'l s'),
    r(90, 246, 20, 14, 'fl c1'), T(118, 258, 'सामान्य ध्रुवता|Normal polarity', 'l s'), r(420, 246, 20, 14, 'bx'), T(448, 258, 'उत्क्रमित ध्रुवता|Reversed polarity', 'l s')]),
    'नया नितल कटक पर बनते समय उस काल के चुंबकीय क्षेत्र को दर्ज कर लेता है। दोनों ओर समान चौड़ाई की पट्टियाँ प्रसरण का प्रमाण हैं।|New sea floor records the magnetic field of its time as it forms at the ridge. Stripes of matching width on the two sides are evidence of spreading.');
})();
var hotspot = G('स्थिर तप्त स्थल और खिसकती प्लेट: हवाई द्वीप|Fixed hotspot and moving plate: the Hawaiian Islands', 660, 300, [
  r(20, 60, 620, 74, 'wt'), r(20, 134, 620, 44, 'fl lt c4'), p('M505 290C520 240 470 210 520 178L560 178C610 210 560 240 575 290Z', 'fl c8'),
  p('M470 134L528 34L552 34L610 134Z', 'fl c2'), p('M335 134L382 52L398 52L445 134Z', 'fl c4'), p('M205 134L250 60L265 60L310 134Z', 'fl lt c4'), p('M70 134L122 84L174 134Z', 'fl lt c0'),
  T(540, 26, 'हवाई (सक्रिय)|Hawaii (active)', 'b'), T(390, 42, 'माउई|Maui'), T(257, 50, 'ओआहू|Oahu'), T(122, 76, 'काउआई|Kauai'),
  T(390, 124, '~1', 's'), T(257, 124, '~3', 's'), T(122, 124, '~5', 's'), ac('M400 158L200 158', 'm1'), T(300, 200, 'प्रशांत प्लेट की गति (उत्तर-पश्चिम)|Movement of the Pacific plate (north-west)', 's'),
  T(498, 262, 'मैंटल प्लूम|Mantle plume', 'r')],
  'अंक द्वीप की लगभग आयु दस लाख वर्ष में बताते हैं (~5 = लगभग 50 लाख वर्ष)। तप्त स्थल से दूर जाने पर आयु बढ़ती है और अपरदन से ऊँचाई घटती है।|Figures are approximate ages in millions of years. Away from the hotspot the islands become older and are lowered by erosion.');

/* 3. बलों का वर्गीकरण और उच्चावच का संतुलन */
function box(cx, y, w, s, cl, b){ return r(cx - w / 2, y, w, 34, cl, 6) + T(cx, y + 22, s, b ? 'b' : ''); }
var tree = G('भू-आकृतिक बलों का वर्गीकरण|Classification of geomorphic forces', 720, 330, [
  l(360, 44, 360, 60), l(200, 60, 560, 60), l(200, 60, 200, 74), l(560, 60, 560, 74), l(200, 108, 200, 124), l(90, 124, 300, 124), l(90, 124, 90, 138), l(300, 124, 300, 138),
  l(90, 172, 90, 202), l(300, 172, 300, 186), l(230, 186, 380, 186), l(230, 186, 230, 202), l(380, 186, 380, 202), l(560, 108, 560, 138),
  box(360, 10, 220, 'भू-आकृतिक बल|Geomorphic forces', 'fl c0', 1), box(200, 74, 180, 'अंतर्जात|Endogenetic', 'fl c8', 1), box(560, 74, 180, 'बहिर्जात|Exogenetic', 'fl c1', 1),
  box(90, 138, 150, 'आकस्मिक|Sudden', 'fl lt c8'), box(300, 138, 170, 'पटल-विरूपणी (धीमे)|Diastrophic (slow)', 'fl lt c8'),
  T(90, 222, 'भूकंप|Earthquakes'), T(90, 246, 'ज्वालामुखी|Volcanoes'),
  T(230, 222, 'महादेशजनक|Epeirogenic', 'b'), T(230, 246, 'लंबवत|Vertical', 's'), T(230, 268, 'उत्थान, अवतलन|Uplift, subsidence', 's'),
  T(380, 222, 'पर्वतजनक|Orogenic', 'b'), T(380, 246, 'क्षैतिज|Horizontal', 's'), T(380, 268, 'वलन, भ्रंशन|Folds, faults', 's'),
  r(465, 138, 240, 150, 'fl lt c1', 6), T(585, 164, 'अपक्षय|Weathering'), T(585, 190, 'बृहत् संचलन|Mass movement'), T(585, 216, 'अपरदन और परिवहन|Erosion and transport'), T(585, 242, 'निक्षेपण|Deposition'),
  T(585, 272, 'जल, हिम, पवन, तरंगें|Water, ice, wind, waves', 's'), T(360, 318, 'अंतर्जात: उच्चावच बनाते हैं | बहिर्जात: उच्चावच घटाते हैं'.replace(' | ', '; ') + '|Endogenetic forces build relief; exogenetic forces reduce it', 's')]);
var balance = G('उच्चावच: दो बलों का संतुलन|Relief: a balance of two forces', 660, 290, [
  p('M20 230L20 170C100 165 150 60 230 50C300 44 330 150 400 176L640 176L640 230Z', 'fl lt c4'), p('M392 173L640 150L640 176L400 176Z', 'fl c3'),
  ac('M230 276L230 212', 'm8'), ac('M170 276L170 222', 'm8'), ac('M290 276L290 222', 'm8'), T(345, 268, 'अंतर्जात उत्थान|Endogenetic uplift', 'l'),
  ac('M170 28L182 72', 'm1'), ac('M230 6L230 44', 'm1'), ac('M300 28L290 64', 'm1'), T(320, 30, 'अपक्षय और अपरदन|Weathering and erosion', 'l'),
  ac('M330 100C370 140 400 150 450 156', 'm1'), T(425, 122, 'अवसाद का परिवहन|Transport of sediment', 'l s'), T(545, 200, 'निक्षेपण और अवतलन|Deposition and subsidence', 's')],
  'उत्थान अपरदन से तेज़ हो तो उच्चावच बढ़ता है; दोनों बराबर हों तो गतिक संतुलन रहता है; अपरदन अधिक हो तो भूमि नीची होती है।|Relief grows when uplift is faster than erosion, stays in dynamic equilibrium when the two are equal, and is lowered when erosion is faster.');

/* 4. अपक्षय */
var weather = G('अपक्षय के तीन रूप|Three forms of weathering', 720, 262, [
  T(120, 22, 'तुषार क्रिया|Frost action', 'b'), p('M20 70L100 70L118 170L136 70L220 70L220 210L20 210Z', 'fl lt c0'), p('M100 70L118 170L136 70Z', 'fl c1'), ac('M108 110L62 110', 'm8'), ac('M128 110L174 110', 'm8'), T(118, 56, 'दरार में हिम|Ice in a crack', 's'), T(120, 238, '+9% आयतन|+9% volume', 's'),
  T(360, 22, 'भार-मुक्ति (अपशल्कन)|Pressure release (sheeting)', 'b'), p('M260 210C270 110 310 70 360 70C410 70 450 110 460 210Z', 'fl lt c4'), p('M280 210C290 130 320 92 360 92C400 92 430 130 440 210', 'k'), p('M302 210C310 150 330 116 360 116C390 116 410 150 418 210', 'k'), ac('M360 66L360 36', 'm8'), T(360, 238, 'गुंबद के समांतर चादरें|Sheets parallel to the dome', 's'),
  T(600, 22, 'गोलाभ अपक्षय|Spheroidal weathering', 'b'), r(500, 60, 200, 150, 'fl lt c2'), l(600, 60, 600, 210), l(500, 135, 700, 135),
  c(550, 97, 30, 'bx'), c(650, 97, 30, 'bx'), c(550, 172, 30, 'bx'), c(650, 172, 30, 'bx'), c(550, 97, 20, 'fl c0'), c(650, 97, 20, 'fl c0'), c(550, 172, 20, 'fl c0'), c(650, 172, 20, 'fl c0'), T(600, 238, 'संधियों से जल का प्रवेश|Water enters along joints', 's')]);
var depth = (function(){
  var zs = [[90, 'टुंड्रा|Tundra'], [200, 'टैगा|Taiga'], [310, 'स्टेपी|Steppe'], [410, 'मरुस्थल|Desert'], [515, 'सवाना|Savanna'], [630, 'वर्षावन|Rainforest']];
  return G('जलवायु और अपक्षय की गहराई (स्ट्राखोव पर आधारित, सरलीकृत)|Climate and depth of weathering (after Strakhov, simplified)', 700, 340, [
    p('M40 150L680 150L680 330L40 330Z', 'fl lt c0'), p('M40 150L40 156C110 160 150 205 200 205C255 205 270 166 320 164C360 162 380 154 420 154C470 156 490 215 530 230C570 244 590 305 640 305L680 305L680 150Z', 'fl c2'),
    p('M40 128C110 122 150 88 200 88C260 90 300 118 350 128C390 134 420 136 440 132C490 118 520 82 560 60C600 40 640 36 680 36', 'sk c1'), T(470, 58, 'वर्षा|Rainfall', 'r b')]
    .concat(zs.map(function(z){ return l(z[0], 146, z[0], 154) + T(z[0], 24, z[1], z[0] === 630 ? 'b' : ''); }))
    .concat([T(585, 200, 'अपक्षयित परत|Weathered layer', 'b'), T(250, 290, 'ताज़ी शैल|Fresh rock', 'b'), T(50, 324, '← ध्रुव की ओर|← Towards the pole', 'l s'), T(670, 324, 'विषुवत रेखा की ओर →|Towards the equator →', 'r s')]),
    'जहाँ ताप और जल दोनों अधिक हैं, वहाँ रेगोलिथ सबसे गहरा है। मरुस्थल में जल और टुंड्रा में ताप की कमी अपक्षय को सीमित करती है।|The regolith is deepest where both heat and water are plentiful. Lack of water limits weathering in deserts, and lack of heat limits it in tundra.');
})();

/* 5. पेंक के विकास-चरण */
var penck = G('पेंक: उत्थान की दर और उच्चावच का विकास|Penck: rate of uplift and development of relief', 720, 330, [
  l(60, 20, 60, 270), a(60, 270, 706, 270), K.p('M60 262L150 256C220 240 260 150 330 104C390 76 430 66 480 66C540 80 590 190 640 244L700 254', 'sk c8'), p('M60 266L150 262C220 254 270 196 330 176C390 148 430 138 480 138C540 170 590 232 640 256L700 260', 'sk c1'),
  l(150, 30, 150, 270, 't d'), l(330, 30, 330, 270, 't d'), l(480, 30, 480, 270, 't d'), l(640, 30, 640, 270, 't d'),
  T(105, 290, 'प्राइमाररुम्फ़|Primärrumpf', 's'), T(240, 290, 'आरोही|Waxing', 'b'), T(405, 290, 'एकसमान|Uniform', 'b'), T(560, 290, 'अवरोही|Waning', 'b'), T(672, 310, 'एंडरुम्फ़|Endrumpf', 's'),
  T(240, 310, 'उत्तल ढाल|Convex slopes', 's'), T(405, 310, 'सीधी ढाल|Straight slopes', 's'), T(560, 310, 'अवतल ढाल|Concave slopes', 's'),
  T(405, 52, 'शिखर|Summits', 'cc c8'), T(405, 176, 'घाटी-तल|Valley floors', 'cc c1'), K.p('M445 76L445 132', 'ar2'), T(452, 110, 'उच्चावच|Relief', 'l s'),
  '<text x="36" y="150" transform="rotate(-90 36 150)" class="s">{' + (function(){ lab.yy = 'ऊँचाई|Height'; return 'yy'; })() + '}</text>'],
  'दो वक्रों के बीच का अंतर उच्चावच है: आरोही चरण में बढ़ता, एकसमान में स्थिर और अवरोही में घटता है।|The gap between the curves is relief: it widens in the waxing phase, stays constant in the uniform phase and narrows in the waning phase.');

/* 6. ढाल विकास की तुलना */
var slopes = (function(){
  function pan(ox, name, who, lines, cl){
    return [l(ox + 6, 190, ox + 222, 190), T(ox + 114, 22, name, 'b'), T(ox + 114, 218, who, 's')].concat(lines.map(function(q, i){
      return p(q(ox), 'sk ' + cl, 'stroke-width:' + (i ? 2 : 3.4) + (i ? ';stroke-dasharray:7 4' : '')); }));
  }
  function P(pts){ return function(o){ return poly(pts.map(function(z){ return [z[0] + o, z[1]]; })); }; }
  function C(y){ return function(o){ return 'M' + (o + 10) + ' ' + y + 'C' + (o + 80) + ' ' + y + ' ' + (o + 120) + ' ' + (190 - (190 - y) * .12) + ' ' + (o + 215) + ' 190'; }; }
  return G('ढाल विकास के तीन सिद्धांत (मोटी रेखा: आरंभिक ढाल; टूटी रेखाएँ: बाद की ढालें)|Three theories of slope development (thick line: initial slope; broken lines: later slopes)', 720, 234, [].concat(
    pan(0, 'ढाल ह्रास|Slope decline', 'डेविस|Davis', [P([[10, 50], [70, 50], [215, 190]]), C(76), C(110), C(146)], 'c1'),
    pan(245, 'ढाल प्रतिस्थापन|Slope replacement', 'पेंक|Penck', [P([[10, 50], [130, 50], [170, 190]]), P([[10, 50], [96, 50], [127, 160], [170, 190]]), P([[10, 50], [54, 50], [74, 122], [170, 190]]), P([[10, 122], [170, 190]])], 'c2'),
    pan(490, 'समांतर निवर्तन|Parallel retreat', 'किंग|King', [P([[10, 50], [130, 50], [170, 190]]), P([[10, 50], [96, 50], [135, 185], [170, 190]]), P([[10, 50], [62, 50], [100, 180], [170, 190]]), P([[10, 50], [28, 50], [64, 175], [170, 190]])], 'c8')),
    'ह्रास में पूरा कोण घटता है, प्रतिस्थापन में नीचे की मंद ढाल ऊपर बढ़ती है, और समांतर निवर्तन में कगार का कोण वही रहता है तथा पेडिमेंट चौड़ा होता है।|In decline the whole angle falls; in replacement the gentle lower slope grows upward; in parallel retreat the scarp keeps its angle and the pediment widens.');
})();

/* 7. प्रत्यास्थ प्रतिक्षेप */
var rebound = (function(){
  function pan(o, name, fence, extra){
    return [r(o, 40, 100, 170, 'fl lt c4'), r(o + 100, 40, 100, 170, 'fl lt c3'), l(o + 100, 34, o + 100, 216), T(o + 100, 22, name, 'b')].concat(fence, extra || []);
  }
  return G('प्रत्यास्थ प्रतिक्षेप सिद्धांत (ऊपर से दृश्य)|Elastic rebound theory (seen from above)', 700, 250, [].concat(
    pan(20, '1. आरंभ|1. Start', [l(20, 125, 220, 125, 'sk c7')]),
    pan(250, '2. विकृति का संचय|2. Strain builds up', [p('M250 95C310 95 335 105 350 125C365 145 390 155 450 155', 'sk c7')], [ac('M275 190L275 60', 'm8'), ac('M425 60L425 190', 'm8')]),
    pan(480, '3. खिसकाव और भूकंप|3. Slip and earthquake', [l(480, 95, 580, 95, 'sk c7'), l(580, 155, 680, 155, 'sk c7')], [c(580, 125, 9, 'fl c8')]),
    [T(350, 238, 'बैंगनी रेखा: भ्रंश को पार करती बाड़|Purple line: a fence crossing the fault', 's')]));
})();

/* 8. स्खलन और हिमस्खलन */
var slide = G('घूर्णी भूस्खलन के अंग|Parts of a rotational landslide', 680, 320, [
  p('M20 300L20 60L190 60C196 170 300 262 480 252L520 262L660 262L660 300Z', 'fl lt c4'), l(190, 60, 520, 262, 't d'), p('M205 123C241 203 336 260 480 252L575 262C590 240 540 226 490 218C420 200 380 196 330 160C290 134 250 126 205 123Z', 'fl c2'), p('M190 60C196 170 300 262 480 252', 'sk c8'),
  l(150, 60, 154, 74), l(168, 60, 171, 78), T(150, 44, 'शीर्ष दरारें|Crown cracks', 's'), l(197, 96, 270, 60, 't'), T(276, 62, 'मुख्य कगार|Main scarp', 'l'), l(330, 158, 390, 108, 't'), T(396, 108, 'खिसका हुआ पिंड|Displaced mass', 'l'),
  l(560, 246, 590, 200, 't'), T(596, 196, 'पाद|Toe', 'l'), l(262, 214, 200, 262, 't'), T(196, 280, 'सर्पण-तल|Slip surface', ''), ac('M300 176L420 226', 'm7')],
  'जल का भार और छिद्र जल-दाब सर्पण-तल पर प्रतिरोध घटाते हैं; नदी या सड़क से पाद कट जाए तो सहारा भी हट जाता है। टूटी रेखा: मूल ढाल।|The weight of water and pore-water pressure lower resistance along the slip surface; cutting the toe by a river or road also removes support. Broken line: original slope.');
var slab = G('स्लैब हिमस्खलन|Slab avalanche', 680, 300, [
  p('M20 40L20 290L660 290L660 270Z', 'fl lt c0'), p('M20 40L20 18L250 101L250 131Z', 'fl lt c1'), p('M20 40L660 270L660 266L20 34Z', 'fl c8'), p('M300 119L300 147L520 226L520 198Z', 'fl c1'),
  ac('M400 134L500 170', 'm8'), l(262, 104, 290, 70, 't'), T(294, 66, 'शीर्ष दरार (क्राउन)|Crown fracture', 'l'), T(410, 122, 'खिसकता हिम-स्लैब|Sliding slab', 'l'), l(570, 236, 590, 206, 't'), T(560, 200, 'कमज़ोर परत|Weak layer', 'l'), T(150, 230, 'ढाल: प्रायः 30–45°|Slope: usually 30–45°', 'b'), T(150, 256, '(चित्र में कोण घटाया गया है)|(angle reduced in the figure)', 's')],
  'ऊपर की जुड़ी हुई हिम-परत नीचे के कमज़ोर स्तर पर टूटकर एक साथ खिसकती है। ताज़ा हिम, पवन, तापवृद्धि या स्कीयर का भार इसे प्रेरित कर सकता है।|A cohesive upper layer breaks over a weak layer and slides as one piece. New snow, wind, warming or the weight of a skier can trigger it.');

(B.NET_FIGS = B.NET_FIGS || {})[0] = [
  set(old('pg', 6), old('pal', 8), timeline),
  set(old('pg', 7), stripes, hotspot, old('pal', 1)),
  set(tree, balance, old('geo', 8)),
  set(weather, depth),
  set(old('geo', 3), penck, old('geo', 4)),
  set(old('agm', 7, 0), slopes, old('agm', 7, 1)),
  set(rebound, old('geo', 9), old('geo', 11, 0), old('geo', 11, 1), old('geo', 11, 2), old('geo', 10)),
  set(slide, slab)
];
(B.NET_MAPS = B.NET_MAPS || {})[0] = {7: {
  title:{hi:'भारत: प्रमुख भू-आकृतिक संकट क्षेत्र', en:'India: main areas of geomorphic hazards'},
  items:[
    {n:1, c:8, hi:'भूकंपीय क्षेत्र V के भाग: कश्मीर, हिमाचल, उत्तराखंड, उत्तर बिहार, पूर्वोत्तर, कच्छ, अंडमान-निकोबार', en:'Parts of seismic zone V: Kashmir, Himachal, Uttarakhand, north Bihar, North-East, Kachchh, Andaman and Nicobar', at:[[74.6,34.2],[75.9,32.4],[80.3,29.8],[86.1,26.3],[93.2,26.6],[69.8,23.4],[92.7,10.9]]},
    {n:2, c:4, hi:'भूस्खलन-प्रवण: उत्तर-पश्चिम हिमालय, दार्जिलिंग-सिक्किम, पूर्वोत्तर पहाड़ियाँ, पश्चिमी घाट (मालिन, वायनाड)', en:'Landslide-prone: North-West Himalaya, Darjeeling–Sikkim, North-East hills, Western Ghats (Malin, Wayanad)', at:[[77.4,31],[88.4,27.1],[93.2,24.2],[73.7,19.2],[76.1,11.7]]},
    {n:3, c:1, hi:'हिमस्खलन-प्रवण: काराकोरम-लद्दाख, लाहौल-स्पीति, उत्तराखंड का उच्च हिमालय', en:'Avalanche-prone: Karakoram–Ladakh, Lahaul–Spiti, high Himalaya of Uttarakhand', at:[[77.1,35.2],[77.5,33],[79.2,30.9]]},
    {n:4, c:2, sq:1, hi:'सक्रिय ज्वालामुखी: बैरन द्वीप', en:'Active volcano: Barren Island', at:[[93.86,12.28]]},
    {n:5, c:7, hi:'प्लेट के भीतर के भूकंप: कोयना (1967), लातूर (1993), जबलपुर (1997)', en:'Earthquakes inside the plate: Koyna (1967), Latur (1993), Jabalpur (1997)', at:[[73.75,17.4],[76.6,18.1],[79.9,23.2]]}
  ],
  note:{hi:'चिह्न केवल सामान्य स्थिति बताते हैं, क्षेत्र की सीमा नहीं।', en:'Symbols show general location only, not the limits of the areas.'}
}};
})(window.BHUGOL);
