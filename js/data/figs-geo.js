/* भूगोल अध्ययन — BA सेमेस्टर I, भू-आकृति विज्ञान (geo, GE): टॉपिक-वार चित्र।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। जो टॉपिक भौतिक भूगोल (pg) में भी हैं (समस्थिति, नदी, हिमनद, सागरीय, शुष्क स्थलरूप),
 * उनके चित्र वहीं से लिए गए हैं, इसलिए यह फ़ाइल figs-pg-* के बाद लोड होनी चाहिए। मौलिक, सांकेतिक आरेख। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v;
var PG = B.FIGS.pg, G = B.FIGS.geo = B.FIGS.geo || [];
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }

/* 0. प्रकृति एवं क्षेत्र: भू-आकृतिक प्रक्रियाएँ */
G[0] = [F('भू-आकृतिक प्रक्रियाएँ|Geomorphic processes', 700, 290, [
  r(250, 14, 200, 44, 'fl c4', 8), t(350, 42, 'm', 'b'),
  l(350, 58, 350, 78), l(175, 78, 525, 78), a(175, 78, 175, 98), a(525, 78, 525, 98),
  r(75, 100, 200, 44, 'fl lt c8', 6), t(175, 127, 'en', 'b'),
  r(425, 100, 200, 44, 'fl lt c1', 6), t(525, 127, 'ex', 'b'),
  t(175, 172, 'e1'), t(175, 196, 'e2'), t(175, 220, 'e3'), t(175, 244, 'e4', 's'),
  t(525, 172, 'x1'), t(525, 196, 'x2'), t(525, 220, 'x3'), t(525, 244, 'x4', 's'),
  t(350, 278, 'o', 's')
], {m:'भू-आकृतिक प्रक्रियाएँ|Geomorphic processes', en:'अंतर्जात (आंतरिक)|Endogenic (internal)', ex:'बहिर्जात (बाह्य)|Exogenic (external)',
  e1:'पटल विरूपण: वलन, भ्रंशन|Diastrophism: folding, faulting', e2:'ज्वालामुखीयता, भूकंप|Volcanism, earthquakes', e3:'महाद्वीप व पर्वत निर्माण|Building continents, mountains', e4:'ऊर्जा: पृथ्वी की आंतरिक ऊष्मा|Energy: Earth’s internal heat',
  x1:'अपक्षय|Weathering', x2:'वृहद संचलन|Mass movement', x3:'अपरदन, परिवहन, निक्षेपण|Erosion, transport, deposition', x4:'कारक: नदी, हिमनद, पवन, तरंगें, भूजल|Agents: rivers, ice, wind, waves, groundwater',
  o:'अंतर्जात बल धरातल को ऊँचा-नीचा करते हैं; बहिर्जात बल उसे समतल करने में लगे रहते हैं।|Endogenic forces raise and deform the surface; exogenic forces keep wearing it down.'})];

/* 2. समय और स्थान: पैमाने */
G[2] = [F('स्थलरूपों का आकार और उनके विकास का समय|Size of landforms and the time they take', 680, 330, [
  a(90, 280, 650, 280), a(90, 280, 90, 22),
  e(160, 240, 70, 18, 'fl lt c1'), t(160, 245, 'f1', 's'),
  e(270, 195, 70, 18, 'fl lt c3'), t(270, 200, 'f2', 's'),
  e(380, 150, 70, 18, 'fl lt c4'), t(380, 155, 'f3', 's'),
  e(490, 105, 70, 18, 'fl lt c2'), t(490, 110, 'f4', 's'),
  e(590, 60, 60, 18, 'fl lt c7'), t(590, 65, 'f5', 's'),
  t(160, 298, 'a1', 's'), t(380, 298, 'a2', 's'), t(590, 298, 'a3', 's'),
  x(82, 245, '1', 'r s'), x(82, 200, '10²', 'r s'), x(82, 155, '10⁴', 'r s'), x(82, 110, '10⁶', 'r s'), x(82, 65, '10⁸', 'r s'),
  t(370, 322, 'xl', 's'), v(30, 150, 'yl', 's')
], {f1:'रिपल चिह्न|Ripples', f2:'विसर्प, स्तूप|Meanders, dunes', f3:'घाटियाँ|Valleys', f4:'पर्वत श्रेणी|Mountain ranges', f5:'महाद्वीप|Continents',
  a1:'1 वर्ग मी|1 m²', a2:'1 वर्ग किमी|1 km²', a3:'10 लाख वर्ग किमी|10⁶ km²', xl:'क्षेत्रफल (लघुगणकीय मापक) →|Area (log scale) →', yl:'समय, वर्ष (लघुगणकीय) →|Time, years (log) →'},
  'छोटे स्थलरूप कम समय में बनते-बिगड़ते हैं, बड़े स्थलरूपों को लाखों-करोड़ों वर्ष लगते हैं। इसलिए किसी स्थलरूप का अध्ययन उसी के उपयुक्त समय और स्थान के पैमाने पर किया जाता है।|Small landforms form and change quickly; large ones take millions of years. So each landform is studied at the time and space scale that suits it.')];

