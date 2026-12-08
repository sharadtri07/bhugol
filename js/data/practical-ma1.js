/* MA Semester I geography practical syllabus (separate page: #practical-ma1).
 * Brings together the practical parts (Credit 1, 30 hours each) of the four Semester I papers of the
 * Sri Dev Suman Uttarakhand University (Badshahithaul) NEP syllabus (Year IV, Semester VII):
 * DSC "Advanced Geomorphology", and DSE "Natural Resource Management", "Climate Change and Adaptation"
 * and "Palaeogeography".
 * English follows the syllabus wording; the Hindi text is a translation of it.
 * Plain text only: app.js puts every string into the page as text, never as HTML. */
(function(){
var D = window.BHUGOL = window.BHUGOL || {};
D.PRACTICAL = D.PRACTICAL || {};
D.PRACTICAL.ma1 = {
  lv: 'ma', sem: 'VII',
  /* Same layout as a paper page: title, meta line, one Syllabus box per practical course, credit line. */
  title: {hi:'प्रायोगिक भूगोल', en:'Practical Geography'},
  link: {hi:'प्रायोगिक (प्रैक्टिकल) पाठ्यक्रम — चारों प्रश्नपत्रों के प्रायोगिक भाग', en:'Practical syllabus: practical parts of all four papers'},
  meta: {hi:'सेमेस्टर I (प्रायोगिक) · MA', en:'Semester I (Practical) · MA'},
  itemL: {hi:'टॉपिक', en:'Topic'},
  courses: [
    {
      name: {hi:'भू-आकृतियों का मानचित्रण', en:'Mapping of Landforms'},
      credit: {hi:'DSC उच्च भू-आकृति विज्ञान · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSC Advanced Geomorphology · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'GIS प्लेटफ़ॉर्म पर स्थलाकृतिक मानचित्रों की सहायता से उच्चावच मानचित्र, ढाल मानचित्र एवं उच्चावच परिच्छेदिका (रिलीफ़ प्रोफ़ाइल) तैयार करना',
          'पोलिश लीजेंड प्रणाली द्वारा भू-आकृतिक मानचित्र तैयार करना'
        ],
        en: [
          'Preparation of Relief map, slope map and Relief profile using topographical maps in GIS platform',
          'Preparation of geomorphological map using Polish Legend System'
        ]
      }
    },
    {
      name: {hi:'सांख्यिकीय विधियाँ: सहसंबंध, प्रतीपगमन एवं परिकल्पना परीक्षण', en:'Statistical Methods: Correlation, Regression and Hypothesis Testing'},
      credit: {hi:'DSE प्राकृतिक संसाधन प्रबंधन · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE Natural Resource Management · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'सहसंबंध: कार्ल पियर्सन सहसंबंध एवं स्पीयरमैन कोटि सहसंबंध',
          'रैखिक प्रतीपगमन (लीनियर रिग्रेशन) विश्लेषण एवं कारक विश्लेषण',
          'परिकल्पना परीक्षण के चरण; सांख्यिकीय सार्थकता के परीक्षण: t-परीक्षण, F-परीक्षण, काई-वर्ग परीक्षण, प्रसरण विश्लेषण (ANOVA)'
        ],
        en: [
          'Correlation: Carl Pearson correlation & Spearman’s rank correlation',
          'Linear regression analysis & Factor Analysis',
          'Steps of Hypothesis testing. Tests of statistical significance: T-test, F-test, Chi-Square test, Analysis of Variance'
        ]
      }
    },
    {
      name: {hi:'जलवायु आँकड़ों पर आधारित अभ्यास', en:'Exercises based on Climatological Data'},
      credit: {hi:'DSE जलवायु परिवर्तन एवं अनुकूलन · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE Climate Change and Adaptation · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'तापमान में परिवर्तन (स्थलीय सतह तापमान में परिवर्तन, समुद्री सतह तापमान में परिवर्तन)',
          'वर्षा में विचलन',
          'हिम का पिघलना एवं समुद्र तल में वृद्धि'
        ],
        en: [
          'Changes in temperature (changes in Land Surface Temperature, changes in Sea Surface Temperature)',
          'Variation in Rainfall',
          'Ice melting and Sea level Rise'
        ]
      }
    },
    {
      name: {hi:'काल-निर्धारण तकनीकों एवं विधियों का परिचय', en:'Introduction to Dating Techniques and Methods'},
      credit: {hi:'DSE पुराभूगोल · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE Palaeogeography · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'रेडियोकार्बन काल-निर्धारण के उपलब्ध आँकड़ों पर प्रायोगिक फ़ाइल तैयार करना',
          'वृद्धिशील (इंक्रीमेंटल) विधियाँ: वृक्ष-वलय काल-निर्धारण (डेंड्रोक्रोनोलॉजी), वार्व कालक्रम',
          'आयु-आकलन काल-निर्धारण: OSL एवं TSL विधियाँ'
        ],
        en: [
          'Preparation of Practical file of existing data on Radiocarbon dating',
          'Incremental Methods: dendrochronology (tree-ring dating), Varve Chronology',
          'Age estimate dating: OSL and TSL methods'
        ]
      }
    }
  ],
  note: {
    hi: 'स्रोत: विश्वविद्यालय का भूगोल पाठ्यक्रम (NEP), वर्ष IV, सेमेस्टर VII (MA सेमेस्टर I) — उच्च भू-आकृति विज्ञान, प्राकृतिक संसाधन प्रबंधन, जलवायु परिवर्तन एवं अनुकूलन तथा पुराभूगोल के प्रायोगिक भाग (प्रत्येक क्रेडिट 1)। प्राकृतिक संसाधन प्रबंधन के प्रायोगिक भाग का पाठ्यक्रम में अलग शीर्षक नहीं है, इसलिए उसका शीर्षक विषय-वस्तु के आधार पर दिया गया है। हिन्दी पाठ मूल अंग्रेज़ी पाठ्यक्रम का अनुवाद है; किसी अंतर की स्थिति में अंग्रेज़ी मूल पाठ मान्य होगा।',
    en: 'Source: University Geography syllabus (NEP), Year IV, Semester VII (MA Semester I): practical parts (Credit 1 each) of Advanced Geomorphology, Natural Resource Management, Climate Change and Adaptation, and Palaeogeography. The Natural Resource Management practical has no separate title in the syllabus, so its heading here describes its content. The Hindi text is a translation; where they differ, the original English syllabus applies.'
  },
  back: {hi:'← एमए पाठ्यक्रम', en:'← MA syllabus'},
  papers: [
    ['agm', {hi:'सैद्धान्तिक प्रश्नपत्र: उच्च भू-आकृति विज्ञान', en:'Theory paper: Advanced Geomorphology'}],
    ['nrm', {hi:'सैद्धान्तिक प्रश्नपत्र: प्राकृतिक संसाधन प्रबंधन', en:'Theory paper: Natural Resource Management'}],
    ['cca', {hi:'सैद्धान्तिक प्रश्नपत्र: जलवायु परिवर्तन एवं अनुकूलन', en:'Theory paper: Climate Change and Adaptation'}],
    ['pal', {hi:'सैद्धान्तिक प्रश्नपत्र: पुराभूगोल', en:'Theory paper: Palaeogeography'}]
  ]
};
})();
