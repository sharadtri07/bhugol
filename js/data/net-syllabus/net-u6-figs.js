/* NET इकाई 6 (आर्थिक क्रियाओं का भूगोल एवं प्रादेशिक विकास): चित्र। सब नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; क्रम net.js के items जैसा। net-u5-figs.js (औज़ार BHUGOL.FN) के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, N = B.FN, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, T = N.T, V = N.V, G = N.G, line = N.line, fn = N.fn, axes = N.axes, dash = N.dash;
function box(cx, y, w, h, cl, s1, s2){ return r(cx - w / 2, y, w, h, cl, 6) + T(cx, y + h / 2 + (s2 ? -4 : 5), s1, 'b') + (s2 ? T(cx, y + h / 2 + 15, s2, 's') : ''); }

/* 1. विकास के साथ रोज़गार */
var sectors = G('विकास के साथ बदलता रोज़गार|Employment changing with development', 640, 360, [
  axes(80, 300, 520, 30, 'विकास|Development', 'रोज़गार में हिस्सा %|Share of employment %'),
  fn(function(x){ var t = (x - 80) / 420; return 300 - (12 + 208 * Math.exp(-Math.pow(t / 0.42, 2))); }, 80, 500, 'm3'), fn(function(x){ var t = (x - 80) / 420; return 300 - (30 + 72 * Math.exp(-Math.pow((t - 0.55) / 0.24, 2))); }, 80, 500, 'm2'),
  fn(function(x){ var t = (x - 80) / 420; return 300 - (24 + 150 * (1 / (1 + Math.exp(-(t - 0.55) * 9)))); }, 80, 500, 'm1'), fn(function(x){ var t = (x - 80) / 420; return 300 - (3 + 52 * Math.pow(t, 4)); }, 80, 500, 'm7'),
  T(120, 66, 'प्राथमिक|Primary', 'l b s'), T(508, 130, 'तृतीयक|Tertiary', 'l b s'), T(508, 262, 'द्वितीयक, चतुर्थक|Secondary, quaternary', 'l b s'), T(312, 188, 'द्वितीयक|Secondary', 'b s')],
  'क्रम फ़िशर और कॉलिन क्लार्क के विचार पर। हर देश ठीक यही रास्ता नहीं लेता।|After the idea of Fisher and Colin Clark. Not every country takes exactly this road.');

/* 2. मैकेल्वी आरेख */
var mck = G('संसाधन और भंडार: मैकेल्वी आरेख|Resource and reserve: the McKelvey diagram', 640, 340, [
  r(130, 60, 220, 90, 'fl c3'), T(240, 100, 'भंडार|Reserve', 'b'), T(240, 122, 'ज्ञात और लाभ के साथ|Known and profitable', 's'), r(350, 60, 220, 90, 'fl lt c1'), T(460, 100, 'अनखोजा संसाधन|Undiscovered resource', 'b'), T(460, 122, 'मिल सकता है|May be found', 's'),
  r(130, 150, 220, 90, 'fl lt c4'), T(240, 190, 'सशर्त संसाधन|Conditional resource', 'b'), T(240, 212, 'ज्ञात, पर अभी महँगा|Known, but costly now', 's'), r(350, 150, 220, 90, 'fl lt c0'), T(460, 190, 'दूर की संभावना|Remote possibility', 'b'),
  a(570, 266, 130, 266), T(350, 288, 'भूगर्भीय निश्चितता बढ़ती है|Geological certainty increases', 's'), a(108, 240, 108, 60), V(90, 150, 'आर्थिक व्यवहार्यता बढ़ती है|Economic feasibility increases', 's'), T(350, 38, 'पूरा आयत = कुल संसाधन|Whole rectangle = total resource', 'b s')],
  'दाम या तकनीक बदलने पर सीमा खिसकती है: महँगे तेल का युग आते ही कल का ‘सशर्त’ आज का भंडार बन जाता है।|The limits shift with price and technology: when oil grows dear, yesterday’s conditional resource becomes today’s reserve.');

