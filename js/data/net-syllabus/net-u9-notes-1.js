/* NET इकाई 9 (भौगोलिक तकनीकें): अध्ययन नोट्स, टॉपिक 1–7। मौलिक लेखन; हर टॉपिक हर भाषा में कम से कम 150 शब्द का परिचय और उसके बाद अधिकतम 700 शब्द।
 * चिह्न और बनावट net-u1-notes-1.js जैसी: BHUGOL.NET_NOTES[इकाई-क्रम][टॉपिक-क्रम] = {hi, en}; क्रम net.js के items जैसा। */
window.BHUGOL = window.BHUGOL || {};
BHUGOL.NET_NOTES = BHUGOL.NET_NOTES || {};
BHUGOL.NET_NOTES[8] = [

/* 1. भौगोलिक सूचना एवं आँकड़ों के स्रोत (स्थानिक एवं अस्थानिक) */
{hi:`## परिचय
मान लीजिए आपको अपने विकासखंड में एक नया अस्पताल खोलने की सलाह देनी है। आप पहले क्या जानना चाहेंगे? गाँव कहाँ हैं, सड़क कहाँ जाती है, किस गाँव में कितने लोग हैं और अभी इलाज के लिए कितनी दूर जाना पड़ता है। इन प्रश्नों में दो तरह की जानकारी छिपी है। ‘कहाँ’ का उत्तर स्थानिक आँकड़ा देता है और ‘क्या, कितना, कैसा’ का उत्तर अस्थानिक आँकड़ा। भूगोल की सारी तकनीकें, चाहे वह काग़ज़ का नक्शा हो या GIS, इन दोनों को जोड़ने का ही काम करती हैं। इसलिए तकनीक सीखने से पहले यह समझना ज़रूरी है कि आँकड़ा क्या है, कहाँ से आता है, कितने प्रकार का होता है और उस पर कितना भरोसा किया जा सकता है। ग़लत आँकड़े से बना सुंदर नक्शा भी ग़लत सलाह ही देता है। इस टॉपिक में हम आँकड़ों के प्रकार, मापन के चार स्तर, प्राथमिक और द्वितीयक स्रोत, भारत की प्रमुख संस्थाएँ तथा गुणवत्ता जाँचने की कसौटियाँ उदाहरणों के साथ पढ़ेंगे।
## स्थानिक और अस्थानिक आँकड़े
| आधार | स्थानिक | अस्थानिक (गुण-आँकड़ा) |
| प्रश्न | कहाँ, किस आकार का? | क्या, कितना, कैसा? |
| रूप | बिंदु, रेखा, क्षेत्र, कोशिका | संख्या, नाम, वर्ग |
| उदाहरण | गाँव के अक्षांश-देशांतर | गाँव की जनसंख्या |
| भंडारण | निर्देशांक | तालिका |
दोनों को एक साझा पहचान संख्या (ID) जोड़ती है। गाँव का कोड नक्शे में भी हो और जनगणना तालिका में भी, तो दोनों मिल जाते हैं।
## मापन के चार स्तर
एस. एस. स्टीवेंस ने मापन के चार स्तर बताए। इन्हीं से तय होता है कि कौन-सी गणना ठीक है।
| स्तर | क्या बताता है | उदाहरण | ठीक माप |
| नामिक | केवल नाम | मृदा का प्रकार | बहुलक |
| क्रमिक | क्रम | कम, मध्यम, अधिक | माध्यिका |
| अंतराल | बराबर अंतर, शून्य कृत्रिम | तापमान °C | माध्य |
| अनुपात | वास्तविक शून्य | वर्षा, जनसंख्या | सभी माप |
20°C को 10°C से ‘दुगुना गर्म’ कहना ग़लत है, क्योंकि यहाँ शून्य कृत्रिम है। पर 20 मिमी वर्षा 10 मिमी की दुगुनी ही है।
## स्रोत: प्राथमिक और द्वितीयक
- प्राथमिक: स्वयं जुटाया गया, जैसे क्षेत्र सर्वेक्षण, प्रश्नावली, साक्षात्कार, GPS से लिए बिंदु, मिट्टी का नमूना।
- द्वितीयक: किसी और ने किसी और काम से जुटाया, जैसे जनगणना, गज़ेटियर, मौसम के अभिलेख।
प्राथमिक आँकड़ा आपके प्रश्न के अनुकूल होता है पर महँगा है; द्वितीयक सस्ता है पर उसकी परिभाषा और वर्ष जाँचना ज़रूरी है।
## भारत के प्रमुख स्रोत
| संस्था | क्या देती है |
| भारतीय सर्वेक्षण विभाग | स्थलाकृतिक मानचित्र |
| महारजिस्ट्रार एवं जनगणना आयुक्त | जनगणना, SRS |
| राष्ट्रीय सुदूर संवेदन केंद्र (NRSC) | उपग्रह प्रतिबिंब, भुवन |
| भारत मौसम विज्ञान विभाग (IMD) | वर्षा, तापमान |
| भारतीय भूवैज्ञानिक सर्वेक्षण (GSI) | शैल और भूस्खलन मानचित्र |
| भारतीय वन सर्वेक्षण (FSI) | वन स्थिति रिपोर्ट |
| NATMO | विषयक एटलस |
विदेश के मुक्त स्रोत: लैंडसैट, सेंटिनल, SRTM और ओपनस्ट्रीटमैप।
## नई धारा: लोगों से मिला आँकड़ा
माइकल गुडचाइल्ड ने 2007 में ‘स्वैच्छिक भौगोलिक सूचना’ का विचार रखा: साधारण नागरिक भी मोबाइल से नक्शा बना रहे हैं। बाढ़ में फँसे लोगों की जगह बताने वाले संदेश इसका उदाहरण हैं। लाभ है गति; जोखिम है ग़लती और निजता का उल्लंघन।
## गुणवत्ता की कसौटियाँ
1. स्थिति की शुद्धता: बिंदु सही जगह पर है या नहीं।
2. गुण की शुद्धता: जंगल को खेत तो नहीं लिखा।
3. पूर्णता: कोई गाँव छूटा तो नहीं।
4. संगति: सीमाएँ आपस में मिलती हैं या नहीं।
5. समय: आँकड़ा किस वर्ष का है।
6. वंशावली: वह कैसे बना।
इन सबका लिखित विवरण ‘मेटाडेटा’, अर्थात् आँकड़े के बारे में आँकड़ा, कहलाता है।
## परीक्षा बिंदु
- विशुद्धता (एक्यूरेसी) सच के पास होना है; परिशुद्धता (प्रिसीज़न) बार-बार एक-सा माप आना।
- डाककोड नामिक स्तर है, भले ही वह संख्या में लिखा हो।
## अभ्यास
प्रश्न 1. ऊँचाई (मीटर) किस स्तर का आँकड़ा है? उत्तर: अनुपात।
प्रश्न 2. जनगणना शोधकर्ता के लिए कैसा स्रोत है? उत्तर: द्वितीयक।`,
en:`## Introduction
Suppose you have to advise where a new hospital should be opened in your development block. What would you want to know first? Where the villages are, where the road goes, how many people live in each village and how far they have to travel for treatment now. Two kinds of information are hidden in these questions. Spatial data answer ‘where’, and non-spatial data answer ‘what, how much, of what kind’. All the techniques of geography, whether a paper map or a GIS, do the work of joining these two. So before learning a technique it is necessary to understand what data are, where they come from, of how many kinds they are and how far they can be trusted. Even a beautiful map made from wrong data gives wrong advice. In this topic we shall read, with examples, about the kinds of data, the four levels of measurement, primary and secondary sources, the chief institutions of India and the tests for judging quality.
## Spatial and non-spatial data
| Basis | Spatial | Non-spatial (attribute) |
| Question | Where, of what shape? | What, how much, of what kind? |
| Form | Point, line, area, cell | Number, name, class |
| Example | Latitude and longitude of a village | Population of the village |
| Storage | Coordinates | Table |
A shared identity number (ID) joins the two. If the code of a village is in the map and also in the census table, the two can be matched.
## Four levels of measurement
S. S. Stevens described four levels of measurement. They decide which calculation is proper.
| Level | What it tells | Example | Proper measure |
| Nominal | Only a name | Type of soil | Mode |
| Ordinal | Order | Low, medium, high | Median |
| Interval | Equal gaps, artificial zero | Temperature in °C | Mean |
| Ratio | A true zero | Rainfall, population | All measures |
It is wrong to call 20°C ‘twice as hot’ as 10°C, because the zero here is artificial. But 20 mm of rain is truly twice 10 mm.
## Sources: primary and secondary
- Primary: collected by oneself, such as a field survey, questionnaire, interview, points taken with GPS, a soil sample.
- Secondary: collected by someone else for some other work, such as the census, gazetteers, weather records.
Primary data fit your question but are costly; secondary data are cheap but their definition and year must be checked.
## Chief sources in India
| Institution | What it gives |
| Survey of India | Topographical maps |
| Registrar General and Census Commissioner | Census, SRS |
| National Remote Sensing Centre (NRSC) | Satellite images, Bhuvan |
| India Meteorological Department (IMD) | Rainfall, temperature |
| Geological Survey of India (GSI) | Rock and landslide maps |
| Forest Survey of India (FSI) | Report on the state of forests |
| NATMO | Thematic atlases |
Free sources from abroad: Landsat, Sentinel, SRTM and OpenStreetMap.
## A new stream: data from people
In 2007 Michael Goodchild put forward the idea of ‘volunteered geographic information’: ordinary citizens too are making maps with their mobiles. Messages telling where people are trapped in a flood are an example. The gain is speed; the risks are error and breach of privacy.
## Tests of quality
1. Positional accuracy: is the point in the right place?
2. Attribute accuracy: has a forest been written as a field?
3. Completeness: has any village been left out?
4. Consistency: do the boundaries meet one another?
5. Time: of which year are the data?
6. Lineage: how were they made?
A written account of all these is called ‘metadata’, that is, data about data.
## Points for the examination
- Accuracy is nearness to the truth; precision is getting the same measure again and again.
- A postal code is at the nominal level even though it is written in figures.
## Practice
Question 1. At which level are data on height (metres)? Answer: Ratio.
Question 2. What kind of source is the census for a researcher? Answer: Secondary.`},

/* 2. मानचित्रों के प्रकार */
{hi:`## परिचय
एक ही शहर के तीन नक्शे सोचिए। पर्यटक के हाथ का नक्शा मंदिर और होटल दिखाता है, इंजीनियर का नक्शा ज़मीन की ऊँचाई और नालियाँ, और स्वास्थ्य अधिकारी का नक्शा डेंगू के मामले। तीनों सही हैं, पर उनका काम अलग है। मानचित्र पृथ्वी या उसके किसी भाग का मापक के अनुसार, समतल पर, चुने हुए चिह्नों से बना चित्र है। ‘चुने हुए’ शब्द पर ध्यान दीजिए: कोई नक्शा सब कुछ नहीं दिखाता, वह हमेशा कुछ छोड़ता है। इसलिए नक्शा पढ़ने वाले को पहले यह पूछना चाहिए कि यह किस काम के लिए, किस मापक पर और किसने बनाया। मानचित्रों को हम तीन आधारों पर बाँटते हैं: मापक, उद्देश्य या विषय, और माध्यम। इन्हीं आधारों को समझ लेने पर किसी भी अनजान नक्शे की पहचान आसान हो जाती है। इस टॉपिक में हम ये तीनों वर्गीकरण, भारत के स्थलाकृतिक मानचित्रों की संख्या पद्धति, मानचित्र के अनिवार्य अंग और डिजिटल युग के नए रूप पढ़ेंगे।
## मापक का अर्थ
मापक नक्शे की दूरी और ज़मीन की दूरी का अनुपात है। 1:50,000 का अर्थ है कि नक्शे का 1 सेमी ज़मीन के 50,000 सेमी, अर्थात् 0.5 किमी, के बराबर है। भिन्न का हर छोटा हो तो मापक बड़ा होता है। इसलिए 1:5,000 बड़ा मापक है और 1:10,00,000 छोटा।
## मापक के आधार पर
| वर्ग | मापक | उपयोग |
| भूसंपत्ति (कैडस्ट्रल) | लगभग 1:4,000 और बड़ा | खेत की सीमा, लगान |
| नगर योजना | 1:10,000 के आसपास | भवन, गली |
| स्थलाकृतिक | 1:25,000 से 1:2,50,000 | उच्चावच, बस्ती, मार्ग |
| भित्ति और एटलस | 1:10,00,000 से छोटा | देश, महाद्वीप |
बड़ा मापक: छोटा क्षेत्र, अधिक विवरण। छोटा मापक: बड़ा क्षेत्र, कम विवरण।
## उद्देश्य के आधार पर
- सामान्य मानचित्र: कई तत्व साथ दिखाता है, जैसे टोपोशीट।
- विषयक (थीमैटिक) मानचित्र: एक विषय पर बल, जैसे वर्षा, घनत्व या भाषा।
- विशेष उपयोग: नौसंचालन चार्ट, वैमानिक चार्ट, मौसम मानचित्र, सड़क मानचित्र।
विषयक मानचित्र गुणात्मक हो सकता है (कहाँ कौन-सी मिट्टी) या मात्रात्मक (कहाँ कितनी वर्षा)।
## भारत की टोपोशीट: संख्या कैसे पढ़ें
| स्तर | उदाहरण | विस्तार | मापक |
| मिलियन शीट | 53 | 4° × 4° | 1:10,00,000 |
| डिग्री शीट | 53J | 1° × 1° | 1:2,50,000 |
| इंच शीट | 53J/3 | 15′ × 15′ | 1:50,000 |
एक मिलियन शीट में A से P तक 16 डिग्री शीट और एक डिग्री शीट में 1 से 16 तक इंच शीट होती हैं। 2005 की राष्ट्रीय मानचित्र नीति ने दो शृंखलाएँ कीं: रक्षा शृंखला (DSM) और आम जनता के लिए मुक्त शृंखला (OSM)। मुक्त शृंखला UTM प्रक्षेप और WGS 84 डेटम पर है।
## माध्यम के आधार पर
1. काग़ज़ का मुद्रित मानचित्र।
2. अंकीय मानचित्र: स्क्रीन पर, परतें चालू-बंद होती हैं।
3. वेब मानचित्र: बड़ा-छोटा करते ही नया विवरण।
4. गतिमान (एनिमेटेड) और त्रिविमीय मानचित्र।
5. कार्टोग्राम: क्षेत्र का आकार किसी मात्रा के अनुसार, जैसे जनसंख्या के अनुपात में राज्य।
6. मानसिक मानचित्र: मन में बनी जगह की छवि।
## अच्छे मानचित्र के अंग
शीर्षक, मापक, दिशा, संकेत सूची, प्रक्षेप, स्रोत और तिथि। मुद्रित और डिजिटल दोनों में रेखीय मापक सबसे सुरक्षित है, क्योंकि नक्शा छोटा-बड़ा करने पर वह भी साथ बदलता है; लिखित भिन्न ग़लत हो जाती है।
## सामान्यीकरण
छोटे मापक पर सब कुछ नहीं समाता। इसलिए चुनना, सरल करना, मिलाना, खिसकाना और बढ़ाकर दिखाना पड़ता है। नदी के छोटे मोड़ हटाना सरलीकरण है; सड़क को वास्तविक चौड़ाई से मोटा दिखाना अतिशयोक्ति।
## परीक्षा बिंदु
- मापक का हर जितना बड़ा, मापक उतना छोटा।
- मिलियन शीट का विस्तार 4° × 4°।
## अभ्यास
प्रश्न 1. 1:50,000 पर 6 सेमी की दूरी ज़मीन पर कितनी है? उत्तर: 3 किमी।
प्रश्न 2. भूसंपत्ति मानचित्र किस मापक का है? उत्तर: बड़े मापक का।`,
en:`## Introduction
Think of three maps of one and the same town. The map in a tourist’s hand shows temples and hotels, the engineer’s map shows the height of the ground and the drains, and the health officer’s map shows cases of dengue. All three are correct, but their work differs. A map is a picture of the earth or a part of it, drawn to scale, on a flat surface, with chosen signs. Note the word ‘chosen’: no map shows everything, it always leaves something out. So the reader of a map ought first to ask for what work, at what scale and by whom it was made. We divide maps on three bases: scale, purpose or theme, and medium. Once these bases are understood it becomes easy to recognise any unknown map. In this topic we shall read these three classifications, the numbering of the topographical maps of India, the necessary parts of a map and the new forms of the digital age.
## The meaning of scale
Scale is the ratio of distance on the map to distance on the ground. 1:50,000 means that 1 cm on the map is equal to 50,000 cm on the ground, that is, 0.5 km. When the denominator of the fraction is small the scale is large. So 1:5,000 is a large scale and 1:1,000,000 a small one.
## By scale
| Class | Scale | Use |
| Cadastral | About 1:4,000 and larger | Field boundaries, land revenue |
| Town plan | Near 1:10,000 | Buildings, lanes |
| Topographical | 1:25,000 to 1:250,000 | Relief, settlement, routes |
| Wall and atlas | Smaller than 1:1,000,000 | Country, continent |
Large scale: small area, more detail. Small scale: large area, less detail.
## By purpose
- General map: shows many elements together, such as a toposheet.
- Thematic map: lays stress on one theme, such as rainfall, density or language.
- Special use: nautical chart, aeronautical chart, weather map, road map.
A thematic map may be qualitative (which soil is where) or quantitative (how much rain is where).
## Toposheets of India: how to read the number
| Level | Example | Extent | Scale |
| Million sheet | 53 | 4° × 4° | 1:1,000,000 |
| Degree sheet | 53J | 1° × 1° | 1:250,000 |
| Inch sheet | 53J/3 | 15′ × 15′ | 1:50,000 |
In one million sheet there are 16 degree sheets, from A to P, and in one degree sheet inch sheets from 1 to 16. The National Map Policy of 2005 made two series: the Defence Series (DSM) and the Open Series (OSM) for the general public. The open series is on the UTM projection and WGS 84 datum.
## By medium
1. The printed map on paper.
2. The digital map: on a screen, with layers turned on and off.
3. The web map: new detail comes as one zooms in or out.
4. Moving (animated) and three-dimensional maps.
5. The cartogram: the size of an area is by some quantity, such as States in proportion to population.
6. The mental map: the image of a place formed in the mind.
## Parts of a good map
Title, scale, direction, legend, projection, source and date. In both print and digital form a linear scale is safest, because it changes along with the map when that is reduced or enlarged; a written fraction becomes wrong.
## Generalisation
Everything does not fit in at a small scale. So one has to select, simplify, combine, shift and exaggerate. Removing the small bends of a river is simplification; showing a road thicker than its true width is exaggeration.
## Points for the examination
- The larger the denominator of the scale, the smaller the scale.
- The extent of a million sheet is 4° × 4°.
## Practice
Question 1. What is a distance of 6 cm at 1:50,000 on the ground? Answer: 3 km.
Question 2. Of what scale is a cadastral map? Answer: Of large scale.`},

/* 3. मानचित्र निर्माण की तकनीकें (वर्णमात्री, सममान रेखा, डेसीमेट्रिक, रंगारेख एवं प्रवाह मानचित्र) */
{hi:`## परिचय
आपके पास उत्तराखंड के 13 ज़िलों का जनसंख्या घनत्व, 60 स्थानों की वर्षा, जंगल का फैलाव और रोज़ आने-जाने वाले यात्रियों की संख्या है। क्या चारों को एक ही तरह से नक्शे पर दिखाया जा सकता है? नहीं। घनत्व प्रशासनिक इकाई का औसत है, वर्षा लगातार बदलने वाली मात्रा है, जंगल एक प्रकार है और यात्री गति हैं। हर प्रकार के आँकड़े के लिए अलग तकनीक है और ग़लत तकनीक सही आँकड़े को भी झूठा बना देती है। विषयक मानचित्र बनाने की यही कला इस टॉपिक का विषय है। हम पाँच मुख्य तकनीकें पढ़ेंगे: वर्णमात्री (कोरोप्लेथ), सममान रेखा, डेसीमेट्रिक, रंगारेख (कोरोक्रोमैटिक) और प्रवाह मानचित्र। साथ में बिंदु विधि और आनुपातिक चिह्न का संक्षिप्त परिचय भी लेंगे। हर तकनीक में तीन बातें याद रखिए: वह किस आँकड़े के लिए है, कैसे बनती है और कहाँ धोखा देती है। अंत में एक सरल तालिका बताएगी कि कब कौन-सी तकनीक चुननी है और किस भूल से बचना है।
## 1. वर्णमात्री (कोरोप्लेथ)
प्रशासनिक इकाइयों को मान के अनुसार हल्के से गहरे रंग में भरते हैं।
- किसके लिए: अनुपात या दर, जैसे घनत्व, साक्षरता प्रतिशत।
- कैसे: आँकड़ों को 4 से 6 वर्गों में बाँटें और एक ही रंग की गहराई बढ़ाएँ।
- सीमा: पूरी इकाई एक-सी दिखती है और सीमा पर मान अचानक बदलता लगता है।
वर्ग बनाने की विधियाँ: समान अंतराल, समान संख्या (क्वांटाइल), माध्य-मानक विचलन और प्राकृतिक विराम (जेंक्स)। वर्ग बदलते ही नक्शे का संदेश बदल सकता है।
## 2. सममान रेखा (आइसारिथ्मिक)
समान मान वाले स्थानों को रेखा से मिलाते हैं। बीच के मान अंतर्वेशन (इंटरपोलेशन) से निकालते हैं।
| रेखा | मान |
| समोच्च (कंटूर) | ऊँचाई |
| समताप (आइसोथर्म) | तापमान |
| समवर्षा (आइसोहाइट) | वर्षा |
| समदाब (आइसोबार) | वायुदाब |
| समकाल (आइसोक्रोन) | यात्रा समय |
उदाहरण: दो केंद्रों पर वर्षा 100 और 200 सेमी है और दूरी 10 सेमी। 150 सेमी की रेखा ठीक बीच से, 5 सेमी पर, जाएगी। दो सममान रेखाएँ एक-दूसरे को नहीं काटतीं; पास-पास हों तो बदलाव तेज़ है।
## 3. डेसीमेट्रिक
यह वर्णमात्री का सुधार है। इकाई के भीतर जहाँ वह वस्तु हो ही नहीं सकती, जैसे जंगल, नदी या बर्फ़ में बस्ती, उस भाग को अलग कर देते हैं और घनत्व बचे भाग पर निकालते हैं।
उदाहरण: ज़िले का क्षेत्र 1,000 वर्ग किमी और जनसंख्या 2,00,000 है, अतः घनत्व 200। यदि 600 वर्ग किमी जंगल है, तो बसे भाग का वास्तविक घनत्व 2,00,000 ÷ 400 = 500 व्यक्ति प्रति वर्ग किमी होगा।
## 4. रंगारेख (कोरोक्रोमैटिक)
अलग-अलग प्रकार को अलग रंग से दिखाते हैं: मृदा, शैल, भूमि उपयोग, भाषा। यह गुणात्मक है; इसमें मात्रा नहीं होती। इसलिए रंग अलग हों, एक ही रंग की गहराई नहीं, नहीं तो पाठक कम-अधिक समझ लेगा।
## 5. प्रवाह मानचित्र
लोगों, माल या सूचना की गति को पट्टी या तीर से दिखाते हैं। पट्टी की चौड़ाई मात्रा के अनुपात में होती है। यदि 1 मिमी = 10 रेलगाड़ी, तो 60 गाड़ियों की पट्टी 6 मिमी चौड़ी बनेगी। शार्ल मिनार ने नेपोलियन की रूस यात्रा का प्रसिद्ध प्रवाह चित्र 1869 में बनाया।
## दो साथी विधियाँ
- बिंदु विधि: एक बिंदु = निश्चित संख्या; कच्ची गिनती के वितरण के लिए।
- आनुपातिक चिह्न: वृत्त का क्षेत्रफल मान के अनुपात में, इसलिए त्रिज्या वर्गमूल के अनुपात में।
## कब कौन-सी तकनीक
| आँकड़ा | तकनीक |
| इकाई का औसत या दर | वर्णमात्री |
| लगातार बदलने वाली मात्रा | सममान रेखा |
| असमान बसाव वाला घनत्व | डेसीमेट्रिक |
| प्रकार | रंगारेख |
| गति | प्रवाह |
## परीक्षा बिंदु
- वर्णमात्री में कुल जनसंख्या नहीं, दर दिखाएँ।
- डेसीमेट्रिक में सीमा प्रशासनिक नहीं, वास्तविक वितरण की होती है।
## अभ्यास
प्रश्न 1. भाषा मानचित्र किस तकनीक का है? उत्तर: रंगारेख।
प्रश्न 2. समान यात्रा समय की रेखा क्या है? उत्तर: समकाल रेखा (आइसोक्रोन)।`,
en:`## Introduction
You have the density of population of the 13 districts of Uttarakhand, the rainfall of 60 places, the spread of forest and the number of people who travel to and fro each day. Can all four be shown on a map in the same way? No. Density is the average of an administrative unit, rainfall is a quantity that changes continuously, forest is a kind and travellers are movement. There is a different technique for each kind of data, and a wrong technique makes even right data tell a falsehood. This art of making thematic maps is the subject of this topic. We shall read five chief techniques: choropleth, isarithmic, dasymetric, chorochromatic and flow maps. Along with them we shall take a brief look at the dot method and proportional symbols. Remember three things about each technique: for which data it is, how it is made and where it deceives. At the end a simple table will tell which technique to choose when and what mistake to avoid.
## 1. Choropleth
Administrative units are filled from a light to a dark shade by their value.
- For what: a ratio or rate, such as density or literacy per cent.
- How: divide the data into 4 to 6 classes and deepen one and the same colour.
- Limitation: the whole unit looks alike and the value seems to change suddenly at the boundary.
Ways of making classes: equal interval, equal number (quantile), mean and standard deviation, and natural breaks (Jenks). As soon as the classes change the message of the map may change.
## 2. Isarithmic
Places of equal value are joined by a line. Values in between are found by interpolation.
| Line | Value |
| Contour | Height |
| Isotherm | Temperature |
| Isohyet | Rainfall |
| Isobar | Air pressure |
| Isochrone | Travel time |
Example: rainfall at two stations is 100 and 200 cm and the distance is 10 cm. The line of 150 cm will pass exactly midway, at 5 cm. Two isarithms do not cut each other; when they are close together the change is fast.
## 3. Dasymetric
This is an improvement on the choropleth. Those parts of a unit where the thing cannot be at all, such as settlement in forest, river or snow, are taken out and density is worked out on the part that is left.
Example: the area of a district is 1,000 sq km and its population 200,000, so the density is 200. If 600 sq km is forest, the true density of the settled part will be 200,000 ÷ 400 = 500 persons per sq km.
## 4. Chorochromatic
Different kinds are shown by different colours: soil, rock, land use, language. It is qualitative; there is no quantity in it. So the colours should be different and not deeper shades of one colour, or the reader will take them for less and more.
## 5. Flow map
The movement of people, goods or information is shown by a band or arrow. The width of the band is in proportion to the quantity. If 1 mm = 10 trains, the band for 60 trains will be 6 mm wide. Charles Minard made his famous flow diagram of Napoleon’s march to Russia in 1869.
## Two companion methods
- Dot method: one dot = a fixed number; for the distribution of raw counts.
- Proportional symbol: the area of the circle is in proportion to the value, so the radius is in proportion to the square root.
## Which technique when
| Data | Technique |
| Average or rate of a unit | Choropleth |
| Quantity that changes continuously | Isarithmic |
| Density where settlement is uneven | Dasymetric |
| Kind | Chorochromatic |
| Movement | Flow |
## Points for the examination
- In a choropleth show a rate, not the total population.
- In a dasymetric map the boundary is not administrative but that of the real distribution.
## Practice
Question 1. Of which technique is a language map? Answer: Chorochromatic.
Question 2. What is the line of equal travel time? Answer: The isochrone.`},

/* 4. मानचित्रों पर आँकड़ों का निरूपण (वृत्त आरेख, दंड आरेख एवं रेखा ग्राफ) */
{hi:`## परिचय
तालिका में लिखे सौ अंक पढ़ने में दस मिनट लगते हैं; वही अंक एक अच्छे आरेख में दस सेकंड में समझ आ जाते हैं। आरेख संख्या को लंबाई, क्षेत्रफल, कोण या ढाल में बदल देता है, और हमारी आँख इन्हें तुरंत तुलना कर लेती है। जब यही आरेख नक्शे पर सही स्थान के ऊपर रखे जाएँ, तो पाठक एक साथ दो बातें देखता है: कहाँ और कितना। उदाहरण के लिए हर राज्य पर रखा गया वृत्त आरेख एक नज़र में बता देता है कि किस राज्य में धान प्रमुख है और किसमें गेहूँ। परंतु हर आरेख हर काम का नहीं। वृत्त भागों के लिए, दंड तुलना के लिए और रेखा समय के साथ बदलाव के लिए ठीक है। इस टॉपिक में हम तीनों को बनाने की विधि, हल किए गए उदाहरण, नक्शे पर रखने के नियम और वे सामान्य भूलें पढ़ेंगे जिनसे सही आँकड़ा भी भ्रम पैदा कर देता है।
## 1. वृत्त आरेख (पाई)
पूरा वृत्त 360° का है और कुल को दिखाता है। किसी भाग का कोण = (भाग ÷ कुल) × 360।
उदाहरण: एक ज़िले का भूमि उपयोग:
| वर्ग | हज़ार हेक्टेयर | कोण |
| खेती | 50 | 180° |
| वन | 25 | 90° |
| चरागाह | 15 | 54° |
| अन्य | 10 | 36° |
| कुल | 100 | 360° |
नक्शे पर अलग-अलग ज़िलों के वृत्त अलग आकार के हों तो त्रिज्या कुल के वर्गमूल के अनुपात में लें। यदि एक ज़िले का कुल 100 और दूसरे का 400 है, तो दूसरे की त्रिज्या दुगुनी होगी, चार गुनी नहीं।
सीमा: छह से अधिक भाग हों या भाग लगभग बराबर हों तो वृत्त पढ़ना कठिन है।
## 2. दंड आरेख (बार)
बराबर चौड़ाई के दंड; लंबाई मान के अनुपात में।
- सरल दंड: एक चर की तुलना, जैसे पाँच राज्यों का गेहूँ।
- बहु दंड: साथ-साथ दंड, जैसे पुरुष और स्त्री साक्षरता।
- मिश्र (विभाजित) दंड: एक दंड के भीतर भाग।
- प्रतिशत दंड: सभी दंड 100 के बराबर; संरचना की तुलना के लिए।
- द्विदिशीय दंड: आयु-लिंग पिरामिड इसका प्रसिद्ध उदाहरण।
दंड और आयत चित्र (हिस्टोग्राम) एक नहीं हैं। दंड में बीच में जगह होती है और वर्ग अलग वस्तुएँ हैं; हिस्टोग्राम सतत वर्गांतर दिखाता है, इसलिए उसके दंड सटे रहते हैं।
## 3. रेखा ग्राफ
X-अक्ष पर समय और Y-अक्ष पर मान; बिंदु मिलाने पर प्रवृत्ति दिखती है।
- सरल रेखा: एक स्थान का मासिक तापमान।
- बहु रेखा: तीन नगरों का तापमान एक साथ।
- बैंड ग्राफ: परतों में जोड़।
- अर्ध-लघुगणकीय ग्राफ: वृद्धि की दर दिखाने को; बराबर ढाल का अर्थ बराबर दर।
जलवायु आरेख (क्लाइमोग्राफ) में तापमान रेखा से और वर्षा दंड से एक ही चित्र में दिखाते हैं।
## नक्शे पर आरेख रखने के नियम
1. आरेख इकाई के केंद्र के पास रखें; जगह कम हो तो बाहर रखकर संकेत रेखा दें।
2. सब जगह एक ही मापक और एक ही रंग-क्रम रखें।
3. आरेख एक-दूसरे को न ढकें।
4. संकेत सूची में छोटा, मध्यम और बड़ा आकार दिखाएँ।
5. शीर्षक, स्रोत और वर्ष लिखें।
## भ्रम कहाँ पैदा होता है
- दंड का आधार शून्य से शुरू न हो तो छोटा अंतर बहुत बड़ा लगता है।
- त्रिविमीय वृत्त में आगे का भाग बड़ा दिखता है।
- असमान समय अंतराल को बराबर दूरी पर रखने से ढाल झूठी बनती है।
## कौन-सा आरेख चुनें
| प्रश्न | आरेख |
| कुल में किसका कितना भाग? | वृत्त या प्रतिशत दंड |
| कौन बड़ा, कौन छोटा? | दंड |
| समय के साथ क्या बदला? | रेखा |
## परीक्षा बिंदु
- 1% = 3.6°।
- विलियम प्लेफ़ेयर (18वीं सदी के अंत) को रेखा, दंड और वृत्त आरेख का आरंभकर्ता माना जाता है।
## अभ्यास
प्रश्न 1. 35% का कोण कितना होगा? उत्तर: 126°।
प्रश्न 2. दस वर्ष का गेहूँ उत्पादन किससे दिखाएँ? उत्तर: रेखा ग्राफ।`,
en:`## Introduction
It takes ten minutes to read a hundred figures written in a table; the same figures in a good diagram are understood in ten seconds. A diagram turns a number into length, area, angle or slope, and our eye compares these at once. When the same diagrams are placed on a map above the right place, the reader sees two things together: where and how much. For example, a pie diagram placed on each State tells at a glance in which State rice is chief and in which wheat. But every diagram is not good for every work. The circle is right for parts, the bar for comparison and the line for change through time. In this topic we shall read the method of making all three, worked examples, the rules for placing them on a map and the common mistakes by which even right data create a false impression in the mind of the reader.
## 1. Pie diagram
The full circle is of 360° and shows the total. The angle of a part = (part ÷ total) × 360.
Example: the land use of a district:
| Class | Thousand hectares | Angle |
| Farming | 50 | 180° |
| Forest | 25 | 90° |
| Pasture | 15 | 54° |
| Other | 10 | 36° |
| Total | 100 | 360° |
If the circles of different districts on a map are to be of different size, take the radius in proportion to the square root of the total. If the total of one district is 100 and of another 400, the radius of the second will be double, not four times.
Limitation: the circle is hard to read when there are more than six parts or the parts are nearly equal.
## 2. Bar diagram
Bars of equal width; the length is in proportion to the value.
- Simple bar: comparison of one variable, such as the wheat of five States.
- Multiple bar: bars side by side, such as male and female literacy.
- Compound (divided) bar: parts within one bar.
- Percentage bar: all bars equal to 100; for comparing composition.
- Two-way bar: the age-sex pyramid is its famous example.
The bar diagram and the histogram are not the same. Bars have space between them and the classes are separate things; the histogram shows continuous class intervals, so its bars touch.
## 3. Line graph
Time is on the X-axis and value on the Y-axis; the trend is seen when the points are joined.
- Simple line: the monthly temperature of one place.
- Multiple line: the temperature of three towns together.
- Band graph: addition in layers.
- Semi-logarithmic graph: to show the rate of growth; equal slope means equal rate.
In a climograph temperature is shown by a line and rainfall by bars in one figure.
## Rules for placing diagrams on a map
1. Place the diagram near the centre of the unit; if there is little room place it outside with a pointing line.
2. Keep one scale and one order of colours everywhere.
3. Diagrams should not cover one another.
4. Show a small, a medium and a large size in the legend.
5. Write the title, source and year.
## Where a false impression arises
- If the base of the bars does not begin from zero a small difference looks very large.
- In a three-dimensional pie the front part looks larger.
- Placing unequal gaps of time at equal distances makes a false slope.
## Which diagram to choose
| Question | Diagram |
| Whose share in the total is how much? | Pie or percentage bar |
| Which is larger, which smaller? | Bar |
| What changed through time? | Line |
## Points for the examination
- 1% = 3.6°.
- William Playfair (end of the 18th century) is regarded as the originator of the line, bar and pie diagrams.
## Practice
Question 1. What will be the angle of 35%? Answer: 126°.
Question 2. By what should ten years of wheat production be shown? Answer: A line graph.`},

/* 5. GIS डेटाबेस (रैस्टर एवं वेक्टर आँकड़ा प्रारूप, गुण-आँकड़ा प्रारूप) */
{hi:`## परिचय
कंप्यूटर न पहाड़ को जानता है, न नदी को; वह केवल अंक जानता है। इसलिए GIS का पहला काम है असली दुनिया को अंकों में बदलना। इसके दो रास्ते हैं। पहला, धरती पर एक जाली बिछा दीजिए और हर ख़ाने में एक मान लिख दीजिए; यह रैस्टर है। दूसरा, हर वस्तु को बिंदु, रेखा या बहुभुज मानकर उसके निर्देशांक लिख लीजिए; यह वेक्टर है। मोबाइल से खींची तस्वीर रैस्टर जैसी है, बहुत बड़ा करने पर उसके ख़ाने दिखने लगते हैं; जबकि किसी वेब मानचित्र पर बनी सड़क की रेखा बड़ी करने पर भी साफ़ रहती है। पर आकृति ही सब कुछ नहीं है। उस सड़क का नाम, चौड़ाई और मरम्मत का वर्ष भी चाहिए; यह गुण-आँकड़ा तालिका में रहता है। इस टॉपिक में हम रैस्टर, वेक्टर और गुण-आँकड़े की बनावट, फ़ाइल के रूप, दबाने की विधि, संस्थिति (टोपोलॉजी) तथा दोनों प्रारूपों के लाभ और सीमाएँ सरल उदाहरणों से समझेंगे। अंत में देखेंगे कि किस काम के लिए कौन-सा प्रारूप चुनें।
## रैस्टर प्रारूप
क्षेत्र को बराबर कोशिकाओं (पिक्सेल) की पंक्तियों और स्तंभों में बाँटते हैं; हर कोशिका में एक मान होता है।
- किसके लिए: लगातार बदलने वाली वस्तु, जैसे ऊँचाई, तापमान, उपग्रह चित्र।
- कोशिका का आकार ही विभेदन है। 30 मीटर की कोशिका 900 वर्ग मीटर ढकती है।
- कोशिका आधी करने पर कोशिकाओं की संख्या चार गुनी हो जाती है।
## रैस्टर को दबाना
लगातार एक-से मान हों तो उन्हें गिनकर लिखते हैं। इसे रन-लेंथ कूटन कहते हैं।
उदाहरण: A A A A B B B C की जगह 4A 3B 1C। आठ मान तीन जोड़ों में आ गए।
क्वाडट्री में क्षेत्र को बार-बार चार भागों में तब तक बाँटते हैं जब तक हर भाग एक-सा न हो जाए।
## वेक्टर प्रारूप
| आकृति | आयाम | उदाहरण |
| बिंदु | 0 | कुआँ, नगर (छोटे मापक पर) |
| रेखा | 1 | सड़क, नदी |
| बहुभुज | 2 | ज़िला, झील, खेत |
वही नगर छोटे मापक पर बिंदु और बड़े मापक पर बहुभुज होता है।
## स्पैगेटी और संस्थिति
स्पैगेटी मॉडल में हर रेखा अलग लिखी जाती है; दो पड़ोसी ज़िलों की साझी सीमा दो बार आ जाती है। संस्थितिक मॉडल में कंप्यूटर यह भी जानता है कि कौन किससे जुड़ा है, कौन किसका पड़ोसी है और कौन किसके भीतर है। इसी संबंध-ज्ञान को टोपोलॉजी कहते हैं। मार्ग खोजना और पड़ोस पूछना इसी से संभव है।
## रैस्टर और वेक्टर की तुलना
| आधार | रैस्टर | वेक्टर |
| बनावट | सरल जाली | जटिल निर्देशांक |
| सीमा की शुद्धता | कोशिका पर निर्भर | अधिक |
| परतों का गणित | आसान | कठिन |
| जाल विश्लेषण | कमज़ोर | अच्छा |
| फ़ाइल | प्रायः बड़ी | प्रायः छोटी |
| रूप | GeoTIFF, IMG | शेपफ़ाइल, GeoJSON, GeoPackage |
शेपफ़ाइल अकेली फ़ाइल नहीं है: .shp में आकृति, .shx में सूचक और .dbf में तालिका रहती है; .prj में प्रक्षेप।
## गुण-आँकड़ा प्रारूप
- तालिका: पंक्ति एक वस्तु (रिकॉर्ड), स्तंभ एक गुण (फ़ील्ड)।
- प्राथमिक कुंजी: हर पंक्ति की अनोखी पहचान।
डेटाबेस के चार पुराने-नए मॉडल: पदानुक्रमिक (पेड़ जैसा), जाल, संबंधपरक और वस्तु-उन्मुख। ई. एफ. कॉड (1970) का संबंधपरक मॉडल सबसे प्रचलित है। इसमें अलग तालिकाएँ साझी कुंजी से जुड़ती हैं और प्रश्न SQL भाषा में पूछे जाते हैं।
उदाहरण: ‘वे गाँव चुनो जिनकी जनसंख्या 2,000 से अधिक है और जहाँ विद्यालय नहीं है।’
## कौन-सा प्रारूप कब
ढाल, वर्षा और उपग्रह चित्र पर काम हो तो रैस्टर; सड़क, पाइपलाइन, भूमि सीमा और पते पर काम हो तो वेक्टर। अधिकतर परियोजनाओं में दोनों साथ चलते हैं।
## परीक्षा बिंदु
- GIS के आरंभिक विकास में रोजर टॉमलिनसन का कनाडा GIS (1960 का दशक) प्रसिद्ध है।
- रैस्टर में स्थिति पंक्ति-स्तंभ से, वेक्टर में X, Y से मिलती है।
## अभ्यास
प्रश्न 1. 5 5 5 7 7 को रन-लेंथ में लिखिए। उत्तर: तीन 5, दो 7।
प्रश्न 2. एक-से-एक पड़ोस का ज्ञान किससे आता है? उत्तर: टोपोलॉजी से।`,
en:`## Introduction
A computer knows neither mountain nor river; it knows only figures. So the first work of a GIS is to turn the real world into figures. There are two roads for this. First, lay a net on the earth and write a value in each box; this is raster. Second, take each thing as a point, line or polygon and write down its coordinates; this is vector. A photograph taken with a mobile is like a raster, and its boxes begin to show when it is greatly enlarged; while the line of a road on a web map stays clear even when enlarged. But shape is not everything. The name of that road, its width and the year of its repair are also needed; these attribute data stay in a table. In this topic we shall understand through simple examples the structure of raster, vector and attribute data, the forms of files, the way of compressing, topology, and the gains and limits of the two formats.
## The raster format
The area is divided into rows and columns of equal cells (pixels); there is one value in each cell.
- For what: a thing that changes continuously, such as height, temperature, a satellite image.
- The size of the cell is the resolution. A cell of 30 metres covers 900 square metres.
- When the cell is halved the number of cells becomes four times.
## Compressing a raster
When the values that follow one another are alike they are counted and written. This is called run-length coding.
Example: 4A 3B 1C in place of A A A A B B B C. Eight values have come into three pairs.
In a quadtree the area is divided again and again into four parts till each part is alike throughout.
## The vector format
| Shape | Dimension | Example |
| Point | 0 | Well, town (at a small scale) |
| Line | 1 | Road, river |
| Polygon | 2 | District, lake, field |
The same town is a point at a small scale and a polygon at a large scale.
## Spaghetti and topology
In the spaghetti model each line is written separately; the shared boundary of two neighbouring districts comes twice. In the topological model the computer also knows what is joined to what, who is whose neighbour and what is within what. This knowledge of relations is called topology. Finding a route and asking about neighbours are possible only through it.
## Raster and vector compared
| Basis | Raster | Vector |
| Structure | Simple net | Complex coordinates |
| Accuracy of boundary | Depends on the cell | Greater |
| Arithmetic of layers | Easy | Hard |
| Network analysis | Weak | Good |
| File | Mostly large | Mostly small |
| Forms | GeoTIFF, IMG | Shapefile, GeoJSON, GeoPackage |
A shapefile is not a single file: the shape is in .shp, the index in .shx and the table in .dbf; the projection is in .prj.
## The attribute data format
- Table: a row is one thing (record), a column one attribute (field).
- Primary key: the unique identity of each row.
Four models of a database, old and new: hierarchical (like a tree), network, relational and object-oriented. The relational model of E. F. Codd (1970) is the most common. In it separate tables are joined by a shared key and questions are asked in the SQL language.
Example: ‘Select those villages whose population is more than 2,000 and where there is no school.’
## Which format when
Raster when the work is on slope, rainfall and satellite images; vector when it is on roads, pipelines, land boundaries and addresses. In most projects both go together.
## Points for the examination
- In the early growth of GIS the Canada GIS of Roger Tomlinson (the 1960s) is famous.
- Position is got from row and column in raster, from X and Y in vector.
## Practice
Question 1. Write 5 5 5 7 7 in run-length form. Answer: Three 5, two 7.
Question 2. From what does knowledge of who is next to whom come? Answer: From topology.`},

/* 6. GIS के कार्य (रूपांतरण, संपादन एवं विश्लेषण) */
{hi:`## परिचय
GIS को केवल ‘नक्शा बनाने वाला सॉफ़्टवेयर’ समझना वैसा ही है जैसे रसोई को केवल थाली सजाने की जगह मानना। असली काम उससे पहले होता है: सामान लाना, साफ़ करना, काटना और पकाना। GIS में भी आँकड़ा पहले मशीन के योग्य रूप में बदला जाता है (रूपांतरण), फिर उसकी ग़लतियाँ सुधारी जाती हैं (संपादन) और तब उससे नया ज्ञान निकाला जाता है (विश्लेषण)। अनुभव यह है कि किसी परियोजना का सबसे अधिक समय और धन पहले दो कामों में लगता है, जबकि लोग तीसरे की चर्चा करते हैं। विश्लेषण ही GIS को साधारण मानचित्रकला से अलग करता है, क्योंकि वह ऐसे प्रश्नों का उत्तर देता है जो किसी एक नक्शे में लिखे नहीं होते। इस टॉपिक में हम तीनों कार्यों को क्रम से पढ़ेंगे और एक पूरा उदाहरण करेंगे: किसी पहाड़ी ज़िले में विद्यालय के लिए सुरक्षित और सुगम जगह चुनना। साथ ही देखेंगे कि परतों को जोड़ते समय कौन-सी भूलें आम हैं।
## GIS के घटक
हार्डवेयर, सॉफ़्टवेयर, आँकड़ा, लोग और विधि। QGIS मुफ़्त और मुक्त सॉफ़्टवेयर है; ArcGIS व्यावसायिक।
## 1. रूपांतरण
- स्कैनिंग: काग़ज़ के नक्शे से रैस्टर बनाना।
- अंकीकरण (डिजिटाइज़िंग): स्क्रीन पर चित्र के ऊपर रेखा खींचकर वेक्टर बनाना।
- भू-कूटन (जियोकोडिंग): पते को निर्देशांक में बदलना।
- वेक्टर से रैस्टर और रैस्टर से वेक्टर।
- प्रक्षेप बदलना और एक फ़ाइल रूप से दूसरे में ले जाना।
## 2. संपादन: आम ग़लतियाँ
| ग़लती | क्या है |
| अंडरशूट | रेखा जोड़ से पहले रुक गई |
| ओवरशूट | रेखा जोड़ से आगे निकल गई |
| स्लिवर | दो बार खींची सीमा के बीच पतला झूठा बहुभुज |
| खुला बहुभुज | सीमा बंद नहीं हुई |
| ग़लत लेबल | गुण ग़लत वस्तु से जुड़ा |
सुधार के औज़ार: स्नैपिंग (पास के सिरे को चिपकाना), टोपोलॉजी के नियम, किनारा मिलान (एज मैचिंग) और रबर-शीटिंग।
## 3. विश्लेषण
- पूछताछ: गुण से (घनत्व 500 से अधिक) या स्थान से (नदी से 1 किमी के भीतर)।
- पुनर्वर्गीकरण: ढाल के अंशों को ‘ठीक, मध्यम, ख़राब’ में बदलना।
- बफ़र: बिंदु, रेखा या क्षेत्र के चारों ओर निश्चित दूरी का घेरा।
- अधिचित्रण (ओवरले): परतों को जोड़कर नई परत।
- जाल विश्लेषण: सबसे छोटा मार्ग, सेवा क्षेत्र।
- सतह विश्लेषण: ढाल, दिशा, दृश्य क्षेत्र।
- अंतर्वेशन: ज्ञात बिंदुओं से बीच का मान, जैसे IDW और क्रिगिंग।
## अधिचित्रण के नियम
| क्रिया | क्या बचता है |
| इंटरसेक्ट | केवल दोनों का साझा भाग |
| यूनियन | दोनों का पूरा क्षेत्र |
| क्लिप | पहली परत, दूसरी की सीमा तक |
| इरेज़ | पहली परत, दूसरी को हटाकर |
तर्क के शब्द: AND (दोनों शर्तें), OR (कोई एक), NOT (यह नहीं)।
## उदाहरण: विद्यालय की जगह
1. ढाल 15° से कम: हाँ = 1, नहीं = 0।
2. सड़क से 500 मीटर का बफ़र: भीतर = 1।
3. नाले से 100 मीटर का बफ़र: बाहर = 1।
4. तीनों का गुणा: 1 × 1 × 1 = 1 वाली जगह ही ठीक; कोई भी 0 हो तो जगह बाहर।
कुछ शर्तें अधिक ज़रूरी हों तो भार देते हैं। अंक: ढाल 8 (भार 0.5), सड़क 6 (0.3), जल 5 (0.2)। कुल = 4 + 1.8 + 1 = 6.8।
## सावधानियाँ
- सभी परतों का प्रक्षेप और डेटम एक हो।
- अलग मापक की परतें मिलाने पर परिणाम सबसे मोटी परत जितना ही शुद्ध है।
- हर परत की ग़लती जुड़ती जाती है।
## परीक्षा बिंदु
- मानचित्र बीजगणित (मैप अलजेब्रा) का नाम डाना टॉमलिन से जुड़ा है।
- थीसेन बहुभुज हर बिंदु का सबसे निकट क्षेत्र बताता है।
## अभ्यास
प्रश्न 1. नदी के दोनों ओर 200 मीटर की पट्टी किससे बनेगी? उत्तर: बफ़र से।
प्रश्न 2. रेखा जोड़ से पहले रुक जाए तो? उत्तर: अंडरशूट।`,
en:`## Introduction
To take a GIS to be only ‘software for making maps’ is like taking a kitchen to be only a place for arranging the plate. The real work is done before that: bringing the material, cleaning, cutting and cooking. In a GIS too the data are first changed into a form fit for the machine (conversion), then their mistakes are put right (editing) and only then is new knowledge drawn from them (analysis). Experience shows that most of the time and money of a project goes into the first two, while people talk of the third. Analysis is what sets a GIS apart from ordinary map making, because it answers questions that are not written in any one map. In this topic we shall read the three functions in order and do one full example: choosing a safe and easily reached place for a school in a hill district. We shall also see which mistakes are common in joining layers.
## Components of a GIS
Hardware, software, data, people and method. QGIS is free and open software; ArcGIS is commercial.
## 1. Conversion
- Scanning: making a raster from a paper map.
- Digitising: making a vector by drawing lines over a picture on the screen.
- Geocoding: turning an address into coordinates.
- Vector to raster and raster to vector.
- Changing the projection and going from one file form to another.
## 2. Editing: common mistakes
| Mistake | What it is |
| Undershoot | The line stopped before the junction |
| Overshoot | The line went beyond the junction |
| Sliver | A thin false polygon between a boundary drawn twice |
| Open polygon | The boundary did not close |
| Wrong label | The attribute is tied to the wrong thing |
Tools of correction: snapping (sticking near ends together), rules of topology, edge matching and rubber sheeting.
## 3. Analysis
- Query: by attribute (density more than 500) or by place (within 1 km of the river).
- Reclassification: turning degrees of slope into ‘good, medium, bad’.
- Buffer: a belt of fixed distance round a point, line or area.
- Overlay: a new layer by joining layers.
- Network analysis: the shortest route, a service area.
- Surface analysis: slope, aspect, viewshed.
- Interpolation: values in between from known points, such as IDW and kriging.
## Rules of overlay
| Operation | What is left |
| Intersect | Only the part common to both |
| Union | The whole area of both |
| Clip | The first layer, up to the limit of the second |
| Erase | The first layer with the second taken out |
Words of logic: AND (both conditions), OR (either one), NOT (not this).
## Example: the place of a school
1. Slope less than 15°: yes = 1, no = 0.
2. A buffer of 500 metres from the road: inside = 1.
3. A buffer of 100 metres from the stream: outside = 1.
4. Multiply the three: only the place with 1 × 1 × 1 = 1 is fit; if any is 0 the place is out.
If some conditions are more necessary they are given weights. Scores: slope 8 (weight 0.5), road 6 (0.3), water 5 (0.2). Total = 4 + 1.8 + 1 = 6.8.
## Cautions
- All layers should have one projection and datum.
- When layers of different scales are joined the result is only as accurate as the coarsest layer.
- The error of each layer goes on adding up.
## Points for the examination
- The name of Dana Tomlin is linked with map algebra.
- A Thiessen polygon tells the area nearest to each point.
## Practice
Question 1. By what will a belt of 200 metres on both sides of a river be made? Answer: By a buffer.
Question 2. What if a line stops before the junction? Answer: Undershoot.`},

/* 7. अंकीय उच्चता मॉडल (DEM) */
{hi:`## परिचय
केदारनाथ की 2013 की बाढ़ के बाद योजनाकारों ने पूछा: पानी किस रास्ते से आया, कौन-सा ढाल सबसे खड़ा है और कौन-से गाँव नदी के तल से कुछ ही मीटर ऊपर हैं? इन तीनों प्रश्नों का उत्तर एक ही वस्तु से मिलता है: ऊँचाई का अंकीय चित्र। अंकीय उच्चता मॉडल (DEM) धरातल की ऊँचाई को नियमित जाली के ख़ानों में संख्या के रूप में रखता है। काग़ज़ के समोच्च मानचित्र में भी ऊँचाई होती है, पर उससे कंप्यूटर स्वयं ढाल, नदी और दृश्य क्षेत्र नहीं निकाल सकता; DEM से निकाल सकता है। इसीलिए बाँध, सड़क, मोबाइल टावर, बाढ़ क्षेत्र और भूस्खलन, सभी के अध्ययन में यह पहली ज़रूरत है। इस टॉपिक में हम DEM, DSM और DTM का अंतर, बनाने की विधियाँ, प्रमुख मुफ़्त स्रोत, ढाल निकालने की गणना, जलविज्ञान में उपयोग के चरण, अनुप्रयोग और सीमाएँ सरल भाषा में पढ़ेंगे। हर गणना छोटी संख्याओं से की गई है, ताकि आप उसे काग़ज़ पर स्वयं दोहरा सकें।
## DEM, DSM और DTM
| नाम | क्या दिखाता है |
| DSM (सतह मॉडल) | पेड़ और भवन की चोटी सहित ऊपरी सतह |
| DTM (भूभाग मॉडल) | केवल नंगी ज़मीन, कभी-कभी कटक और नदी रेखाओं सहित |
| DEM | सामान्य नाम; प्रायः नंगी ज़मीन की ऊँचाई |
DSM में से DTM घटाने पर पेड़ या भवन की ऊँचाई मिलती है। यदि DSM 812 मीटर और DTM 800 मीटर है, तो पेड़ 12 मीटर ऊँचा है।
## दो बनावटें
- जाली (ग्रिड): बराबर कोशिकाएँ, सरल गणना।
- TIN: असमान त्रिभुजों का जाल। ऊबड़-खाबड़ जगह छोटे और समतल जगह बड़े त्रिभुज; इसलिए कम आँकड़े में अधिक विवरण।
## बनाने की विधियाँ
1. भूमि सर्वेक्षण और GNSS।
2. समोच्च रेखाओं का अंकीकरण और अंतर्वेशन।
3. त्रिविम (स्टीरियो) चित्र, जैसे कार्टोसैट-1।
4. रडार इंटरफ़ेरोमेट्री (InSAR), जैसे SRTM।
5. लिडार: लेज़र किरण, सबसे सूक्ष्म; पेड़ों के बीच से ज़मीन तक पहुँचती है।
## मुफ़्त स्रोत
| स्रोत | विभेदन |
| SRTM (फ़रवरी 2000) | लगभग 30 मीटर |
| ASTER GDEM | लगभग 30 मीटर |
| कार्टोडेम (भारत) | लगभग 30 मीटर (मुक्त रूप) |
| कोपरनिकस DEM | लगभग 30 मीटर |
SRTM लगभग 60° उत्तर से 56° दक्षिण तक ही है।
## ढाल की गणना
ढाल % = (ऊर्ध्वाधर अंतर ÷ क्षैतिज दूरी) × 100।
उदाहरण: पड़ोसी कोशिकाओं की ऊँचाई 1,200 और 1,215 मीटर है और कोशिका 30 मीटर की। ढाल = 15 ÷ 30 × 100 = 50%, अर्थात् लगभग 26.6°। ध्यान दें: 100% ढाल 45° होता है, 90° नहीं।
## DEM से क्या-क्या बनता है
- ढाल और ढाल की दिशा (आस्पेक्ट)।
- पहाड़ी छाया (हिलशेड): नक्शे में उभार।
- समोच्च रेखाएँ और परिच्छेदिका।
- दृश्य क्षेत्र (व्यूशेड): एक बिंदु से क्या-क्या दिखता है।
- आयतन: बाँध में कितना जल आएगा।
## नदी जाल निकालने के चरण
1. झूठे गड्ढे भरना (फ़िल सिंक)।
2. बहाव की दिशा: आठ पड़ोसियों में सबसे नीचे की ओर (D8)।
3. बहाव संचय: हर कोशिका में ऊपर की कितनी कोशिकाओं का जल आता है।
4. सीमा तय करना: जैसे 500 से अधिक संचय वाली कोशिका को नदी मानो।
5. निकास बिंदु से जलग्रहण क्षेत्र बनाना।
## सीमाएँ
- घने जंगल और नगर में रडार ऊपरी सतह नापता है।
- खड़ी घाटी में रडार की छाया से ख़ाली जगह रह जाती है।
- 30 मीटर का DEM गली की बाढ़ नहीं बता सकता।
- तिथि देखें: भूस्खलन के बाद ज़मीन बदल जाती है।
## परीक्षा बिंदु
- LiDAR = प्रकाश से खोज और दूरी मापन।
- उत्तर की ओर मुख वाला ढाल हिमालय में ठंडा और नम रहता है, इसलिए आस्पेक्ट वन अध्ययन में उपयोगी है।
## अभ्यास
प्रश्न 1. ऊँचाई अंतर 9 मीटर और दूरी 90 मीटर हो तो ढाल? उत्तर: 10%।
प्रश्न 2. त्रिभुजों वाला मॉडल कौन-सा है? उत्तर: TIN।`,
en:`## Introduction
After the flood of 2013 at Kedarnath planners asked: by which path did the water come, which slope is the steepest and which villages are only a few metres above the river bed? The answer to all three comes from one thing: a digital picture of height. A digital elevation model (DEM) keeps the height of the ground as numbers in the boxes of a regular net. A contour map on paper too has height, but from it the computer cannot by itself draw out slope, river and viewshed; from a DEM it can. That is why it is the first need in the study of dams, roads, mobile towers, flood areas and landslides alike. In this topic we shall read in simple language the difference of DEM, DSM and DTM, the ways of making them, the chief free sources, the reckoning of slope, the steps of use in hydrology, the applications and the limitations.
## DEM, DSM and DTM
| Name | What it shows |
| DSM (surface model) | The upper surface with the tops of trees and buildings |
| DTM (terrain model) | Only bare ground, sometimes with ridge and river lines |
| DEM | The general name; mostly the height of bare ground |
Taking the DTM from the DSM gives the height of trees or buildings. If the DSM is 812 metres and the DTM 800 metres, the tree is 12 metres high.
## Two structures
- Net (grid): equal cells, simple reckoning.
- TIN: a net of unequal triangles. Small triangles in rough places and large ones in flat places; so more detail with fewer data.
## Ways of making
1. Ground survey and GNSS.
2. Digitising contour lines and interpolation.
3. Stereo images, such as Cartosat-1.
4. Radar interferometry (InSAR), such as SRTM.
5. LiDAR: laser rays, the finest; they reach the ground through trees.
## Free sources
| Source | Resolution |
| SRTM (February 2000) | About 30 metres |
| ASTER GDEM | About 30 metres |
| CartoDEM (India) | About 30 metres (free form) |
| Copernicus DEM | About 30 metres |
SRTM is only from about 60° north to 56° south.
## Reckoning of slope
Slope % = (vertical difference ÷ horizontal distance) × 100.
Example: the heights of neighbouring cells are 1,200 and 1,215 metres and the cell is of 30 metres. Slope = 15 ÷ 30 × 100 = 50%, that is, about 26.6°. Note: a slope of 100% is 45° and not 90°.
## What is made from a DEM
- Slope and the direction of slope (aspect).
- Hillshade: relief in the map.
- Contour lines and profiles.
- Viewshed: what can be seen from a point.
- Volume: how much water a dam will hold.
## Steps for drawing out the river network
1. Filling false pits (fill sinks).
2. Direction of flow: towards the lowest of eight neighbours (D8).
3. Flow accumulation: the water of how many cells above comes to each cell.
4. Fixing a limit: for instance, take a cell with more than 500 accumulation to be a river.
5. Making the catchment from the outlet point.
## Limitations
- In dense forest and town radar measures the upper surface.
- In a steep valley empty places are left by the shadow of the radar.
- A DEM of 30 metres cannot tell of a flood in a lane.
- See the date: the ground changes after a landslide.
## Points for the examination
- LiDAR = light detection and ranging.
- A slope facing north stays cold and moist in the Himalaya, so aspect is useful in the study of forests.
## Practice
Question 1. What is the slope if the difference of height is 9 metres and the distance 90 metres? Answer: 10%.
Question 2. Which is the model with triangles? Answer: TIN.`}

];
