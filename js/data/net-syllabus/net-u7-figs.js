/* NET इकाई 7 (सांस्कृतिक, सामाजिक एवं राजनीतिक भूगोल): चित्र और मानचित्र। सब नए और मौलिक; सांकेतिक, मापक के अनुसार नहीं।
 * BHUGOL.NET_FIGS[इकाई][टॉपिक] = [चित्र…], BHUGOL.NET_MAPS[इकाई][टॉपिक] = भारत का मानचित्र; net-u5-figs.js (औज़ार BHUGOL.FN) के बाद लोड करें। */
(function(B){
'use strict';
var K = B.FK, N = B.FN, p = K.p, l = K.l, a = K.a, r = K.r, c = K.c, e = K.e, T = N.T, V = N.V, G = N.G, line = N.line, fn = N.fn, axes = N.axes, dash = N.dash;
function box(cx, y, w, h, cl, s1, s2){ return r(cx - w / 2, y, w, h, cl, 6) + T(cx, y + h / 2 + (s2 ? -4 : 5), s1, 'b') + (s2 ? T(cx, y + h / 2 + 15, s2, 's') : ''); }

/* 1. संस्कृति के तीन भाग */
var parts = G('संस्कृति के तीन भाग|Three parts of culture', 640, 340, [
  c(190, 170, 150, 'fl lt c3'), c(190, 170, 102, 'fl lt c1'), c(190, 170, 54, 'fl c7'),
  T(190, 48, 'वस्तुएँ|Objects', 'b s'), T(190, 98, 'संबंध|Relations', 'b s'), T(190, 175, 'विचार|Ideas', 'b'),
  l(340, 80, 380, 80), T(388, 76, 'आर्टीफ़ैक्ट: हल, घर, मोबाइल|Artifact: plough, house, mobile', 'l b s'), T(388, 96, 'सबसे तेज़ बदलता है|Changes fastest', 'l s'),
  l(292, 170, 380, 170), T(388, 166, 'सोशियोफ़ैक्ट: परिवार, पंचायत|Sociofact: family, panchayat', 'l b s'), T(388, 186, 'मध्यम गति|Medium speed', 'l s'),
  p('M228 208L300 260H380', 'k'), T(388, 256, 'मेंटीफ़ैक्ट: धर्म, भाषा|Mentifact: religion, language', 'l b s'), T(388, 276, 'सबसे धीरे बदलता है|Changes most slowly', 'l s')],
  'बाहर की परत जल्दी और भीतर की देर से बदलती है; दोनों के बीच का अंतर ही सांस्कृतिक विलंब है।|The outer layer changes early and the inner one late; the gap between them is cultural lag.');

/* 2. क्रोड, अधिक्षेत्र, परिक्षेत्र */
var core = G('सांस्कृतिक प्रदेश: क्रोड, अधिक्षेत्र, परिक्षेत्र|A culture region: core, domain, sphere', 620, 330, [
  p('M40 170Q50 40 220 34Q400 24 420 150Q440 290 250 300Q50 306 40 170Z', 'fl lt c4'), p('M100 172Q108 88 226 82Q344 78 348 164Q350 244 234 246Q100 250 100 172Z', 'fl lt c2'), c(222, 164, 42, 'fl c2'),
  T(222, 169, 'क्रोड|Core', 'b'), T(222, 110, 'अधिक्षेत्र|Domain', 'b s'), T(222, 62, 'परिक्षेत्र|Sphere', 'b s'),
  [[130, 150], [160, 200], [180, 130], [280, 150], [300, 190], [260, 220], [200, 222], [276, 116], [70, 130], [90, 240], [330, 270], [384, 120], [388, 210], [240, 278]].map(function(q){ return c(q[0], q[1], 4, 'fl c8'); }).join(''),
  T(446, 96, 'क्रोड: लक्षण सबसे घने|Core: traits densest', 'l s'), T(446, 146, 'अधिक्षेत्र: प्रमुख, कम घने|Domain: chief, less dense', 'l s'), T(446, 196, 'परिक्षेत्र: कुछ ही लक्षण|Sphere: only some traits', 'l s')],
  'बिंदु = सांस्कृतिक लक्षण। ब्रज में मथुरा-वृंदावन क्रोड है। विचार: डोनाल्ड माइनिग।|Dots = culture traits. In Braj the core is Mathura and Vrindavan. Idea: Donald Meinig.');

/* 4. स्टीवर्ड की विधि */
var steward = G('स्टीवर्ड की विधि: परिवेश से समाज तक|Steward’s method: from surroundings to society', 640, 250, [
  box(90, 80, 140, 60, 'fl lt c3', 'परिवेश|Surroundings', 'जल, मिट्टी, पशु|Water, soil, animals'), box(250, 80, 130, 60, 'fl lt c4', 'तकनीक|Technology', 'हल, नाव, सीढ़ी खेत|Plough, boat, terrace'), box(405, 80, 130, 60, 'fl lt c1', 'कार्य संगठन|Work group', 'कौन, कब, कितने|Who, when, how many'), box(560, 80, 130, 60, 'fl lt c7', 'समाज के अंग|Social parts', 'परिवार, सत्ता|Family, power'),
  a(160, 110, 183, 110), a(315, 110, 338, 110), a(470, 110, 493, 110), p('M560 142V196H90V144', 'ar'), T(325, 216, 'समाज भी परिवेश को बदलता है|Society too alters the surroundings', 'b s'), p('M182 68V52H473V68', 'k'), T(327, 42, 'सांस्कृतिक क्रोड: जीविका से सीधा जुड़ा भाग|Culture core: the part tied directly to livelihood', 'b s')],
  'संबंध दोतरफ़ा है; इसलिए यह निश्चयवाद नहीं है।|The relation runs both ways; so this is not determinism.');

/* 7. आय और संतोष */
var easter = G('आय और जीवन से संतोष|Income and satisfaction with life', 600, 330, [
  axes(90, 270, 540, 30, 'औसत आय|Average income', 'संतोष|Satisfaction'), fn(function(x){ return 250 - 170 * (1 - Math.exp(-(x - 90) / 90)); }, 94, 530, 'm3'), dash(290, 84, 290, 270),
  T(186, 226, 'आय बढ़ी, संतोष तेज़ी से बढ़ा|Income up, satisfaction rises fast', 'l b s'), T(312, 130, 'आय बढ़ी, संतोष लगभग स्थिर|Income up, satisfaction nearly steady', 'l b s'), T(312, 150, 'स्वास्थ्य, संबंध, सुरक्षा का महत्व|Health, relations, safety matter', 'l s')],
  'ईस्टरलिन के विचार का सरल रूप। इस पर बहस जारी है; कुछ अध्ययन धीमी बढ़त आगे भी पाते हैं।|A simple form of Easterlin’s idea. The debate goes on; some studies find a slow rise further on too.');

/* 8. बहिष्करण का चक्र */
var CY = [['कम शिक्षा|Little schooling', 'c1'], ['कमज़ोर रोज़गार|Weak job', 'c2'], ['दूर या अलग मोहल्ला|Distant quarter', 'c4'], ['सेवा और संपर्क कम|Few services and contacts', 'c5'], ['आवाज़ नहीं सुनी जाती|Voice not heard', 'c7']];
var excl = G('बहिष्करण का चक्र और उसे तोड़ना|The circle of exclusion and how to break it', 640, 400, [
  CY.map(function(q, i){ var t = (-90 + i * 72) * Math.PI / 180; return box(320 + 210 * Math.cos(t), 170 + 130 * Math.sin(t), 178, 40, 'fl lt ' + q[1], q[0]); }).join(''),
  p('M412 60Q470 74 502 122', 'ar'), p('M518 176Q506 226 472 262', 'ar'), p('M352 296H292', 'ar'), p('M168 262Q134 226 122 176', 'ar'), p('M138 122Q170 74 228 60', 'ar'),
  T(320, 150, 'तोड़ने के रास्ते|Ways to break it', 'b'), T(320, 176, 'छात्रवृत्ति, सुगम भवन, बस|Scholarship, access, bus', 's'), T(320, 198, 'कानून, प्रतिनिधित्व|Law, representation', 's'), T(320, 220, 'सोच में बदलाव|Change of attitude', 's')],
  'एक आयाम दूसरे को बढ़ाता है; इसलिए केवल एक उपाय पर्याप्त नहीं होता।|One dimension increases another; so a single measure is not enough.');

/* 10. ख़तरे से रोग तक */
var CH = [['स्रोत|Source', 'चिमनी|Chimney', 'c8', 'फ़िल्टर|Filter'], ['माध्यम|Medium', 'हवा, जल|Air, water', 'c5', 'जल शोधन|Clean water'], ['संपर्क|Exposure', 'साँस, पीना|Breathing, drinking', 'c4', 'मास्क|Mask'], ['मात्रा|Dose', 'कितना, कब तक|Amount, time', 'c2', 'कम समय|Less time'], ['प्रभाव|Effect', 'दमा, दस्त|Asthma, diarrhoea', 'c1', 'जल्दी उपचार|Early care']];
var hazard = G('ख़तरे से रोग तक: कड़ी कहाँ तोड़ें|From hazard to disease: where to break the chain', 680, 260, [
  CH.map(function(q, i){ var x = 72 + i * 134; return box(x, 50, 116, 62, 'fl lt ' + q[2], q[0], q[1]) + (i < 4 ? a(x + 58, 81, x + 75, 81) : '') + a(x, 176, x, 116) + box(x, 178, 112, 36, 'fl lt c3', q[3]); }).join(''), T(340, 240, 'हरे डिब्बे: हर कड़ी पर रोकथाम|Green boxes: prevention at each link', 'b s')],
  'जितनी पहले कड़ी टूटे, उतना सस्ता और अच्छा बचाव।|The earlier the link is broken, the cheaper and better the protection.');

/* 11. मानव पारिस्थितिकी का त्रिभुज */
var tri = G('रोग और मानव पारिस्थितिकी का त्रिभुज|Disease and the triangle of human ecology', 600, 350, [
  p('M300 60L500 290H100Z', 'fl lt ns c4'), line([[300, 60], [500, 290], [100, 290], [300, 60]], 'm8', 0, 2), c(300, 206, 46, 'fl c1'), T(300, 212, 'रोग|Disease', 'b'),
  T(300, 28, 'निवास|Habitat', 'b'), T(300, 47, 'ताप, जल, घर|Heat, water, house', 's'), T(100, 312, 'जनसंख्या|Population', 'b'), T(100, 332, 'आयु, प्रतिरक्षा|Age, immunity', 's'), T(500, 312, 'व्यवहार|Behaviour', 'b'), T(500, 332, 'मच्छरदानी, यात्रा|Nets, travel', 's'),
  a(300, 74, 300, 156), a(124, 280, 256, 224), a(476, 280, 344, 224)],
  'मेलिंडा मीड के विचार पर। एक ही मच्छर वाले दो गाँवों में व्यवहार बदलने से रोग की दर बदल जाती है।|After the idea of Melinda Meade. In two villages with the same mosquito the rate of disease changes with behaviour.');

/* 12. भूख का मौसम; NFHS */
var MO = 'ज|J,फ़|F,मा|M,अ|A,म|M,जू|J,जु|J,अ|A,सि|S,अ|O,न|N,दि|D'.split(',');
var season = G('भूख का मौसम: वर्ष भर का उतार-चढ़ाव|The hungry season: ups and downs of the year', 640, 330, [
  r(350, 40, 126, 230, 'fl lt c1'), a(70, 270, 600, 270), a(70, 270, 70, 36), V(48, 155, 'स्तर|Level', 's'), MO.map(function(q, i){ return T(90 + i * 42, 290, q, 's'); }).join(''),
  line([[90, 90], [132, 100], [174, 116], [216, 104], [258, 130], [300, 160], [342, 196], [384, 226], [426, 220], [468, 150], [510, 84], [552, 80]], 'm3'), line([[90, 220], [132, 214], [174, 204], [216, 196], [258, 186], [300, 150], [342, 104], [384, 76], [426, 88], [468, 150], [510, 204], [552, 218]], 'm1'),
  T(412, 58, 'भूख का मौसम|Hungry season', 'b s'), T(110, 74, 'घर में अनाज|Grain in the house', 'l b s'), T(94, 246, 'दुबलापन और दस्त|Wasting and diarrhoea', 'l b s')],
  'सांकेतिक। वर्षा वाले खेती क्षेत्र में जुलाई से सितंबर सबसे कठिन महीने हैं।|Schematic. In rain-fed farming areas July to September are the hardest months.');
var nf = G('भारत के बच्चे: NFHS-5 और NFHS-6|Children of India: NFHS-5 and NFHS-6', 600, 330, [
  a(80, 270, 560, 270), a(80, 270, 80, 36), V(50, 155, 'पाँच वर्ष से छोटे बच्चे, %|Children under five, %', 's'),
  [['ठिगने|Stunted', 35.5, 29.3], ['दुबले|Wasted', 19.3, 19], ['अल्पभार|Underweight', 32.1, 31.8]].map(function(q, i){ var x = 120 + i * 150; return r(x, 270 - q[1] * 6, 46, q[1] * 6, 'fl lt c8') + r(x + 50, 270 - q[2] * 6, 46, q[2] * 6, 'fl c3') + K.x(x + 23, 262 - q[1] * 6, q[1], 's') + K.x(x + 73, 262 - q[2] * 6, q[2], 'b s') + T(x + 48, 292, q[0], 'b s'); }).join(''),
  r(256, 60, 14, 14, 'fl lt c8'), T(276, 72, 'NFHS-5 (2019–21)', 'l s'), r(256, 84, 14, 14, 'fl c3'), T(276, 96, 'NFHS-6 (2023–24)', 'l s')],
  'ठिगनापन घटा, पर दुबलापन और अल्पभार लगभग वहीं हैं।|Stunting has fallen, but wasting and underweight are nearly where they were.');

/* 13. तीन स्तर */
var tier = G('स्वास्थ्य सेवा का त्रिस्तरीय ढाँचा|The three-tier structure of health care', 640, 340, [
  p('M200 40L252 120H148Z', 'fl c1'), p('M144 126H256L306 204H94Z', 'fl lt c4'), p('M90 210H310L364 294H36Z', 'fl lt c3'), T(200, 102, 'तृतीयक|Tertiary', 'b s'), T(200, 170, 'द्वितीयक|Secondary', 'b'), T(200, 258, 'प्राथमिक|Primary', 'b'),
  T(384, 76, 'मेडिकल कॉलेज, एम्स|Medical college, AIIMS', 'l b s'), T(384, 96, 'जटिल रोग|Complex illness', 'l s'), T(384, 156, 'ज़िला अस्पताल, सामुदायिक केंद्र|District hospital, community centre', 'l b s'), T(384, 176, '1,20,000 (पहाड़ 80,000)|120,000 (hills 80,000)', 'l s'), T(384, 236, 'प्राथमिक केंद्र: 30,000 (पहाड़ 20,000)|Primary centre: 30,000 (hills 20,000)', 'l b s'), T(384, 260, 'उपकेंद्र: 5,000 (पहाड़ 3,000)|Sub-centre: 5,000 (hills 3,000)', 'l b s'), a(18, 290, 18, 60), T(200, 320, 'रेफ़रल नीचे से ऊपर|Referral goes from below upwards', 's')],
  'नीचे का आधार जितना मज़बूत, ऊपर के अस्पताल पर भीड़ उतनी कम।|The stronger the base, the smaller the crowd in the hospital above.');

/* 15. सीमांत और सीमा; सीमाओं की लंबाई */
var front = G('सीमांत एक पट्टी, सीमा एक रेखा|A frontier is a belt, a boundary a line', 660, 280, [
  r(20, 50, 100, 170, 'fl lt c2'), r(120, 50, 90, 170, 'fl lt c0'), r(210, 50, 100, 170, 'fl lt c3'), T(70, 140, 'राज्य क|State A', 'b s'), T(260, 140, 'राज्य ख|State B', 'b s'), T(165, 130, 'सीमांत|Frontier', 'b s'), T(165, 150, 'जंगल, मरु|Forest, desert', 's'), a(104, 80, 140, 80), a(226, 80, 190, 80),
  r(350, 50, 145, 170, 'fl lt c2'), r(495, 50, 145, 170, 'fl lt c3'), line([[495, 50], [495, 220]], 'm1', 0, 4), T(420, 140, 'राज्य क|State A', 'b s'), T(570, 140, 'राज्य ख|State B', 'b s'), T(495, 40, 'सीमा|Boundary', 'b'), a(486, 186, 440, 186), a(504, 186, 550, 186),
  T(165, 250, 'पुराना: बाहर की ओर|Older: outward-looking', 's'), T(495, 250, 'आधुनिक: भीतर की ओर|Modern: inward-looking', 's')],
  'भेद: लादिस क्रिस्टॉफ़ (1959)।|The distinction: Ladis Kristof (1959).');
var LB = [['बांग्लादेश|Bangladesh', 4097], ['चीन|China', 3488], ['पाकिस्तान|Pakistan', 3323], ['नेपाल|Nepal', 1751], ['म्यांमार|Myanmar', 1643], ['भूटान|Bhutan', 699], ['अफ़ग़ानिस्तान|Afghanistan', 106]];
var lens = G('भारत की स्थल सीमा: किस पड़ोसी के साथ कितनी|India’s land border: how much with each neighbour', 620, 320, [
  LB.map(function(q, i){ var y = 24 + i * 38, w = q[1] / 10.5; return T(140, y + 18, q[0], 'r b s') + r(150, y, w, 26, 'fl c' + (i % 7 + 1), 3) + K.x(150 + w + 8, y + 18, q[1], 'l s'); }).join(''), T(340, 306, 'लगभग किलोमीटर; कुल लगभग 15,107|About kilometres; total about 15,107', 's')],
  'भारत सरकार के अंक। अफ़ग़ानिस्तान वाला भाग पाक-अधिकृत क्षेत्र में है।|Figures of the Government of India. The part with Afghanistan lies in the area occupied by Pakistan.');

/* विश्व की मोटी रेखा (सांकेतिक) */
var AF = [[-17,21],[-16,12],[-8,4.5],[5,5.5],[9,4],[9,-1],[13,-6],[12,-17],[18,-34],[26,-34],[33,-27],[35,-20],[40,-15],[40,-3],[51,11],[43,11.5],[37,21],[33,29.5],[32,31],[20,31],[10,37],[-6,36],[-10,30]];
var EU = [[-9,37],[-9,43],[-2,43.5],[-4,48],[4,52],[8,54],[9,57],[12,54],[20,54.5],[22,57],[29,60],[22,61],[25,65.5],[18,62],[16,57],[11,59],[5,60],[14,68],[28,71],[40,67],[44,67],[54,69],[68,69],[73,72],[82,73],[104,77],[114,73.5],[130,71],[142,73],[160,70],[179,69],[178,63],[163,58],[157,51],[155,58],[143,59],[136,54],[141,52],[135,43.5],[129,41],[129,35],[126,35],[125,39.5],[121,39],[118,39],[122,37],[120,34],[122,31],[120,26],[113,22],[108,21.5],[106,19],[109,13],[105,9],[101,13],[100,8],[104,1.5],[101,3],[98,9],[97,16],[94,16],[91,22.5],[87,21],[80,15],[80,12],[77.5,8],[75,13],[73,20],[70,21],[67,25],[57,26.5],[50,30],[48,30],[50,27],[52,24],[56,26],[60,22.5],[52,16],[44,12.7],[39,21],[35,28],[33.5,30],[35,32],[36,36.5],[30,36.5],[27,37],[27,40.5],[29,41],[41,41.5],[37,45],[39,47],[33,46],[30,46],[28,42],[26,40.8],[23,40],[23,37],[21,37],[19,42],[13,45.5],[18,40],[16,38],[10,44],[3,43],[0,39]];
var ISL = [[[-5,50],[1,51],[0,54],[-3,58],[-5,58],[-3,54]],[[131,31],[136,34],[141,36],[142,43],[145,44],[141,45],[140,40],[133,35]],[[95,5.5],[104,-2],[106,-6],[102,-4]],[[106,-6],[114,-7.5],[114,-8.5],[106,-7.5]],[[109,1],[117,7],[119,5],[116,-4],[110,-2.5]],[[131,-1],[141,-3],[150,-10],[141,-9]],[[44,-16],[49,-12],[50,-16],[47,-25],[44,-24]],[[80,9.5],[82,7],[80,6]],[[120,18],[122,14],[126,7],[122,10]]];
var AU = [[114,-22],[122,-18],[130,-12],[137,-12],[140,-17.5],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[135,-34],[130,-32],[116,-35]];
var AM = [[[-168,66],[-156,71],[-125,70],[-95,69],[-94,60],[-80,55],[-78,62],[-65,59],[-56,52],[-66,45],[-75,36],[-81,26],[-83,30],[-97,27],[-97,19],[-88,21],[-83,10],[-79,8.5],[-86,12],[-105,20],[-117,33],[-124,40],[-125,49],[-135,58],[-152,59],[-165,55]],[[-79,8],[-62,10.5],[-50,0],[-35,-7],[-40,-22],[-55,-35],[-66,-45],[-69,-54],[-75,-50],[-71,-20],[-81,-5]],[[-55,82],[-20,81],[-22,70],[-43,60],[-55,70]]];
var WORLD = [EU, AF, AU].concat(ISL, AM), EQ = [[0, 'विषुवत रेखा|Equator']];
function it(n, col, hi, en, at, o){ var q = {n:n, c:col, hi:hi, en:en, at:at ? [at] : []}, k; for (k in o || {}) q[k] = o[k]; return q; }

/* 16. हृदयस्थल और उपांतस्थल */
var heart = {t:'हृदयस्थल, भीतरी और बाहरी अर्धचंद्र|Heartland, inner and outer crescents', geo:{b:[-130, 179, -42, 80], land:WORLD, lat:EQ}, items:[
  it(3, 5, 'बाहरी या द्वीपीय अर्धचंद्र: अमेरिका, ब्रिटेन, दक्षिणी अफ्रीका, ऑस्ट्रेलिया, जापान', 'Outer or insular crescent: the Americas, Britain, southern Africa, Australia, Japan', [-100, 42], {areas:[[[-170,83],[-20,83],[-20,-56],[-170,-56]], [[-20,16],[52,16],[52,-40],[-20,-40]], [[105,-10],[155,-10],[155,-40],[105,-40]], [[129,30],[139,34],[146,46],[139,46],[131,36]], [[-7,49],[1.5,50.8],[1,59],[-7,59]]]}),
  it(2, 4, 'भीतरी अर्धचंद्र, लगभग स्पाइकमैन का उपांतस्थल: यूरोप का तट, पश्चिम एशिया, भारत, चीन', 'Inner crescent, nearly Spykman’s rimland: coast of Europe, West Asia, India, China', [78, 21], {areas:[[[-9.5,36],[-9.5,44],[-3,50],[4,72],[28,72],[28,50],[42,46],[46,40],[50,32],[62,30],[80,33],[100,40],[112,45],[128,54],[142,54],[128,33],[123,20],[110,5],[104,0],[75,6],[60,10],[43,12],[34,29],[20,35]]]}),
  it(1, 1, 'धुरी क्षेत्र या हृदयस्थल: यूरेशिया का भीतरी भाग', 'Pivot area or heartland: the interior of Eurasia', [75, 55], {areas:[[[30,68],[60,70],[80,75],[105,78],[135,73],[150,72],[128,54],[112,45],[100,40],[80,33],[62,30],[50,32],[46,40],[42,46],[30,50]]]}),
  it(4, 7, 'पूर्वी यूरोप: हृदयस्थल का द्वार', 'Eastern Europe: the gate of the heartland', [24, 50])],
  n:'मैकिंडर (1904, 1919) और स्पाइकमैन (1944) के विचारों का सरल रूप।|A simple form of the ideas of Mackinder (1904, 1919) and Spykman (1944).'};

/* 17. राज्य में दो बल */
var forces = G('राज्य को जोड़ने और तोड़ने वाले बल|Forces that join and break a state', 660, 320, [
  c(330, 160, 74, 'fl lt c4'), T(330, 156, 'राज्य|State', 'b'), T(330, 178, 'साझा विचार|Shared idea', 's'),
  [[70, 'साझी भाषा, इतिहास|Common language, history'], [160, 'अच्छा परिवहन|Good transport'], [250, 'न्यायपूर्ण बँटवारा|Fair sharing']].map(function(q){ return box(120, q[0] - 20, 200, 40, 'fl lt c3', q[1]) + a(222, q[0], 256 + (q[0] === 160 ? 0 : 14), 160 + (q[0] - 160) * 0.45); }).join(''),
  [[70, 'क्षेत्रीय असमानता|Regional inequality'], [160, 'बाहरी दख़ल|Outside meddling'], [250, 'दूरस्थ, कटा भाग|Remote, cut-off part']].map(function(q){ return box(540, q[0] - 20, 200, 40, 'fl lt c1', q[1]) + a(404 - (q[0] === 160 ? 0 : 14), 160 + (q[0] - 160) * 0.45, 438, q[0]); }).join(''),
  T(120, 30, 'अभिकेंद्री (जोड़ते हैं)|Centripetal (join)', 'b s'), T(540, 30, 'अपकेंद्री (तोड़ते हैं)|Centrifugal (break)', 'b s')],
  'रिचर्ड हार्टशोर्न का विचार। वही वस्तु दोनों ओर हो सकती है: भाषा कहीं जोड़ती है, कहीं बाँटती है।|Richard Hartshorne’s idea. The same thing may be on both sides: language joins in one place and divides in another.');

/* 18. शासन के तीन रूप */
function gov(x, title, sub, bc, uc, lk){ return T(x, 30, title, 'b') + box(x, 56, 110, 44, 'fl ' + bc, 'केंद्र|Centre') + [-66, 0, 66].map(function(d){ return r(x + d - 27, 186, 54, 40, 'fl ' + uc, 5) + T(x + d, 211, 'इकाई|Unit', 's') + lk(x, d); }).join('') + T(x, 256, sub, 's'); }
var fed = G('शक्ति कहाँ से आती है: तीन रूप|Where power comes from: three forms', 690, 290, [
  gov(115, 'एकात्मक|Unitary', 'केंद्र जितना दे|As much as the centre gives', 'c1', 'lt c1', function(x, d){ return a(x + d * 0.4, 102, x + d, 182); }),
  gov(345, 'संघीय|Federal', 'दोनों को संविधान से|Both from the constitution', 'c3', 'c3', function(x, d){ return p('M' + (x + d * 0.4) + ' 104L' + (x + d) + ' 182', 'ar2'); }), box(345, 126, 118, 30, 'fl lt c4', 'संविधान|Constitution'),
  gov(575, 'परिसंघ|Confederation', 'इकाइयाँ जितना दें|As much as the units give', 'lt c2', 'c2', function(x, d){ return a(x + d, 182, x + d * 0.4, 104); })],
  'गहरा रंग = अधिक शक्ति; तीर = शक्ति की दिशा।|Dark colour = more power; arrows = direction of power.');

/* 19. जेरीमैंडरिंग: 25 मतदाता, 5 क्षेत्र */
function cell(ox, oy, i, j, on){ return r(ox + j * 30, oy + i * 30, 28, 28, 'fl ' + (on ? 'c1' : 'c2'), 3); }
function gridv(ox, seg){ var q = '', i, j; for (i = 0; i < 5; i++) for (j = 0; j < 5; j++) q += cell(ox, 64, i, j, j < 3); return q + seg.map(function(s){ return line(s.map(function(z){ return [ox - 1 + z[0] * 30, 63 + z[1] * 30]; }), 'm8', 0, 3); }).join(''); }
var FR = [[0, 0], [5, 0], [5, 5], [0, 5], [0, 0]];
var gerry = G('वही मतदाता, अलग सीमाएँ, अलग परिणाम|Same voters, different limits, different results', 680, 300, [
  gridv(40, [FR, [[1, 0], [1, 5]], [[2, 0], [2, 5]], [[3, 0], [3, 5]], [[4, 0], [4, 5]]]), T(115, 44, '1. खड़ी सीमाएँ|1. Upright limits', 'b s'), T(115, 240, 'नीला 3, नारंगी 2|Blue 3, orange 2', 'b s'), T(115, 260, 'अनुपात के अनुसार|In proportion', 's'),
  gridv(265, [FR, [[0, 1], [5, 1]], [[0, 2], [5, 2]], [[0, 3], [5, 3]], [[0, 4], [5, 4]]]), T(340, 44, '2. आड़ी सीमाएँ|2. Level limits', 'b s'), T(340, 240, 'नीला 5, नारंगी 0|Blue 5, orange 0', 'b s'), T(340, 260, 'नारंगी मत बिखरे (क्रैकिंग)|Orange scattered (cracking)', 's'),
  gridv(490, [FR, [[1, 0], [1, 5]], [[2, 0], [2, 5]], [[2, 1], [3, 1], [3, 2], [5, 2]], [[2, 3], [4, 3], [4, 4], [5, 4]]]), T(565, 44, '3. टेढ़ी सीमाएँ|3. Crooked limits', 'b s'), T(565, 240, 'नीला 2, नारंगी 3|Blue 2, orange 3', 'b s'), T(565, 260, 'नीले एक जगह ठूँसे (पैकिंग)|Blue crammed (packing)', 's')],
  'कुल 25 मतदाता: नीला 15, नारंगी 10; पाँच-पाँच मतदाताओं के पाँच क्षेत्र। गिनकर स्वयं जाँचें।|In all 25 voters: blue 15, orange 10; five constituencies of five voters each. Count and check for yourself.');

/* 20. मित्र-पड़ोसी प्रभाव */
var friends = G('उम्मीदवार के घर से दूरी और मत|Distance from the candidate’s home and votes', 600, 310, [
  axes(90, 250, 540, 30, 'उम्मीदवार के गाँव से दूरी|Distance from the candidate’s village', 'मत %|Votes %'), fn(function(x){ return 216 - 160 * Math.exp(-(x - 90) / 110); }, 92, 530, 'm1'), dash(90, 200, 530, 200), T(530, 190, 'पूरे क्षेत्र का औसत|Average of the constituency', 'r s'), T(200, 100, 'घर के पास पहचान और भरोसा|Near home: acquaintance and trust', 'l b s')],
  'वी. ओ. की का ‘मित्र और पड़ोसी’ विचार; दूरी क्षय का चुनावी रूप।|V. O. Key’s ‘friends and neighbours’; distance decay in elections.');

/* 21. जलवायु सम्मेलन */
var CP = [['1992', 'रियो|Rio', 'CBDR'], ['1997', 'क्योटो|Kyoto', 'बाध्य लक्ष्य|Binding targets'], ['2015', 'पेरिस|Paris', 'NDC, 1.5°'], ['2022', 'शर्म अल-शेख|Sharm', 'हानि कोष|Loss fund'], ['2024', 'बाकू|Baku', '300 अरब डॉलर|$300 billion'], ['2025', 'बेलेम|Belém', 'अनुकूलन धन|Adaptation'], ['2026', 'अंताल्या|Antalya', 'सहमति नहीं|No consensus']];
var cops = G('जलवायु वार्ता की राह|The road of climate talks', 700, 230, [
  a(20, 110, 686, 110), CP.map(function(q, i){ var x = 58 + i * 97; return c(x, 110, 9, 'fl c' + (i % 7 + 1)) + K.x(x, 88, q[0], 'b') + T(x, 142, q[1], 'b s') + T(x, 164, q[2], 's'); }).join(''), T(350, 40, 'ऊपर से तय लक्ष्य → देश स्वयं तय करें → धन और ऊर्जा का विवाद|Targets from above → countries set their own → dispute over money and energy', 'b s')],
  'वर्षों के बीच की दूरी मापक के अनुसार नहीं।|Gaps between years are not to scale.');

/* 22. चोक पॉइंट */
var choke = {t:'समुद्र के मुख्य चोक पॉइंट|Main choke points of the sea', geo:{b:[-130, 179, -50, 74], land:WORLD, lat:EQ}, items:[
  it(1, 1, 'होर्मुज़: फ़ारस की खाड़ी का द्वार', 'Hormuz: gate of the Persian Gulf', [57, 26]), it(2, 2, 'मलक्का: हिंद महासागर और दक्षिण चीन सागर', 'Malacca: Indian Ocean and South China Sea', [100, 3]), it(3, 4, 'बाब-अल-मंदब: लाल सागर और अदन की खाड़ी', 'Bab-el-Mandeb: Red Sea and Gulf of Aden', [43.4, 12.2]), it(4, 3, 'स्वेज़ नहर: लाल सागर और भूमध्य सागर', 'Suez Canal: Red Sea and Mediterranean', [32.5, 30.3]), it(5, 5, 'पनामा नहर: अटलांटिक और प्रशांत', 'Panama Canal: Atlantic and Pacific', [-80, 9]), it(6, 6, 'जिब्राल्टर: अटलांटिक और भूमध्य सागर', 'Gibraltar: Atlantic and Mediterranean', [-6, 36]), it(7, 7, 'आशा अंतरीप: द्वार बंद हों तो लंबा रास्ता', 'Cape of Good Hope: the long way when gates are shut', [18.5, -35]),
  {c:1, hi:'खाड़ी से एशिया का तेल मार्ग', en:'Oil route from the Gulf to Asia', lines:[[[57,25],[62,20],[76,6],[82,5],[95,6],[104,1],[110,8],[118,20],[125,29],[135,32]]]}],
  n:'मार्ग केवल दिशा दिखाता है।|The route shows direction only.'};

/* 23. हिंद महासागर */
var ocean = {t:'हिंद महासागर: द्वार, द्वीप और अड्डे|The Indian Ocean: gates, islands and bases', geo:{b:[28, 124, -38, 32], land:[EU, AF, AU].concat(ISL), lat:EQ}, items:[
  it(1, 1, 'होर्मुज़ जलडमरूमध्य', 'Strait of Hormuz', [57, 26]), it(2, 1, 'बाब-अल-मंदब', 'Bab-el-Mandeb', [43.6, 11.2]), it(3, 1, 'मलक्का जलडमरूमध्य', 'Strait of Malacca', [100, 3.5]), it(4, 1, 'मोज़ाम्बिक चैनल', 'Mozambique Channel', [41.5, -19]),
  it(5, 3, 'अंडमान-निकोबार: त्रि-सेवा कमान', 'Andaman and Nicobar: tri-service command', [92.8, 11], {sq:1}), it(6, 3, 'लक्षद्वीप', 'Lakshadweep', [72.7, 10.6], {sq:1}), it(7, 3, 'अगालेगा (मॉरीशस)', 'Agalega (Mauritius)', [56.6, -10.4], {sq:1}), it(8, 7, 'डिएगो गार्सिया (चागोस)', 'Diego Garcia (Chagos)', [72.4, -7.3], {sq:1}), it(9, 4, 'ग्वादर', 'Gwadar', [62.3, 23.6]), it(10, 4, 'हंबनटोटा', 'Hambantota', [81.5, 4.4]), it(11, 5, 'रीयूनियन (फ्रांस) और मॉरीशस', 'Réunion (France) and Mauritius', [56.5, -20.8]), it(12, 6, 'मालदीव', 'Maldives', [73.3, 2.6])],
  n:'नीले गोल: प्रवेश द्वार; चौकोर: सैन्य या सामरिक सुविधा।|Blue circles: gates; squares: military or strategic facilities.'};

/* 25. आपूर्ति शृंखला */
var SC = [['खनन|Mining', 'कांगो, ऑस्ट्रेलिया|Congo, Australia', 'c4', 40], ['शोधन|Refining', 'मुख्यतः चीन|Mostly China', 'c1', 130], ['पुर्ज़े|Components', 'चुंबक, सेल|Magnets, cells', 'c2', 84], ['उत्पाद|Product', 'कार, टरबाइन|Car, turbine', 'c3', 58], ['पुनर्चक्रण|Recycling', 'शहरी खनन|Urban mining', 'c7', 24]];
var chain = G('महत्वपूर्ण खनिज: शक्ति शृंखला में कहाँ है|Critical minerals: where in the chain power lies', 680, 330, [
  SC.map(function(q, i){ var x = 74 + i * 133; return r(x - 30, 190 - q[3], 60, q[3], 'fl ' + q[2], 3) + box(x, 200, 118, 58, 'fl lt ' + q[2], q[0], q[1]) + (i < 4 ? a(x + 59, 229, x + 74, 229) : ''); }).join(''), T(207, 46, 'सबसे सँकरा द्वार|Narrowest gate', 'b s'), p('M606 260V290H74V262', 'ar'), T(340, 310, 'पुराना सामान फिर कच्चा माल बनता है|Old goods become raw material again', 's')],
  'स्तंभ की ऊँचाई = उस चरण से मिलने वाला दबाव बनाने का बल (सांकेतिक)।|Height of the bar = power to exert pressure at that stage (schematic).');

B.NET_FIGS = B.NET_FIGS || {};
var F = B.NET_FIGS[6] = [];
F[0] = [parts]; F[1] = [core]; F[3] = [steward]; F[6] = [easter]; F[7] = [excl]; F[9] = [hazard]; F[10] = [tri]; F[11] = [season, nf]; F[12] = [tier]; F[14] = [front, lens];
F[15] = [heart]; F[16] = [forces]; F[17] = [fed]; F[18] = [gerry]; F[19] = [friends]; F[20] = [cops]; F[21] = [choke]; F[22] = [ocean]; F[24] = [chain];

(B.NET_MAPS = B.NET_MAPS || {})[6] = {
2: {title:{hi:'भारत के कुछ विश्व विरासत स्थल', en:'Some World Heritage sites of India'}, items:[
  it(1, 1, 'ताजमहल और आगरा क़िला (1983)', 'Taj Mahal and Agra Fort (1983)', [78.04, 27.2]), it(2, 1, 'अजंता और एलोरा (1983)', 'Ajanta and Ellora (1983)', [75.5, 20.3]), it(3, 1, 'कोणार्क का सूर्य मंदिर', 'Sun Temple, Konark', [86.1, 19.9]), it(4, 1, 'हम्पी', 'Hampi', [76.5, 15.3]), it(5, 1, 'खजुराहो', 'Khajuraho', [79.9, 24.85]), it(6, 1, 'सारनाथ (2026)', 'Sarnath (2026)', [83.0, 25.4]), it(7, 4, 'अहमदाबाद नगर (2017)', 'City of Ahmedabad (2017)', [72.6, 23.0]), it(8, 4, 'जयपुर नगर (2019)', 'City of Jaipur (2019)', [75.8, 26.9]), it(9, 1, 'मोइदाम, असम (2024)', 'Moidams, Assam (2024)', [94.9, 26.95]), it(10, 3, 'नंदा देवी और फूलों की घाटी', 'Nanda Devi and Valley of Flowers', [79.7, 30.6]), it(11, 3, 'काज़ीरंगा', 'Kaziranga', [93.2, 26.6]), it(12, 7, 'कंचनजंगा: एकमात्र मिश्रित स्थल', 'Khangchendzonga: the only mixed site', [88.3, 27.6])]},
8: {title:{hi:'भारत के प्रमुख जनजातीय क्षेत्र', en:'Chief tribal areas of India'}, items:[
  it(1, 3, 'हिमालय: भोटिया, जौनसारी, गद्दी, गुज्जर', 'Himalaya: Bhotia, Jaunsari, Gaddi, Gujjar', [78, 31.2], {areas:[[[74,33.5],[77,33.5],[81,30.3],[80.5,29],[78,30],[75.5,32]]]}), it(2, 2, 'उत्तर-पूर्व: नागा, मिज़ो, खासी, गारो, बोडो', 'North-east: Naga, Mizo, Khasi, Garo, Bodo', [93.6, 25.3], {areas:[[[90,26.6],[92,28],[97.5,29.5],[97.5,27],[93.5,21.5],[92,23],[90,25]]]}), it(3, 1, 'मध्य पट्टा: गोंड, संथाल, मुंडा, उराँव, हो', 'Central belt: Gond, Santhal, Munda, Oraon, Ho', [82.5, 21.8], {areas:[[[77,22.8],[82,24],[87.3,25],[87,22],[84,18.8],[81,17.8],[79,20]]]}), it(4, 4, 'पश्चिम: भील, मीणा, वारली', 'West: Bhil, Meena, Warli', [74, 22.6], {areas:[[[73,25],[76,26.5],[76.5,22.5],[74,19.5],[72.8,20],[73,22.5]]]}), it(5, 7, 'दक्षिण: टोडा, इरुला, चेंचू', 'South: Toda, Irula, Chenchu', [76.8, 11.4], {areas:[[[75.8,12.8],[77.5,12.8],[77.5,10],[76.5,10]]]}), it(6, 5, 'द्वीप: जारवा, ओंगे, सेंटिनली', 'Islands: Jarawa, Onge, Sentinelese', [92.8, 12.6])]},
13: {title:{hi:'भारत में चिकित्सा पर्यटन के केंद्र', en:'Centres of medical tourism in India'}, items:[
  it(1, 1, 'चेन्नई: ‘स्वास्थ्य राजधानी’', 'Chennai: ‘health capital’', [80.2, 13.1]), it(2, 1, 'दिल्ली-गुरुग्राम', 'Delhi-Gurugram', [77.1, 28.6]), it(3, 1, 'मुंबई', 'Mumbai', [72.95, 19.1]), it(4, 1, 'बेंगलुरु', 'Bengaluru', [77.6, 12.7]), it(5, 1, 'हैदराबाद', 'Hyderabad', [78.5, 17.4]), it(6, 1, 'कोलकाता: बांग्लादेश से निकट', 'Kolkata: near Bangladesh', [88.3, 22.6]), it(7, 3, 'केरल: आयुर्वेद', 'Kerala: Ayurveda', [76.4, 10], {sq:1}), it(8, 3, 'ऋषिकेश: योग और वेलनेस', 'Rishikesh: yoga and wellness', [78.4, 30.2], {sq:1})]}
};
})(window.BHUGOL = window.BHUGOL || {});