/* 4. हबर्ट वक्र */
function hub(x){ return 280 - 200 * Math.exp(-Math.pow((x - 320) / 105, 2)); }
var hubbert = G('हबर्ट का घंटी-आकार वक्र|Hubbert’s bell-shaped curve', 620, 340, [
  axes(80, 280, 580, 30, 'समय|Time', 'तेल का वार्षिक उत्पादन|Yearly output of oil'), fn(hub, 84, 560, 'm8'), fn(function(x){ return hub(415) - 90 * Math.sin((x - 415) / 145 * 1.2); }, 415, 560, 'm1', 1),
  dash(320, 80, 320, 280), T(320, 62, 'शिखर|Peak', 'b'), T(170, 150, 'खोज और बढ़त|Discovery and rise', 's'), T(484, 252, 'गिरावट|Decline', 's'), T(500, 116, 'नई तकनीक (शेल)|New technology (shale)', 'b s')],
  'लाल: हबर्ट का अनुमान; टूटी नीली रेखा: संयुक्त राज्य में शेल तकनीक से उत्पादन का फिर बढ़ना।|Red: Hubbert’s forecast; broken blue line: the later rise of output in the United States by shale technology.');

/* 5. भूमि क्षमता के आठ वर्ग */
var RO = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'], LC = ['c6', 'c3', 'c3', 'c4', 'c1', 'c2', 'c2', 'c8'];
var top = [262, 256, 246, 230, 236, 190, 130, 60, 26];
var capab = G('भूमि क्षमता के आठ वर्ग|The eight classes of land capability', 700, 360, [
  RO.map(function(s, i){ var x = 40 + i * 78; return p('M' + x + ' 280V' + top[i] + 'L' + (x + 78) + ' ' + top[i + 1] + 'V280Z', 'fl ' + (i % 2 ? 'lt ' : '') + LC[i]) + K.x(x + 39, 274, s, 'b'); }).join(''),
  l(40, 296, 352, 296), l(352, 296, 664, 296), l(40, 290, 40, 302), l(352, 290, 352, 302), l(664, 290, 664, 302), T(196, 318, 'जुताई के योग्य|Fit for ploughing', 'b'), T(508, 318, 'चरागाह, वन, वन्यजीव|Pasture, forest, wildlife', 'b'),
  T(150, 216, 'सब प्रकार की खेती|All kinds of farming', 's'), T(388, 196, 'गीली या पथरीली|Wet or stony', 's'), a(388, 202, 388, 226), T(480, 116, 'तीखा ढाल, कटाव|Steep slope, erosion', 's'), a(110, 344, 600, 344), T(350, 338, 'सीमाएँ बढ़ती हैं, विकल्प घटते हैं|Limits increase, choices shrink', 's')],
  'वर्ग V लगभग समतल है; उसकी समस्या कटाव नहीं, गीलापन या पत्थर है।|Class V is nearly level; its problem is not erosion but wetness or stones.');

/* 8. थ्यूनेन: वलय और लगान */
var RG = [[150, 'fl lt c0', '6'], [126, 'fl lt c4', '5'], [102, 'fl c4', '4'], [78, 'fl lt c2', '3'], [54, 'fl c6', '2'], [32, 'fl c3', '1']];
var thunen = G('वॉन थ्यूनेन: छह वलय और परिवर्तित रूप|Von Thünen: the six rings and the modified form', 700, 420, [
  RG.map(function(q){ return p('M200 ' + (180 - q[0]) + 'A' + q[0] + ' ' + q[0] + ' 0 0 0 200 ' + (180 + q[0]) + 'Z', q[1]); }).join(''),
  RG.map(function(q){ return p('M200 ' + (180 - q[0]) + 'Q' + (200 + q[0] * 1.2) + ' ' + (180 - q[0] * .95) + ' ' + (200 + q[0] * 1.55) + ' 180Q' + (200 + q[0] * 1.2) + ' ' + (180 + q[0] * .95) + ' 200 ' + (180 + q[0]) + 'Z', q[1]); }).join(''),
  p('M200 180Q300 170 446 180', 'k', 'fill:none;stroke-width:6;stroke:var(--m1)'), c(200, 180, 12, 'fl c8'), c(330, 100, 20, 'fl lt c3'), c(330, 100, 6, 'fl c8'), l(200, 30, 200, 330),
  RG.map(function(q){ return K.x(200 - q[0] + 11, 185, q[2], 's b'); }).join(''), T(110, 356, 'मूल रूप|Original form', 'b'), T(330, 356, 'नदी और छोटा नगर|With river and small town', 'b'),
  ['1 सब्ज़ी, फल, दूध|1 Vegetables, fruit, milk', '2 ईंधन की लकड़ी|2 Fuel wood', '3 गहन फ़सल चक्र|3 Intensive rotation', '4 अन्न, चरागाह, कुछ परती|4 Grain, pasture, some fallow', '5 तीन-खेत प्रणाली|5 Three-field system', '6 पशुपालन|6 Livestock'].map(function(s, i){ return r(480, 66 + i * 38, 22, 18, RG[5 - i][1]) + T(510, 80 + i * 38, s, 'l s'); }).join('')],
  'बाएँ आधे भाग में शर्तें पूरी हैं, इसलिए वलय गोल हैं। दाएँ में नदी की सस्ती ढुलाई वलयों को खींचती है और दूसरा नगर अपना छोटा वलय बनाता है।|On the left all assumptions hold, so the rings are round. On the right cheap river transport stretches them and the second town makes a small ring of its own.');
