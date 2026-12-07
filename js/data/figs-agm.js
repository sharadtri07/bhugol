/* भूगोल अध्ययन — MA सेमेस्टर I, उच्च भू-आकृति विज्ञान (agm): टॉपिक-वार चित्र।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। डेविस, पेंक, किंग, हैक और तंत्र उपागम के चित्र figs-geo.js से लिए गए हैं,
 * इसलिए यह फ़ाइल उसके बाद लोड होनी चाहिए। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v;
var GE = B.FIGS.geo || [], A = B.FIGS.agm = B.FIGS.agm || [];
function pts(list){ return list.map(function(q, i){ return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join(''); }

/* 0. डेविस की त्रयी: संरचना, प्रक्रम, अवस्था */
A[0] = [F('स्थलरूप के तीन नियंत्रक (डेविस की त्रयी)|Three controls of a landform (Davis’s trio)', 640, 262, [
  l(300, 62, 150, 196), l(340, 62, 490, 196), l(220, 223, 420, 223),
  r(220, 8, 200, 54, 'fl lt c8', 8), t(320, 30, 'st', 'b'), t(320, 52, 'st2', 's'),
  r(20, 196, 200, 54, 'fl lt c1', 8), t(120, 218, 'pr', 'b'), t(120, 240, 'pr2', 's'),
  r(420, 196, 200, 54, 'fl lt c3', 8), t(520, 218, 'sg', 'b'), t(520, 240, 'sg2', 's'),
  c(320, 150, 44, 'fl c4'), t(320, 156, 'lf', 'b')
], {st:'संरचना|Structure', st2:'शैल का प्रकार, वलन, भ्रंश|Rock type, folds, faults', pr:'प्रक्रम|Process', pr2:'नदी, हिमनद, पवन, तरंगें|Rivers, ice, wind, waves',
  sg:'अवस्था (समय)|Stage (time)', sg2:'युवा, प्रौढ़, वृद्ध|Youth, maturity, old age', lf:'स्थलरूप|Landform'},
  'आधुनिक भू-आकृति विज्ञान में ‘अवस्था’ के स्थान पर प्रक्रिया की दर, जलवायु, मानवीय प्रभाव और तंत्र उपागम पर अधिक बल है; ऐतिहासिक और प्रक्रम दोनों उपागम साथ चलते हैं।|Modern geomorphology stresses process rates, climate, human impact and the systems approach rather than ‘stage’; the historical and process approaches now work together.')];

/* 1–4. शास्त्रीय सिद्धांत: भू-आकृति विज्ञान (GE) से */
if (GE[3]) A[1] = GE[3];
if (GE[4]) A[2] = GE[4];
if (GE[5]) A[3] = GE[5];
if (GE[6]) A[4] = GE[6];

