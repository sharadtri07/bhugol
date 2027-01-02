# भूगोल अध्ययन | Geography Study

BA/MA भूगोल पाठ्यक्रम (श्रीदेव सुमन उत्तराखंड विश्वविद्यालय, NEP-2020) के नोट्स और अभ्यास प्रश्न — हिंदी और English में।

Created by **Dr. Sharad Tripathi**, Assistant Professor, Department of Geography, SDM PG College, Doiwala, Dehradun.

## यह क्या है

- नोट्स और क्विज़ स्टैटिक हैं: HTML + CSS + JavaScript।
- **पहली विज़िट पर पहचान (बिना पासवर्ड)**: केवल नाम और कॉलेज एक बार माँगे जाते हैं (ईमेल नहीं) (`js/login.js`, `css/login.css`)। सर्वर एक random id देता है जो ब्राउज़र के localStorage में रहता है, ताकि फ़ॉर्म दोबारा न आए। हर टैब-सत्र में एक विज़िट गिनी जाती है। इसके लिए `server/` का छोटा Node सर्वर और SQLite डेटाबेस चाहिए (`server/schema.sql`)। IP पता या डिवाइस की जानकारी नहीं रखी जाती।
- **रिस्पॉन्सिव**: मोबाइल, टैबलेट और डेस्कटॉप, तीनों पर ठीक दिखता है। डार्क मोड और प्रिंट के लिए भी स्टाइल है।

## फ़ोल्डर संरचना

