/* भूगोल अध्ययन — MA सेमेस्टर I, पुराभूगोल (pal): टॉपिक-वार चित्र और भारत का जीवाश्म-स्थल मानचित्र।
 * सहायक फ़ंक्शन BHUGOL.FK figs-pg-1.js से आते हैं। मौलिक, सांकेतिक आरेख; मापक के अनुसार नहीं। Static data, no storage. */
(function(B){
'use strict';
var K = B.FK, t = K.t, x = K.x, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, F = K.F, v = K.v;
B.FIGS = B.FIGS || {};
var R = B.FIGS.pal = B.FIGS.pal || [];
function g(dx, dy, parts){ return '<g transform="translate(' + dx + ' ' + dy + ')">' + parts.join('') + '</g>'; }
function f1(n){ return (+n).toFixed(1); }
/* दोहराने योग्य छद्म-यादृच्छिक संख्या (हर बार एक जैसा चित्र) */
function rnd(seed){ var s = seed; return function(){ s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
/* वर्ग चिह्न + लेबल (लेजेंड) */
function key(x0, y0, cls, k){ return r(x0, y0 - 11, 14, 14, cls, 3) + t(x0 + 20, y0, k, 'l s'); }

/* 0. पुराभूगोल: प्रमाण से मानचित्र तक */
R[0] = [F('प्रमाणों से पुराभौगोलिक मानचित्र तक|From evidence to a palaeogeographic map', 720, 268, [
  r(10, 20, 240, 32, 'fl lt c4', 6), t(130, 41, 'e1'),
  r(10, 60, 240, 32, 'fl lt c4', 6), t(130, 81, 'e2'),
  r(10, 100, 240, 32, 'fl lt c4', 6), t(130, 121, 'e3'),
  r(10, 140, 240, 32, 'fl lt c4', 6), t(130, 161, 'e4'),
  r(10, 180, 240, 32, 'fl lt c4', 6), t(130, 201, 'e5'),
  r(10, 220, 240, 32, 'fl lt c4', 6), t(130, 241, 'e6'),
  a(250, 36, 293, 128), a(250, 76, 293, 132), a(250, 116, 293, 135), a(250, 156, 293, 138), a(250, 196, 293, 142), a(250, 236, 293, 146),
  r(295, 108, 160, 60, 'fl lt c7', 8), t(375, 134, 'rc', 'b'), t(375, 155, 'un', 's'),
  a(455, 138, 483, 138),
  t(597, 22, 'mp', 'b'),
  r(485, 30, 225, 212, 'wt', 8),
  p('M512 122Q520 72 595 75Q672 78 672 140Q672 205 590 205Q510 205 512 150Z', 'fl ns lt c1'),
  p('M535 125Q545 92 595 95Q648 98 650 140Q652 182 590 185Q532 186 532 150Z', 'fl c4'),
  p('M560 168l14-20l14 20M582 168l12-16l12 16', 'k'),
  t(590, 90, 'sh', 's'), t(592, 136, 'ld', 'b'), t(702, 232, 'dp', 'r s')
], {e1:'शैल संलक्षणी (फेसीज़)|Rock facies', e2:'जीवाश्म|Fossils', e3:'पुराचुंबकत्व|Palaeomagnetism', e4:'समस्थानिक व काल-निर्धारण|Isotopes and dating',
  e5:'सूचक निक्षेप|Indicator deposits', e6:'प्राचीन मृदा व भू-आकृतियाँ|Old soils and landforms', rc:'पुनर्निर्माण|Reconstruction', un:'एकरूपतावाद के आधार पर|using uniformitarianism',
  mp:'पुराभौगोलिक मानचित्र|Palaeogeographic map', sh:'उथला सागर|Shallow sea', ld:'स्थल|Land', dp:'गहरा सागर|Deep sea'},
  'अतीत को सीधे देखा नहीं जा सकता; कई अप्रत्यक्ष प्रमाणों को जोड़कर किसी एक समय के स्थल और जल का वितरण मानचित्र पर बनाया जाता है।|The past cannot be seen directly; many indirect lines of evidence are combined to map the land and water of one moment in time.'),
F('सूचक निक्षेप और उनका पर्यावरण|Indicator deposits and the environments they record', 720, 192, [
  /* कोयला */
  r(8, 8, 168, 176, 'bx', 8),
  r(28, 24, 128, 18, 'fl lt c4'), r(28, 42, 128, 10, 'fl dk c0'), r(28, 52, 128, 16, 'fl lt c0'), r(28, 68, 128, 12, 'fl dk c0'), r(28, 80, 128, 20, 'fl lt c4'),
  p('M44 60q8-6 16 0M96 58q8-6 16 0', 'k'),
  t(92, 132, 'n1', 'b'), t(92, 158, 'v1', 's'),
  /* लवण */
  r(184, 8, 168, 176, 'bx', 8),
  c(318, 36, 14, 'fl c4'),
  r(212, 72, 26, 26, 'fl lt c7'), r(240, 78, 20, 20, 'fl lt c7'), r(262, 66, 32, 32, 'fl lt c7'), r(296, 80, 18, 18, 'fl lt c7'), r(226, 52, 18, 18, 'fl lt c7'),
  l(200, 98, 336, 98),
  t(268, 132, 'n2', 'b'), t(268, 158, 'v2', 's'),
  /* टिलाइट */
  r(360, 8, 168, 176, 'bx', 8),
  r(380, 24, 128, 76, 'fl lt c0'),
  p('M392 40l14-6l8 10l-6 12l-14-2zM430 30l22 4l4 18l-16 10l-14-10zM470 46l12-4l8 12l-10 8zM400 72l10-4l6 8l-8 8zM440 74l24-4l6 14l-20 8l-12-6zM486 78l10 2l2 10l-12 2z', 'fl c0'),
  p('M432 40l14 12M444 36l8 14', 't'),
  t(444, 132, 'n3', 'b'), t(444, 158, 'v3', 's'),
  /* प्रवाल भित्ति */
  r(536, 8, 176, 176, 'bx', 8),
  r(556, 24, 136, 76, 'wt'),
  p('M556 24q11-6 22 0t22 0t22 0t22 0t22 0t26 0', 'sk c1', 'stroke-width:2'),
  r(556, 88, 136, 12, 'fl lt c4'),
  p('M580 88v-26M580 74l-10-10M580 70l9-12M620 88v-34M620 66l-12-10M620 60l10-14M660 88v-22M660 74l10-10', 'sk c5', 'stroke-width:4'),
  t(624, 132, 'n4', 'b'), t(624, 158, 'v4', 's')
], {n1:'कोयला|Coal', v1:'उष्ण-आर्द्र दलदल|Warm, wet swamp', n2:'लवण व जिप्सम|Salt and gypsum', v2:'शुष्क जलवायु|Arid climate',
  n3:'टिलाइट|Tillite', v3:'हिमनद, हिमयुग|Glaciers, ice age', n4:'प्रवाल चूना पत्थर|Reef limestone', v4:'उष्ण, उथला, स्वच्छ सागर|Warm, shallow, clear sea'},
  'इन निक्षेपों को पुराअक्षांश पर अंकित करने से किसी महाद्वीप की प्राचीन जलवायु पेटियाँ बनती हैं।|Plotting these deposits on palaeolatitude gives the ancient climatic belts of a continent.')];

/* 1. प्लेटें और महासागर बेसिन: विल्सन चक्र, महाद्वीप-चक्र */
(function(){
  var oc = 'fl dk c0', ct = 'fl c4';
  function panel(i, parts){ var col = i % 3, row = Math.floor(i / 3); return g(10 + col * 237, 10 + row * 186, [r(0, 0, 226, 176, 'bx', 8), r(0, 100, 226, 36, 'fl ns lt c2')].concat(parts, [t(113, 22, 'w' + i, 'b'), t(113, 162, 'x' + i, 's')])); }
  var Fw = F('विल्सन चक्र: महासागर का जन्म से अंत तक|The Wilson cycle: an ocean from birth to closure', 720, 404, [
    panel(0, [p('M0 70H90L102 88H124L136 70H226V100H0Z', ct), p('M106 88l7-10l7 10', 'fl c8'), a(113, 132, 113, 104), a(98, 56, 58, 56), a(128, 56, 168, 56)]),
    panel(1, [r(90, 76, 46, 22, 'wt'), r(90, 98, 46, 6, oc), p('M0 70H86L94 104H0Z', ct), p('M226 70H140L132 104H226Z', ct), a(113, 132, 113, 108), a(98, 56, 58, 56), a(128, 56, 168, 56)]),
    panel(2, [r(34, 76, 158, 20, 'wt'), p('M34 96H192V104H34Z', oc), p('M98 96L113 84L128 96Z', oc), p('M0 70H30L38 104H0Z', ct), p('M226 70H196L188 104H226Z', ct), a(113, 132, 113, 102), a(98, 56, 58, 56), a(128, 56, 168, 56)]),
    panel(3, [r(10, 76, 172, 20, 'wt'), p('M10 96H168L212 136H196L160 104H10Z', oc), p('M226 66H188L174 96L198 108H226Z', ct), p('M196 66l10-14l10 14', 'fl c8'), p('M0 70H8L14 104H0Z', ct), a(110, 56, 160, 56)]),
    panel(4, [r(84, 78, 60, 18, 'wt'), p('M84 96H140L172 134H158L132 104H84Z', oc), p('M0 70H80L88 104H0Z', ct), p('M226 64H148L136 96L156 108H226Z', ct), a(28, 56, 68, 56), a(198, 50, 158, 50)]),
    panel(5, [p('M0 72H78L104 40L116 32L130 44L150 72H226V104H0Z', ct), p('M116 36L120 104', 'k d'), l(120, 104, 142, 132), a(22, 56, 58, 56), a(204, 56, 168, 56)]),
    key(24, 396, ct, 'k1'), key(200, 396, oc, 'k2'), key(380, 396, 'fl lt c2', 'k3'), key(560, 396, 'wt', 'k4')
  ], {w0:'1. भ्रूण अवस्था|1. Embryonic', x0:'पूर्वी अफ्रीकी रिफ्ट|East African Rift', w1:'2. नवीन अवस्था|2. Young', x1:'लाल सागर, अदन की खाड़ी|Red Sea, Gulf of Aden',
    w2:'3. प्रौढ़ावस्था|3. Mature', x2:'अटलांटिक महासागर|Atlantic Ocean', w3:'4. ह्रासमान अवस्था|4. Declining', x3:'प्रशांत महासागर|Pacific Ocean',
    w4:'5. अंतिम अवस्था|5. Terminal', x4:'भूमध्य सागर|Mediterranean Sea', w5:'6. सीवन (टकराव)|6. Suturing', x5:'हिमालय (सिंधु-सांगपो सीवन)|Himalaya (Indus–Tsangpo suture)',
    k1:'महाद्वीपीय पर्पटी|Continental crust', k2:'महासागरीय पर्पटी|Oceanic crust', k3:'दुर्बलतामंडल|Asthenosphere', k4:'जल|Water'},
    'जे. टूज़ो विल्सन (1966)। लाल त्रिभुज ज्वालामुखी हैं; नीचे के तीर मैंटल से उठता मैग्मा और ऊपर के तीर प्लेटों की गति दिखाते हैं। सीवन पर टूटी रेखा बंद हुए महासागर का स्थान है।|J. Tuzo Wilson (1966). Red triangles are volcanoes; lower arrows show magma rising from the mantle and upper arrows show plate motion. The broken line at the suture marks the closed ocean.');
  function X(ga){ return f1(690 - ga * 325); }
  var Fs = F('महाद्वीप-चक्र: महा-महाद्वीपों का बनना और टूटना|The supercontinent cycle', 720, 190, [
    l(40, 135, 690, 135), l(40, 130, 40, 140), l(202.5, 130, 202.5, 140), l(365, 130, 365, 140), l(527.5, 130, 527.5, 140), l(690, 130, 690, 140),
    x(40, 156, '2.0', 's'), x(202.5, 156, '1.5', 's'), x(365, 156, '1.0', 's'), x(527.5, 156, '0.5', 's'), x(690, 156, '0', 's'),
    t(690, 180, 'ax', 'r s'),
    r(X(1.8), 62, f1(0.3 * 325), 22, 'fl c7', 4), t(+X(1.65), 52, 'c1', 'b'),
    r(X(1.1), 62, f1(0.35 * 325), 22, 'fl c3', 4), t(+X(0.925), 52, 'c2', 'b'),
    r(X(0.62), 62, f1(0.04 * 325), 22, 'fl lt c0 d', 4), t(+X(0.6) - 10, 52, 'c3', 's'),
    r(X(0.55), 92, f1(0.37 * 325), 22, 'fl c2', 4), t(+X(0.55) - 8, 108, 'c4', 'r b'),
    r(X(0.335), 62, f1(0.16 * 325), 22, 'fl c8', 4), t(+X(0.255) + 18, 52, 'c5', 'b'),
    t(690, 22, 'nw', 'r s')
  ], {ax:'अरब वर्ष पूर्व|Billion years ago', c1:'कोलंबिया/नूना|Columbia/Nuna', c2:'रोडिनिया|Rodinia', c3:'पैनोशिया (विवादित)|Pannotia (disputed)',
    c4:'गोंडवाना|Gondwana', c5:'पैंजिया|Pangaea', nw:'अंतराल लगभग 30 से 50 करोड़ वर्ष|Interval roughly 300 to 500 million years'},
  'पट्टी की लंबाई उस महा-महाद्वीप के बने रहने का अनुमानित काल है। गोंडवाना लगभग 55 करोड़ वर्ष पूर्व जुड़ा और बाद में पैंजिया का दक्षिणी भाग बना; पैंजिया लगभग 20 से 17.5 करोड़ वर्ष पूर्व टूटने लगा।|Bar length is the approximate life of each supercontinent. Gondwana assembled about 550 million years ago and later formed the southern part of Pangaea, which began to break up about 200 to 175 million years ago.');
  R[1] = [Fw, Fs];
})();

/* 2. ज्वालामुखियों का वितरण: विवर्तनिक स्थितियाँ और बड़े लावा प्रांत */
(function(){
  var Fv = F('ज्वालामुखियों की विवर्तनिक स्थितियाँ|Tectonic settings of volcanoes', 720, 300, [
    r(0, 120, 720, 180, 'fl ns lt c2'),
    r(0, 80, 440, 42, 'wt'),
    p('M250 292Q236 220 250 152', 'sk c8', 'stroke-width:16;opacity:.45'), e(250, 150, 22, 8, 'fl ns c8'),
    p('M0 122L120 112L425 122L560 265H534L414 142L120 132L0 142Z', 'fl dk c0'),
    l(120, 112, 120, 132), a(120, 200, 120, 140),
    p('M228 120L250 62L272 120Z', 'fl c8'), p('M292 118L310 90L328 118Z', 'fl c0'), p('M344 120L358 102L372 120Z', 'fl c0'),
    l(330, 170, 318, 122, 't'),
    p('M435 88H625L640 108H662L677 88H720V150H470Q450 120 435 100Z', 'fl c4'),
    p('M505 88L525 52L545 88Z', 'fl c8'), p('M496 196Q514 150 525 92', 'sk c8', 'stroke-dasharray:5 5'),
    p('M644 108l7-12l7 12', 'fl c8'), a(651, 205, 651, 156),
    a(150, 100, 205, 100),
    t(120, 66, 'mr', 's'), t(250, 40, 'hs', 's'), t(526, 40, 'ac', 's'), t(650, 40, 'rf', 's'), t(424, 74, 'tr', 'r s'),
    t(335, 186, 'ol', 's'), t(500, 250, 'su', 'r s'), t(600, 132, 'co', 'b'), t(80, 284, 'as', 's'), t(178, 94, 'pm', 's')
  ], {mr:'मध्य-महासागरीय कटक|Mid-ocean ridge', hs:'तप्त स्थल (मैंटल प्लूम)|Hot spot (mantle plume)', ac:'महाद्वीपीय चाप|Continental arc', rf:'महाद्वीपीय रिफ्ट|Continental rift',
    tr:'गर्त|Trench', ol:'पुराने, बुझे ज्वालामुखी|Older, extinct volcanoes', su:'क्षेपण|Subduction', co:'महाद्वीप|Continent', as:'दुर्बलतामंडल|Asthenosphere', pm:'प्लेट गति|Plate motion'},
  'कटक और रिफ्ट पर दाब घटने से बेसाल्टी लावा, क्षेपण मंडल पर जल मिलने से एंडेसाइट-रायोलाइट और विस्फोटक उद्गार, तथा तप्त स्थल पर प्लेट के खिसकने से ज्वालामुखियों की शृंखला बनती है।|Pressure release at ridges and rifts gives basaltic lava; added water at subduction zones gives andesite, rhyolite and explosive eruptions; a plate moving over a hot spot leaves a chain of volcanoes.');
  function X(ma){ return 690 - ma * 2.1; }
  var L = [[290, 'pj', 1], [260, 'em', -1], [252, 'sb', 2], [201, 'cp', 1], [183, 'kf', -1], [134, 'pe', 1], [120, 'oj', -1], [118, 'rj', 2], [66, 'dc', 1], [57, 'na', -1], [30, 'et', 2], [17, 'cr', -2]];
  var parts = [l(55, 130, 695, 130)];
  [300, 250, 200, 150, 100, 50, 0].forEach(function(m, i){ parts.push(l(X(m), 126, X(m), 134), t(X(m), 150, 'k' + i, 's')); });
  L.forEach(function(q){
    var xx = X(q[0]), yy = q[2] === 1 ? 105 : q[2] === 2 ? 80 : q[2] === -1 ? 180 : 205;
    parts.push(l(xx, q[2] > 0 ? 125 : 135, xx, q[2] > 0 ? yy + 4 : yy - 14, 't'), c(xx, 130, 5, q[1] === 'sb' || q[1] === 'cp' || q[1] === 'dc' ? 'fl c8' : 'fl lt c8'), t(xx, yy, q[1], q[1] === 'dc' || q[1] === 'rj' || q[1] === 'pj' ? 'b' : ''));
  });
  parts.push(t(695, 228, 'ax', 'r s'));
  var Fl = F('बड़े लावा प्रांत: पिछले 30 करोड़ वर्ष|Large igneous provinces: the last 300 million years', 720, 196, [g(0, -40, parts)],
    {pj:'पंजाल|Panjal', em:'एमीशान|Emeishan', sb:'साइबेरियन|Siberian', cp:'CAMP', kf:'कारू-फेरार|Karoo-Ferrar', pe:'पराना-एटेंडेका|Paraná-Etendeka',
     oj:'ओन्टोंग जावा|Ontong Java', rj:'राजमहल|Rajmahal', dc:'दक्कन ट्रैप|Deccan Traps', na:'उत्तर अटलांटिक|North Atlantic', et:'इथियोपिया-यमन|Ethiopia-Yemen', cr:'कोलंबिया नदी|Columbia River',
     k0:'30|300', k1:'25|250', k2:'20|200', k3:'15|150', k4:'10|100', k5:'5|50', k6:'0|0', ax:'करोड़ वर्ष पूर्व|Million years ago'},
    'गहरे लाल बिंदु उन प्रांतों के हैं जो बड़े विलोपनों से मेल खाते हैं: साइबेरियन (पर्मियन-ट्रायसिक), CAMP (ट्रायसिक-जुरासिक) और दक्कन (क्रिटेशियस का अंत)। भारत के पंजाल, राजमहल और दक्कन मोटे अक्षरों में हैं।|Dark red dots mark provinces that coincide with major extinctions: Siberian (Permian–Triassic), CAMP (Triassic–Jurassic) and Deccan (end-Cretaceous). India\'s Panjal, Rajmahal and Deccan are in bold.');
  R[2] = [Fv, Fl];
})();

/* 3. संलक्षणी: वॉल्थर का नियम, अतिक्रमण और प्रतिक्रमण */
(function(){
  var ss = 'fl lt c4', sh = 'fl lt c0', ls = 'fl lt c1';
  var Fw = F('समुद्री अतिक्रमण और वॉल्थर का नियम|Marine transgression and Walther\'s Law', 720, 282, [
    a(470, 42, 120, 42), t(295, 30, 'tg', 's'),
    p('M40 140L520 235V240H40Z', ss), p('M40 90L520 190V235L40 140Z', sh), p('M40 60H520V190L40 90Z', ls),
    r(40, 60, 480, 180, 'k'),
    p('M40 200H520M40 160H520M40 120H520', 't d'), t(520, 258, 'tl', 'r s'),
    l(280, 56, 280, 244, 'k d'), t(280, 262, 'ca', 'b'),
    t(110, 222, 'n1'), t(330, 182, 'n2'), t(430, 100, 'n3'),
    r(600, 60, 40, 80, ls), r(600, 140, 40, 47.5, sh), r(600, 187.5, 40, 52.5, ss), r(600, 60, 40, 180, 'k'),
    t(620, 52, 'cl', 's'), t(646, 104, 'n3', 'l s'), t(646, 168, 'n2', 'l s'), t(646, 218, 'n1', 'l s'),
    p('M585 236V66', 'ar'), v(578, 150, 'fu', 's')
  ], {tg:'समुद्र स्थल की ओर बढ़ता है (अतिक्रमण)|The sea advances landward (transgression)', tl:'समय-रेखाएँ|Time lines',
    ca:'क|A', cl:'स्थान क पर खंड|Section at A', n1:'बलुआ पत्थर|Sandstone', n2:'शेल|Shale', n3:'चूना पत्थर|Limestone', fu:'ऊपर की ओर महीन कण|Fining upward'},
  'किसी एक समय (टूटी समय-रेखा) पर तट से दूर क्रमशः बालू, कीचड़ और चूना जमा होते थे। अतिक्रमण के साथ ये पेटियाँ स्थल की ओर खिसकीं, इसलिए स्थान क पर ये ही संलक्षणी नीचे से ऊपर उसी क्रम में मिलती हैं (वॉल्थर, 1894)। संलक्षणी सीमाएँ तिरछी हैं, अर्थात् एक ही शैल अलग-अलग स्थानों पर अलग आयु की है।|At any one time (broken time line) sand, mud and lime were laid down progressively farther from the shore. As the sea advanced the belts shifted landward, so at A the same facies lie one above another in the same order (Walther, 1894). Facies boundaries are oblique: one rock type has different ages in different places.');
  function col(x0, top, mid, bot, kk){ return r(x0, 50, 70, 60, top) + r(x0, 110, 70, 50, mid) + r(x0, 160, 70, 50, bot) + r(x0, 50, 70, 160, 'k'); }
  var Ft = F('अतिक्रमण और प्रतिक्रमण के खड़े क्रम|Vertical sequences of transgression and regression', 720, 270, [
    t(180, 28, 'h1', 'b'), t(540, 28, 'h2', 'b'),
    col(120, ls, sh, ss), t(198, 84, 'n3', 'l s'), t(198, 139, 'n2', 'l s'), t(198, 189, 'n1', 'l s'),
    p('M104 204V56', 'ar'), v(96, 130, 'fu', 's'),
    col(480, ss, sh, ls), t(558, 84, 'n1', 'l s'), t(558, 139, 'n2', 'l s'), t(558, 189, 'n3', 'l s'),
    p('M464 204V56', 'ar'), v(456, 130, 'cu', 's'),
    t(180, 238, 's1', 's'), t(540, 238, 's2', 's'), t(180, 258, 'r1', 's'), t(540, 258, 'r2', 's')
  ], {h1:'अतिक्रमण|Transgression', h2:'प्रतिक्रमण|Regression', n1:'बलुआ पत्थर|Sandstone', n2:'शेल|Shale', n3:'चूना पत्थर|Limestone',
    fu:'महीन होते कण|Fining upward', cu:'मोटे होते कण|Coarsening upward', s1:'समुद्र स्थल पर बढ़ता है|Sea advances over land', s2:'समुद्र पीछे हटता है|Sea withdraws',
    r1:'जल गहरा होता जाता है|Water deepens upward', r2:'जल उथला होता जाता है|Water shallows upward'},
  'खड़े खंड में कणों का महीन या मोटा होना समुद्र तल के उठने या गिरने का अभिलेख है।|Grains fining or coarsening up a vertical section record the rise or fall of sea level.');
  R[3] = [Fw, Ft];
})();

/* 4. सूचक जीवाश्म: परास चार्ट और सहसंबंध */
(function(){
  var Fr = F('जीवाश्म परास और जैव मंडल|Fossil ranges and biozones', 720, 310, [
    r(60, 80, 400, 40, 'fl ns lt c3'), r(60, 190, 400, 40, 'fl ns lt c7'),
    p('M60 60H460M60 100H460M60 140H460M60 180H460M60 220H460M60 260H460', 't'),
    p('M40 262V48', 'ar'), v(30, 160, 'ag', 's'),
    p('M180 80V120', 'sk c3', 'stroke-width:10'), p('M300 150V230', 'sk c2', 'stroke-width:10'), p('M380 190V262', 'sk c7', 'stroke-width:10'), p('M440 50V262', 'sk c0', 'stroke-width:10'),
    l(166, 80, 194, 80), l(166, 120, 194, 120),
    t(160, 84, 'ld', 'r s'), t(160, 124, 'fd', 'r s'),
    x(180, 282, 'B', 'b'), x(300, 282, 'C', 'b'), x(380, 282, 'D', 'b'), x(440, 282, 'A', 'b'), t(250, 300, 'sp', 's'),
    t(470, 96, 'z1', 'l'), t(470, 120, 'z1b', 'l s'), t(470, 206, 'z2', 'l'), t(470, 230, 'z2b', 'l s'),
    t(470, 160, 'aa', 'l s')
  ], {ag:'प्राचीन से नवीन|Older to younger', ld:'अंतिम प्रकटन|Last appearance', fd:'प्रथम प्रकटन|First appearance', sp:'जातियाँ|Species',
    z1:'B का परास मंडल|Range zone of B', z1b:'अल्प परास: अच्छा सूचक|Short range: good index', z2:'C-D सहवर्ती परास मंडल|C–D concurrent range zone', z2b:'दोनों परासों का साझा भाग|Where both ranges overlap',
    aa:'A: लंबा परास, सूचक नहीं|A: long range, not an index'},
  'प्रत्येक खड़ी पट्टी एक जाति के जीवित रहने की अवधि है। जिस जाति का परास छोटा और वितरण विस्तृत हो, वही अच्छा सूचक जीवाश्म है। जाति A जैसे लंबे समय तक बने रहने वाले जीव (जैसे लिंगुला) आयु नहीं बताते।|Each vertical bar is the time a species lived. A species with a short range and wide distribution makes a good index fossil; long-lived forms like A (such as Lingula) do not fix an age.');
  function nu(cx, cy){ return e(cx, cy, 8, 4, 'fl c4') + l(cx - 8, cy, cx + 8, cy, 't'); }
  function am(cx, cy){ return c(cx, cy, 7, 'fl lt c2') + c(cx + 1, cy, 3.5, 'k'); }
  function gl(cx, cy){ return e(cx, cy, 4, 9, 'fl c6') + l(cx, cy - 9, cx, cy + 11, 't'); }
  function tb(cx, cy){ return e(cx, cy, 6, 9, 'fl lt c7') + l(cx - 2, cy - 7, cx - 2, cy + 7, 't') + l(cx + 2, cy - 7, cx + 2, cy + 7, 't'); }
  var Fc = F('सूचक जीवाश्मों से दो स्थानों का सहसंबंध|Correlating two places by index fossils', 720, 280, [
    t(180, 30, 'pa', 'b'), t(440, 30, 'pb', 'b'),
    r(150, 50, 60, 40, 'fl lt c4'), r(150, 90, 60, 60, 'fl lt c2'), r(150, 150, 60, 50, 'fl lt c6'), r(150, 200, 60, 50, 'fl lt c7'), r(150, 50, 60, 200, 'k'),
    nu(168, 70), nu(192, 72), am(168, 112), am(192, 128), gl(168, 175), gl(192, 172), tb(168, 225), tb(192, 222),
    r(410, 60, 60, 20, 'fl lt c4'), r(410, 80, 60, 30, 'fl lt c2'), r(410, 110, 60, 110, 'fl lt c7'), r(410, 60, 60, 160, 'k'),
    nu(440, 70), am(428, 95), am(452, 95), tb(428, 150), tb(452, 180),
    p('M410 110q8-5 15 0t15 0t15 0t15 0', 'sk c8', 'stroke-width:2.5'),
    p('M210 50L410 60M210 90L410 80M210 150L410 110M210 200L410 110M210 250L410 220', 't d'),
    t(300, 268, 'un', 's'),
    nu(500, 70), t(516, 75, 'f1', 'l s'), am(500, 110), t(516, 115, 'f2', 'l s'), gl(500, 150), t(516, 155, 'f3', 'l s'), tb(500, 190), t(516, 195, 'f4', 'l s')
  ], {pa:'स्थान क|Place A', pb:'स्थान ख|Place B', un:'ख में ग्लोसोप्टेरिस वाली परत अनुपस्थित: विषमविन्यास (लाल रेखा)|Glossopteris bed missing at B: an unconformity (red line)',
    f1:'न्यूमुलाइट (इओसीन)|Nummulites (Eocene)', f2:'अमोनाइट (जुरासिक-क्रिटेशियस)|Ammonites (Jurassic–Cretaceous)', f3:'ग्लोसोप्टेरिस (पर्मियन)|Glossopteris (Permian)', f4:'ट्राइलोबाइट (कैम्ब्रियन)|Trilobites (Cambrian)'},
  'परतों की मोटाई और शैल अलग होने पर भी समान जीवाश्म समान आयु बताते हैं। यह विलियम स्मिथ का जीव-जातीय अनुक्रम का नियम है। चित्र सांकेतिक है।|Beds may differ in thickness and rock type, yet the same fossils show the same age. This is William Smith\'s Law of Faunal Succession. The figure is schematic.');
  R[4] = [Fr, Fc];
})();

/* 5. आग्नेय एवं विवर्तनिक घटनाएँ */
R[5] = [F('अंतर्वेधी और बहिर्वेधी आग्नेय रूप|Intrusive and extrusive igneous forms', 720, 300, [
  r(0, 70, 720, 230, 'fl lt c4'),
  p('M0 100H720M0 130H720M0 160H720M0 190H720', 't'),
  l(0, 70, 720, 70),
  p('M170 300Q190 232 262 226Q340 222 372 262Q388 282 396 300Z', 'fl c5'),
  p('M420 300Q424 252 446 250Q466 252 472 300Z', 'fl c5'),
  r(285, 70, 10, 158, 'fl c8'), r(295, 126, 120, 8, 'fl c8'),
  p('M120 150Q170 104 222 150Z', 'fl c8'), p('M198 230Q188 190 176 150L184 150Q196 190 208 228Z', 'fl c8'),
  p('M500 190Q590 262 680 190L668 190Q590 236 512 190Z', 'fl c8'), r(586, 225, 8, 75, 'fl c8'),
  p('M255 70L290 28L325 70Z', 'fl c8'), p('M325 70Q360 64 392 70', 'sk c8', 'stroke-width:4'),
  t(290, 18, 'vo', 's'), t(276, 112, 'dy', 'r s'), t(356, 152, 'si', 's'), t(118, 174, 'lc', 's'),
  t(282, 276, 'ba', 'b'), t(446, 240, 'st', 's'), t(650, 252, 'lp', 's'), t(400, 62, 'lv', 'l s')
], {vo:'ज्वालामुखी|Volcano', dy:'डाइक|Dyke', si:'सिल|Sill', lc:'लैकोलिथ|Laccolith', ba:'बैथोलिथ|Batholith', st:'स्टॉक|Stock', lp:'लोपोलिथ|Lopolith', lv:'लावा प्रवाह|Lava flow'},
  'डाइक परतों को काटता है और सिल परतों के समानांतर फैलता है। अनुप्रस्थ संबंधों के नियम से काटने वाला डाइक कटी हुई परतों से नवीन है।|A dyke cuts across the beds and a sill spreads along them. By the law of cross-cutting relations the dyke is younger than the beds it cuts.'),
F('हिमालय का दक्षिण-उत्तर अनुप्रस्थ काट (सांकेतिक)|Schematic south–north section through the Himalaya', 720, 262, [
  p('M0 150L130 145L150 132L250 112L272 96L390 80L420 42L470 30L520 46L600 60L620 70L720 56V262H0Z', 'fl lt c4'),
  p('M0 150L130 145L150 132L250 112L272 96L390 80L420 42L470 30L520 46L600 60L620 70L720 56', 'k'),
  p('M140 140Q300 190 720 238', 'k d'),
  p('M140 140Q158 156 182 166', 'sk c8'), p('M261 104Q300 158 332 180', 'sk c8'), p('M398 74Q440 150 482 198', 'sk c8'),
  p('M520 46Q558 100 580 130', 'sk c7', 'stroke-dasharray:6 5'), p('M612 64Q640 150 652 226', 'sk c8'),
  x(140, 128, 'HFT', 'cc c8 s'), x(258, 94, 'MBT', 'cc c8 s'), x(396, 66, 'MCT', 'cc c8 s'), x(512, 84, 'STD', 'r cc c7 s'), x(612, 52, 'ITSZ', 'cc c8 s'), x(300, 205, 'MHT', 's'),
  t(64, 136, 'u1', 's'), t(200, 108, 'u2', 's'), t(325, 74, 'u3', 's'), t(452, 18, 'u4', 's'), t(566, 26, 'u5', 's'), t(715, 30, 'u6', 'r s'),
  a(30, 232, 200, 232), t(30, 252, 'ip', 'l s'), t(715, 252, 'nn', 'r s')
], {u1:'गंगा मैदान|Ganga plain', u2:'शिवालिक|Siwalik', u3:'लघु हिमालय|Lesser Himalaya', u4:'महान हिमालय|Greater Himalaya', u5:'टेथिस हिमालय|Tethys Himalaya', u6:'लद्दाख-तिब्बत|Ladakh–Tibet',
  ip:'भारतीय प्लेट उत्तर की ओर नीचे धँसती है|The Indian plate underthrusts northward', nn:'दक्षिण → उत्तर|South → North'},
  'HFT: हिमालयी अग्र क्षेप (पिछले 20-25 लाख वर्ष); MBT: मुख्य सीमा क्षेप (लगभग 1.1 करोड़ वर्ष से); MCT: मुख्य केंद्रीय क्षेप (लगभग 2.3-2 करोड़ वर्ष); STD: दक्षिण तिब्बत विच्छेदन (सामान्य भ्रंश); ITSZ: सिंधु-सांगपो सीवन; MHT: मुख्य हिमालयी क्षेप (आधार तल)। नए क्षेप दक्षिण की ओर बनते गए।|HFT: Himalayan Frontal Thrust (last 2–2.5 Myr); MBT: Main Boundary Thrust (from about 11 Myr); MCT: Main Central Thrust (about 23–20 Myr); STD: South Tibetan Detachment (a normal fault); ITSZ: Indus–Tsangpo suture; MHT: Main Himalayan Thrust (the basal detachment). Younger thrusts formed progressively to the south.')];

/* 6. शैल समूह: ओफियोलाइट और युग्मित कायांतरित पट्टियाँ */
(function(){
  var rn = rnd(7), pil = [], dk = [];
  for (var i = 0; i < 5; i++) for (var j = 0; j < 3; j++) pil.push(e(262 + i * 18 + (j % 2) * 8, 72 + j * 15, 8, 6, 'fl c0'));
  for (var k = 0; k < 10; k++) dk.push(l(256 + k * 9, 112, 256 + k * 9, 158, 't'));
  var Fo = F('ओफियोलाइट शैल समूह: महाद्वीप पर चढ़ी महासागरीय स्थलमंडल की परत|The ophiolite suite: oceanic lithosphere thrust onto a continent', 720, 296, [
    r(250, 30, 90, 30, 'fl lt c4'), p('M256 40H334M256 50H334', 't'),
    r(250, 60, 90, 50, 'fl lt c0'), pil.join(''),
    r(250, 110, 90, 50, 'fl lt c8'), dk.join(''),
    r(250, 160, 90, 55, 'fl c3'),
    r(250, 215, 90, 65, 'fl dk c6'), p('M256 228l14 14M276 228l14 14M296 228l14 14M316 228l14 14M256 252l14 14M276 252l14 14M296 252l14 14M316 252l14 14', 't'),
    r(250, 30, 90, 250, 'k'),
    p('M180 215H360', 'k d'), t(176, 219, 'mo', 'r s'),
    p('M234 32V213', 'ar2'), v(224, 122, 'oc', 's'), p('M234 217V278', 'ar2'), t(226, 252, 'mt', 'r s'),
    l(340, 45, 372, 45, 't'), t(378, 50, 'l1', 'l'), l(340, 85, 372, 85, 't'), t(378, 90, 'l2', 'l'),
    l(340, 135, 372, 135, 't'), t(378, 140, 'l3', 'l'), l(340, 187, 372, 187, 't'), t(378, 192, 'l4', 'l'), l(340, 248, 372, 248, 't'), t(378, 253, 'l5', 'l')
  ], {mo:'मोहो|Moho', oc:'महासागरीय पर्पटी|Oceanic crust', mt:'मैंटल|Mantle', l1:'चर्ट व गहरे सागर के अवसाद|Chert and deep-sea sediment', l2:'तकिया (पिलो) बेसाल्ट|Pillow basalt',
    l3:'चादरनुमा डाइक|Sheeted dykes', l4:'गैब्रो|Gabbro', l5:'पेरिडोटाइट|Peridotite'},
  'यह क्रम बंद हो चुके महासागर का प्रमाण है। उदाहरण: ट्रूडोस (साइप्रस), सेमैल (ओमान); भारत में निदार और स्पोंगटांग (लद्दाख), मणिपुर-नगालैंड पट्टी और अंडमान।|This sequence is evidence of a closed ocean. Examples: Troodos (Cyprus), Semail (Oman); in India, Nidar and Spongtang (Ladakh), the Manipur–Nagaland belt and the Andamans.');
  var Fp = F('क्षेपण मंडल के शैल समूह और युग्मित कायांतरित पट्टियाँ|Rock suites of a subduction zone and paired metamorphic belts', 720, 300, [
    r(0, 150, 720, 150, 'fl ns lt c2'),
    r(0, 70, 300, 32, 'wt'),
    p('M0 100H290L610 300H565L282 122H0Z', 'fl dk c0'),
    p('M300 100L360 72H720V150H440Z', 'fl c4'),
    p('M292 102L345 80L372 140Z', 'fl c5'),
    e(398, 138, 32, 14, 'fl c1'), e(612, 118, 56, 20, 'fl c2'),
    p('M576 72L600 34L624 72Z', 'fl c8'), p('M584 274Q594 180 600 76', 'sk c8', 'stroke-dasharray:5 5'),
    a(360, 196, 432, 242),
    t(286, 62, 'tr', 'r s'), t(330, 40, 'ml', 'r s'), l(326, 46, 330, 88, 't'), t(384, 40, 'bs', 'l s'), l(392, 46, 398, 126, 't'),
    t(600, 22, 'av', 's'), t(612, 180, 'ht', 's'), t(120, 136, 'op', 's'), t(150, 90, 'se', 's'), t(370, 236, 'su', 'r s'), t(470, 96, 'cc', 'l b')
  ], {tr:'गर्त|Trench', ml:'मेलांज|Mélange', bs:'ब्लूशिस्ट: उच्च दाब, निम्न ताप|Blueschist: high P, low T', av:'चाप ज्वालामुखी (कैल्क-क्षारीय)|Arc volcanoes (calc-alkaline)',
    ht:'निम्न दाब, उच्च ताप पट्टी|Low P, high T belt', op:'महासागरीय प्लेट|Oceanic plate', se:'महासागर|Ocean', su:'क्षेपण|Subduction', cc:'ऊपरी प्लेट|Upper plate'},
  'मियाशिरो (1961): गर्त की ओर उच्च दाब-निम्न ताप पट्टी और चाप की ओर निम्न दाब-उच्च ताप पट्टी मिलती है। इनका क्रम बताता है कि क्षेपण किस दिशा में हुआ। लद्दाख में ब्लूशिस्ट इसी प्रकार के प्राचीन क्षेपण के प्रमाण हैं।|Miyashiro (1961): a high-pressure, low-temperature belt lies towards the trench and a low-pressure, high-temperature belt towards the arc. Their order shows the direction of subduction. Blueschists in Ladakh record such ancient subduction.');
  R[6] = [Fo, Fp];
})();

/* 7. भूवैज्ञानिक समय: समय-मापक और 24 घंटे की घड़ी */
(function(){
  var W = 680, x0 = 20, S1 = W / 4540;
  function E(a1, a2){ return [x0 + (4540 - a1) * S1, (a1 - a2) * S1]; }
  var parts = [];
  [[4540, 4030, 'fl lt c0', 'e1'], [4030, 2500, 'fl lt c4', 'e2'], [2500, 538.8, 'fl lt c3', 'e3'], [538.8, 0, 'fl c1', 'e4']].forEach(function(q){
    var b = E(q[0], q[1]); parts.push(r(f1(b[0]), 40, f1(b[1]), 36, q[2]), t(f1(b[0] + b[1] / 2), 63, q[3], q[3] === 'e4' ? 's b' : 'b'));
  });
  parts.push(p('M20 32V26H' + f1(x0 + (4540 - 538.8) * S1) + 'V32', 't'), t(f1((20 + x0 + (4540 - 538.8) * S1) / 2), 20, 'pc', 's'));
  [4540, 4030, 2500, 538.8, 0].forEach(function(m, i){ parts.push(x(f1(x0 + (4540 - m) * S1) - (i === 3 ? 6 : 0), 92, ['4.54', '4.03', '2.5', '0.539', '0'][i], i === 0 ? 'l s' : i === 4 ? 'r s' : 's')); });
  parts.push(t(700, 113, 'ga', 'r s'));
  var p0 = x0 + (4540 - 538.8) * S1;
  parts.push(p('M' + f1(p0) + ' 76L20 118M700 76L700 118', 't d'));
  var S2 = W / 538.8;
  function P(a1){ return x0 + (538.8 - a1) * S2; }
  [[538.8, 251.9, 'fl lt c3', 'r1'], [251.9, 66, 'fl lt c1', 'r2'], [66, 0, 'fl lt c4', 'r3']].forEach(function(q){
    parts.push(r(f1(P(q[0])), 118, f1(P(q[1]) - P(q[0])), 26, q[2]), t(f1((P(q[0]) + P(q[1])) / 2), 136, q[3], 'b'));
  });
  var per = [[538.8, 485.4, 'p1', 'c3'], [485.4, 443.8, 'p2', 'c3'], [443.8, 419.2, 'p3', 'c3'], [419.2, 358.9, 'p4', 'c3'], [358.9, 298.9, 'p5', 'c3'], [298.9, 251.9, 'p6', 'c3'],
    [251.9, 201.4, 'p7', 'c1'], [201.4, 145, 'p8', 'c1'], [145, 66, 'p9', 'c1'], [66, 23.03, 'p10', 'c4'], [23.03, 2.58, 'p11', 'c4'], [2.58, 0, 'p12', 'c4']];
  per.forEach(function(q, i){
    var a1 = P(q[0]), a2 = P(q[1]);
    parts.push(r(f1(a1), 146, f1(Math.max(a2 - a1, 2)), 24, 'fl ' + (i % 2 ? 'lt ' : '') + q[3]), v(f1(i === 11 ? 712 : i === 10 ? 686 : (a1 + a2) / 2 + 5), 178, q[2], 'r s'));
  });
  var Ft = F('भूवैज्ञानिक समय-मापक (अनुपात में)|The geological time scale (to proportion)', 720, 262, parts,
    {e1:'हेडियन|Hadean', e2:'आर्कियन|Archaean', e3:'प्रोटेरोज़ोइक|Proterozoic', e4:'फैनेरोज़ोइक|Phanerozoic', pc:'प्री-कैम्ब्रियन: इतिहास का लगभग 88%|Precambrian: about 88% of Earth history',
     ga:'अरब वर्ष पूर्व|Billion years ago', r1:'पैलियोज़ोइक|Palaeozoic', r2:'मेसोज़ोइक|Mesozoic', r3:'सीनोज़ोइक|Cenozoic',
     p1:'कैम्ब्रियन|Cambrian', p2:'ऑर्डोविशियन|Ordovician', p3:'सिल्यूरियन|Silurian', p4:'डिवोनियन|Devonian', p5:'कार्बोनिफेरस|Carboniferous', p6:'पर्मियन|Permian',
     p7:'ट्रायसिक|Triassic', p8:'जुरासिक|Jurassic', p9:'क्रिटेशियस|Cretaceous', p10:'पैलियोजीन|Palaeogene', p11:'नियोजीन|Neogene', p12:'क्वाटरनरी|Quaternary'},
    'ऊपर की पट्टी में चारों महाकल्प हैं; नीचे फैनेरोज़ोइक (53.88 करोड़ वर्ष) को बड़ा करके कल्प और काल दिखाए गए हैं। क्वाटरनरी (25.8 लाख वर्ष) इतना छोटा है कि अनुपात में एक पतली रेखा भर है।|The top bar shows the four eons; below, the Phanerozoic (538.8 million years) is enlarged to show eras and periods. The Quaternary (2.58 million years) is so short that to proportion it is only a thin line.');
  /* 24 घंटे की घड़ी */
  var cx = 150, cy = 182, rr = 110;
  function pt(h, rad){ var an = h / 24 * 2 * Math.PI; return [cx + rad * Math.sin(an), cy - rad * Math.cos(an)]; }
  function H(ma){ return (4540 - ma) / 4540 * 24; }
  function wedge(h1, h2, cls){ var a1 = pt(h1, rr), a2 = pt(h2, rr); return p('M' + cx + ' ' + cy + 'L' + f1(a1[0]) + ' ' + f1(a1[1]) + 'A' + rr + ' ' + rr + ' 0 ' + (h2 - h1 > 12 ? 1 : 0) + ' 1 ' + f1(a2[0]) + ' ' + f1(a2[1]) + 'Z', cls); }
  var q = [wedge(0, H(4030), 'fl lt c0'), wedge(H(4030), H(2500), 'fl lt c4'), wedge(H(2500), H(538.8), 'fl lt c3'), wedge(H(538.8), 24, 'fl c1'), c(cx, cy, rr, 'k')];
  for (var h = 0; h < 24; h++){ var u = pt(h, rr), w = pt(h, rr - (h % 6 ? 6 : 12)); q.push(l(f1(u[0]), f1(u[1]), f1(w[0]), f1(w[1]))); }
  [[0, '0/24'], [6, '6'], [12, '12'], [18, '18']].forEach(function(z){ var w = pt(z[0], rr - 26); q.push(x(f1(w[0]), f1(w[1] + 5), z[1], 's b')); });
  var ev = [[4030, 140, 'c4'], [3500, 140, 'c4'], [2400, 140, 'c3'], [538.8, 140, 'c1'], [230, 140, 'c1'], [66, 140, 'c1'], [0.3, 168, 'c1']];
  ev.forEach(function(z, i){ var u = pt(H(z[0]), rr), w = pt(H(z[0]), z[1]); q.push(l(f1(u[0]), f1(u[1]), f1(w[0]), f1(w[1]), 't'), c(f1(w[0]), f1(w[1]), 11, 'fl ' + z[2]), x(f1(w[0]), f1(w[1] + 5), String(i + 1), 's b')); });
  q.push(t(330, 40, 'h0', 'l'));
  ev.forEach(function(z, i){ var yy = 74 + i * 34; q.push(c(342, yy - 5, 11, 'fl ' + z[2]), x(342, yy, String(i + 1), 's b'), t(362, yy, 'h' + (i + 1), 'l')); });
  var Fc = F('पृथ्वी का इतिहास 24 घंटे में|Earth history compressed into 24 hours', 720, 342, q,
    {h0:'00:00 पृथ्वी का निर्माण (4.54 अरब वर्ष पूर्व)|00:00 The Earth forms (4.54 billion years ago)', h1:'02:42 आर्कियन आरंभ|02:42 Archaean begins', h2:'05:30 स्ट्रोमैटोलाइट|05:30 Stromatolites',
     h3:'11:19 महान ऑक्सीकरण घटना|11:19 Great Oxidation Event', h4:'21:09 कैम्ब्रियन विस्फोट|21:09 Cambrian explosion', h5:'22:47 पहले डायनासोर|22:47 First dinosaurs',
     h6:'23:39 डायनासोरों का अंत|23:39 End of the dinosaurs', h7:'23:59:54 आधुनिक मानव|23:59:54 Modern humans'},
    'घड़ी के रंग महाकल्प हैं: धूसर हेडियन, पीला आर्कियन, हरा प्रोटेरोज़ोइक और नीला फैनेरोज़ोइक। एक घंटा लगभग 18.9 करोड़ वर्ष के बराबर है।|The colours of the clock are the eons: grey Hadean, yellow Archaean, green Proterozoic and blue Phanerozoic. One hour equals about 189 million years.');
  R[7] = [Ft, Fc];
})();

/* 8. पुराजैव-भूगोल: गोंडवाना के जीवाश्म और प्रकीर्णन मार्ग */
(function(){
  var land = 'fl lt c4', op = 'opacity:.55';
  function leaf(cx, cy){ return e(cx, cy, 4, 9, 'fl c7') + l(cx, cy - 9, cx, cy + 12, 'k'); }
  var Fg = F('गोंडवाना के जुड़े महाद्वीप और जीवाश्मों का वितरण|Gondwana reassembled, with the distribution of fossils', 720, 440, [
    p('M60 96L128 74L176 96L194 140L176 200L146 262L124 318L102 334L92 270L66 202L48 142Z', land),
    p('M190 62L300 50L342 90L362 150L340 212L300 268L272 290L246 250L222 190L198 148Z', land),
    e(378, 214, 11, 30, land),
    p('M392 136L446 126L476 158L462 214L426 240L400 212Z', land),
    p('M250 302L330 286L418 262L500 262L560 292L560 342L480 368L360 368L282 346Z', land),
    p('M484 168L566 158L624 190L634 248L584 270L514 256L484 214Z', land),
    e(192, 160, 70, 18, 'fl ns c2', 0) .replace('/>', ' style="' + op + '"/>'),
    e(204, 232, 62, 20, 'fl ns c1').replace('/>', ' style="' + op + '"/>'),
    p('M290 252Q352 178 446 186Q486 230 430 284Q356 326 300 294Z', 'fl ns c3', op),
    leaf(110, 230), leaf(290, 120), leaf(380, 196), leaf(428, 166), leaf(330, 336), leaf(470, 330), leaf(560, 214),
    t(118, 128, 'sa', 'b'), t(278, 86, 'af', 'b'), t(432, 148, 'in', 'b'), t(420, 356, 'an', 'b'), t(560, 192, 'au', 'b'), t(398, 268, 'mg', 's'),
    key(20, 400, 'fl ns c1', 'k1'), key(380, 400, 'fl ns c2', 'k2'), key(20, 428, 'fl ns c3', 'k3'), leaf(387, 422), t(400, 428, 'k4', 'l s')
  ], {sa:'द. अमेरिका|S. America', af:'अफ्रीका|Africa', in:'भारत|India', an:'अंटार्कटिका|Antarctica', au:'ऑस्ट्रेलिया|Australia', mg:'मेडागास्कर|Madagascar',
    k1:'मेसोसॉरस (मीठे/खारे जल का सरीसृप)|Mesosaurus (fresh/brackish-water reptile)', k2:'साइनोग्नेथस (स्थलीय सरीसृप)|Cynognathus (land reptile)',
    k3:'लिस्ट्रोसॉरस (स्थलीय सरीसृप)|Lystrosaurus (land reptile)', k4:'ग्लोसोप्टेरिस (बीज-पादप)|Glossopteris (seed plant)'},
  'ये जीव चौड़े महासागर पार नहीं कर सकते थे, इसलिए आज अलग महाद्वीपों पर इनका मिलना बताता है कि पर्मियन-ट्रायसिक में ये महाद्वीप जुड़े थे। आकृतियाँ सांकेतिक हैं।|These organisms could not cross wide oceans, so finding them on separate continents today shows that the continents were joined in the Permian–Triassic. Outlines are schematic.');
  function animals(xs, y0, list){ return list.map(function(cl, i){ return c(xs + (i % 2) * 18, y0 + Math.floor(i / 2) * 18, 6, 'fl ' + cl); }).join(''); }
  var all = ['c1', 'c2', 'c3', 'c5', 'c6', 'c7'];
  function pan(dx, kind, gone){
    var parts = [r(0, 34, 226, 130, 'wt', 6), p('M0 40H70V158H0Z', 'fl lt c4'), p('M156 40H226V158H156Z', 'fl lt c4')];
    if (kind === 0) parts.push(r(70, 70, 86, 60, 'fl lt c4'));
    if (kind === 1) parts.push(p('M70 92H156V108H70Z', 'fl lt c4'), p('M100 92l8-14l8 14M118 92l8-12l8 12', 'fl c0'));
    if (kind === 2) parts.push(p('M96 110h26l-4 8h-18z', 'fl c2'), l(109, 110, 109, 94), p('M109 94l10 6l-10 4', 'fl ns c8'));
    parts.push(animals(14, 62, all), animals(178, 62, gone), a(76, kind === 2 ? 118 : 100, 150, kind === 2 ? 118 : 100));
    parts.push(t(113, 22, 'h' + kind, 'b'), t(113, 186, 's' + kind, 's'));
    return g(dx, 0, parts);
  }
  var Fd = F('सिम्पसन के प्रकीर्णन मार्ग|Simpson\'s dispersal routes', 720, 200, [pan(10, 0, all), pan(247, 1, ['c1', 'c3', 'c6']), pan(484, 2, ['c5'])],
    {h0:'गलियारा|Corridor', h1:'छलनी|Filter', h2:'संयोग मार्ग|Sweepstakes route', s0:'अधिकांश जीव पार कर लेते हैं|Most organisms pass', s1:'केवल कुछ जीव पार कर पाते हैं|Only some can cross', s2:'संयोग से एक-दो, जैसे बेड़े पर|One or two by chance, e.g. rafting'},
    'जी. जी. सिम्पसन (1940)। बाएँ स्रोत क्षेत्र के जीव, दाएँ वे जीव जो नए क्षेत्र तक पहुँचे। छलनी में पर्वत या मरुस्थल जैसी बाधा कुछ ही जीवों को जाने देती है।|G. G. Simpson (1940). Left: organisms of the source area; right: those that reached the new area. In a filter a barrier such as mountains or desert lets only some through.');
  R[8] = [Fg, Fd];
})();

/* 9. वायुमंडल का विकास: ऑक्सीजन का इतिहास */
(function(){
  function X(ga){ return f1(70 + (4.5 - ga) * 137.8); }
  var pts = [[4.5, 250], [2.45, 250], [2.3, 192], [2.1, 168], [1.8, 185], [0.8, 185], [0.54, 110], [0.42, 95], [0.3, 55], [0.25, 85], [0.2, 95], [0, 80]];
  var d = pts.map(function(q, i){ return (i ? 'L' : 'M') + X(q[0]) + ' ' + q[1]; }).join('');
  var parts = [
    r(X(3.8), 56, f1(2.0 * 137.8), 198, 'fl ns lt c2'), t(+X(2.8), 72, 'bf', 's'),
    p('M70 80H690M70 150H690M70 190H690M70 250H690', 't d'),
    x(64, 84, '100%', 'r s'), x(64, 154, '10%', 'r s'), x(64, 194, '1%', 'r s'), x(64, 254, '~0', 'r s'),
    v(22, 165, 'yo', 's'),
    l(70, 256, 690, 256),
    p(d, 'sk c1', 'stroke-width:3.5'),
    c(X(2.35), 211, 5, 'fl c8'), t(370, 132, 'go', 'r s'), l(372, 136, 384, 186, 't'),
    t(510, 174, 'bb', 's'),
    t(596, 134, 'no', 'r s'), l(598, 138, 610, 150, 't'),
    t(636, 42, 'cb', 'r s'),
    t(688, 122, 'td', 'r s'),
    c(X(3.5), 250, 5, 'fl c3'), t(+X(3.5), 238, 'st', 's'),
    r(70, 296, f1(2.1 * 137.8 - 0.0), 26, 'fl lt c4'), t(+X(3.45), 314, 's2', 's'),
    r(X(2.4), 296, f1(2.4 * 137.8), 26, 'fl lt c1'), t(+X(1.2), 314, 's3', 's'),
    t(483, 276, 'ax', 's')
  ];
  [4.5, 4, 3, 2, 1, 0].forEach(function(ga){ parts.push(l(X(ga), 256, X(ga), 262), x(X(ga), 276, String(ga), 's')); });
  R[9] = [F('वायुमंडलीय ऑक्सीजन का इतिहास (सांकेतिक)|History of atmospheric oxygen (schematic)', 720, 330, parts,
    {bf:'पट्टित लौह शैल (BIF) का काल|Banded iron formation interval', yo:'O₂, आज के स्तर के सापेक्ष (लघुगणकीय)|O₂ relative to today (log scale)',
     go:'महान ऑक्सीकरण घटना (~2.4 अरब वर्ष)|Great Oxidation Event (~2.4 Ga)', bb:'‘उबाऊ अरब’|‘Boring billion’', no:'नियोप्रोटेरोज़ोइक ऑक्सीजन वृद्धि|Neoproterozoic oxygenation',
     cb:'कार्बोनिफेरस-पर्मियन: ~30-35% O₂|Carboniferous–Permian: ~30–35% O₂', td:'आज 21%|Today 21%', st:'स्ट्रोमैटोलाइट|Stromatolites',
     s2:'द्वितीय (बहिर्गैसीय): CO₂, N₂, जलवाष्प|Second (outgassed): CO₂, N₂, water vapour', s3:'तृतीय (ऑक्सीजनयुक्त) वायुमंडल|Third (oxygenated) atmosphere', ax:'अरब वर्ष पूर्व|Billion years ago'},
    'वक्र का आकार प्रमाणों से अनुमानित है, सटीक मापन नहीं। प्रथम (हाइड्रोजन-हीलियम) वायुमंडल पृथ्वी बनने के तुरंत बाद नष्ट हो गया था, इसलिए नीचे की पट्टी में नहीं दिखाया गया।|The shape of the curve is inferred from proxies, not measured. The first (hydrogen–helium) atmosphere was lost soon after the Earth formed, so it is not shown in the lower bar.')];
})();

/* 11. पुराजलवायु पुनर्निर्माण: मिलनकोविच चक्र और प्रॉक्सी */
(function(){
  var Fm = F('मिलनकोविच के तीन कक्षीय चक्र|Milankovitch\'s three orbital cycles', 720, 256, [
    g(0, 0, [e(120, 112, 84, 78, 't d'), e(138, 112, 100, 54, 'k'), c(120, 112, 11, 'fl c4'), c(238, 112, 8, 'fl c1'), t(120, 22, 'h1', 'b'), t(120, 222, 'p1', 's')]),
    g(240, 0, [c(120, 118, 44, 'fl lt c1'), l(120, 40, 120, 196, 't d'), l(98, 46, 142, 190, 'k'), l(82, 52, 158, 184, 'k'), p('M120 58Q110 56 104 60', 'ar'), l(74, 118, 166, 118, 't'), t(120, 22, 'h2', 'b'), t(120, 222, 'p2', 's'), t(120, 242, 'q2', 's')]),
    g(480, 0, [c(120, 130, 40, 'fl lt c1'), l(98, 206, 142, 54, 'k'), e(120, 54, 34, 9, 't d'), p('M146 58Q128 66 104 60', 'ar'), t(120, 22, 'h3', 'b'), t(120, 222, 'p3', 's')])
  ], {h1:'उत्केंद्रता|Eccentricity', p1:'कक्षा का आकार: ~1 लाख वर्ष|Orbit shape: ~100,000 years', h2:'अक्ष-झुकाव|Obliquity', p2:'झुकाव 22.1°-24.5°: ~41 हज़ार वर्ष|Tilt 22.1°–24.5°: ~41,000 years',
    q2:'(कोण अतिरंजित)|(angles exaggerated)', h3:'पुरस्सरण|Precession', p3:'अक्ष का घूमना: ~19-23 हज़ार वर्ष|Wobble of the axis: ~19,000–23,000 years'},
  'तीनों चक्र मिलकर उच्च अक्षांशों पर ग्रीष्मकालीन सूर्यातप बदलते हैं। हेज़, इम्ब्री और शैकलटन (1976) ने गहरे सागर के अभिलेख से इन्हें ‘हिमयुगों का गति-निर्धारक’ सिद्ध किया।|Together the cycles change summer sunlight at high latitudes. Hays, Imbrie and Shackleton (1976) confirmed them in deep-sea records as the ‘pacemaker of the ice ages’.');
  function X(y){ return f1(210 + (Math.log(y) / Math.LN10 - 1) * 62.5); }
  var rows = [['r1', 10, 5e3, 'c5'], ['r2', 10, 1.2e4, 'c6'], ['r3', 10, 1e3, 'c2'], ['r4', 100, 1e6, 'c1'], ['r5', 100, 5e5, 'c7'], ['r6', 10, 8e5, 'c1'], ['r7', 1e3, 2.6e6, 'c4'], ['r8', 1e3, 1.8e8, 'c3'], ['r9', 1e6, 1e9, 'c0']];
  var parts = [];
  for (var i = 1; i <= 9; i++) parts.push(l(X(Math.pow(10, i)), 30, X(Math.pow(10, i)), 262, 't'), x(X(Math.pow(10, i)), 280, '10<tspan dy="-6" font-size="10">' + i + '</tspan>', 's'));
  rows.forEach(function(q, j){ var yy = 44 + j * 26; parts.push(t(200, yy + 5, q[0], 'r'), r(X(q[1]), yy - 8, f1(X(q[2]) - X(q[1])), 14, 'fl ' + q[3], 4)); });
  parts.push(l(210, 262, 710, 262), t(710, 302, 'ax', 'r s'));
  var Fp = F('प्रमुख प्रॉक्सी कितना पीछे तक ले जाते हैं|How far back the main proxies reach', 720, 310, parts,
    {r1:'ऐतिहासिक अभिलेख|Historical records', r2:'वृक्ष वलय|Tree rings', r3:'प्रवाल|Corals', r4:'झील तलछट व वार्व|Lake sediments, varves', r5:'गुफा निक्षेप (स्टैलेग्माइट)|Cave deposits (stalagmites)',
     r6:'हिम क्रोड|Ice cores', r7:'लोएस व पुरामृदा|Loess and palaeosols', r8:'समुद्री तलछट|Marine sediments', r9:'शैल व सूचक निक्षेप|Rocks and indicator deposits', ax:'कितने वर्ष पीछे (लघुगणकीय पैमाना)|Years back (log scale)'},
    'अवधियाँ अनुमानित हैं। हिम क्रोड लगभग 8 लाख वर्ष (EPICA), समुद्री तलछट लगभग 18 करोड़ वर्ष (सबसे पुराना सागर-नितल) तक जाते हैं; उससे पुरानी जलवायु शैलों और सूचक निक्षेपों से पढ़ी जाती है।|Spans are approximate. Ice cores reach about 800,000 years (EPICA) and marine sediments about 180 million years (the oldest sea floor); older climate is read from rocks and indicator deposits.');
  R[11] = [Fm, Fp];
})();

/* 12. पुरा-भू-आकृतिक पुनर्निर्माण */
(function(){
  function pan(i, parts){ return g(8 + i * 178, 0, [r(0, 34, 170, 124, 'bx', 6)].concat(parts, [t(85, 22, 'h' + i, 'b'), t(85, 182, 's' + i, 's'), t(85, 203, 'q' + i, 's')])); }
  var Fa = F('प्राचीन भू-आकृतियों के चार प्रकार|Four kinds of ancient landform', 720, 214, [
    pan(0, [p('M6 150V112Q30 84 54 112Q80 78 108 110Q134 86 164 112V150Z', 'fl lt c4'), p('M30 96l-4-10M30 96l4-10M80 90l-4-10M80 90l4-10M134 98l-4-10M134 98l4-10', 'sk c6', 'stroke-width:2.5')]),
    pan(1, [r(6, 70, 158, 80, 'fl lt c4'), p('M6 70H164', 'k'), p('M50 120Q85 104 120 120Q85 132 50 120Z', 'fl c1'), p('M6 95H164', 't d'), p('M60 64q6-8 12 0M100 64q6-8 12 0', 'sk c1', 'stroke-width:2')]),
    pan(2, [p('M6 150V60H40Q50 60 56 80Q85 40 114 80Q120 60 130 60H164V150Z', 'fl lt c0'), p('M6 60H40L46 75H6Z', 'fl lt c4'), p('M164 60H130L124 75H164Z', 'fl lt c4'), p('M6 90Q50 70 85 60Q120 70 164 90', 'k d')]),
    pan(3, [p('M6 150V50H40L50 80H66L74 108H96L104 80H120L130 50H164V150Z', 'fl lt c4'), r(76, 104, 18, 8, 'wt'), a(30, 140, 30, 112), a(140, 140, 140, 112)])
  ], {h0:'अवशेष (Relict)|Relict', s0:'स्थिर, वनस्पति-युक्त टिब्बे|Stabilised, vegetated dunes', q0:'आज की जलवायु से मेल नहीं|Out of step with today',
    h1:'दबी हुई (Buried)|Buried', s1:'नए अवसाद के नीचे पुरानी नदी|Old river under new sediment', q1:'जैसे गंगा मैदान के नीचे|e.g. under the Ganga plain',
    h2:'उद्घाटित (Exhumed)|Exhumed', s2:'आवरण हटने पर पुरानी सतह|Old surface uncovered', q2:'जैसे दक्कन ट्रैप के नीचे की सतह|e.g. the pre-trap surface',
    h3:'पुनर्युवनित (Rejuvenated)|Rejuvenated', s3:'उत्थान से नदी गहरा काटती है|Uplift makes the river cut down', q3:'वेदिकाएँ, गहरे विसर्प|Terraces, incised meanders'},
  'बीच के दो चित्रों में टूटी रेखा पुरानी स्थलाकृति की सतह है। चौथे चित्र में तीर उत्थान दिखाते हैं।|In the middle two panels the broken line is the old land surface. In the fourth the arrows show uplift.');
  var Ft = F('नदी वेदिकाएँ: पुरानी वेदिका सबसे ऊँची|River terraces: the oldest terrace stands highest', 720, 240, [
    r(0, 150, 720, 90, 'fl lt c0'),
    p('M0 60H90L110 100H180L200 140H260L280 175H322L332 196H388L398 175H440L460 140H520L540 100H610L630 60H720V150H0Z', 'fl lt c4'),
    p('M0 60H90L110 100H180L200 140H260L280 175H322L332 196H388L398 175H440L460 140H520L540 100H610L630 60H720', 'k'),
    r(334, 186, 52, 10, 'wt'),
    x(145, 92, 'T3', 'b'), x(575, 92, 'T3', 'b'), x(230, 132, 'T2', 'b'), x(490, 132, 'T2', 'b'), x(301, 167, 'T1', 'b'), x(419, 167, 'T1', 'b'),
    t(360, 228, 'rv', 's'), t(45, 52, 'pl', 's'), t(675, 52, 'pl', 's'), t(60, 200, 'br', 's')
  ], {rv:'वर्तमान नदी और बाढ़ मैदान|Present river and floodplain', pl:'पुरानी सतह|Old surface', br:'आधार शैल|Bedrock'},
    'हर उत्थान, जलवायु परिवर्तन या आधार तल गिरने पर नदी अपने पुराने बाढ़ मैदान में कटाव करती है और वह एक सीढ़ी (वेदिका) बनकर रह जाता है। गंगा मैदान के बांगर और खादर इसी के उदाहरण हैं।|Each uplift, climatic change or fall in base level makes the river cut into its old floodplain, which is left as a step (terrace). The bhangar and khadar of the Ganga plain are examples.');
  R[12] = [Fa, Ft];
})();

/* 13. जीवाश्म मृदाएँ */
(function(){
  var rn = rnd(13), nod = [];
  for (var i = 0; i < 9; i++) nod.push(c(f1(130 + rn() * 80), f1(160 + rn() * 26), f1(3 + rn() * 4), 'bx'));
  var Fp = F('पुरामृदा परिच्छेदिका के पहचान-लक्षण|Recognising a palaeosol profile', 720, 290, [
    r(120, 12, 100, 18, 'fl lt c4'), p('M126 20H214', 't d'),
    r(120, 30, 100, 50, 'fl dk c2'), r(120, 80, 100, 25, 'fl lt c0'), r(120, 105, 100, 85, 'fl c8'), nod.join(''),
    r(120, 190, 100, 50, 'fl lt c4'), p('M134 210l8-4l4 8zM170 220l10-2l2 8l-8 2zM196 204l8 2l-2 8z', 'fl c0'),
    r(120, 240, 100, 32, 'fl c0'),
    p('M150 32V120M150 70L138 98M150 90L162 118M190 32V100M190 60L202 84M180 32V70', 'k', 'stroke-width:1.4'),
    r(120, 12, 100, 260, 'k'),
    p('M100 32V158', 'ar2'), v(88, 96, 'dp', 's'),
    l(220, 22, 248, 22, 't'), t(254, 27, 'l0', 'l s'),
    l(196, 46, 248, 46, 't'), t(254, 51, 'l1', 'l'),
    l(220, 66, 248, 70, 't'), t(254, 75, 'l2', 'l'),
    l(220, 92, 248, 100, 't'), t(254, 105, 'l3', 'l'),
    l(220, 135, 248, 135, 't'), t(254, 140, 'l4', 'l'),
    l(210, 175, 248, 170, 't'), t(254, 175, 'l5', 'l'),
    l(220, 215, 248, 210, 't'), t(254, 215, 'l6', 'l'),
    l(220, 256, 248, 252, 't'), t(254, 257, 'l7', 'l')
  ], {dp:'कार्बोनेट तक गहराई ∝ वर्षा|Depth to carbonate ∝ rainfall', l0:'ऊपर नए अवसाद (दबी मृदा)|Younger sediment above (buried soil)', l1:'जड़ों के निशान: नीचे पतले|Root traces: taper downward',
    l2:'A: जैव पदार्थ-युक्त ऊपरी संस्तर|A: organic-rich topsoil', l3:'E: निक्षालित, हल्का संस्तर|E: leached, pale horizon', l4:'B: मृत्तिका और लौह का संचय (लाल)|B: clay and iron build-up (red)',
    l5:'कार्बोनेट ग्रंथिकाएँ (कंकर)|Carbonate nodules (kankar)', l6:'C: अपक्षयित मूल पदार्थ|C: weathered parent material', l7:'R: मूल शैल|R: bedrock'},
  'ऊपरी सीमा तीव्र और निचली सीमा क्रमिक होती है। रेटालैक के अनुसार कार्बोनेट संस्तर की गहराई से पुरानी वार्षिक वर्षा का अनुमान लगता है: वर्षा जितनी अधिक, कंकर उतना गहरा।|The upper boundary is sharp and the lower one gradual. Following Retallack, the depth of the carbonate horizon estimates past annual rainfall: the wetter the climate, the deeper the kankar.');
  var Fc = F('पुरा-कैटेना: एक ही पुरामृदा ढाल के साथ बदलती है|Palaeocatena: one palaeosol changes along the old slope', 720, 230, [
    p('M0 172Q60 168 120 158Q170 140 200 100Q280 46 360 56Q440 66 500 114Q550 152 600 168Q660 182 720 186V230H0Z', 'fl lt c4'),
    p('M0 178Q60 175 120 166', 'sk c0', 'stroke-width:16'), p('M120 166Q170 148 204 110', 'sk c2', 'stroke-width:16'),
    p('M204 110Q280 56 360 66Q440 76 496 122', 'sk c8', 'stroke-width:16'), p('M496 122Q550 160 600 176', 'sk c2', 'stroke-width:16'), p('M600 176Q660 190 720 194', 'sk c0', 'stroke-width:16'),
    p('M0 172Q60 168 120 158Q170 140 200 100Q280 46 360 56Q440 66 500 114Q550 152 600 168Q660 182 720 186', 'k'),
    t(360, 34, 'hi', 's'), t(12, 212, 'lo', 'l s'), t(600, 140, 'sl', 'l s'), t(560, 220, 'cv', 's')
  ], {hi:'ऊँची भूमि: लाल, सुअपवाहित मृदा|High ground: red, well-drained soil', lo:'निचली भूमि: धूसर, जलाक्रांत (ग्ले)|Low ground: grey, waterlogged (gley)', sl:'ढाल: भूरी|Slope: brown',
    cv:'ऊपर बाद के अवसाद हटा दिए गए हैं|Later cover removed for clarity'},
  'किसी पुरामृदा को खंड में एक ओर से दूसरी ओर तक अनुरेखित करने पर उसका रंग बदलता दिखता है; इससे प्राचीन सतह की ऊँचाई-निचाई का पुनर्निर्माण होता है।|Tracing one palaeosol sideways through a section shows its colour changing; this reconstructs the relief of the old surface.');
  R[13] = [Fp, Fc];
})();

/* 14. हिमनदीय, जलोढ़ एवं हिमनद-जलोढ़ निक्षेप */
(function(){
  var Fg = F('हिमनद के पीछे हटने के बाद का भूदृश्य (मानचित्र दृश्य)|The landscape left by a retreating glacier (map view)', 720, 320, [
    p('M400 0Q352 160 400 320H720V0Z', 'fl lt c4'),
    p('M0 0H120Q152 80 132 160Q112 240 142 320H0Z', 'fl lt c1'),
    p('M400 0Q352 160 400 320', 'sk c0', 'stroke-width:16'),
    e(200, 96, 20, 8, 'fl c0'), e(236, 136, 20, 8, 'fl c0'), e(196, 226, 20, 8, 'fl c0'), e(244, 256, 20, 8, 'fl c0'), e(300, 104, 18, 7, 'fl c0'),
    p('M134 176Q184 150 220 182Q260 214 300 182Q330 160 368 176', 'sk c4', 'stroke-width:7'),
    c(150, 42, 8, 'fl c4'), c(162, 290, 8, 'fl c4'),
    p('M410 60Q460 80 500 70Q560 58 600 80Q650 104 720 96M412 150Q470 160 520 150Q570 138 620 160Q670 176 720 170M408 250Q470 236 530 256Q580 272 640 254Q690 240 720 248M500 70Q520 110 520 150M620 160Q630 210 640 254', 'sk c1', 'stroke-width:2.2'),
    e(520, 104, 18, 10, 'wt'), e(604, 222, 22, 12, 'wt'), e(468, 200, 14, 8, 'wt'),
    a(30, 290, 105, 290),
    t(62, 150, 'ic', 'b'), t(66, 312, 'fw', 's'), t(200, 80, 'dr', 's'), t(300, 210, 'es', 's'), t(166, 47, 'km', 'l s'),
    t(412, 22, 'tm', 'l'), t(266, 300, 'gm', 's'), t(712, 40, 'ow', 'r s'), t(604, 251, 'kt', 's'), t(560, 304, 'bs', 's')
  ], {ic:'हिमनद|Glacier ice', fw:'हिम प्रवाह|Ice flow', dr:'ड्रमलिन|Drumlins', es:'एस्कर|Esker', km:'केम|Kame', tm:'अंतिम मोरेन|Terminal moraine', gm:'तल मोरेन|Ground moraine',
    ow:'आउटवॉश मैदान (सांदूर)|Outwash plain (sandur)', kt:'केटल झील|Kettle lake', bs:'गुंफित धाराएँ|Braided streams'},
  'मोरेन के पीछे अछँटा टिल (ड्रमलिन, तल मोरेन) और आगे पिघले जल से छँटे बालू-बजरी (सांदूर) मिलते हैं। एस्कर हिम के नीचे की सुरंग की धारा का कटक है।|Behind the moraine lies unsorted till (drumlins, ground moraine); beyond it, meltwater lays sorted sand and gravel (sandur). An esker is the ridge of a stream that flowed in a tunnel beneath the ice.');
  var rn = rnd(29), till = [], flu = [], alu = [];
  for (var i = 0; i < 22; i++){
    var cx = 30 + rn() * 170, cy = 50 + rn() * 110, s = 3 + rn() * rn() * 16, n = 5, d = '';
    for (var j = 0; j < n; j++){ var an = j / n * 2 * Math.PI + rn() * .6, rr = s * (.7 + rn() * .5); d += (j ? 'L' : 'M') + f1(cx + rr * Math.cos(an)) + ' ' + f1(cy + rr * Math.sin(an)); }
    till.push(p(d + 'Z', 'fl c0'));
  }
  [[52, 3], [80, 6], [108, 2], [134, 8], [156, 4]].forEach(function(b, k){ flu.push(p('M250 ' + (b[0] - 12) + 'H470', 't')); for (var q = 0; q < 220 / (b[1] * 3 + 4); q++) flu.push(c(f1(256 + q * (b[1] * 3 + 4) + rn() * 3), f1(b[0] - 4 - rn() * 6), b[1], 'fl c0')); });
  for (var m = 0; m < 6; m++) alu.push(p('M' + (500 + m * 34) + ' 160L' + (530 + m * 34) + ' 104', 't'));
  for (var u = 0; u < 14; u++) alu.push(e(f1(510 + rn() * 190), f1(60 + rn() * 34), f1(4 + rn() * 3), f1(3 + rn() * 2), 'fl c0'));
  var Fs = F('टिल, हिमनद-जलोढ़ और जलोढ़ निक्षेप की तुलना|Till, fluvio-glacial and alluvial deposits compared', 720, 250, [
    r(20, 40, 190, 130, 'fl lt c0'), till.join(''), p('M80 66l14 6M150 120l12 4', 'k', 'stroke-width:1'), r(20, 40, 190, 130, 'k'),
    r(250, 40, 220, 130, 'fl lt c4'), flu.join(''), r(250, 40, 220, 130, 'k'),
    r(500, 40, 210, 130, 'fl lt c4'), p('M500 104H710', 't'), alu.join(''), r(500, 40, 210, 130, 'k'),
    t(115, 28, 'h1', 'b'), t(360, 28, 'h2', 'b'), t(605, 28, 'h3', 'b'),
    t(115, 194, 'a1', 's'), t(115, 214, 'b1', 's'), t(115, 234, 'c1', 's'),
    t(360, 194, 'a2', 's'), t(360, 214, 'b2', 's'), t(360, 234, 'c2', 's'),
    t(605, 194, 'a3', 's'), t(605, 214, 'b3', 's'), t(605, 234, 'c3', 's')
  ], {h1:'टिल (हिमनदीय)|Till (glacial)', h2:'हिमनद-जलोढ़|Fluvio-glacial', h3:'जलोढ़|Alluvial',
    a1:'अछँटा: मृत्तिका से बोल्डर|Unsorted: clay to boulders', b1:'परतें नहीं|No bedding', c1:'कोणीय, धारीदार पत्थर|Angular, striated stones',
    a2:'छँटा हुआ बालू-बजरी|Sorted sand and gravel', b2:'स्पष्ट परतें|Clear bedding', c2:'मोरेन से दूर महीन|Finer away from the moraine',
    a3:'अच्छी तरह छँटा|Well sorted', b3:'तिरछा संस्तरण|Cross-bedding', c3:'गोल कंकड़|Rounded pebbles'},
  'मलबा प्रवाह भी टिल जैसा अछँटा होता है, इसलिए हिमनदीय उत्पत्ति सिद्ध होने तक ‘डायमिक्टाइट’ नाम उपयोग करें।|Debris flows are unsorted like till, so use the term ‘diamictite’ until a glacial origin is proved.');
  R[14] = [Fg, Fs];
})();

/* 10. भारत के जीवाश्म अभिलेख: भारत के मानचित्र पर प्रमुख स्थल (js/maps.js रेंडरर) */
B.MAPS = B.MAPS || {};
var M = B.MAPS.pal = B.MAPS.pal || [];
M[10] = {
  title:{hi:'भारत के प्रमुख जीवाश्म स्थल', en:'Major fossil sites of India'},
  items:[
    {n:1, c:7, at:[[83.1, 24.6]], hi:'सलखन जीवाश्म उद्यान, सोनभद्र: स्ट्रोमैटोलाइट (प्रोटेरोज़ोइक)', en:'Salkhan Fossil Park, Sonbhadra: stromatolites (Proterozoic)'},
    {n:2, c:7, at:[[73.85, 24.45]], hi:'झामरकोटड़ा, उदयपुर: स्ट्रोमैटोलाइट व रॉक फॉस्फेट', en:'Jhamarkotra, Udaipur: stromatolites with rock phosphate'},
    {n:3, c:7, at:[[76.0, 14.8]], hi:'धारवाड़ क्रेटॉन: लगभग 2.6 अरब वर्ष पुराने स्ट्रोमैटोलाइट', en:'Dharwar craton: stromatolites about 2.6 billion years old'},
    {n:4, c:3, at:[[78.0, 32.25]], hi:'स्पीति: कैम्ब्रियन ट्राइलोबाइट; जुरासिक अमोनाइट (स्पीति शेल)', en:'Spiti: Cambrian trilobites; Jurassic ammonites (Spiti Shale)'},
    {n:5, c:3, at:[[74.95, 34.1]], hi:'गुरयुल खड्ड, कश्मीर: पर्मियन-ट्रायसिक सीमा', en:'Guryul Ravine, Kashmir: Permian–Triassic boundary'},
    {n:6, c:3, at:[[80.85, 23.53]], hi:'उमरिया: पर्मियन समुद्री जीवाश्म (प्रोडक्टस)', en:'Umaria: Permian marine fossils (Productus)'},
    {n:7, c:3, at:[[87.0, 23.65]], hi:'दामोदर घाटी (रानीगंज-पंचेत): ग्लोसोप्टेरिस, लिस्ट्रोसॉरस', en:'Damodar valley (Raniganj–Panchet): Glossopteris, Lystrosaurus'},
    {n:8, c:4, at:[[79.5, 19.1]], hi:'कोटा संरचना, तेलंगाना: बारापासॉरस (जुरासिक)', en:'Kota Formation, Telangana: Barapasaurus (Jurassic)'},
    {n:9, c:4, at:[[69.8, 23.3]], hi:'कच्छ: जुरासिक अमोनाइट; इओसीन न्यूमुलाइट व आरंभिक व्हेल', en:'Kachchh: Jurassic ammonites; Eocene nummulites and early whales'},
    {n:10, c:4, at:[[70.8, 26.85]], hi:'आकल, जैसलमेर: जुरासिक जीवाश्म काष्ठ', en:'Akal, Jaisalmer: Jurassic fossil wood'},
    {n:11, c:4, at:[[87.65, 24.9]], hi:'राजमहल पहाड़ियाँ: विलियमसोनिया, पेंटोक्सिली (बीरबल साहनी)', en:'Rajmahal Hills: Williamsonia, Pentoxyleae (Birbal Sahni)'},
    {n:12, c:4, at:[[73.3, 22.95]], hi:'रैयोली-बालासिनोर: डायनासोर के अंडे व घोंसले (लमेटा)', en:'Rahioli–Balasinor: dinosaur eggs and nests (Lameta)'},
    {n:13, c:4, at:[[79.1, 11.15]], hi:'अरियालुर, कावेरी बेसिन: क्रिटेशियस समुद्री जीव', en:'Ariyalur, Cauvery basin: Cretaceous marine life'},
    {n:14, c:1, at:[[73.1, 21.4]], hi:'वस्तान लिग्नाइट खान, सूरत: इओसीन स्तनधारी, एम्बर में कीट', en:'Vastan lignite mine, Surat: Eocene mammals, insects in amber'},
    {n:15, c:1, at:[[91.6, 25.4]], hi:'मेघालय: इओसीन न्यूमुलाइट', en:'Meghalaya: Eocene nummulites'},
    {n:16, c:1, at:[[77.35, 30.6]], hi:'साकेती जीवाश्म उद्यान: शिवालिक स्तनधारी', en:'Saketi Fossil Park: Siwalik mammals'},
    {n:17, c:5, at:[[77.85, 22.85]], hi:'हथनोरा, नर्मदा: ‘नर्मदा मानव’ कपाल (1982)', en:'Hathnora, Narmada: ‘Narmada Man’ skull cap (1982)'},
    {n:18, c:5, at:[[78.1, 15.3]], hi:'कुरनूल गुफाएँ: क्वाटरनरी स्तनधारी', en:'Kurnool caves: Quaternary mammals'}
  ],
  note:{hi:'रंग: बैंगनी प्रीकैम्ब्रियन, हरा पैलियोज़ोइक (गोंडवाना सहित), पीला मेसोज़ोइक, नीला सीनोज़ोइक, गुलाबी क्वाटरनरी। स्थिति अनुमानित है।',
    en:'Colours: purple Precambrian, green Palaeozoic (including Gondwana), yellow Mesozoic, blue Cenozoic, pink Quaternary. Positions are approximate.'}
};
})(window.BHUGOL = window.BHUGOL || {});
