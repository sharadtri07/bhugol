/* भूगोल अध्ययन — अतिरिक्त MCQ (भाग 11): BA सेम I भौतिक भूगोल को 50 से 100 प्रश्न तक ले जाने के लिए।
 * Appends to BHUGOL.EXTRA[bank]. Format: [hiQ, [hi options], enQ, [en options], correctIndex]. Keep after extra-questions.js. */
(function(E){
function add(k, list){ E[k] = (E[k] || []).concat(list); }

add('physical', [
/* इकाई I: क्षेत्र, पृथ्वी की उत्पत्ति, भूवैज्ञानिक समय, आन्तरिक संरचना, चट्टानें */
["भू-आकृति विज्ञान (Geomorphology) मुख्यतः किसका अध्ययन करता है?",["स्थलरूप","मृदा","महासागर","जलवायु"],"Geomorphology mainly studies?",["Landforms","Soils","Oceans","Climate"],0],
["ज्वारीय परिकल्पना किसने प्रस्तुत की?",["लाप्लास","जेम्स जीन्स और जेफ़्रीज़","चैम्बरलिन","कांट"],"Who put forward the tidal hypothesis?",["Laplace","James Jeans and Jeffreys","Chamberlin","Kant"],1],
["‘बिग बैंग’ सिद्धांत किससे संबंधित है?",["ज्वार-भाटा","पर्वत निर्माण","ब्रह्मांड की उत्पत्ति","महाद्वीपीय विस्थापन"],"The Big Bang theory relates to?",["Tides","Mountain building","Origin of the universe","Continental drift"],2],
["भूवैज्ञानिक समय सारणी की सबसे बड़ी इकाई कौन-सी है?",["काल (Period)","महाकल्प (Era)","युग (Epoch)","कल्प (Eon)"],"The largest unit of the geological time scale is?",["Period","Era","Epoch","Eon"],3],
["आधुनिक मानव का उद्भव किस काल में हुआ?",["चतुर्थक (Quaternary)","कैम्ब्रियन","क्रिटेशियस","जुरासिक"],"Modern humans appeared in which period?",["Quaternary","Cambrian","Cretaceous","Jurassic"],0],
["पृथ्वी के इतिहास का सबसे लंबा समय-खंड कौन-सा है?",["पैलियोज़ोइक","प्रीकैम्ब्रियन","सीनोज़ोइक","मीसोज़ोइक"],"The longest span of Earth's history is the?",["Palaeozoic","Precambrian","Cenozoic","Mesozoic"],1],
["‘S’ (अनुप्रस्थ) तरंगें किस माध्यम से नहीं गुज़र सकतीं?",["मैंटल","ठोस","तरल","चट्टान"],"S (transverse) waves cannot pass through?",["The mantle","Solids","Liquids","Rocks"],2],
["P-तरंगों का छाया क्षेत्र भूकंप केंद्र से लगभग किस कोणीय दूरी के बीच होता है?",["142° से 180°","60° से 90°","0° से 103°","103° से 142°"],"The P-wave shadow zone lies at about what angular distance from the epicentre?",["142° to 180°","60° to 90°","0° to 103°","103° to 142°"],3],
["कोनराड असंबद्धता किनके बीच स्थित है?",["ऊपरी और निचली भूपर्पटी","बाह्य और आंतरिक क्रोड","भूपर्पटी और मैंटल","मैंटल और क्रोड"],"The Conrad discontinuity lies between?",["Upper and lower crust","Outer and inner core","Crust and mantle","Mantle and core"],0],
["पृथ्वी के आयतन का सबसे बड़ा भाग किसका है?",["क्रोड","मैंटल","स्थलमंडल","भूपर्पटी"],"The largest share of the Earth's volume is the?",["Core","Mantle","Lithosphere","Crust"],1],
["भूपर्पटी में सबसे अधिक पाया जाने वाला तत्व कौन-सा है?",["लोहा","सिलिकन","ऑक्सीजन","एल्युमिनियम"],"The most abundant element in the Earth's crust is?",["Iron","Silicon","Oxygen","Aluminium"],2],
["पातालीय (अंतर्वेधी) आग्नेय चट्टान का उदाहरण है—",["बलुआ पत्थर","चूना पत्थर","बेसाल्ट","ग्रेनाइट"],"An example of a plutonic (intrusive) igneous rock is?",["Sandstone","Limestone","Basalt","Granite"],3],
["चूना पत्थर किस प्रकार की चट्टान है?",["अवसादी","ज्वालामुखीय","आग्नेय","कायांतरित"],"Limestone is which type of rock?",["Sedimentary","Volcanic","Igneous","Metamorphic"],0],
["बलुआ पत्थर के कायांतरण से कौन-सी चट्टान बनती है?",["नीस","क्वार्टज़ाइट","संगमरमर","स्लेट"],"Metamorphism of sandstone forms?",["Gneiss","Quartzite","Marble","Slate"],1],
/* इकाई II: समस्थिति, प्लेट विवर्तनिकी, स्थलरूप, महासागर */
["पर्वतों की ‘जड़’ (root) की संकल्पना समस्थिति के संदर्भ में किसने दी?",["होम्स","प्रैट","एयरी","हेस"],"Who gave the idea of mountain 'roots' in isostasy?",["Holmes","Pratt","Airy","Hess"],2],
["किसके अनुसार भिन्न ऊँचाई के स्तंभों का घनत्व भिन्न होता है, पर क्षतिपूर्ति तल एक समान रहता है?",["जॉली","हेस्केनन","एयरी","प्रैट"],"According to whom do columns of different height differ in density while the level of compensation stays uniform?",["Joly","Heiskanen","Airy","Pratt"],3],
["मैंटल में संवहन धाराओं का सिद्धांत किसने दिया?",["आर्थर होम्स","वेगनर","हैरी हेस","डेली"],"Who proposed the theory of convection currents in the mantle?",["Arthur Holmes","Wegener","Harry Hess","Daly"],0],
["एंडीज़ पर्वत किस प्रकार की प्लेट सीमा पर बने हैं?",["रूपांतर (संरक्षी)","महासागरीय-महाद्वीपीय अभिसारी","महाद्वीपीय-महाद्वीपीय अभिसारी","अपसारी"],"The Andes formed at which type of plate boundary?",["Transform (conservative)","Ocean-continent convergent","Continent-continent convergent","Divergent"],1],
["पूर्वी अफ़्रीकी दरार घाटी किस प्रकार की प्लेट सीमा का उदाहरण है?",["रूपांतर","कोई नहीं","अपसारी","अभिसारी"],"The East African Rift Valley is an example of which plate boundary?",["Transform","None","Divergent","Convergent"],2],
["गोखुर झील किस अपरदन कारक से बनती है?",["सागरीय तरंग","हिमनद","पवन","नदी"],"An oxbow lake is formed by which agent?",["Sea waves","Glacier","Wind","River"],3],
["‘U’-आकार की घाटी किसके द्वारा बनती है?",["हिमनद","पवन","भूमिगत जल","नदी"],"A U-shaped valley is formed by?",["Glacier","Wind","Groundwater","River"],0],
["बरखान किस प्रकार का स्थलरूप है?",["कंदरा","अर्धचंद्राकार बालुका-स्तूप","हिमोढ़","डेल्टा"],"A barchan is a?",["Cave","Crescent-shaped sand dune","Moraine","Delta"],1],
["छत्रक शिला (Mushroom rock) किसके अपरदन से बनती है?",["नदी","हिमनद","पवन","लहरें"],"A mushroom rock is formed by erosion by?",["River","Glacier","Wind","Waves"],2],
["एस्कर किस प्रकार का निक्षेप है?",["सागरीय निक्षेप","भूमिगत जल निक्षेप","पवन निक्षेप","हिमनद-जलोढ़ निक्षेप"],"An esker is which kind of deposit?",["Marine deposit","Groundwater deposit","Wind deposit","Glacio-fluvial deposit"],3],
["हिमनद के शीर्ष पर बना कुर्सी-आकार का गर्त क्या कहलाता है?",["सर्क","ड्रमलिन","लोएस","पेडिमेंट"],"The armchair-shaped hollow at the head of a glacier is called?",["Cirque","Drumlin","Loess","Pediment"],0],
["कंदरा की छत से नीचे लटकने वाले चूने के स्तंभ क्या कहलाते हैं?",["स्टैलेग्माइट","स्टैलेक्टाइट","डोलाइन","पोल्जे"],"Lime pillars hanging from a cave roof are called?",["Stalagmites","Stalactites","Dolines","Poljes"],1],
["‘कार्स्ट’ नाम किस क्षेत्र से लिया गया है?",["भारत","चीन","स्लोवेनिया (पूर्व यूगोस्लाविया)","फ़्रांस"],"The name 'karst' comes from a region in?",["India","China","Slovenia (former Yugoslavia)","France"],2],
["समुद्री स्टैक (Stack) किस प्रक्रिया से बनता है?",["हिमनद अपरदन","नदी निक्षेप","पवन अपरदन","सागरीय तरंग अपरदन"],"A sea stack is formed by?",["Glacial erosion","River deposition","Wind erosion","Marine wave erosion"],3],
["लोएस किसका निक्षेप है?",["पवन","सागर","नदी","हिमनद"],"Loess is a deposit of?",["Wind","Sea","River","Glacier"],0],
["इनमें से किस सागर की लवणता सबसे अधिक है?",["उत्तरी सागर","लाल सागर","बाल्टिक सागर","काला सागर"],"Which of these seas has the highest salinity?",["North Sea","Red Sea","Baltic Sea","Black Sea"],1],
["समुद्री लवणता प्रायः किस इकाई में व्यक्त की जाती है?",["किलोग्राम","प्रति सौ भाग","प्रति हज़ार भाग (‰)","प्रति लाख भाग"],"Ocean salinity is usually expressed in?",["Kilograms","Parts per hundred","Parts per thousand (‰)","Parts per lakh"],2],
["कुरोशियो धारा किस महासागर में बहती है?",["आर्कटिक","अटलांटिक","हिंद","प्रशांत"],"The Kuroshio current flows in which ocean?",["Arctic","Atlantic","Indian","Pacific"],3],
["गल्फ़ स्ट्रीम और लैब्राडोर धारा के मिलन क्षेत्र में कौन-सा प्रसिद्ध मत्स्य क्षेत्र है?",["ग्रांड बैंक्स","डॉगर बैंक","पेरू तट","सुंदरबन"],"Which famous fishing ground lies where the Gulf Stream meets the Labrador Current?",["Grand Banks","Dogger Bank","Peru coast","Sundarbans"],0],
["लघु ज्वार (Neap tide) कब आता है?",["अमावस्या को","जब सूर्य और चंद्रमा पृथ्वी से समकोण पर हों","सूर्य ग्रहण पर","पूर्णिमा को"],"A neap tide occurs when?",["At new moon","The Sun and Moon are at right angles to the Earth","During a solar eclipse","At full moon"],1],
["किसी स्थान पर सामान्यतः लगभग 24 घंटे 50 मिनट में कितने उच्च ज्वार आते हैं?",["छह","एक","दो","चार"],"How many high tides usually occur at a place in about 24 hours 50 minutes?",["Six","One","Two","Four"],2],
["विश्व की सबसे बड़ी प्रवाल भित्ति ‘ग्रेट बैरियर रीफ़’ किस देश के तट पर है?",["भारत","ब्राज़ील","जापान","ऑस्ट्रेलिया"],"The Great Barrier Reef lies off the coast of?",["India","Brazil","Japan","Australia"],3],
/* इकाई III: वायुमंडल, सूर्यातप, तापमान, वायुदाब, पवनें, आर्द्रता, चक्रवात */
["वायुमंडल की सबसे ऊपरी परत कौन-सी है?",["बहिर्मंडल","क्षोभमंडल","समताप मंडल","मध्य मंडल"],"The outermost layer of the atmosphere is the?",["Exosphere","Troposphere","Stratosphere","Mesosphere"],0],
["विषुवत रेखा पर क्षोभमंडल की ऊँचाई लगभग कितनी है?",["8 किमी","18 किमी","50 किमी","80 किमी"],"The height of the troposphere at the equator is about?",["8 km","18 km","50 km","80 km"],1],
["क्षोभमंडल में सामान्य ताप ह्रास दर कितनी है?",["10°C प्रति 100 मीटर","3°C प्रति किमी","6.5°C प्रति किमी","1°C प्रति किमी"],"The normal lapse rate in the troposphere is?",["10°C per 100 m","3°C per km","6.5°C per km","1°C per km"],2],
["जुलाई में तापीय विषुवत रेखा किस ओर खिसक जाती है?",["स्थिर रहती है","दक्षिणी ध्रुव पर","दक्षिण की ओर","उत्तर की ओर"],"In July the thermal equator shifts?",["Stays fixed","To the South Pole","Southward","Northward"],3],
["कोरिओलिस बल के कारण उत्तरी गोलार्द्ध में पवनें किस ओर मुड़ती हैं?",["दाईं ओर","नहीं मुड़तीं","ऊपर की ओर","बाईं ओर"],"Due to the Coriolis force, winds in the Northern Hemisphere turn to the?",["Right","Do not turn","Upward","Left"],0],
["‘गरजते चालीसे’ (Roaring Forties) किन पवनों से संबंधित हैं?",["व्यापारिक पवनें","पछुआ पवनें","ध्रुवीय पवनें","मानसून पवनें"],"The Roaring Forties are associated with?",["Trade winds","Westerlies","Polar winds","Monsoon winds"],1],
["अश्व अक्षांश लगभग किन अक्षांशों के बीच हैं?",["85°–90°","0°–5°","30°–35°","60°–65°"],"The horse latitudes lie at about?",["85°–90°","0°–5°","30°–35°","60°–65°"],2],
["वह तापमान जिस पर वायु जलवाष्प से संतृप्त हो जाती है, क्या कहलाता है?",["हिमांक","क्वथनांक","गलनांक","ओसांक"],"The temperature at which air becomes saturated with water vapour is the?",["Freezing point","Boiling point","Melting point","Dew point"],3],
["पर्वतीय वर्षा में वृष्टि-छाया क्षेत्र पर्वत के किस ढाल पर होता है?",["पवनविमुख ढाल","दोनों ढालों पर","किसी पर नहीं","पवनमुखी ढाल"],"In orographic rainfall, the rain-shadow area lies on the?",["Leeward slope","Both slopes","Neither","Windward slope"],0],
["उत्तरी गोलार्द्ध में चक्रवात में पवनें किस दिशा में घूमती हैं?",["घड़ी की सुई की दिशा में","घड़ी की सुई की विपरीत दिशा में","सीधी रेखा में","स्थिर रहती हैं"],"In a Northern Hemisphere cyclone, winds blow?",["Clockwise","Anticlockwise","In a straight line","Not at all"],1],
["प्रतिचक्रवात के केंद्र में कैसा वायुदाब होता है?",["परिवर्तनशील, सदा निम्न","निम्न वायुदाब","उच्च वायुदाब","शून्य वायुदाब"],"The centre of an anticyclone has?",["Variable, always low","Low pressure","High pressure","Zero pressure"],2],
["कैरिबियन/अटलांटिक क्षेत्र में उष्णकटिबंधीय चक्रवात को क्या कहते हैं?",["विली-विली","टॉर्नेडो","टाइफ़ून","हरिकेन"],"A tropical cyclone in the Caribbean/Atlantic is called a?",["Willy-willy","Tornado","Typhoon","Hurricane"],3],
["पक्षाभ (सिरस) बादल किस ऊँचाई पर पाए जाते हैं?",["उच्च स्तर","धरातल पर","निम्न स्तर","मध्य स्तर"],"Cirrus clouds are found at?",["High level","Ground level","Low level","Middle level"],0],
["दो भिन्न वायुराशियों के बीच की सीमा क्या कहलाती है?",["ITCZ","वाताग्र","समदाब रेखा","जेट धारा"],"The boundary between two different air masses is called a?",["ITCZ","Front","Isobar","Jet stream"],1]
]);
})(window.BHUGOL.EXTRA);
