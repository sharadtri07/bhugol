/* BA Semester III geography practical syllabus (separate page: #practical-ba3).
 * Brings together the two Semester III practicals of the Sri Dev Suman Uttarakhand University (Badshahithaul)
 * NEP syllabus: DSC "Evolution of Geographical Thought", Practical (Credit 1): Surveying Technique; and
 * DSE "Climatology", Practical (Credit 1): Indian Weather Maps and Representation of Climatic Data.
 * English follows the syllabus wording; the Hindi text is a translation of it.
 * Plain text only: app.js puts every string into the page as text, never as HTML. */
(function(){
var D = window.BHUGOL = window.BHUGOL || {};
D.PRACTICAL = D.PRACTICAL || {};
D.PRACTICAL.ba3 = {
  lv: 'ba', sem: 'III',
  /* Same layout as a paper page: title, meta line, one Syllabus box per practical course, credit line. */
  title: {hi:'प्रायोगिक भूगोल', en:'Practical Geography'},
  link: {hi:'प्रायोगिक (प्रैक्टिकल) पाठ्यक्रम — सर्वेक्षण तकनीक एवं भारतीय मौसम मानचित्र', en:'Practical syllabus: Surveying Technique and Indian Weather Maps'},
  meta: {hi:'सेमेस्टर III (प्रायोगिक) · BA', en:'Semester III (Practical) · BA'},
  itemL: {hi:'टॉपिक', en:'Topic'},
  courses: [
    {
      name: {hi:'सर्वेक्षण तकनीक', en:'Surveying Technique'},
      credit: {hi:'DSC भौगोलिक चिंतन का विकास · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSC Evolution of Geographical Thought · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'सर्वेक्षण के मूल तत्व: उद्देश्य, वर्गीकरण',
          'प्लेन टेबल सर्वेक्षण: विकिरण, प्रतिच्छेदन, बंद चंक्रमण, खुला चंक्रमण, द्वि-बिन्दु एवं त्रि-बिन्दु समस्या द्वारा पृष्ठ-स्थापन (रिसेक्शन); भारतीय नमूना नतिमापी (इंडियन पैटर्न क्लाइनोमीटर) द्वारा ऊँचाई एवं गहराई का मापन'
        ],
        en: [
          'Fundamentals of Surveying: Objects, Classification',
          'Plane Table Surveying: Radiation, Intersection, Close Traverse, Open Traverse, Resection by two-point and three-point problems; Measurement of height and depth by Indian Pattern Clinometer'
        ]
      }
    },
    {
      name: {hi:'भारतीय मौसम मानचित्र एवं जलवायु आँकड़ों का निरूपण', en:'Indian Weather Maps and Representation of Climatic Data'},
      credit: {hi:'DSE जलवायु विज्ञान · प्रायोगिक 1 क्रेडिट (30 घण्टे) · अंक वितरण विश्वविद्यालय के नियमानुसार', en:'DSE Climatology · Practical 1 credit (30 hours) · Marks as per University rules'},
      items: {
        hi: [
          'मौसम रिपोर्ट की व्याख्या एवं तैयारी, क्लाइमेटोग्राफ, क्लाइमोग्राफ एवं हीदरग्राफ'
        ],
        en: [
          'Interpretation and preparation of weather report, Climatograph, Climograph, and Hythergraph'
        ]
      }
    }
  ],
  note: {
    hi: 'स्रोत: विश्वविद्यालय का भूगोल पाठ्यक्रम (NEP), बी.ए./बी.एससी. सेमेस्टर III — भौगोलिक चिंतन का विकास (प्रायोगिक, क्रेडिट 1) तथा जलवायु विज्ञान (प्रायोगिक, क्रेडिट 1)। हिन्दी पाठ मूल अंग्रेज़ी पाठ्यक्रम का अनुवाद है; किसी अंतर की स्थिति में अंग्रेज़ी मूल पाठ मान्य होगा।',
    en: 'Source: University Geography syllabus (NEP), B.A./B.Sc. Semester III: Evolution of Geographical Thought (Practical, Credit 1) and Climatology (Practical, Credit 1). The Hindi text is a translation; where they differ, the original English syllabus applies.'
  },
  back: {hi:'← बीए पाठ्यक्रम', en:'← BA syllabus'},
  papers: [
    ['tho', {hi:'सैद्धान्तिक प्रश्नपत्र: भौगोलिक चिंतन का विकास', en:'Theory paper: Evolution of Geographical Thought'}],
    ['cli', {hi:'सैद्धान्तिक प्रश्नपत्र: जलवायु विज्ञान', en:'Theory paper: Climatology'}]
  ]
};
})();
