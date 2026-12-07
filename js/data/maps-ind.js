/* भूगोल अध्ययन — BA सेमेस्टर V, भारत का भूगोल (ind): टॉपिक-वार भारत के मानचित्र पर डेटा।
   ओल्ड BA (ob_ind) के मानचित्र दोबारा उपयोग होते हैं; सिंचाई, जनसंख्या और नगरीकरण के नए डेटा-मानचित्र यहाँ हैं।
   maps-ob-ind.js के बाद और js/maps.js से पहले लोड करें। */
window.BHUGOL = window.BHUGOL || {};
BHUGOL.MAPS = BHUGOL.MAPS || {};
(function (M) {
  var O = M.ob_ind || [];
  function P(m, hi, en) { // single map → panel with a lettered title
    var p = {}; for (var k in m) if (k !== 'title' && k !== 'note') p[k] = m[k];
    p.title = { hi: hi, en: en }; return p;
  }
  function S(m) { var c = {}; for (var k in m) c[k] = m[k]; return c; }

  var irrigation = {
    title: { hi: 'भारत में सिंचाई: स्रोत एवं प्रमुख नहरें', en: 'Irrigation in India: sources and main canals' },
    panels: [
      { title: { hi: 'क. सिंचाई का प्रधान स्रोत', en: 'a. Dominant source of irrigation' }, items: [
        { n: 1, c: 1, hi: 'नलकूप एवं कुएँ: पंजाब, हरियाणा, उ. प्र., राजस्थान, गुजरात, म. प्र., महाराष्ट्र', en: 'Tube wells and wells: Punjab, Haryana, UP, Rajasthan, Gujarat, MP, Maharashtra', at: [[75.4, 30.9], [76.2, 29.2], [80.8, 27], [73.6, 26.6], [71.7, 22.8], [78, 23.6], [75.7, 19.6]] },
        { n: 2, c: 3, hi: 'नहरें: जम्मू-कश्मीर, ओडिशा, छत्तीसगढ़, असम घाटी, आंध्र-तमिलनाडु के डेल्टा', en: 'Canals: J&K, Odisha, Chhattisgarh, Assam valley, Andhra and Tamil Nadu deltas', at: [[74.8, 33.8], [84.4, 20.6], [81.9, 21.3], [92.9, 26.3], [81.4, 16.6], [79.6, 10.8]] },
        { n: 3, c: 2, hi: 'तालाब: तमिलनाडु, आंध्र-तेलंगाना, कर्नाटक (प्रायद्वीपीय कठोर चट्टानें)', en: 'Tanks: Tamil Nadu, Andhra-Telangana, Karnataka (peninsular hard rocks)', at: [[78.4, 11.4], [79.2, 17.4], [76.2, 14.8]] },
        { n: 4, c: 8, hi: 'कम सिंचित: पूर्वोत्तर पहाड़ी राज्य, झारखंड, हिमाचल, उत्तराखंड पर्वतीय भाग', en: 'Little irrigated: NE hill states, Jharkhand, Himachal, Uttarakhand hills', at: [[94.8, 28.2], [92.8, 23.3], [85.3, 23.6], [77.2, 32], [79.4, 30.4]] }
      ] },
      O[9] && O[9].panels ? P(O[9].panels[1], 'ख. प्रमुख नहरें एवं सिंचित क्षेत्र', 'b. Main canals and irrigated areas') : null
    ].filter(Boolean),
    note: { hi: 'लगभग आधी शुद्ध बोई गई भूमि सिंचित है; उसमें नलकूप-कुएँ लगभग 60 प्रतिशत, नहरें लगभग 24 प्रतिशत और तालाब केवल 3 प्रतिशत के आसपास हैं। पंजाब (लगभग 98%) और हरियाणा सबसे अधिक सिंचित हैं।', en: 'About half of the net sown area is irrigated; tube wells and wells give about 60 per cent of it, canals about 24 per cent and tanks only about 3 per cent. Punjab (about 98%) and Haryana are the most irrigated.' }
  };

  var population = {
    title: { hi: 'भारत की जनसंख्या: घनत्व एवं लिंगानुपात (2011)', en: 'Population of India: density and sex ratio (2011)' },
    panels: [
      O[14] && O[14].panels ? O[14].panels[0] : null,
      { title: { hi: 'ख. लिंगानुपात (प्रति 1,000 पुरुष पर स्त्रियाँ)', en: 'b. Sex ratio (females per 1,000 males)' }, items: [
        { n: 1, c: 3, hi: '990 से अधिक: केरल 1,084, तमिलनाडु 996, आंध्र 993, छत्तीसगढ़ 991, मेघालय 989', en: 'Above 990 (approx.): Kerala 1,084, Tamil Nadu 996, Andhra 993, Chhattisgarh 991, Meghalaya 989', at: [[76.4, 10.2], [78.4, 11], [79.4, 16.4], [81.9, 21.3], [91.3, 25.5]] },
        { n: 2, c: 4, hi: '940 से 990: ओडिशा 979, कर्नाटक 973, उत्तराखंड 963, असम 958, झारखंड 948', en: '940 to 990: Odisha 979, Karnataka 973, Uttarakhand 963, Assam 958, Jharkhand 948', at: [[84.4, 20.6], [76.2, 14.8], [79.2, 30.1], [92.9, 26.3], [85.3, 23.6]] },
        { n: 3, c: 2, hi: '900 से 940: म. प्र. 931, राजस्थान 928, महाराष्ट्र 929, गुजरात 919, बिहार 918, उ. प्र. 912', en: '900 to 940: MP 931, Maharashtra 929, Rajasthan 928, Gujarat 919, Bihar 918, UP 912', at: [[78, 23.6], [75.7, 19.6], [73.6, 26.6], [71.7, 22.8], [85.6, 25.8], [80.8, 27]] },
        { n: 4, c: 8, hi: '900 से कम: हरियाणा 879, जम्मू-कश्मीर 889, सिक्किम 890, पंजाब 895; दिल्ली 868', en: 'Below 900: Haryana 879, J&K 889, Sikkim 890, Punjab 895; Delhi 868', at: [[76.2, 29.2], [74.8, 33.8], [88.5, 27.5], [75.4, 31], [77.2, 28.6]] }
      ] }
    ].filter(Boolean),
    note: { hi: 'भारत 2011: 121.09 करोड़; औसत घनत्व 382; लिंगानुपात 943; साक्षरता 74.04 प्रतिशत; दशकीय वृद्धि 17.7 प्रतिशत। आंध्र अविभाजित है।', en: 'India 2011: 1,210.9 million; mean density 382; sex ratio 943; literacy 74.04 per cent; decadal growth 17.7 per cent. Andhra is undivided.' }
  };

  var urban = {
    title: { hi: 'भारत में नगरीकरण (2011)', en: 'Urbanisation in India (2011)' },
    panels: [
      { title: { hi: 'क. राज्यों में नगरीय जनसंख्या (प्रतिशत)', en: 'a. Urban population by state (per cent)' }, items: [
        { n: 1, c: 8, hi: '45 से अधिक: गोवा 62.2, मिज़ोरम 52.1, तमिलनाडु 48.4, केरल 47.7, महाराष्ट्र 45.2', en: 'Above 45: Goa 62.2, Mizoram 52.1, Tamil Nadu 48.4, Kerala 47.7, Maharashtra 45.2', at: [[74.1, 15.4], [92.8, 23.3], [78.4, 11], [76.4, 10.2], [75.7, 19.6]] },
        { n: 2, c: 2, hi: '30 से 45: गुजरात 42.6, कर्नाटक 38.6, पंजाब 37.5, हरियाणा 34.9, आंध्र 33.4, प. बंगाल 31.9', en: '30 to 45: Gujarat 42.6, Karnataka 38.6, Punjab 37.5, Haryana 34.9, Andhra 33.4, West Bengal 31.9', at: [[71.7, 22.8], [76.2, 14.8], [75.4, 31], [76.2, 29.2], [79.4, 16.4], [87.9, 23.4]] },
        { n: 3, c: 4, hi: '20 से 30: उत्तराखंड 30.2, म. प्र. 27.6, राजस्थान 24.9, झारखंड 24.1, छत्तीसगढ़ 23.2, उ. प्र. 22.3', en: '20 to 30: Uttarakhand 30.2, MP 27.6, Rajasthan 24.9, Jharkhand 24.1, Chhattisgarh 23.2, UP 22.3', at: [[79.2, 30.1], [78, 23.6], [73.6, 26.6], [85.3, 23.6], [81.9, 21.3], [80.8, 27]] },
        { n: 4, c: 1, hi: '20 से कम: ओडिशा 16.7, असम 14.1, बिहार 11.3, हिमाचल 10.0', en: 'Below 20: Odisha 16.7, Assam 14.1, Bihar 11.3, Himachal 10.0', at: [[84.4, 20.6], [92.9, 26.3], [85.6, 25.8], [77.2, 32]] }
      ] },
      { title: { hi: 'ख. बड़े नगरीय समूह (करोड़/लाख जनसंख्या)', en: 'b. Large urban agglomerations (population)' }, items: [
        { n: 1, c: 7, sq: 1, hi: 'ग्रेटर मुंबई 1.84 करोड़', en: 'Greater Mumbai 18.4 million', at: [[72.9, 19.1]] },
        { n: 2, c: 7, sq: 1, hi: 'दिल्ली 1.63 करोड़', en: 'Delhi 16.3 million', at: [[77.2, 28.6]] },
        { n: 3, c: 7, sq: 1, hi: 'कोलकाता 1.41 करोड़', en: 'Kolkata 14.1 million', at: [[88.4, 22.6]] },
        { n: 4, c: 5, hi: 'चेन्नई 87 लाख', en: 'Chennai 8.7 million', at: [[80.3, 13.1]] },
        { n: 5, c: 5, hi: 'बेंगलुरु 85 लाख', en: 'Bengaluru 8.5 million', at: [[77.6, 13]] },
        { n: 6, c: 5, hi: 'हैदराबाद 77 लाख', en: 'Hyderabad 7.7 million', at: [[78.5, 17.4]] },
        { n: 7, c: 5, hi: 'अहमदाबाद 64 लाख', en: 'Ahmedabad 6.4 million', at: [[72.6, 23]] },
        { n: 8, c: 5, hi: 'पुणे 50 लाख', en: 'Pune 5.0 million', at: [[73.9, 18.5]] },
        { n: 9, c: 1, hi: 'अन्य दस लाखी नगर: सूरत, जयपुर, कानपुर, लखनऊ, नागपुर, पटना, भोपाल', en: 'Other million-plus cities: Surat, Jaipur, Kanpur, Lucknow, Nagpur, Patna, Bhopal', at: [[72.8, 21.2], [75.8, 26.9], [80.3, 26.4], [81, 26.85], [79.1, 21.1], [85.1, 25.6], [77.4, 23.3]] }
      ] }
    ],
    note: { hi: 'भारत 2011: नगरीय जनसंख्या 37.7 करोड़ (31.16 प्रतिशत); 53 दस लाखी नगरीय समूह; 7,935 नगर। दिल्ली राज्य 97.5 प्रतिशत नगरीय है। आंध्र अविभाजित है।', en: 'India 2011: urban population 377 million (31.16 per cent); 53 million-plus agglomerations; 7,935 towns. Delhi state is 97.5 per cent urban. Andhra is undivided.' }
  };

  var physical = O[0] && O[1] ? { title: { hi: 'भारत: स्थिति, विस्तार एवं भू-आकृतिक विभाग', en: 'India: location, extent and physiographic divisions' },
    panels: [P(O[0], 'क. स्थिति एवं विस्तार', 'a. Location and extent'), P(O[1], 'ख. भू-आकृतिक विभाग', 'b. Physiographic divisions')],
    note: O[1].note || O[0].note } : O[1];

  var agri = O[9] && O[9].panels ? (function () { var m = P(O[9].panels[0], '', ''); m.title = { hi: 'भारत के कृषि प्रदेश', en: 'Agricultural regions of India' }; if (O[9].note) m.note = O[9].note; return m; })() : null;

  var industry = O[11] && O[11].panels && O[12] ? { title: O[11].title,
    panels: O[11].panels.concat([P(O[12], 'ग. आठ प्रमुख औद्योगिक प्रदेश', 'c. Eight major industrial regions')]),
    note: O[11].note } : O[11];

  M.ind = [
    physical,          // 0 भौतिक स्वरूप
    O[2], O[3], O[4], O[5], O[6], O[7], O[8], // 1–7
    agri,              // 8 कृषि प्रदेश
    irrigation,        // 9 सिंचाई
    O[10],             // 10 पशुधन एवं मत्स्य
    industry,          // 11 उद्योग
    O[13],             // 12 खनिज एवं शक्ति
    population,        // 13 जनसंख्या
    urban,             // 14 नगरीकरण
    O[15], O[16],      // 15 बहुउद्देशीय परियोजनाएँ, 16 प्रादेशिक विषमताएँ
    O[18], O[19]       // 17 परिवहन, 18 व्यापार एवं SEZ
  ].map(function (m) { return m ? S(m) : null; });
})(BHUGOL.MAPS);