/* 3. डेविस का अपरदन चक्र */
G[3] = [F('डेविस का भौगोलिक चक्र|Davis’s geographical cycle', 700, 330, [
  l(80, 30, 80, 260), l(80, 260, 650, 260), l(80, 260, 650, 260, 't d'),
  l(250, 30, 250, 260, 't d'), l(450, 30, 450, 260, 't d'),
  t(180, 30, 's1', 'b'), t(350, 30, 's2', 'b'), t(550, 30, 's3', 'b'),
  p('M80 260L110 60Q300 70 400 150Q520 230 640 245', 'sk c8'),
  p('M80 260L110 75Q150 220 250 240Q450 250 640 252', 'sk c1'),
  p('M250 86L250 236', 'ar2'), t(258, 165, 'mr', 'l s'),
  t(118, 54, 'up', 'l s'), t(560, 278, 'pp', 's'),
  p('M100 302L140 302', 'sk c8'), t(148, 307, 'u1', 'l s'), p('M380 302L420 302', 'sk c1'), t(428, 307, 'u2', 'l s'),
  t(365, 326, 'xl', 's'), v(36, 150, 'yl', 's')
], {s1:'युवावस्था|Youth', s2:'प्रौढ़ावस्था|Maturity', s3:'वृद्धावस्था|Old age', mr:'अधिकतम उच्चावच|Maximum relief',
  up:'तीव्र उत्थान|Rapid uplift', pp:'समप्राय मैदान (पेनिप्लेन)|Peneplain', u1:'ऊपरी वक्र: शिखर, जल-विभाजक|Upper curve: summits, divides',
  u2:'निचला वक्र: घाटी तल|Lower curve: valley floors', xl:'समय →|Time →', yl:'आधार तल से ऊँचाई|Height above base level'},
  'डेविस (1899): स्थलरूप = संरचना + प्रक्रम + अवस्था। तीव्र उत्थान के बाद युवावस्था में नदियाँ घाटियाँ गहरी करती हैं, प्रौढ़ावस्था में उच्चावच सबसे अधिक होता है और वृद्धावस्था में पूरा क्षेत्र आधार तल के निकट समप्राय मैदान बन जाता है।|Davis (1899): landform = structure + process + stage. After rapid uplift, rivers deepen valleys in youth, relief peaks in maturity, and in old age the region is worn down to a peneplain near base level.')];

/* 4. पेंक: ढाल के रूप */
(function(){
  var sh = [['M20 50Q160 50 200 200', 'p1', 'q1'], ['M20 50L200 200', 'p2', 'q2'], ['M20 50Q60 200 200 200', 'p3', 'q3']];
  var d = sh.map(function(s, i){
    return g(i * 235, 0, [p(s[0] + 'L200 210L20 210Z', 'fl lt c4'), p(s[0], 'sk c2'), t(110, 236, s[1], 'b'), t(110, 256, s[2], 's')]);
  });
  G[4] = [F('पेंक: उत्थान की दर और ढाल का आकार|Penck: rate of uplift and slope form', 700, 270, d, {
    p1:'उत्तल ढाल|Convex slope', q1:'आरोही विकास: उत्थान तेज़ होता जाए|Waxing: uplift speeding up',
    p2:'सीधी ढाल|Straight slope', q2:'समान विकास: उत्थान = अपरदन|Uniform: uplift = erosion',
    p3:'अवतल ढाल|Concave slope', q3:'अवरोही विकास: उत्थान धीमा|Waning: uplift slowing'},
    'पेंक (1924) के अनुसार ढाल का आकार उत्थान और अपरदन की सापेक्ष दर पर निर्भर है, अवस्था पर नहीं। उनकी ढालें समानांतर रूप से पीछे हटती हैं और नीचे की मंद ढाल ऊपर की तीव्र ढाल को प्रतिस्थापित करती जाती है।|In Penck’s view (1924) slope form depends on the relative rates of uplift and erosion, not on stage. Slopes retreat parallel to themselves, and gentler lower slopes progressively replace steeper upper ones.')];
})();

