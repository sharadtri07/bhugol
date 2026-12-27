/* NET इकाई 4 (पर्यावरण भूगोल): चित्र। इस फ़ाइल में बने चित्र नए और मौलिक हैं, बाकी साइट के अपने पुराने सेट से; इसलिए figs-*.js के बाद लोड करें।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। आरेख सांकेतिक हैं, मापक के अनुसार नहीं। */
(function(B){
'use strict';
var K = B.FK, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, lab = {}, n = 0;
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }
function old(paper, i, j){ var s = B.FIGS && B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }

/* 2. ऊर्जा का पिरामिड और 10% नियम */
var rows = [['शीर्ष मांसाहारी|Top carnivores', '10', 90, 'fl c8'], ['मांसाहारी|Carnivores', '100', 200, 'fl c2'], ['शाकाहारी|Herbivores', '1,000', 320, 'fl c5'], ['उत्पादक|Producers', '10,000', 440, 'fl c3']];
var energy = G('ऊर्जा का पिरामिड और 10% नियम|Pyramid of energy and the 10% law', 660, 330, [].concat.apply([], rows.map(function(q, i){
  var y = 30 + i * 62, w = q[2];
  return [r(300 - w / 2, y, w, 50, q[3], 4), T(300, y + (i ? 21 : 20), i ? q[0] : q[1], 'b'), i ? T(300, y + 40, q[1], 's') : T(236, y + 30, q[0], 'r'),
    a(300 + w / 2 + 8, y + 25, 300 + w / 2 + 58, y + 25)];
})).concat([T(420, 60, 'ऊष्मा (श्वसन)|Heat (respiration)', 'l s'), T(300, 306, 'सूर्य की ऊर्जा का लगभग 1% पौधों में|About 1% of solar energy enters plants', 's')]),
  'अंक सांकेतिक इकाइयाँ हैं। हर स्तर की लगभग 90% ऊर्जा ऊष्मा और अपशिष्ट में जाती है, इसलिए यह पिरामिड हमेशा सीधा रहता है।|Figures are notional units. About 90% of the energy of each level goes in heat and waste, so this pyramid is always upright.');

/* 3. कार्बन चक्र: भंडार और अभिवाह */
function box(cx, y, w, s, v, cl){ return r(cx - w / 2, y, w, 52, cl, 6) + T(cx, y + 22, s, 'b') + T(cx, y + 42, v, 's'); }
var carbon = G('कार्बन चक्र: भंडार और उनके बीच गति|The carbon cycle: stores and movement between them', 700, 400, [
  box(350, 20, 230, 'वायुमंडल|Atmosphere', '880', 'fl lt c0'), box(130, 190, 200, 'वनस्पति और मृदा|Vegetation and soil', '3,000–3,500', 'fl c3'),
  box(570, 190, 200, 'महासागर|Ocean', '38,000', 'fl c1'), box(350, 320, 240, 'शैल और जीवाश्म ईंधन|Rock and fossil fuel', 'सबसे बड़ा, धीमा भंडार|Largest, slowest store', 'fl c2'),
  a(245, 76, 110, 184), a(160, 184, 290, 78), T(140, 116, 'प्रकाश-संश्लेषण|Photosynthesis', 'r s'), T(236, 152, 'श्वसन, अपघटन|Respiration, decay', 'l s'),
  a(455, 76, 590, 184), a(545, 184, 415, 78), T(560, 116, 'घुलना|Dissolving', 'l s'), T(476, 170, 'निकलना|Release', 'r s'),
  a(350, 314, 350, 78), T(358, 250, 'दहन, ज्वालामुखी|Burning, volcanoes', 'l s'), a(560, 248, 476, 326), T(536, 296, 'अवसाद|Sediment', 'l s'), a(140, 248, 224, 326), T(164, 296, 'दबना|Burial', 'r s')],
  'अंक अरब टन कार्बन में लगभग मान हैं। मानव ने दबे कार्बन को तेज़ी से वायुमंडल में लौटाकर इस चक्र का संतुलन बदला है।|Figures are approximate, in billion tonnes of carbon. People have upset the balance by quickly returning buried carbon to the atmosphere.');

B.NET_FIGS = B.NET_FIGS || {};
B.NET_FIGS[3] = [
  set(),
  set(energy),
  set(carbon, old('soil', 10)),
  set(),
  set(),
  set(),
  set(),
  set(),
  set(),
  set()
];
})(window.BHUGOL = window.BHUGOL || {});
