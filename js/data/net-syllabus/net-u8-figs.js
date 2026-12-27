/* NET इकाई 8 (भौगोलिक चिंतन): चित्र। सब नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…]; net-u5-figs.js (औज़ार BHUGOL.FN) के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, N = B.FN, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, T = N.T, G = N.G, line = N.line, dash = N.dash;
function box(cx, y, w, h, cl, s1, s2){ return r(cx - w / 2, y, w, h, cl, 6) + T(cx, y + h / 2 + (s2 ? -4 : 5), s1, 'b') + (s2 ? T(cx, y + h / 2 + 15, s2, 's') : ''); }

/* 1. इरैटोस्थनीज़ की नाप */
var erat = G('इरैटोस्थनीज़ ने पृथ्वी कैसे नापी|How Eratosthenes measured the earth', 660, 350, [
  p('M30 330A200 200 0 0 1 430 330Z', 'fl lt ns c3'), p('M30 330A200 200 0 0 1 430 330', 'k'), a(230, 24, 230, 126), a(331, 24, 331, 108), a(130, 24, 130, 150), T(182, 18, 'सूर्य की समानांतर किरणें|Parallel rays of the sun', 's'),
  line([[230, 130], [230, 330]], 'm4', 1, 2), line([[314, 149], [230, 330]], 'm4', 1, 2), line([[314, 149], [331, 112]], 'm8', 0, 5), line([[331, 112], [331, 158]], 'm1', 1, 2), T(248, 268, '7.2°', 'l b'),
  T(222, 158, 'साइनी|Syene', 'r b s'), T(222, 182, 'सूर्य सिर पर|Sun overhead', 'r s'), T(346, 132, 'एलेक्ज़ेंड्रिया का खंभा|The pillar of Alexandria', 'l b s'), T(346, 152, 'किरण से कोण 7.2°|7.2° from the ray', 'l s'), T(274, 172, '5,000', 'b s'),
  T(450, 220, '360 ÷ 7.2 = 50', 'l b'), T(450, 248, '50 × 5,000 = 2,50,000|50 × 5,000 = 250,000', 'l b'), T(450, 272, 'स्टेडिया = परिधि|stadia = circumference', 'l s')],
  'कोण समझाने के लिए बड़ा दिखाया गया है। दोनों नगरों को एक ही देशांतर पर माना गया था।|The angle is drawn large for clearness. The two towns were taken to be on one meridian.');

/* 2. विचार की वंशावली */
var tree = G('छह विचारक, एक बहस|Six thinkers, one debate', 680, 390, [
  box(340, 16, 240, 46, 'fl lt c4', 'वारेनियस 1650|Varenius 1650', 'सामान्य और विशेष|General and special'), box(340, 92, 240, 46, 'fl lt c5', 'कांट|Kant', 'स्थान के अनुसार ज्ञान|Knowledge by space'), box(170, 172, 230, 46, 'fl lt c3', 'हम्बोल्ट|Humboldt', 'क्रमबद्ध, नाप|Systematic, measuring'), box(510, 172, 230, 46, 'fl lt c2', 'रिटर|Ritter', 'प्रादेशिक, मनुष्य|Regional, man'),
  box(510, 252, 230, 46, 'fl c2', 'हार्टशोर्न 1939|Hartshorne 1939', 'अनोखा प्रदेश|Unique region'), box(170, 252, 230, 46, 'fl c3', 'शेफ़र 1953|Schaefer 1953', 'सामान्य नियम|General laws'),
  a(340, 62, 340, 90), a(290, 140, 200, 170), a(390, 140, 480, 170), a(510, 218, 510, 250), a(170, 218, 170, 250), p('M287 275H393', 'ar2'), T(340, 266, 'बहस|Debate', 'b s'), box(340, 334, 300, 40, 'fl lt c7', 'आज: दोनों साथ|Today: both together'), a(200, 300, 260, 332), a(480, 300, 420, 332)],
  'तीर विचार की समानता दिखाते हैं, गुरु-शिष्य संबंध नहीं।|Arrows show likeness of ideas, not the relation of teacher and pupil.');

