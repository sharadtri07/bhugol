/* भूगोल अध्ययन — ओल्ड सिलेबस BA सेमेस्टर VI: सुदूर संवेदन एवं GIS के मूल तत्व (प्रायोगिक), GEOG603P.
 * 50 वस्तुनिष्ठ प्रश्न (BHUGOL.EXTRA["ob_rsg"]; format: [hiQ, [hi options], enQ, [en options], correctIndex] — the paper page shows only the correct answer),
 * 10 दीर्घ उत्तरीय और 10 लघु टिप्पणी प्रश्न (BHUGOL.WQ["ob_rsg"]; questions only). Original questions. Keep after extra-questions.js. Static data, no storage. */
(function(B){
var E = B.EXTRA = B.EXTRA || {};
E.ob_rsg = (E.ob_rsg || []).concat([
/* इकाई I: सुदूर संवेदन */
["सुदूर संवेदन में सूचना मुख्यतः किसके माध्यम से प्राप्त होती है?",["विद्युत-चुंबकीय विकिरण","ध्वनि तरंगें","भूकंपीय तरंगें","चुंबकीय क्षेत्र"],"In remote sensing, information is mainly obtained through—",["Electromagnetic radiation","Sound waves","Seismic waves","Magnetic field"],0],
["सुदूर संवेदन का सबसे प्रमुख प्राकृतिक ऊर्जा-स्रोत है—",["सूर्य","चंद्रमा","पृथ्वी का कोर","तारे"],"The main natural source of energy in remote sensing is—",["The sun","The moon","The earth's core","The stars"],0],
["जो संवेदक स्वयं ऊर्जा भेजकर उसकी प्रतिध्वनि दर्ज करता है, उसे कहते हैं—",["सक्रिय संवेदक","निष्क्रिय संवेदक","तापीय संवेदक","पैनक्रोमैटिक संवेदक"],"A sensor that sends out its own energy and records the echo is called—",["An active sensor","A passive sensor","A thermal sensor","A panchromatic sensor"],0],
["दृश्य प्रकाश का तरंगदैर्ध्य-परास लगभग है—",["0.4 से 0.7 माइक्रोमीटर","0.7 से 1.3 माइक्रोमीटर","8 से 14 माइक्रोमीटर","1 मिमी से 1 मीटर"],"The wavelength range of visible light is about—",["0.4 to 0.7 micrometres","0.7 to 1.3 micrometres","8 to 14 micrometres","1 mm to 1 m"],0],
["स्वस्थ हरी वनस्पति किस वर्णक्रम-क्षेत्र में सबसे अधिक परावर्तन करती है?",["निकट-अवरक्त (NIR)","नीला","लाल","तापीय अवरक्त"],"Healthy green vegetation reflects most strongly in—",["Near-infrared (NIR)","Blue","Red","Thermal infrared"],0],
["वे तरंगदैर्ध्य-परास जिनमें विकिरण वायुमंडल को आसानी से पार कर लेता है, कहलाते हैं—",["वायुमंडलीय खिड़कियाँ","अवशोषण बैंड","प्रकीर्णन क्षेत्र","वर्णक्रमीय हस्ताक्षर"],"Wavelength ranges in which radiation passes easily through the atmosphere are called—",["Atmospheric windows","Absorption bands","Scattering zones","Spectral signatures"],0],
["किसी वस्तु के विभिन्न तरंगदैर्ध्यों पर परावर्तन के विशिष्ट प्रतिरूप को कहते हैं—",["वर्णक्रमीय हस्ताक्षर","विकिरणमितीय विभेदन","अंकीय मान","उत्सर्जकता"],"The characteristic pattern of an object's reflectance at different wavelengths is called its—",["Spectral signature","Radiometric resolution","Digital number","Emissivity"],0],
["भारत का पहला दूर-संवेदी उपग्रह IRS-1A किस वर्ष प्रक्षेपित हुआ?",["1988","1975","1972","1999"],"In which year was India's first remote sensing satellite, IRS-1A, launched?",["1988","1975","1972","1999"],0],
["पृथ्वी की सतह के अध्ययन के लिए तापीय सुदूर संवेदन में सबसे उपयुक्त वायुमंडलीय खिड़की है—",["8–14 माइक्रोमीटर","0.4–0.7 माइक्रोमीटर","1.3–3 माइक्रोमीटर","1–10 सेंटीमीटर"],"The most suitable atmospheric window for thermal remote sensing of the earth's surface is—",["8–14 micrometres","0.4–0.7 micrometres","1.3–3 micrometres","1–10 centimetres"],0],
["‘तापीय संक्रमण’ (Thermal Crossover) प्रायः कब होता है?",["भोर और संध्या के आसपास","दोपहर में","मध्यरात्रि में","केवल वर्षा में"],"Thermal crossover usually occurs—",["Around dawn and dusk","At noon","At midnight","Only during rain"],0],
["रात के तापीय प्रतिबिंब में नदियाँ और झीलें प्रायः दिखाई देती हैं—",["आसपास की भूमि से अधिक चमकीली (गर्म)","पूरी तरह काली","लाल रंग की","अदृश्य"],"In night-time thermal images, rivers and lakes usually appear—",["Brighter (warmer) than the surrounding land","Completely black","Red","Invisible"],0],
["रडार सुदूर संवेदन किस विकिरण पर आधारित है?",["सूक्ष्म-तरंग (माइक्रोवेव)","पराबैंगनी","दृश्य प्रकाश","गामा किरणें"],"Radar remote sensing is based on—",["Microwave radiation","Ultraviolet","Visible light","Gamma rays"],0],
["रडार की वह विकृति जिसमें पर्वत का शिखर उसके आधार से पहले दर्ज हो जाता है—",["उलट-छाया (Layover)","अग्र-संक्षेपण","धब्बेदारपन","रडार छाया"],"The radar distortion in which a mountain top is recorded before its base is—",["Layover","Foreshortening","Speckle","Radar shadow"],0],
["रडार प्रतिबिंब में शांत जल-सतह प्रायः कैसी दिखाई देती है?",["काली (कम प्रतिध्वनि)","अत्यधिक चमकीली","लाल","हरी"],"In a radar image, a calm water surface usually appears—",["Dark (low backscatter)","Very bright","Red","Green"],0],
["NASA और ISRO का संयुक्त रडार उपग्रह है—",["NISAR","RISAT-1","Sentinel-1","Cartosat-3"],"The joint radar satellite of NASA and ISRO is—",["NISAR","RISAT-1","Sentinel-1","Cartosat-3"],0],
["मानक मिथ्या रंग संयोजन (FCC) में स्वस्थ वनस्पति किस रंग में दिखाई देती है?",["लाल","हरा","नीला","पीला"],"In a standard false colour composite (FCC), healthy vegetation appears—",["Red","Green","Blue","Yellow"],0],
["दृश्य व्याख्या का वह तत्व जो वस्तु की सतह की चिकनाई या खुरदरापन बताता है—",["गठन (Texture)","आकृति","आकार","छाया"],"The element of visual interpretation that describes smoothness or roughness of a surface is—",["Texture","Shape","Size","Shadow"],0],
["हवाई चित्रों के अतिव्यापी युग्म से त्रि-आयामी दृश्य देखने का उपकरण है—",["त्रिविमदर्शी (Stereoscope)","प्लैनीमीटर","क्लाइनोमीटर","थियोडोलाइट"],"The instrument used to see a 3D view from overlapping pairs of aerial photographs is—",["Stereoscope","Planimeter","Clinometer","Theodolite"],0],
["अंकीय प्रतिबिंब की सबसे छोटी इकाई कहलाती है—",["पिक्सेल","बैंड","दृश्य (Scene)","शीर्ष (Vertex)"],"The smallest unit of a digital image is called a—",["Pixel","Band","Scene","Vertex"],0],
["NDVI का सूत्र है—",["(NIR − Red) ÷ (NIR + Red)","(Red − NIR) ÷ (Red × NIR)","(Green − Blue) ÷ (Green + Blue)","NIR ÷ Thermal"],"The formula of NDVI is—",["(NIR − Red) ÷ (NIR + Red)","(Red − NIR) ÷ (Red × NIR)","(Green − Blue) ÷ (Green + Blue)","NIR ÷ Thermal"],0],
["NDVI के मानों का परास होता है—",["−1 से +1","0 से 255","0 से 100","−90 से +90"],"NDVI values range from—",["−1 to +1","0 to 255","0 to 100","−90 to +90"],0],
["जिस वर्गीकरण में विश्लेषक पहले प्रशिक्षण स्थल (Training Sites) चुनता है, वह है—",["पर्यवेक्षित वर्गीकरण","अपर्यवेक्षित वर्गीकरण","दृश्य व्याख्या","रास्टरीकरण"],"The classification in which the analyst first chooses training sites is—",["Supervised classification","Unsupervised classification","Visual interpretation","Rasterisation"],0],
["ISODATA और K-means किस प्रकार के वर्गीकरण की विधियाँ हैं?",["अपर्यवेक्षित","पर्यवेक्षित","वस्तु-आधारित","दृश्य"],"ISODATA and K-means are methods of—",["Unsupervised classification","Supervised classification","Object-based classification","Visual interpretation"],0],
["वर्गीकरण की सटीकता के आकलन हेतु बनाई जाने वाली तालिका है—",["त्रुटि आव्यूह (Confusion Matrix)","गुणधर्म तालिका","हिस्टोग्राम","लुक-अप तालिका"],"The table prepared to assess classification accuracy is the—",["Error (confusion) matrix","Attribute table","Histogram","Look-up table"],0],
/* इकाई II: GIS */
["‘GIS का जनक’ किसे कहा जाता है?",["रोजर टॉमलिंसन","जॉन स्नो","ई.एफ. कॉड","हम्बोल्ट"],"Who is called the father of GIS?",["Roger Tomlinson","John Snow","E. F. Codd","Humboldt"],0],
["GIS का सबसे महत्वपूर्ण और प्रायः सबसे महँगा घटक माना जाता है—",["आँकड़े (Data)","हार्डवेयर","प्रिंटर","सॉफ़्टवेयर का लाइसेंस"],"The most important and usually most expensive component of GIS is—",["Data","Hardware","Printer","Software licence"],0],
["सड़क, नदी और रेलमार्ग को GIS में सामान्यतः किस ज्यामिति से दर्शाया जाता है?",["रेखा","बिंदु","बहुभुज","पिक्सेल"],"Roads, rivers and railways are usually represented in GIS as—",["Lines","Points","Polygons","Pixels"],0],
["भूमि-उपयोग वर्ग या मृदा का प्रकार किस मापन-स्तर के आँकड़े हैं?",["नामिक (Nominal)","अनुपात (Ratio)","अंतराल (Interval)","क्रमसूचक (Ordinal)"],"Land use class or soil type is data at which level of measurement?",["Nominal","Ratio","Interval","Ordinal"],0],
["‘आँकड़ों के बारे में आँकड़े’ को कहते हैं—",["मेटाडेटा","गुणधर्म आँकड़े","रास्टर आँकड़े","प्राथमिक आँकड़े"],"Data about data is called—",["Metadata","Attribute data","Raster data","Primary data"],0],
["उपग्रह प्रतिबिंब और DEM किस आँकड़ा-मॉडल के उदाहरण हैं?",["रास्टर","वेक्टर","TIN","नेटवर्क"],"Satellite images and DEMs are examples of which data model?",["Raster","Vector","TIN","Network"],0],
["‘Raster is faster, vector is corrector’ — इसमें वेक्टर की कौन-सी विशेषता बताई गई है?",["सीमाओं की अधिक सटीकता","तेज़ अधिचित्रण","बड़ा फ़ाइल-आकार","सतत पृष्ठों का बेहतर निरूपण"],"In ‘raster is faster, vector is corrector’, which feature of vector is meant?",["Greater accuracy of boundaries","Faster overlay","Larger file size","Better representation of continuous surfaces"],0],
["स्कैन किए गए मानचित्र की रेखाओं को वेक्टर में बदलने की प्रक्रिया है—",["वेक्टरीकरण","रास्टरीकरण","पुनःप्रतिचयन","मोज़ेक"],"Converting lines of a scanned map into vectors is called—",["Vectorisation","Rasterisation","Resampling","Mosaicking"],0],
["अंकीकरण में जब रेखा दूसरी रेखा तक नहीं पहुँचती, तो वह त्रुटि कहलाती है—",["अंडरशूट","ओवरशूट","स्लिवर","लूप"],"In digitising, a line that stops short of another line is called—",["Undershoot","Overshoot","Sliver","Loop"],0],
["संबंधपरक डेटाबेस मॉडल किसने प्रस्तावित किया?",["ई.एफ. कॉड","रोजर टॉमलिंसन","जैक डेंजरमंड","वाल्डो टॉबलर"],"Who proposed the relational database model?",["E. F. Codd","Roger Tomlinson","Jack Dangermond","Waldo Tobler"],0],
["वह स्तंभ जो तालिका की प्रत्येक पंक्ति को अद्वितीय रूप से पहचानता है—",["प्राथमिक कुंजी","विदेशी कुंजी","सूचकांक","फ़ील्ड-उपनाम"],"The column that uniquely identifies each row of a table is the—",["Primary key","Foreign key","Index","Field alias"],0],
["शेपफ़ाइल में गुणधर्म तालिका किस फ़ाइल में रहती है?",[".dbf",".shp",".shx",".prj"],"In a shapefile, the attribute table is stored in the—",[".dbf file",".shp file",".shx file",".prj file"],0],
["टोपोलॉजी का वह संबंध जो बताता है कि कौन-से बहुभुज साझा सीमा रखते हैं—",["आसन्नता (Adjacency)","संयोजकता","अंतर्विष्टता","प्रक्षेप"],"The topological relationship that shows which polygons share a boundary is—",["Adjacency","Connectivity","Containment","Projection"],0],
["किसी वस्तु के चारों ओर निश्चित दूरी का क्षेत्र बनाने वाली GIS क्रिया है—",["बफ़र","क्लिप","डिज़ॉल्व","जॉइन"],"The GIS operation that creates a zone of fixed distance around a feature is—",["Buffer","Clip","Dissolve","Join"],0],
["कुछ बिंदुओं के मानों से पूरे क्षेत्र का सतत पृष्ठ बनाने की विधि है—",["अंतर्वेशन (Interpolation)","अंकीकरण","भू-संदर्भन","वर्गीकरण"],"Estimating a continuous surface for a whole area from values at a few points is called—",["Interpolation","Digitising","Georeferencing","Classification"],0],
["भवनों और वृक्षों सहित सतह की ऊँचाई दर्शाने वाला मॉडल है—",["DSM","DTM","TIN","NDVI"],"The model that shows surface height including buildings and trees is the—",["DSM","DTM","TIN","NDVI"],0],
["कार्टोसैट-1 के त्रिविम चित्रों से बना ISRO का उन्नयन मॉडल है—",["CartoDEM","SRTM","ASTER GDEM","Copernicus DEM"],"ISRO's elevation model made from Cartosat-1 stereo images is—",["CartoDEM","SRTM","ASTER GDEM","Copernicus DEM"],0],
/* इकाई III: भू-संदर्भन, अंकीकरण, लेआउट */
["भू-संदर्भन में प्रथम-क्रम बहुपद (Affine) रूपांतरण के लिए न्यूनतम कितने नियंत्रण बिंदु (GCP) चाहिए?",["3","2","6","10"],"The minimum number of GCPs needed for a first-order polynomial (affine) transformation is—",["3","2","6","10"],0],
["भू-संदर्भन की शुद्धता किस माप से आँकी जाती है?",["RMSE (वर्ग-माध्य-मूल त्रुटि)","NDVI","कप्पा गुणांक","dpi"],"The accuracy of georeferencing is judged by—",["RMSE (root mean square error)","NDVI","Kappa coefficient","dpi"],0],
["उत्तराखंड का अधिकांश भाग किस UTM क्षेत्र (Zone) में आता है?",["44 उत्तर","43 दक्षिण","46 उत्तर","40 उत्तर"],"Most of Uttarakhand lies in which UTM zone?",["44 North","43 South","46 North","40 North"],0],
["WGS 84 भौगोलिक निर्देशांक तंत्र का EPSG कोड है—",["4326","32644","3857","7755"],"The EPSG code of the WGS 84 geographic coordinate system is—",["4326","32644","3857","7755"],0],
["मानचित्र-लेआउट में बड़े क्षेत्र के भीतर अध्ययन-क्षेत्र की स्थिति दिखाने वाला छोटा मानचित्र है—",["स्थिति-मानचित्र (Inset/Locator Map)","संकेत-सूची","मापनी-पट्टी","ग्रेटिक्यूल"],"The small map in a layout that shows the study area within a larger region is the—",["Inset (locator) map","Legend","Scale bar","Graticule"],0],
/* इकाई IV: उपग्रह आँकड़े */
["लैंडसैट-8 की बहु-वर्णक्रमीय (OLI) बैंडों का स्थानिक विभेदन है—",["30 मीटर","5.8 मीटर","250 मीटर","1 किलोमीटर"],"The spatial resolution of Landsat-8 multispectral (OLI) bands is—",["30 metres","5.8 metres","250 metres","1 kilometre"],0],
["सेंटिनल-2 उपग्रहों के आँकड़े निःशुल्क किस पोर्टल से प्राप्त होते हैं?",["कोपरनिकस (Copernicus) पोर्टल","भूनिधि","Google Maps","OpenStreetMap"],"Free Sentinel-2 data are obtained from the—",["Copernicus portal","Bhoonidhi","Google Maps","OpenStreetMap"],0],
/* इकाई V: GIS सॉफ़्टवेयर */
["निम्न में से कौन-सा ओपन-सोर्स (निःशुल्क) GIS सॉफ़्टवेयर है?",["QGIS","ArcGIS Pro","ERDAS IMAGINE","ENVI"],"Which of the following is open-source (free) GIS software?",["QGIS","ArcGIS Pro","ERDAS IMAGINE","ENVI"],0],
["QGIS के फ़ील्ड कैलकुलेटर में बहुभुज का क्षेत्रफल निकालने का व्यंजक है—",["$area","$length","$x","$perimeter_km"],"In the QGIS Field Calculator, the expression for polygon area is—",["$area","$length","$x","$perimeter_km"],0]
]);

var W = B.WQ = B.WQ || {};
W.ob_rsg = {
long:[
["सुदूर संवेदन की परिभाषा दीजिए तथा इसकी प्रक्रिया के विभिन्न घटकों का सचित्र वर्णन कीजिए।","Define remote sensing and describe the components of the remote sensing process with a diagram."],
["तापीय सुदूर संवेदन के सिद्धांतों (स्टीफ़न-बोल्ट्ज़मान नियम, वीन का नियम, उत्सर्जकता) की व्याख्या कीजिए तथा इसके अनुप्रयोग बताइए।","Explain the principles of thermal remote sensing (Stefan–Boltzmann law, Wien's law, emissivity) and state its applications."],
["रडार सुदूर संवेदन की विशेषताओं, ज्यामितीय विकृतियों तथा प्रतिध्वनि को प्रभावित करने वाले कारकों का वर्णन कीजिए।","Describe the characteristics of radar remote sensing, its geometric distortions and the factors affecting backscatter."],
["दृश्य प्रतिबिंब व्याख्या के तत्वों का उदाहरण सहित वर्णन कीजिए। मिथ्या रंग संयोजन (FCC) में विभिन्न वस्तुएँ किस प्रकार दिखाई देती हैं?","Describe the elements of visual image interpretation with examples. How do different features appear in a false colour composite (FCC)?"],
["अंकीय प्रतिबिंब प्रक्रमण के प्रमुख चरणों — पूर्व-प्रक्रमण, संवर्धन और रूपांतरण — की विवेचना कीजिए।","Discuss the main stages of digital image processing: pre-processing, enhancement and transformation."],
["पर्यवेक्षित एवं अपर्यवेक्षित प्रतिबिंब वर्गीकरण की तुलना कीजिए तथा वर्गीकरण की सटीकता के आकलन की विधि समझाइए।","Compare supervised and unsupervised image classification and explain how classification accuracy is assessed."],
["GIS की परिभाषा दीजिए तथा इसके घटकों एवं प्रमुख कार्यों का वर्णन कीजिए।","Define GIS and describe its components and principal functions."],
["रास्टर एवं वेक्टर आँकड़ा मॉडलों की विशेषताओं, गुणों एवं दोषों की तुलनात्मक विवेचना कीजिए।","Critically compare the raster and vector data models, with their features, merits and demerits."],
["भू-संदर्भन क्या है? GIS सॉफ़्टवेयर में स्कैन किए गए स्थलाकृतिक मानचित्र के भू-संदर्भन एवं अंकीकरण की प्रक्रिया का वर्णन कीजिए।","What is georeferencing? Describe the procedure for georeferencing and digitising a scanned topographical map in GIS software."],
["उपग्रह आँकड़ों के प्रकारों एवं विभेदन के चार रूपों की व्याख्या कीजिए तथा किसी पोर्टल से उपग्रह प्रतिबिंब डाउनलोड करने की प्रक्रिया लिखिए।","Explain the types of satellite data and the four kinds of resolution, and write the procedure for downloading satellite imagery from a portal."]
],
short:[
["वर्णक्रमीय हस्ताक्षर (Spectral Signature)","Spectral signature"],
["वायुमंडलीय खिड़कियाँ","Atmospheric windows"],
["NDVI (सामान्यीकृत अंतर वनस्पति सूचकांक)","NDVI (Normalised Difference Vegetation Index)"],
["स्थानिक एवं अ-स्थानिक आँकड़े","Spatial and non-spatial data"],
["टोपोलॉजी (आसन्नता, संयोजकता, अंतर्विष्टता)","Topology (adjacency, connectivity, containment)"],
["भू-संबंधपरक आँकड़ा मॉडल","Geo-relational data model"],
["डिजिटल उन्नयन मॉडल (DEM) एवं उसके व्युत्पन्न","Digital elevation model (DEM) and its derivatives"],
["भू-नियंत्रण बिंदु (GCP) एवं RMSE","Ground control points (GCPs) and RMSE"],
["शेपफ़ाइल की घटक फ़ाइलें","Component files of a shapefile"],
["मानचित्र-लेआउट के आवश्यक तत्व","Essential elements of a map layout"]
]
};
})(window.BHUGOL);
