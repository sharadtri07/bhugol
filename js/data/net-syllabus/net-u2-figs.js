/* NET इकाई 2 (जलवायु विज्ञान): चित्र। इस फ़ाइल में बने चित्र नए हैं, बाकी साइट के अपने पुराने सेट (pg, pal) से हैं; इसलिए figs-*.js के बाद लोड करें।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। */
(function(B){
'use strict';
function old(paper, i, j){ var s = B.FIGS && B.FIGS[paper]; return s && s[i] && s[i][j || 0]; }
function set(){ return Array.prototype.slice.call(arguments).filter(Boolean); }
/* 7. सामान्य वर्ष और एल नीनो: विषुवतीय प्रशांत की काट */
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

lab = {};
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }

/* 2. किरणों का कोण: वही ऊर्जा, छोटा या बड़ा क्षेत्र */
var rays = G('सीधी और तिरछी किरणें|Direct and slanting rays', 660, 290, [
  r(20, 200, 620, 60, 'fl c2'), p('M110 40L190 40L190 200L110 200Z', 'fl lt c4'), p('M330 40L410 40L590 200L430 200Z', 'fl lt c4'),
  a(120, 44, 120, 194), a(150, 44, 150, 194), a(180, 44, 180, 194), a(342, 44, 446, 194), a(370, 44, 505, 194), a(398, 44, 568, 194),
  T(150, 26, 'सीधी किरणें (90°)|Direct rays (90°)', 'b'), T(370, 26, 'तिरछी किरणें|Slanting rays', 'b'),
  l(110, 212, 190, 212), l(110, 206, 110, 218), l(190, 206, 190, 218), l(430, 212, 590, 212), l(430, 206, 430, 218), l(590, 206, 590, 218),
  T(150, 238, 'छोटा क्षेत्र: अधिक गर्म|Small area: warmer'), T(510, 238, 'बड़ा क्षेत्र: कम गर्म|Large area: less warm'),
  T(150, 280, 'विषुवत प्रदेश जैसा|As near the equator', 's'), T(510, 280, 'ध्रुवीय प्रदेश जैसा|As near the poles', 's')],
  'दोनों किरण-पुंज बराबर ऊर्जा लाते हैं। तिरछा पुंज बड़े क्षेत्र पर फैलता है और वायुमंडल में लंबा रास्ता चलता है, इसलिए प्रति वर्ग मीटर कम ऊष्मा मिलती है।|Both beams bring equal energy. The slanting beam spreads over a larger area and takes a longer path through the air, so each square metre gets less heat.');

/* 6. कोपेन की शुष्कता सीमा: P = 2T, 2T + 14, 2T + 28 (नोट्स के सूत्र से) */
function tx(t){ return 80 + t * 13; } function py(v){ return 290 - v * 2.6; }
var dryline = G('कोपेन की शुष्कता सीमा|Köppen’s dryness limit', 660, 350, [
  l(80, 290, 500, 290), l(80, 290, 80, 24), l(tx(0), py(0), tx(30), py(60), 'k'), l(tx(0), py(14), tx(30), py(74), 'k d'), l(tx(0), py(28), tx(30), py(88), 'k'),
  T(478, py(60) + 5, 'वर्षा जाड़े में: 2T|Winter rain: 2T', 'l s'), T(478, py(74) + 5, 'वर्ष भर: 2T + 14|All year: 2T + 14', 'l s'), T(478, py(88) + 5, 'गर्मी में: 2T + 28|Summer: 2T + 28', 'l s')]
  .concat([0, 10, 20, 30].map(function(t){ return K.x(tx(t), 308, t, 's'); }), [20, 40, 60, 80, 100].map(function(v){ return K.x(70, py(v) + 5, v, 'r s'); }))
  .concat([T(290, 336, 'औसत वार्षिक ताप T (°C)|Mean annual temperature T (°C)', 's'), T(92, 30, 'वार्षिक वर्षा P (सेमी)|Annual rainfall P (cm)', 'l s'),
  T(180, 84, 'रेखा के ऊपर: आर्द्र जलवायु|Above the line: humid', 'b'), T(400, 262, 'रेखा के नीचे: शुष्क B|Below the line: dry B', 'b'), K.c(tx(25), py(60), 5, 'fl c8'), l(tx(25), py(60) + 6, tx(25), 212), T(tx(25), 228, 'अभ्यास प्रश्न 2 का स्थान|Place in practice question 2', 's')]),
  'जिस ऋतु में वर्षा होती है, उसी की रेखा देखें। गर्मी की वर्षा अधिक वाष्पित होती है, इसलिए उसकी रेखा सबसे ऊपर है। वर्षा सीमा के आधे से भी कम हो तो मरुस्थल (BW), नहीं तो स्टेपी (BS)।|Use the line for the season in which rain falls. Summer rain evaporates more, so its line is highest. If rainfall is below half the limit it is desert (BW), otherwise steppe (BS).');

/* 10. ग्रीनहाउस प्रभाव */
var green = G('ग्रीनहाउस प्रभाव कैसे काम करता है|How the greenhouse effect works', 660, 330, [
  r(20, 270, 620, 44, 'fl c3'), r(20, 100, 620, 64, 'fl lt c1'), T(330, 298, 'पृथ्वी की सतह|Surface of the Earth', 'b'), T(330, 137, 'वायुमंडल: CO₂, मीथेन, जलवाष्प|Atmosphere: CO₂, methane, vapour', 'b'),
  K.c(70, 44, 24, 'fl c4'), T(104, 48, 'सूर्य|Sun', 'l b'), K.ac('M86 66L170 264', 'm4'), T(146, 196, '1. लघु तरंगें सतह तक|1. Short waves reach the surface', 'l s'),
  K.ac('M372 264L372 170', 'm8'), T(382, 246, '2. दीर्घ तरंगें|2. Long waves', 'l s'), K.ac('M480 98L480 30', 'm8'), T(490, 56, '3. कुछ अंतरिक्ष में|3. Some to space', 'l s'),
  K.ac('M540 168L540 264', 'm8'), T(550, 206, '4. कुछ वापस|4. Some sent', 'l s'), T(550, 224, 'सतह को|back down', 'l s')],
  'ये गैसें सूर्य के प्रकाश को आने देती हैं, पर पृथ्वी की ऊष्मा का एक भाग रोककर सतह को लौटा देती हैं। यह प्रभाव प्राकृतिक और आवश्यक है; समस्या तब बनती है जब मानव इन गैसों को बढ़ाता है और तीर 3 घटता, तीर 4 बढ़ता है।|These gases let sunlight in but hold part of the Earth’s heat and send it back to the surface. The effect is natural and necessary; the problem arises when people add to these gases, so that arrow 3 falls and arrow 4 grows.');

B.NET_FIGS = B.NET_FIGS || {};
B.NET_FIGS[1] = [
  set(old('pg', 19)),
  set(rays),
  set(old('pg', 20)),
  set(old('pg', 21), old('pg', 22), old('pg', 23, 1)),
  set(old('pg', 23), old('pg', 27)),
  set(dryline),
  set(enso),
  set(old('pg', 27, 1)),
  set(old('pal', 11), old('pal', 11, 1)),
  set(green)
];
})(window.BHUGOL = window.BHUGOL || {});