/* 5. किंग: पेडिप्लेनेशन */
G[5] = [F('किंग: कगार का समांतर पीछे हटना और पेडिमेंट|King: parallel scarp retreat and the pediment', 680, 280, [
  p('M20 70L300 70L330 85L360 160Q420 195 650 225L650 260L20 260Z', 'fl lt c4'),
  p('M300 70L420 70L450 85L480 160', 't d'), p('M420 70L540 70L570 85L600 160', 't d'),
  p('M530 214Q560 150 590 219Z', 'fl c4'),
  a(600, 46, 360, 46), t(480, 36, 'rt', 's'),
  t(160, 58, 'pl', 'b'),
  l(296, 118, 342, 120, 't'), t(290, 122, 'sc', 'r s'),
  t(450, 240, 'pd', 'b'), t(545, 142, 'in', 's')
], {rt:'कगार का समांतर पीछे हटना (बिंदुदार: पुरानी स्थितियाँ)|Parallel scarp retreat (dotted: earlier positions)', pl:'पठार (पुरानी उच्च सतह)|Plateau (old high surface)', sc:'कगार (स्कार्प)|Scarp',
  pd:'पेडिमेंट|Pediment', in:'इन्सेलबर्ग|Inselberg'},
  'किंग (1953): कगार अपनी ढाल बनाए रखते हुए पीछे हटता है और उसके आगे मंद ढाल वाला पेडिमेंट चौड़ा होता जाता है। अनेक पेडिमेंट मिलकर पेडिप्लेन बनाते हैं; बीच-बीच में बचे टीले इन्सेलबर्ग हैं।|King (1953): the scarp keeps its angle as it retreats, and a gently sloping pediment widens in front of it. Many pediments merge into a pediplain; leftover hills are inselbergs.')];

/* 6. हैक: गतिक साम्य */
G[6] = [F('डेविस और हैक: समय के साथ उच्चावच|Davis and Hack: relief through time', 700, 280, [
  l(60, 40, 60, 240), l(60, 240, 320, 240),
  p('M60 70Q150 80 300 215', 'sk c8'), p('M60 200Q150 228 300 232', 'sk c1'),
  t(190, 30, 'd1', 'b'), t(190, 262, 'xl', 's'), v(40, 140, 'yl', 's'),
  l(380, 40, 380, 240), l(380, 240, 660, 240),
  p('M380 235Q420 80 470 80L650 80', 'sk c8'), p('M380 240Q420 180 470 180L650 180', 'sk c1'),
  p('M600 86L600 174', 'ar2'), t(592, 135, 'cr', 'r s'), t(520, 66, 'eq', 's'),
  t(520, 30, 'h1', 'b'), t(520, 262, 'xl', 's'), v(360, 140, 'yl', 's')
], {d1:'डेविस: उच्चावच घटता जाता है|Davis: relief keeps falling', h1:'हैक: गतिक साम्य|Hack: dynamic equilibrium',
  cr:'उच्चावच स्थिर|Relief constant', eq:'उत्थान = अपरदन|Uplift = erosion', xl:'समय →|Time →', yl:'ऊँचाई|Height'},
  'लाल रेखा शिखर और नीली रेखा घाटी तल है। हैक (1960) के अनुसार जब उत्थान और अपरदन बराबर हों तो स्थलरूप का आकार समय के साथ नहीं बदलता; वह शैल के प्रकार और प्रक्रियाओं के अनुसार समायोजित रहता है, इसलिए मॉडल समय-स्वतंत्र है।|Red is the summit line, blue the valley floor. In Hack’s view (1960), when uplift and erosion balance, the form of the land does not change with time; it stays adjusted to rock type and processes, so the model is time-independent.')];