/* 5. भूदृश्य काल-निर्धारण */
(function(){
  function X(yr){ return 80 + yr * 0.013; }
  function Y(pc){ return 250 - pc * 2; }
  var curve = [];
  for (var yr = 0; yr <= 40000; yr += 500) curve.push([X(yr), Y(100 * Math.pow(0.5, yr / 5730))]);
  var d = [l(80, 40, 80, 250), l(80, 250, 610, 250),
    x(72, 255, '0', 'r s'), x(72, 205, '25', 'r s'), x(72, 155, '50', 'r s'), x(72, 105, '75', 'r s'), x(72, 55, '100', 'r s'),
    x(80, 268, '0', 's'), x(210, 268, '10,000', 's'), x(340, 268, '20,000', 's'), x(470, 268, '30,000', 's'), x(600, 268, '40,000', 's'),
    p(pts(curve), 'sk c8'),
    l(80, 150, X(5730), 150, 't d'), l(X(5730), 150, X(5730), 250, 't d'), l(80, 200, X(11460), 200, 't d'), l(X(11460), 200, X(11460), 250, 't d'),
    c(X(5730), 150, 5, 'fl ns c8'), c(X(11460), 200, 5, 'fl ns c8'),
    t(X(5730) + 10, 140, 'h1', 'l s'), t(X(11460) + 10, 192, 'h2', 'l s'),
    t(345, 290, 'xl', 's'), v(30, 150, 'yl', 's')];
  var Fa = F('रेडियोकार्बन (C-14) का क्षय|Decay of radiocarbon (C-14)', 640, 300, d, {
    h1:'5730 वर्ष: आधा बचा (अर्ध-आयु)|5730 years: half left (half-life)', h2:'11,460 वर्ष: एक-चौथाई|11,460 years: one quarter',
    xl:'जीव की मृत्यु के बाद के वर्ष|Years since the organism died', yl:'बचा हुआ C-14 (%)|C-14 remaining (%)'},
    'जीवित रहते जीव वायुमंडल जितना C-14 रखता है; मृत्यु के बाद यह घटने लगता है। नमूने में बचे C-14 से आयु निकलती है। लगभग 50,000 वर्ष से पुराने नमूनों के लिए यह विधि उपयोगी नहीं।|A living organism holds C-14 at the atmospheric level; after death it decays. The C-14 left in a sample gives its age. The method is not useful beyond about 50,000 years.');
  var rings = [], w = [6, 3, 9, 4, 4, 12, 5, 3, 8, 6, 10, 4, 7, 3, 5], q = 20, i = 0;
  while (q < 610){ rings.push(q); q += w[i % w.length] + 2; i++; }
  var bars = [[330, 610, 44, 'b1'], [170, 450, 104, 'b2'], [20, 300, 164, 'b3']], d2 = [];
  bars.forEach(function(b){
    d2.push(r(b[0], b[2], b[1] - b[0], 26, 'fl lt c4'));
    rings.forEach(function(rx){ if (rx > b[0] && rx < b[1]) d2.push(l(rx, b[2], rx, b[2] + 26, 't')); });
    d2.push(b[0] > 100 ? t(b[0] - 8, b[2] + 18, b[3], 'r s') : t(b[1] + 8, b[2] + 18, b[3], 'l s'));
  });
  [345, 380, 420, 190, 230, 275].forEach(function(px, k){
    var near = rings.reduce(function(m, rx){ return Math.abs(rx - px) < Math.abs(m - px) ? rx : m; }, rings[0]);
    d2.push(l(near, k < 3 ? 70 : 130, near, k < 3 ? 104 : 164, 't d'));
  });
  d2.push(a(20, 212, 610, 212), t(315, 228, 'tm', 's'));
  var Fb = F('वृक्ष-वलय कालक्रम: मिलान से कालक्रम बढ़ाना (क्रॉस-डेटिंग)|Tree-ring chronology: extending it by cross-dating', 640, 236, d2, {
    b1:'जीवित वृक्ष|Living tree', b2:'पुरानी इमारत की लकड़ी|Timber from an old building', b3:'दलदल में दबा प्राचीन तना|Ancient trunk buried in a bog',
    tm:'वर्तमान की ओर →|Towards the present →'},
    'हर वर्ष एक वलय बनता है; गीले वर्षों में चौड़ा और सूखे वर्षों में पतला। बिंदुदार रेखाएँ समान वलय-प्रतिरूप जोड़ती हैं। लाइकेनोमेट्री में चट्टान पर उगे सबसे बड़े लाइकेन के व्यास से सतह की न्यूनतम आयु आँकी जाती है।|One ring forms each year: wide in wet years, narrow in dry ones. Dotted lines join matching ring patterns. In lichenometry the diameter of the largest lichen on a rock gives the minimum age of the surface.');
  A[5] = [Fa, Fb];
})();

/* 6. व्यवधान एवं बहुचक्रीय स्थलरूप */
A[6] = [F('युग्मित नदी वेदिकाएँ (अनुप्रस्थ काट)|Paired river terraces (cross-section)', 720, 300, [
  p('M20 40L120 40L140 90L230 90L250 150L320 150L340 200L380 200L400 200L420 150L490 150L510 90L600 90L620 40L700 40L700 260L20 260Z', 'fl lt c4'),
  p('M352 200L358 214L382 214L388 200Z', 'wt'),
  x(185, 82, 'T₃', 'b'), x(285, 142, 'T₂', 'b'), x(455, 142, 'T₂', 'b'), x(555, 82, 'T₃', 'b'), x(370, 194, 'T₁', 'b'),
  t(370, 236, 'rv', 's'), t(360, 286, 'lg', 's')
], {rv:'वर्तमान नदी और बाढ़ मैदान|Present river and floodplain', lg:'T₃ सबसे पुरानी और सबसे ऊँची; T₁ सबसे नई|T₃ is the oldest and highest; T₁ the youngest'},
  'हर बार आधार तल गिरने या भूमि उठने (पुनर्युवन) पर नदी अपने पुराने बाढ़ मैदान को काटकर नीचे बहने लगती है; पुराने मैदान के बचे भाग वेदिकाएँ बन जाते हैं। दोनों ओर समान ऊँचाई की वेदिकाएँ युग्मित कहलाती हैं।|Each time base level falls or the land rises (rejuvenation), the river cuts down through its old floodplain; the remnants of the old floodplain become terraces. Terraces at the same height on both sides are paired.'),
  F('पुनर्युवन और निक प्वाइंट|Rejuvenation and the knickpoint', 720, 300, [
  r(600, 262, 120, 38, 'wt'),
  p('M30 60Q200 170 420 200L440 232Q560 258 700 262L700 300L30 300Z', 'fl lt c4'),
  l(420, 200, 715, 200, 't d'), t(715, 194, 'ob', 'r s'), t(715, 256, 'nb', 'r s'),
  c(430, 216, 6, 'fl ns c8'), l(436, 212, 500, 168, 't'), t(504, 166, 'kp', 'l s'),
  a(400, 182, 320, 166), t(300, 150, 'mg', 's'), t(150, 60, 'oc', 's')
], {ob:'पुराना आधार तल|Old base level', nb:'नया (निचला) आधार तल|New (lower) base level', kp:'निक प्वाइंट (जलप्रपात / क्षिप्रिका)|Knickpoint (waterfall / rapids)',
  mg:'निक प्वाइंट शीर्ष की ओर खिसकता है|The knickpoint migrates headward', oc:'पुराने चक्र की मंद परिच्छेदिका|Gentle profile of the old cycle'},
  'समुद्र तल गिरने से नदी के मुहाने पर नया तीव्र खंड बनता है। निक प्वाइंट के ऊपर पुराने चक्र की और नीचे नए चक्र की परिच्छेदिका होती है; यही बहुचक्रीय भूदृश्य का प्रमाण है।|A fall in sea level creates a new steep reach at the river mouth. Above the knickpoint lies the profile of the old cycle and below it that of the new; this is evidence of a polycyclic landscape.')];

