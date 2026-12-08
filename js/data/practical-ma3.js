/* MA Semester III geography practical syllabus (separate page: #practical-ma3).
 * Brings together the practical parts (the last "Practical" row of each paper's syllabus) of the four
 * Semester III papers (Year V, Semester IX): DSC "Regional Geography of India", and DSE-I "Fluvial
 * Geomorphology", DSE-II "Urban Geography" and DSE-III "Population Geography".
 * The wording follows the "Practical" row (pr) of these papers in syllabus.js.
 * Plain text only: app.js puts every string into the page as text, never as HTML. */
(function(){
var D = window.BHUGOL = window.BHUGOL || {};
D.PRACTICAL = D.PRACTICAL || {};
D.PRACTICAL.ma3 = {
  lv: 'ma', sem: 'IX',
  /* Same layout as a paper page: title, meta line, one Syllabus box per practical course, credit line. */
  title: {hi:'प्रायोगिक भूगोल', en:'Practical Geography'},
  link: {hi:'प्रायोगिक (प्रैक्टिकल) पाठ्यक्रम — चारों प्रश्नपत्रों के प्रायोगिक भाग', en:'Practical syllabus: practical parts of all four papers'},
  meta: {hi:'सेमेस्टर III (प्रायोगिक) · MA', en:'Semester III (Practical) · MA'},
  itemL: {hi:'टॉपिक', en:'Topic'},
  courses: [
    {
      name: {hi:'विषयक मानचित्रण एवं प्रादेशिक विश्लेषण', en:'Thematic Mapping and Regional Analysis'},
      credit: {hi:'DSC भारत का प्रादेशिक भूगोल · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSC Regional Geography of India · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'विषयक मानचित्र',
          'प्रादेशिक एटलस',
          'कृषि-जलवायु क्षेत्र विश्लेषण'
        ],
        en: [
          'Thematic maps',
          'Regional atlas',
          'Agro-climatic zone analysis'
        ]
      }
    },
    {
      name: {hi:'नदी भू-आकृतिक विश्लेषण', en:'Fluvial Geomorphic Analysis'},
      credit: {hi:'DSE-I नदी भू-आकृति विज्ञान · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE-I Fluvial Geomorphology · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'हैक का प्रवाह प्रवणता सूचकांक',
          'वेग एवं विसर्जन',
          'ज़िंग आकार विश्लेषण'
        ],
        en: [
          'Hack’s stream-gradient index',
          'Velocity and discharge',
          'Zingg shape analysis'
        ]
      }
    },
    {
      name: {hi:'नगरीय आँकड़ा विश्लेषण', en:'Urban Data Analysis'},
      credit: {hi:'DSE-II नगरीय भूगोल · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE-II Urban Geography · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'नगरों का कोटि-आकार वितरण (ज़िफ एवं बेरी–गैरिसन)',
          'नगरीय क्षेत्र में जनसंख्या घनत्व प्रवणता',
          'केन्द्रीयता के माप (लॉश)',
          'नगरों का कार्यात्मक वर्गीकरण (हैरिस एवं नेल्सन)'
        ],
        en: [
          'Rank-size distribution of towns (Zipf and Berry–Garrison)',
          'Population density gradient in urban areas',
          'Measures of centrality (Lösch)',
          'Functional classification of towns (Harris and Nelson)'
        ]
      }
    },
    {
      name: {hi:'जनसंख्या आँकड़ों का निरूपण एवं विश्लेषण', en:'Representation and Analysis of Population Data'},
      credit: {hi:'DSE-III जनसंख्या भूगोल · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE-III Population Geography · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'जनसंख्या घनत्व, वृद्धि एवं प्रक्षेपण',
          'आयु-लिंग पिरामिड',
          'प्रवृत्ति आरेख',
          'लॉरेंज वक्र',
          'घनत्व मानचित्र'
        ],
        en: [
          'Population density, growth and projection',
          'Age-sex pyramid',
          'Trend graph',
          'Lorenz curve',
          'Density map'
        ]
      }
    }
  ],
  back: {hi:'← एमए पाठ्यक्रम', en:'← MA syllabus'},
  papers: [
    ['rgi', {hi:'सैद्धान्तिक प्रश्नपत्र: भारत का प्रादेशिक भूगोल', en:'Theory paper: Regional Geography of India'}],
    ['flu', {hi:'सैद्धान्तिक प्रश्नपत्र: नदी भू-आकृति विज्ञान', en:'Theory paper: Fluvial Geomorphology'}],
    ['urbm', {hi:'सैद्धान्तिक प्रश्नपत्र: नगरीय भूगोल', en:'Theory paper: Urban Geography'}],
    ['pop', {hi:'सैद्धान्तिक प्रश्नपत्र: जनसंख्या भूगोल', en:'Theory paper: Population Geography'}]
  ]
};
})();