```
index.html                 पेज का ढाँचा (header, main, footer)
css/style.css              सारी स्टाइलिंग + रिस्पॉन्सिव नियम
js/app.js                  ऐप का लॉजिक (रूटिंग, नोट्स, क्विज़)
js/maps.js                 भारत के सांकेतिक रेखा-मानचित्र बनाने वाला कोड
js/data/maps-rgi.js        भारत का प्रादेशिक भूगोल के 15 मानचित्र
js/data/maps-ind.js        BA सेम V भारत का भूगोल के 19 मानचित्र (ज़्यादातर ob_ind से; सिंचाई, जनसंख्या, नगरीकरण नए)
js/figs.js                 टॉपिक-वार चित्र (आरेख) बनाने वाला कोड
js/data/figs-pg-1/2/3.js   BA सेम I भौतिक भूगोल के चित्र (टॉपिक 1–28)
js/data/figs-geo.js        BA सेम I भू-आकृति विज्ञान के चित्र (साझा टॉपिक के चित्र pg से)
js/data/figs-agm.js        MA सेम I उच्च भू-आकृति विज्ञान के चित्र (शास्त्रीय मॉडल geo से)
js/data/figs-flu.js        MA सेम III नदी भू-आकृति विज्ञान के चित्र
js/data/content.js         शाखा-वार नोट्स और मूल प्रश्न
js/data/i18n.js            हिंदी/English UI टेक्स्ट
js/data/syllabus.js        BA/MA पाठ्यक्रम (पेपर, इकाइयाँ, सेमेस्टर)
js/data/net-syllabus/net.js  NET बटन: UGC NET भूगोल (कोड 80) का इकाई-वार पाठ्यक्रम, 10 इकाइयाँ
js/data/net-syllabus/net-u1-notes-1/2.js  NET इकाई 1 (भू-आकृति विज्ञान) के 8 टॉपिक के अध्ययन नोट्स (पेज #net-1)
js/data/net-syllabus/net-u1-mcq.js  NET इकाई 1 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न ("वस्तुनिष्ठ प्रश्न" बटन; सभी इकाइयों के ये ही प्रश्न "Important Question" पेज #net-important पर भी)
js/data/net-syllabus/net-u1-figs.js  NET इकाई 1 के चित्र और भारत का संकट-मानचित्र
js/data/net-syllabus/net-u2-notes-1/2.js  NET इकाई 2 (जलवायु विज्ञान) के 10 टॉपिक के अध्ययन नोट्स (पेज #net-2)
js/data/net-syllabus/net-u2-mcq.js  NET इकाई 2 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u2-figs.js  NET इकाई 2 के चित्र (चार नए, बाकी साइट के पुराने सेट से)
js/data/net-syllabus/net-u3-notes-1/2.js  NET इकाई 3 (समुद्र विज्ञान) के 7 टॉपिक के अध्ययन नोट्स (पेज #net-3)
js/data/net-syllabus/net-u3-mcq.js  NET इकाई 3 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u3-figs.js  NET इकाई 3 के चित्र
js/data/net-syllabus/net-u4-notes-1/2.js  NET इकाई 4 (पर्यावरण भूगोल) के 10 टॉपिक के अध्ययन नोट्स (पेज #net-4)
js/data/net-syllabus/net-u4-mcq.js  NET इकाई 4 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u4-figs.js  NET इकाई 4 के चित्र
js/data/net-syllabus/net-u5-notes-1/2/3.js  NET इकाई 5 (जनसंख्या एवं अधिवास भूगोल) के 22 टॉपिक के अध्ययन नोट्स (पेज #net-5)
js/data/net-syllabus/net-u5-figs.js  NET इकाई 5 के चित्र और आरेख के औज़ार (BHUGOL.FN)
js/data/net-syllabus/net-u5-mcq.js  NET इकाई 5 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u6-notes-1…4.js  NET इकाई 6 (आर्थिक क्रियाओं का भूगोल एवं प्रादेशिक विकास) के 31 टॉपिक के अध्ययन नोट्स (पेज #net-6)
js/data/net-syllabus/net-u6-figs.js  NET इकाई 6 के चित्र (net-u5-figs.js के बाद लोड हों)
js/data/net-syllabus/net-u6-mcq.js  NET इकाई 6 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u7-notes-1/2/3.js  NET इकाई 7 (सांस्कृतिक, सामाजिक एवं राजनीतिक भूगोल) के 25 टॉपिक के अध्ययन नोट्स (पेज #net-7)
js/data/net-syllabus/net-u7-figs.js  NET इकाई 7 के चित्र और भारत के मानचित्र (net-u5-figs.js के बाद लोड हों)
js/data/net-syllabus/net-u7-mcq.js  NET इकाई 7 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u8-notes-1.js  NET इकाई 8 (भौगोलिक चिंतन) के 8 टॉपिक के अध्ययन नोट्स (पेज #net-8)
js/data/net-syllabus/net-u8-figs.js  NET इकाई 8 के चित्र (net-u5-figs.js के बाद लोड हों)
js/data/net-syllabus/net-u8-mcq.js  NET इकाई 8 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u9-notes-1.js … net-u9-notes-3.js  NET इकाई 9 (भौगोलिक तकनीकें) के 21 टॉपिक के अध्ययन नोट्स (पेज #net-9)
js/data/net-syllabus/net-u9-figs.js  NET इकाई 9 के चित्र (net-u5-figs.js के बाद लोड हों)
js/data/net-syllabus/net-u9-mcq.js  NET इकाई 9 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/net-syllabus/net-u10-notes-1.js … net-u10-notes-3.js  NET इकाई 10 (भारत का भूगोल) के 24 टॉपिक के अध्ययन नोट्स (पेज #net-10)
js/data/net-syllabus/net-u10-figs.js  NET इकाई 10 के चित्र और मानचित्र (maps-ind.js और net-u5-figs.js के बाद लोड हों)
js/data/net-syllabus/net-u10-mcq.js  NET इकाई 10 के हर टॉपिक के 20 वस्तुनिष्ठ प्रश्न
js/data/references.js      संदर्भ: विद्वानों के मूल ग्रंथ (टॉपिक के नीचे अपने-आप) और हर पेपर की मानक पाठ्यपुस्तकें
js/data/topics.js          टॉपिक-वार नोट्स: भौतिक भूगोल, भू-आकृति विज्ञान, मानव भूगोल
js/data/topics-ukd.js      टॉपिक-वार नोट्स: उत्तराखंड की सामाजिक एवं सांस्कृतिक विविधता (18)
js/data/topics-tho.js      टॉपिक-वार नोट्स: भौगोलिक चिंतन का विकास (19)
js/data/topics-cli.js      टॉपिक-वार नोट्स: जलवायु विज्ञान (18)
js/data/topics-bio.js      टॉपिक-वार नोट्स: जैव भूगोल (18)
js/data/topics-wrg.js      टॉपिक-वार नोट्स: विश्व का प्रादेशिक भूगोल (17)
js/data/topics-eco.js      टॉपिक-वार नोट्स: आर्थिक भूगोल (22)
js/data/topics-tou.js      टॉपिक-वार नोट्स: पर्यटन भूगोल (17)
js/data/topics-rpd.js      टॉपिक-वार नोट्स: प्रादेशिक नियोजन एवं विकास (19)
js/data/topics-env.js      टॉपिक-वार नोट्स: पर्यावरण भूगोल (20)
js/data/topics-pal.js      टॉपिक-वार नोट्स: पुराभूगोल (15)
js/data/topics-nrm.js      टॉपिक-वार नोट्स: प्राकृतिक संसाधन प्रबंधन (14)
js/data/topics-rgi.js      टॉपिक-वार नोट्स: भारत का प्रादेशिक भूगोल (15)
js/data/topics-flu.js      टॉपिक-वार नोट्स: नदी भू-आकृति विज्ञान (12)
js/data/topics-pop.js      टॉपिक-वार नोट्स: जनसंख्या भूगोल (11)
js/data/topics-urbm.js     टॉपिक-वार नोट्स: नगरीय भूगोल, MA (16)
js/data/topics-sd-1…6.js   टॉपिक-वार नोट्स: सतत विकास, MA सेमेस्टर IV (17)
js/data/topics-dm-1…4.js   टॉपिक-वार नोट्स: आपदा प्रबंधन, MA सेमेस्टर IV (20)
js/data/extra-questions.js अतिरिक्त MCQ प्रश्न
js/data/more-questions-1…8.js और MCQ: हर प्रश्नपत्र 30 से 50 प्रश्न (हर पेपर में 20 नए)
js/data/old-syllabus/      2025-26 से पूर्व का पुराना सिलेबस (अलग टैब में दिखता है)
  ba-old.js                BA 5th और 6th सेमेस्टर ओल्ड सिलेबस (NEP 2022-25)
  topics-ob-ind.js         टॉपिक-वार नोट्स (ओल्ड BA): भारत का भूगोल (20)
  maps-ob-ind.js           मानचित्र (ओल्ड BA): भारत का भूगोल (20)
  topics-ob-eco.js         टॉपिक-वार नोट्स (ओल्ड BA): आर्थिक भूगोल (16)
  topics-ob-tho.js         टॉपिक-वार नोट्स (ओल्ड BA): भौगोलिक चिंतन का विकास (16)
  topics-ob-agr.js         टॉपिक-वार नोट्स (ओल्ड BA): कृषि भूगोल (16)
  topics-ob-rsg-1…5.js     टॉपिक-वार नोट्स (ओल्ड BA): सुदूर संवेदन एवं GIS के मूल तत्व (22)
  questions-ob-rsg.js      प्रश्न (ओल्ड BA): सुदूर संवेदन एवं GIS — 50 MCQ, 10 दीर्घ, 10 लघु टिप्पणी
assets/favicon.svg         ब्राउज़र टैब आइकन
.nojekyll                  GitHub Pages को फ़ाइलें बिना बदले परोसने के लिए
```