/* 7. ढाल विकास: ढाल के तत्व और नौ-इकाई मॉडल */
(function(){
  var Fa = F('ढाल परिच्छेदिका के चार तत्व|Four elements of a slope profile', 680, 270, [
    p('M20 60Q120 60 180 96L208 176L360 230Q450 258 660 262L660 270L20 270Z', 'fl lt c4'),
    l(20, 40, 180, 40, 't'), l(20, 34, 20, 46, 't'), l(180, 34, 180, 46, 't'),
    t(100, 28, 'e1', 's'), l(196, 136, 260, 120, 't'), t(264, 124, 'e2', 'l s'),
    l(290, 200, 340, 172, 't'), t(344, 170, 'e3', 'l s'), t(520, 238, 'e4', 's')
  ], {e1:'1. उत्तल शिखर (आरोही ढाल)|1. Convex crest (waxing slope)', e2:'2. मुक्त फलक (खड़ी चट्टान)|2. Free face (rock wall)',
    e3:'3. सीधी ढाल (मलबा ढाल)|3. Straight (debris) slope', e4:'4. अवतल पाद (अवरोही ढाल)|4. Concave foot (waning slope)'},
    'वुड (1942) और किंग ने ये चार तत्व पहचाने। हर ढाल में चारों नहीं होते; आर्द्र प्रदेशों में उत्तल-अवतल और शुष्क प्रदेशों में मुक्त फलक व पेडिमेंट प्रमुख होते हैं।|Wood (1942) and King identified these four elements. Not every slope has all four; convexo-concave slopes dominate humid regions, free faces and pediments arid ones.');
  var m = [[55, 34], [122, 42], [198, 64], [244, 126], [316, 180], [432, 222], [530, 236], [606, 258], [644, 260]];
  var d = [p('M20 50L90 50L150 60Q200 70 230 100L260 170L380 220Q440 242 480 245L580 252L590 280L670 280L680 252L700 252L700 300L20 300Z', 'fl lt c4'),
    p('M587 268L673 268L670 280L590 280Z', 'wt')];
  m.forEach(function(q, i){ d.push(c(q[0], q[1], 10, 'fl c2'), x(q[0], q[1] + 5, String(i + 1), 's')); });
  for (var i = 0; i < 9; i++) d.push(t(i < 5 ? 30 : 380, 330 + (i % 5) * 20, 'u' + (i + 1), 'l s'));
  var Fb = F('डैलरिंपल आदि (1968) का नौ-इकाई भू-सतह मॉडल|Nine-unit land-surface model of Dalrymple et al. (1968)', 720, 420, d, {
    u1:'1. जल-विभाजक (अंतर्प्रवाह क्षेत्र)|1. Interfluve', u2:'2. रिसाव ढाल|2. Seepage slope', u3:'3. उत्तल सर्पण ढाल|3. Convex creep slope',
    u4:'4. पतन फलक (खड़ी चट्टान)|4. Fall face', u5:'5. परिवहन मध्य-ढाल|5. Transportational midslope', u6:'6. कोल्यूवियल पाद ढाल|6. Colluvial footslope',
    u7:'7. जलोढ़ अंगुष्ठ ढाल|7. Alluvial toeslope', u8:'8. वाहिका भित्ति|8. Channel wall', u9:'9. वाहिका तल|9. Channel bed'},
    'हर इकाई में प्रमुख प्रक्रिया अलग है: ऊपर रासायनिक अपक्षय और रिसाव, बीच में सर्पण, पतन व परिवहन, और नीचे निक्षेपण व नदी क्रिया।|Each unit has its own dominant process: chemical weathering and seepage above, creep, fall and transport in the middle, and deposition and stream action below.');
  A[7] = [Fa, Fb];
})();

