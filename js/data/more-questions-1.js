/* भूगोल अध्ययन — अतिरिक्त MCQ (भाग 1): हर प्रश्नपत्र को 30 से 50 प्रश्न तक ले जाने के लिए।
 * Appends to BHUGOL.EXTRA[bank]. Format: [hiQ, [hi options], enQ, [en options], correctIndex]. Keep after extra-questions.js. */
(function(E){
function add(k, list){ E[k] = (E[k] || []).concat(list); }

add('physical', [
["एस्थेनोस्फ़ीयर किसका भाग है?",["ऊपरी मैंटल","भीतरी क्रोड","भूपर्पटी","बाह्य क्रोड"],"The asthenosphere is part of the?",["Upper mantle","Inner core","Crust","Outer core"],0],
["‘सीमा’ (SIMA) परत मुख्यतः किन तत्वों से बनी है?",["सिलिका और एल्युमिनियम","निकल और लोहा","सिलिका और मैग्नीशियम","कार्बन और ऑक्सीजन"],"The SIMA layer is made mainly of?",["Silica and aluminium","Nickel and iron","Silica and magnesium","Carbon and oxygen"],2],
["पृथ्वी का औसत घनत्व लगभग कितना है?",["2.7 ग्राम/घन सेमी","5.5 ग्राम/घन सेमी","9.8 ग्राम/घन सेमी","1.0 ग्राम/घन सेमी"],"The average density of the Earth is about?",["2.7 g/cm³","5.5 g/cm³","9.8 g/cm³","1.0 g/cm³"],1],
["बाह्य और आंतरिक क्रोड के बीच की असंबद्धता कौन-सी है?",["मोहो","कोनराड","गुटेनबर्ग","लेहमैन"],"Which discontinuity separates the outer and inner core?",["Moho","Conrad","Gutenberg","Lehmann"],3],
["भूकंप से सबसे अधिक विनाश किन तरंगों से होता है?",["P तरंगें","S तरंगें","सतही (L) तरंगें","रेडियो तरंगें"],"Which waves cause the most damage in an earthquake?",["P waves","S waves","Surface (L) waves","Radio waves"],2],
["रिक्टर पैमाना भूकंप का क्या मापता है?",["तीव्रता (प्रभाव)","परिमाण (ऊर्जा)","गहराई","अवधि"],"The Richter scale measures an earthquake's?",["Intensity (effects)","Magnitude (energy)","Depth","Duration"],1],
["डायनासोर किस काल के अंत में विलुप्त हुए?",["क्रिटेशियस","जुरासिक","कैम्ब्रियन","प्लीस्टोसीन"],"Dinosaurs became extinct at the end of which period?",["Cretaceous","Jurassic","Cambrian","Pleistocene"],0],
["वर्तमान भूवैज्ञानिक युग (Epoch) कौन-सा है?",["प्लीस्टोसीन","मायोसीन","होलोसीन","इओसीन"],"Which is the present geological epoch?",["Pleistocene","Miocene","Holocene","Eocene"],2],
["‘समस्थिति’ (Isostasy) शब्द सबसे पहले किसने प्रयोग किया?",["डटन","वेगनर","डेविस","होम्स"],"Who first used the term isostasy?",["Dutton","Wegener","Davis","Holmes"],0],
["वेगनर की पुस्तक का नाम क्या था?",["द ओरिजिन ऑफ़ कॉन्टिनेंट्स एंड ओशंस","कॉसमॉस","द फ़ेस ऑफ़ द अर्थ","प्रिंसिपल्स ऑफ़ जियोलॉजी"],"What was the title of Wegener's book?",["The Origin of Continents and Oceans","Kosmos","The Face of the Earth","Principles of Geology"],0],
["पैंजिया के उत्तरी भाग को क्या कहा गया?",["गोंडवाना","लॉरेशिया","पैंथालासा","टेथिस"],"What was the northern part of Pangaea called?",["Gondwana","Laurasia","Panthalassa","Tethys"],1],
["मध्य-अटलांटिक कटक किस प्रकार की प्लेट सीमा है?",["अभिसारी","संरक्षी","अपसारी","रूपांतर"],"The Mid-Atlantic Ridge is what type of plate boundary?",["Convergent","Conservative","Divergent","Transform"],2],
["विश्व का सबसे गहरा गर्त कौन-सा है?",["जावा गर्त","प्यूर्टो रिको गर्त","मेरियाना गर्त","टोंगा गर्त"],"Which is the deepest trench in the world?",["Java Trench","Puerto Rico Trench","Mariana Trench","Tonga Trench"],2],
["महासागरीय जल की औसत लवणता लगभग कितनी है?",["35‰","10‰","70‰","3.5‰"],"What is the average salinity of ocean water?",["35‰","10‰","70‰","3.5‰"],0],
["गल्फ़ स्ट्रीम किस प्रकार की धारा है?",["ठंडी","गर्म","ज्वारीय","अधोप्रवाही"],"What kind of current is the Gulf Stream?",["Cold","Warm","Tidal","Downwelling"],1],
["दीर्घ ज्वार (Spring tide) कब आता है?",["अमावस्या और पूर्णिमा को","केवल अष्टमी को","केवल ग्रहण पर","हर सप्ताह"],"When do spring tides occur?",["At new moon and full moon","Only at quarter moon","Only during eclipses","Every week"],0],
["प्रवाल वलय-द्वीप (एटॉल) की उत्पत्ति का अवतलन सिद्धांत किसने दिया?",["डेली","डार्विन","मरे","डाना"],"Who gave the subsidence theory of atolls?",["Daly","Darwin","Murray","Dana"],1],
["महासागर में वह परत जहाँ गहराई के साथ तापमान तेज़ी से घटता है?",["थर्मोक्लाइन","हेलोक्लाइन","पिक्नोक्लाइन","ओज़ोन परत"],"The ocean layer where temperature falls rapidly with depth is the?",["Thermocline","Halocline","Pycnocline","Ozone layer"],0],
["समुद्र तल पर मानक वायुदाब कितना है?",["1013.25 मिलीबार","913 मिलीबार","1113 मिलीबार","760 मिलीबार"],"Standard sea-level air pressure is?",["1013.25 mb","913 mb","1113 mb","760 mb"],0],
["गरज-तूफ़ान से जुड़े बादल कौन-से हैं?",["सिरस","स्ट्रेटस","कपासी वर्षा (क्यूम्यूलोनिम्बस)","आल्टोस्ट्रेटस"],"Which clouds are associated with thunderstorms?",["Cirrus","Stratus","Cumulonimbus","Altostratus"],2]
]);

add('geomorph', [
["‘भू-आकृति विज्ञान’ का अंग्रेज़ी शब्द Geomorphology किन यूनानी शब्दों से बना है?",["भू, आकृति, अध्ययन","जल, वायु, अग्नि","पृथ्वी, समय, स्थान","शैल, मृदा, जल"],"Geomorphology comes from Greek words meaning?",["Earth, form, study","Water, air, fire","Earth, time, space","Rock, soil, water"],0],
["‘वर्तमान भूतकाल की कुंजी है’—यह किस सिद्धांत का सार है?",["विनाशवाद","एकरूपतावाद","नियतिवाद","संभववाद"],"‘The present is the key to the past’ sums up which principle?",["Catastrophism","Uniformitarianism","Determinism","Possibilism"],1],
["एकरूपतावाद के सिद्धांत के प्रवर्तक कौन थे?",["जेम्स हटन","डब्ल्यू. एम. डेविस","एल. सी. किंग","जे. टी. हैक"],"Who founded the principle of uniformitarianism?",["James Hutton","W. M. Davis","L. C. King","J. T. Hack"],0],
["एल. सी. किंग के अनुसार चक्र के अंत में बनने वाला समतल भूभाग क्या कहलाता है?",["पेनीप्लेन","पेडीप्लेन","पेनेप्लेन","इटचप्लेन"],"In L. C. King's model, the final plain is called?",["Peneplain","Pediplain","Panplain","Etchplain"],1],
["पेंक ने ढालों के विकास को किस प्रक्रिया से समझाया?",["समानांतर निवर्तन","ढाल का घटना (डाउनवियरिंग)","केवल हिमनदन","केवल भ्रंशन"],"Penck explained slope development mainly by?",["Parallel retreat","Slope decline","Glaciation only","Faulting only"],0],
["हैक का मॉडल किस नाम से जाना जाता है?",["गतिक संतुलन (समय-स्वतंत्र) मॉडल","अपरदन चक्र","पेडीप्लेन मॉडल","विवर्तनिक चक्र"],"Hack's model is known as the?",["Dynamic equilibrium (time-independent) model","Cycle of erosion","Pediplain model","Tectonic cycle"],0],
["पेडीमेंट प्रायः किस जलवायु में बनता है?",["शुष्क और अर्ध-शुष्क","टुंड्रा","भूमध्यरेखीय","हिमनदीय"],"Pediments usually form in which climate?",["Arid and semi-arid","Tundra","Equatorial","Glacial"],0],
["भूकंपीय तीव्रता का मरकेली पैमाना किस पर आधारित है?",["उपकरणों से मापी ऊर्जा","देखे गए प्रभाव और क्षति","गहराई","तरंग वेग"],"The Mercalli scale is based on?",["Instrument-measured energy","Observed effects and damage","Depth","Wave velocity"],1],
["ज्वालामुखी के मुख पर बना बड़ा गोल गड्ढा जो धँसने से बनता है?",["काल्डेरा","डाइक","सिल","लैकोलिथ"],"A large crater formed by collapse at a volcano's summit is a?",["Caldera","Dyke","Sill","Laccolith"],0],
["भ्रंशों के बीच नीचे धँसा भूखंड क्या कहलाता है?",["हॉर्स्ट","ग्रैबेन (भ्रंश घाटी)","अपनति","अभिनति"],"A block that sinks between faults is a?",["Horst","Graben (rift valley)","Anticline","Syncline"],1],
["दो भ्रंशों के बीच ऊपर उठा भूखंड क्या कहलाता है?",["ग्रैबेन","हॉर्स्ट (ब्लॉक पर्वत)","काल्डेरा","मेसा"],"A block raised between two faults is a?",["Graben","Horst (block mountain)","Caldera","Mesa"],1],
["तेज़ ढाल पर अचानक चट्टानों का गिरना क्या कहलाता है?",["मृदा सर्पण","शैल पतन","सॉलिफ़्लक्शन","अवतलन"],"The sudden fall of rocks down a steep slope is?",["Soil creep","Rockfall","Solifluction","Subsidence"],1],
["नदी के निचले भाग में बनी अर्धचंद्राकार झील कैसे बनती है?",["विसर्प के कट जाने से","हिमनद से","ज्वालामुखी से","भ्रंशन से"],"How does an oxbow-like crescent lake form in a river's lower course?",["When a meander is cut off","By a glacier","By a volcano","By faulting"],0],
["जलप्रपात के नीचे बना गहरा गड्ढा क्या कहलाता है?",["प्लंज पूल","पॉटहोल","सर्क","डोलाइन"],"The deep hollow at the foot of a waterfall is a?",["Plunge pool","Pothole","Cirque","Doline"],0],
["हिमनद द्वारा घिसी चट्टान का एक ओर चिकना, दूसरी ओर खुरदरा टीला?",["रॉश मूटोने","ड्रमलिन","एस्कर","केम"],"A glaciated rock smooth on one side and rough on the other is a?",["Roche moutonnée","Drumlin","Esker","Kame"],0],
["उल्टी नाव के आकार का हिमोढ़ का टीला क्या कहलाता है?",["एस्कर","ड्रमलिन","केम","बरखान"],"An egg- or boat-shaped hill of glacial till is a?",["Esker","Drumlin","Kame","Barchan"],1],
["समुद्र तट पर तरंग अपरदन से बनी खड़ी चट्टान?",["क्लिफ़","स्पिट","टोम्बोलो","लैगून"],"A steep rock face cut by waves at the coast is a?",["Cliff","Spit","Tombolo","Lagoon"],0],
["किसी द्वीप को मुख्य भूमि से जोड़ने वाली रेत की पट्टी?",["टोम्बोलो","स्टैक","आर्क","क्लिफ़"],"A sand bar joining an island to the mainland is a?",["Tombolo","Stack","Arch","Cliff"],0],
["पवन द्वारा रेत उड़ाकर बना गर्त क्या कहलाता है?",["अपवाहन गर्त","प्लंज पूल","सर्क","विलय रंध्र"],"A hollow scooped out by wind removing sand is a?",["Deflation hollow","Plunge pool","Cirque","Sinkhole"],0],
["चूना पत्थर क्षेत्र में सतह पर बना कीप-आकार गड्ढा?",["विलय रंध्र (सिंकहोल/डोलाइन)","सर्क","काल्डेरा","प्लेया"],"A funnel-shaped hollow on a limestone surface is a?",["Sinkhole (doline)","Cirque","Caldera","Playa"],0]
]);

add('human', [
["‘मानव भूगोल पृथ्वी और मनुष्य के परिवर्तनशील संबंधों का अध्ययन है’—यह परिभाषा किसकी है?",["रैटज़ेल","एलेन सेम्पल","हंटिंगटन","ब्लाश"],"‘Human geography is the study of the changing relationship between unresting man and the unstable earth’ — whose definition?",["Ratzel","Ellen Semple","Huntington","Blache"],1],
["मानव भूगोल का जनक किसे माना जाता है?",["रैटज़ेल","हम्बोल्ट","रिटर","कांट"],"Who is regarded as the father of human geography?",["Ratzel","Humboldt","Ritter","Kant"],0],
["‘जेनर डी वी’ (जीवन-शैली) की संकल्पना किसने दी?",["ब्लाश","रैटज़ेल","सेम्पल","टेलर"],"Who gave the concept of genre de vie?",["Vidal de la Blache","Ratzel","Semple","Taylor"],0],
["‘ला ज्योग्राफ़ी ह्यूमेन’ (1910) के लेखक कौन हैं?",["जीन ब्रून्स","डिमांजियाँ","फ़ेब्र","सोर"],"Who wrote La Géographie Humaine (1910)?",["Jean Brunhes","Demangeon","Febvre","Sorre"],0],
["संभाव्यतावाद (Probabilism) की संकल्पना किसने दी?",["ओ.एच.के. स्पेट","ग्रिफ़िथ टेलर","सेम्पल","बैरोज़"],"Who proposed probabilism?",["O. H. K. Spate","Griffith Taylor","Semple","Barrows"],0],
["‘भूगोल मानव पारिस्थितिकी के रूप में’ विचार किसका है?",["हार्लन बैरोज़","कार्ल सावर","हार्टशोर्न","बंज"],"‘Geography as human ecology’ was proposed by?",["Harlan Barrows","Carl Sauer","Hartshorne","Bunge"],0],
["सांस्कृतिक भूदृश्य उपागम किससे जुड़ा है?",["कार्ल सावर","रैटज़ेल","मैकिंडर","वेबर"],"The cultural landscape approach is associated with?",["Carl Sauer","Ratzel","Mackinder","Weber"],0],
["कल्याणकारी उपागम का मूल प्रश्न ‘कौन क्या कहाँ और कैसे पाता है’ किसने दिया?",["डेविड स्मिथ","यी-फ़ू तुआन","शेफ़र","लॉश"],"‘Who gets what, where and how’ is the core question of welfare geography, given by?",["David Smith","Yi-Fu Tuan","Schaefer","Lösch"],0],
["मानववादी उपागम में किस पर बल दिया जाता है?",["मानव अनुभव, मूल्य और स्थान-बोध","केवल सांख्यिकी","केवल भू-आकृति","केवल जलवायु"],"The humanistic approach stresses?",["Human experience, values and sense of place","Statistics only","Landforms only","Climate only"],0],
["आधुनिक मानव (होमो सेपियन्स) की उत्पत्ति सबसे अधिक मान्य रूप से कहाँ हुई?",["अफ़्रीका","यूरोप","ऑस्ट्रेलिया","दक्षिण अमेरिका"],"Where did modern humans (Homo sapiens) most likely originate?",["Africa","Europe","Australia","South America"],0],
["सीधा खड़ा होकर चलने वाला प्रारंभिक मानव कौन था?",["होमो इरेक्टस","होमो हैबिलिस","निएंडरथल","होमो सेपियन्स"],"Which early human was named for walking upright?",["Homo erectus","Homo habilis","Neanderthal","Homo sapiens"],0],
["‘औज़ार बनाने वाला मानव’ किसे कहा जाता है?",["होमो हैबिलिस","होमो इरेक्टस","होमो सेपियन्स","क्रोमैग्नन"],"Which early human is called the ‘handy man’ (tool-maker)?",["Homo habilis","Homo erectus","Homo sapiens","Cro-Magnon"],0],
["ग्रिफ़िथ टेलर का प्रजातियों के प्रसार से जुड़ा सिद्धांत क्या कहलाता है?",["प्रवास-कटिबंध (Migration zone) सिद्धांत","केंद्र-स्थल सिद्धांत","हृदय-स्थल सिद्धांत","अपरदन चक्र"],"Griffith Taylor's theory of racial dispersal is called the?",["Migration zone theory","Central place theory","Heartland theory","Cycle of erosion"],0],
["ठंडे प्रदेशों के लोगों की नाक प्रायः कैसी होती है, जिसे अनुकूलन माना जाता है?",["पतली और लंबी","चौड़ी और चपटी","कोई अंतर नहीं","केवल छोटी"],"People of cold regions often have which nose form, seen as an adaptation?",["Narrow and long","Broad and flat","No difference","Only short"],0],
["अंडमान की कौन-सी जनजाति आज भी बाहरी संपर्क से अलग रहती है?",["सेंटिनली","भील","गोंड","संथाल"],"Which Andaman tribe still avoids outside contact?",["Sentinelese","Bhil","Gond","Santhal"],0],
["गोंड जनजाति मुख्य रूप से कहाँ पाई जाती है?",["मध्य भारत (मध्य प्रदेश, छत्तीसगढ़)","केरल","लद्दाख","असम घाटी"],"Where are the Gonds mainly found?",["Central India (MP, Chhattisgarh)","Kerala","Ladakh","Assam valley"],0],
["नागालैंड-मणिपुर की जनजातियों में झूम कृषि के अतिरिक्त कौन-सी विशेषता प्रमुख है?",["मोरुंग (युवा गृह)","इग्लू","बरखान","यर्ट"],"Besides jhum, which institution is typical of Naga tribes?",["Morung (youth dormitory)","Igloo","Barchan","Yurt"],0],
["मध्य एशिया के घुमंतू पशुपालकों का गोल तंबू क्या कहलाता है?",["यर्ट","इग्लू","कोटी-बनाल","मोरुंग"],"The round tent of Central Asian nomads is called a?",["Yurt","Igloo","Koti-Banal","Morung"],0],
["भारत में जनजातियों की सबसे अधिक संख्या (जनगणना 2011) किस राज्य में है?",["मध्य प्रदेश","केरल","पंजाब","गोवा"],"Which state has the largest Scheduled Tribe population (Census 2011)?",["Madhya Pradesh","Kerala","Punjab","Goa"],0],
["मानव विकास सूचकांक का मान किस सीमा में होता है?",["0 से 1","0 से 100","1 से 10","−1 से +1"],"The Human Development Index ranges from?",["0 to 1","0 to 100","1 to 10","−1 to +1"],0]
]);

add('ukd', [
["उत्तराखंड राज्य का गठन कब हुआ?",["9 नवंबर 2000","1 नवंबर 2000","15 नवंबर 2000","26 जनवरी 2001"],"When was Uttarakhand formed?",["9 November 2000","1 November 2000","15 November 2000","26 January 2001"],0],
["उत्तराखंड में कुल कितने ज़िले हैं?",["13","10","15","11"],"How many districts does Uttarakhand have?",["13","10","15","11"],0],
["उत्तराखंड का सबसे ऊँचा पर्वत शिखर कौन-सा है?",["नंदा देवी","त्रिशूल","केदारनाथ","बंदरपूँछ"],"Which is the highest peak in Uttarakhand?",["Nanda Devi","Trishul","Kedarnath","Bandarpunch"],0],
["भागीरथी और अलकनंदा का संगम कहाँ होता है?",["देवप्रयाग","रुद्रप्रयाग","कर्णप्रयाग","विष्णुप्रयाग"],"Where do the Bhagirathi and Alaknanda meet?",["Devprayag","Rudraprayag","Karnaprayag","Vishnuprayag"],0],
["अलकनंदा और मंदाकिनी का संगम कहाँ है?",["रुद्रप्रयाग","देवप्रयाग","नंदप्रयाग","कर्णप्रयाग"],"Where do the Alaknanda and Mandakini meet?",["Rudraprayag","Devprayag","Nandprayag","Karnaprayag"],0],
["काली (शारदा) नदी उत्तराखंड की किस सीमा पर बहती है?",["नेपाल सीमा","हिमाचल सीमा","उत्तर प्रदेश सीमा","तिब्बत सीमा"],"The Kali (Sharda) river runs along which border?",["Nepal border","Himachal border","UP border","Tibet border"],0],
["जनगणना 2011 के अनुसार उत्तराखंड की साक्षरता दर लगभग कितनी थी?",["79%","65%","90%","55%"],"Uttarakhand's literacy rate in Census 2011 was about?",["79%","65%","90%","55%"],0],
["जनगणना 2011 में उत्तराखंड की जनसंख्या लगभग कितनी थी?",["1.01 करोड़","2.5 करोड़","50 लाख","3 करोड़"],"Uttarakhand's population in Census 2011 was about?",["10.1 million","25 million","5 million","30 million"],0],
["जौनसार-बावर की कौन-सी सामाजिक प्रथा प्रसिद्ध रही है?",["बहुपति प्रथा","मातृवंशीय विरासत","बाल विवाह निषेध","इग्लू निवास"],"Which social custom was traditionally noted in Jaunsar-Bawar?",["Polyandry","Matrilineal inheritance","Ban on child marriage","Igloo dwelling"],0],
["‘घी संक्रांति’ (ओल्गिया) किस महीने में मनाई जाती है?",["भाद्रपद","चैत्र","माघ","कार्तिक"],"Ghee Sankranti (Olgia) is celebrated in which month?",["Bhadrapad","Chaitra","Magh","Kartik"],0],
["उत्तराखंड का लोक नृत्य ‘छपेली’ किस क्षेत्र से जुड़ा है?",["कुमाऊँ","जौनसार","तराई","भाबर"],"The folk dance Chhapeli belongs to which region?",["Kumaon","Jaunsar","Terai","Bhabar"],0],
["‘हिलजात्रा’ उत्सव मुख्य रूप से कहाँ मनाया जाता है?",["पिथौरागढ़ (सोर घाटी)","हरिद्वार","देहरादून","रुड़की"],"Hiljatra is mainly celebrated in?",["Pithoragarh (Sor valley)","Haridwar","Dehradun","Roorkee"],0],
["गढ़वाल में शीतकालीन प्रवास के लिए उच्च गाँवों से निचली घाटियों में जाना किस समुदाय की परंपरा है?",["भोटिया","थारू","बुक्सा","पंजाबी"],"Seasonal descent from high villages to valleys in winter is a tradition of which community?",["Bhotiya","Tharu","Buksa","Punjabi"],0],
["उत्तराखंड का पारंपरिक मोटा अनाज ‘मंडुवा’ किसे कहते हैं?",["रागी (फ़िंगर मिलेट)","गेहूँ","मक्का","जौ"],"Mandua in Uttarakhand is?",["Ragi (finger millet)","Wheat","Maize","Barley"],0],
["उत्तराखंड का प्रसिद्ध व्यंजन ‘भट्ट की चुड़कानी’ किससे बनता है?",["काले भट्ट (सोयाबीन जैसी दाल)","चावल","आलू","मछली"],"Bhatt ki churkani is made from?",["Black bhatt (soybean-type pulse)","Rice","Potato","Fish"],0],
["‘ऐपण’ कला किससे संबंधित है?",["फ़र्श और दीवार पर लोक-चित्रण","धातु शिल्प","लकड़ी नक्काशी","बुनाई"],"Aipan is a folk art of?",["Floor and wall painting","Metal craft","Wood carving","Weaving"],0],
["तराई क्षेत्र किस ज़िले में सबसे अधिक फैला है?",["ऊधम सिंह नगर","चमोली","उत्तरकाशी","बागेश्वर"],"The Terai is most extensive in which district?",["Udham Singh Nagar","Chamoli","Uttarkashi","Bageshwar"],0],
["उत्तराखंड में भारत की कौन-सी जनजाति सबसे कम संख्या वाली (आदिम) मानी जाती है?",["राजी","थारू","जौनसारी","भोटिया"],"Which Uttarakhand tribe is the smallest (particularly vulnerable) group?",["Raji","Tharu","Jaunsari","Bhotiya"],0],
["गढ़वाल और कुमाऊँ में प्रचलित लोकगाथा-गायन ‘जागर’ के गायक को क्या कहते हैं?",["जगरिया","ढोली","पुरोहित","भड़"],"The singer who performs Jagar is called?",["Jagariya","Dholi","Purohit","Bhad"],0],
["उत्तराखंड के पर्वतीय गाँवों से बड़ी संख्या में लोगों के मैदानों की ओर जाने को क्या कहते हैं?",["पलायन (बहिर्प्रवास)","ऋतु-प्रवास","अंतर्गमन","नगरीय विस्तार"],"The large-scale movement of people from hill villages to the plains is?",["Out-migration (palayan)","Transhumance","In-migration","Urban sprawl"],0]
]);

add('thought', [
["‘ज्योग्राफ़ी’ शब्द किन दो यूनानी शब्दों से बना है?",["जियो और ग्राफ़ेन","जियो और लॉगोस","हाइड्रो और ग्राफ़ी","कॉसमॉस और लॉगोस"],"‘Geography’ comes from which two Greek words?",["Geo and graphein","Geo and logos","Hydro and graphy","Kosmos and logos"],0],
["हिकेटियस की कृति कौन-सी थी?",["गेस पीरियोडोस","ज्योग्राफ़िका","अल्मागेस्ट","कॉसमॉस"],"What was Hecataeus's work?",["Ges Periodos","Geographica","Almagest","Kosmos"],0],
["अरस्तू ने पृथ्वी को कितने ताप कटिबंधों में बाँटा?",["तीन","पाँच","सात","दो"],"Into how many heat zones did Aristotle divide the Earth?",["Three","Five","Seven","Two"],0],
["वृत्त को 360 अंशों में बाँटने का श्रेय किसे है?",["हिपार्कस","होमर","थेल्स","प्लेटो"],"Who is credited with dividing the circle into 360 degrees?",["Hipparchus","Homer","Thales","Plato"],0],
["‘डी कोरोग्राफ़िया’ किसकी रचना है?",["पोम्पोनियस मेला","प्लिनी","स्ट्रैबो","टॉलेमी"],"De Chorographia was written by?",["Pomponius Mela","Pliny","Strabo","Ptolemy"],0],
["‘नेचुरलिस हिस्टोरिया’ के लेखक कौन हैं?",["प्लिनी द एल्डर","सेनेका","सीज़र","टैसिटस"],"Who wrote Naturalis Historia?",["Pliny the Elder","Seneca","Caesar","Tacitus"],0],
["‘अरब का हेरोडोटस’ किसे कहा जाता है?",["अल-मसूदी","अल-इदरीसी","इब्न बतूता","अल-ख़्वारिज़्मी"],"Who is called the ‘Herodotus of the Arabs’?",["Al-Masudi","Al-Idrisi","Ibn Battuta","Al-Khwarizmi"],0],
["पहला आधुनिक एटलस ‘थिएट्रम ऑर्बिस टेरारम’ (1570) किसने बनाया?",["ऑर्टेलियस","मर्केटर","बेहाइम","मुंस्टर"],"Who made the first modern atlas, Theatrum Orbis Terrarum (1570)?",["Ortelius","Mercator","Behaim","Münster"],0],
["मर्केटर प्रक्षेप किस वर्ष प्रकाशित हुआ?",["1569","1492","1650","1859"],"In which year was the Mercator projection published?",["1569","1492","1650","1859"],0],
["‘ज्योग्राफ़िया जनरलिस’ (1650) के लेखक कौन हैं?",["वेरेनियस","कांट","क्लूवेरियस","बुशिंग"],"Who wrote Geographia Generalis (1650)?",["Varenius","Kant","Cluverius","Büsching"],0],
["कांट ने कोनिग्सबर्ग में किस विषय को पढ़ाया?",["भौतिक भूगोल","मानव भूगोल","मानचित्रकला","अर्थशास्त्र"],"Which subject did Kant teach at Königsberg?",["Physical geography","Human geography","Cartography","Economics"],0],
["हम्बोल्ट और रिटर दोनों की मृत्यु किस वर्ष हुई?",["1859","1800","1871","1900"],"In which year did both Humboldt and Ritter die?",["1859","1800","1871","1900"],0],
["‘लेबेन्सराउम’ (जीवन-क्षेत्र) की संकल्पना किससे जुड़ी है?",["रैटज़ेल","हेटनर","ब्लाश","सावर"],"The concept of Lebensraum is linked with?",["Ratzel","Hettner","Vidal de la Blache","Sauer"],0],
["‘आनाल द ज्योग्राफ़ी’ (1891) पत्रिका किसने आरंभ की?",["विडाल डी ला ब्लाश","ब्रून्स","डी मार्तों","फ़ेब्र"],"Who founded the journal Annales de Géographie (1891)?",["Vidal de la Blache","Brunhes","de Martonne","Febvre"],0],
["1905 में विश्व को प्राकृतिक प्रदेशों में किसने बाँटा?",["हर्बर्टसन","मैकिंडर","स्टैम्प","रॉक्सबी"],"Who divided the world into natural regions in 1905?",["Herbertson","Mackinder","Stamp","Roxby"],0],
["‘सिविलाइज़ेशन एंड क्लाइमेट’ के लेखक किस विचारधारा के समर्थक थे?",["नियतिवाद","संभववाद","मानववाद","मार्क्सवाद"],"The author of Civilization and Climate supported which school?",["Determinism","Possibilism","Humanism","Marxism"],0],
["‘सोवियत आर्थिक भूगोल के पिता’ कौन माने जाते हैं?",["एन.एन. बरान्स्की","दोकुचायेव","अनुचिन","बर्ग"],"Who is called the father of Soviet economic geography?",["N. N. Baransky","Dokuchaev","Anuchin","Berg"],0],
["‘द ज्योग्राफ़ी ऑफ़ द पुराणाज़’ के लेखक कौन हैं?",["एस.एम. अली","आर.एल. सिंह","एस.पी. चटर्जी","मूनिस रज़ा"],"Who wrote The Geography of the Puranas?",["S. M. Ali","R. L. Singh","S. P. Chatterjee","Moonis Raza"],0],
["नव-नियतिवाद को और किस नाम से जाना जाता है?",["रुको और जाओ नियतिवाद","संभाव्यतावाद","प्रत्यक्षवाद","क्षेत्रीय विभेदन"],"Neo-determinism is also known as?",["Stop-and-go determinism","Probabilism","Positivism","Areal differentiation"],0],
["‘भूगोल का प्रथम नियम’ किसने दिया?",["वाल्डो टॉब्लर","हार्टशोर्न","हैगेट","बेरी"],"Who stated the ‘first law of geography’?",["Waldo Tobler","Hartshorne","Haggett","Berry"],0]
]);

add('climate', [
["शुष्क रुद्धोष्म ह्रास दर लगभग कितनी है?",["10°C प्रति किमी","6.5°C प्रति किमी","3°C प्रति किमी","1°C प्रति किमी"],"The dry adiabatic lapse rate is about?",["10°C per km","6.5°C per km","3°C per km","1°C per km"],0],
["एशिया के मानसून को समझाने में किस जेट धारा की भूमिका मानी जाती है?",["उष्णकटिबंधीय पूर्वी जेट","ध्रुवीय जेट","केवल व्यापारिक पवन","समुद्री समीर"],"Which jet stream is linked with the onset of the Indian monsoon?",["Tropical easterly jet","Polar jet","Trade winds only","Sea breeze"],0],
["दक्षिणी गोलार्ध में कोरिऑलिस बल से पवनें किस ओर मुड़ती हैं?",["बाईं ओर","दाईं ओर","सीधी","ऊपर की ओर"],"In the southern hemisphere the Coriolis force deflects winds to the?",["Left","Right","Straight","Upward"],0],
["उत्तर भारत में ग्रीष्म में चलने वाली गर्म-शुष्क पवन क्या कहलाती है?",["लू","चिनूक","मिस्ट्रल","बोरा"],"The hot, dry summer wind of north India is called?",["Loo","Chinook","Mistral","Bora"],0],
["रोन घाटी से भूमध्य सागर की ओर चलने वाली ठंडी पवन?",["मिस्ट्रल","सिरोको","हरमट्टन","फ़ॉन"],"The cold wind blowing down the Rhône valley to the Mediterranean is the?",["Mistral","Sirocco","Harmattan","Foehn"],0],
["पश्चिम अफ़्रीका में चलने वाली शुष्क धूल भरी पवन ‘डॉक्टर’ भी कहलाती है?",["हरमट्टन","सिरोको","बोरा","ब्लिज़र्ड"],"Which dry dusty West African wind is also called ‘the doctor’?",["Harmattan","Sirocco","Bora","Blizzard"],0],
["विशिष्ट आर्द्रता किसे दर्शाती है?",["प्रति किग्रा वायु में जलवाष्प का भार","संतृप्ति का प्रतिशत","वर्षा की मात्रा","ओस बिंदु"],"Specific humidity is?",["Mass of water vapour per kg of air","Percentage of saturation","Amount of rainfall","Dew point"],0],
["पर्वतीय (पर्वतकृत) वर्षा कैसे होती है?",["आर्द्र पवन के पर्वत से टकराकर ऊपर उठने से","केवल संवहन से","केवल चक्रवात से","केवल कोहरे से"],"Orographic rain occurs when?",["Moist air rises over a mountain barrier","Only by convection","Only by cyclones","Only by fog"],0],
["ठंडा वाताग्र गर्म वायु को कैसे हटाता है?",["तेज़ी से नीचे से उठाकर","धीरे-धीरे ऊपर चढ़कर","बिना संपर्क","केवल क्षैतिज"],"A cold front displaces warm air by?",["Pushing under and lifting it sharply","Gliding slowly over it","No contact","Only horizontally"],0],
["अवरुद्ध वाताग्र (Occluded front) कब बनता है?",["ठंडा वाताग्र गर्म वाताग्र को पकड़ ले","दो उष्ण वायुराशियाँ मिलें","समुद्री समीर में","केवल पर्वत पर"],"An occluded front forms when?",["A cold front overtakes a warm front","Two warm air masses meet","In a sea breeze","Only over mountains"],0],
["उष्णकटिबंधीय महाद्वीपीय वायुराशि का संकेत क्या है?",["cT","mP","cP","mT"],"The symbol for a tropical continental air mass is?",["cT","mP","cP","mT"],0],
["वाष्पोत्सर्जन (Evapotranspiration) में क्या शामिल है?",["वाष्पन और पौधों से वाष्पोत्सर्जन","केवल वर्षा","केवल संघनन","केवल अपवाह"],"Evapotranspiration combines?",["Evaporation and plant transpiration","Rainfall only","Condensation only","Run-off only"],0],
["थॉर्नथ्वेट के वर्गीकरण का मुख्य आधार क्या है?",["वर्षण प्रभाविता और संभावित वाष्पोत्सर्जन","केवल वनस्पति","केवल ऊँचाई","केवल पवन"],"Thornthwaite's classification is based mainly on?",["Precipitation effectiveness and potential evapotranspiration","Vegetation only","Altitude only","Wind only"],0],
["कोपेन के वर्गीकरण में ‘Af’ किस जलवायु को दर्शाता है?",["उष्णकटिबंधीय वर्षा वन","भूमध्यसागरीय","टुंड्रा","स्टेपी"],"In Köppen's scheme ‘Af’ denotes?",["Tropical rainforest","Mediterranean","Tundra","Steppe"],0],
["भूमध्यसागरीय जलवायु की प्रमुख विशेषता क्या है?",["शीत ऋतु में वर्षा, ग्रीष्म शुष्क","ग्रीष्म में भारी वर्षा","वर्ष भर हिम","वर्ष भर वर्षा"],"The key feature of the Mediterranean climate is?",["Winter rain, dry summer","Heavy summer rain","Snow all year","Rain all year"],0],
["कोपेन के ‘E’ समूह में कौन-सी जलवायु आती है?",["ध्रुवीय (टुंड्रा, हिमाच्छादित)","शुष्क","उष्णकटिबंधीय","शीतोष्ण"],"Köppen's group ‘E’ covers which climates?",["Polar (tundra, ice cap)","Dry","Tropical","Temperate"],0],
["IPCC की स्थापना कब हुई?",["1988","1972","1992","2015"],"When was the IPCC set up?",["1988","1972","1992","2015"],0],
["क्योटो प्रोटोकॉल (1997) किससे संबंधित है?",["ग्रीनहाउस गैस उत्सर्जन में कटौती","ओज़ोन संरक्षण","जैव-विविधता","मरुस्थलीकरण"],"The Kyoto Protocol (1997) concerns?",["Cutting greenhouse gas emissions","Ozone protection","Biodiversity","Desertification"],0],
["मॉन्ट्रियल प्रोटोकॉल (1987) किससे संबंधित है?",["ओज़ोन परत को क्षति पहुँचाने वाले पदार्थ","कार्बन व्यापार","आर्द्रभूमि","वन"],"The Montreal Protocol (1987) concerns?",["Ozone-depleting substances","Carbon trading","Wetlands","Forests"],0],
["नगरों का आसपास के ग्रामीण क्षेत्रों से अधिक गर्म होना क्या कहलाता है?",["नगरीय ऊष्मा द्वीप","तापमान व्युत्क्रमण","एल नीनो","समुद्री समीर"],"Cities being warmer than surrounding countryside is called the?",["Urban heat island","Temperature inversion","El Niño","Sea breeze"],0]
]);

})(window.BHUGOL.EXTRA);