var rent = G('स्थिति-लगान की रेखा|The line of location rent', 600, 330, [
  axes(90, 270, 540, 30, 'बाज़ार से दूरी (किमी)|Distance from the market (km)', 'लगान प्रति हेक्टेयर|Rent per hectare'), line([[90, 70], [490, 270]], 'm1'), c(90, 70, 5, 'fl c1'), c(290, 170, 5, 'fl c1'), c(490, 270, 5, 'fl c1'), dash(90, 170, 290, 170), dash(290, 170, 290, 270),
  K.x(102, 64, '2,000', 'l b'), K.x(300, 162, '1,000', 'l b'), K.x(290, 288, '50', 's'), K.x(490, 288, '100', 's'), K.x(90, 288, '0', 's'), T(400, 90, 'L = Y (p − c) − Y f d', 'b')],
  'नोट्स की गणना का चित्र: Y = 10, p = 500, c = 300, f = 2। जहाँ रेखा शून्य छूती है वहीं उस फ़सल की सीमा है।|The calculation of the notes drawn: Y = 10, p = 500, c = 300, f = 2. The limit of the crop is where the line touches zero.');

/* 14. वेबर का त्रिभुज और स्मिथ की सीमाएँ */
var weber = G('वेबर का अवस्थिति त्रिभुज और आइसोडापेन|Weber’s locational triangle and isodapanes', 640, 340, [
  e(300, 180, 150, 100, 'k'), e(300, 180, 104, 70, 'fl lt c4'), e(300, 180, 58, 38, 'k'),
  p('M140 280L470 280L310 40Z', 'k', 'fill:none;stroke-width:2.6;stroke:var(--m1)'), dash(300, 180, 140, 280), dash(300, 180, 470, 280), dash(300, 180, 310, 40), c(300, 180, 8, 'fl c8'), c(140, 280, 8, 'fl c2'), c(470, 280, 8, 'fl c2'), r(301, 31, 18, 18, 'fl c1'),
  T(326, 40, 'बाज़ार (M)|Market (M)', 'l b'), T(140, 308, 'कच्चा माल R1|Raw material R1', 'b'), T(470, 308, 'कच्चा माल R2|Raw material R2', 'b'), T(314, 176, 'P', 'l b'),
  c(376, 176, 7, 'fl c3'), T(520, 160, 'सस्ता श्रम स्थान L|Cheap labour at L', 'b s'), a(456, 162, 386, 174), T(520, 90, 'क्रांतिक आइसोडापेन (रंगीन)|Critical isodapane (shaded)', 's'), a(470, 98, 384, 138)],
  'P पर कुल ढुलाई न्यूनतम है। L क्रांतिक आइसोडापेन के भीतर है, इसलिए श्रम की बचत अतिरिक्त ढुलाई से अधिक है और कारख़ाना L पर जा सकता है।|Total carriage is least at P. L lies inside the critical isodapane, so the saving in labour is more than the extra carriage and the factory may move to L.');