/* 8. अपरदन सतहें */
A[8] = [F('अपरदन सतहें और समशिखर (सांकेतिक)|Erosion surfaces and accordant summits (schematic)', 720, 290, [
  l(20, 60, 700, 60, 't d'), l(20, 130, 700, 130, 't d'), l(20, 200, 700, 200, 't d'),
  p('M20 270L20 212L60 202L90 206L120 132L170 129L200 160L230 62L280 60L320 64L350 140L380 133L420 170L450 202L500 203L540 232L580 202L620 206L660 252L700 262L700 270Z', 'fl lt c4'),
  t(24, 54, 's1', 'l s'), t(24, 124, 's2', 'l s'), t(696, 190, 's3', 'r s'), t(275, 48, 'ac', 's')
], {s1:'सतह I (प्राचीनतम, सबसे ऊँची)|Surface I (oldest, highest)', s2:'सतह II|Surface II', s3:'सतह III (नवीनतम)|Surface III (youngest)',
  ac:'समशिखर|Accordant summits'},
  'एक ही ऊँचाई पर स्थित अनेक शिखर किसी पुरानी समतल अपरदन सतह (पेनिप्लेन, पेडिप्लेन) के अवशेष माने जाते हैं। सीढ़ीनुमा कई स्तर बार-बार हुए उत्थान और नए अपरदन चक्रों का क्रम (भू-अनाच्छादन कालक्रम) बताते हैं।|Many summits at the same height are taken as remnants of an old planation surface (peneplain, pediplain). Several stepped levels record repeated uplift and new erosion cycles (denudation chronology).')];

/* 9. भू-आकृतिक मानचित्रण: नमूना मानचित्र */
(function(){
  var d = [r(20, 20, 400, 280, 'fl lt c3'), r(20, 20, 400, 60, 'fl lt c7'),
    p('M20 45Q120 30 220 48T420 40', 'sk c8', 'stroke-dasharray:7 5;stroke-width:2.5'),
    l(20, 80, 420, 80)];
  for (var q = 30; q < 420; q += 20) d.push(l(q, 80, q, 88));
  d.push(p('M170 205Q200 185 280 202L300 300L180 300Z', 'fl lt c1'),
    p('M120 222L172 207L182 300L120 300Z', 'fl lt c4'), p('M284 205L340 220L340 300L300 300Z', 'fl lt c4'),
    p('M200 82L130 170Q200 190 270 170Z', 'fl lt c2'),
    p('M200 82Q190 150 220 190Q260 230 232 260Q205 290 262 300', 'sk c1'),
    p('M315 70Q332 40 350 70', 'k'), a(332, 58, 332, 76));
  var lg = [['h', 'r', 'c7'], ['rc', 'dash'], ['sc', 'tick'], ['fn', 'r', 'c2'], ['fp', 'r', 'c1'], ['tr', 'r', 'c4'], ['rv', 'line'], ['ls', 'arc']];
  lg.forEach(function(it, i){
    var y = 46 + i * 34;
    if (it[1] === 'r') d.push(r(450, y - 12, 34, 16, 'fl lt ' + it[2]));
    else if (it[1] === 'dash') d.push(p('M450 ' + (y - 4) + 'L484 ' + (y - 4), 'sk c8', 'stroke-dasharray:7 5;stroke-width:2.5'));
    else if (it[1] === 'tick') d.push(l(450, y - 8, 484, y - 8), l(458, y - 8, 458, y), l(474, y - 8, 474, y));
    else if (it[1] === 'line') d.push(p('M450 ' + (y - 4) + 'L484 ' + (y - 4), 'sk c1'));
    else d.push(p('M452 ' + y + 'Q467 ' + (y - 18) + ' 482 ' + y, 'k'));
    d.push(t(496, y + 1, it[0], 'l s'));
  });
  A[9] = [F('भू-आकृतिक मानचित्र का नमूना (काल्पनिक क्षेत्र)|Sample geomorphological map (imaginary area)', 720, 320, d, {
    h:'संरचनात्मक पहाड़ियाँ|Structural hills', rc:'कटक शिखर|Ridge crest', sc:'कगार (स्कार्प)|Scarp', fn:'जलोढ़ पंख|Alluvial fan',
    fp:'बाढ़ मैदान|Floodplain', tr:'नदी वेदिका|River terrace', rv:'नदी|River', ls:'भूस्खलन निशान|Landslide scar'},
    'भू-आकृतिक मानचित्र केवल ऊँचाई नहीं, बल्कि स्थलरूप का प्रकार, उत्पत्ति, आयु और वर्तमान प्रक्रियाएँ भी चिह्नों और रंगों से दिखाता है।|A geomorphological map shows not just height but the type, origin, age and present processes of landforms, using symbols and colours.')];
})();

