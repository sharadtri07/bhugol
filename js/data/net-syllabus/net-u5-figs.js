/* NET इकाई 5 (जनसंख्या एवं अधिवास भूगोल): चित्र। सब नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं (जहाँ अंक दिए हैं वे नोट्स की तालिका से)।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। figs-pg-1.js (सहायक फ़ंक्शन BHUGOL.FK) के बाद लोड करें।
 * यही फ़ाइल BHUGOL.FN (आरेख के छोटे औज़ार) भी देती है, जिसे net-u6-figs.js उपयोग करती है। */
(function(B){
'use strict';
var K = B.FK, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, lab = {}, n = 0;
function T(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.t(px, py, k, cls); }
function V(px, py, s, cls){ var k = 'k' + (n++); lab[k] = s; return K.v(px, py, k, cls); }
function G(title, w, h, parts, note){ var L = lab; lab = {}; return K.F(title, w, h, parts, L, note); }
/* बिंदुओं की सूची या y = f(x) से वक्र; col = m1…m8 */
function line(pts, col, dash, w){ return p('M' + pts.map(function(q){ return q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('L'), 'k', 'fill:none;stroke-width:' + (w || 3) + (col ? ';stroke:var(--' + col + ')' : '') + (dash ? ';stroke-dasharray:7 6' : '')); }
function fn(f, x0, x1, col, dash, w){ var q = [], i; for (i = 0; i <= 48; i++){ var x = x0 + (x1 - x0) * i / 48; q.push([x, f(x)]); } return line(q, col, dash, w); }
function axes(x0, y0, x1, y1, xs, ys){ return a(x0, y0, x1, y0) + a(x0, y0, x0, y1) + T((x0 + x1) / 2, y0 + 36, xs, 's') + V(x0 - 26, (y0 + y1) / 2, ys, 's'); }
function dash(x1, y1, x2, y2){ return line([[x1, y1], [x2, y2]], '', 1, 1.3); }
function hex(cx, cy, R, rot, col, w){ var q = [], i; for (i = 0; i <= 6; i++){ var t = (rot + 60 * i) * Math.PI / 180; q.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]); } return line(q, col, 0, w || 2); }
/* वृत्त का खंड (अंश, ऊपर से घड़ी की दिशा में) */
function sector(cx, cy, r0, r1, d0, d1, cls){ function P(R, d){ var t = (d - 90) * Math.PI / 180; return (cx + R * Math.cos(t)).toFixed(1) + ' ' + (cy + R * Math.sin(t)).toFixed(1); } var big = d1 - d0 > 180 ? 1 : 0;
  return p('M' + P(r0, d0) + 'L' + P(r1, d0) + 'A' + r1 + ' ' + r1 + ' 0 ' + big + ' 1 ' + P(r1, d1) + 'L' + P(r0, d1) + (r0 ? 'A' + r0 + ' ' + r0 + ' 0 ' + big + ' 0 ' + P(r0, d0) : '') + 'Z', cls); }
B.FN = {T:T, V:V, G:G, line:line, fn:fn, axes:axes, dash:dash, hex:hex, sector:sector};

/* 2. लॉरेंज वक्र */
var lorenz = G('लॉरेंज वक्र: जनसंख्या का संकेंद्रण|Lorenz curve: concentration of population', 560, 380, [
  axes(90, 320, 400, 30, 'क्षेत्रफल का संचयी %|Cumulative % of area', 'जनसंख्या का संचयी %|Cumulative % of population'),
  p('M90 320L370 40Q340 300 90 320Z', 'fl lt ns c4'), line([[90, 320], [370, 40]], 'm1', 1, 2), p('M90 320Q340 300 370 40', 'k', 'fill:none;stroke-width:3;stroke:var(--m8)'),
  T(262, 206, 'असमानता का क्षेत्र|Area of inequality', 'b s'), T(395, 60, 'पूर्ण समानता की रेखा|Line of perfect equality', 'l s'), a(392, 64, 356, 60), T(366, 236, 'लॉरेंज वक्र|Lorenz curve', 'l b s')],
  'वक्र विकर्ण से जितना दूर, असमानता उतनी अधिक। गिनी गुणांक = छायांकित क्षेत्र ÷ विकर्ण के नीचे का पूरा त्रिभुज।|The farther the curve is from the diagonal, the greater the inequality. Gini coefficient = shaded area ÷ whole triangle below the diagonal.');

/* 3. विश्व जनसंख्या वृद्धि */
var YR = [[1804, 1], [1927, 2], [1960, 3], [1974, 4], [1987, 5], [1999, 6], [2011, 7], [2022, 8]];
function gx(y){ return 70 + (y - 1790) * 2.2; } function gy(b){ return 310 - b * 32; }
var growth = G('विश्व जनसंख्या: हर अरब पहुँचने का वर्ष|World population: the year each billion was reached', 660, 370, [
  axes(70, 310, 620, 24, 'वर्ष|Year', 'अरब|Billion'), line(YR.map(function(q){ return [gx(q[0]), gy(q[1])]; }), 'm1')].concat(YR.map(function(q){
  return c(gx(q[0]), gy(q[1]), 5, 'fl c2') + K.x(gx(q[0]) + (q[1] === 1 ? 4 : -10), gy(q[1]) - (q[1] === 1 ? 12 : 4), q[1] + ' (' + q[0] + ')', (q[1] === 1 ? 'l' : 'r') + ' s'); })),
  'पहला अरब पूरा होने में लाखों वर्ष लगे, आठवाँ केवल 11 वर्ष में जुड़ा। वर्ष लगभग हैं।|The first billion took hundreds of thousands of years, the eighth only 11. Years are approximate.');

/* 4. जनांकिकीय संक्रमण */
var SX = [70, 170, 280, 410, 530, 640];
var dtm = G('जनांकिकीय संक्रमण की अवस्थाएँ|Stages of the demographic transition', 680, 390, [
  p('M170 70C230 72 250 74 280 78C330 90 370 190 410 218C460 236 500 238 530 242L530 246C490 244 460 242 410 236C340 230 300 222 280 210C240 180 210 90 170 80Z', 'fl lt ns c4'),
  axes(70, 320, 655, 30, 'समय और विकास|Time and development', 'दर (प्रति हज़ार)|Rate (per thousand)'),
  p('M70 72Q90 60 110 72T150 70T170 70C230 72 250 74 280 78C330 90 370 190 410 218C460 236 500 238 530 242C570 250 610 262 640 268', 'k', 'fill:none;stroke-width:3;stroke:var(--m1)'),
  p('M70 84Q90 100 110 78T150 86T170 80C210 90 240 180 280 210C300 222 340 230 410 236C460 242 490 244 530 246C570 240 610 236 640 232', 'k', 'fill:none;stroke-width:3;stroke:var(--m8)'),
  T(300, 70, 'जन्म दर|Birth rate', 'l b s'), T(196, 200, 'मृत्यु दर|Death rate', 'b s'), T(306, 150, 'वृद्धि|Growth', 'b s')]
  .concat(SX.slice(1, 5).map(function(x){ return dash(x, 34, x, 320); }))
  .concat(['1. उच्च स्थिर|1. High stationary', '2. आरंभिक प्रसार|2. Early expanding', '3. देर का प्रसार|3. Late expanding', '4. निम्न स्थिर|4. Low stationary', '5. ह्रास|5. Declining'].map(function(s, i){ return T((SX[i] + SX[i + 1]) / 2, 308, s, 's'); })),
  'दोनों वक्रों के बीच का छायांकित भाग प्राकृतिक वृद्धि है। पाँचवीं अवस्था बाद में जोड़ी गई।|The shaded part between the two curves is natural increase. The fifth stage was added later.');

/* 5. माल्थस */
var malthus = G('माल्थस: जनसंख्या और भोजन|Malthus: population and food', 620, 360, [
  axes(80, 300, 520, 26, 'समय (हर 25 वर्ष)|Time (each 25 years)', 'मात्रा|Quantity'),
  fn(function(x){ return 300 - 9 * Math.pow(2, (x - 80) / 82); }, 80, 478, 'm8'), fn(function(x){ return 252 - (x - 80) * 0.3; }, 80, 510, 'm3'),
  c(409, 154, 6, 'fl c4'), dash(409, 160, 409, 300),
  T(470, 46, 'जनसंख्या (1, 2, 4, 8, 16)|Population (1, 2, 4, 8, 16)', 'r b s'), T(500, 146, 'भोजन (1, 2, 3, 4, 5)|Food (1, 2, 3, 4, 5)', 'l b s'),
  T(236, 130, 'संकट बिंदु: अकाल, रोग, युद्ध|Point of crisis: famine, disease, war', 's'), a(300, 138, 400, 152)],
  'माल्थस के अनुसार जनसंख्या गुणोत्तर और भोजन समांतर क्रम में बढ़ता है; इसलिए नियंत्रण न हो तो संकट आता है। इतिहास में तकनीक ने भोजन की रेखा को ऊपर उठाया।|Malthus held that population grows geometrically and food arithmetically, so without checks a crisis comes. In history technology raised the line of food.');

/* 7. ली का मॉडल */
function signs(cx, cy, s){ return s.split('').map(function(ch, i){ return K.x(cx - 44 + (i % 4) * 29, cy - 26 + Math.floor(i / 4) * 30, ch, 'b'); }).join(''); }
var lee = G('एवरेट ली का प्रवास मॉडल|Everett Lee’s model of migration', 660, 270, [
  c(120, 120, 82, 'fl lt c1'), c(540, 120, 82, 'fl lt c3'), signs(120, 116, '+−0−−+0−'), signs(540, 116, '++0−+−+0'),
  T(120, 228, 'उद्गम स्थान|Place of origin', 'b'), T(540, 228, 'गंतव्य स्थान|Place of destination', 'b'),
  a(208, 120, 450, 120), p('M260 120L286 70L312 120Z', 'fl c2'), p('M318 120L344 52L370 120Z', 'fl c4'), p('M376 120L402 78L428 120Z', 'fl c2'),
  T(330, 36, 'मध्यवर्ती बाधाएँ|Intervening obstacles', 'b s'), T(330, 150, 'दूरी, ख़र्च, कानून, सीमा|Distance, cost, law, border', 's'), T(330, 256, '+ आकर्षण, − विकर्षण, 0 उदासीन; साथ में व्यक्तिगत कारक|+ pull, − push, 0 neutral; and personal factors besides', 's')],
  'एक ही जगह किसी के लिए + और किसी के लिए − हो सकती है; यही व्यक्तिगत कारक है।|The same place may be + for one person and − for another; this is the personal factor.');

/* 8. जनसंख्या पिरामिड */
function pyr(cx, w, s1, s2){ return w.map(function(q, i){ var y = 218 - i * 25; return r(cx - q, y, q, 23, 'fl c1') + r(cx, y, q, 23, 'fl c5'); }).join('') + l(cx, 40, cx, 243) + T(cx, 268, s1, 'b') + T(cx, 290, s2, 's'); }
var pyramids = G('जनसंख्या पिरामिड के तीन रूप|Three forms of population pyramid', 700, 340, [
  pyr(130, [96, 80, 66, 52, 39, 27, 16, 7], 'विस्तारशील|Expansive', 'नाइजर|Niger'), pyr(350, [62, 63, 64, 64, 61, 56, 43, 23], 'स्थिर|Stationary', 'संयुक्त राज्य|United States'), pyr(570, [36, 41, 47, 55, 64, 66, 58, 42], 'संकुचित|Constrictive', 'जापान|Japan'),
  r(236, 306, 16, 14, 'fl c1'), T(260, 319, 'पुरुष (बाएँ)|Males (left)', 'l s'), r(376, 306, 16, 14, 'fl c5'), T(400, 319, 'स्त्री (दाएँ)|Females (right)', 'l s'), T(350, 24, 'ऊपर: वृद्ध आयु; नीचे: बच्चे|Top: old ages; bottom: children', 's')],
  'आधार चौड़ा हो तो जन्म दर ऊँची है; आधार सँकरा हो तो आगे जनसंख्या घटेगी।|A wide base means a high birth rate; a narrow base means that numbers will fall later.');

/* 10. ग्रामीण अधिवास के प्रतिरूप */
function hs(q){ return q.map(function(z){ return r(z[0] - 5, z[1] - 5, 10, 10, 'fl c2'); }).join(''); }
function ring(cx, cy, R, k){ var q = [], i; for (i = 0; i < k; i++) q.push([cx + R * Math.cos(6.2832 * i / k), cy + R * Math.sin(6.2832 * i / k)]); return q; }
function way(d){ return p(d, 'k', 'fill:none;stroke-width:5;stroke:var(--muted);opacity:.55'); }
var grid = [], rad = [], i, j; for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) grid.push([290 + i * 28, 56 + j * 30]);
[0, 60, 120, 180, 240, 300].forEach(function(d){ [24, 40, 56].forEach(function(R){ var t = (d + 12) * Math.PI / 180; rad.push([560 + R * 1.25 * Math.cos(t), 86 + R * Math.sin(t)]); }); });
var patterns = G('ग्रामीण अधिवास के प्रमुख प्रतिरूप|Chief patterns of rural settlement', 680, 390, [
  way('M30 86H200'), hs([[45, 70], [70, 70], [95, 70], [120, 70], [145, 70], [170, 70], [57, 102], [82, 102], [107, 102], [132, 102], [157, 102]]), T(115, 164, 'रेखीय (सड़क)|Linear (road)', 'b'),
  hs(grid), r(278, 44, 108, 86, 'k', 2), T(332, 164, 'आयताकार|Rectangular', 'b'),
  way('M490 86H630M525 26L595 146M595 26L525 146'), hs(rad), T(560, 172, 'अरीय|Radial', 'b'),
  e(115, 270, 30, 22, 'fl lt c1'), T(115, 275, 'ताल|Tank', 's'), hs(ring(115, 270, 52, 14)), T(115, 352, 'वृत्ताकार|Circular', 'b'),
  p('M262 218L332 268L402 218M332 268V328', 'k', 'fill:none;stroke-width:5;stroke:var(--m1)'), hs([[332, 246], [316, 232], [348, 232], [300, 218], [332, 220], [364, 218]]), T(332, 352, 'त्रिभुजाकार (नदी संगम)|Triangular (river junction)', 'b'),
  p('M480 316Q560 290 645 312M480 284Q560 258 645 280M480 252Q560 226 645 248', 'k'), hs([[500, 300], [535, 290], [572, 288], [610, 294], [515, 264], [552, 257], [595, 258], [540, 226], [580, 226]]), T(562, 352, 'सीढ़ीदार (पर्वतीय ढाल)|Terraced (hill slope)', 'b')],
  'प्रतिरूप बाहरी आकृति बताता है। सघन या बिखरा होना ‘प्रकार’ है, प्रतिरूप नहीं।|Pattern tells the outer shape. Being compact or dispersed is ‘type’, not pattern.');

/* 13. नॉर्दम का S वक्र */
function nx(x){ return 300 - 215 / (1 + Math.exp(-(x - 330) / 52)); }
var northam = G('नॉर्दम का नगरीकरण वक्र|Northam’s curve of urbanisation', 640, 360, [
  axes(80, 300, 610, 30, 'समय|Time', 'नगरीय जनसंख्या %|Urban population %'), fn(nx, 90, 600, 'm1'), dash(272, 40, 272, 300), dash(400, 40, 400, 300), c(272, nx(272), 5, 'fl c2'), c(400, nx(400), 5, 'fl c2'),
  K.x(262, nx(272) - 8, '25%', 'r s'), K.x(392, nx(400) - 8, '70%', 'r s'),
  T(176, 190, 'आरंभिक|Initial', 'b'), T(176, 210, 'धीमी गति|Slow pace', 's'), T(336, 52, 'त्वरण|Acceleration', 'b'), T(505, 150, 'अंतिम|Terminal', 'b'), T(505, 170, 'गति मंद|Pace slackens', 's')],
  'भारत अभी त्वरण अवस्था के निचले भाग में है; पश्चिमी यूरोप और जापान अंतिम अवस्था में।|India is in the lower part of the acceleration stage; Western Europe and Japan are in the terminal stage.');

/* 14. कोटि-आकार */
var LG = Math.log(10); function rx(k){ return 100 + 400 * Math.log(k) / LG; } function ry(m){ return 300 - 200 * Math.log(m) / LG; }
var rank = G('कोटि-आकार नियम और प्रमुख नगर|Rank-size rule and the primate city', 660, 370, [
  axes(100, 300, 540, 26, 'कोटि (लघुगणकीय मापक)|Rank (logarithmic scale)', 'जनसंख्या (लघुगणकीय)|Population (logarithmic)'),
  line([1, 10].map(function(k){ return [rx(k), ry(12 / k)]; }), 'm1'), line([[1, 12], [2, 2.4], [3, 2], [5, 1.5], [10, 1.05]].map(function(q){ return [rx(q[0]), ry(q[1])]; }), 'm8', 1)]
  .concat([1, 2, 3, 4, 6].map(function(k){ return c(rx(k), ry(12 / k), 5, 'fl c1') + K.x(rx(k) + 9, ry(12 / k) - 7, String(12 / k), 'l s') + K.x(rx(k), 316, String(k), 's'); }))
  .concat([T(420, 170, 'कोटि-आकार (सीधी रेखा)|Rank-size (straight line)', 'l b s'), T(150, 268, 'प्रमुख नगर वाला तंत्र|Primate system', 'l b s')]),
  'नीली रेखा के अंक दस लाख में: दूसरा नगर पहले का आधा, तीसरा एक-तिहाई। लाल रेखा में पहले नगर के बाद तेज़ गिरावट प्रमुखता दिखाती है।|Figures on the blue line are in millions: the second city is half the first, the third one third. In the red line the steep fall after the first city shows primacy.');

/* 15. क्रिस्टालर: K = 3, 4, 7 */
function kfig(cx, big, rot, s, s2, dist, drot){ var R = 34, out = hex(cx, 120, R, 30, '', 1.3), i; for (i = 0; i < 6; i++){ var t = (60 * i) * Math.PI / 180, x = cx + R * Math.sqrt(3) * Math.cos(t), y = 120 + R * Math.sqrt(3) * Math.sin(t); out += hex(x, y, R, 30, '', 1.3) + c(x, y, 4, 'fl c1'); }
  return out + hex(cx, 120, R * Math.sqrt(big), rot, 'm8', 3) + c(cx, 120, 8, 'fl c8') + K.x(cx, 238, s, 'b') + T(cx, 260, s2, 's'); }
var central = G('क्रिस्टालर के तीन सिद्धांत|Christaller’s three principles', 700, 280, [kfig(120, 3, 0, 'K = 3', 'विपणन: 1 + 6 × ⅓|Marketing: 1 + 6 × ⅓'), kfig(350, 4, 30, 'K = 4', 'परिवहन: 1 + 6 × ½|Transport: 1 + 6 × ½'), kfig(580, 7, 30 + 19.1, 'K = 7', 'प्रशासन: 1 + 6|Administration: 1 + 6')],
  'लाल: बड़ा केंद्र और उसका बाज़ार क्षेत्र; नीले: छोटे केंद्र। K = 3 में छोटे केंद्र लाल षट्भुज के कोनों पर, K = 4 में भुजाओं के बीच और K = 7 में पूरी तरह भीतर हैं।|Red: the large centre and its market area; blue: small centres. In K = 3 the small centres are at the corners of the red hexagon, in K = 4 at the middle of its sides and in K = 7 wholly inside.');

/* 16. बोली-किराया */
var bid = G('बोली-किराया वक्र और नगर के वलय|Bid-rent curves and the rings of a city', 640, 380, [
  p('M80 300V50L172 171V300Z', 'fl lt ns c8'), p('M172 300V171L330 228V300Z', 'fl lt ns c4'), p('M330 300V228L560 286V300Z', 'fl lt ns c3'),
  axes(80, 300, 600, 26, 'केंद्र से दूरी|Distance from the centre', 'भूमि का किराया|Rent of land'),
  line([[80, 50], [230, 247]], 'm8'), line([[80, 138], [530, 300]], 'm4'), line([[80, 165], [572, 289]], 'm3'), dash(172, 171, 172, 300), dash(330, 228, 330, 300),
  T(126, 290, 'दुकान|Shops', 'b s'), T(250, 290, 'कार्यालय, उद्योग|Offices, industry', 'b s'), T(420, 290, 'आवास|Housing', 'b s'), T(146, 80, 'दुकान की बोली सबसे खड़ी|The bid of shops is steepest', 'l s'), T(400, 200, 'आवास की बोली सबसे सपाट|The bid of housing is flattest', 'l s')],
  'हर दूरी पर भूमि उसी को मिलती है जिसकी रेखा वहाँ सबसे ऊपर है; इसी से वलय बनते हैं।|At each distance land goes to the user whose line is highest there; this is how rings are formed.');

/* 17. तीन मॉडल */
var bur = [[88, 'c3', 5], [70, 'c6', 4], [52, 'c4', 3], [34, 'c5', 2], [16, 'c8', 1]].map(function(q){ return c(110, 120, q[0], 'fl ' + (q[2] === 1 ? '' : 'lt ') + q[1]) + K.x(110, 120 - q[0] + (q[2] === 1 ? 21 : 14), String(q[2]), 's b'); }).join('');
var hoy = sector(330, 120, 0, 88, 60, 130, 'fl lt c5') + sector(330, 120, 0, 88, 130, 160, 'fl lt c7') + sector(330, 120, 0, 88, 160, 220, 'fl lt c5') + sector(330, 120, 0, 88, 220, 330, 'fl lt c4') + sector(330, 120, 0, 88, 330, 365, 'fl lt c3') + sector(330, 120, 0, 88, 5, 60, 'fl lt c4') + c(330, 120, 16, 'fl c8') +
  K.x(330, 125, '1', 's b') + K.x(385, 134, '3', 's b') + K.x(366, 180, '2', 's b') + K.x(318, 186, '3', 's b') + K.x(274, 118, '4', 's b') + K.x(318, 54, '5', 's b') + K.x(362, 76, '4', 's b');
var har = p('M466 60Q540 14 620 44Q672 90 646 170Q590 226 500 204Q440 150 466 60Z', 'fl lt c4') + p('M466 60Q540 14 560 40L548 92L456 110Z', 'fl lt c5') + p('M560 34Q650 40 656 110L586 104Z', 'fl lt c3') + r(520, 96, 42, 34, 'fl c8', 4) + p('M462 120L516 134L520 200L496 202Q456 170 462 120Z', 'fl lt c7') + r(598, 140, 30, 24, 'fl c1', 4) + r(560, 178, 34, 20, 'fl lt c7', 4) +
  K.x(541, 118, '1', 's b') + K.x(508, 72, '3', 's b') + K.x(622, 78, '5', 's b') + K.x(490, 160, '2', 's b') + K.x(572, 154, '4', 's b') + K.x(613, 157, '6', 's b') + K.x(577, 193, '7', 's b');
var models = G('नगरीय भूमि उपयोग के तीन मॉडल|Three models of urban land use', 700, 390, [bur, hoy, har, T(110, 236, 'संकेंद्रीय वलय|Concentric zones', 'b'), T(110, 256, 'बर्गेस, 1925|Burgess, 1925', 's'), T(330, 236, 'त्रिज्य खंड|Sectors', 'b'), T(330, 256, 'होयट, 1939|Hoyt, 1939', 's'), T(560, 236, 'बहु-नाभिक|Multiple nuclei', 'b'), T(560, 256, 'हैरिस और उलमैन, 1945|Harris and Ullman, 1945', 's'),
  T(20, 290, 'बर्गेस: 1 CBD, 2 संक्रमण क्षेत्र, 3 श्रमिक आवास, 4 अच्छे आवास, 5 दैनिक यात्री क्षेत्र|Burgess: 1 CBD, 2 transition, 3 workers’ homes, 4 better homes, 5 commuters', 'l s'),
  T(20, 318, 'होयट: 1 CBD, 2 उद्योग, 3 निम्न आय, 4 मध्यम आय, 5 उच्च आय|Hoyt: 1 CBD, 2 industry, 3 low income, 4 middle income, 5 high income', 'l s'),
  T(20, 346, 'हैरिस-उलमैन: 1 CBD, 2 थोक व हल्का उद्योग, 3 निम्न, 4 मध्यम, 5 उच्च आय, 6 बाहरी व्यापार केंद्र, 7 भारी उद्योग|Harris-Ullman: 1 CBD, 2 wholesale, light industry, 3 low, 4 middle, 5 high income,', 'l s'), T(20, 370, ' |6 outlying business centre, 7 heavy industry', 'l s')],
  'पहला मॉडल समय के साथ फैलाव, दूसरा मार्गों की दिशा और तीसरा कई केंद्रों का महत्व दिखाता है। चित्र सरल किए गए हैं।|The first stresses growth outward, the second the direction of routes and the third the part of several centres. The drawings are simplified.');

/* 19. नगर से गाँव तक */
function belt(x, w, cl, s1, s2){ return r(x, 200, w, 34, cl) + T(x + w / 2, 256, s1, 'b s') + T(x + w / 2, 276, s2, 's'); }
var fringe = G('नगर से गाँव तक: बदलता रूप|From city to village: the changing form', 700, 300, [
  belt(20, 120, 'fl lt c8', 'नगर|City', 'सघन निर्माण|Dense building'), belt(140, 130, 'fl lt c5', 'उपनगर|Suburb', 'आवास|Housing'), belt(270, 170, 'fl lt c4', 'ग्राम-नगर उपांत|Rural-urban fringe', 'मिला-जुला उपयोग|Mixed use'), belt(440, 130, 'fl lt c3', 'गाँव|Village', 'खेती|Farming'), belt(570, 110, 'fl lt c1', 'अनुषंगी नगर|Satellite town', 'अपना रोज़गार|Its own jobs'),
  [[34, 120], [58, 150], [84, 104], [110, 80], [160, 44], [196, 36], [232, 40], [290, 26], [372, 60], [590, 76], [614, 104], [640, 70]].map(function(q){ return r(q[0], 200 - q[1], 20, q[1], 'fl c0'); }).join(''),
  [320, 340, 356, 410, 424, 456, 476, 496, 516, 536, 552].map(function(x){ return l(x, 200, x, 188) + e(x, 182, 7, 9, 'fl c3'); }).join(''), p('M30 24H650', 'ar'), T(340, 18, 'घनत्व और भूमि का मूल्य घटते हैं, अनुषंगी नगर पर फिर बढ़ते हैं|Density and land price fall, and rise again at the satellite town', 's')],
  'उपांत वह पट्टी है जहाँ खेत, कॉलोनी, गोदाम और ईंट-भट्ठे साथ मिलते हैं और नियम सबसे कमज़ोर होते हैं।|The fringe is the belt where fields, colonies, warehouses and brick kilns are found together and rules are weakest.');

/* 21. मर्डी: सामाजिक क्षेत्र की परतें */
function layer(y, inner){ return p('M200 ' + y + 'L470 ' + y + 'L410 ' + (y + 74) + 'L140 ' + (y + 74) + 'Z', 'fl lt c0') + inner; }
var murdie = G('सामाजिक क्षेत्र की परतें (मर्डी)|Layers of social area (Murdie)', 680, 420, [
  layer(20, l(305, 57, 250, 22) + l(305, 57, 400, 22) + l(305, 57, 444, 62) + l(305, 57, 230, 92) + l(305, 57, 160, 62) + e(305, 57, 16, 6, 'fl c8')), T(490, 50, 'आर्थिक स्थिति: खंड|Economic status: sectors', 'l b s'), T(490, 70, 'होयट जैसी|As in Hoyt', 'l s'),
  layer(114, e(305, 151, 100, 28, 'fl lt c4') + e(305, 151, 62, 18, 'fl lt c5') + e(305, 151, 16, 6, 'fl c8')), T(490, 144, 'परिवार की स्थिति: वलय|Family status: zones', 'l b s'), T(490, 164, 'बर्गेस जैसी|As in Burgess', 'l s'),
  layer(208, e(236, 240, 24, 11, 'fl c7') + e(350, 262, 30, 10, 'fl c7') + e(392, 228, 20, 8, 'fl c7') + e(305, 245, 16, 6, 'fl c8')), T(490, 238, 'जातीय स्थिति: गुच्छे|Ethnic status: clusters', 'l b s'), T(490, 258, 'बहु-नाभिक जैसी|As in multiple nuclei', 'l s'),
  a(305, 288, 305, 316), layer(320, e(305, 357, 100, 28, 'fl lt c4') + e(305, 357, 62, 18, 'fl lt c5') + l(305, 357, 250, 322) + l(305, 357, 400, 322) + l(305, 357, 444, 362) + l(305, 357, 230, 392) + l(305, 357, 160, 362) + e(236, 352, 20, 9, 'fl c7') + e(350, 374, 26, 8, 'fl c7') + e(305, 357, 16, 6, 'fl c8')), T(490, 350, 'वास्तविक नगर का मोज़ेक|The mosaic of the real city', 'l b s')],
  'तीनों परतें एक के ऊपर एक रखने पर नगर का सामाजिक मोज़ेक बनता है; इसलिए पुराने मॉडल एक-दूसरे के पूरक हैं।|When the three layers are laid one on another the social mosaic of the city appears; the older models therefore complete each other.');

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[4] = [];
F[1] = [lorenz]; F[2] = [growth]; F[3] = [dtm]; F[4] = [malthus]; F[6] = [lee]; F[7] = [pyramids]; F[9] = [patterns]; F[12] = [northam]; F[13] = [rank];
F[14] = [central]; F[15] = [bid]; F[16] = [models]; F[18] = [fringe]; F[20] = [murdie];
})(window.BHUGOL = window.BHUGOL || {});
