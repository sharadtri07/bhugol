/* NET इकाई 3 (समुद्र विज्ञान): चित्र। इस फ़ाइल में बने चित्र नए और मौलिक हैं, बाकी साइट के अपने पुराने सेट से; इसलिए figs-*.js के बाद लोड करें।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। आरेख सांकेतिक हैं, मापक के अनुसार नहीं। */
(function(B){
'use strict';
var K = B.FK, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, lab = {}, n = 0;
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }
function old(paper, i, j){ var s = B.FIGS && B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }

/* 4. तरंग के अंग और जल-कणों की गति */
function curve(x0, x1, f){ var d = '', x; for (x = x0; x <= x1; x += 5) d += (d ? 'L' : 'M') + x + ' ' + f(x).toFixed(1); return d; }
var wave = G('तरंग के अंग और जल-कणों की गति|Parts of a wave and movement of water particles', 660, 330, [
  p(curve(40, 620, function(x){ return 110 - 30 * Math.cos((x - 160) * Math.PI / 120); }) + 'L620 300L40 300Z', 'wt'),
  l(40, 110, 620, 110, 'd'), a(280, 60, 160, 60), a(280, 60, 400, 60), l(160, 52, 160, 80), l(400, 52, 400, 80),
  T(280, 48, 'तरंगदैर्ध्य (L)|Wavelength (L)', 'b'), T(160, 44, 'शीर्ष|Crest'), T(400, 44, 'शीर्ष|Crest'), T(280, 162, 'गर्त|Trough'),
  a(520, 110, 520, 80), a(520, 110, 520, 140), l(500, 80, 540, 80), l(500, 140, 540, 140), T(548, 100, 'ऊँचाई|Height', 'l'),
  c(160, 112, 26, 'k'), c(160, 158, 17, 'k'), c(160, 194, 10, 'k'), c(160, 220, 5, 'k'),
  l(40, 230, 620, 230, 'k d'), T(610, 222, 'तरंग आधार: गहराई = L ÷ 2|Wave base: depth = L ÷ 2', 'r'),
  T(196, 200, 'घेरे गहराई के साथ छोटे|Circles shrink with depth', 'l s'), T(330, 272, 'इसके नीचे जल लगभग शांत|Water below is almost still', 's'), a(540, 24, 630, 24), T(532, 28, 'तरंग की दिशा|Direction of wave', 'r s')],
  'तरंग के साथ ऊर्जा आगे बढ़ती है; जल का कण घेरे में घूमकर लगभग वहीं लौट आता है। घेरे गहराई के साथ छोटे होते हैं और तरंगदैर्ध्य की आधी गहराई पर लगभग मिट जाते हैं।|Energy moves forward with the wave; a particle of water circles and returns almost to its place. The circles shrink with depth and nearly vanish at half the wavelength.');

/* 7. सुनामी: गहरे सागर से तट तक */
var tsunami = G('सुनामी: गहरे सागर से तट तक|Tsunami: from deep sea to coast', 660, 330, [
  p('M20 110Q70 98 120 110T320 110Q360 88 400 110Q425 74 450 108Q475 46 505 104L540 104L420 180L330 250L20 250Z', 'wt'),
  p('M20 310L20 250L110 250L110 236L190 236L190 250L330 250L420 180L540 104L640 70L640 310Z', 'fl c2'),
  a(150, 292, 150, 246), l(110, 250, 96, 306, 'k d'), l(190, 250, 204, 306, 'k d'),
  T(214, 292, 'नितल का ऊपर उठना|Sea floor thrust upward', 'l s'), T(150, 226, 'भूकंप|Earthquake', 's'),
  T(150, 56, 'गहरा सागर|Deep sea', 'b'), T(150, 76, '700–800 किमी/घंटा, 1 मीटर से कम|700–800 km/h, below 1 m', 's'),
  T(478, 20, 'तट के पास|Near the coast', 'b'), T(478, 38, '30–50 किमी/घंटा, कई मीटर ऊँची|30–50 km/h, several metres high', 's'),
  a(250, 140, 330, 140), T(290, 160, 'वेग घटता, ऊँचाई बढ़ती|Slower but higher', 's'), T(600, 62, 'तट|Coast')],
  'नितल के लंबवत खिसकने से पूरा जल-स्तंभ हिलता है। गहरे सागर में तरंग तेज़ और नीची, उथले जल में धीमी और ऊँची होती है (शोलिंग)।|Vertical movement of the floor shakes the whole column of water. The wave is fast and low in the deep sea, slow and high in shallow water (shoaling).');

/* 6. पिछले 21,000 वर्षों में समुद्र तल (लगभग मान, सरलीकृत वक्र) */
var pts = [[21, 125], [18, 120], [15, 102], [14, 84], [12, 62], [10, 40], [8, 14], [7, 5], [5, 2], [0, 0]];
function sx(k){ return 590 - k * 24; } function sy(m){ return 60 + m * 1.7; }
var curve21 = 'M' + pts.map(function(q){ return sx(q[0]) + ' ' + sy(q[1]).toFixed(1); }).join('L');
var level = G('हिमयुग से आज तक समुद्र तल|Sea level from the ice age to today', 660, 360, [
  p(curve21 + 'L590 300L86 300Z', 'fl lt ns c1'), K.ac(curve21, 'm1').replace('class="ar"', 'class="k"'), l(86, 40, 86, 300), l(86, 300, 600, 300), l(86, 60, 600, 60, 'k d')]
  .concat([0, 40, 80, 120].map(function(m){ return K.x(76, sy(m) + 5, m ? '−' + m : '0', 'r s'); }), [20, 15, 10, 5].map(function(k){ return K.x(sx(k), 320, k + ',000', 's'); }))
  .concat([T(590, 320, 'आज|Today', 's'), T(340, 346, 'वर्ष पहले|Years ago', 's'), T(96, 30, 'आज की तुलना में ऊँचाई (मीटर)|Height compared with today (metres)', 'l s'), T(110, 52, 'आज का समुद्र तल|Present sea level', 'l s'),
  T(100, 292, 'हिम का चरम: 120–130 मीटर नीचे|Glacial maximum: 120–130 m lower', 'l s'), T(258, 128, 'हिम पिघला, तेज़ उठान|Ice melts, rapid rise', 'r'), T(500, 96, 'लगभग स्थिर|Nearly steady', 's')]),
  'वक्र सरलीकृत है। हिमयुग में जल स्थल पर हिम बनकर जमा था, इसलिए समुद्र नीचे था। हिम पिघलने पर लगभग 7,000 वर्ष पहले तक समुद्र आज के स्तर के पास पहुँच गया।|The curve is simplified. In the ice age water was locked on land as ice, so the sea stood low. As the ice melted the sea came near its present level by about 7,000 years ago.');

B.NET_FIGS = B.NET_FIGS || {};
B.NET_FIGS[2] = [
  set(old('pg', 13)),
  set(old('pg', 14), old('pg', 15)),
  set(old('pg', 16)),
  set(wave),
  set(old('pg', 17)),
  set(level),
  set(tsunami, old('pg', 27, 1))
];
})(window.BHUGOL = window.BHUGOL || {});