नए प्रश्न या नोट्स जोड़ने हों तो `js/data/` की फ़ाइलों में बदलाव करें; `app.js` को छूने की ज़रूरत नहीं।

## लोकल पर चलाना

Node.js 22.5 या नया चाहिए (कोई `npm install` नहीं)। इस फ़ोल्डर में:

```
node server/server.js
```

फिर ब्राउज़र में `http://127.0.0.1:8080` खोलें। डेटा `server/data/bhugol.db` में जाता है (git में नहीं जाता)।
विद्यार्थियों की सूची केवल एडमिन साइन-इन के बाद `admin.html` पर दिखती है; कोई और रास्ता (API) यह जानकारी नहीं देता।
इसी कंप्यूटर पर संक्षिप्त आँकड़े: `node server/stats.js`।

`index.html` को सीधे डबल-क्लिक करने पर नोट्स दिखेंगे, पर पहचान-फ़ॉर्म सर्वर के बिना सेव नहीं होगा।

## एडमिन (कौन और कितनी बार उपयोग कर रहा है)

कोड में कोई एडमिन यूज़रनेम या पासवर्ड नहीं है; हर एडमिन आप ख़ुद बनाते हैं।

**लोकल सर्वर पर:**

1. टर्मिनल में `node server/create-admin.js` चलाएँ, यूज़रनेम और पासवर्ड (कम से कम 12 अक्षर, अक्षर + अंक) दें। पासवर्ड टाइप करते समय दिखता नहीं है।
   केवल पासवर्ड का scrypt hash डेटाबेस में जाता है।