/* 7. प्रक्रिया–प्रतिक्रिया तंत्र */
G[7] = [F('प्रक्रिया–प्रतिक्रिया तंत्र|A process–response system', 700, 240, [
  r(20, 50, 190, 74, 'fl lt c4', 8), t(115, 80, 'i1', 'b'), t(115, 104, 'i2', 's'),
  r(255, 50, 190, 74, 'fl lt c1', 8), t(350, 80, 'p1', 'b'), t(350, 104, 'p2', 's'),
  r(490, 50, 190, 74, 'fl lt c3', 8), t(585, 80, 'r1', 'b'), t(585, 104, 'r2', 's'),
  a(210, 87, 253, 87), a(445, 87, 488, 87),
  p('M585 124L585 162L350 162L350 128', 'ar'), t(468, 182, 'fb', 's'),
  t(350, 222, 'ex', 's')
], {i1:'निवेश|Input', i2:'वर्षा, उत्थान, ऊर्जा|Rain, uplift, energy', p1:'प्रक्रिया|Process', p2:'अपरदन, परिवहन, निक्षेपण|Erosion, transport, deposition',
  r1:'स्वरूप (प्रतिक्रिया)|Form (response)', r2:'ढाल, वाहिका का आकार|Slope, channel shape', fb:'ऋणात्मक प्रतिपुष्टि: स्व-नियमन|Negative feedback: self-regulation',
  ex:'उदाहरण: ढाल तीव्र → अपरदन अधिक → ढाल मंद → अपरदन कम → साम्यावस्था|Example: steep slope → more erosion → gentler slope → less erosion → equilibrium'},
  'तंत्र दृष्टिकोण (चोर्ले, 1962) में स्थलरूप को एक खुला तंत्र माना जाता है जिसमें ऊर्जा और पदार्थ आते-जाते हैं। स्वरूप बदलने से प्रक्रिया बदलती है और ऋणात्मक प्रतिपुष्टि तंत्र को साम्यावस्था की ओर ले जाती है।|In the systems approach (Chorley, 1962) a landform is an open system through which energy and matter flow. A change in form changes the process, and negative feedback steers the system towards equilibrium.')];

/* 8. समस्थिति: भौतिक भूगोल से */
if (PG[5]) G[8] = PG[5];

/* 9. भूकंपीयता */
(function(){
  var d = [r(20, 80, 340, 180, 'fl lt c4'), l(20, 80, 360, 80),
    c(190, 200, 30, 't'), c(190, 200, 60, 't'),
    l(190, 80, 190, 196, 't d'), c(190, 200, 7, 'fl ns c8'), p('M182 80L190 66L198 80Z', 'fl c8'),
    t(190, 56, 'ep', 's'), l(196, 204, 250, 236, 't'), t(254, 240, 'fo', 'l s'), t(200, 140, 'dp', 'l s')];
  var px = [420, 426, 432, 452, 472, 478, 484, 504, 524, 530, 536, 556, 576, 582, 588, 608, 628, 634, 640];
  px.forEach(function(q){ d.push(l(q, 48, q, 72)); });
  d.push(p('M420 135Q433 115 446 135T472 135T498 135T524 135T550 135T576 135T602 135T628 135', 'sk c2'),
    p('M420 210Q440 180 460 210T500 210T540 210T580 210T620 210', 'sk c8'), l(410, 226, 650, 226, 't'),
    t(530, 98, 'pw', 's'), t(530, 168, 'sw', 's'), t(530, 248, 'lw', 's'));
  G[9] = [F('भूकंप: उद्गम केंद्र, अधिकेंद्र और तरंगें|Earthquake: focus, epicentre and waves', 680, 270, d, {
    ep:'अधिकेंद्र (एपीसेंटर)|Epicentre', fo:'उद्गम केंद्र (फ़ोकस)|Focus (hypocentre)', dp:'केंद्र की गहराई|Focal depth',
    pw:'P-तरंग: अनुदैर्ध्य, सबसे तेज़; ठोस, द्रव, गैस में|P-wave: longitudinal, fastest; solid, liquid, gas',
    sw:'S-तरंग: अनुप्रस्थ; केवल ठोस में|S-wave: transverse; solids only', lw:'L-तरंग: धरातलीय, सबसे विनाशकारी|L-wave: surface wave, most destructive'},
    'तीनों तरंगें इसी क्रम में सिस्मोग्राफ़ पर पहुँचती हैं: पहले P, फिर S, अंत में L। भूकंप का परिमाण रिक्टर मापक पर और तीव्रता (क्षति) मरकैली मापक पर मापी जाती है।|The waves reach a seismograph in this order: P first, then S, then L. Magnitude is measured on the Richter scale and intensity (damage) on the Mercalli scale.')];
})();

