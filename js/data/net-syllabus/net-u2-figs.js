/* NET इकाई 2 (जलवायु विज्ञान): चित्र। ENSO का चित्र नया है, बाकी साइट के अपने पुराने सेट (pg, pal) से हैं; इसलिए figs-*.js के बाद लोड करें।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। */
(function(B){
'use strict';
function old(paper, i, j){ var s = B.FIGS && B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }
/* 7. सामान्य वर्ष और एल नीनो: विषुवतीय प्रशांत की काट (यही चित्र नया है) */
var K = B.FK, p = K.p, l = K.l, a = K.a, r = K.r, lab = {}, n = 0;
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function panel(y, head, warm, tx1, ty1, tx2, ty2, wind, cloud, cloudS, dryX, dryS, up){
  return [T(330, y + 16, head, 'b'),
    r(60, y + 120, 540, 90, 'wt'), p('M60 ' + (y + 120) + warm + 'Z', 'fl lt c8'),
    l(tx1, y + ty1, tx2, y + ty2, 'k d'), r(20, y + 104, 40, 106, 'fl c2'), r(600, y + 104, 40, 106, 'fl c2'),
    p('M' + (cloud - 46) + ' ' + (y + 62) + 'q-4 -22 20 -20q8 -18 28 -8q24 -8 26 12q20 4 12 16Z', 'fl c0'),
    l(cloud - 24, y + 66, cloud - 30, y + 82), l(cloud, y + 66, cloud - 6, y + 82), l(cloud + 24, y + 66, cloud + 18, y + 82),
    T(cloud, y + 98, cloudS, 's'), T(dryX, y + 60, dryS, 's')]
    .concat(wind.map(function(q){ return a(q[0], y + 108, q[1], y + 108); }))
    .concat(up ? [a(580, y + 200, 580, y + 146), T(570, y + 194, 'उत्स्रवण|Upwelling', 'r s')] : [T(590, y + 200, 'उत्स्रवण दुर्बल|Weak upwelling', 'r s')])
    .concat([T(40, y + 228, 'इंडोनेशिया|Indonesia', 's'), T(620, y + 228, 'पेरू|Peru', 's')]);
}
var parts = panel(0, 'सामान्य वर्ष|Normal year', 'L560 120Q330 140 60 184', 60, 184, 600, 130, [[520, 440], [400, 320]], 130, 'वर्षा|Rain', 520, 'शुष्क|Dry', 1)
  .concat([T(150, 146, 'गर्म जल|Warm water', 's'), T(330, 182, 'थर्मोक्लाइन (टूटी रेखा)|Thermocline (broken line)', 's'), T(360, 94, 'प्रबल व्यापारिक पवनें|Strong trade winds', 's')])
  .concat(panel(250, 'एल नीनो|El Niño', 'L600 370L600 416Q330 420 60 412', 60, 162, 600, 166, [[250, 210]], 400, 'वर्षा पूर्व की ओर|Rain shifts east', 120, 'शुष्क|Dry', 0))
  .concat([T(330, 396, 'गर्म जल पूर्व तक|Warm water reaches the east', 's'), T(190, 344, 'दुर्बल पवनें|Weak winds', 's')]);
var enso = K.F('सामान्य वर्ष और एल नीनो में प्रशांत महासागर|The Pacific Ocean in a normal year and in El Niño', 660, 490, parts, lab,
  'सामान्य वर्ष में गर्म जल पश्चिम में जमा रहता है और पूर्व में थर्मोक्लाइन उथली होती है। एल नीनो में पवनें दुर्बल पड़ने से गर्म जल पूर्व की ओर फैलता है, थर्मोक्लाइन वहाँ गहरी हो जाती है और वर्षा का क्षेत्र भी पूर्व की ओर खिसकता है।|In a normal year warm water stays piled up in the west and the thermocline is shallow in the east. In El Niño the winds weaken, warm water spreads east, the thermocline deepens there and the rain area also shifts east.');

B.NET_FIGS = B.NET_FIGS || {};
B.NET_FIGS[1] = [
  set(old('pg', 19)),
  set(),
  set(old('pg', 20)),
  set(old('pg', 21), old('pg', 22), old('pg', 23, 1)),
  set(old('pg', 23), old('pg', 27)),
  set(),
  set(enso),
  set(old('pg', 27, 1)),
  set(old('pal', 11), old('pal', 11, 1)),
  set()
];
})(window.BHUGOL = window.BHUGOL || {});
