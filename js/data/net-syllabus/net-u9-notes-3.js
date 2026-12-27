/* NET इकाई 9 (भौगोलिक तकनीकें): अध्ययन नोट्स, टॉपिक 15–21। मौलिक लेखन; हर टॉपिक हर भाषा में कम से कम 150 शब्द का परिचय और उसके बाद अधिकतम 700 शब्द।
 * चिह्न और बनावट net-u1-notes-1.js जैसी: BHUGOL.NET_NOTES[इकाई-क्रम][टॉपिक-क्रम] = {hi, en}; क्रम net.js के items जैसा। */
window.BHUGOL = window.BHUGOL || {};
BHUGOL.NET_NOTES = BHUGOL.NET_NOTES || {};
BHUGOL.NET_NOTES[8] = (BHUGOL.NET_NOTES[8] || []).concat([

/* 15. प्रतिचयन, प्रतिचयन प्रक्रिया एवं परिकल्पना परीक्षण (काई-वर्ग परीक्षण, t परीक्षण, ANOVA) */
{hi:`## परिचय
दाल पकी या नहीं, यह देखने के लिए कोई पूरी पतीली नहीं खाता; दो-चार दाने काफ़ी हैं। पर शर्त यह है कि दाल पहले अच्छी तरह चलाई गई हो, नहीं तो ऊपर के कच्चे दाने पूरी पतीली के बारे में ग़लत बता देंगे। प्रतिचयन (सैंपलिंग) की सारी कला इसी ‘चलाने’ में है: छोटा नमूना ऐसा चुनो कि वह पूरे समूह का ठीक प्रतिनिधि हो। इसके बाद दूसरा प्रश्न आता है: नमूने में जो अंतर दिखा, वह असली है या संयोग? इसका उत्तर परिकल्पना परीक्षण देता है। भूगोल के लगभग हर शोध प्रबंध में ये दोनों काम आते हैं, इसलिए NET में इनसे प्रश्न बार-बार बनते हैं। इस टॉपिक में हम प्रतिचयन के प्रकार, प्रक्रिया, परीक्षण के चरण, दो प्रकार की त्रुटियाँ और तीन प्रसिद्ध परीक्षण, काई-वर्ग, t तथा ANOVA, छोटे-छोटे हल किए गए उदाहरणों से समझेंगे। अंत में एक तालिका बताएगी कि किस स्थिति में कौन-सा परीक्षण चुनना है। सूत्र से पहले उसका अर्थ समझिए।
## प्रतिचयन के प्रकार
| संभाव्यता वाले | कैसे |
| सरल यादृच्छिक | लॉटरी या यादृच्छिक संख्या |
| क्रमबद्ध | हर k-वाँ; 1,000 घरों से 50 चाहिए तो हर 20वाँ |
| स्तरित | पहले वर्ग (ऊँचाई, जाति, जोत), फिर हर वर्ग से |
| गुच्छ | कुछ गाँव चुनो, फिर उनके सब घर |
| बहुस्तरीय | ज़िला, विकासखंड, गाँव, घर |
असंभाव्यता वाले: सुविधानुसार, उद्देश्यपूर्ण, कोटा और हिमगोला (एक व्यक्ति दूसरे का पता दे; प्रवासी मज़दूरों के लिए उपयोगी)।
नक्शे पर भी नमूना बिंदु, रेखा (ट्रांसेक्ट) या वर्ग (क्वाड्रैट) से लेते हैं।
## प्रक्रिया
1. लक्ष्य समूह तय करें। 2. प्रतिचयन ढाँचा (सूची) बनाएँ। 3. विधि चुनें। 4. आकार तय करें। 5. चुनें और आँकड़े लें। 6. जाँचें कि कौन छूट गया।
माध्य की मानक त्रुटि = s ÷ √n। नमूना चार गुना करने पर त्रुटि आधी होती है।
## परिकल्पना परीक्षण के चरण
- शून्य परिकल्पना (H₀): कोई अंतर या संबंध नहीं।
- वैकल्पिक परिकल्पना (H₁): अंतर है।
- सार्थकता स्तर: प्रायः 5% (0.05)।
- परीक्षण मान निकालकर सारणी मान से तुलना; गणना का मान बड़ा हो तो H₀ अस्वीकार।
| त्रुटि | अर्थ |
| प्रथम प्रकार (α) | सही H₀ को अस्वीकार करना |
| द्वितीय प्रकार (β) | ग़लत H₀ को स्वीकार करना |
## काई-वर्ग परीक्षण
गिनती वाले आँकड़ों के लिए: χ² = Σ (O − E)² ÷ E; O देखी गई, E अपेक्षित संख्या।
उदाहरण: 60 गाँव तीन ढाल वर्गों में हैं: 30, 20, 10। यदि ढाल का असर न हो तो हर वर्ग में 20 होने चाहिए। χ² = (100 ÷ 20) + 0 + (100 ÷ 20) = 10। स्वतंत्रता कोटि = 3 − 1 = 2; 5% पर सारणी मान 5.99। 10 बड़ा है, इसलिए बसाव संयोग नहीं।
दो गुणों की तालिका में स्वतंत्रता कोटि = (पंक्ति − 1)(स्तंभ − 1)। काई-वर्ग प्रतिशत पर नहीं, असली गिनती पर करें; अपेक्षित संख्या प्रायः 5 से कम न हो।
## t परीक्षण
दो माध्यों की तुलना, जब नमूना छोटा हो और समूह का मानक विचलन अज्ञात हो। विलियम गॉसेट ने इसे ‘स्टूडेंट’ नाम से 1908 में दिया।
एक नमूने का सूत्र: t = (x̄ − μ) ÷ (s ÷ √n)।
उदाहरण: x̄ = 52, μ = 50, s = 4, n = 16: t = 2 ÷ 1 = 2।
युग्मित t: उसी खेत की उपज पहले और बाद में।
## ANOVA
तीन या अधिक माध्यों की एक साथ तुलना; रोनाल्ड फ़िशर की देन।
F = समूहों के बीच का प्रसरण ÷ समूहों के भीतर का प्रसरण।
F बड़ा हो तो कम से कम एक समूह अलग है। कौन-सा, यह बाद की जाँच (जैसे टुकी) बताती है।
## कौन-सा परीक्षण
| स्थिति | परीक्षण |
| गिनती, वर्ग | काई-वर्ग |
| दो माध्य | t |
| तीन या अधिक माध्य | ANOVA |
## परीक्षा बिंदु
- काई-वर्ग अप्राचलिक, t और ANOVA प्राचलिक परीक्षण हैं।
- सार्थक होने का अर्थ महत्वपूर्ण होना नहीं है।
## अभ्यास
प्रश्न 1. 3 × 4 तालिका की स्वतंत्रता कोटि? उत्तर: 6।
प्रश्न 2. पाँच क्षेत्रों की औसत उपज की तुलना? उत्तर: ANOVA।`,
en:`## Introduction
No one eats the whole pot to see whether the pulse is cooked; two or four grains are enough. But the condition is that the pulse should first have been well stirred, or else the raw grains on top will tell wrongly about the whole pot. The whole art of sampling is in this ‘stirring’: choose a small sample such that it truly represents the whole group. After this comes a second question: is the difference seen in the sample real or a chance? Hypothesis testing answers this. Both are used in nearly every thesis of geography, and so questions are often made from them in NET. In this topic we shall understand, through small worked examples, the kinds of sampling, the procedure, the steps of testing, two kinds of errors and three famous tests: chi-square, t and ANOVA. At the end a table will tell which test to choose in which situation.
## Kinds of sampling
| With probability | How |
| Simple random | Lottery or random numbers |
| Systematic | Every k-th; if 50 are wanted from 1,000 houses, every 20th |
| Stratified | First classes (height, caste, holding), then from each class |
| Cluster | Choose some villages, then all their houses |
| Multistage | District, block, village, house |
Without probability: convenience, purposive, quota and snowball (one person gives the address of another; useful for migrant workers).
On a map too a sample is taken by points, lines (transects) or squares (quadrats).
## Procedure
1. Fix the target group. 2. Make the sampling frame (list). 3. Choose the method. 4. Fix the size. 5. Choose and collect data. 6. Check who has been left out.
Standard error of the mean = s ÷ √n. When the sample is made four times the error becomes half.
## Steps of hypothesis testing
- Null hypothesis (H₀): there is no difference or relation.
- Alternative hypothesis (H₁): there is a difference.
- Level of significance: mostly 5% (0.05).
- Find the test value and compare it with the table value; if the reckoned value is larger, H₀ is rejected.
| Error | Meaning |
| Type I (α) | Rejecting a true H₀ |
| Type II (β) | Accepting a false H₀ |
## The chi-square test
For data that are counts: χ² = Σ (O − E)² ÷ E; O is the observed and E the expected number.
Example: 60 villages are in three classes of slope: 30, 20, 10. If slope had no effect there ought to be 20 in each class. χ² = (100 ÷ 20) + 0 + (100 ÷ 20) = 10. Degrees of freedom = 3 − 1 = 2; the table value at 5% is 5.99. 10 is larger, so the settlement is not by chance.
In a table of two attributes degrees of freedom = (rows − 1)(columns − 1). Do chi-square on real counts and not on percentages; the expected number should mostly not be less than 5.
## The t test
Comparison of two means, when the sample is small and the standard deviation of the group is unknown. William Gosset gave it in 1908 under the name ‘Student’.
Formula for one sample: t = (x̄ − μ) ÷ (s ÷ √n).
Example: x̄ = 52, μ = 50, s = 4, n = 16: t = 2 ÷ 1 = 2.
Paired t: the yield of the same field before and after.
## ANOVA
Comparison of three or more means together; the gift of Ronald Fisher.
F = variance between groups ÷ variance within groups.
If F is large at least one group is different. Which one it is, a later test (such as Tukey’s) tells.
## Which test
| Situation | Test |
| Counts, classes | Chi-square |
| Two means | t |
| Three or more means | ANOVA |
## Points for the examination
- Chi-square is a non-parametric test, t and ANOVA are parametric.
- To be significant does not mean to be important.
## Practice
Question 1. What are the degrees of freedom of a 3 × 4 table? Answer: 6.
Question 2. What for comparing the average yield of five regions? Answer: ANOVA.`},

/* 16. काल श्रेणी विश्लेषण */
{hi:`## परिचय
नैनीताल का कोई बुज़ुर्ग कहता है कि पहले बर्फ़ अधिक गिरती थी। क्या यह सच है, या केवल याद का भ्रम? इसका उत्तर देने के लिए हमें साल-दर-साल का अभिलेख चाहिए, और उसे पढ़ने की विधि भी। समय के क्रम में, प्रायः बराबर अंतराल पर लिए गए मापों की शृंखला को काल श्रेणी कहते हैं: दैनिक तापमान, मासिक वर्षा, वार्षिक गेहूँ उत्पादन, दस वर्षीय जनगणना। ऐसे आँकड़े का वक्र ऊपर-नीचे होता रहता है और पहली नज़र में सब गड्डमड्ड लगता है। काल श्रेणी विश्लेषण इस उलझी रेखा को चार भागों में खोल देता है और हर भाग का कारण अलग से पूछता है। इससे तीन काम होते हैं: बीते समय को समझना, आज के असामान्य वर्ष को पहचानना और आने वाले समय का सावधान अनुमान लगाना। इस टॉपिक में हम चारों घटक, प्रवृत्ति निकालने की विधियाँ, चल माध्य और न्यूनतम वर्ग की पूरी गणना, ऋतु सूचकांक तथा पूर्वानुमान की सावधानियाँ पढ़ेंगे।
## चार घटक
| घटक | अवधि | भूगोल का उदाहरण |
| दीर्घकालीन प्रवृत्ति (T) | दशकों | तापमान का बढ़ना |
| ऋतु परिवर्तन (S) | एक वर्ष के भीतर | जुलाई में वर्षा |
| चक्रीय परिवर्तन (C) | कई वर्ष | एल नीनो से जुड़ा उतार-चढ़ाव |
| अनियमित (I) | अचानक | भूकंप, महामारी |
दो मॉडल: योगात्मक Y = T + S + C + I; गुणात्मक Y = T × S × C × I। ऋतु का उतार-चढ़ाव प्रवृत्ति के साथ बढ़ता जाए तो गुणात्मक ठीक है, जैसे पर्यटकों की बढ़ती संख्या।
## प्रवृत्ति निकालने की विधियाँ
1. मुक्त हस्त वक्र: आँख से; आसान पर व्यक्तिगत।
2. अर्ध-माध्य: आँकड़े को दो भागों में बाँटकर दोनों के माध्य मिलाना।
3. चल माध्य।
4. न्यूनतम वर्ग।
## चल माध्य
वार्षिक उपज (क्विंटल): 10, 14, 12, 16, 14, 18, 16।
| वर्ष | उपज | 3-वर्षीय चल माध्य |
| 1 | 10 | – |
| 2 | 14 | 12 |
| 3 | 12 | 14 |
| 4 | 16 | 14 |
| 5 | 14 | 16 |
| 6 | 18 | 16 |
| 7 | 16 | – |
पहला मान (10 + 14 + 12) ÷ 3 = 12 बीच के वर्ष, अर्थात् वर्ष 2, पर रखते हैं। उतार-चढ़ाव घुल गया और बढ़त दिख गई। दोष: दोनों सिरों के मान छूट जाते हैं। अवधि सम हो (जैसे 4 वर्ष) तो माध्य को केंद्र में लाने के लिए दोबारा माध्य लेना पड़ता है।
## न्यूनतम वर्ग विधि
सीधी रेखा: Y = a + bX। वर्षों की संख्या विषम हो तो बीच के वर्ष को 0 मानें; तब a = ΣY ÷ n और b = ΣXY ÷ ΣX²।
उदाहरण: पाँच वर्ष, Y = 20, 22, 27, 28, 33; X = −2, −1, 0, 1, 2।
- ΣY = 130, अतः a = 26।
- ΣXY = −40 − 22 + 0 + 28 + 66 = 32।
- ΣX² = 10, अतः b = 3.2।
रेखा: Y = 26 + 3.2X। छठे वर्ष के लिए X = 3; अनुमान 35.6। अर्थ: हर वर्ष औसतन 3.2 की बढ़त।
## ऋतु सूचकांक
सूचकांक = उस महीने का औसत ÷ सभी महीनों का औसत × 100। यदि किसी पर्वतीय नगर में मई का सूचकांक 180 है, तो मई में औसत से 80% अधिक पर्यटक आते हैं। मूल मान को सूचकांक से भाग देने पर ऋतु का असर हट जाता है।
## भूगोल में उपयोग
- जलवायु: 30 वर्ष के औसत को ‘सामान्य’ मानते हैं; उससे अंतर विसंगति है।
- जल विज्ञान: नदी का बहाव और बाढ़ की आवृत्ति।
- उपग्रह: कई वर्षों का NDVI वन की दशा बताता है।
- जनसंख्या, व्यापार और पर्यटन का नियोजन।
## सावधानियाँ
- छोटी अवधि से प्रवृत्ति मत निकालिए; दस वर्ष जलवायु के लिए कम हैं।
- मौसम केंद्र की जगह या यंत्र बदलने से झूठा उछाल आ सकता है।
- पड़ोसी वर्षों के मान आपस में जुड़े होते हैं; इसे स्वसहसंबंध कहते हैं।
- रेखा को बहुत आगे तक न खींचें।
## परीक्षा बिंदु
- वर्षा जैसी श्रेणी में प्रवृत्ति जाँचने को मान-केंडल परीक्षण प्रचलित है।
- चल माध्य प्रवृत्ति को चिकना करता है, कारण नहीं बताता।
## अभ्यास
प्रश्न 1. 12, 15, 18 का त्रिवर्षीय चल माध्य? उत्तर: 15।
प्रश्न 2. दिवाली पर बिक्री बढ़ना कौन-सा घटक है? उत्तर: ऋतु परिवर्तन।`,
en:`## Introduction
An old person of Nainital says that more snow used to fall in earlier days. Is this true, or only a trick of memory? To answer this we need a record of year after year, and also a way of reading it. A series of measurements taken in order of time, mostly at equal gaps, is called a time series: daily temperature, monthly rainfall, yearly wheat production, the ten-yearly census. The curve of such data goes on rising and falling and at first sight all looks mixed up. Time series analysis opens this tangled line into four parts and asks the cause of each separately. Three things are done by this: understanding the past, recognising an unusual year of today and making a careful estimate of the time to come. In this topic we shall read the four components, ways of finding the trend, the full reckoning of moving average and least squares, the seasonal index and the cautions of forecasting.
## The four components
| Component | Period | Example from geography |
| Long-term trend (T) | Decades | Rise of temperature |
| Seasonal variation (S) | Within one year | Rain in July |
| Cyclic variation (C) | Several years | Ups and downs linked with El Niño |
| Irregular (I) | Sudden | Earthquake, epidemic |
Two models: additive Y = T + S + C + I; multiplicative Y = T × S × C × I. If the seasonal swing goes on growing with the trend the multiplicative is right, as with the growing number of tourists.
## Ways of finding the trend
1. Freehand curve: by the eye; easy but personal.
2. Semi-average: dividing the data into two parts and joining the means of the two.
3. Moving average.
4. Least squares.
## Moving average
Yearly yield (quintals): 10, 14, 12, 16, 14, 18, 16.
| Year | Yield | 3-year moving average |
| 1 | 10 | – |
| 2 | 14 | 12 |
| 3 | 12 | 14 |
| 4 | 16 | 14 |
| 5 | 14 | 16 |
| 6 | 18 | 16 |
| 7 | 16 | – |
The first value (10 + 14 + 12) ÷ 3 = 12 is placed against the middle year, that is, year 2. The ups and downs have dissolved and the rise is seen. Fault: the values of the two ends are lost. If the period is even (such as 4 years) a second average has to be taken to bring it to the centre.
## The method of least squares
Straight line: Y = a + bX. If the number of years is odd take the middle year as 0; then a = ΣY ÷ n and b = ΣXY ÷ ΣX².
Example: five years, Y = 20, 22, 27, 28, 33; X = −2, −1, 0, 1, 2.
- ΣY = 130, so a = 26.
- ΣXY = −40 − 22 + 0 + 28 + 66 = 32.
- ΣX² = 10, so b = 3.2.
Line: Y = 26 + 3.2X. For the sixth year X = 3; the estimate is 35.6. Meaning: a rise of 3.2 each year on average.
## Seasonal index
Index = average of that month ÷ average of all months × 100. If the index of May in a hill town is 180, then 80% more tourists than the average come in May. When the original value is divided by the index the effect of season is removed.
## Uses in geography
- Climate: the average of 30 years is taken as ‘normal’; the difference from it is an anomaly.
- Hydrology: the flow of rivers and the frequency of floods.
- Satellites: NDVI of many years tells the state of forests.
- Planning of population, trade and tourism.
## Cautions
- Do not draw a trend from a short period; ten years are too few for climate.
- A false jump may come from a change of the site or instrument of a weather station.
- The values of neighbouring years are tied to one another; this is called autocorrelation.
- Do not extend the line too far ahead.
## Points for the examination
- The Mann-Kendall test is in common use for testing trend in a series such as rainfall.
- A moving average smooths the trend, it does not tell the cause.
## Practice
Question 1. What is the three-year moving average of 12, 15, 18? Answer: 15.
Question 2. Which component is the rise of sales at Diwali? Answer: Seasonal variation.`},

/* 17. सहसंबंध एवं समाश्रयण विश्लेषण */
{hi:`## परिचय
पहाड़ पर चढ़ते जाइए, हवा ठंडी होती जाएगी। शहर से दूर जाइए, ज़मीन सस्ती होती जाएगी। भूगोल ऐसे ही संबंधों से भरा है, जहाँ एक चीज़ बदलने पर दूसरी भी बदलती है। पर प्रश्न है कि संबंध कितना पक्का है और एक के बदलने पर दूसरी कितनी बदलेगी? पहले प्रश्न का उत्तर सहसंबंध देता है और दूसरे का समाश्रयण (रिग्रेशन)। सहसंबंध एक ही अंक में संबंध की दिशा और शक्ति बता देता है; समाश्रयण एक समीकरण देता है जिससे अनुमान लगाया जा सकता है। दोनों जुड़वाँ हैं, पर एक नहीं। सबसे ज़रूरी चेतावनी यह है कि साथ-साथ बदलना कारण होना नहीं है: आइसक्रीम की बिक्री और डूबने की घटनाएँ दोनों गर्मी में बढ़ती हैं, पर आइसक्रीम किसी को डुबाती नहीं। इस टॉपिक में हम बिखराव आरेख, पियर्सन और स्पीयरमैन की विधि, समाश्रयण रेखा, अवशेष और इन सबका भौगोलिक उपयोग पूरी गणना के साथ पढ़ेंगे। दोनों की गणना एक ही आँकड़े से की गई है, ताकि उनका आपसी संबंध दिखे।
## बिखराव आरेख
X और Y के जोड़े बिंदुओं के रूप में रखें। बिंदु नीचे बाएँ से ऊपर दाएँ जाएँ तो संबंध धनात्मक; ऊपर बाएँ से नीचे दाएँ जाएँ तो ऋणात्मक; बादल जैसे बिखरे हों तो संबंध नहीं।
## पियर्सन का सहसंबंध गुणांक (r)
r = Σxy ÷ √(Σx² × Σy²), जहाँ x और y माध्य से अंतर हैं। मान −1 से +1।
| r | अर्थ |
| +1 | पूर्ण धनात्मक |
| +0.7 से +0.9 | प्रबल धनात्मक |
| 0 | रैखिक संबंध नहीं |
| −0.7 से −0.9 | प्रबल ऋणात्मक |
| −1 | पूर्ण ऋणात्मक |
## पूरा उदाहरण
पाँच स्थान: ऊँचाई X (सौ मीटर) 2, 4, 6, 8, 10; तापमान Y (°C) 24, 23, 21, 20, 17।
- माध्य: X = 6, Y = 21।
- x: −4, −2, 0, 2, 4; y: 3, 2, 0, −1, −4।
- Σxy = −12 − 4 + 0 − 2 − 16 = −34।
- Σx² = 40; Σy² = 9 + 4 + 0 + 1 + 16 = 30।
- r = −34 ÷ √1,200 = −34 ÷ 34.64 = −0.98।
अर्थ: ऊँचाई बढ़ने पर तापमान बहुत नियमित रूप से घटता है।
## स्पीयरमैन का कोटि सहसंबंध
जब आँकड़े क्रम में हों या चरम मान हों: ρ = 1 − 6Σd² ÷ n(n² − 1); d कोटियों का अंतर।
उदाहरण: 5 ज़िलों में साक्षरता और नगरीकरण की कोटियों के अंतर 0, 1, −1, 1, −1। Σd² = 4। ρ = 1 − 24 ÷ 120 = 0.8।
## समाश्रयण रेखा
Y = a + bX; b = Σxy ÷ Σx²; a = Ȳ − bX̄।
ऊपर के उदाहरण में b = −34 ÷ 40 = −0.85; a = 21 + 0.85 × 6 = 26.1। रेखा: Y = 26.1 − 0.85X।
यदि ऊँचाई 700 मीटर (X = 7) हो तो Y = 26.1 − 5.95 = 20.15°C। b का अर्थ: हर 100 मीटर पर 0.85° की कमी (यह आँकड़ा केवल अभ्यास के लिए है)।
X स्वतंत्र चर (कारण जैसा) और Y आश्रित चर है। दो समाश्रयण रेखाएँ होती हैं, Y की X पर और X की Y पर; दोनों माध्य बिंदु पर मिलती हैं।
## निर्धारण गुणांक (r²)
r = −0.98 का वर्ग 0.96: तापमान के बदलाव का लगभग 96% ऊँचाई से समझाया जा सकता है।
## अवशेष का मानचित्र
अवशेष = वास्तविक मान − अनुमानित मान। अवशेषों को नक्शे पर रखने से नया प्रश्न निकलता है: जहाँ उपज अनुमान से बहुत अधिक है, वहाँ कौन-सा और कारण है? शायद नहर। भूगोल में समाश्रयण का सबसे सुंदर उपयोग यही है।
बहु समाश्रयण में कई स्वतंत्र चर होते हैं: उपज = f(वर्षा, खाद, सिंचाई)।
## सहसंबंध और समाश्रयण
| सहसंबंध | समाश्रयण |
| शक्ति और दिशा | अनुमान का समीकरण |
| X और Y बदलने पर वही | बदलने पर रेखा अलग |
| इकाई नहीं | b की इकाई होती है |
## सावधानियाँ
- r केवल सीधी रेखा वाला संबंध नापता है।
- एक चरम बिंदु r को बिगाड़ सकता है।
- ज़िले के आँकड़े से व्यक्ति के बारे में निष्कर्ष पारिस्थितिक भ्रम है।
## परीक्षा बिंदु
- r = दोनों समाश्रयण गुणांकों का गुणोत्तर माध्य।
- r की इकाई नहीं होती।
## अभ्यास
प्रश्न 1. r = 0.6 हो तो r²? उत्तर: 0.36।
प्रश्न 2. b ऋणात्मक हो तो r? उत्तर: ऋणात्मक।`,
en:`## Introduction
Go on climbing a hill and the air goes on getting colder. Go away from the city and land goes on getting cheaper. Geography is full of such relations, in which when one thing changes another changes too. But the question is, how firm is the relation, and how much will the other change when the one changes? Correlation answers the first question and regression the second. Correlation tells the direction and strength of a relation in a single number; regression gives an equation by which an estimate can be made. The two are twins, but not one. The most needful warning is that to change together is not to be the cause: the sale of ice cream and cases of drowning both rise in summer, but ice cream drowns no one. In this topic we shall read the scatter diagram, the methods of Pearson and Spearman, the regression line, residuals and the use of all these in geography, with full reckoning.
## Scatter diagram
Place the pairs of X and Y as points. If the points go from lower left to upper right the relation is positive; if from upper left to lower right, negative; if they are scattered like a cloud there is no relation.
## Pearson’s coefficient of correlation (r)
r = Σxy ÷ √(Σx² × Σy²), where x and y are differences from the mean. The value is from −1 to +1.
| r | Meaning |
| +1 | Perfect positive |
| +0.7 to +0.9 | Strong positive |
| 0 | No linear relation |
| −0.7 to −0.9 | Strong negative |
| −1 | Perfect negative |
## A full example
Five places: height X (hundred metres) 2, 4, 6, 8, 10; temperature Y (°C) 24, 23, 21, 20, 17.
- Means: X = 6, Y = 21.
- x: −4, −2, 0, 2, 4; y: 3, 2, 0, −1, −4.
- Σxy = −12 − 4 + 0 − 2 − 16 = −34.
- Σx² = 40; Σy² = 9 + 4 + 0 + 1 + 16 = 30.
- r = −34 ÷ √1,200 = −34 ÷ 34.64 = −0.98.
Meaning: temperature falls very regularly as height increases.
## Spearman’s rank correlation
When the data are ranks or there are extreme values: ρ = 1 − 6Σd² ÷ n(n² − 1); d is the difference of ranks.
Example: in 5 districts the differences of ranks in literacy and urbanisation are 0, 1, −1, 1, −1. Σd² = 4. ρ = 1 − 24 ÷ 120 = 0.8.
## The regression line
Y = a + bX; b = Σxy ÷ Σx²; a = Ȳ − bX̄.
In the example above b = −34 ÷ 40 = −0.85; a = 21 + 0.85 × 6 = 26.1. Line: Y = 26.1 − 0.85X.
If the height is 700 metres (X = 7), Y = 26.1 − 5.95 = 20.15°C. Meaning of b: a fall of 0.85° for every 100 metres (these data are for practice only).
X is the independent variable (like a cause) and Y the dependent one. There are two regression lines, of Y on X and of X on Y; they meet at the point of the means.
## Coefficient of determination (r²)
The square of r = −0.98 is 0.96: about 96% of the change of temperature can be explained by height.
## A map of residuals
Residual = real value − estimated value. When residuals are placed on a map a new question comes out: where the yield is much more than the estimate, what other cause is there? Perhaps a canal. This is the finest use of regression in geography.
In multiple regression there are many independent variables: yield = f(rainfall, fertiliser, irrigation).
## Correlation and regression
| Correlation | Regression |
| Strength and direction | An equation for estimating |
| The same if X and Y are exchanged | The line differs if they are exchanged |
| No unit | b has a unit |
## Cautions
- r measures only a straight-line relation.
- One extreme point may spoil r.
- A conclusion about persons from the data of districts is the ecological fallacy.
## Points for the examination
- r = the geometric mean of the two regression coefficients.
- r has no unit.
## Practice
Question 1. What is r² if r = 0.6? Answer: 0.36.
Question 2. What is r if b is negative? Answer: Negative.`},

/* 18. सूचकांकों का मापन, सूचकों को मापनी-मुक्त बनाना, संयुक्त सूचकांक की गणना */
{hi:`## परिचय
कौन-सा ज़िला अधिक विकसित है? एक में साक्षरता 90% है पर अस्पताल कम हैं, दूसरे में सड़कें अच्छी हैं पर पानी की कमी है, तीसरे की आय ऊँची है पर लिंगानुपात ख़राब। हर सूचक अलग कहानी कहता है और सबकी इकाई भी अलग है: प्रतिशत, किलोमीटर, रुपये। इन्हें सीधे जोड़ना आम और किलोमीटर जोड़ने जैसा है। इसलिए पहले हर सूचक को इकाई से मुक्त करना पड़ता है और फिर भार देकर एक अंक बनाना पड़ता है; यही संयुक्त सूचकांक है। मानव विकास सूचकांक, बहुआयामी गरीबी सूचकांक और ज़िलों की ‘आकांक्षी’ रैंकिंग इसी विधि से बनते हैं। समाचार में हम केवल अंतिम रैंक देखते हैं, पर भूगोल के विद्यार्थी को यह जानना चाहिए कि रैंक किस रसोई में पकी है। इस टॉपिक में हम सूचकांक का अर्थ, मापनी-मुक्त करने की चार विधियाँ, भार देने के ढंग और एक पूरा हल किया गया उदाहरण पढ़ेंगे। उदाहरण में केवल तीन ज़िले और तीन सूचक लिए गए हैं, ताकि पूरी गणना काग़ज़ पर हो सके।
## सूचक, सूचकांक, संयुक्त सूचकांक
- सूचक (इंडिकेटर): एक मापा गया पक्ष, जैसे साक्षरता दर।
- सूचकांक (इंडेक्स): किसी आधार से तुलना वाला अंक, जैसे आधार वर्ष = 100।
- संयुक्त सूचकांक: कई सूचकों का मिला हुआ एक अंक।
साधारण सूचकांक का उदाहरण: 2011 में सड़क 200 किमी, 2021 में 260 किमी; सूचकांक = 260 ÷ 200 × 100 = 130।
## चरण
1. लक्ष्य और अवधारणा साफ़ करें।
2. सूचक चुनें: प्रासंगिक, विश्वसनीय, एक ही बात को दो बार न गिनने वाले।
3. दिशा एक करें।
4. मापनी-मुक्त बनाएँ।
5. भार दें और जोड़ें।
6. जाँचें और मानचित्र बनाएँ।
दिशा का अर्थ: शिशु मृत्यु दर का बढ़ना बुरा है, साक्षरता का बढ़ना अच्छा। ऋणात्मक सूचक को उलटना ज़रूरी है।
## मापनी-मुक्त बनाने की विधियाँ
| विधि | सूत्र | विशेषता |
| कोटि (रैंक) | 1, 2, 3… | सरल; अंतर की मात्रा खो जाती है |
| माध्य से भाग | X ÷ X̄ | अनुपात बचा रहता है |
| न्यूनतम-अधिकतम | (X − न्यून.) ÷ (अधि. − न्यून.) | मान 0 से 1; HDI में यही |
| Z-मान | (X − X̄) ÷ मानक विचलन | माध्य 0, विचलन 1 |
ऋणात्मक सूचक के लिए: (अधि. − X) ÷ (अधि. − न्यून.)।
कोटि जोड़ने की विधि को एम. जी. केंडल ने फसल उत्पादकता पर लगाया था।
## पूरा उदाहरण
| ज़िला | साक्षरता % | शिशु मृत्यु दर | सड़क किमी/100 वर्ग किमी |
| अ | 90 | 20 | 60 |
| ब | 70 | 40 | 100 |
| स | 60 | 60 | 20 |
न्यूनतम-अधिकतम से:
| ज़िला | साक्षरता | मृत्यु (उलटी) | सड़क | औसत |
| अ | 1.00 | 1.00 | 0.50 | 0.83 |
| ब | 0.33 | 0.50 | 1.00 | 0.61 |
| स | 0.00 | 0.00 | 0.00 | 0.00 |
ब की साक्षरता: (70 − 60) ÷ (90 − 60) = 0.33। स का अंक 0 का अर्थ ‘विकास शून्य’ नहीं, केवल तीनों में सबसे पीछे है।
## भार कैसे दें
- बराबर भार: सरल और पारदर्शी; HDI के तीनों आयाम बराबर।
- विशेषज्ञों की राय या AHP।
- सांख्यिकीय भार: प्रमुख घटक विश्लेषण से।
- विचलन के उलटे अनुपात में: आयंगर और सुदर्शन की विधि, जो भारत के ज़िलों पर बहुत लगी।
जोड़ने का ढंग भी अर्थ रखता है। समांतर माध्य में एक क्षेत्र की कमी दूसरे से छिप जाती है; गुणोत्तर माध्य असंतुलन को दंड देता है। इसी कारण HDI ने 2010 से गुणोत्तर माध्य अपनाया।
## सूचकांक पढ़ते समय पूछें
- कौन-सी बात मापी ही नहीं गई?
- भार बदलने पर रैंक कितनी बदलती है?
- क्या आँकड़ा सब जगह एक ही वर्ष का है?
- औसत के भीतर कितनी असमानता है?
## परीक्षा बिंदु
- Z-मान का औसत सदा 0 और मानक विचलन 1।
- न्यूनतम-अधिकतम विधि चरम मानों से प्रभावित होती है।
## अभ्यास
प्रश्न 1. X = 60, माध्य 50, मानक विचलन 5 हो तो Z? उत्तर: 2।
प्रश्न 2. शिशु मृत्यु दर कैसा सूचक है? उत्तर: ऋणात्मक।`,
en:`## Introduction
Which district is more developed? In one literacy is 90% but hospitals are few, in another roads are good but water is short, and a third has a high income but a bad sex ratio. Each indicator tells a different story and the unit of each is different too: per cent, kilometre, rupee. Adding them straight away is like adding mangoes and kilometres. So each indicator has first to be freed from its unit and then one number has to be made by giving weights; this is the composite index. The Human Development Index, the Multidimensional Poverty Index and the ranking of ‘aspirational’ districts are made in this way. In the news we see only the final rank, but a student of geography ought to know in what kitchen the rank was cooked. In this topic we shall read the meaning of an index, four ways of making indicators scale-free, ways of giving weights and one fully worked example.
## Indicator, index, composite index
- Indicator: one measured side, such as the literacy rate.
- Index: a number that compares with some base, such as base year = 100.
- Composite index: one number joined from many indicators.
Example of a simple index: roads 200 km in 2011 and 260 km in 2021; index = 260 ÷ 200 × 100 = 130.
## Steps
1. Make the aim and the concept clear.
2. Choose indicators: relevant, reliable, not counting the same thing twice.
3. Make the direction one.
4. Make them scale-free.
5. Give weights and add.
6. Test and make a map.
The meaning of direction: a rise of infant mortality is bad, a rise of literacy good. It is necessary to reverse a negative indicator.
## Ways of making indicators scale-free
| Method | Formula | Feature |
| Rank | 1, 2, 3… | Simple; the amount of difference is lost |
| Division by the mean | X ÷ X̄ | The ratio is kept |
| Minimum-maximum | (X − min.) ÷ (max. − min.) | Values 0 to 1; this is in HDI |
| Z-score | (X − X̄) ÷ standard deviation | Mean 0, deviation 1 |
For a negative indicator: (max. − X) ÷ (max. − min.).
M. G. Kendall applied the method of adding ranks to crop productivity.
## A full example
| District | Literacy % | Infant mortality | Road km/100 sq km |
| A | 90 | 20 | 60 |
| B | 70 | 40 | 100 |
| C | 60 | 60 | 20 |
By minimum-maximum:
| District | Literacy | Mortality (reversed) | Road | Average |
| A | 1.00 | 1.00 | 0.50 | 0.83 |
| B | 0.33 | 0.50 | 1.00 | 0.61 |
| C | 0.00 | 0.00 | 0.00 | 0.00 |
Literacy of B: (70 − 60) ÷ (90 − 60) = 0.33. The score 0 of C does not mean ‘no development’, only that it is the last of the three.
## How to give weights
- Equal weights: simple and open; the three dimensions of HDI are equal.
- The opinion of experts or AHP.
- Statistical weights: from principal component analysis.
- In inverse proportion to deviation: the method of Iyengar and Sudarshan, much applied to the districts of India.
The way of adding too has a meaning. In the arithmetic mean the want of one field is hidden by another; the geometric mean punishes imbalance. For this reason HDI has used the geometric mean from 2010.
## Ask when reading an index
- What has not been measured at all?
- How much does the rank change when weights change?
- Are the data everywhere of one year?
- How much inequality is there within the average?
## Points for the examination
- The mean of Z-scores is always 0 and their standard deviation 1.
- The minimum-maximum method is affected by extreme values.
## Practice
Question 1. What is Z if X = 60, the mean 50 and the standard deviation 5? Answer: 2.
Question 2. What kind of indicator is infant mortality? Answer: Negative.`},

/* 19. प्रमुख घटक विश्लेषण एवं गुच्छ विश्लेषण */
{hi:`## परिचय
एक शोधार्थी ने 75 ज़िलों के 30 सूचक जुटाए: साक्षरता, सड़क, बिजली, सिंचाई, बैंक और बहुत कुछ। अब उसके सामने 2,250 अंकों की दीवार है। दो कठिनाइयाँ हैं। पहली, सूचक बहुत अधिक हैं और कई एक ही बात दोहराते हैं; जहाँ बैंक हैं वहाँ प्रायः बिजली और सड़क भी है। दूसरी, ज़िले बहुत हैं और हर एक की अलग योजना बनाना संभव नहीं। प्रमुख घटक विश्लेषण पहली कठिनाई हल करता है: वह स्तंभों को, अर्थात् सूचकों को, घटाकर कुछ नए घटकों में समेट देता है। गुच्छ विश्लेषण दूसरी को: वह पंक्तियों को, अर्थात् ज़िलों को, मिलते-जुलते समूहों में बाँट देता है। दोनों बहुचर तकनीकें हैं, कंप्यूटर इन्हें सेकंडों में कर देता है, पर अर्थ मनुष्य को ही निकालना पड़ता है। इस टॉपिक में हम दोनों का तर्क, चरण, शब्दावली, छोटे उदाहरण, भूगोल में उपयोग और सीमाएँ बिना कठिन गणित के समझेंगे। अंत में देखेंगे कि दोनों को एक साथ कैसे लगाया जाता है।
## प्रमुख घटक विश्लेषण (PCA)
विचार: बिंदुओं के लंबे बादल को ऐसी दिशा से देखो जहाँ उसका फैलाव सबसे अधिक दिखे। वही दिशा पहला घटक है। दूसरा घटक उसके समकोण पर, बचे हुए फैलाव की सबसे बड़ी दिशा है। इसलिए घटक आपस में असंबंधित होते हैं। इस विधि के नाम कार्ल पियर्सन (1901) और हैरल्ड होटलिंग (1933) से जुड़े हैं।
## चरण
1. सूचकों को Z-मान में बदलना।
2. सहसंबंध आव्यूह बनाना।
3. आइगेन मान और आइगेन सदिश निकालना।
4. कितने घटक रखने हैं, यह तय करना।
5. भार (लोडिंग) देखकर घटक का नाम रखना।
6. हर ज़िले का घटक अंक निकालकर मानचित्र बनाना।
| शब्द | सरल अर्थ |
| आइगेन मान | घटक ने कितना प्रसरण समझाया |
| लोडिंग | सूचक और घटक का सहसंबंध |
| घटक अंक | उस घटक पर ज़िले का मान |
| स्क्री आरेख | आइगेन मानों का घटता वक्र |
## कितने घटक रखें
- काइज़र का नियम: आइगेन मान 1 से अधिक।
- स्क्री आरेख में जहाँ कोहनी जैसा मोड़ हो।
- कुल मिलाकर प्रायः 70% या अधिक प्रसरण समझ में आए।
उदाहरण: 6 सूचक, आइगेन मान 3.0, 1.5, 0.6, 0.4, 0.3, 0.2। योग 6 (सूचकों की संख्या)। पहला घटक 3.0 ÷ 6 = 50%, दूसरा 25%। पहले दो रखें: 75% जानकारी केवल दो अंकों में।
यदि पहले घटक पर बैंक 0.9, सड़क 0.8 और नगरीकरण 0.85 का भार है, तो उसका नाम ‘नगरीय अवसंरचना’ रख सकते हैं।
## PCA और कारक विश्लेषण
PCA कुल प्रसरण को समेटता है; कारक विश्लेषण मानता है कि कुछ छिपे कारक सूचकों को चला रहे हैं और केवल साझा प्रसरण लेता है। भूगोल में नगर के सामाजिक क्षेत्र पहचानने की ‘कारक पारिस्थितिकी’ इसी परिवार की है।
## गुच्छ विश्लेषण
नियम: समूह के भीतर समानता अधिकतम, समूहों के बीच अंतर अधिकतम। समानता दूरी से नापते हैं।
यूक्लिडीय दूरी = √((x₁ − x₂)² + (y₁ − y₂)²)।
उदाहरण: अ (1, 2), ब (4, 6): √(9 + 16) = 5। स (2, 2): अ से दूरी 1। इसलिए पहले अ और स जुड़ेंगे।
| आधार | पदानुक्रमिक | K-मीन्स |
| समूहों की संख्या | बाद में तय | पहले तय |
| परिणाम | वृक्ष आरेख (डेंड्रोग्राम) | समूहों की सूची |
| बड़े आँकड़े | धीमा | तेज़ |
जोड़ने के ढंग: एकल, पूर्ण, औसत संबंध और वार्ड की विधि।
K-मीन्स: K केंद्र चुनो, हर बिंदु को निकट के केंद्र में डालो, केंद्र फिर से निकालो, और तब तक दोहराओ जब तक बदलाव रुक न जाए।
## भूगोल में उपयोग
- कृषि प्रदेश और विकास स्तर के समूह।
- जलवायु वर्गीकरण।
- उपग्रह चित्र का अपर्यवेक्षित वर्गीकरण और बैंडों को घटाना।
- नगरों का कार्यात्मक वर्गीकरण।
दोनों को साथ भी लेते हैं: पहले PCA से सूचक घटाओ, फिर अंकों पर गुच्छ बनाओ।
## सावधानियाँ
- मापनी-मुक्त न किया तो बड़ी इकाई वाला सूचक सब पर हावी होगा।
- घटक का नाम शोधार्थी का मत है, गणित का नहीं।
- गुच्छ हर आँकड़े में बन जाते हैं, चाहे असली समूह हों या न हों।
- पड़ोस का ध्यान न रखें तो एक समूह के ज़िले बिखरे हो सकते हैं।
## परीक्षा बिंदु
- PCA चर घटाता है, गुच्छ विश्लेषण इकाइयों को समूह में रखता है।
- सहसंबंध आव्यूह वाले PCA में आइगेन मानों का योग = चरों की संख्या।
## अभ्यास
प्रश्न 1. 10 चरों में आइगेन मान 4 हो तो प्रसरण? उत्तर: 40%।
प्रश्न 2. डेंड्रोग्राम किस विधि में बनता है? उत्तर: पदानुक्रमिक गुच्छ विश्लेषण।`,
en:`## Introduction
A researcher collected 30 indicators of 75 districts: literacy, roads, electricity, irrigation, banks and much else. Now there is a wall of 2,250 figures in front. There are two difficulties. First, the indicators are too many and several repeat the same thing; where there are banks there is mostly electricity and road too. Second, the districts are many and a separate plan for each is not possible. Principal component analysis solves the first difficulty: it lessens the columns, that is, the indicators, and gathers them into a few new components. Cluster analysis solves the second: it divides the rows, that is, the districts, into groups that are alike. Both are multivariate techniques, the computer does them in seconds, but the meaning has to be drawn by a human being. In this topic we shall understand without hard mathematics the logic, steps, vocabulary, small examples, uses in geography and limits of both.
## Principal component analysis (PCA)
Idea: look at a long cloud of points from the direction in which its spread is seen most. That very direction is the first component. The second component is at right angles to it, the largest direction of the spread that is left. So the components are uncorrelated with one another. The names of Karl Pearson (1901) and Harold Hotelling (1933) are linked with this method.
## Steps
1. Turning the indicators into Z-scores.
2. Making the correlation matrix.
3. Finding eigenvalues and eigenvectors.
4. Deciding how many components to keep.
5. Naming the component by looking at the loadings.
6. Finding the component score of each district and making a map.
| Word | Simple meaning |
| Eigenvalue | How much variance the component explained |
| Loading | Correlation of the indicator and the component |
| Component score | The value of the district on that component |
| Scree plot | The falling curve of eigenvalues |
## How many components to keep
- Kaiser’s rule: eigenvalue more than 1.
- Where there is a bend like an elbow in the scree plot.
- In all mostly 70% or more of the variance should be explained.
Example: 6 indicators, eigenvalues 3.0, 1.5, 0.6, 0.4, 0.3, 0.2. Sum 6 (the number of indicators). The first component is 3.0 ÷ 6 = 50%, the second 25%. Keep the first two: 75% of the information in only two numbers.
If on the first component the loading of banks is 0.9, of roads 0.8 and of urbanisation 0.85, it may be named ‘urban infrastructure’.
## PCA and factor analysis
PCA gathers the total variance; factor analysis holds that some hidden factors are driving the indicators and takes only the shared variance. ‘Factorial ecology’, which recognises the social areas of a city, is of this family.
## Cluster analysis
Rule: the greatest likeness within a group and the greatest difference between groups. Likeness is measured by distance.
Euclidean distance = √((x₁ − x₂)² + (y₁ − y₂)²).
Example: A (1, 2), B (4, 6): √(9 + 16) = 5. C (2, 2): its distance from A is 1. So A and C will be joined first.
| Basis | Hierarchical | K-means |
| Number of groups | Fixed afterwards | Fixed first |
| Result | Tree diagram (dendrogram) | List of groups |
| Large data | Slow | Fast |
Ways of joining: single, complete and average linkage and Ward’s method.
K-means: choose K centres, put each point in the nearest centre, find the centres again, and repeat till the change stops.
## Uses in geography
- Groups of agricultural regions and levels of development.
- Classification of climate.
- Unsupervised classification of satellite images and lessening of bands.
- Functional classification of towns.
The two are used together also: first lessen the indicators by PCA, then make clusters on the scores.
## Cautions
- If the indicators are not made scale-free, the one with a large unit will rule over all.
- The name of a component is the view of the researcher, not of mathematics.
- Clusters form in any data, whether there are real groups or not.
- If neighbourhood is not kept in mind the districts of one group may be scattered.
## Points for the examination
- PCA lessens variables, cluster analysis puts units into groups.
- In PCA with a correlation matrix the sum of eigenvalues = the number of variables.
## Practice
Question 1. What is the variance if the eigenvalue is 4 among 10 variables? Answer: 40%.
Question 2. In which method is a dendrogram made? Answer: Hierarchical cluster analysis.`},

/* 20. आकारमितिक विश्लेषण: सरिता क्रम, द्विशाखन अनुपात, अपवाह घनत्व एवं अपवाह आवृत्ति, बेसिन वृत्तीयता अनुपात, आकृति गुणांक */
{hi:`## परिचय
दो घाटियों में एक ही रात बराबर वर्षा हुई। पहली में सुबह होते-होते गाँव डूब गया, दूसरी में नदी केवल थोड़ी मटमैली हुई। कारण बादल में नहीं, घाटी की बनावट में था। पहली गोल थी: सभी नालों का पानी एक साथ मुख्य नदी में पहुँचा। दूसरी लंबी और पतली थी: पानी बारी-बारी से आया। बेसिन की इसी बनावट को संख्या में मापना आकारमितिक (मॉर्फ़ोमेट्रिक) विश्लेषण है। रॉबर्ट हॉर्टन (1945) ने इसकी नींव रखी और आर्थर स्ट्रालर ने इसे सरल और लोकप्रिय बनाया। पहले यह काम टोपोशीट पर धागे से नदी नापकर होता था; अब DEM और GIS मिनटों में कर देते हैं, पर अर्थ वही है। इस टॉपिक में हम सरिता क्रम, द्विशाखन अनुपात, अपवाह घनत्व और आवृत्ति, वृत्तीयता अनुपात तथा आकृति गुणांक को सूत्र, हल किए गए उदाहरण और बाढ़ से उनके संबंध के साथ पढ़ेंगे। एक काल्पनिक बेसिन लेकर हर माप क्रम से निकाला गया है; उसे स्वयं दोहराइए।
## सरिता क्रम
स्ट्रालर का नियम:
- जिस धारा की कोई सहायक नहीं, वह प्रथम क्रम।
- दो समान क्रम मिलें तो क्रम एक बढ़ेगा: 1 + 1 = 2, 2 + 2 = 3।
- असमान क्रम मिलें तो बड़ा क्रम बना रहेगा: 2 + 1 = 2।
श्रीव की विधि में संख्याएँ जुड़ती हैं: 2 + 1 = 3; इससे ऊपर की प्रथम धाराओं की गिनती मिलती है।
## रैखिक पक्ष: द्विशाखन अनुपात
Rb = किसी क्रम की धाराओं की संख्या ÷ अगले ऊँचे क्रम की संख्या।
| क्रम | संख्या | Rb |
| 1 | 48 | 4 |
| 2 | 12 | 4 |
| 3 | 3 | 3 |
| 4 | 1 | – |
औसत Rb = (4 + 4 + 3) ÷ 3 = 3.67। प्रायः 3 से 5 के बीच हो तो भूवैज्ञानिक संरचना का विशेष नियंत्रण नहीं माना जाता; बहुत ऊँचा मान लंबी सँकरी, संरचना से नियंत्रित घाटी का संकेत है।
हॉर्टन का नियम: क्रम बढ़ने पर धाराओं की संख्या गुणोत्तर ढंग से घटती है और औसत लंबाई बढ़ती है।
## क्षेत्रीय पक्ष
| माप | सूत्र | ऊँचे मान का अर्थ |
| अपवाह घनत्व (Dd) | कुल लंबाई ÷ क्षेत्रफल | कड़ी चट्टान या कम रिसाव, तेज़ बहाव |
| धारा आवृत्ति (Fs) | धाराओं की संख्या ÷ क्षेत्रफल | अधिक सतही बहाव |
| आकृति गुणांक (Ff) | क्षेत्रफल ÷ लंबाई² | चौड़ा बेसिन, तेज़ बाढ़ |
| वृत्तीयता अनुपात (Rc) | 4π × क्षेत्रफल ÷ परिमाप² | गोल बेसिन |
| दीर्घीकरण अनुपात (Re) | समान क्षेत्रफल वाले वृत्त का व्यास ÷ बेसिन लंबाई | गोल बेसिन |
आकृति गुणांक और धारा आवृत्ति हॉर्टन के, वृत्तीयता अनुपात मिलर (1953) का और दीर्घीकरण अनुपात शुम (1956) का है।
## पूरा उदाहरण
क्षेत्रफल 64 वर्ग किमी, धाराएँ 64 (48 + 12 + 3 + 1), कुल लंबाई 160 किमी, बेसिन की लंबाई 16 किमी, परिमाप 40 किमी।
- Dd = 160 ÷ 64 = 2.5 किमी प्रति वर्ग किमी।
- Fs = 64 ÷ 64 = 1 धारा प्रति वर्ग किमी।
- Ff = 64 ÷ 256 = 0.25: लंबा बेसिन।
- Rc = 4 × 3.14 × 64 ÷ 1,600 = 0.50।
अर्थ: बेसिन लंबा है, इसलिए बाढ़ का शिखर नीचा पर देर तक रहेगा।
## घनत्व किस पर निर्भर है
- शैल: मुलायम शेल पर घना, पारगम्य बलुआ पत्थर पर विरल।
- वर्षा और वनस्पति: वन रिसाव बढ़ाता और घनत्व घटाता है।
- ढाल और मनुष्य: कटाव से नई नालियाँ बनती हैं।
## उच्चावच पक्ष
सापेक्ष उच्चावच = सबसे ऊँचा − सबसे नीचा बिंदु। खुरदरापन संख्या = उच्चावच × अपवाह घनत्व (एक ही इकाई में)।
## उपयोग
बाढ़ जोखिम की तुलना, जलविभाजक की प्राथमिकता, चेकडैम की जगह, भूजल संभावना, और बिना मापक वाली पहाड़ी नदियों का अनुमान।
## सावधानी
टोपोशीट के मापक से प्रथम क्रम की संख्या बदल जाती है: 1:50,000 पर जो नाला नहीं दिखता, वह 1:25,000 पर दिख सकता है। इसलिए दो बेसिनों की तुलना एक ही मापक पर करें।
## परीक्षा बिंदु
- पूर्ण वृत्त का Rc = 1।
- पूर्ण वृत्त का आकृति गुणांक लगभग 0.785।
## अभ्यास
प्रश्न 1. तीसरे और दूसरे क्रम की धाराएँ मिलीं; नया क्रम (स्ट्रालर)? उत्तर: तीसरा।
प्रश्न 2. लंबाई 90 किमी, क्षेत्र 30 वर्ग किमी; घनत्व? उत्तर: 3।`,
en:`## Introduction
Equal rain fell on two valleys in one night. In the first the village was under water by morning, in the second the river only became a little muddy. The reason was not in the cloud but in the build of the valley. The first was round: the water of all the streams reached the main river together. The second was long and thin: the water came by turns. Measuring this build of a basin in numbers is morphometric analysis. Robert Horton (1945) laid its foundation and Arthur Strahler made it simple and popular. Earlier this work was done by measuring rivers with a thread on a toposheet; now DEM and GIS do it in minutes, but the meaning is the same. In this topic we shall read stream order, bifurcation ratio, drainage density and frequency, circularity ratio and form factor, with formulas, worked examples and their relation to floods.
## Stream order
Strahler’s rule:
- A stream that has no tributary is of the first order.
- When two equal orders meet the order rises by one: 1 + 1 = 2, 2 + 2 = 3.
- When unequal orders meet the larger order stays: 2 + 1 = 2.
In Shreve’s method the numbers are added: 2 + 1 = 3; from this the count of first streams above is got.
## Linear side: bifurcation ratio
Rb = number of streams of an order ÷ number of the next higher order.
| Order | Number | Rb |
| 1 | 48 | 4 |
| 2 | 12 | 4 |
| 3 | 3 | 3 |
| 4 | 1 | – |
Mean Rb = (4 + 4 + 3) ÷ 3 = 3.67. When it is mostly between 3 and 5 no special control of geological structure is held to be there; a very high value is a sign of a long narrow valley controlled by structure.
Horton’s law: as the order rises the number of streams falls in a geometric way and the average length grows.
## Areal side
| Measure | Formula | Meaning of a high value |
| Drainage density (Dd) | Total length ÷ area | Hard rock or little seepage, fast flow |
| Stream frequency (Fs) | Number of streams ÷ area | More surface flow |
| Form factor (Ff) | Area ÷ length² | Wide basin, quick flood |
| Circularity ratio (Rc) | 4π × area ÷ perimeter² | Round basin |
| Elongation ratio (Re) | Diameter of a circle of equal area ÷ basin length | Round basin |
Form factor and stream frequency are Horton’s, circularity ratio Miller’s (1953) and elongation ratio Schumm’s (1956).
## A full example
Area 64 sq km, streams 64 (48 + 12 + 3 + 1), total length 160 km, length of the basin 16 km, perimeter 40 km.
- Dd = 160 ÷ 64 = 2.5 km per sq km.
- Fs = 64 ÷ 64 = 1 stream per sq km.
- Ff = 64 ÷ 256 = 0.25: a long basin.
- Rc = 4 × 3.14 × 64 ÷ 1,600 = 0.50.
Meaning: the basin is long, so the peak of the flood will be low but will last long.
## On what density depends
- Rock: dense on soft shale, thin on permeable sandstone.
- Rainfall and vegetation: forest increases seepage and lowers density.
- Slope and human beings: new gullies form by erosion.
## Relief side
Relative relief = highest − lowest point. Ruggedness number = relief × drainage density (in one unit).
## Uses
Comparison of flood risk, priority of watersheds, sites of check dams, prospects of groundwater, and estimates for hill rivers without gauges.
## Caution
The number of the first order changes with the scale of the toposheet: a stream not seen at 1:50,000 may be seen at 1:25,000. So compare two basins at one scale.
## Points for the examination
- Rc of a perfect circle = 1.
- The form factor of a perfect circle is about 0.785.
## Practice
Question 1. Streams of the third and second order met; what is the new order (Strahler)? Answer: Third.
Question 2. Length 90 km, area 30 sq km; what is the density? Answer: 3.`},

/* 21. परिच्छेदिकाएँ, ढाल विश्लेषण, प्रवणता वक्र, उच्चतादर्शी वक्र एवं तुंगता आवृत्ति ग्राफ */
{hi:`## परिचय
समोच्च मानचित्र ऊपर से देखी गई ज़मीन है; पर पर्वतारोही को, सड़क बनाने वाले को और भू-आकृति के शोधार्थी को वही ज़मीन बग़ल से देखनी होती है। केक को बीच से काटकर देखने पर ही पता चलता है कि भीतर कितनी परतें हैं। परिच्छेदिका इसी तरह का कटाव है। पर एक काट पूरे क्षेत्र की बात नहीं कहती, इसलिए भूगोलवेत्ताओं ने ऐसे ग्राफ बनाए जो पूरे बेसिन के उच्चावच को एक वक्र में समेट देते हैं: प्रवणता वक्र, उच्चतादर्शी वक्र और तुंगता आवृत्ति ग्राफ। इनसे पता चलता है कि धरातल युवा है या वृद्ध, कहाँ पुराने समतल बचे हैं और ढाल कहाँ अचानक टूटता है। इस टॉपिक में हम परिच्छेदिका के प्रकार और बनाने की विधि, ढाल निकालने के सूत्र, वेंटवर्थ की विधि और तीनों वक्रों को बनाना तथा पढ़ना सीखेंगे। हर विधि के साथ एक छोटी गणना भी दी गई है। नक्शा और पेंसिल पास में हों तो यह टॉपिक सबसे आसान लगेगा।
## परिच्छेदिका और उसके प्रकार
| प्रकार | क्या दिखाती है |
| अनुदैर्ध्य | नदी के स्रोत से मुहाने तक का ढाल |
| अनुप्रस्थ | घाटी के आर-पार |
| क्रमबद्ध (सीरियल) | समानांतर रेखाओं पर अलग-अलग परिच्छेदिकाएँ |
| अध्यारोपित | सब एक ही चित्र में ऊपर-नीचे |
| प्रक्षेपित | केवल वे भाग जो आगे वाली से छिपते नहीं |
| संयुक्त (कंपोज़िट) | केवल सबसे ऊपर की क्षितिज रेखा |
विधि: रेखा AB खींचें, काग़ज़ की पट्टी पर हर समोच्च का निशान लें, आधार पर उतारें, ऊँचाई के अनुसार बिंदु रखें और मिला दें।
ऊर्ध्वाधर अतिशयोक्ति = ऊर्ध्वाधर मापक ÷ क्षैतिज मापक। क्षैतिज 1:50,000 और ऊर्ध्वाधर 1:10,000 हो तो अतिशयोक्ति 5 गुनी है।
## ढाल विश्लेषण
प्रवणता = ऊर्ध्वाधर अंतर (VI) ÷ क्षैतिज दूरी (HE)।
उदाहरण: VI = 100 मीटर, दूरी 2 किमी: 100 ÷ 2,000 = 1 में 20, या 5%, या लगभग 2.9°।
वेंटवर्थ की विधि (1930): नक्शे पर जाली डालकर समोच्च रेखाओं के कटाव गिनते हैं।
tan θ = (प्रति किमी औसत कटाव × समोच्च अंतराल मीटर में) ÷ 636.6।
उदाहरण: प्रति किमी 5 कटाव, अंतराल 20 मीटर: 100 ÷ 636.6 = 0.157; θ लगभग 9°।
अन्य विधियाँ: गाई-हरॉल्ड स्मिथ का सापेक्ष उच्चावच (1935) और रेज़ तथा हेनरी का औसत ढाल। ढाल का आकार: उत्तल, अवतल, सम और सीढ़ीदार। एल. सी. किंग ने ढाल के चार भाग बताए: शिखर, मुक्त पृष्ठ (कगार), मलबा ढाल और पेडिमेंट।
## उच्चतादर्शी (हिप्सोग्राफ़िक) वक्र
X-अक्ष पर संचयी क्षेत्रफल और Y-अक्ष पर ऊँचाई। किसी बिंदु से पढ़ते हैं कि इतनी ऊँचाई से ऊपर कितना क्षेत्र है।
| ऊँचाई (मीटर) | क्षेत्र % | ऊपर का संचयी % |
| 1,500 से अधिक | 10 | 10 |
| 1,000 से 1,500 | 30 | 40 |
| 500 से 1,000 | 40 | 80 |
| 500 से कम | 20 | 100 |
पूरी पृथ्वी के वक्र में दो समतल दिखते हैं: महाद्वीपीय मंच और गहरा सागर तल।
स्ट्रालर का प्रतिशत उच्चतादर्शी वक्र दोनों अक्ष 0 से 1 तक रखता है। वक्र के नीचे का भाग उच्चतामितीय समाकल है:
- 0.60 से अधिक: युवा, अभी बहुत भूमि कटनी बाक़ी।
- 0.35 से 0.60: प्रौढ़।
- 0.35 से कम: वृद्ध या मोनाडनॉक अवस्था।
सरल सूत्र: (औसत − न्यूनतम) ÷ (अधिकतम − न्यूनतम)।
## प्रवणता (क्लाइनोग्राफ़िक) वक्र
यह हर ऊँचाई पर औसत ढाल दिखाता है। दो समोच्च के बीच के क्षेत्र को वृत्तीय पट्टी मानकर कोण निकालते हैं और हर पट्टी को उसी कोण पर खींचते हैं। उच्चतादर्शी वक्र क्षेत्रफल बताता है, ढाल नहीं; प्रवणता वक्र में ढाल के टूटने की जगह साफ़ दिखती है। हैनसन-लोव और स्ट्रालर के नाम इससे जुड़े हैं।
## तुंगता आवृत्ति ग्राफ (अल्टीमेट्रिक)
नक्शे के वर्गों में सबसे ऊँचे बिंदु या स्थानिक ऊँचाइयाँ लेकर गिनते हैं कि किस ऊँचाई वर्ग में कितनी आईं। जहाँ शिखर बार-बार एक-सी ऊँचाई पर मिलें, वहाँ पुराने अपरदन समतल का संकेत है। यदि 100 बिंदुओं में 35 केवल 900 से 950 मीटर में हों, तो उस तल की जाँच करनी चाहिए।
## परीक्षा बिंदु
- संयुक्त परिच्छेदिका = दूर से दिखती क्षितिज रेखा।
- वेंटवर्थ का स्थिरांक मीटर-किमी में 636.6, फुट-मील में 3361।
## अभ्यास
प्रश्न 1. कितना क्षेत्र किस ऊँचाई पर है, यह कौन बताता है? उत्तर: उच्चतादर्शी वक्र।
प्रश्न 2. अधिकतम 1,000, न्यूनतम 200, औसत 440 मीटर; समाकल? उत्तर: 0.30, वृद्ध।`,
en:`## Introduction
A contour map is the ground seen from above; but a mountaineer, a road builder and a researcher of landforms have to see the same ground from the side. Only on cutting a cake through the middle is it known how many layers there are inside. A profile is a cut of this kind. But one cut does not speak for the whole area, and so geographers made graphs that gather the relief of a whole basin into one curve: the clinographic curve, the hypsographic curve and the altimetric frequency graph. They tell whether the surface is young or old, where old level surfaces are left and where the slope suddenly breaks. In this topic we shall learn the kinds of profiles and the way of making them, the formulas for slope, Wentworth’s method, and the making and reading of the three curves. A small reckoning is given with each method.
## The profile and its kinds
| Kind | What it shows |
| Longitudinal | The slope of a river from source to mouth |
| Transverse | Across the valley |
| Serial | Separate profiles on parallel lines |
| Superimposed | All one over another in one figure |
| Projected | Only those parts not hidden by the one in front |
| Composite | Only the topmost skyline |
Method: draw the line AB, mark each contour on a strip of paper, carry it to the base, place points by height and join them.
Vertical exaggeration = vertical scale ÷ horizontal scale. If the horizontal is 1:50,000 and the vertical 1:10,000 the exaggeration is 5 times.
## Slope analysis
Gradient = vertical interval (VI) ÷ horizontal equivalent (HE).
Example: VI = 100 metres, distance 2 km: 100 ÷ 2,000 = 1 in 20, or 5%, or about 2.9°.
Wentworth’s method (1930): a net is laid on the map and the crossings of contour lines are counted.
tan θ = (average crossings per km × contour interval in metres) ÷ 636.6.
Example: 5 crossings per km, interval 20 metres: 100 ÷ 636.6 = 0.157; θ is about 9°.
Other methods: Guy-Harold Smith’s relative relief (1935) and the average slope of Raisz and Henry. Forms of slope: convex, concave, uniform and stepped. L. C. King described four parts of a slope: crest, free face (scarp), debris slope and pediment.
## The hypsographic curve
Cumulative area is on the X-axis and height on the Y-axis. From a point it is read how much area is above such a height.
| Height (metres) | Area % | Cumulative % above |
| More than 1,500 | 10 | 10 |
| 1,000 to 1,500 | 30 | 40 |
| 500 to 1,000 | 40 | 80 |
| Less than 500 | 20 | 100 |
In the curve of the whole earth two levels are seen: the continental platform and the deep sea floor.
Strahler’s percentage hypsometric curve keeps both axes from 0 to 1. The part below the curve is the hypsometric integral:
- More than 0.60: young, much land yet to be cut.
- 0.35 to 0.60: mature.
- Less than 0.35: old or monadnock stage.
Simple formula: (mean − minimum) ÷ (maximum − minimum).
## The clinographic curve
This shows the average slope at each height. The area between two contours is taken as a circular belt, the angle is found and each belt is drawn at that angle. The hypsographic curve tells area and not slope; in the clinographic curve the place where the slope breaks is clearly seen. The names of Hanson-Lowe and Strahler are linked with it.
## The altimetric frequency graph
The highest points in the squares of a map, or spot heights, are taken and it is counted how many came in which class of height. Where summits are found again and again at one height there is a sign of an old erosion surface. If out of 100 points 35 are only within 900 to 950 metres, that level ought to be examined.
## Points for the examination
- Composite profile = the skyline seen from far.
- Wentworth’s constant is 636.6 in metres and km, and 3361 in feet and miles.
## Practice
Question 1. What tells how much area is at which height? Answer: The hypsographic curve.
Question 2. Maximum 1,000, minimum 200, mean 440 metres; what is the integral? Answer: 0.30, old.`}

]);