/* 3. डार्विन के चार सूत्र */
var DR = [['समय के साथ परिवर्तन|Change through time', 'अपरदन चक्र: डेविस|Cycle of erosion: Davis', 'c3'], ['संबंध और संगठन|Relation, organisation', 'पारिस्थितिकी, जीव रूपी राज्य|Ecology, organic state', 'c5'], ['संघर्ष और चयन|Struggle, selection', 'पर्यावरणवाद, भू-राजनीति|Environmentalism, geopolitics', 'c1'], ['यादृच्छिक भिन्नता|Random variation', 'भूगोल में लगभग अनदेखी|Almost ignored in geography', 'c0']];
var darwin = G('डार्विन से भूगोल तक: चार सूत्र|From Darwin to geography: four threads', 680, 330, [
  c(80, 165, 58, 'fl c4'), T(80, 160, 'डार्विन|Darwin', 'b'), K.x(80, 182, '1859', 's'), DR.map(function(q, i){ var y = 24 + i * 74; return a(138, 165 + (i - 1.5) * 16, 170, y + 26) + box(270, y, 196, 50, 'fl lt ' + q[2], q[0]) + (i === 3 ? line([[370, y + 25], [412, y + 25]], '', 1, 2) : a(370, y + 25, 412, y + 25)) + box(545, y, 260, 50, 'fl lt ' + q[2], q[1]); }).join('')],
  'डेविड स्टॉडार्ट (1966) के विश्लेषण पर। टूटी रेखा: जो विचार पहुँचा ही नहीं।|After the analysis of David Stoddart (1966). Broken line: the idea that never arrived.');

/* 5. चार परंपराएँ */
var four = G('पैटिसन की चार परंपराएँ|Pattison’s four traditions', 620, 400, [
  e(230, 140, 150, 96, 'fl lt c3'), e(390, 140, 150, 96, 'fl lt c1'), e(230, 260, 150, 96, 'fl lt c2'), e(390, 260, 150, 96, 'fl lt c4'), c(310, 200, 42, 'fl c7'), T(310, 196, 'जोशीमठ|Joshimath', 'b s'), T(310, 214, 'धँसाव|sinking', 's'),
  T(176, 112, 'पृथ्वी विज्ञान|Earth science', 'b'), T(172, 134, 'ढाल, जल रिसाव|Slope, seepage', 's'), T(446, 112, 'मानव-भूमि|Man-land', 'b'), T(448, 134, 'निर्माण का दबाव|Pressure of building', 's'), T(174, 282, 'क्षेत्र अध्ययन|Area studies', 'b'), T(174, 304, 'नगर का इतिहास|History of the town', 's'), T(446, 282, 'स्थानिक|Spatial', 'b'), T(448, 304, 'दरारों का नक्शा|Map of the cracks', 's')],
  'एक ही समस्या पर चारों परंपराएँ अलग प्रश्न पूछती हैं और बीच में मिलती हैं।|On one problem the four traditions ask different questions and meet in the middle.');

/* 6. बेरी का आव्यूह */
var CO = ['कश्मीर|Kashmir', 'पंजाब|Punjab', 'बस्तर|Bastar', 'केरल|Kerala'], RO = ['जलवायु|Climate', 'फ़सल|Crops', 'जनसंख्या|Population', 'संस्कृति|Culture'];
var berry = G('भौगोलिक आव्यूह: एक तालिका, दो दिशाएँ|The geographic matrix: one table, two directions', 640, 340, [
  CO.map(function(q, j){ return T(205 + j * 92, 52, q, 'b s'); }).join(''), RO.map(function(q, i){ return T(148, 90 + i * 50, q, 'r b s') + CO.map(function(z, j){ return r(161 + j * 92, 64 + i * 50, 88, 46, 'fl ' + (i === 1 && j === 2 ? 'c7' : i === 1 ? 'lt c3' : j === 2 ? 'lt c1' : 'lt c0'), 3); }).join(''); }).join(''),
  a(530, 137, 556, 137), T(560, 133, 'क्रमबद्ध|Systematic', 'l b s'), T(560, 151, 'पंक्ति|row', 'l s'), a(389, 268, 389, 290), T(389, 308, 'प्रादेशिक: स्तंभ|Regional: column', 'b s')],
  'ब्रायन बेरी (1964) का विचार। जोड़ने पर तीसरी दिशा समय की होती है।|Brian Berry’s idea (1964). When added, the third direction is that of time.');

