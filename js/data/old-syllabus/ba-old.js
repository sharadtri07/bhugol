/* BA 5th और 6th सेमेस्टर ओल्ड सिलेबस — श्रीदेव सुमन उत्तराखंड विश्वविद्यालय (सत्र 2025-26 से पूर्व)।
 * NEP-2020 कॉमन मिनिमम सिलेबस (2021 में प्रस्तावित; 2022-23 से 2024-25 के बैच) — GEOG501T… GEOG604R
 * Adds papers to BHUGOL.SYL.papers and one level to BHUGOL.SYL.levels. Keep after syllabus.js. Static, no storage. */
(function(S){
var P = S.papers;
var add = function(id, o){ P[id] = o; };

/* ---------- योजना 1: NEP-2020 (2022-25) ---------- */
add('ob_ind', {hi:'भारत का भूगोल', en:'Geography of India', code:'GEOG501T', u:{
  hi:['भारत—एक उपमहाद्वीप; भौतिक स्वरूप, भूवैज्ञानिक संरचना, अपवाह तंत्र, जलवायु, प्राकृतिक वनस्पति, मृदाएँ, प्राकृतिक प्रदेश',
      'कृषि; फसलें (खाद्य, बागानी एवं व्यापारिक), कृषि उत्पादन, कृषि प्रदेश, सिंचाई, पशुपालन एवं मत्स्य पालन',
      'उद्योग: धातुकर्म, वस्त्र, अभियांत्रिकी, रसायन, खाद्य, चमड़ा, वन एवं कृषि-आधारित उद्योग; औद्योगिक प्रदेश; खनिज एवं शक्ति संसाधन',
      'जनसंख्या (घनत्व, वितरण एवं नगरीकरण); बहुउद्देशीय परियोजनाएँ; प्रादेशिक विकास एवं नियोजन, प्रादेशिक असमानताएँ, पंचवर्षीय योजनाएँ, समन्वित ग्रामीण विकास कार्यक्रम, पंचायती राज, कमान क्षेत्र एवं जलागम प्रबंधन',
      'परिवहन: सड़क, रेल, वायु एवं पाइपलाइन परिवहन; व्यापार: आंतरिक एवं बाह्य (प्रवृत्ति, संरचना एवं दिशा); विशेष आर्थिक क्षेत्र (SEZ)'],
  en:['India as a subcontinent; physical features, geological structure, drainage system, climate, natural vegetation, soils, natural regions',
      'Agriculture; crops (food, plantation and commercial), agricultural production, agricultural regions, irrigation, livestock rearing and fishery',
      'Industries: metallurgical, textile, engineering, chemical, food, leather, forest and agro-based; industrial regions; minerals and power resources',
      'Population (density, distribution and urbanisation); multipurpose projects; regional development and planning, regional disparities, Five-Year Plans, Integrated Rural Development Programme, Panchayati Raj, command area and watershed management',
      'Transport: roads, railways, air and pipeline transport; trade: internal and external (trend, composition and direction); Special Economic Zones (SEZ)']}});

add('ob_eco', {hi:'आर्थिक भूगोल', en:'Economic Geography', code:'GEOG502T', u:{
  hi:['आर्थिक भूगोल का अर्थ, उद्देश्य एवं क्षेत्र; संसाधन: अर्थ, वर्गीकरण, संरक्षण एवं संकल्पनाएँ; आर्थिक भूदृश्य',
      'प्राथमिक उत्पादन; वनस्पति एवं वन अर्थव्यवस्था; मृदा संसाधन; खनिज संसाधन (लौह अयस्क, बॉक्साइट); शक्ति संसाधन (कोयला, पेट्रोलियम, जलविद्युत); संसाधन संरक्षण',
      'विश्व की प्रमुख फसलें: गेहूँ, धान, गन्ना, कॉफ़ी एवं चाय; उद्योग: लौह-इस्पात, वस्त्र, पेट्रो-रसायन एवं चीनी',
      'औद्योगिक अवस्थिति के सिद्धांत: वेबर एवं लॉश; भारत एवं विश्व के औद्योगिक प्रदेश',
      'विश्व परिवहन: अंतर-महाद्वीपीय रेलमार्ग, समुद्री एवं वायु मार्ग; अंतरराष्ट्रीय व्यापार—प्रतिरूप एवं प्रवृत्तियाँ; व्यापार समूह: NAFTA, EEC, ASEAN, G7 एवं G20; वैश्वीकरण एवं विकासशील देश'],
  en:['Meaning, aim and scope of economic geography; resources: meaning, classification, conservation and concepts; economic landscapes',
      'Primary production; vegetation and forest economy; soil resources; mineral resources (iron ore, bauxite); power resources (coal, petroleum, hydro-electricity); resource conservation',
      'Main crops of the world: wheat, paddy, sugarcane, coffee and tea; industries: iron and steel, textiles, petro-chemicals and sugar',
      'Theories of industrial location: Weber and Lösch; industrial regions of India and the world',
      'World transport: trans-continental railways, sea and air routes; international trade, patterns and trends; trade blocs: NAFTA, EEC, ASEAN, G7 and G20; globalisation and developing countries']}});

add('ob_tho', {hi:'भौगोलिक चिंतन का विकास', en:'Evolution of Geographical Thought', code:'GEOG601T', u:{
  hi:['भूगोल की परिभाषा एवं उद्देश्य; भूगोल का विज्ञान एवं दर्शन; भूगोल की मूल संकल्पनाएँ; भूगोल की तकनीकें एवं उपकरण; भूगोल की विभिन्न शाखाएँ; अन्य विज्ञानों से संबंध',
      'प्राचीन काल में भूगोल: यूनानी एवं रोमन भूगोलवेत्ता; अरब भूगोलवेत्ताओं का योगदान',
      'पुनर्जागरण, अठारहवीं शताब्दी का भूगोल; भारत में भौगोलिक चिंतन का विकास—प्राचीन एवं आधुनिक; प्रमुख भारतीय भूगोलवेत्ताओं का योगदान',
      'वैज्ञानिक भूगोल का निर्माण; चिंतन के संप्रदाय: जर्मन, फ्रांसीसी, ब्रिटिश, अमेरिकी एवं पूर्व सोवियत संघ; पर्यावरणीय नियतिवाद, संभववाद, नव-नियतिवाद एवं संभाव्यतावाद',
      'भूगोल में द्वैतवाद; वैज्ञानिक एवं प्रादेशिक भूगोल का द्विभाजन; भूगोल में एकता; प्रदेश एवं प्रादेशीकरण की संकल्पना; मात्रात्मक भूगोल; भूगोल में नवीन प्रवृत्तियाँ'],
  en:['Definition and purpose of geography; science and philosophy of geography; basic concepts; techniques and tools; branches of geography; relationship with other sciences',
      'Geography in classical times: Greek and Roman geographers; contribution of Arab geographers',
      'Renaissance and eighteenth-century geography; development of geographical thought in India—ancient and modern; contribution of important Indian geographers',
      'Formulation of scientific geography; schools of thought: German, French, British, American and former Soviet Union; environmental determinism, possibilism, neo-determinism and probabilism',
      'Dualism in geography; dichotomy of scientific and regional geography; unity in geography; concept of regions and regionalisation; quantitative geography; recent trends in geography']}});

add('ob_agr', {hi:'कृषि भूगोल', en:'Agricultural Geography', code:'GEOG602T', u:{
  hi:['कृषि भूगोल की प्रकृति, क्षेत्र, महत्व एवं विकास; अध्ययन के उपागम: वस्तु-आधारित, क्रमबद्ध, प्रादेशिक, व्यवहारवादी एवं नवीन उपागम; कृषि की उत्पत्ति एवं प्रसार',
      'कृषि भूमि उपयोग के निर्धारक: भौतिक, आर्थिक, सामाजिक एवं तकनीकी कारक; भारत में जोत का आकार एवं भू-धारण प्रणालियाँ; भूमि उपयोग एवं भूमि क्षमता',
      'कृषि दक्षता: संकल्पनाएँ, तकनीकें एवं मापन विधियाँ; शस्य-संयोजन प्रदेश के सीमांकन की विधियाँ; शस्य प्रतिरूप, शस्य संकेंद्रण, शस्य गहनता, वाणिज्यीकरण की मात्रा, विविधीकरण एवं विशेषीकरण',
      'कृषि भूगोल के सिद्धांत: वॉन थ्यूनेन का कृषि अवस्थिति मॉडल एवं उसके आधुनिक संशोधन; कृषि प्रदेशों का सीमांकन; ह्विटलसी का कृषि प्रदेश वर्गीकरण',
      'भारत में उत्पादकता का प्रादेशिक प्रतिरूप; हरित क्रांति, श्वेत क्रांति; खाद्य-अभाव एवं खाद्य-अधिशेष क्षेत्र; विश्व कृषि प्रतिरूप: जीविका कृषि, व्यापारिक कृषि, बागानी कृषि, मिश्रित कृषि, राजकीय, सामूहिक एवं सहकारी कृषि'],
  en:['Nature, scope, significance and development of agricultural geography; approaches: commodity, systematic, regional, behavioural and recent; origin and dispersal of agriculture',
      'Determinants of agricultural land use: physical, economic, social and technological factors; land holding and land tenure systems in India; land use and land capability',
      'Agricultural efficiency: concepts, techniques and methods of measurement; methods of delimiting crop-combination regions; cropping pattern, crop concentration, intensity of cropping, degree of commercialisation, diversification and specialisation',
      'Theories: Von Thünen\'s model of agricultural location and its modifications; demarcation of agricultural regions; Whittlesey\'s classification of agricultural regions',
      'Regional pattern of productivity in India; Green Revolution, White Revolution; food-deficit and food-surplus regions; world pattern of agriculture: subsistence, commercial, plantation, mixed, state, collective and cooperative farming']}});

add('ob_rsg', {hi:'सुदूर संवेदन एवं GIS के मूल तत्व (प्रायोगिक)', en:'Basics of Remote Sensing and GIS (Practical)', code:'GEOG603P', u:{
  hi:['सुदूर संवेदन: घटक; तापीय एवं रडार सुदूर संवेदन; प्रतिबिंब प्रक्रमण—दृश्य एवं डिजिटल; वर्गीकरण—पर्यवेक्षित एवं अपर्यवेक्षित',
      'GIS: भौगोलिक आँकड़ों के प्रकार; स्थानिक एवं अ-स्थानिक आँकड़े; रास्टर एवं वेक्टर आँकड़े; GIS के प्रमुख कार्य; आँकड़ा संग्रहण, भौगोलिक विश्लेषण, स्कैनिंग, आँकड़ा रूपांतरण; DBMS; भू-संबंधपरक आँकड़ा मॉडल; टोपोलॉजिकल संरचना; गुणधर्म आँकड़ा प्रबंधन; डिजिटल उन्नयन मॉडल (DEM)',
      'भू-संदर्भन एवं उसका महत्व; स्थानिक आँकड़ा समाकलन (अंकीकरण)—बिंदु, रेखा, बहुभुज; मानचित्र अभिकल्प/लेआउट एवं उत्पादन; विभिन्न प्रारूपों में मानचित्र का आयात-निर्यात',
      'उपग्रह आँकड़े एवं उनके प्रकार; उपग्रह आँकड़ों के स्रोत (Google Earth, USGS, GLCF आदि); उपग्रह प्रतिबिंब डाउनलोड करने की प्रक्रिया',
      'GIS सॉफ़्टवेयर (ओपन-सोर्स सहित); शेपफ़ाइल बनाना; सॉफ़्टवेयर में भू-संदर्भन एवं अंकीकरण; गुणधर्म आँकड़ा प्रविष्टि एवं फ़ील्ड संपादन'],
  en:['Remote sensing: components; thermal and radar remote sensing; image processing—visual and digital; classification—supervised and unsupervised',
      'GIS: geographic data types; spatial and non-spatial data; raster and vector data; principal functions of GIS; data capture, geographic analysis, scanning, data conversion; DBMS; geo-relational data model; topological data structure; attribute data management; Digital Elevation Model (DEM)',
      'Geo-referencing and its importance; spatial data integration (digitisation)—point, line, polygon; map design/layout and production; import and export of maps in various formats',
      'Satellite data and its types; sources of satellite data (Google Earth, USGS, GLCF etc.); downloading satellite imagery',
      'GIS software (including open-source); creating shapefiles; geo-referencing and digitisation in software; attribute data entry and field manipulation']}});

/* Old-syllabus Economic Geography (GEOG502T) is also listed in the current BA Semester V. */
S.levels.forEach(function(lv){ if (lv.id !== 'ba') return; lv.sems.forEach(function(sm){
  if (sm.n === 'V') sm.p.push(['ob_eco', 'TH']);
}); });

S.levels.push({
  id:'ba-old', old:true,
  hi:'BA 5th और 6th सेमेस्टर ओल्ड सिलेबस', en:'BA 5th & 6th Semester Old Syllabus',
  sems:[
    {n:'V', t:{hi:'NEP-2020 (बैच 2022-25)', en:'NEP-2020 (batches 2022-25)'}, p:[['ob_ind','TH'],['ob_eco','TH']]},
    {n:'VI', t:{hi:'NEP-2020 (बैच 2022-25)', en:'NEP-2020 (batches 2022-25)'}, p:[['ob_tho','TH'],['ob_agr','TH'],['ob_rsg','PR']]}
  ],
  notes:{hi:['NEP-2020 योजना: हर सेमेस्टर में दो सैद्धान्तिक पेपर (4-4 क्रेडिट), एक प्रायोगिक (2 क्रेडिट) और एक सर्वेक्षण/शोध परियोजना (4 क्रेडिट)। सैद्धान्तिक पेपर में 25 अंक आंतरिक मूल्यांकन और 75 अंक सत्रांत परीक्षा।'],
         en:['NEP-2020 scheme: each semester has two theory papers (4 credits each), one practical (2 credits) and one survey/research project (4 credits). Theory papers carry 25 marks internal assessment and 75 marks end-term exam.']},
  srcs:[
    {hi:'NEP-2020 कॉमन मिनिमम सिलेबस (UG भूगोल, 2021)', en:'NEP-2020 Common Minimum Syllabus (UG Geography, 2021)', url:'https://cdnbbsr.s3waas.gov.in/s39ed9328611fe3f45b3cce8ffe386ee97/uploads/2025/02/202502051549260378.pdf'}
  ]
});
})(window.BHUGOL.SYL);