2. सर्वर चलाएँ और `http://127.0.0.1:8080/admin.html` खोलें।
3. पासवर्ड बदलना: वही कमांड, वही यूज़रनेम → "yes"। एडमिन हटाना: `node server/create-admin.js --remove <username>`

सुरक्षा: 15 मिनट में 10 गलत प्रयासों के बाद लॉगिन रुक जाता है; साइन-इन 8 घंटे चलता है (HttpOnly cookie, JavaScript से पढ़ी नहीं जा सकती)।

**Supabase (GitHub Pages) पर:** एडमिन Supabase का एक Auth user होता है — विधि `supabase/setup.sql` के "admin access" भाग में है
(Authentication → Users → Add user, फिर उसे `public.admins` में जोड़ें, और public sign-ups बंद करें)। उसके बाद `admin.html` पर ईमेल और पासवर्ड से साइन इन करें।

## Supabase से जोड़ना (GitHub Pages पर पहचान-फ़ॉर्म के लिए)

GitHub Pages पर कोई सर्वर नहीं चलता, इसलिए विद्यार्थियों की जानकारी Supabase (मुफ़्त PostgreSQL डेटाबेस) में जाती है।

1. https://supabase.com पर अपना खाता बनाएँ और **New project** बनाएँ (Region: Mumbai)। डेटाबेस पासवर्ड कहीं सुरक्षित लिख लें।
2. बाईं ओर **SQL Editor → New query** खोलें, `supabase/setup.sql` की पूरी सामग्री चिपकाएँ और **Run** दबाएँ।
3. **Project Settings → API** (या **API Keys**) से दो चीज़ें कॉपी करें:
   - **Project URL** (जैसे `https://abcdefghijklmnop.supabase.co`)
   - **anon public** या **publishable** key (यह सार्वजनिक रखने के लिए ही है)
4. `js/config.js` में `url` और `key` भरें। **service_role / secret key कभी न डालें।**
5. GitHub पर फ़ाइलें अपलोड करें (नीचे देखें)।
6. विद्यार्थियों की सूची: Supabase में **Table Editor → users**। आँकड़े: `supabase/setup.sql` के अंत में दी गई queries SQL Editor में चलाएँ।

सुरक्षा: वेबसाइट की key केवल दो काम कर सकती है — नया पंजीकरण और विज़िट गिनना। वह किसी की जानकारी पढ़, बदल या मिटा नहीं सकती। किसी विद्यार्थी के कहने पर उसका डेटा मिटाने की query भी उसी फ़ाइल में है।

## GitHub Pages पर मुफ़्त होस्टिंग

1. GitHub पर एक नया **public** repository बनाएँ (जैसे `bhugol`)।
2. इस फ़ोल्डर की सारी फ़ाइलें उसमें अपलोड करें (*Add file → Upload files*), या git से:
   ```
   git init
   git add .
   git commit -m "भूगोल अध्ययन: static site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/bhugol.git
   git push -u origin main
   ```
3. Repository में **Settings → Pages** खोलें। *Source* में **Deploy from a branch**, branch **main**, folder **/ (root)** चुनें और *Save* करें।
4. एक-दो मिनट बाद साइट यहाँ मिलेगी: `https://<your-username>.github.io/bhugol/`

## पेज लिंक (hash routes)

| लिंक | पेज |
|---|---|
| `#home` | होम / पाठ्यक्रम |
| `#paper-<id>` | किसी पेपर के नोट्स (जैसे `#paper-pg`) |
| `#quiz` | क्विज़ |
| `#net-pyq` | NET के प्रश्नपत्र 2009–2018 के सभी वस्तुनिष्ठ प्रश्न (`js/data/net-pyq/`, चित्र `assets/net-pyq/`) |