/* 7. कून का चक्र */
var KU = [['सामान्य विज्ञान|Normal science', 'c3'], ['विसंगति|Anomaly', 'c4'], ['संकट|Crisis', 'c6'], ['क्रांति|Revolution', 'c1'], ['नया प्रतिमान|New paradigm', 'c2']];
var kuhn = G('कून का चक्र|Kuhn’s cycle', 620, 380, [
  box(100, 20, 170, 40, 'fl lt c0', 'पूर्व-प्रतिमान|Pre-paradigm'), a(186, 40, 236, 40),
  KU.map(function(q, i){ var t = (-90 + i * 72) * Math.PI / 180; return box(330 + 190 * Math.cos(t), 162 + 142 * Math.sin(t), 172, 42, 'fl lt ' + q[1], q[0]); }).join(''),
  p('M418 44Q474 62 506 116', 'ar'), p('M514 162Q504 220 466 274', 'ar'), p('M354 298H308', 'ar'), p('M196 274Q158 220 148 162', 'ar'), p('M154 116Q186 78 240 56', 'ar'),
  T(330, 170, 'साझा चश्मा|Shared spectacles', 'b'), T(330, 192, 'प्रश्न, विधि, उत्तर|Question, method, answer', 's')],
  'भूगोल में पुराने प्रतिमान पूरी तरह हटते नहीं; कई साथ-साथ चलते हैं।|In geography old paradigms do not go away wholly; several run side by side.');

/* 8. एक बाज़ार, छह दृष्टियाँ */
var PV = [['प्रत्यक्षवाद|Positivism', 'कितने ग्राहक?|How many customers?', 'c3'], ['व्यवहारवाद|Behaviouralism', 'मन में छवि?|Image in the mind?', 'c4'], ['मानवतावाद|Humanism', 'गली का अर्थ?|What the lane means?', 'c7'], ['उत्तर-आधुनिकता|Postmodernism', 'किसकी कहानी?|Whose story?', 'c5'], ['नारीवाद|Feminism', 'रात में सुरक्षित?|Safe at night?', 'c1'], ['संरचनावाद|Structuralism', 'मुनाफ़ा किसका?|Whose profit?', 'c2']];
var six = G('एक बाज़ार, छह प्रश्न|One market, six questions', 660, 370, [
  c(330, 180, 52, 'fl lt c8'), T(330, 186, 'बाज़ार|Market', 'b'), PV.map(function(q, i){ var x = [120, 330, 540][i % 3], y = i < 3 ? 26 : 280, ax = [286, 330, 374][i % 3], ay = i < 3 ? (i % 3 === 1 ? 126 : 150) : (i % 3 === 1 ? 234 : 210); return box(x, y, 196, 58, 'fl lt ' + q[2], q[0], q[1]) + a(x + (x < 330 ? 50 : x > 330 ? -50 : 0), i < 3 ? 86 : 278, ax, ay); }).join('')],
  'कोई एक दृष्टि पूरी नहीं; प्रश्न के अनुसार चुनें या मिलाएँ।|No single view is complete; choose or combine by the question.');

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[7] = [];
F[0] = [erat]; F[1] = [tree]; F[2] = [darwin]; F[4] = [four]; F[5] = [berry]; F[6] = [kuhn]; F[7] = [six];
})(window.BHUGOL = window.BHUGOL || {});