/* 10. ज्वालामुखीयता */
G[10] = [F('ज्वालामुखी और आंतरिक आग्नेय आकृतियाँ|A volcano and intrusive igneous forms', 680, 330, [
  r(20, 170, 640, 150, 'fl lt c7'),
  p('M505 170Q570 145 635 170Z', 'fl lt c7'),
  p('M200 170L330 50L350 50L480 170Z', 'fl c4'), p('M245 150L331 70M300 150L333 100', 't'), p('M435 150L349 70M380 150L347 100', 't'),
  p('M334 60L346 60L352 250L328 250Z', 'fl c8'), p('M330 50L340 64L350 50', 'k'),
  e(340, 272, 80, 26, 'fl c8'),
  r(350, 206, 140, 8, 'fl c8'),
  p('M276 258L284 258L232 170L224 170Z', 'fl c8'),
  p('M520 225Q570 178 620 225Z', 'fl c8'),
  p('M30 320Q50 262 120 262Q180 262 200 320Z', 'fl dk c8'),
  t(340, 36, 'cr', 's'), l(400, 115, 470, 92, 't'), t(474, 92, 'ly', 'l s'),
  l(334, 140, 262, 112, 't'), t(258, 112, 'vt', 'r s'),
  t(340, 277, 'mc', 'b'), t(420, 232, 'sl', 's'), l(229, 200, 196, 206, 't'), t(192, 210, 'dk', 'r s'),
  t(570, 250, 'lc', 's'), t(115, 300, 'bt', 'b'), t(60, 160, 'gs', 's')
], {cr:'क्रेटर|Crater', ly:'लावा व राख की परतें|Layers of lava and ash', vt:'नली (निलय)|Vent', mc:'मैग्मा कक्ष|Magma chamber',
  sl:'सिल|Sill', dk:'डाइक|Dyke', lc:'लैकोलिथ|Laccolith', bt:'बैथोलिथ|Batholith', gs:'धरातल|Ground'},
  'धरातल पर निकला मैग्मा लावा कहलाता है और बहिर्वेधी आकृतियाँ (शंकु, लावा पठार) बनाता है। भीतर ही ठंडा होने वाला मैग्मा अंतर्वेधी आकृतियाँ बनाता है: क्षैतिज परत सिल, खड़ी दीवार डाइक, गुंबद लैकोलिथ और विशाल गहरा पिंड बैथोलिथ।|Magma that reaches the surface is lava and builds extrusive forms (cones, lava plateaus). Magma that cools underground forms intrusive bodies: a horizontal sheet is a sill, a vertical wall a dyke, a dome a laccolith and a huge deep mass a batholith.'),
  F('ज्वालामुखी शंकुओं के प्रकार|Types of volcanic cone', 680, 170, [
  l(10, 120, 670, 120, 't'),
  p('M20 120Q60 82 120 76Q180 82 220 120Z', 'fl c4'),
  p('M250 120Q330 104 350 40L370 40Q390 104 470 120Z', 'fl c4'),
  p('M540 120L578 64L602 64L640 120Z', 'fl c4'),
  t(120, 144, 'sh', 'b'), t(120, 162, 'sh2', 's'), t(360, 144, 'cp', 'b'), t(360, 162, 'cp2', 's'), t(590, 144, 'cn', 'b'), t(590, 162, 'cn2', 's')
], {sh:'शील्ड ज्वालामुखी|Shield volcano', sh2:'तरल बेसाल्टी लावा, मंद ढाल|Runny basalt lava, gentle slopes',
  cp:'मिश्रित (स्ट्रैटो) शंकु|Composite (strato) cone', cp2:'लावा व राख की परतें, विस्फोटक|Lava and ash layers, explosive',
  cn:'सिंडर शंकु|Cinder cone', cn2:'छोटा, खड़ी ढाल|Small, steep-sided'},
  'उदाहरण: मौना लोआ (शील्ड), फ़्यूजीयामा और विसूवियस (मिश्रित)।|Examples: Mauna Loa (shield), Fuji and Vesuvius (composite).')];