/* 10. तंत्र उपागम: भू-आकृति विज्ञान (GE) से */
if (GE[7]) A[10] = GE[7];

/* 11. आपदा जोखिम */
(function(){
  function cc(cx, cy, cl){ return '<circle cx="' + cx + '" cy="' + cy + '" r="90" class="fl ' + cl + '" style="fill-opacity:.4"/>'; }
  A[11] = [F('आपदा जोखिम के तीन घटक|Three components of disaster risk', 640, 320, [
    t(300, 24, 'fm', 'b'),
    cc(250, 130, 'c8'), cc(350, 130, 'c1'), cc(300, 215, 'c4'),
    t(196, 110, 'hz', 'b'), t(196, 130, 'hz2', 's'), t(404, 110, 'vl', 'b'), t(404, 130, 'vl2', 's'),
    t(300, 262, 'ex', 'b'), t(300, 282, 'ex2', 's'), t(300, 160, 'rk', 'b')
  ], {fm:'जोखिम = संकट × सुभेद्यता × अभिमुखता|Risk = hazard × vulnerability × exposure', hz:'संकट|Hazard', hz2:'भूस्खलन, बाढ़, भूकंप|Landslide, flood, quake',
    vl:'सुभेद्यता|Vulnerability', vl2:'कमज़ोर भवन, गरीबी|Weak buildings, poverty', ex:'अभिमुखता|Exposure', ex2:'लोग, सड़कें, बाँध|People, roads, dams', rk:'जोखिम|Risk'},
    'तीनों में से किसी एक को घटाने से जोखिम घटता है। भू-आकृति विज्ञान संकट वाले क्षेत्रों की पहचान, मानचित्रण (जैसे भूस्खलन संकट क्षेत्रीकरण) और सुरक्षित निर्माण-स्थल चुनने में सहायता करता है।|Reducing any one of the three reduces risk. Geomorphology helps identify and map hazard zones (e.g. landslide hazard zonation) and choose safe sites for construction.')];
})();

/* 12. भूजल संभावना और स्थलरूप */
A[12] = [F('स्थलरूप के अनुसार भूजल की संभावना|Groundwater potential by landform', 720, 300, [
  p('M20 60L80 48L140 90L172 160Q260 200 360 214L700 224L700 300L20 300Z', 'fl lt c7'),
  p('M172 160Q260 200 360 214L345 236Q250 222 182 190Z', 'fl c2'),
  p('M300 212L700 222L700 282Q500 282 300 212Z', 'fl c4'),
  p('M160 172Q300 250 700 250', 'sk c1', 'stroke-dasharray:6 5;stroke-width:2'),
  t(80, 28, 'z1', 'b'), t(265, 140, 'z2', 'b'), t(560, 196, 'z3', 'b'),
  t(100, 250, 'hr', 's'), t(520, 268, 'al', 's')
], {z1:'पहाड़ी: कम|Hills: low', z2:'पेडिमेंट: मध्यम|Pediment: moderate', z3:'जलोढ़ मैदान: अधिक|Alluvial plain: high', hr:'कठोर शैल|Hard rock', al:'जलोढ़ (जलभृत)|Alluvium (aquifer)'},
  'नारंगी परत अपक्षयित शैल और नीली बिंदुदार रेखा जल-स्तर है। जलोढ़ मैदान, पुरा-वाहिकाएँ और भाबर जैसे क्षेत्र जल अधिक रखते और पुनर्भरण करते हैं; खड़ी ढाल वाली पहाड़ियाँ वर्षा-जल को शीघ्र बहा देती हैं।|The orange layer is weathered rock and the dotted blue line the water table. Alluvial plains, palaeochannels and the Bhabar hold and recharge more water; steep hills shed rainwater quickly.')];
})(window.BHUGOL = window.BHUGOL || {});