var smith = G('स्मिथ: लाभ की स्थानिक सीमाएँ|Smith: spatial margins to profitability', 620, 340, [
  p('M190 150Q330 330 470 150Z', 'fl lt ns c3'), axes(90, 280, 580, 30, 'स्थान|Space', 'लागत और आय|Cost and revenue'), p('M130 60Q330 420 530 60', 'k', 'fill:none;stroke-width:3;stroke:var(--m8)'), line([[110, 150], [560, 150]], 'm1'),
  dash(188, 150, 188, 280), dash(472, 150, 472, 280), dash(330, 150, 330, 280), T(188, 298, 'सीमा|Margin', 'b s'), T(472, 298, 'सीमा|Margin', 'b s'), T(330, 298, 'सबसे अधिक लाभ|Greatest profit', 'b s'), T(330, 186, 'लाभ का क्षेत्र|Area of profit', 'b'), T(564, 146, 'आय|Revenue', 'l b s'), T(538, 66, 'लागत|Cost', 'l b s'), T(140, 230, 'हानि|Loss', 's'), T(522, 230, 'हानि|Loss', 's')],
  'उद्यमी को सबसे अच्छा बिंदु न भी मिले, तो भी दोनों सीमाओं के बीच कहीं भी कारख़ाना चल सकता है।|Even if the entrepreneur does not find the best point, a factory can work anywhere between the two margins.');

/* 16. मुस्कान वक्र */
var smile = G('मूल्य शृंखला का मुस्कान वक्र|The smile curve of the value chain', 640, 330, [
  axes(80, 260, 600, 30, 'उत्पादन के चरण|Stages of production', 'जोड़ा गया मूल्य|Value added'), p('M110 62Q330 400 560 62', 'k', 'fill:none;stroke-width:3.4;stroke:var(--m1)'),
  c(110, 62, 6, 'fl c3'), c(208, 173, 6, 'fl c4'), c(333, 231, 6, 'fl c8'), c(462, 173, 6, 'fl c4'), c(560, 62, 6, 'fl c3'),
  T(124, 58, 'शोध, डिज़ाइन|Research, design', 'l b s'), T(220, 166, 'मुख्य पुर्ज़े|Key parts', 'l b s'), T(333, 214, 'जोड़ने का काम|Assembly', 'b s'), T(450, 166, 'वितरण|Distribution', 'r b s'), T(546, 58, 'ब्रांड, सेवा|Brand, services', 'r b s')],
  'गरीब देशों को प्रायः बीच का सबसे कम मूल्य वाला काम मिलता है; दोनों किनारों की ओर चढ़ना ही औद्योगिक उन्नयन है।|Poor countries mostly get the middle work of least value; climbing towards either end is industrial upgrading.');

/* 17. बटलर */
var butler = G('बटलर का पर्यटन जीवन-चक्र|Butler’s life cycle of a tourist area', 680, 360, [
  r(80, 66, 540, 34, 'fl lt ns c8'), T(180, 88, 'वहन क्षमता की सीमा|Limits of carrying capacity', 's'), axes(80, 300, 640, 30, 'समय|Time', 'पर्यटकों की संख्या|Number of tourists'),
  p('M80 292C180 288 220 270 270 210C320 140 350 100 420 92L490 88', 'k', 'fill:none;stroke-width:3.4;stroke:var(--m1)'), p('M490 88C530 84 560 60 610 42', 'k', 'fill:none;stroke-width:3;stroke:var(--m3)'), p('M490 88C530 94 560 140 610 200', 'k', 'fill:none;stroke-width:3;stroke:var(--m8)'),
  T(120, 278, 'अन्वेषण|Exploration', 's b'), T(204, 252, 'भागीदारी|Involvement', 'r s b'), T(296, 196, 'विकास|Development', 'l s b'), T(366, 126, 'सुदृढ़ीकरण|Consolidation', 'l s b'), T(470, 58, 'ठहराव|Stagnation', 's b'), T(604, 32, 'पुनर्जीवन|Rejuvenation', 'r s b'), T(560, 210, 'ह्रास|Decline', 's b')],
  'ठहराव के बाद का रास्ता प्रबंधन तय करता है: नया रूप और सीमा का पालन, या भीड़ और गिरावट।|Management decides the road after stagnation: a new form and respect for limits, or crowding and decline.');