/* 11. वलन एवं भ्रंशन */
(function(){
  function band(Y, h, cl){
    var Y2 = Y + h;
    return p('M20 ' + Y + 'Q95 ' + (Y - 90) + ' 170 ' + Y + 'Q245 ' + (Y + 90) + ' 320 ' + Y + 'Q395 ' + (Y - 90) + ' 470 ' + Y + 'Q545 ' + (Y + 90) + ' 620 ' + Y +
      'L620 ' + Y2 + 'Q545 ' + (Y2 + 90) + ' 470 ' + Y2 + 'Q395 ' + (Y2 - 90) + ' 320 ' + Y2 + 'Q245 ' + (Y2 + 90) + ' 170 ' + Y2 + 'Q95 ' + (Y2 - 90) + ' 20 ' + Y2 + 'Z', 'fl ' + cl);
  }
  var A = F('वलन: अपनति और अभिनति|Folding: anticline and syncline', 640, 300, [
    band(80, 30, 'c4'), band(110, 30, 'c2'), band(140, 30, 'c3'), band(170, 30, 'c7'),
    l(95, 30, 95, 250, 't d'), l(245, 40, 245, 260, 't d'), l(395, 30, 395, 250, 't d'), l(545, 40, 545, 260, 't d'),
    t(95, 22, 'an', 's'), t(395, 22, 'an', 's'), t(245, 284, 'sy', 's'), t(545, 284, 'sy', 's')
  ], {an:'अपनति (ऐन्टिक्लाइन)|Anticline', sy:'अभिनति (सिंक्लाइन)|Syncline'},
    'क्षैतिज संपीडन से परतें मुड़ जाती हैं: ऊपर उठा मोड़ अपनति और नीचे धँसा मोड़ अभिनति है। बिंदुदार रेखाएँ मोड़ के अक्षीय तल हैं। हिमालय, आल्प्स जैसे वलित पर्वत इसी से बने।|Horizontal compression bends the layers: an upfold is an anticline, a downfold a syncline. Dotted lines are axial planes. Fold mountains such as the Himalaya and Alps formed this way.');
  var fs = [['M10 100C35 20 85 20 110 100', 'f1'], ['M15 100C20 40 35 20 50 20C80 20 105 70 125 100', 'f2'], ['M10 100C40 10 130 10 80 100', 'f3'], ['M120 100L45 100C5 100 5 50 45 50L120 50', 'f4']];
  var Bd = fs.map(function(f, i){ return g(i * 170, 10, [p(f[0], 'sk c2', 'stroke-width:9'), t(65, 135, f[1], 's')]); });
  var Bf = F('वलन के प्रकार|Types of fold', 680, 160, Bd, {f1:'सममित वलन|Symmetrical', f2:'असममित वलन|Asymmetrical', f3:'उलटा (अधिवलित) वलन|Overturned', f4:'शयान वलन|Recumbent'},
    'संपीडन जितना अधिक, वलन उतना ही झुकता जाता है; अत्यधिक दबाव में परतें टूटकर ग्रीवा-खंड (नापे) बनाती हैं।|The stronger the compression, the more the fold leans over; under extreme pressure the layers break and form nappes.');
  function blk(d){ return p(d, 'fl lt c4'); }
  var C = F('भ्रंशन और भ्रंश स्थलरूप|Faulting and fault landforms', 680, 170, [
    g(0, 10, [blk('M10 40L80 40L100 120L10 120Z'), blk('M85 60L150 60L150 120L100 120Z'), a(50, 22, 14, 22), a(110, 22, 146, 22), t(80, 145, 'n', 's')]),
    g(170, 10, [blk('M10 60L85 60L100 120L10 120Z'), blk('M80 40L150 40L150 120L100 120Z'), a(14, 22, 50, 22), a(146, 22, 110, 22), t(80, 145, 'rv', 's')]),
    g(340, 10, [blk('M10 40L60 40L75 120L10 120Z'), blk('M65.6 70L94.4 70L85 120L75 120Z'), blk('M100 40L150 40L150 120L85 120Z'), t(80, 145, 'rf', 's')]),
    g(510, 10, [blk('M10 70L59.4 70L50 120L10 120Z'), blk('M65 40L95 40L110 120L50 120Z'), blk('M100.6 70L150 70L150 120L110 120Z'), t(80, 145, 'hs', 's')])
  ], {n:'सामान्य भ्रंश (तनाव)|Normal fault (tension)', rv:'उत्क्रम भ्रंश (संपीडन)|Reverse fault (compression)', rf:'भ्रंश घाटी (ग्राबेन)|Rift valley (graben)', hs:'होर्स्ट (ब्लॉक पर्वत)|Horst (block mountain)'},
    'तीर बल की दिशा दिखाते हैं। दो भ्रंशों के बीच धँसा खंड भ्रंश घाटी (जैसे नर्मदा, ताप्ती घाटी) और ऊपर उठा खंड होर्स्ट या ब्लॉक पर्वत (जैसे वोस्जेस, ब्लैक फ़ॉरेस्ट) बनाता है।|Arrows show the direction of force. A block dropped between two faults forms a rift valley (e.g. the Narmada and Tapi valleys); a raised block forms a horst or block mountain (e.g. the Vosges, Black Forest).');
  G[11] = [A, Bf, C];
})();

