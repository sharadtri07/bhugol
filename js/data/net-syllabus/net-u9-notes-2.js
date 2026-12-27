/* NET इकाई 9 (भौगोलिक तकनीकें): अध्ययन नोट्स, टॉपिक 8–14। मौलिक लेखन; हर टॉपिक हर भाषा में कम से कम 150 शब्द का परिचय और उसके बाद अधिकतम 700 शब्द।
 * चिह्न और बनावट net-u1-notes-1.js जैसी: BHUGOL.NET_NOTES[इकाई-क्रम][टॉपिक-क्रम] = {hi, en}; क्रम net.js के items जैसा। */
window.BHUGOL = window.BHUGOL || {};
BHUGOL.NET_NOTES = BHUGOL.NET_NOTES || {};
BHUGOL.NET_NOTES[8] = (BHUGOL.NET_NOTES[8] || []).concat([

/* 8. भू-संदर्भन (निर्देशांक पद्धति, मानचित्र प्रक्षेप एवं डेटम) */
{hi:`## परिचय
स्कैन किया हुआ नक्शा कंप्यूटर के लिए केवल एक तस्वीर है; उसे यह नहीं पता कि तस्वीर देहरादून की है या दिल्ली की। भू-संदर्भन वह काम है जो तस्वीर के हर बिंदु को पृथ्वी के असली स्थान से बाँध देता है। पर पृथ्वी गोल-सी है, स्क्रीन समतल; पृथ्वी ऊबड़-खाबड़ है, गणित को चिकनी सतह चाहिए। इसलिए तीन बातें तय करनी पड़ती हैं। पहली, पृथ्वी को किस चिकनी आकृति से मिलाएँ: यह डेटम है। दूसरी, स्थान को किन अंकों से लिखें: यह निर्देशांक पद्धति है। तीसरी, गोल सतह को समतल पर कैसे उतारें: यह प्रक्षेप है। इन तीनों में से एक भी ग़लत हो तो परतें एक-दूसरे पर नहीं बैठतीं और सड़क नदी में दिखने लगती है। इस टॉपिक में हम तीनों को क्रम से समझेंगे, UTM पद्धति और उसके क्षेत्र की गणना करेंगे तथा भू-संदर्भन के व्यावहारिक चरण पढ़ेंगे। हर चरण के साथ एक छोटा उदाहरण दिया गया है, ताकि सूत्र रटना न पड़े और बात समझ में आ जाए।
## पृथ्वी का आकार
| सतह | अर्थ |
| स्थलाकृति | असली ऊबड़-खाबड़ ज़मीन |
| जियोइड | औसत समुद्र तल को महाद्वीपों के नीचे बढ़ाने पर बनी सतह |
| दीर्घवृत्ताभ (एलिप्सॉइड) | गणित की चिकनी आकृति, ध्रुवों पर चपटी |
## डेटम
डेटम दीर्घवृत्ताभ को पृथ्वी से जोड़ने का ढंग है।
- स्थानीय डेटम: एक क्षेत्र के लिए ठीक। भारत का पुराना डेटम एवरेस्ट 1830 दीर्घवृत्ताभ पर था; आरंभ बिंदु कल्याणपुर।
- वैश्विक डेटम: WGS 84, जो पृथ्वी के द्रव्यमान केंद्र पर टिका है; GPS इसी को लेता है।
दोनों के बीच वही स्थान कई सौ मीटर तक खिसका दिख सकता है। ऊँचाई के लिए ऊर्ध्वाधर डेटम अलग होता है, प्रायः औसत समुद्र तल।
## निर्देशांक पद्धति
- भौगोलिक: अक्षांश और देशांतर, अंश में। 1° अक्षांश लगभग 111 किमी है; 1° देशांतर भूमध्य रेखा पर 111 किमी और ध्रुव पर शून्य।
- प्रक्षेपित: X और Y, मीटर में; दूरी और क्षेत्रफल नापने योग्य।
## मानचित्र प्रक्षेप
कोई प्रक्षेप आकृति, क्षेत्रफल, दूरी और दिशा चारों को एक साथ सही नहीं रख सकता।
| गुण | क्या सही | उदाहरण |
| यथाकृतिक (कन्फ़ॉर्मल) | छोटे क्षेत्र की आकृति | मर्केटर |
| समक्षेत्र | क्षेत्रफल | मॉलवाइड, लैम्बर्ट समक्षेत्र |
| समदूरस्थ | केंद्र से दूरी | दिगंशीय समदूरस्थ |
सतह के आधार पर: बेलनाकार (भूमध्यरेखीय), शंक्वाकार (मध्य अक्षांश) और दिगंशीय (ध्रुवीय)। मर्केटर पर सीधी रेखा स्थिर दिशा (लॉक्सोड्रोम) है, पर ग्रीनलैंड अफ्रीका जितना दिखता है, जबकि अफ्रीका लगभग 14 गुना बड़ा है।
## UTM पद्धति
पृथ्वी को 6° चौड़े 60 क्षेत्रों में बाँटा गया है, 180° पश्चिम से पूर्व की ओर।
क्षेत्र संख्या = (देशांतर + 180) ÷ 6 का पूर्णांक + 1।
उदाहरण: देहरादून लगभग 78° पूर्व। (78.03 + 180) ÷ 6 = 43.005; पूर्णांक 43, इसलिए क्षेत्र 44। भारत मोटे तौर पर क्षेत्र 42 से 47 तक है। केंद्रीय मध्याह्न रेखा का मापक गुणक 0.9996 और कृत्रिम पूर्वाभिमुख मान 5,00,000 मीटर है।
## भू-संदर्भन के चरण
1. नक्शे और धरती दोनों पर पहचाने जाने वाले नियंत्रण बिंदु (GCP) चुनें: सड़क का चौराहा, पुल।
2. बिंदु पूरे नक्शे में फैलाएँ, एक कोने में नहीं।
3. उनके निर्देशांक दें।
4. रूपांतरण चुनें: प्रथम क्रम के लिए कम से कम 3 बिंदु, द्वितीय के लिए 6।
5. RMS त्रुटि देखें; प्रायः आधे से एक पिक्सेल तक ठीक मानी जाती है।
6. पुनर्प्रतिचयन (रीसैंपलिंग): निकटतम पड़ोसी, द्विरेखीय या क्यूबिक।
वर्गीकृत चित्र पर निकटतम पड़ोसी लें, क्योंकि वह वर्ग के अंक नहीं बदलता।
## परीक्षा बिंदु
- EPSG:4326 = WGS 84 भौगोलिक निर्देशांक।
- वितरण मानचित्र के लिए समक्षेत्र प्रक्षेप चुनें।
## अभ्यास
प्रश्न 1. 88° पूर्व किस UTM क्षेत्र में है? उत्तर: 45।
प्रश्न 2. GPS का डेटम? उत्तर: WGS 84।`,
en:`## Introduction
To a computer a scanned map is only a picture; it does not know whether the picture is of Dehradun or of Delhi. Georeferencing is the work that ties each point of the picture to its real place on the earth. But the earth is roundish and the screen flat; the earth is rough and mathematics wants a smooth surface. So three things have to be settled. First, with what smooth figure to match the earth: this is the datum. Second, in what numbers to write a place: this is the coordinate system. Third, how to bring a round surface on to a flat one: this is the projection. If even one of the three is wrong the layers do not sit on one another and a road begins to appear in the river. In this topic we shall understand the three in order, reckon the UTM system and its zones, and read the practical steps of georeferencing.
## The figure of the earth
| Surface | Meaning |
| Topography | The real rough ground |
| Geoid | The surface made by extending mean sea level beneath the continents |
| Ellipsoid | The smooth figure of mathematics, flattened at the poles |
## Datum
A datum is the way of tying the ellipsoid to the earth.
- Local datum: right for one area. The old datum of India was on the Everest 1830 ellipsoid; its origin was Kalianpur.
- Global datum: WGS 84, which rests on the centre of mass of the earth; GPS uses this.
Between the two the same place may appear shifted by up to some hundreds of metres. For height there is a separate vertical datum, mostly mean sea level.
## Coordinate system
- Geographic: latitude and longitude, in degrees. 1° of latitude is about 111 km; 1° of longitude is 111 km at the equator and zero at the pole.
- Projected: X and Y, in metres; fit for measuring distance and area.
## Map projection
No projection can keep shape, area, distance and direction all four right together.
| Property | What is right | Example |
| Conformal | Shape of small areas | Mercator |
| Equal-area | Area | Mollweide, Lambert equal-area |
| Equidistant | Distance from the centre | Azimuthal equidistant |
By surface: cylindrical (equatorial), conical (middle latitudes) and azimuthal (polar). On the Mercator a straight line is of constant direction (loxodrome), but Greenland looks as large as Africa, while Africa is about 14 times larger.
## The UTM system
The earth is divided into 60 zones, each 6° wide, going east from 180° west.
Zone number = the whole number of (longitude + 180) ÷ 6, plus 1.
Example: Dehradun is at about 78° east. (78.03 + 180) ÷ 6 = 43.005; the whole number is 43, so the zone is 44. India is broadly from zone 42 to 47. The scale factor of the central meridian is 0.9996 and the false easting 500,000 metres.
## Steps of georeferencing
1. Choose control points (GCP) that can be recognised both on the map and on the ground: a road crossing, a bridge.
2. Spread the points over the whole map and not in one corner.
3. Give their coordinates.
4. Choose the transformation: at least 3 points for the first order, 6 for the second.
5. See the RMS error; up to half or one pixel is mostly taken as good.
6. Resampling: nearest neighbour, bilinear or cubic.
Use nearest neighbour on a classified image, because it does not change the numbers of the classes.
## Points for the examination
- EPSG:4326 = WGS 84 geographic coordinates.
- Choose an equal-area projection for a distribution map.
## Practice
Question 1. In which UTM zone is 88° east? Answer: 45.
Question 2. What is the datum of GPS? Answer: WGS 84.`},

/* 9. GIS के अनुप्रयोग (विषयक मानचित्रकला, स्थानिक निर्णय सहायता तंत्र) */
{hi:`## परिचय
सुबह मोबाइल पर खाना मँगाते समय जो आदमी नक्शे पर चलता दिखता है, वह GIS का उपयोग है; और चक्रवात से पहले किन गाँवों को ख़ाली कराना है, यह तय करने में भी वही GIS है। पहले प्रयोग में सुविधा है, दूसरे में जीवन। GIS के अनुप्रयोगों को दो बड़े समूहों में समझा जा सकता है। एक, विषयक मानचित्रकला, जिसमें आँकड़े को इस तरह दिखाया जाता है कि प्रतिरूप आँखों के सामने आ जाए। दूसरा, स्थानिक निर्णय सहायता तंत्र (SDSS), जिसमें कंप्यूटर कई विकल्पों को कसौटियों पर तौलकर बताता है कि किस विकल्प का क्या परिणाम होगा। ध्यान रहे, यह तंत्र निर्णय में सहायता करता है, निर्णय नहीं लेता; अंतिम ज़िम्मेदारी मनुष्य की है। इस टॉपिक में हम दोनों को, उनके अंगों, बहु-कसौटी विधि की गणना और भारत के वास्तविक उदाहरणों सहित पढ़ेंगे और अंत में नैतिक प्रश्नों पर भी ध्यान देंगे। गणना वाला उदाहरण स्वयं करके देखिए; तभी समझ आएगा कि भार बदलने से निर्णय कैसे पलट जाता है।
## 1. विषयक मानचित्रकला
GIS ने तीन बदलाव किए:
- गति: आँकड़ा बदला तो नक्शा तुरंत बदला।
- प्रयोग: वर्गों की संख्या और विधि बदलकर देखना आसान।
- अंतःक्रिया: क्लिक करने पर पूरी जानकारी।
जाक बर्तें ने दृश्य चर बताए: स्थिति, आकार, आकृति, मान (हल्का-गहरा), रंग, दिशा और बनावट। नियम सरल है: मात्रा के लिए आकार और मान, प्रकार के लिए रंग और आकृति।
## 2. स्थानिक निर्णय सहायता तंत्र
| अंग | काम |
| आँकड़ा आधार | परतें और तालिकाएँ |
| मॉडल आधार | गणना के नियम, जैसे बाढ़ मॉडल |
| ज्ञान आधार | विशेषज्ञों के नियम और भार |
| उपयोगकर्ता पटल | प्रश्न पूछना, परिणाम देखना |
साधारण GIS बताता है ‘क्या कहाँ है’; SDSS पूछता है ‘यदि ऐसा करें तो क्या होगा’।
यह उन समस्याओं के लिए है जो आधी सुलझी होती हैं: कुछ भाग गणित से हल होता है, कुछ मूल्य और अनुभव से।
## बहु-कसौटी मूल्यांकन
1. लक्ष्य तय करें: कूड़ा निपटान की जगह।
2. बाधाएँ हटाएँ: नदी से 500 मीटर के भीतर नहीं।
3. कारकों को एक मापनी (0 से 10) पर लाएँ।
4. भार दें; कुल भार 1।
5. गुणा करके जोड़ें और क्रम लगाएँ।
| कारक | भार | स्थल अ | स्थल ब |
| सड़क से निकटता | 0.4 | 9 | 5 |
| आबादी से दूरी | 0.4 | 4 | 9 |
| मिट्टी | 0.2 | 6 | 6 |
| योग | 1.0 | 6.4 | 6.8 |
स्थल ब आगे है। पर यदि सड़क का भार 0.6 और आबादी का 0.2 कर दें तो अ को 7.4 और ब को 6.0 मिलते हैं। इसलिए भार बदलकर जाँचना (संवेदनशीलता विश्लेषण) ज़रूरी है। भार निकालने की प्रसिद्ध विधि थॉमस साटी की AHP है, जिसमें दो-दो कारकों की तुलना करते हैं।
## अनुप्रयोग के क्षेत्र
- आपदा: भूस्खलन और बाढ़ जोखिम मानचित्र, निकासी मार्ग।
- कृषि: फसल अनुमान, मृदा स्वास्थ्य, सिंचाई।
- नगर: संपत्ति कर, यातायात, नाली।
- स्वास्थ्य: रोग के समूह, अस्पताल की पहुँच।
- वन: आग की चेतावनी, गलियारे।
- व्यापार: दुकान की जगह, सामान पहुँचाने का मार्ग।
## भारत के उदाहरण
- पीएम गति शक्ति राष्ट्रीय मास्टर प्लान (2021): अनेक मंत्रालयों की परतें एक मंच पर।
- स्वामित्व योजना: ड्रोन से गाँव की आबादी भूमि का मानचित्र और संपत्ति कार्ड।
- भुवन: ISRO का भू-पोर्टल।
- ग्राम मानचित्र: पंचायत की योजना के लिए।
## सीमाएँ और नैतिकता
आँकड़ा अधूरा हो तो निर्णय भी अधूरा होगा। भार में छिपा पक्षपात सुंदर नक्शे के पीछे छिप सकता है। मोबाइल की स्थिति से व्यक्ति की निजता टूट सकती है। इसलिए स्थानीय लोगों की भागीदारी वाला GIS (PPGIS) महत्वपूर्ण है।
## परीक्षा बिंदु
- SDSS निर्णय लेने वाले की जगह नहीं लेता।
- AHP = विश्लेषणात्मक पदानुक्रम प्रक्रिया।
## अभ्यास
प्रश्न 1. भार बदलकर परिणाम जाँचना क्या है? उत्तर: संवेदनशीलता विश्लेषण।
प्रश्न 2. मृदा के प्रकार के लिए कौन-सा दृश्य चर ठीक है? उत्तर: रंग।`,
en:`## Introduction
The man who is seen moving on the map when you order food on a mobile in the morning is a use of GIS; and in deciding which villages are to be emptied before a cyclone it is the same GIS. In the first use there is convenience, in the second there is life. The applications of GIS can be understood in two large groups. One is thematic cartography, in which data are shown in such a way that the pattern comes before the eyes. The other is the spatial decision support system (SDSS), in which the computer weighs many choices by tests and tells what the result of each choice will be. Remember that this system helps in a decision and does not take it; the final responsibility is that of human beings. In this topic we shall read both, with their parts, the reckoning of the multi-criteria method and real examples from India, and at the end look at questions of ethics as well.
## 1. Thematic cartography
GIS has made three changes:
- Speed: when the data change the map changes at once.
- Trial: it is easy to see the effect of changing the number and method of classes.
- Interaction: full information on a click.
Jacques Bertin described visual variables: position, size, shape, value (light and dark), colour, direction and texture. The rule is simple: size and value for quantity, colour and shape for kind.
## 2. The spatial decision support system
| Part | Work |
| Database | Layers and tables |
| Model base | Rules of reckoning, such as a flood model |
| Knowledge base | Rules and weights of experts |
| User interface | Asking questions, seeing results |
An ordinary GIS tells ‘what is where’; an SDSS asks ‘what will happen if we do this’.
It is for problems that are half structured: some part is solved by mathematics, some by values and experience.
## Multi-criteria evaluation
1. Fix the aim: a place for disposing of waste.
2. Remove the constraints: not within 500 metres of the river.
3. Bring the factors to one scale (0 to 10).
4. Give weights; the total of weights is 1.
5. Multiply, add and put in order.
| Factor | Weight | Site A | Site B |
| Nearness to road | 0.4 | 9 | 5 |
| Distance from settlement | 0.4 | 4 | 9 |
| Soil | 0.2 | 6 | 6 |
| Sum | 1.0 | 6.4 | 6.8 |
Site B is ahead. But if the weight of the road is made 0.6 and of settlement 0.2, A gets 7.4 and B 6.0. So it is necessary to test by changing the weights (sensitivity analysis). A famous way of finding weights is the AHP of Thomas Saaty, in which factors are compared two by two.
## Fields of application
- Disaster: maps of landslide and flood risk, evacuation routes.
- Farming: crop estimates, soil health, irrigation.
- Town: property tax, traffic, drains.
- Health: clusters of disease, access to hospital.
- Forest: warning of fire, corridors.
- Trade: the place of a shop, delivery routes.
## Examples from India
- PM Gati Shakti National Master Plan (2021): the layers of many ministries on one platform.
- SVAMITVA scheme: mapping of the inhabited land of villages by drone, and property cards.
- Bhuvan: the geoportal of ISRO.
- Gram Manchitra: for the planning of panchayats.
## Limits and ethics
If the data are incomplete the decision too will be incomplete. Bias hidden in the weights may hide behind a beautiful map. The privacy of a person may be broken by the location of the mobile. So GIS with the participation of local people (PPGIS) is important.
## Points for the examination
- An SDSS does not take the place of the decision maker.
- AHP = analytic hierarchy process.
## Practice
Question 1. What is testing the result by changing weights? Answer: Sensitivity analysis.
Question 2. Which visual variable is right for kinds of soil? Answer: Colour.`},

/* 10. सुदूर संवेदन के मूल तत्व (विद्युत-चुंबकीय स्पेक्ट्रम, संवेदक एवं प्लेटफ़ॉर्म, विभेदन एवं उसके प्रकार, वायु फोटो एवं उपग्रह प्रतिबिंब निर्वचन के तत्व, फोटोग्राममिति) */
{hi:`## परिचय
आप किसी आम को छुए बिना बता देते हैं कि वह पका है, क्योंकि उसका रंग आपकी आँख तक पहुँचता है। सुदूर संवेदन भी यही करता है: वस्तु को छुए बिना, उससे आई ऊर्जा को मापकर उसके बारे में जानकारी लेना। अंतर इतना है कि आँख केवल दृश्य प्रकाश देखती है, जबकि उपग्रह का संवेदक अवरक्त और सूक्ष्मतरंग भी ‘देख’ लेता है। इसी कारण वह सूखती फसल को पीली पड़ने से पहले पहचान सकता है और बादलों के पार बाढ़ का पानी नाप सकता है। हर वस्तु अलग तरंगदैर्घ्य को अलग मात्रा में लौटाती है; यही उसकी पहचान है, जैसे मनुष्य के हस्ताक्षर। इस टॉपिक में हम विद्युत-चुंबकीय स्पेक्ट्रम, ऊर्जा की यात्रा, संवेदक और प्लेटफ़ॉर्म, चार प्रकार के विभेदन, चित्र पढ़ने के आठ तत्व और फोटोग्राममिति का मूल सूत्र हल किए गए उदाहरणों के साथ पढ़ेंगे। परीक्षा की दृष्टि से यह इस इकाई का सबसे बड़ा टॉपिक है, इसलिए हर भाग को अलग-अलग पढ़कर अंत में आपस में जोड़िए।
## ऊर्जा की यात्रा
सूर्य → वायुमंडल → वस्तु → वायुमंडल → संवेदक → भू-केंद्र → चित्र → उपयोग। निष्क्रिय संवेदक सूर्य या वस्तु की अपनी ऊर्जा लेते हैं; सक्रिय (रडार, लिडार) अपनी ऊर्जा भेजते हैं और रात में भी काम करते हैं।
## स्पेक्ट्रम के उपयोगी भाग
| भाग | तरंगदैर्घ्य | उपयोग |
| दृश्य | 0.4 से 0.7 माइक्रोमीटर | जल, नगर |
| निकट अवरक्त | 0.7 से 1.3 | स्वस्थ वनस्पति |
| लघुतरंग अवरक्त | 1.3 से 3 | नमी, हिम-बादल भेद |
| तापीय अवरक्त | 8 से 14 | सतह का तापमान, आग |
| सूक्ष्मतरंग | 1 मिमी से 1 मीटर | बादल के पार, बाढ़ |
जिन तरंगों को वायुमंडल आसानी से जाने देता है, वे ‘वायुमंडलीय खिड़की’ हैं। रैले प्रकीर्णन छोटी तरंगों को अधिक बिखेरता है, इसलिए आकाश नीला है।
## वर्णक्रमी हस्ताक्षर
स्वस्थ पत्ती लाल प्रकाश सोखती और निकट अवरक्त लौटाती है। साफ़ जल निकट अवरक्त सोख लेता है, इसलिए काला दिखता है। मानक आभासी रंग चित्र (FCC) में स्वस्थ वनस्पति लाल दिखती है।
## प्लेटफ़ॉर्म और कक्षा
- भूमि: क्रेन, हाथ का यंत्र। वायु: ड्रोन, विमान। अंतरिक्ष: उपग्रह।
- सूर्य-तुल्यकालिक ध्रुवीय कक्षा: लगभग 500 से 900 किमी; रोज़ एक ही स्थानीय समय पर, जैसे लैंडसैट।
- भू-स्थिर कक्षा: 35,786 किमी; एक ही भाग पर लगातार, जैसे INSAT।
संवेदक: आर-पार झाड़ने वाला (व्हिस्कब्रूम) और पंक्ति में लेने वाला (पुशब्रूम)।
## चार विभेदन
| प्रकार | प्रश्न |
| स्थानिक | सबसे छोटी वस्तु कितनी? |
| वर्णक्रमी | कितने और कितने पतले बैंड? |
| रेडियोमीट्रिक | चमक के कितने स्तर? |
| कालिक | कितने दिन बाद फिर वही जगह? |
रेडियोमीट्रिक: 8 बिट = 2⁸ = 256 स्तर; 10 बिट = 1,024। सब विभेदन एक साथ ऊँचे नहीं हो सकते; अधिक सूक्ष्म चित्र प्रायः कम क्षेत्र ढकता है।
## निर्वचन के तत्व
1. आभा या रंग। 2. आकृति। 3. आकार। 4. प्रतिरूप: बाग़ की क़तारें। 5. गठन: घास चिकनी, जंगल खुरदरा। 6. छाया: ऊँचाई का संकेत। 7. स्थिति। 8. साहचर्य: खेल का मैदान पास हो तो बड़ा भवन विद्यालय हो सकता है।
## फोटोग्राममिति
यह चित्र से सही माप लेने का विज्ञान है।
मापक = फ़ोकस दूरी ÷ भूमि से ऊँचाई (f ÷ (H − h))।
उदाहरण: f = 150 मिमी = 0.15 मीटर, विमान समुद्र तल से 3,500 मीटर, भूमि 500 मीटर। मापक = 0.15 ÷ 3,000 = 1:20,000।
त्रिविम दृश्य के लिए आगे-पीछे के चित्रों में लगभग 60% और पट्टियों के बीच 20 से 30% ढकाव रखते हैं। ऊँची वस्तु केंद्र से बाहर की ओर झुकी दिखती है; यह उच्चावच विस्थापन है। दो चित्रों में एक ही बिंदु का आभासी खिसकाव लंबन (पैरेलैक्स) है, जिससे ऊँचाई निकलती है।
## परीक्षा बिंदु
- NDVI = (NIR − लाल) ÷ (NIR + लाल), मान −1 से +1।
- लैंडसैट 1972 में और IRS-1A 1988 में छोड़े गए।
## अभ्यास
प्रश्न 1. NIR 0.5 और लाल 0.1 हो तो NDVI? उत्तर: 0.67।
प्रश्न 2. बादल में बाढ़ देखने को कौन-सा संवेदक? उत्तर: रडार।`,
en:`## Introduction
You can tell that a mango is ripe without touching it, because its colour reaches your eye. Remote sensing does the same: it gets information about a thing without touching it, by measuring the energy that comes from it. The only difference is that the eye sees visible light alone, while the sensor of a satellite can ‘see’ infrared and microwaves too. For this reason it can recognise a drying crop before it turns yellow and measure flood water through clouds. Every thing sends back different wavelengths in different amounts; this is its identity, like the signature of a person. In this topic we shall read, with worked examples, the electromagnetic spectrum, the journey of energy, sensors and platforms, four kinds of resolution, the eight elements of reading an image and the basic formula of photogrammetry. From the point of view of the examination this is the largest topic of the unit, so read each part separately and join them together at the end.
## The journey of energy
Sun → atmosphere → object → atmosphere → sensor → ground station → image → use. Passive sensors take the energy of the sun or of the thing itself; active ones (radar, LiDAR) send their own energy and work at night too.
## Useful parts of the spectrum
| Part | Wavelength | Use |
| Visible | 0.4 to 0.7 micrometre | Water, town |
| Near infrared | 0.7 to 1.3 | Healthy vegetation |
| Shortwave infrared | 1.3 to 3 | Moisture, telling snow from cloud |
| Thermal infrared | 8 to 14 | Surface temperature, fire |
| Microwave | 1 mm to 1 metre | Through cloud, flood |
Waves that the atmosphere lets pass easily are ‘atmospheric windows’. Rayleigh scattering scatters short waves more, and so the sky is blue.
## Spectral signature
A healthy leaf absorbs red light and sends back near infrared. Clear water absorbs near infrared, so it looks black. In a standard false colour composite (FCC) healthy vegetation looks red.
## Platforms and orbits
- Ground: crane, hand instrument. Air: drone, aircraft. Space: satellite.
- Sun-synchronous polar orbit: about 500 to 900 km; each day at one local time, such as Landsat.
- Geostationary orbit: 35,786 km; always over one part, such as INSAT.
Sensors: that which sweeps across (whiskbroom) and that which takes a row (pushbroom).
## Four resolutions
| Kind | Question |
| Spatial | How large is the smallest thing? |
| Spectral | How many bands and how narrow? |
| Radiometric | How many levels of brightness? |
| Temporal | After how many days the same place again? |
Radiometric: 8 bit = 2⁸ = 256 levels; 10 bit = 1,024. All resolutions cannot be high together; a finer image mostly covers less area.
## Elements of interpretation
1. Tone or colour. 2. Shape. 3. Size. 4. Pattern: the rows of an orchard. 5. Texture: grass is smooth, forest rough. 6. Shadow: a sign of height. 7. Site. 8. Association: if a playground is near, a large building may be a school.
## Photogrammetry
This is the science of taking right measurements from pictures.
Scale = focal length ÷ height above ground (f ÷ (H − h)).
Example: f = 150 mm = 0.15 metre, aircraft 3,500 metres above sea level, ground 500 metres. Scale = 0.15 ÷ 3,000 = 1:20,000.
For a stereo view an overlap of about 60% is kept between one photograph and the next, and 20 to 30% between strips. A high thing seems to lean outward from the centre; this is relief displacement. The apparent shift of one point in two pictures is parallax, from which height is found.
## Points for the examination
- NDVI = (NIR − red) ÷ (NIR + red), values from −1 to +1.
- Landsat was launched in 1972 and IRS-1A in 1988.
## Practice
Question 1. What is the NDVI if NIR is 0.5 and red 0.1? Answer: 0.67.
Question 2. Which sensor sees a flood through cloud? Answer: Radar.`},

/* 11. वायु फोटोचित्रों के प्रकार */
{hi:`## परिचय
किसी ऊँची इमारत की छत से नीचे झाँकिए: ठीक नीचे खड़ी कार की केवल छत दिखती है, पर दूर खड़ी कार का दरवाज़ा भी दिख जाता है और उसके पीछे की सड़क क्षितिज तक चली जाती है। कैमरे का कोण बदलते ही वही दुनिया अलग दिखने लगती है। वायु फोटोचित्रों का वर्गीकरण मुख्यतः इसी कोण पर टिका है। सीधा नीचे देखता कैमरा नक्शे जैसा चित्र देता है, जिससे माप लिया जा सकता है; तिरछा कैमरा बड़ा क्षेत्र और परिचित दृश्य देता है, पर माप कठिन हो जाता है। कोण के अलावा फ़िल्म या संवेदक, लेंस का दृश्य कोण और मापक भी वर्गीकरण के आधार हैं। आज ड्रोन ने इस पुराने विषय को फिर नया कर दिया है, क्योंकि अब गाँव का युवा भी वायु फोटो ले सकता है। इस टॉपिक में हम सभी प्रकार, उनकी पहचान, लाभ-सीमा, चित्र के किनारे लिखी सूचनाएँ, नक्शे से अंतर और उड़ान की योजना की एक छोटी गणना पढ़ेंगे।
## कैमरे के अक्ष के आधार पर
| प्रकार | अक्ष का झुकाव | पहचान |
| ऊर्ध्वाधर | 3° तक | क्षितिज नहीं, माप योग्य |
| निम्न तिर्यक | लगभग 15° से 30° | क्षितिज नहीं दिखता |
| उच्च तिर्यक | लगभग 60° | क्षितिज दिखता है |
| अभिसारी | दो कैमरे एक क्षेत्र पर | त्रिविम दृश्य |
| त्रिमुखी (ट्राइमेट्रोगॉन) | एक ऊर्ध्वाधर, दो तिर्यक | क्षितिज से क्षितिज तक |
याद रखने का सूत्र: ‘उच्च तिर्यक में क्षितिज भी ऊँचाई पर दिखता है।’ वर्गाकार ज़मीन ऊर्ध्वाधर चित्र में लगभग वर्ग, निम्न तिर्यक में समलंब और उच्च तिर्यक में बहुत सिकुड़ा समलंब दिखती है।
## दृश्य कोण के आधार पर
| लेंस | कोण | उपयोग |
| सँकरा | 60° से कम | बड़ा मापक, नगर |
| सामान्य | लगभग 60° | सामान्य मानचित्रण |
| चौड़ा | लगभग 90° | स्थलाकृतिक काम |
| अति चौड़ा | लगभग 120° | छोटा मापक, समतल क्षेत्र |
## फ़िल्म या संवेदक के आधार पर
- पैनक्रोमैटिक (श्वेत-श्याम): सस्ता, आकृति साफ़।
- वास्तविक रंग: आँख जैसा।
- अवरक्त श्वेत-श्याम: जल काला, वनस्पति उजली।
- आभासी रंग अवरक्त: स्वस्थ फसल लाल, बीमार फसल फीकी।
- तापीय: गर्मी का चित्र, जंगल की आग।
- बहु-वर्णक्रमी: एक ही क्षेत्र कई बैंड में।
## मापक के आधार पर
बड़ा (1:5,000 से 1:20,000): भवन और पेड़ तक। मध्यम (1:20,000 से 1:50,000): गाँव, भूमि उपयोग। छोटा (1:50,000 से छोटा): भू-आकृति और भूविज्ञान।
## ऊर्ध्वाधर बनाम तिर्यक
| बात | ऊर्ध्वाधर | तिर्यक |
| ढका क्षेत्र | कम | अधिक |
| मापक | लगभग समान | आगे बड़ा, पीछे छोटा |
| मानचित्रण | उपयुक्त | कठिन |
| साधारण पाठक | कम परिचित | आसान |
| छिपा भाग | कम | पहाड़ के पीछे अधिक |
## चित्र के किनारे क्या लिखा होता है
आधार चिह्न (फ़िड्यूशियल मार्क), उड़ान संख्या, चित्र क्रमांक, तिथि और समय, ऊँचाई, फ़ोकस दूरी। आमने-सामने के आधार चिह्न मिलाने से मुख्य बिंदु (प्रिंसिपल पॉइंट) मिलता है। जहाँ कैमरे के ठीक नीचे की साहुल रेखा चित्र को छूती है, वह नादिर है। पूर्ण ऊर्ध्वाधर चित्र में दोनों एक ही बिंदु हैं।
## वायु फोटो और मानचित्र
फोटो केंद्रीय प्रक्षेप है, इसलिए मापक ऊँचाई के साथ बदलता है; मानचित्र लंबकोणीय प्रक्षेप है और मापक एक-सा। झुकाव और उच्चावच की त्रुटि हटाने पर बना चित्र ऑर्थोफोटो कहलाता है, जिस पर नक्शे की तरह माप लिया जा सकता है। कई चित्र जोड़ने पर मोज़ेक बनता है।
## गणना: कितने चित्र लगेंगे
चित्र 23 × 23 सेमी, मापक 1:20,000। एक भुजा = 0.23 × 20,000 = 4,600 मीटर। 60% ढकाव पर हर नया चित्र 40% आगे बढ़ता है: 1,840 मीटर। 18.4 किमी लंबी पट्टी में 10 अंतराल होंगे; दोनों छोर ढकने को एक-दो चित्र अधिक लें।
## परीक्षा बिंदु
- नादार (1858) ने पेरिस के ऊपर गुब्बारे से पहला वायु फोटो लिया, ऐसा माना जाता है।
- भारत में ड्रोन के लिए ड्रोन नियम, 2021 लागू हैं; उड़ाने से पहले अनुमति क्षेत्र देखना आवश्यक है।
## अभ्यास
प्रश्न 1. चित्र में क्षितिज दिख रहा है, प्रकार? उत्तर: उच्च तिर्यक।
प्रश्न 2. फसल रोग पहचानने को कौन-सी फ़िल्म? उत्तर: आभासी रंग अवरक्त।`,
en:`## Introduction
Look down from the roof of a high building: only the roof of the car standing straight below is seen, but of the car standing far off the door too is seen, and the road behind it goes on to the horizon. As soon as the angle of the camera changes the same world begins to look different. The classification of aerial photographs rests mainly on this angle. A camera looking straight down gives a picture like a map, from which measurements can be taken; a slanting camera gives a large area and a familiar view, but measurement becomes hard. Apart from the angle, the film or sensor, the angle of view of the lens and the scale are also bases of classification. Today the drone has made this old subject new again, for now even a village youth can take an aerial photograph. In this topic we shall read all the kinds, how to know them, their gains and limits, the information written at the edge, the difference from a map and a small reckoning of flight planning.
## By the axis of the camera
| Kind | Tilt of the axis | How to know it |
| Vertical | Up to 3° | No horizon, fit for measuring |
| Low oblique | About 15° to 30° | Horizon not seen |
| High oblique | About 60° | Horizon is seen |
| Convergent | Two cameras on one area | Stereo view |
| Trimetrogon | One vertical, two oblique | From horizon to horizon |
A rule for remembering: ‘in the high oblique the horizon too is seen high up.’ A square piece of ground looks nearly square in a vertical photograph, a trapezium in the low oblique and a much narrowed trapezium in the high oblique.
## By the angle of view
| Lens | Angle | Use |
| Narrow | Less than 60° | Large scale, town |
| Normal | About 60° | General mapping |
| Wide | About 90° | Topographical work |
| Super wide | About 120° | Small scale, flat area |
## By film or sensor
- Panchromatic (black and white): cheap, shapes clear.
- True colour: like the eye.
- Black-and-white infrared: water black, vegetation bright.
- False colour infrared: healthy crops red, sick crops pale.
- Thermal: a picture of heat, forest fire.
- Multispectral: one area in many bands.
## By scale
Large (1:5,000 to 1:20,000): down to buildings and trees. Medium (1:20,000 to 1:50,000): villages, land use. Small (smaller than 1:50,000): landforms and geology.
## Vertical against oblique
| Point | Vertical | Oblique |
| Area covered | Less | More |
| Scale | Nearly uniform | Large in front, small behind |
| Mapping | Suitable | Hard |
| Ordinary reader | Less familiar | Easy |
| Hidden part | Less | More, behind hills |
## What is written at the edge of a photograph
Fiducial marks, flight number, photograph number, date and time, height, focal length. The principal point is found by joining opposite fiducial marks. The place where the plumb line straight below the camera touches the picture is the nadir. In a perfectly vertical photograph the two are one point.
## Aerial photograph and map
A photograph is a central projection, so its scale changes with height; a map is an orthogonal projection and its scale is uniform. A picture made by removing the errors of tilt and relief is called an orthophoto, on which measurements can be taken as on a map. A mosaic is made by joining many pictures.
## Reckoning: how many photographs are needed
Photograph 23 × 23 cm, scale 1:20,000. One side = 0.23 × 20,000 = 4,600 metres. With 60% overlap each new photograph moves 40% ahead: 1,840 metres. In a strip 18.4 km long there will be 10 gaps; take one or two photographs more to cover both ends.
## Points for the examination
- Nadar is held to have taken the first aerial photograph, from a balloon over Paris (1858).
- For drones in India the Drone Rules, 2021 are in force; it is necessary to see the zone of permission before flying.
## Practice
Question 1. The horizon is seen in the photograph; of what kind is it? Answer: High oblique.
Question 2. Which film for recognising crop disease? Answer: False colour infrared.`},

/* 12. अंकीय प्रतिबिंब प्रसंस्करण; सुदूर संवेदन प्रौद्योगिकी एवं बिग डेटा साझाकरण में विकास तथा भारत के प्राकृतिक संसाधन प्रबंधन में उनका अनुप्रयोग */
{hi:`## परिचय
उपग्रह से आया चित्र कच्चे अनाज जैसा है: उसमें सब कुछ है, पर खाने योग्य रूप में नहीं। वायुमंडल ने उसे धुँधला किया है, पृथ्वी के घूमने से वह तिरछा हो गया है और उसमें केवल अंक हैं, ‘धान’ या ‘जंगल’ नाम का कोई शब्द नहीं। अंकीय प्रतिबिंब प्रसंस्करण वह क्रम है जो इन अंकों को सुधारता, निखारता और अंत में अर्थ में बदलता है। दूसरी ओर, आज समस्या चित्रों की कमी नहीं, उनकी बाढ़ है। उपग्रह हर दिन इतना आँकड़ा भेजते हैं कि एक कंप्यूटर पर उसे रखना भी संभव नहीं; इसीलिए बिग डेटा, क्लाउड और मुक्त साझाकरण का युग आया। इस टॉपिक के दो भाग हैं। पहले हम प्रसंस्करण के चरण पढ़ेंगे: सुधार, संवर्धन, वर्गीकरण और शुद्धता की जाँच। फिर नई तकनीक, भारत के मंच तथा जल, वन, कृषि और खनिज प्रबंधन में उनके वास्तविक उपयोग देखेंगे। अंत में सीमाओं की चर्चा भी है, क्योंकि तकनीक जादू नहीं, एक औज़ार है।
## अंकीय चित्र क्या है
चित्र पिक्सेल की जाली है; हर पिक्सेल में चमक का अंक (DN) होता है। तीन बैंड को लाल, हरे, नीले में रखने पर रंगीन संयोजन बनता है।
## 1. पूर्व-प्रसंस्करण
- रेडियोमीट्रिक सुधार: संवेदक और वायुमंडल की त्रुटि, जैसे धारियाँ और धुंध।
- ज्यामितीय सुधार: नियंत्रण बिंदुओं से सही स्थान पर बिठाना।
## 2. संवर्धन
कंट्रास्ट खिंचाव का सूत्र: नया मान = (DN − न्यूनतम) ÷ (अधिकतम − न्यूनतम) × 255।
उदाहरण: न्यूनतम 60, अधिकतम 160, DN 110: (50 ÷ 100) × 255 = 127.5, लगभग 128।
- फ़िल्टर: निम्न-पास चिकना करता है, उच्च-पास किनारे उभारता है।
- बैंड अनुपात और सूचकांक: NDVI (वनस्पति), NDWI (जल), NDBI (निर्मित भूमि)।
## 3. वर्गीकरण
| आधार | पर्यवेक्षित | अपर्यवेक्षित |
| आरंभ | मनुष्य प्रशिक्षण नमूने देता है | कंप्यूटर स्वयं समूह बनाता है |
| विधि | अधिकतम संभाविता, रैंडम फ़ॉरेस्ट | K-मीन्स, ISODATA |
| कब | क्षेत्र परिचित हो | क्षेत्र अनजान हो |
अब वस्तु-आधारित वर्गीकरण और गहन अधिगम (डीप लर्निंग) भी चलते हैं।
## 4. शुद्धता की जाँच
त्रुटि आव्यूह में चित्र के वर्ग को ज़मीन के सत्य से मिलाते हैं। 100 बिंदुओं में 86 सही हों तो कुल शुद्धता 86% है। कप्पा गुणांक संयोग से हुए मेल को हटा देता है।
## प्रौद्योगिकी में विकास
- अति-सूक्ष्म चित्र: कार्टोसैट-3 (0.25 मीटर)।
- अति-वर्णक्रमी: सैकड़ों पतले बैंड।
- रडार: NISAR, NASA और ISRO का साझा उपग्रह, 30 जुलाई 2025 को छोड़ा गया; 2026 में इसके L और S बैंड आँकड़े आम उपयोग के लिए खुले।
- ड्रोन और छोटे उपग्रहों के समूह।
## बिग डेटा और साझाकरण
बिग डेटा के लक्षण: मात्रा, वेग, विविधता, सत्यता और मूल्य। नई पद्धति में आँकड़ा घर नहीं लाते, गणना को आँकड़े के पास भेजते हैं, जैसे गूगल अर्थ इंजन। 2008 में लैंडसैट संग्रह मुफ़्त होने से शोध बहुत बढ़ा। भारत के मंच: भुवन, भूनिधि, VEDAS और MOSDAC। 2023 की अंतरिक्ष नीति और 2022 की भू-स्थानिक नीति ने निजी क्षेत्र के लिए द्वार खोले।
## भारत में संसाधन प्रबंधन
| संसाधन | उपयोग |
| जल | जलाशय का फैलाव, हिम पिघलाव, भूजल संभावना |
| वन | वन स्थिति रिपोर्ट, आग की चेतावनी |
| कृषि | FASAL से फसल अनुमान, बीमा का आकलन |
| भूमि | बंजर भूमि एटलस, मरुस्थलीकरण |
| समुद्र | संभावित मत्स्य क्षेत्र की सूचना |
| खनिज | शैल की वर्णक्रमी पहचान |
## सीमाएँ
मानसून में बादल, छोटे और मिश्रित खेत, ज़मीनी जाँच की कमी, और गाँव तक सरल भाषा में सूचना न पहुँचना। आँकड़ा तभी संसाधन है जब निर्णय लेने वाले के हाथ में पहुँचे।
## परीक्षा बिंदु
- पर्यवेक्षित = प्रशिक्षण नमूने पहले।
- NDVI वनस्पति का, NDWI जल का सूचकांक है।
## अभ्यास
प्रश्न 1. K-मीन्स किस प्रकार का वर्गीकरण है? उत्तर: अपर्यवेक्षित।
प्रश्न 2. 200 में 170 बिंदु सही हों तो शुद्धता? उत्तर: 85%।`,
en:`## Introduction
An image from a satellite is like raw grain: everything is in it, but not in a form fit for eating. The atmosphere has made it hazy, the turning of the earth has made it slanting and it has only numbers, and no word such as ‘rice’ or ‘forest’. Digital image processing is the series of steps that corrects these numbers, improves them and at last turns them into meaning. On the other side, the problem today is not a want of images but a flood of them. Satellites send so much data each day that it is not possible even to keep it on one computer; and so the age of big data, cloud and free sharing has come. This topic has two parts. First we shall read the steps of processing: correction, enhancement, classification and testing of accuracy. Then we shall see new technology, the platforms of India and their real uses in managing water, forest, farming and minerals.
## What a digital image is
An image is a net of pixels; in each pixel there is a number of brightness (DN). A colour composite is made by putting three bands in red, green and blue.
## 1. Pre-processing
- Radiometric correction: errors of sensor and atmosphere, such as stripes and haze.
- Geometric correction: setting the image in its right place by control points.
## 2. Enhancement
Formula of contrast stretch: new value = (DN − minimum) ÷ (maximum − minimum) × 255.
Example: minimum 60, maximum 160, DN 110: (50 ÷ 100) × 255 = 127.5, about 128.
- Filter: low-pass smooths, high-pass brings out edges.
- Band ratios and indices: NDVI (vegetation), NDWI (water), NDBI (built-up land).
## 3. Classification
| Basis | Supervised | Unsupervised |
| Beginning | A person gives training samples | The computer makes groups by itself |
| Method | Maximum likelihood, random forest | K-means, ISODATA |
| When | The area is familiar | The area is unknown |
Object-based classification and deep learning too are now in use.
## 4. Testing accuracy
In an error matrix the class in the image is compared with the truth on the ground. If 86 out of 100 points are right the overall accuracy is 86%. The kappa coefficient takes out the agreement that came by chance.
## Developments in technology
- Very fine images: Cartosat-3 (0.25 metre).
- Hyperspectral: hundreds of narrow bands.
- Radar: NISAR, the joint satellite of NASA and ISRO, launched on 30 July 2025; its L and S band data were opened for general use in 2026.
- Drones and groups of small satellites.
## Big data and sharing
Marks of big data: volume, velocity, variety, veracity and value. In the new way the data are not brought home but the reckoning is sent to the data, as in Google Earth Engine. Research grew greatly when the Landsat archive became free in 2008. Platforms of India: Bhuvan, Bhoonidhi, VEDAS and MOSDAC. The Space Policy of 2023 and the Geospatial Policy of 2022 opened the door to the private sector.
## Resource management in India
| Resource | Use |
| Water | Spread of reservoirs, snow melt, prospects of groundwater |
| Forest | Report on the state of forests, warning of fire |
| Farming | Crop estimates by FASAL, assessment for insurance |
| Land | Wasteland atlas, desertification |
| Sea | Information on potential fishing zones |
| Minerals | Spectral recognition of rocks |
## Limitations
Clouds in the monsoon, small and mixed fields, too little checking on the ground, and information not reaching the village in simple language. Data are a resource only when they reach the hands of the one who decides.
## Points for the examination
- Supervised = training samples first.
- NDVI is an index of vegetation, NDWI of water.
## Practice
Question 1. What kind of classification is K-means? Answer: Unsupervised.
Question 2. What is the accuracy if 170 of 200 points are right? Answer: 85%.`},

/* 13. GPS के घटक (अंतरिक्ष, भू-नियंत्रण एवं रिसीवर खंड) एवं अनुप्रयोग */
{hi:`## परिचय
जब आप अनजान शहर में मोबाइल से रास्ता पूछते हैं, तो आपके सिर से लगभग बीस हज़ार किलोमीटर ऊपर घूम रहे कई उपग्रह एक सरल प्रश्न का उत्तर देते हैं: मेरा संकेत आप तक पहुँचने में कितना समय लगा? प्रकाश की गति ज्ञात है, इसलिए समय से दूरी निकल आती है; और तीन-चार उपग्रहों से दूरी मिल जाए तो आपका स्थान तय हो जाता है। यही GPS का पूरा रहस्य है। यह अमेरिका की वैश्विक स्थिति निर्धारण प्रणाली है, जो मूलतः सेना के लिए बनी थी और अब किसान, मछुआरे, भूगोलवेत्ता और डिलीवरी करने वाले सबके काम की है। यह तीन खंडों से बनी है: अंतरिक्ष, भू-नियंत्रण और रिसीवर। इस टॉपिक में हम तीनों खंड, स्थिति निकालने का सिद्धांत, त्रुटियाँ और उनका सुधार, अन्य देशों की प्रणालियाँ, भारत की NavIC और GAGAN तथा भूगोल में GPS के उपयोग पढ़ेंगे। अंत में क्षेत्र कार्य के लिए कुछ व्यावहारिक सलाह भी दी गई है।
## तीन खंड
| खंड | क्या है | काम |
| अंतरिक्ष | कम से कम 24 उपग्रह, 6 कक्षा तल, लगभग 20,200 किमी ऊँचाई, 55° झुकाव | समय और स्थिति का संकेत भेजना |
| भू-नियंत्रण | मुख्य नियंत्रण केंद्र (कोलोराडो), निगरानी केंद्र, भू-एंटीना | कक्षा और घड़ी सुधारना |
| रिसीवर | एंटीना, प्रोसेसर, घड़ी; मोबाइल भी | संकेत लेकर स्थिति निकालना |
हर उपग्रह लगभग 12 घंटे (11 घंटे 58 मिनट) में एक चक्कर लगाता है। उपग्रह में परमाणु घड़ी होती है।
## स्थिति कैसे निकलती है
दूरी = प्रकाश की गति × समय।
उदाहरण: संकेत को 0.07 सेकंड लगे तो दूरी = 3,00,000 × 0.07 = 21,000 किमी।
एक उपग्रह से आप एक गोले पर कहीं हैं; दो से एक वृत्त पर; तीन से दो बिंदुओं में एक पर। चौथा उपग्रह रिसीवर की साधारण घड़ी की ग़लती सुधारता है। इसलिए अक्षांश, देशांतर, ऊँचाई और समय के लिए कम से कम चार उपग्रह चाहिए। इस विधि का नाम त्रिपार्श्वन (ट्राइलेटरेशन) है; इसमें कोण नहीं, दूरी नापते हैं।
## त्रुटियाँ
- आयनमंडल और क्षोभमंडल में संकेत का धीमा होना।
- बहुपथ (मल्टीपाथ): भवन या चट्टान से टकराकर आना।
- घड़ी और कक्षा की त्रुटि।
- उपग्रहों की ख़राब ज्यामिति: सब एक ओर हों तो DOP का मान बढ़ता है। कम DOP अच्छा है।
## सुधार
| विधि | शुद्धता |
| साधारण मोबाइल | लगभग 3 से 10 मीटर |
| विभेदी GPS (DGPS) | लगभग 1 मीटर या उससे बेहतर |
| RTK | सेंटीमीटर तक |
विभेदी विधि में एक रिसीवर ज्ञात स्थान पर रखते हैं; वह त्रुटि बताता है और दूसरा उसे घटा देता है।
## संसार की प्रणालियाँ
| प्रणाली | देश |
| GPS | अमेरिका |
| GLONASS | रूस |
| गैलीलियो | यूरोपीय संघ |
| बेइदौ | चीन |
| NavIC | भारत (क्षेत्रीय) |
| QZSS | जापान (क्षेत्रीय) |
इन सबका साझा नाम GNSS है। NavIC भारत और उसके आसपास लगभग 1,500 किमी तक के लिए है। 2026 में इसके स्थिति बताने वाले उपग्रह घटने से सेवा रुकी थी; NVS-03 के आने पर दिसंबर 2026 में चार उपग्रहों से सेवा लौटी। GAGAN विमानों के लिए GPS का सुधरा संकेत देता है।
## अनुप्रयोग
- मानचित्रण, GIS के नियंत्रण बिंदु और सीमांकन।
- प्लेट की गति: कुछ मिलीमीटर प्रति वर्ष तक।
- मछुआरों को सीमा और तूफ़ान की चेतावनी।
- सटीक खेती: खेत के हर भाग में सही मात्रा में खाद।
- वन्यजीव के कॉलर से मार्ग।
- यातायात और आपातकालीन सेवा।
## क्षेत्र में ध्यान दें
खुला आकाश चुनें; डेटम WGS 84 लिखें; एक बिंदु पर कुछ मिनट रुककर औसत लें; घने जंगल और सँकरी घाटी में माप दोहराएँ। किसी व्यक्ति के घर की स्थिति उसकी अनुमति के बिना प्रकाशित न करें।
## परीक्षा बिंदु
- त्रिपार्श्वन में दूरी, त्रिकोणीयन में कोण नापते हैं।
- GPS का पूर्ण समूह 1995 में पूरी तरह क्रियाशील घोषित हुआ।
## अभ्यास
प्रश्न 1. त्रिविमीय स्थिति को कितने उपग्रह चाहिए? उत्तर: कम से कम चार।
प्रश्न 2. यूरोप की प्रणाली? उत्तर: गैलीलियो।`,
en:`## Introduction
When you ask your mobile the way in an unknown town, several satellites going round about twenty thousand kilometres above your head answer one simple question: how much time did my signal take to reach you? The speed of light is known, so distance is got from time; and if the distance from three or four satellites is known, your place is fixed. This is the whole secret of GPS. It is the Global Positioning System of the USA, made at first for the army and now useful to farmers, fishermen, geographers and those who make deliveries. It is made of three segments: space, ground control and receiver. In this topic we shall read the three segments, the principle of finding position, errors and their correction, the systems of other countries, NavIC and GAGAN of India and the uses of GPS in geography. At the end some practical advice for field work is given too.
## The three segments
| Segment | What it is | Work |
| Space | At least 24 satellites, 6 orbital planes, about 20,200 km high, 55° inclination | Sending the signal of time and position |
| Ground control | Master control station (Colorado), monitoring stations, ground antennas | Correcting orbit and clock |
| Receiver | Antenna, processor, clock; the mobile too | Finding position from the signal |
Each satellite goes round once in about 12 hours (11 hours 58 minutes). There is an atomic clock in the satellite.
## How position is found
Distance = speed of light × time.
Example: if the signal took 0.07 second the distance = 300,000 × 0.07 = 21,000 km.
From one satellite you are somewhere on a sphere; from two on a circle; from three at one of two points. The fourth satellite corrects the error of the ordinary clock in the receiver. So at least four satellites are needed for latitude, longitude, height and time. The name of this method is trilateration; in it distance is measured and not angle.
## Errors
- Slowing of the signal in the ionosphere and troposphere.
- Multipath: coming after striking a building or rock.
- Error of clock and orbit.
- Bad geometry of satellites: if all are on one side the value of DOP rises. A low DOP is good.
## Correction
| Method | Accuracy |
| Ordinary mobile | About 3 to 10 metres |
| Differential GPS (DGPS) | About 1 metre or better |
| RTK | Down to centimetres |
In the differential method one receiver is kept at a known place; it tells the error and the other takes it away.
## Systems of the world
| System | Country |
| GPS | USA |
| GLONASS | Russia |
| Galileo | European Union |
| BeiDou | China |
| NavIC | India (regional) |
| QZSS | Japan (regional) |
The common name of all these is GNSS. NavIC is for India and up to about 1,500 km around it. In 2026 its service was interrupted as its positioning satellites became fewer; with the coming of NVS-03 it was restored with four satellites in December 2026. GAGAN gives a corrected GPS signal for aircraft.
## Applications
- Mapping, control points for GIS and demarcation of boundaries.
- Movement of plates: down to some millimetres a year.
- Warning of the boundary and of storms to fishermen.
- Precision farming: the right amount of fertiliser in each part of the field.
- The route of wild animals from collars.
- Traffic and emergency services.
## Points to note in the field
Choose open sky; write down the datum WGS 84; stay some minutes at a point and take the average; repeat the measurement in dense forest and narrow valleys. Do not publish the location of a person’s home without permission.
## Points for the examination
- In trilateration distance is measured, in triangulation angle.
- The full group of GPS was declared fully operational in 1995.
## Practice
Question 1. How many satellites are needed for a three-dimensional position? Answer: At least four.
Question 2. What is the system of Europe? Answer: Galileo.`},

/* 14. केंद्रीय प्रवृत्ति, प्रकीर्णन एवं असमानता के मापों का अनुप्रयोग */
{hi:`## परिचय
एक गाँव में नौ किसानों की मासिक आय 10,000 रुपये है और एक व्यापारी की 1,10,000 रुपये। औसत निकालिए: 20,000 रुपये। क्या इस गाँव का कोई भी आदमी सचमुच 20,000 कमाता है? नहीं। यही उदाहरण बताता है कि केवल औसत काफ़ी नहीं; यह भी जानना पड़ता है कि आँकड़े कितने बिखरे हैं और बँटवारा कितना असमान है। केंद्रीय प्रवृत्ति के माप आँकड़ों का एक प्रतिनिधि मान देते हैं। प्रकीर्णन के माप बताते हैं कि बाक़ी मान उससे कितनी दूर हैं। असमानता के माप पूछते हैं कि कुल का कितना भाग किसके पास है। भूगोल में इन तीनों का सीधा उपयोग है: वर्षा की विश्वसनीयता, ज़िलों की विकास तुलना, भूमि का वितरण और दुकानों का केंद्र। इस टॉपिक में हम हर माप को एक ही छोटे आँकड़े से निकालेंगे, ताकि सूत्र का अर्थ समझ आए, और फिर स्थानिक रूप, अर्थात् नक्शे पर औसत केंद्र, भी सीखेंगे। काग़ज़ और पेंसिल साथ रखिए और हर गणना स्वयं दोहराइए।
## केंद्रीय प्रवृत्ति
पाँच वर्षों की वर्षा (सेमी): 80, 100, 100, 120, 150।
| माप | विधि | उत्तर |
| माध्य | योग ÷ संख्या = 550 ÷ 5 | 110 |
| माध्यिका | क्रम में बीच का मान | 100 |
| बहुलक | सबसे अधिक बार आने वाला | 100 |
कब कौन-सा: सामान्य वितरण में माध्य; चरम मान हों (आय, जोत का आकार) तो माध्यिका; नाम वाले आँकड़े (मृदा, फसल) में बहुलक। वृद्धि दर का औसत गुणोत्तर माध्य से निकालते हैं।
## प्रकीर्णन
- परास = अधिकतम − न्यूनतम = 150 − 80 = 70।
- चतुर्थक विचलन = (Q3 − Q1) ÷ 2; चरम मानों से कम प्रभावित।
- मानक विचलन: माध्य से अंतर के वर्गों के औसत का वर्गमूल।
हमारे आँकड़े में अंतर: −30, −10, −10, 10, 40। वर्ग: 900, 100, 100, 100, 1600; योग 2,800। प्रसरण = 2,800 ÷ 5 = 560; मानक विचलन = 23.7 सेमी।
- विचरण गुणांक = मानक विचलन ÷ माध्य × 100 = 21.5%।
विचरण गुणांक की कोई इकाई नहीं, इसलिए अलग स्थानों की तुलना इसी से होती है। मेघालय में वर्षा का विचलन सेमी में बड़ा हो सकता है, पर प्रतिशत में छोटा; पश्चिमी राजस्थान में उलटा, इसलिए वहाँ वर्षा कम भरोसेमंद है।
## असमानता के माप
लॉरेंज़ वक्र: X-अक्ष पर लोगों का संचयी प्रतिशत और Y-अक्ष पर आय या भूमि का। विकर्ण पूर्ण समानता है; वक्र जितना नीचे झुके, असमानता उतनी अधिक।
गिनी गुणांक = (विकर्ण और वक्र के बीच का क्षेत्र) ÷ (विकर्ण के नीचे का पूरा क्षेत्र)। 0 = पूर्ण समानता, 1 = पूर्ण असमानता।
स्थानीयकरण गुणांक (लोकेशन कोशेंट) = क्षेत्र में उद्योग का प्रतिशत ÷ देश में उसी उद्योग का प्रतिशत।
उदाहरण: ज़िले के 12% और देश के 4% श्रमिक वस्त्र उद्योग में हैं, तो LQ = 3; ज़िला विशेषज्ञ है।
## स्थानिक आँकड़ों के माप
| माप | क्या बताता है |
| माध्य केंद्र | X और Y का औसत |
| भारित माध्य केंद्र | जनसंख्या जैसे भार सहित |
| माध्यिका केंद्र | जहाँ से कुल दूरी सबसे कम |
| मानक दूरी | बिंदुओं का फैलाव |
जनगणना-दर-जनगणना भारित केंद्र का खिसकना जनसंख्या के बदलाव की दिशा बताता है।
## तिरछापन (विषमता)
माध्य यदि माध्यिका से बड़ा हो तो वितरण धनात्मक रूप से तिरछा है, जैसे आय और नगरों का आकार।
## सावधानी
औसत के पीछे के अंतर न भूलें: ज़िले की औसत साक्षरता अच्छी होने पर भी कुछ गाँव बहुत पीछे हो सकते हैं।
## परीक्षा बिंदु
- सामान्य वितरण में लगभग 68% मान ±1 और 95% मान ±2 मानक विचलन में।
- LQ = 1 का अर्थ राष्ट्रीय औसत के बराबर।
## अभ्यास
प्रश्न 1. माध्य 50, मानक विचलन 10 हो तो विचरण गुणांक? उत्तर: 20%।
प्रश्न 2. जोत के आकार के लिए कौन-सा औसत ठीक है? उत्तर: माध्यिका।`,
en:`## Introduction
In a village the monthly income of nine farmers is 10,000 rupees and of one trader 110,000 rupees. Find the average: 20,000 rupees. Does any man of this village really earn 20,000? No. This example tells that the average alone is not enough; one has to know also how scattered the data are and how unequal the sharing is. Measures of central tendency give one representative value of the data. Measures of dispersion tell how far the other values are from it. Measures of inequality ask how much of the total is with whom. All three are of direct use in geography: the reliability of rainfall, comparison of the development of districts, the distribution of land and the centre of shops. In this topic we shall find each measure from one and the same small set of data, so that the meaning of the formula is understood, and then learn the spatial form too, that is, the mean centre on a map.
## Central tendency
Rainfall of five years (cm): 80, 100, 100, 120, 150.
| Measure | Method | Answer |
| Mean | Sum ÷ number = 550 ÷ 5 | 110 |
| Median | The middle value in order | 100 |
| Mode | That which comes most often | 100 |
Which when: the mean in a normal distribution; the median when there are extreme values (income, size of holding); the mode for data that are names (soil, crop). The average of growth rates is found by the geometric mean.
## Dispersion
- Range = maximum − minimum = 150 − 80 = 70.
- Quartile deviation = (Q3 − Q1) ÷ 2; less affected by extreme values.
- Standard deviation: the square root of the average of the squares of differences from the mean.
Differences in our data: −30, −10, −10, 10, 40. Squares: 900, 100, 100, 100, 1600; sum 2,800. Variance = 2,800 ÷ 5 = 560; standard deviation = 23.7 cm.
- Coefficient of variation = standard deviation ÷ mean × 100 = 21.5%.
The coefficient of variation has no unit, so different places are compared by it. In Meghalaya the deviation of rainfall may be large in cm but small in per cent; in western Rajasthan it is the opposite, so rainfall there is less reliable.
## Measures of inequality
Lorenz curve: the cumulative per cent of people is on the X-axis and that of income or land on the Y-axis. The diagonal is perfect equality; the more the curve bends down, the greater the inequality.
Gini coefficient = (area between the diagonal and the curve) ÷ (whole area under the diagonal). 0 = perfect equality, 1 = perfect inequality.
Location quotient = per cent of an industry in the area ÷ per cent of the same industry in the country.
Example: 12% of the workers of a district and 4% of the country are in textiles, so LQ = 3; the district is specialised.
## Measures of spatial data
| Measure | What it tells |
| Mean centre | The average of X and Y |
| Weighted mean centre | With weights such as population |
| Median centre | From where the total distance is least |
| Standard distance | The spread of points |
The shift of the weighted centre from census to census tells the direction of change of population.
## Skewness
If the mean is larger than the median the distribution is positively skewed, as with income and the size of towns.
## Caution
Do not forget the differences behind the average: even when the average literacy of a district is good some villages may be far behind.
## Points for the examination
- In a normal distribution about 68% of values are within ±1 and 95% within ±2 standard deviations.
- LQ = 1 means equal to the national average.
## Practice
Question 1. What is the coefficient of variation if the mean is 50 and the standard deviation 10? Answer: 20%.
Question 2. Which average is right for the size of holdings? Answer: The median.`}

]);