/* 19. उलमैन के तीन आधार */
var ullman = G('उलमैन: स्थानिक अंतःक्रिया के तीन आधार|Ullman: three bases of spatial interaction', 680, 400, [
  T(20, 34, '1. परिपूरकता|1. Complementarity', 'l b'), c(180, 76, 26, 'fl c3'), T(180, 81, 'अधिक|Surplus', 's'), c(500, 76, 26, 'fl lt c8'), T(500, 81, 'कमी|Shortage', 's'), p('M212 76H466', 'ar', 'stroke:var(--m3);stroke-width:3.4'), T(340, 60, 'प्रवाह होगा|Flow takes place', 's'),
  T(20, 156, '2. मध्यवर्ती अवसर|2. Intervening opportunity', 'l b'), c(180, 200, 26, 'fl c3'), K.x(180, 205, 'A', 'b'), c(390, 200, 22, 'fl c3'), K.x(390, 205, 'C', 'b'), c(500, 200, 26, 'fl lt c8'), K.x(500, 205, 'B', 'b'), p('M212 214Q340 262 478 220', 'ar', 'stroke-width:1.4'), p('M416 200H468', 'ar', 'stroke:var(--m3);stroke-width:3.4'), T(536, 205, 'पास का C मिला,|A nearer C is found,', 'l s') + T(536, 223, 'A से प्रवाह घटा|flow from A falls', 'l s'),
  T(20, 288, '3. स्थानांतरणीयता|3. Transferability', 'l b'), T(170, 324, 'हीरा|Diamond', 'r b s'), a(184, 319, 590, 319), T(170, 350, 'गेहूँ|Wheat', 'r b s'), a(184, 345, 440, 345), T(170, 376, 'ईंट|Brick', 'r b s'), a(184, 371, 250, 371), T(610, 376, 'दूरी →|Distance →', 'r s')],
  'तीनों शर्तें साथ पूरी हों तभी बड़ा प्रवाह बनता है।|A large flow arises only when all three conditions are met together.');

/* 20. परिवहन जाल */
function net(cx, v, ed, s1, s2, s3){ return ed.map(function(q){ return l(cx + v[q[0]][0], v[q[0]][1], cx + v[q[1]][0], v[q[1]][1]); }).join('') + v.map(function(z, i){ return c(cx + z[0], z[1], 12, 'fl c1') + K.x(cx + z[0], z[1] + 5, 'ABCDE'.charAt(i), 'b s'); }).join('') + T(cx, 214, s1, 'b') + T(cx, 236, s2, 's') + K.x(cx, 258, s3, 's'); }
var vv = [[0, 40], [-80, 92], [80, 92], [-52, 172], [52, 172]];
var graph = G('एक ही पाँच नगर, तीन अलग जाल|The same five towns, three different networks', 700, 290, [
  net(120, vv, [[0, 1], [0, 2], [1, 3], [2, 4]], 'वृक्ष: e = 4|Tree: e = 4', 'कोई परिपथ नहीं|No circuit', 'β = 0.8   α = 0   γ = 0.44'), net(350, vv, [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [1, 2]], 'उदाहरण: e = 6|Example: e = 6', 'दो परिपथ|Two circuits', 'β = 1.2   α = 0.4   γ = 0.67'),
  net(580, vv, [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [1, 2], [1, 4]], 'और जुड़ा: e = 7|More joined: e = 7', 'तीन परिपथ|Three circuits', 'β = 1.4   α = 0.6   γ = 0.78')],
  'बीच का जाल नोट्स की गणना वाला है। हर नई सड़क वैकल्पिक मार्ग बढ़ाती है और तीनों सूचकांक ऊपर जाते हैं।|The middle network is that of the calculation in the notes. Every new road adds an alternative route and all three indices rise.');

/* 21. विच्छेद बिंदु */
var breaking = G('विच्छेद बिंदु और दूरी-क्षय|Breaking point and distance decay', 660, 330, [
  fn(function(x){ return 230 - 170 * Math.exp(-(x - 100) / 190); }, 100, 560, 'm1'), fn(function(x){ return 230 - 62 * Math.exp(-(560 - x) / 143); }, 300, 560, 'm8'), l(60, 230, 610, 230), c(100, 230, 20, 'fl c1'), K.x(100, 235, 'A', 'b'), c(560, 230, 11, 'fl c8'), K.x(560, 234, 'B', 'b s'),
  dash(445, 100, 445, 262), T(445, 90, 'विच्छेद बिंदु|Breaking point', 'b'), T(100, 272, 'बड़ा नगर|Large city', 'b s'), T(566, 272, 'छोटा नगर|Small town', 'b s'), T(270, 254, 'A के ग्राहक|Customers of A', 's'), T(500, 254, 'B के|Of B', 's'), T(250, 90, 'A का आकर्षण|Pull of A', 'l b s'), T(350, 310, 'B से दूरी = कुल दूरी ÷ (1 + √(A ÷ B))|Distance from B = total distance ÷ (1 + √(A ÷ B))', 'b s')],
  'विच्छेद बिंदु छोटे नगर के पास होता है, क्योंकि बड़े नगर का आकर्षण दूर तक जाता है।|The breaking point lies near the smaller town, because the pull of the larger one reaches farther.');