/* 12. वृहद संचलन */
(function(){
  function pill(cx, cy, k, cl){ return r(cx - 78, cy - 15, 156, 30, 'fl lt ' + cl, 15) + t(cx, cy + 5, k, 's'); }
  G[12] = [F('वृहद संचलन: गति और नमी के अनुसार|Mass movement by speed and moisture', 680, 320, [
    a(90, 280, 650, 280), a(90, 280, 90, 26),
    pill(175, 52, 'rf', 'c8'), pill(310, 98, 'sl', 'c2'), pill(330, 168, 'su', 'c4'), pill(560, 70, 'mf', 'c1'),
    pill(505, 168, 'ef', 'c7'), pill(220, 238, 'cr', 'c3'), pill(530, 238, 'so', 'c5'),
    t(370, 304, 'xl', 's'), v(50, 150, 'yl', 's')
  ], {rf:'शैल पतन (रॉकफ़ॉल)|Rockfall', sl:'भूस्खलन (स्लाइड)|Landslide', su:'अवसर्पण (स्लम्प)|Slump', mf:'पंक प्रवाह (मडफ़्लो)|Mudflow',
    ef:'भू-प्रवाह (अर्थफ़्लो)|Earthflow', cr:'मृदा सर्पण (सॉयल क्रीप)|Soil creep', so:'सॉलिफ़्लक्शन|Solifluction',
    xl:'नमी: शुष्क → आर्द्र|Moisture: dry → wet', yl:'गति: मंद → तीव्र|Speed: slow → fast'},
    'गुरुत्व के कारण ढाल पर शैल और मृदा का नीचे खिसकना वृहद संचलन है। मृदा सर्पण बहुत धीमा (मिलीमीटर प्रति वर्ष) होता है, जबकि शैल पतन और पंक प्रवाह क्षणों में होते हैं। तीव्र ढाल, भारी वर्षा, भूकंप और वनों की कटाई इसे बढ़ाते हैं।|Mass movement is the downslope movement of rock and soil under gravity. Soil creep is very slow (millimetres a year), while rockfalls and mudflows happen in moments. Steep slopes, heavy rain, earthquakes and deforestation make it more likely.')];
})();

/* 13–16. नदी, हिमनद, सागरीय, शुष्क स्थलरूप: भौतिक भूगोल से */
if (PG[8]) G[13] = PG[8];
if (PG[10]) G[14] = PG[10];
if (PG[11]) G[15] = PG[11];
if (PG[9]) G[16] = PG[9];
})(window.BHUGOL = window.BHUGOL || {});