/* 24. एकीकरण की सीढ़ी */
var ST = [['वरीयता समझौता|Preferential agreement', 'कम शुल्क|Lower duty'], ['मुक्त व्यापार क्षेत्र|Free trade area', 'आपस में शुल्क नहीं|No duty among members'], ['सीमा शुल्क संघ|Customs union', '+ बाहर साझी दर|+ common outer rate'], ['साझा बाज़ार|Common market', '+ श्रम, पूँजी मुक्त|+ free labour, capital'], ['आर्थिक संघ|Economic union', '+ साझी नीति, मुद्रा|+ common policy, money']];
var steps = G('आर्थिक एकीकरण की सीढ़ी|The ladder of economic integration', 740, 320, [
  ST.map(function(q, i){ var x = 14 + i * 142, y = 220 - i * 46; return r(x, y, 142, 280 - y, 'fl lt c' + (i + 1)) + T(x + 71, y + 22, q[0], 'b s') + T(x + 71, y + 42, q[1], 's'); }).join(''), a(60, 190, 480, 34), T(210, 70, 'एकीकरण गहरा, संप्रभुता साझी|Deeper integration, shared sovereignty', 's')],
  'हर सीढ़ी में नीचे वाली की बातें शामिल हैं और एक नई जुड़ती है (बलासा, 1961 के विचार पर)।|Each step includes what is below it and adds something new (after Balassa, 1961).');

/* 26. औपचारिक और कार्यात्मक */
var dots = [], i, j; for (i = 0; i < 7; i++) for (j = 0; j < 5; j++) dots.push(e(66 + i * 34 + (j % 2) * 10, 66 + j * 30, 6, 8, 'fl c4'));
var sat = [[420, 70], [500, 44], [606, 66], [630, 140], [588, 200], [490, 206], [414, 150]];
var regions = G('औपचारिक और कार्यात्मक प्रदेश|Formal and functional regions', 700, 290, [
  p('M40 50Q160 24 300 50Q322 130 290 206Q160 226 46 204Q24 130 40 50Z', 'fl lt c4'), dots.join(''), T(168, 250, 'औपचारिक: सब जगह एक जैसा|Formal: alike everywhere', 'b'), T(168, 270, 'जैसे गेहूँ क्षेत्र|Such as a wheat belt', 's'),
  p('M390 50Q520 10 650 50Q680 130 630 214Q520 240 400 200Q370 120 390 50Z', 'fl lt c1'), sat.map(function(q){ return p('M' + q[0] + ' ' + q[1] + 'L' + (520 + (q[0] - 520) * .22).toFixed(1) + ' ' + (126 + (q[1] - 126) * .3).toFixed(1), 'ar') + c(q[0], q[1], 7, 'fl c1'); }).join(''), c(520, 126, 17, 'fl c8'), T(520, 250, 'कार्यात्मक: केंद्र से जुड़ा|Functional: joined to a centre', 'b'), T(520, 270, 'जैसे नगर का यात्री क्षेत्र|Such as the commuter area of a city', 's')],
  'बाईं ओर एकता का कारण समानता है, दाईं ओर लेन-देन।|On the left the cause of unity is likeness, on the right exchange.');

/* 27. विलियमसन */
var wil = G('विलियमसन का उलटा U वक्र|Williamson’s inverted-U curve', 600, 320, [
  axes(80, 260, 560, 30, 'राष्ट्रीय आय का स्तर|Level of national income', 'प्रादेशिक असमानता|Regional inequality'), fn(function(x){ return 246 - 176 * Math.exp(-Math.pow((x - 300) / 115, 2)); }, 90, 530, 'm1'), dash(300, 70, 300, 260),
  T(150, 130, 'क्रोड में जमाव|Gathering in the core', 'b s'), T(300, 58, 'अधिकतम अंतर|Greatest gap', 'b s'), T(462, 130, 'लाभ का फैलाव|Spread of gains', 'b s')],
  'यह प्रवृत्ति है, नियम नहीं: नीति कमज़ोर हो तो अंतर ऊँचे स्तर पर अटक सकता है।|This is a tendency, not a law: where policy is weak the gap may stay high.');

/* 28. फ्रीडमैन की चार अवस्थाएँ */
function pan(x, s1, s2, inner){ return r(x, 30, 158, 150, 'bx', 6) + inner + T(x + 79, 204, s1, 'b') + T(x + 79, 224, s2, 's'); }
var fried = G('फ्रीडमैन: स्थानिक संगठन की चार अवस्थाएँ|Friedmann: four stages of spatial organisation', 700, 250, [
  pan(12, '1. पूर्व-औद्योगिक|1. Pre-industrial', 'स्वतंत्र केंद्र|Independent centres', [[46, 66], [120, 60], [70, 130], [130, 140]].map(function(q){ return c(q[0], q[1], 8, 'fl c1') + c(q[0], q[1], 22, 't'); }).join('')),
  pan(184, '2. आरंभिक उद्योग|2. Early industry', 'एक प्रबल क्रोड|One strong core', c(263, 105, 30, 'fl c8') + a(206, 52, 238, 82) + a(320, 52, 288, 82) + a(206, 162, 238, 128) + a(320, 162, 288, 128)),
  pan(356, '3. संक्रमण|3. Transition', 'उप-केंद्र उभरे|Sub-centres rise', c(435, 105, 24, 'fl c8') + [[382, 62], [488, 62], [386, 152], [488, 150]].map(function(q){ return l(q[0], q[1], 435 + (q[0] - 435) * .45, 105 + (q[1] - 105) * .5) + c(q[0], q[1], 11, 'fl c4'); }).join('')),
  pan(528, '4. उत्तर-औद्योगिक|4. Post-industrial', 'नगरों का तंत्र|System of cities', [[560, 66, 654, 60], [560, 66, 570, 148], [654, 60, 652, 146], [570, 148, 652, 146], [608, 104, 560, 66], [608, 104, 654, 60], [608, 104, 570, 148], [608, 104, 652, 146]].map(function(q){ return l(q[0], q[1], q[2], q[3]); }).join('') + c(608, 104, 16, 'fl c8') + [[560, 66], [654, 60], [570, 148], [652, 146]].map(function(q){ return c(q[0], q[1], 12, 'fl c3'); }).join(''))],
  'दूसरी अवस्था के तीर मिर्डल का पश्चधावन दिखाते हैं; तीसरी-चौथी में प्रसरण का असर बढ़ता है।|The arrows of the second stage show Myrdal’s backwash; in the third and fourth the spread effect grows.');

/* 29. निर्भरता की शृंखला */
var CH = [['विश्व महानगर|World metropolis', 'c8'], ['राष्ट्रीय राजधानी|National capital', 'c2'], ['प्रादेशिक नगर|Regional city', 'c4'], ['क़स्बा|Small town', 'c3'], ['गाँव|Village', 'c1']];
var chain = G('फ्रैंक: अधिशेष की शृंखला|Frank: the chain of surplus', 620, 360, [
  CH.map(function(q, i){ var w = 250 - i * 26; return box(270, 20 + i * 66, w, 40, 'fl ' + (i ? 'lt ' : '') + q[1], q[0]) + (i < 4 ? a(250, 84 + i * 66, 250, 62 + i * 66) + a(290, 62 + i * 66, 290, 84 + i * 66) : ''); }).join(''),
  p('M440 300V44', 'ar', 'stroke:var(--m8);stroke-width:4'), T(454, 160, 'ऊपर: अधिशेष, कच्चा माल|Up: surplus, raw material', 'l b s'), p('M90 44V300', 'ar', 'stroke:var(--m1);stroke-width:2'), V(74, 172, 'नीचे: तैयार माल, नियंत्रण|Down: manufactures, control', 'b s')],
  'हर स्तर अपने ऊपर वाले का उपग्रह और नीचे वाले का महानगर है।|Each level is a satellite of the one above and a metropolis for the one below.');

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[5] = [];
F[0] = [sectors]; F[1] = [mck]; F[3] = [hubbert]; F[4] = [capab]; F[7] = [thunen, rent]; F[13] = [weber, smith]; F[15] = [smile]; F[16] = [butler]; F[18] = [ullman];
F[19] = [graph]; F[20] = [breaking]; F[23] = [steps]; F[25] = [regions]; F[26] = [wil]; F[27] = [fried]; F[28] = [chain];
})(window.BHUGOL = window.BHUGOL || {});
