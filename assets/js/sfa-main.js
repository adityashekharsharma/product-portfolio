/* =========================================================
   SFA TECHNOLOGIES — UNIFIED STANDALONE INTERACTIVE RUNTIME
   Zero external dependencies | Works over file:// & HTTP
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'saral_theme';
  var LANG_KEY = 'saral_lang';
  var SFA_SITE_UPDATED_ISO = '2026-12-29';
  var isProductsPage = document.body.hasAttribute('data-products-page');
  var prefersReducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  var SFA_I18N = {
    hi: {
      'Email:': 'ईमेल:',
      'Language': 'भाषा चुनें',
      'MENU': 'मेनू',
      'Home': 'होम',
      'About Us': 'हमारे बारे में',
      'About SFA': 'SFA परिचय',
      'Our Management': 'हमारी प्रबंधन टीम',
      'Core Team': 'हमारी मुख्य टीम',
      'Gallery': 'गैलरी',
      'Services': 'सेवाएं',
      'Services Overview': 'हमारी सेवाएँ',
      'System Integration': 'सिस्टम इंटीग्रेशन',
      'ERP Solutions': 'ERP समाधान',
      'Block Chain': 'ब्लॉकचेन',
      'Blockchain': 'ब्लॉकचेन',
      'Block Chain Solutions': 'ब्लॉकचेन समाधान',
      'Cloud Solutions': 'क्लाउड समाधान',
      'Web & Mobile': 'वेब और मोबाइल',
      'Web & Mobile Apps': 'वेब और मोबाइल ऐप्स',
      'Business Intelligence': 'बिज़नेस इंटेलिजेंस',
      'Business Intelligence & AI': 'बिज़नेस इंटेलिजेंस और AI',
      'Products': 'प्रोडक्ट्स',
      'Careers': 'करियर',
      'Contact Us': 'संपर्क करें',
      'Privacy Policy': 'गोपनीयता नीति',
      "Let's Talk": 'बात करें',
      'Company': 'कंपनी',
      'Product Suites': 'प्रोडक्ट सुइट्स',
      'School Management System': 'स्कूल प्रबंधन प्रणाली',
      'University Management (IUMS)': 'विश्वविद्यालय प्रबंधन (IUMS)',
      'Budget & Finance System': 'बजट और वित्त प्रणाली',
      'HR Bridge & Payroll': 'HR ब्रिज और पेरोल',
      'View All Products': 'सभी प्रोडक्ट देखें',
      'We Build Technologies That Reach': 'हम बनाते हैं ऐसी तकनीक जो पहुँचे',
      'Worldwide Scale': 'वैश्विक स्तर तक',
      'SFA Technologies delivers end-to-end IT solutions, custom enterprise software, and digital transformation—partnering with businesses and government organizations across India and globally.': 'SFA Technologies एंड-टू-एंड IT समाधान, कस्टम एंटरप्राइज़ सॉफ्टवेयर और डिजिटल ट्रांसफॉर्मेशन प्रदान करती है—भारत और विश्व स्तर पर व्यवसायों व सरकारी संगठनों के साथ साझेदारी करते हुए।',
      'Explore Our Products': 'हमारे प्रोडक्ट्स देखें',
      'Our Services': 'हमारी सेवाएं',
      'Projects Delivered': 'सफल प्रोजेक्ट्स',
      'Core Products': 'कोर प्रोडक्ट्स',
      'Level Certified': 'लेवल प्रमाणित',
      'SFA Corporate Office': 'SFA कॉर्पोरेट कार्यालय',
      'SFA Technologies Pvt. Ltd.': 'SFA टेक्नोलॉजीज़ प्राइवेट लिमिटेड',
      '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal · Madhya Pradesh, India': '28-सेक्टर A, कस्तूरबा नगर, चेतक ब्रिज, भोपाल · मध्य प्रदेश, भारत',
      '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal - 462023, India': '28-सेक्टर A, कस्तूरबा नगर, चेतक ब्रिज, भोपाल - 462023, भारत',
      'SFA Technologies Pvt. Ltd., 28-Sector A, Kasturba Nagar,': 'SFA टेक्नोलॉजीज़ प्राइवेट लिमिटेड, 28-सेक्टर A, कस्तूरबा नगर,',
      'Chetak Bridge, Bhopal - 462023, India': 'चेतक ब्रिज, भोपाल - 462023, भारत',
      'Sector Empowerment': 'सेक्टर सशक्तिकरण',
      'Information Technology sector growing in India with the vision of “Make in India”.': '“मेक इन इंडिया” के विज़न के साथ भारत में तेज़ी से बढ़ता सूचना प्रौद्योगिकी क्षेत्र।',
      'Force for Digital Nation': 'डिजिटल राष्ट्र की शक्ति',
      'Empowering technology force to build modern governance and institutional infrastructure.': 'आधुनिक ई-गवर्नेंस और संस्थागत बुनियादी ढांचे के निर्माण के लिए सशक्त तकनीकी शक्ति।',
      'Automation Champion': 'ऑटोमेशन चैंपियन',
      'Unique customer-oriented engineering culture delivering measurable enterprise outcomes.': 'ग्राहक-केंद्रित इंजीनियरिंग संस्कृति जो ठोस एंटरप्राइज़ परिणाम देती है।',
      'Who We Are & What We Build': 'हम कौन हैं और क्या बनाते हैं',
      'About SFA & Core Capabilities': 'SFA परिचय और मुख्य क्षमताएं',
      'Read Full Story': 'पूरी कहानी पढ़ें',
      'About SFA Technologies': 'SFA Technologies के बारे में',
      'SFA Vision': 'SFA विज़न',
      'Who We Are': 'हम कौन हैं',
      'Established in 2015, SFA Technologies is driven by a vision to deliver industry-focused solutions using modern technologies. We help businesses and public institutions embrace digital transformation through customized software solutions, consulting services, and professional training.': '2015 में स्थापित SFA Technologies का उद्देश्य आधुनिक तकनीकों की मदद से अलग-अलग उद्योगों की ज़रूरतों के अनुसार डिजिटल समाधान तैयार करना है। हम कस्टम सॉफ़्टवेयर, कंसल्टिंग और प्रोफेशनल ट्रेनिंग के माध्यम से व्यवसायों और सार्वजनिक संस्थानों को डिजिटल बदलाव अपनाने में मदद करते हैं।',
      'With an experienced team and an end-to-end delivery approach, we simplify everyday operations and develop reliable technology solutions that adapt to the evolving needs of our clients.': 'हमारी अनुभवी टीम शुरू से अंत तक हर चरण में साथ रहकर रोज़मर्रा के कामकाज को आसान बनाती है और ग्राहकों की बदलती ज़रूरतों के अनुसार भरोसेमंद टेक्नोलॉजी समाधान तैयार करती है।',
      'Explore Our Story': 'हमारी कहानी जानें',
      'Our Vision': 'हमारा विज़न',
      'We continuously strive for excellence in solution development and IT service delivery through process optimization, innovation, and continuous skill enhancement.': 'प्रक्रियाओं को बेहतर बनाने, नए विचारों को अपनाने और लगातार अपने कौशल को विकसित करने के माध्यम से सॉफ़्टवेयर डेवलपमेंट और IT सेवाओं में उत्कृष्टता हासिल करना हमारा निरंतर प्रयास है।',
      'To become a leading provider of e-governance, software, and IT solutions by simplifying customer operations through continuous technological advancements and creating sustainable value for our stakeholders.': 'ई-गवर्नेंस, सॉफ़्टवेयर और IT समाधानों के क्षेत्र में एक अग्रणी कंपनी बनना, जो नई तकनीकों को लगातार अपनाकर ग्राहकों के कामकाज को आसान बनाए और अपने सभी सहयोगियों के लिए लंबे समय तक मूल्य जोड़े।',
      'Core Capabilities': 'हमारी प्रमुख क्षमताएँ',
      'End-to-end project delivery through PPP (Public–Private Partnership), Turnkey, and BOOT (Build–Own–Operate–Transfer) models.': 'PPP (पब्लिक-प्राइवेट पार्टनरशिप), टर्नकी और BOOT (बिल्ड–ओन–ऑपरेट–ट्रांसफर) मॉडल के ज़रिए प्रोजेक्ट की शुरुआत से लेकर उसे लागू करने तक की पूरी प्रक्रिया।',
      'Enterprise Resource Planning (ERP)': 'एंटरप्राइज़ रिसोर्स प्लानिंग (ERP)',
      'Integrated software for Finance, HR, Payroll, Inventory, Projects, and Procurement.': 'फाइनेंस, HR, पेरोल, इन्वेंटरी, प्रोजेक्ट्स और खरीद प्रक्रियाओं को एक ही सिस्टम से मैनेज करने के लिए एकीकृत सॉफ़्टवेयर।',
      'Secure digital records, smart contracts, and reliable audit trails.': 'सुरक्षित डिजिटल रिकॉर्ड, स्मार्ट कॉन्ट्रैक्ट और ऑडिट ट्रेल्स।',
      'Managed cloud hosting, virtual desktops, and hybrid server infrastructure (SaaS, PaaS, IaaS).': 'मैनेज्ड क्लाउड होस्टिंग, वर्चुअल डेस्कटॉप और हाइब्रिड सर्वर इंफ्रास्ट्रक्चर (SaaS, PaaS, IaaS)।',
      'Web & Mobile Applications': 'वेब और मोबाइल एप्लिकेशन',
      'Custom web portals and Android and iOS applications built using technologies such as .NET, Java, React, and Flutter.': '.NET, Java, React और Flutter जैसी तकनीकों से तैयार कस्टम वेब पोर्टल और Android व iOS एप्लिकेशन।',
      'Real-time executive dashboards, AI-powered insights, and data reporting using tools such as Power BI and Tableau.': 'Power BI और Tableau जैसे टूल्स की मदद से रियल-टाइम डैशबोर्ड, AI आधारित इनसाइट्स और डेटा रिपोर्टिंग।',
      'See What We Do': 'हमारी कार्यप्रणाली',
      'How We': 'हम कैसे',
      'Every project follows a structured process—from understanding your requirements and designing the right solution to development, testing, and a successful launch.': 'हर प्रोजेक्ट एक तय प्रक्रिया के तहत आगे बढ़ता है। इसमें आपकी ज़रूरतों को समझने से लेकर सही समाधान तैयार करने, उसकी टेस्टिंग करने और सफलतापूर्वक लॉन्च करने तक हर चरण शामिल है।',
      'Go-Live': 'लाइव लॉन्च',
      '01 · Plan': '01 · योजना',
      'Requirements & Workflow Analysis': 'ज़रूरतों और कामकाज को समझना',
      'Understanding your business goals, everyday operations, and areas for improvement.': 'आपके व्यावसायिक लक्ष्यों, रोज़मर्रा के कामकाज और उन क्षेत्रों को समझना जहाँ सुधार की ज़रूरत है।',
      '02 · Design': '02 · डिज़ाइन',
      'UI/UX & System Architecture': 'UI/UX और सिस्टम आर्किटेक्चर',
      'Creating user-friendly interfaces, interactive prototypes, and scalable system architectures.': 'आसान और उपयोगी इंटरफ़ेस डिज़ाइन, इंटरैक्टिव प्रोटोटाइप और भविष्य की ज़रूरतों के अनुसार सिस्टम की योजना बनाना।',
      '03 · Build': '03 · निर्माण',
      'Custom Software Development': 'कस्टम सॉफ़्टवेयर डेवलपमेंट',
      'Secure coding, third-party API integration, and thorough quality testing.': 'सुरक्षित कोडिंग, थर्ड-पार्टी API को जोड़ना और सॉफ़्टवेयर की गुणवत्ता सुनिश्चित करने के लिए पूरी तरह से टेस्टिंग करना।',
      '04 · Launch': '04 · लॉन्च',
      'Deployment, Cloud & Support': 'डिप्लॉयमेंट, क्लाउड और सपोर्ट',
      'Smooth deployment, cloud hosting setup, staff training, and ongoing technical support.': 'सॉफ़्टवेयर को लाइव करना, क्लाउड होस्टिंग सेटअप करना, कर्मचारियों को ट्रेनिंग देना और लगातार तकनीकी सहायता उपलब्ध कराना।',
      'Our Solutions · Our Strength': 'हमारे समाधान · हमारी ताकत',
      'Digital Solutions Across Key Sectors': 'विभिन्न क्षेत्रों के लिए डिजिटल समाधान',
      'Built for universities, public institutions, and enterprise operations, our solutions support scalability, transparency, and efficient day-to-day management.': 'हमारे समाधान विश्वविद्यालयों, सार्वजनिक संस्थानों और बड़े संगठनों की ज़रूरतों को ध्यान में रखकर बनाए गए हैं। ये रोज़मर्रा के कामकाज को बेहतर बनाने, पारदर्शिता बनाए रखने और काम को बढ़ती ज़रूरतों के अनुसार संभालने में मदद करते हैं।',
      'View All': 'सभी देखें',
      'Industries & Enterprise Platforms': 'उद्योग और एंटरप्राइज़ प्लेटफ़ॉर्म',
      'Solutions Across Sectors': 'विभिन्न क्षेत्रों में हमारे समाधान',
      'Technology & Innovation Stack': 'टेक्नोलॉजी और इनोवेशन स्टैक',
      'Technology Ecosystem': 'टेक्नोलॉजी इकोसिस्टम',
      'The Technologies We Use in Our Software': 'हमारे सॉफ़्टवेयर में इस्तेमाल होने वाली तकनीकें',
      'We use modern technologies like AI, Cloud, Blockchain, Analytics, and Web & Mobile Frameworks to build software that is reliable, secure, high-performing, and easy to integrate.': 'हम AI, क्लाउड, ब्लॉकचेन, एनालिटिक्स और वेब व मोबाइल फ्रेमवर्क जैसी आधुनिक तकनीकों का इस्तेमाल करते हैं, ताकि ऐसा सॉफ़्टवेयर बना सकें जो भरोसेमंद, सुरक्षित, बेहतर प्रदर्शन करने वाला और दूसरे सिस्टम के साथ आसानी से जुड़ सके।',
      'All (24)': 'सभी (24)',
      'Technologies We Master': 'हमारी तकनीकी विशेषज्ञता',
      'Why Choose Us': 'हमें क्यों चुनें',
      'Why You Should Choose SFA Technologies': 'आपको SFA Technologies क्यों चुननी चाहिए',
      'Get In Touch': 'संपर्क करें',
      "Let's talk about your project": 'आइए आपके प्रोजेक्ट पर बात करें',
      "Let's talk about": 'आइए बात करें',
      'your project': 'आपके प्रोजेक्ट पर',
      'Tell us about your requirements across ERP, System Integration, Cloud, Blockchain or Enterprise Products.': 'ERP, सिस्टम इंटीग्रेशन, क्लाउड, ब्लॉकचेन या एंटरप्राइज़ प्रोडक्ट्स से जुड़ी अपनी आवश्यकताएं साझा करें।',
      'We’ve been waiting for you !': 'हमें आपका इंतज़ार था!',
      'Full Name': 'पूरा नाम',
      'Full Name *': 'पूरा नाम *',
      'Work Email *': 'कार्य ईमेल *',
      'Mobile Number': 'मोबाइल नंबर',
      'Mobile Number *': 'मोबाइल नंबर *',
      'Company / Organization *': 'कंपनी / संगठन *',
      'Service / Product Interest': 'सेवा / प्रोडक्ट चुनें',
      'Project Details *': 'प्रोजेक्ट विवरण *',
      'Submit Inquiry': 'पूछताछ भेजें',
      'Thank you! Your inquiry has been received. Our team will connect with you shortly.': 'धन्यवाद! आपकी पूछताछ प्राप्त हो गई है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
      'Phone': 'फ़ोन',
      'Email': 'ईमेल',
      'Corporate Office': 'कॉर्पोरेट कार्यालय',
      'Explore Our Services': 'हमारी सेवाएं देखें',
      'How SFA Technologies Pvt. Ltd. handles, safeguards, and respects your information.': 'SFA Technologies Pvt. Ltd. आपकी व्यक्तिगत जानकारी का उपयोग कैसे करती है, उसे कैसे सुरक्षित रखती है और उसकी गोपनीयता का सम्मान कैसे करती है।',
      'Privacy Notice Overview': 'गोपनीयता सूचना – एक नज़र में',
      'This privacy notice from SFA Technologies Pvt. Ltd. (SFA) explains how and why we collect, store, use, and share your information when you use our services—such as when you:': 'SFA Technologies Pvt. Ltd. (जिसे आगे SFA कहा गया है) की यह गोपनीयता सूचना बताती है कि जब आप हमारी सेवाओं का इस्तेमाल करते हैं, तो हम आपकी जानकारी क्यों और कैसे इकट्ठा करते हैं, उसे सुरक्षित रखते हैं, इस्तेमाल करते हैं और साझा करते हैं — उदाहरण के लिए, जब आप:',
      'Visit our websites at https://sfatechnologies.com or https://sfatechgroup.com, or any linked SFA portal.': 'हमारी वेबसाइट https://sfatechnologies.com या https://sfatechgroup.com पर जाते हैं, या इससे जुड़े किसी भी SFA पोर्टल का इस्तेमाल करते हैं।',
      'Connect with us for project inquiries, product demos, job applications, sales, marketing, or events.': 'किसी प्रोजेक्ट के बारे में जानकारी लेने, प्रोडक्ट डेमो देखने, नौकरी के लिए आवेदन करने, बिक्री, मार्केटिंग या किसी इवेंट के लिए हमसे संपर्क करते हैं।',
      'Reading this notice helps you understand your privacy rights and choices. If you do not agree with our policies and practices, please do not use our services.': 'इस गोपनीयता सूचना को पढ़ने से आपको अपने डेटा से जुड़े अधिकारों और उपलब्ध विकल्पों को समझने में मदद मिलेगी। अगर आप हमारी नीतियों और काम करने के तरीकों से सहमत नहीं हैं, तो कृपया हमारी सेवाओं का इस्तेमाल न करें।',
      'Questions or concerns? Please contact us at': 'कोई सवाल है या कोई चिंता है? हमसे इस ईमेल पर संपर्क करें:',
      'Summary of Key Points': 'मुख्य बातें',
      'How We Protect & Process Information': 'हम आपकी जानकारी को कैसे सुरक्षित रखते हैं और उसका इस्तेमाल कैसे करते हैं',
      'What personal information do we process?': 'हम आपकी कौन-सी जानकारी लेते हैं?',
      'When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use—primarily personal details you voluntarily disclose through contact or career inquiry forms.': 'जब आप हमारी वेबसाइट देखते हैं या संपर्क और करियर फॉर्म भरते हैं, तो हम केवल वही सामान्य जानकारी लेते हैं जो आप अपनी मर्ज़ी से हमसे साझा करते हैं।',
      'Do we process any sensitive personal information?': 'क्या हम कोई संवेदनशील निजी जानकारी लेते हैं?',
      'We do not process sensitive personal information.': 'नहीं, हम कोई भी संवेदनशील निजी जानकारी नहीं लेते।',
      'Do we receive any information from third parties?': 'क्या हम किसी तीसरे व्यक्ति या कंपनी से आपकी जानकारी लेते हैं?',
      'We do not receive any information from third parties.': 'नहीं, हम किसी तीसरे पक्ष से आपकी कोई जानकारी नहीं लेते।',
      'How do we process your information?': 'हम आपकी जानकारी का उपयोग किस काम के लिए करते हैं?',
      'We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We may also process your information for other purposes with your consent, and only when we have a valid legal reason to do so.': 'हम आपकी जानकारी का उपयोग अपनी सेवाएं देने और बेहतर बनाने, आपसे बात करने, सुरक्षा और धोखाधड़ी रोकने, और कानून का पालन करने के लिए करते हैं। किसी अन्य काम के लिए आपकी सहमति होने पर ही जानकारी उपयोग की जाती है।',
      'In what situations do we share your personal information, and with whom?': 'हम आपकी व्यक्तिगत जानकारी कब और किनके साथ साझा करते हैं?',
      'We share your personal information only when necessary to provide our services or meet legal and regulatory requirements. When needed, we share it only with trusted and authorized third parties.': 'हम आपकी व्यक्तिगत जानकारी केवल तभी साझा करते हैं, जब हमारी सेवाएँ देने या कानूनी और सरकारी नियमों का पालन करने के लिए इसकी ज़रूरत हो। ऐसी स्थिति में भी, जानकारी केवल भरोसेमंद और अधिकृत संस्थाओं के साथ ही साझा की जाती है।',
      'How do we keep your information safe?': 'हम आपकी जानकारी को सुरक्षित कैसे रखते हैं?',
      'We have organizational and technical processes and procedures in place (guided by ISO 27001:2013 practices) to protect your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or unauthorized third parties will not be able to defeat security and improperly access your information.': 'हमने आपकी जानकारी सुरक्षित रखने के लिए ISO 27001:2013 के अनुसार मज़बूत सुरक्षा इंतज़ाम किए हैं। लेकिन इंटरनेट पर कोई भी सिस्टम 100% सुरक्षित होने का दावा नहीं कर सकता, इसलिए हम यह पक्की गारंटी नहीं दे सकते कि कोई हैकर या बाहरी व्यक्ति कभी सुरक्षा नहीं तोड़ पाएगा।',
      'What are your rights?': 'आपके अधिकार क्या हैं?',
      'Depending on where you are located geographically, applicable privacy law may mean you have certain rights regarding your personal information, including the right to review, update, or request deletion of stored contact details.': 'आपके क्षेत्र के कानून के अनुसार, आपको हमारे पास सेव अपनी जानकारी देखने, उसमें सुधार करने या उसे हटवाने का अनुरोध करने का अधिकार मिलता है।',
      'How do you exercise your rights?': 'आप अपने अधिकारों का उपयोग कैसे कर सकते हैं?',
      'The easiest way to exercise your rights is by submitting a data subject access request or by contacting us directly at info@sfatechgroup.com or 0755-4279933. We will consider and act upon any request in accordance with applicable data protection laws.': 'इसका सबसे आसान तरीका है कि आप हमें सीधे info@sfatechgroup.com पर ईमेल करें या 0755-4279933 पर कॉल करें। लागू डेटा सुरक्षा नियमों के अनुसार हम आपके हर अनुरोध पर कार्रवाई करेंगे।',
      'We Don’t Just Talk Technology. We Prove It With Results.': 'हम केवल टेक्नोलॉजी की बातें नहीं करते। हम नतीजों से इसे साबित करते हैं।',
      'Behind every delivery is our team of engineers, architects, and consultants—meeting ISO 9001:2008, ISO 27001:2013, and CMMI Level 3 standards to solve complex IT challenges across India and globally.': 'हर सफल प्रोजेक्ट के पीछे हमारे इंजीनियरों, आर्किटेक्ट्स और कंसल्टेंट्स की अनुभवी टीम है—जो भारत और विश्व स्तर पर जटिल IT चुनौतियों को हल करने के लिए ISO 9001:2008, ISO 27001:2013 और CMMI लेवल 3 मानकों का पालन करती है।',
      'Our Mission -': 'हमारा मिशन -',
      'To deliver practical, cost-effective digital solutions that accelerate your organization’s growth—powered by our experienced software engineers, proven products, and industry-standard platforms.': 'व्यावहारिक और किफ़ायती डिजिटल समाधान तैयार करना जो आपके संगठन की प्रगति को तेज़ करें—हमारे अनुभवी सॉफ़्टवेयर इंजीनियरों, भरोसेमंद प्रोडक्ट्स और आधुनिक प्लेटफ़ॉर्म के माध्यम से।',
      'As a trusted IT partner to leading enterprises and government institutions, we build technology that simplifies operations and drives inclusive digital progress.': 'प्रमुख उद्योगों और सार्वजनिक संस्थानों के भरोसेमंद IT पार्टनर के रूप में, हम ऐसी तकनीक बनाते हैं जो रोज़मर्रा के कामकाज को आसान बनाती है और सभी के लिए डिजिटल प्रगति को बढ़ावा देती है।',
      'We create practical value by combining ready-to-deploy software platforms with tailored engineering—helping organizations modernize legacy workflows, lower long-term IT costs, and achieve measurable results without unnecessary complexity.': 'हम तैयार सॉफ़्टवेयर प्लेटफ़ॉर्म और कस्टम इंजीनियरिंग के सही मेल से व्यावहारिक परिणाम देते हैं—ताकि संगठन पुराने कामकाज को आधुनिक बना सकें, लंबे समय की IT लागत कम कर सकें और बिना किसी जटिलता के ठोस नतीजे प्राप्त कर सकें।',
      'From day one, our dedicated account teams stay closely involved well beyond go-live—guiding staff onboarding, gathering real user feedback, rolling out regular enhancements, and supporting your organization’s long-term digital growth.': 'पहले दिन से ही हमारी समर्पित टीम लाइव लॉन्च के बाद भी आपके साथ जुड़ी रहती है—स्टाफ ट्रेनिंग में मदद करते हुए, उपयोगकर्ताओं से फीडबैक लेकर नियमित सुधार करती है और आपके संगठन के दीर्घकालिक डिजिटल विकास में सहयोग देती है।',
      'Our Journey': 'हमारी यात्रा',
      'Founded in Bhopal': 'भोपाल में स्थापना',
      'Established SFA Technologies Pvt. Ltd. to build custom web portals, enterprise software, and IT consulting services.': 'कस्टम वेब पोर्टल, एंटरप्राइज़ सॉफ़्टवेयर और IT कंसल्टिंग सेवाएं देने के उद्देश्य से SFA टेक्नोलॉजीज़ प्राइवेट लिमिटेड की स्थापना हुई।',
      'ISO Quality & Security Standards': 'ISO गुणवत्ता और सुरक्षा मानक',
      'Adopted ISO 9001:2008 quality management and ISO 27001:2013 data security practices across every software project.': 'हर सॉफ़्टवेयर प्रोजेक्ट में ISO 9001:2008 गुणवत्ता प्रबंधन और ISO 27001:2013 डेटा सुरक्षा मानकों को अपनाया गया।',
      'Custom ERPs Across Industries': 'विभिन्न उद्योगों में कस्टम ERP समाधान',
      'Expanded custom ERP and system integration projects across universities, agriculture, forestry, cooperative dairy, and finance.': 'विश्वविद्यालयों, कृषि, वानिकी, सहकारी डेयरी और वित्त क्षेत्रों में कस्टम ERP व सिस्टम इंटीग्रेशन प्रोजेक्ट्स का विस्तार किया।',
      'CMMI Level 3 & STQC Certified': 'CMMI लेवल 3 और STQC प्रमाणित',
      'Earned CMMI Level 3 appraisal for disciplined software delivery and STQC (Standardisation Testing and Quality Certification) for our Legal Case Monitoring System.': 'अनुशासित सॉफ़्टवेयर डिलीवरी के लिए CMMI लेवल 3 मान्यता और लीगल केस मॉनिटरिंग सिस्टम के लिए STQC (मानकीकरण परीक्षण एवं गुणवत्ता प्रमाणन) प्राप्त किया।',
      'AI Innovation & Expanded Office': 'AI नवाचार और विस्तारित कार्यालय',
      'Launched 4 core software products, hosted internal AI Hackathons, sponsored WordCamp Bhopal, and opened our new office wing.': '4 प्रमुख सॉफ़्टवेयर प्रोडक्ट लॉन्च किए, आंतरिक AI हैकाथॉन आयोजित किए, WordCamp भोपाल को प्रायोजित किया और नया ऑफिस विंग शुरू किया।',
      'Life & Infrastructure at SFA': 'SFA में कार्य संस्कृति और सुविधाएं',
      'Inside SFA Technologies': 'SFA Technologies की एक झलक',
      'View Full Gallery': 'पूरी गैलरी देखें',
      'Partner With SFA': 'SFA के साथ जुड़ें',
      'Enterprises · Universities · Cooperatives · Public Sector': 'एंटरप्राइज़ · विश्वविद्यालय · सहकारी संस्थाएं · सार्वजनिक क्षेत्र',
      'Start a Conversation': 'बातचीत शुरू करें',
      'Explore Product Suites': 'प्रोडक्ट सुइट्स देखें',
      'Technology should simplify work, not complicate it. Since 2015, our focus has been building reliable, easy-to-adopt software that organizations and their teams trust every single day.': 'तकनीक का काम चीज़ों को आसान बनाना है, उन्हें जटिल बनाना नहीं। 2015 से हमारा ध्यान भरोसेमंद और आसानी से अपनाए जाने वाले सॉफ़्टवेयर बनाने पर रहा है, जिन पर संगठन और उनकी टीमें हर दिन भरोसा करती हैं।',
      'Directors’ Desk': 'निदेशक मंडल की ओर से',
      'SFA Technologies Pvt. Ltd. · Since 2015': 'SFA टेक्नोलॉजीज़ प्राइवेट लिमिटेड · 2015 से',
      'ISO 9001:2008 & ISO 27001:2013 Certified · Est. 2015': 'ISO 9001:2008 व ISO 27001:2013 प्रमाणित · स्थापित 2015',
      'School Software': 'स्कूल सॉफ़्टवेयर',
      'School Education Management': 'स्कूल शिक्षा प्रबंधन',
      'Finance & Accounting': 'वित्त और लेखा',
      'Finance Management System': 'वित्त प्रबंधन प्रणाली',
      'Higher Education ERP': 'उच्च शिक्षा ERP',
      'Workforce & Payroll': 'कार्यबल और पेरोल',
      'HRMS & Payroll Solutions': 'HRMS और पेरोल समाधान',
      'Environment & Forestry': 'पर्यावरण और वानिकी',
      'Forest ERP': 'वन प्रबंधन ERP',
      'Dairy & Cooperatives': 'डेयरी और सहकारिता',
      'Cooperative Dairy ERP': 'सहकारी डेयरी ERP',
      'Horticulture & Nursery': 'बागवानी और नर्सरी',
      'e-Nursery Management': 'ई-नर्सरी प्रबंधन',
      'Seed Supply & Tracking': 'बीज आपूर्ति और ट्रैकिंग',
      'Seedtrace Management': 'सीडट्रेस प्रबंधन',
      'Agriculture & Farming': 'कृषि और खेती',
      'Agriculture ERP': 'कृषि ERP',
      'Assets & Infrastructure': 'संपत्ति और बुनियादी ढांचा',
      'Asset Management System': 'संपत्ति प्रबंधन प्रणाली',
      'Safety & Compliance': 'सुरक्षा और अनुपालन',
      'e-Work Permit System': 'ई-वर्क परमिट सिस्टम',
      'Sports & Tournaments': 'खेल और टूर्नामेंट',
      'Sports Management System': 'खेल प्रबंधन प्रणाली',
      'Legal & Case Tracking': 'कानूनी और केस ट्रैकिंग',
      'Legal Cases Monitoring': 'कानूनी केस मॉनिटरिंग',
      'Banking & Operations': 'बैंकिंग और संचालन',
      'Bankers Management System': 'बैंकर्स प्रबंधन प्रणाली',
      'AI & ML': 'AI और ML',
      'Cloud': 'क्लाउड',
      'Connect with our engineering & advisory team.': 'हमारी इंजीनियरिंग और सलाहकार टीम से जुड़ें।',
      'Have an institutional tender (RFP — Request for Proposal), ERP rollout, System Integration project, or product demo request? Reach out directly.': 'क्या आपके पास किसी संस्थागत टेंडर (RFP), ERP लागू करने, सिस्टम इंटीग्रेशन प्रोजेक्ट या प्रोडक्ट डेमो की ज़रूरत है? हमसे सीधे संपर्क करें।',
      'Have a project or demo in mind? Share your requirements below and our team will connect with you.': 'क्या आपके पास कोई प्रोजेक्ट या डेमो का विचार है? नीचे अपनी ज़रूरतें साझा करें, हमारी टीम आपसे संपर्क करेगी।',
      'Address': 'पता',
      'Leadership & Visionary Promoters': 'नेतृत्व और संस्थापक मंडल',
      'Decades of combined e-Governance, global corporate delivery, and operational leadership guiding SFA Technologies.': 'दशकों का ई-गवर्नेंस, वैश्विक कॉर्पोरेट डिलीवरी और संचालन अनुभव जो SFA Technologies को दिशा देता है।',
      'Founder Director & CEO': 'संस्थापक निदेशक और CEO',
      'Himanshu Trivedi': 'हिमांशु त्रिवेदी',
      'Himanshu Trivedi is the Founder Director & CEO and one of the core promoters of SFA Technologies. Holding Masters and PhD degrees in Computer Science, he brings over 25 years of experience in e-Governance—spearheading transformative IT deployments across dairy cooperatives, education boards, forestry, agriculture, and state government departments.': 'हिमांशु त्रिवेदी SFA Technologies के संस्थापक निदेशक व CEO और प्रमुख प्रवर्तकों में से हैं। कंप्यूटर साइंस में मास्टर्स और PhD डिग्री के साथ, उनके पास ई-गवर्नेंस में 25+ वर्षों का अनुभव है—डेयरी सहकारी समितियों, शिक्षा बोर्ड, वानिकी, कृषि और सरकारी विभागों में बड़े IT प्रोजेक्ट्स का नेतृत्व करते हुए।',
      'Experience & Highlights': 'अनुभव और मुख्य उपलब्धियां',
      'Founder & Director of SFA Technologies Pvt. Ltd.': 'SFA टेक्नोलॉजीज़ प्राइवेट लिमिटेड के संस्थापक एवं निदेशक',
      '25+ years experience leading large-scale e-Governance IT implementations': 'बड़े पैमाने के ई-गवर्नेंस IT प्रोजेक्ट्स के नेतृत्व में 25+ वर्षों का अनुभव',
      'Involved in 50+ mission-critical projects across Education, Forestry, Dairy, Healthcare & Agriculture': 'शिक्षा, वानिकी, डेयरी, स्वास्थ्य और कृषि क्षेत्रों में 50+ महत्वपूर्ण प्रोजेक्ट्स में योगदान',
      'Chief mentor driving quality delivery and operational administration': 'गुणवत्तापूर्ण डिलीवरी और संचालन प्रबंधन के प्रमुख मार्गदर्शक',
      'Director & Founder Member': 'निदेशक और संस्थापक सदस्य',
      'Richa Khanna': 'ऋचा खन्ना',
      'Richa Khanna is Director & Founder Member of SFA Technologies. Beginning her career at HCL Technologies, she brings deep expertise in solution re-engineering, global client delivery, and technology diversification across enterprise software and services.': 'ऋचा खन्ना SFA Technologies की निदेशक और संस्थापक सदस्य हैं। HCL Technologies से करियर की शुरुआत करने के बाद, उनके पास सॉल्यूशन री-इंजीनियरिंग, वैश्विक क्लाइंट डिलीवरी और एंटरप्राइज़ सॉफ़्टवेयर विस्तार का गहरा अनुभव है।',
      'Founder Member & Director with Masters in Project & Operations Management': 'प्रोजेक्ट एवं ऑपरेशंस मैनेजमेंट में मास्टर्स के साथ संस्थापक सदस्य एवं निदेशक',
      '15+ years leading domestic and international corporate enterprise engagements': 'घरेलू और अंतरराष्ट्रीय कॉर्पोरेट एंटरप्राइज़ प्रोजेक्ट्स के नेतृत्व में 15+ वर्षों का अनुभव',
      'Former engineering & solution re-engineering background with HCL Technologies': 'HCL Technologies के साथ इंजीनियरिंग और सॉल्यूशन री-इंजीनियरिंग का पूर्व अनुभव',
      'Champions emerging technology adoption and strategic diversification': 'नई तकनीकों को अपनाने और रणनीतिक विस्तार की प्रमुख सूत्रधार',
      'Core Technical & Delivery Leadership': 'मुख्य तकनीकी और डिलीवरी नेतृत्व',
      'Experienced technology architects, operations directors, and e-Governance delivery heads turning complex roadmaps into reliable software.': 'अनुभवी टेक्नोलॉजी आर्किटेक्ट्स, ऑपरेशंस डायरेक्टर्स और प्रोजेक्ट प्रमुख जो जटिल योजनाओं को भरोसेमंद सॉफ़्टवेयर में बदलते हैं।',
      'General Manager — Operations': 'महाप्रबंधक — ऑपरेशंस',
      'Mridula Sinha': 'मृदुला सिन्हा',
      'Mridula Sinha serves as General Manager (Operations) at SFA Technologies, bringing more than two decades of IT operational mastery—aligning project teams, client stakeholders, and SLA execution across enterprise engagements.': 'मृदुला सिन्हा SFA Technologies में जनरल मैनेजर (ऑपरेशंस) हैं। दो दशकों से अधिक के IT संचालन अनुभव के साथ वे प्रोजेक्ट टीमों, क्लाइंट्स और समयबद्ध डिलीवरी के बीच बेहतरीन तालमेल रखती हैं।',
      'General Manager (Operations) with Masters Degree in Management': 'मैनेजमेंट में मास्टर्स डिग्री के साथ जनरल मैनेजर (ऑपरेशंस)',
      '20+ years of comprehensive leadership across the IT services domain': 'IT सेवा क्षेत्र में 20+ वर्षों का व्यापक नेतृत्व अनुभव',
      'Specializes in client relationship management, team motivation, and precision delivery': 'क्लाइंट रिलेशनशिप, टीम मार्गदर्शन और सटीक डिलीवरी में विशेषज्ञता',
      'Chief Technology Officer (CTO)': 'मुख्य प्रौद्योगिकी अधिकारी (CTO)',
      'Dr. Utkarsh Seetha': 'डॉ. उत्कर्ष सीठा',
      'Dr. Utkarsh Seetha leads technical strategy and architecture as CTO at SFA Technologies. Having worked across global leaders including Microsoft, HCL, and Infosys, he architects secure, high-availability SI and ERP platforms.': 'डॉ. उत्कर्ष सीठा SFA Technologies में CTO के रूप में तकनीकी रणनीति और सिस्टम आर्किटेक्चर का नेतृत्व करते हैं। Microsoft, HCL और Infosys जैसी वैश्विक कंपनियों में काम करने के अनुभव के साथ वे सुरक्षित और भरोसेमंद SI व ERP प्लेटफ़ॉर्म तैयार करते हैं।',
      'PhD in Information Technology (2004) with 20+ years technical experience': 'सूचना प्रौद्योगिकी में PhD (2004) और 20+ वर्षों का तकनीकी अनुभव',
      'Prior enterprise architecture roles across Microsoft, HCL, and Infosys': 'Microsoft, HCL और Infosys में पूर्व एंटरप्राइज़ आर्किटेक्चर भूमिकाएं',
      'Proven specialist in large-scale e-Governance System Integration projects': 'बड़े पैमाने के ई-गवर्नेंस सिस्टम इंटीग्रेशन प्रोजेक्ट्स के विशेषज्ञ',
      'Head — Projects Department': 'प्रमुख — प्रोजेक्ट्स विभाग',
      'Sambhav Jain': 'संभव जैन',
      'Sambhav Jain heads project delivery at SFA Technologies. Combining B.Tech (IT) and MBA foundations, he has successfully stewarded 20+ e-Governance platforms from requirements discovery through statewide go-live.': 'संभव जैन SFA Technologies में प्रोजेक्ट डिलीवरी का नेतृत्व करते हैं। B.Tech (IT) और MBA योग्यता के साथ उन्होंने ज़रूरतों को समझने से लेकर लाइव लॉन्च तक 20+ ई-गवर्नेंस प्लेटफ़ॉर्म सफलतापूर्वक पूरे किए हैं।',
      'Head of Projects Department holding B.Tech (IT) and MBA degrees': 'B.Tech (IT) और MBA डिग्री के साथ प्रोजेक्ट्स विभाग के प्रमुख',
      'Delivered 20+ full-lifecycle e-Governance and institutional projects': '20+ संपूर्ण ई-गवर्नेंस और संस्थागत प्रोजेक्ट्स की सफल डिलीवरी',
      'Dedicated to on-time project milestones, customer satisfaction, and team mentorship': 'समय पर डिलीवरी, ग्राहक संतुष्टि और टीम मार्गदर्शन के प्रति समर्पित',
      'Grow your career the way you feel.': 'अपने करियर को अपनी पसंद के अनुसार आगे बढ़ाएं।',
      'Be a part of the SFA Family—work on impactful statewide digital platforms, enterprise ERP suites, and modern cloud/AI systems.': 'SFA परिवार का हिस्सा बनें—प्रभावशाली डिजिटल प्लेटफ़ॉर्म, एंटरप्राइज़ ERP और आधुनिक क्लाउड/AI सिस्टम पर काम करें।',
      'View Open Positions': 'खुली रिक्तियां देखें',
      'Open Positions': 'वर्तमान अवसर',
      'Current Hiring Openings': 'मौजूदा भर्ती अवसर',
      'Click any role below to inspect responsibilities and submit your application.': 'ज़िम्मेदारियां देखने और आवेदन करने के लिए नीचे किसी भी पद पर क्लिक करें।',
      'Senior .NET Core Developer': 'सीनियर .NET Core डेवलपर',
      '4+ Years Experience · Bhopal (On-Site)': '4+ वर्ष का अनुभव · भोपाल (ऑन-साइट)',
      '(03 Open Roles)': '(03 पद उपलब्ध)',
      'Lead architecture and backend engineering for high-volume e-Governance portals and enterprise ERP microservices built on .NET Core, C#, REST APIs, and SQL Server / PostgreSQL.': '.NET Core, C#, REST API और SQL Server / PostgreSQL पर आधारित बड़े ई-गवर्नेंस पोर्टल और एंटरप्राइज़ ERP के आर्किटेक्चर व बैकएंड इंजीनियरिंग का नेतृत्व करना।',
      'Apply for This Role': 'इस पद के लिए आवेदन करें',
      'Junior .NET Core Developer': 'जूनियर .NET Core डेवलपर',
      '1–3 Years Experience · Bhopal (On-Site)': '1–3 वर्ष का अनुभव · भोपाल (ऑन-साइट)',
      '(02 Open Roles)': '(02 पद उपलब्ध)',
      'Build clean, maintainable modules, database stored procedures, and API endpoints alongside senior architects across Education, Finance, and HRMS suites.': 'सीनियर आर्किटेक्ट्स के साथ शिक्षा, वित्त और HRMS सिस्टम के लिए साफ कोड वाले मॉड्यूल, डेटाबेस प्रोसीजर और API एंडपॉइंट तैयार करना।',
      'Senior Business Analyst': 'सीनियर बिज़नेस एनालिस्ट',
      '4+ Years Experience · Government / Enterprise Domain': '4+ वर्ष का अनुभव · पब्लिक सेक्टर / एंटरप्राइज़ डोमेन',
      'Lead SRS documentation, department requirement gathering, process re-engineering workshops, UAT coordination, and stakeholder sign-offs for enterprise projects.': 'एंटरप्राइज़ प्रोजेक्ट्स के लिए SRS दस्तावेज़, आवश्यकताओं का संकलन, वर्कफ़्लो सुधार, UAT समन्वय और स्टेकहोल्डर स्वीकृति का नेतृत्व करना।',
      'Web Designer': 'वेब डिज़ाइनर',
      '2+ Years Experience · UI/UX, HTML5, CSS3 & Modern Systems': '2+ वर्ष का अनुभव · UI/UX, HTML5, CSS3 और आधुनिक डिज़ाइन',
      '(01 Open Role)': '(01 पद उपलब्ध)',
      'Craft responsive, accessible dashboards, institutional portals, and intuitive workflows with modern HTML, CSS, Figma, and design-system discipline.': 'आधुनिक HTML, CSS, Figma और डिज़ाइन सिस्टम की मदद से रिस्पॉन्सिव डैशबोर्ड, संस्थागत पोर्टल और सहज यूज़र फ़्लो तैयार करना।',
      'QA / QC Engineer': 'QA / QC इंजीनियर',
      '2+ Years Experience · Manual + Automation Testing': '2+ वर्ष का अनुभव · मैनुअल + ऑटोमेशन टेस्टिंग',
      'Own functional verification, security regression checks, performance QA, and release sign-off across web applications and Android mobile suites.': 'वेब एप्लिकेशन और Android मोबाइल ऐप में फ़ंक्शनल टेस्टिंग, सुरक्षा जांच, परफॉर्मेंस टेस्टिंग और रिलीज़ क्वालिटी की ज़िम्मेदारी संभालना।',
      'Culture & Values': 'कार्य संस्कृति और मूल्य',
      'What lets us thrive together': 'जो हमें साथ आगे बढ़ने की शक्ति देता है',
      'Employee Friendly Work Culture': 'कर्मचारी-अनुकूल कार्य संस्कृति',
      'We foster trust, cooperation, safety, risk-taking support, accountability, and shared purpose across every engineering and project team.': 'हम हर इंजीनियरिंग और प्रोजेक्ट टीम में भरोसा, सहयोग, सुरक्षा, नए प्रयोगों का समर्थन, जवाबदेही और साझा उद्देश्य को बढ़ावा देते हैं।',
      'Transparency': 'पारदर्शिता',
      'Open, honest communication between engineers, managers, and leadership—sharing clear expectations, feedback, and wins together.': 'इंजीनियरों, मैनेजरों और नेतृत्व के बीच खुला व ईमानदार संवाद—जहां उम्मीदें, फीडबैक और सफलताएं साथ साझा की जाती हैं।',
      'Continuous Support': 'निरंतर सहयोग',
      'We empower every team member with structured training, constructive feedback, and collaborative problem-solving on challenging missions.': 'हम हर टीम सदस्य को व्यवस्थित ट्रेनिंग, रचनात्मक फीडबैक और चुनौतीपूर्ण कामों में मिलकर समाधान निकालने का सहयोग देते हैं।',
      'Skill & Leadership Growth': 'कौशल और नेतृत्व विकास',
      'We encourage continuous growth in communication, problem-solving, ownership, integrity, time management, and technical mastery.': 'हम संवाद कौशल, समस्या समाधान, ज़िम्मेदारी, ईमानदारी, समय प्रबंधन और तकनीकी दक्षता में लगातार विकास को प्रोत्साहित करते हैं।',
      'Apply at SFA Technologies': 'SFA Technologies में आवेदन करें',
      'Role': 'पद',
      'Email *': 'ईमेल *',
      'Resume / LinkedIn / Portfolio Link': 'रिज़्यूमे / LinkedIn / पोर्टफ़ोलियो लिंक',
      'Application submitted! Our HR team will reach out soon.': 'आवेदन जमा हो गया है! हमारी HR टीम जल्द आपसे संपर्क करेगी।',
      'Submit Application': 'आवेदन भेजें',
      'Events & Happenings': 'कार्यक्रम और झलकियां',
      'Celebrating milestones, annual awards, cultural festivities, and everyday engineering culture inside SFA Technologies Pvt. Ltd.': 'SFA Technologies में वार्षिक पुरस्कार, सांस्कृतिक उत्सव, उपलब्धियां और रोज़मर्रा की टीम संस्कृति की झलक।',
      'Join Our Team': 'हमारी टीम से जुड़ें',
      'Life at SFA Bhopal': 'SFA भोपाल में जीवन',
      'Moments, Milestones & Celebrations': 'यादगार पल, उपलब्धियां और उत्सव',
      'All (27)': 'सभी (27)',
      'Office': 'ऑफिस',
      'Team': 'टीम',
      'Celebrations': 'उत्सव',
      'Awards': 'पुरस्कार',
      'Annual Award @ 2023': 'वार्षिक पुरस्कार समारोह @ 2023',
      'Annual Award Ceremony @ SFA Technologies': 'वार्षिक पुरस्कार समारोह @ SFA Technologies',
      'Diwali 2023 Celebration @ SFA Technologies': 'दिवाली 2023 उत्सव @ SFA Technologies',
      'Diwali Festival Lights @ SFA Technologies': 'दिवाली रोशनी उत्सव @ SFA Technologies',
      'HOLI 2023 Celebration @ SFA Technologies': 'होली 2023 उत्सव @ SFA Technologies',
      'Diwali Team Gathering @ SFA Technologies': 'दिवाली टीम मिलन @ SFA Technologies',
      'Diwali Cultural Evening @ SFA Technologies': 'दिवाली सांस्कृतिक संध्या @ SFA Technologies',
      'Chandrayaan-3 Moon Landing Celebration @ SFA Technologies': 'चंद्रयान-3 सफलता उत्सव @ SFA Technologies',
      'Independence Day (15th Aug) @ SFA Technologies': 'स्वतंत्रता दिवस (15 अगस्त) @ SFA Technologies',
      'Leadership & Engineering Team @ SFA Technologies': 'लीडरशिप और इंजीनियरिंग टीम @ SFA Technologies',
      'SFA Delivery Squad @ SFA Bhopal': 'SFA डिलीवरी टीम @ भोपाल',
      'Strategy & Operations Collaboration @ SFA Technologies': 'रणनीति और संचालन सहयोग @ SFA Technologies',
      'Departmental Engineering Floor @ SFA Technologies': 'विभागीय इंजीनियरिंग फ्लोर @ SFA Technologies',
      'Project Presentation & Review Hall @ SFA Technologies': 'प्रोजेक्ट प्रस्तुति एवं समीक्षा कक्ष @ SFA Technologies',
      'SFA Corporate Building — Kasturba Nagar, Bhopal': 'SFA कॉर्पोरेट भवन — कस्तूरबा नगर, भोपाल',
      'Engineering & Product Floor @ SFA Technologies': 'इंजीनियरिंग और प्रोडक्ट फ्लोर @ SFA Technologies',
      'Team Celebration & All-Hands Gathering @ SFA Technologies': 'टीम उत्सव और सामूहिक बैठक @ SFA Technologies',
      'New Office Wing Inauguration @ SFA Technologies': 'नए ऑफिस विंग का उद्घाटन @ SFA Technologies',
      'Leadership Address in Modern Office Wing @ SFA Technologies': 'नए ऑफिस विंग में नेतृत्व संबोधन @ SFA Technologies',
      'Management & Engineering Leads @ SFA Technologies': 'प्रबंधन और इंजीनियरिंग प्रमुख @ SFA Technologies',
      'e-Governance & CMMI-3 Exhibition Showcase': 'ई-गवर्नेंस और CMMI-3 प्रदर्शनी स्टॉल',
      'Solution Architecture Consultation @ Tech Expo': 'टेक एक्सपो में सॉल्यूशन आर्किटेक्चर परामर्श',
      'WordCamp Bhopal 2025 Panel Discussion': 'WordCamp भोपाल 2025 पैनल चर्चा',
      'WordCamp Bhopal 2025 — SFA Sponsors': 'WordCamp भोपाल 2025 — SFA प्रायोजक',
      'Speaker Felicitation @ WordCamp Bhopal 2025': 'WordCamp भोपाल 2025 में वक्ता सम्मान',
      'STQC Certification Milestone for LCMS': 'LCMS के लिए STQC प्रमाणन उपलब्धि',
      'AI Hackathon — Innovate & Elevate': 'AI हैकाथॉन — नवाचार और प्रगति',
      'SFA Technologies Photo': 'SFA Technologies फ़ोटो',
      'System Integration, ERP, Custom Software & Cloud Solutions.': 'सिस्टम इंटीग्रेशन, ERP, कस्टम सॉफ़्टवेयर और क्लाउड समाधान।',
      'Empower your organization with end-to-end technology solutions by SFA Technologies—from architecture ideation to scalable production support.': 'SFA Technologies के संपूर्ण टेक्नोलॉजी समाधानों के साथ अपने संगठन को सशक्त बनाएं—योजना से लेकर सुरक्षित लाइव सपोर्ट तक।',
      "Let's Connect & Discuss": 'संपर्क करें और चर्चा करें',
      'About Capabilities': 'हमारी क्षमताओं के बारे में',
      'From turnkey system integration and custom ERPs to cloud infrastructure and AI analytics, SFA engineers software built for everyday reliability.': 'टर्नकी सिस्टम इंटीग्रेशन और कस्टम ERP से लेकर क्लाउड इंफ्रास्ट्रक्चर और AI एनालिटिक्स तक, SFA रोज़मर्रा की विश्वसनीयता के लिए सॉफ़्टवेयर बनाता है।',
      'Discuss Your Project': 'अपने प्रोजेक्ट पर चर्चा करें',
      'Turnkey, PPP (Public–Private Partnership), and BOOT (Build–Own–Operate–Transfer) models connecting legacy software, Enterprise Application Integration (EAI), and third-party APIs.': 'टर्नकी, PPP और BOOT मॉडल जो पुराने सॉफ़्टवेयर, एंटरप्राइज़ एप्लिकेशन (EAI) और थर्ड-पार्टी API को आपस में जोड़ते हैं।',
      'Learn More': 'और जानें',
      'Finance, Accounting, HRMS, Payroll, Dairy, Forestry, Education & Asset ERPs built for multi-department teams.': 'विभिन्न विभागों और टीमों के लिए फाइनेंस, अकाउंटिंग, HRMS, पेरोल, डेयरी, वानिकी, शिक्षा और एसेट ERP समाधान।',
      'Secure digital record systems where certificates, land records, and transactions stay verifiable, transparent, and protected from tampering.': 'सुरक्षित डिजिटल रिकॉर्ड सिस्टम जहां प्रमाणपत्र, भूमि रिकॉर्ड और लेनदेन पारदर्शी, सत्यापित और छेड़छाड़ से सुरक्षित रहते हैं।',
      'Reliable public, private, and hybrid State Data Center cloud hosting (SaaS, PaaS & IaaS) built for high uptime and security.': 'उच्च अपटाइम और सुरक्षा के लिए तैयार भरोसेमंद पब्लिक, प्राइवेट और हाइब्रिड क्लाउड होस्टिंग (SaaS, PaaS व IaaS)।',
      'Fast responsive React web portals, offline-ready web apps, and Android/iOS field apps built with Flutter and React Native.': 'तेज़ रिस्पॉन्सिव React वेब पोर्टल, ऑफ़लाइन काम करने वाले वेब ऐप्स और Flutter व React Native आधारित Android/iOS ऐप्स।',
      'Central data warehouses, automated data sync, executive dashboards, and predictive analytics for real-time decisions.': 'रियल-टाइम निर्णयों के लिए सेंट्रल डेटा वेयरहाउस, ऑटोमेटेड डेटा सिंक, एग्ज़ीक्यूटिव डैशबोर्ड और प्रेडिक्टिव एनालिटिक्स।',
      'Process & Quality Standards': 'प्रक्रिया और गुणवत्ता मानक',
      'CMMI Level 3': 'CMMI लेवल 3',
      'STQC Certified': 'STQC प्रमाणित',
      'How We Work': 'हमारी कार्यप्रणाली',
      'Trusted execution across enterprises, universities, cooperatives, and government bodies.': 'व्यवसायों, विश्वविद्यालयों, सहकारी संस्थाओं और सार्वजनिक संस्थानों में विश्वसनीय डिलीवरी।',
      'Step 01': 'चरण 01',
      'Requirement Analysis': 'आवश्यकता विश्लेषण',
      'Map departmental workflows, compliance needs, and system architecture goals clearly from day one.': 'पहले दिन से ही विभागीय कार्यप्रणाली, नियमों की ज़रूरत और सिस्टम आर्किटेक्चर के लक्ष्यों को स्पष्ट करना।',
      'Step 02': 'चरण 02',
      'Modular Engineering': 'मॉड्यूलर इंजीनियरिंग',
      'Combine ready platforms with tailored code, secure APIs, and unified database design.': 'तैयार प्लेटफ़ॉर्म के साथ कस्टम कोड, सुरक्षित API और एकीकृत डेटाबेस डिज़ाइन को जोड़ना।',
      'Step 03': 'चरण 03',
      'Quality & Security Audits': 'गुणवत्ता और सुरक्षा जांच',
      'Verify performance, role governance, and audit compliance under CMMI Level 3 & ISO standards.': 'CMMI लेवल 3 और ISO मानकों के तहत परफॉर्मेंस, यूज़र अधिकार और ऑडिट अनुपालन की जांच करना।',
      'Step 04': 'चरण 04',
      'Rollout & Ongoing Support': 'रोलआउट और निरंतर सपोर्ट',
      'Complete data migration, staff onboarding, and continuous support from our account teams.': 'डेटा माइग्रेशन, स्टाफ प्रशिक्षण और हमारी टीम की ओर से लगातार तकनीकी सहयोग।',
      'System Integration on PPP & BOOT Models': 'PPP और BOOT मॉडल पर सिस्टम इंटीग्रेशन',
      'End-to-end Turnkey, PPP (Public–Private Partnership), and BOOT (Build–Own–Operate–Transfer) project design, development, and maintenance unifying enterprise and e-Governance systems.': 'एंटरप्राइज़ और ई-गवर्नेंस सिस्टम को जोड़ने के लिए संपूर्ण टर्नकी, PPP और BOOT प्रोजेक्ट डिज़ाइन, डेवलपमेंट और रखरखाव।',
      'All Services': 'सभी सेवाएँ',
      'Need a Custom Rollout?': 'कस्टम रोलआउट चाहिए?',
      'Connect with our solution architects for PPP/BOOT project scoping and multi-system integration.': 'PPP/BOOT प्रोजेक्ट योजना और मल्टी-सिस्टम इंटीग्रेशन के लिए हमारे सॉल्यूशन आर्किटेक्ट्स से बात करें।',
      'Schedule Consultation': 'परामर्श बुक करें',
      'Capabilities': 'क्षमताएँ',
      'Transform your operations using System Integration.': 'सिस्टम इंटीग्रेशन से अपने संचालन को आधुनिक बनाएं।',
      'Designed, developed, and delivered enterprise and public-sector System Integration platforms across diverse industries and organizations.': 'विभिन्न उद्योगों और संस्थानों के लिए एंटरप्राइज़ व सार्वजनिक क्षेत्र के सिस्टम इंटीग्रेशन प्लेटफ़ॉर्म डिज़ाइन और डिलीवर किए हैं।',
      'Legacy Old System Integration & Modernization': 'पुराने सिस्टम का इंटीग्रेशन और आधुनिकीकरण',
      'Enterprise Application Integration (EAI)': 'एंटरप्राइज़ एप्लिकेशन इंटीग्रेशन (EAI)',
      'Third-Party System & Tool Integration': 'थर्ड-पार्टी सिस्टम और टूल इंटीग्रेशन',
      'Business-to-Business (B2B) Automation': 'बिज़नेस-टू-बिज़नेस (B2B) ऑटोमेशन',
      'Turnkey, Public–Private Partnership (PPP) & Build–Own–Operate–Transfer (BOOT)': 'टर्नकी, पब्लिक-प्राइवेट पार्टनरशिप (PPP) और BOOT मॉडल',
      'Service Architecture': 'सर्विस आर्किटेक्चर',
      'Core System Integration Solutions': 'मुख्य सिस्टम इंटीग्रेशन समाधान',
      'Clean API connections and smooth data exchange across multiple software vendors.': 'विभिन्न सॉफ़्टवेयर प्रणालियों के बीच साफ API कनेक्शन और सहज डेटा आदान-प्रदान।',
      'Legacy Old System Integration': 'पुराने सिस्टम का इंटीग्रेशन',
      'Integration of modern applications into existing outdated systems by establishing resilient communication channels and real-time sync bridges.': 'मज़बूत कम्युनिकेशन चैनल और रियल-टाइम सिंक ब्रिज बनाकर आधुनिक ऐप्स को पुराने सिस्टम से जोड़ना।',
      'Unification of separate subsystems inside one business environment—connecting workflows and automating real-time data exchange.': 'एक ही कार्य परिवेश में अलग-अलग सब-सिस्टम को जोड़ना—वर्कफ़्लो को एक साथ लाना और डेटा एक्सचेंज को स्वचालित बनाना।',
      'Third-Party System Integration': 'थर्ड-पार्टी सिस्टम इंटीग्रेशन',
      'Extending platform capability rapidly with certified external gateways, biometric hardware, payment rails, and verification APIs.': 'प्रमाणित पेमेंट गेटवे, बायोमेट्रिक उपकरण और सत्यापन API जोड़कर प्लेटफ़ॉर्म की क्षमता बढ़ाना।',
      'Business-to-Business (B2B) Integration': 'बिज़नेस-टू-बिज़नेस (B2B) इंटीग्रेशन',
      'Connecting digital systems across departments, suppliers, partners, and regulatory portals for paperless transaction exchange.': 'कागज़-रहित लेनदेन के लिए विभागों, आपूर्तिकर्ताओं, साझेदारों और नियामक पोर्टलों को जोड़ना।',
      'Integration & Uptime Assurance': 'इंटीग्रेशन और अपटाइम भरोसा',
      'Reliable system connections, smooth hardware compatibility, and guaranteed service-level governance.': 'भरोसेमंद सिस्टम कनेक्शन, हार्डवेयर संगतता और निश्चित सेवा-स्तर प्रबंधन।',
      'Cross-Platform Sync': 'क्रॉस-प्लेटफ़ॉर्म सिंक',
      'Real-time bridges linking legacy databases, field hardware, and central portals cleanly.': 'पुराने डेटाबेस, फ़ील्ड हार्डवेयर और मुख्य पोर्टल को जोड़ने वाले रियल-टाइम ब्रिज।',
      'API Bridge Security': 'सुरक्षित API ब्रिज',
      'Encrypted token-based exchange across payment rails, biometric devices, and gateways.': 'पेमेंट गेटवे और बायोमेट्रिक उपकरणों के बीच एन्क्रिप्टेड टोकन आधारित डेटा आदान-प्रदान।',
      'Turnkey & Ongoing Support': 'टर्नकी और निरंतर सपोर्ट',
      'Structured rollout milestones, staff onboarding, and guaranteed ongoing maintenance.': 'तय चरणों में रोलआउट, स्टाफ प्रशिक्षण और भरोसेमंद निरंतर रखरखाव।',
      'ERP Services': 'ERP सेवाएँ',
      'Comprehensive suite covering Finance, Accounting, Billing, HR, Payroll, Inventory, Assets, Sales, Operations & Warehouse Management.': 'फाइनेंस, अकाउंटिंग, बिलिंग, HR, पेरोल, इन्वेंटरी, एसेट्स, सेल्स, ऑपरेशंस और वेयरहाउस प्रबंधन के लिए संपूर्ण ERP समाधान।',
      'Connect with our solution architects for module scoping, deployment timelines, and compliance needs.': 'मॉड्यूल चयन, समय-सीमा और नियमों की ज़रूरतों के लिए हमारे सॉल्यूशन आर्किटेक्ट्स से जुड़ें।',
      'Custom ERPs Built for Daily Operations.': 'रोज़मर्रा के कामकाज के लिए बने कस्टम ERP।',
      'Over 60 specialized ERP modules and systems successfully deployed across 20+ government departments, universities, and 10+ corporate organizations.': '20+ सार्वजनिक विभागों, विश्वविद्यालयों और 10+ कॉर्पोरेट संगठनों में 60 से अधिक विशेष ERP मॉड्यूल सफलतापूर्वक लागू किए गए हैं।',
      'Finance, Accounting & Scheme Budget Monitoring': 'वित्त, लेखा और योजना बजट निगरानी',
      'HRMS & Automated Payroll': 'HRMS और स्वचालित पेरोल',
      'Dairy Cow-to-Consumer, Agriculture & SeedTrace ERP': 'डेयरी काउ-टू-कंज्यूमर, कृषि और सीडट्रेस ERP',
      'Forest Procurement & e-Nursery Monitoring': 'वन उपज खरीद और ई-नर्सरी निगरानी',
      'Warehouse, Inventory, Asset & e-Work Permit': 'वेयरहाउस, इन्वेंटरी, एसेट और ई-वर्क परमिट',
      'Explore Live Enterprise Products': 'लाइव एंटरप्राइज़ प्रोडक्ट देखें',
      'Core ERP Functional Modules': 'मुख्य ERP कार्यात्मक मॉड्यूल',
      'Flexible ERP modules with role-based access and complete audit-ready tracking.': 'भूमिका-आधारित एक्सेस और संपूर्ण ऑडिट ट्रैकिंग के साथ लचीले ERP मॉड्यूल।',
      'General Ledger': 'जनरल लेजर',
      'Accounts Payable & Receivable': 'देय और प्राप्य खाते (AP/AR)',
      'Asset & Cash Management': 'संपत्ति और नकदी प्रबंधन',
      'Banking & Vendor Management': 'बैंकिंग और विक्रेता प्रबंधन',
      'Profit Tracking & Reporting': 'लाभ ट्रैकिंग और रिपोर्टिंग',
      'HRMS Module': 'HRMS मॉड्यूल',
      'HR Database & Service Books': 'HR डेटाबेस और सर्विस बुक',
      'Recruitment & Onboarding': 'भर्ती और ऑनबोर्डिंग',
      'Performance & Benefits': 'प्रदर्शन और कर्मचारी लाभ',
      'Time, Attendance & Leave': 'समय, उपस्थिति और अवकाश',
      'Transfers, Promotions & Employee Self-Service': 'स्थानांतरण, पदोन्नति और कर्मचारी स्वयं-सेवा',
      'Payroll Module': 'पेरोल मॉड्यूल',
      'Time Tracking Integration': 'उपस्थिति और समय ट्रैकिंग',
      'Expense & Compensation Management': 'खर्च और वेतन प्रबंधन',
      'Tax & Statutory Filing': 'टैक्स और वैधानिक रिटर्न',
      'Payroll Analytics & Direct Deposit': 'पेरोल एनालिटिक्स और सीधा भुगतान',
      'Deputation & Provident Fund (PF / EPF)': 'प्रतिनियुक्ति और भविष्य निधि (PF / EPF)',
      'Inventory Module': 'इन्वेंटरी मॉड्यूल',
      'Inventory Adjustment & Valuation': 'स्टॉक समायोजन और मूल्यांकन',
      'Optimization & Stock Alerts': 'स्टॉक अनुकूलन और अलर्ट',
      'Barcoding & Tagging / Scanning': 'बारकोडिंग, टैगिंग और स्कैनिंग',
      'Product Categorization & Tracing': 'उत्पाद वर्गीकरण और ट्रैकिंग',
      'Vendor Managed Inventory': 'विक्रेता-प्रबंधित इन्वेंटरी',
      'Projects Module': 'प्रोजेक्ट्स मॉड्यूल',
      'Plan, Schedule & Forecast': 'योजना, शेड्यूल और पूर्वानुमान',
      'Resource Supply & Utilization': 'संसाधन आपूर्ति और उपयोग',
      'Cost Management & Control': 'लागत प्रबंधन और नियंत्रण',
      'Billing & Revenue Recognition': 'बिलिंग और राजस्व प्रबंधन',
      'Grant & Project Asset Management': 'अनुदान और प्रोजेक्ट संपत्ति प्रबंधन',
      'Procurement Module': 'खरीद (प्रोक्योरमेंट) मॉड्यूल',
      'Supplier Management & Portal': 'आपूर्तिकर्ता प्रबंधन और पोर्टल',
      'Sourcing & Tendering Contracts': 'सोर्सिंग और टेंडर अनुबंध',
      'Self-Service Procurement': 'स्वयं-सेवा खरीद प्रक्रिया',
      'Purchasing & Payables': 'खरीद आदेश और भुगतान',
      'Procurement Analytics': 'खरीद विश्लेषण',
      'Delivery & Governance Assurance': 'डिलीवरी और संचालन भरोसा',
      'Engineered under CMMI Level 3, ISO 9001:2008, and ISO 27001:2013 practices for multi-department dependability.': 'विभिन्न विभागों में विश्वसनीय संचालन के लिए CMMI लेवल 3, ISO 9001:2008 और ISO 27001:2013 मानकों पर निर्मित।',
      'Unified Workflows': 'एकीकृत कार्यप्रणाली',
      'Single database linking Finance, HR, Payroll, Procurement, and Inventory seamlessly.': 'फाइनेंस, HR, पेरोल, खरीद और इन्वेंटरी को आपस में जोड़ने वाला एकल डेटाबेस।',
      'Statutory & Audit Trails': 'वैधानिक नियम और ऑडिट लॉग',
      'Built-in GST, TDS, GFR governance, approval logs, and tamper-ready reporting.': 'इन-बिल्ट GST, TDS, GFR अनुपालन, स्वीकृति लॉग और ऑडिट-तैयार रिपोर्ट।',
      'Rollout & Guaranteed Support': 'रोलआउट और सुनिश्चित सपोर्ट',
      'Structured data migration, staff training, and dedicated key account teams.': 'सुव्यवस्थित डेटा माइग्रेशन, स्टाफ ट्रेनिंग और समर्पित सपोर्ट टीम।',
      'Secure mission-critical records with distributed, decentralized, and tamper-proof ledger infrastructure.': 'विकेंद्रीकृत और छेड़छाड़-रोधी लेजर तकनीक से महत्वपूर्ण डिजिटल रिकॉर्ड सुरक्षित रखें।',
      'Connect with our blockchain architects to design verifiable credentials and tamper-proof ledgers.': 'सत्यापित प्रमाणपत्र और सुरक्षित लेजर सिस्टम बनाने के लिए हमारे ब्लॉकचेन आर्किटेक्ट्स से जुड़ें।',
      'Tamper-Proof Digital Records Across Industries.': 'विभिन्न क्षेत्रों के लिए छेड़छाड़-रहित डिजिटल रिकॉर्ड।',
      'Build secure, verifiable digital record systems for finance, banking, healthcare, IoT, supply chains, manufacturing, education certificates, and land records.': 'वित्त, बैंकिंग, स्वास्थ्य, IoT, सप्लाई चेन, विनिर्माण, शिक्षा प्रमाणपत्र और भूमि रिकॉर्ड के लिए सुरक्षित व सत्यापन योग्य सिस्टम बनाएं।',
      'Shared, Tamper-Proof Record Systems': 'साझा और छेड़छाड़-रहित रिकॉर्ड सिस्टम',
      'End-to-End Encrypted Transactions': 'एंड-टू-एंड एन्क्रिप्टेड लेनदेन',
      'Permanent, Unchangeable Records': 'स्थायी और अपरिवर्तनीय रिकॉर्ड',
      'Digital Certificates & Asset Tracking': 'डिजिटल प्रमाणपत्र और संपत्ति ट्रैकिंग',
      'Secure Digital Identity Verification': 'सुरक्षित डिजिटल पहचान सत्यापन',
      'Blockchain Platforms We Deliver': 'ब्लॉकचेन प्लेटफ़ॉर्म जिन पर हम काम करते हैं',
      'Permissioned and public ledger frameworks matched to enterprise compliance.': 'नियामक ज़रूरतों के अनुसार परमिशन-आधारित और पब्लिक लेजर प्लेटफ़ॉर्म।',
      'Permissioned Membership Identity Service': 'अनुमति-आधारित सदस्य पहचान सेवा',
      'Channel Privacy & Confidentiality': 'चैनल गोपनीयता और डेटा सुरक्षा',
      'High-Throughput Efficient Processing': 'उच्च गति और कुशल प्रोसेसिंग',
      'Modular Smart Chaincode Functionality': 'मॉड्यूलर स्मार्ट चेनकोड कार्यक्षमता',
      'Censorship-Resistant Smart Contracts': 'पारदर्शी और विश्वसनीय स्मार्ट कॉन्ट्रैक्ट',
      'Transparent & Immutable Audit Trails': 'पारदर्शी और अपरिवर्तनीय ऑडिट ट्रेल्स',
      'Decentralized Public Ledger Verification': 'विकेंद्रीकृत पब्लिक लेजर सत्यापन',
      'Privacy-Preserving Transacting Parties': 'गोपनीयता-सुरक्षित लेनदेन पक्ष',
      'IBM Blockchain': 'IBM ब्लॉकचेन',
      'Enterprise-Ready Managed Deployment': 'एंटरप्राइज़-तैयार मैनेज्ड डिप्लॉयमेंट',
      'Verifiable Trust Through Transparency': 'पारदर्शिता से प्रमाणित विश्वास',
      'Network-Isolated Data Privacy': 'नेटवर्क-आधारित डेटा गोपनीयता',
      'Built on Hyperledger Fabric 2.4': 'Hyperledger Fabric 2.4 पर आधारित',
      'Flexible Deployment Options': 'लचीले डिप्लॉयमेंट विकल्प',
      'Record Security & Audit Trust': 'रिकॉर्ड सुरक्षा और ऑडिट विश्वास',
      'Encrypted verification, role-based access, and permanent record trails built for easy audits.': 'आसान ऑडिट के लिए एन्क्रिप्टेड सत्यापन, भूमिका-आधारित एक्सेस और स्थायी रिकॉर्ड लॉग।',
      'Permanent Records': 'स्थायी रिकॉर्ड',
      'Encrypted entries protect certificates, land records, and transactions from alteration.': 'एन्क्रिप्टेड रिकॉर्ड प्रमाणपत्रों, भूमि दस्तावेज़ों और लेनदेन को बदलाव से सुरक्षित रखते हैं।',
      'Automated Rule Checks': 'स्वचालित नियम जांच',
      'Built-in workflow rules with strict member permissions and verified access controls.': 'सख्त सदस्य अनुमतियों और सत्यापित एक्सेस नियंत्रण के साथ स्वचालित वर्कफ़्लो।',
      'Instant Verification': 'तत्काल सत्यापन',
      'Tamper-evident audit histories ready for regulatory inspections and public trust.': 'निरीक्षण और जन-विश्वास के लिए हमेशा तैयार ऑडिट इतिहास।',
      'SaaS, PaaS, IaaS & Hybrid Cloud architectures built for resilience, elasticity, and institutional compliance.': 'उच्च उपलब्धता, लचीलेपन और सुरक्षा मानकों के लिए निर्मित SaaS, PaaS, IaaS और हाइब्रिड क्लाउड आर्किटेक्चर।',
      'Connect with our cloud engineers to size SaaS, State Data Center, or Hybrid Cloud infrastructure.': 'SaaS, डेटा सेंटर या हाइब्रिड क्लाउड इंफ्रास्ट्रक्चर के लिए हमारे क्लाउड इंजीनियरों से परामर्श करें।',
      'Public, Private & Hybrid Cloud Engineering.': 'पब्लिक, प्राइवेट और हाइब्रिड क्लाउड इंजीनियरिंग।',
      'Modernize legacy hosting with rapid elasticity, high availability, and hardened multi-tier security.': 'तेज़ स्केलिंग, उच्च उपलब्धता और बहु-स्तरीय सुरक्षा के साथ पुराने सर्वर होस्टिंग को आधुनिक बनाएं।',
      'Hardened Security & Automated Provisioning': 'मज़बूत सुरक्षा और स्वचालित संसाधन सेटअप',
      'Resource Pooling & Multi-Region Resilience': 'संसाधन साझाकरण और मल्टी-रीजन सुरक्षा',
      'Rapid Elasticity & On-Demand Scaling': 'मांग के अनुसार त्वरित विस्तार क्षमता',
      'Efficient Cost Governance & Quality Control': 'लागत नियंत्रण और गुणवत्ता प्रबंधन',
      'Access Securely from Anywhere': 'कहीं से भी सुरक्षित उपयोग',
      'Cloud Delivery Models': 'क्लाउड डिलीवरी मॉडल',
      'Right-sized cloud topologies for corporate workloads and state data centers.': 'कॉर्पोरेट कार्यों और डेटा केंद्रों के लिए उपयुक्त क्लाउड संरचना।',
      'Subscription-Based Billing': 'सब्सक्रिप्शन-आधारित बिलिंग',
      'Automated Tenant Provisioning': 'स्वचालित टेनेंट सेटअप',
      'Enterprise Data Isolation & Security': 'एंटरप्राइज़ डेटा सुरक्षा और पृथक्करण',
      'Seamless Elasticity': 'सहज विस्तार क्षमता',
      'Big Data Analytics Pipelines': 'बिग डेटा एनालिटिक्स पाइपलाइन',
      'Content & System Management': 'कंटेंट और सिस्टम प्रबंधन',
      'Managed Middleware Services': 'मैनेज्ड मिडलवेयर सेवाएँ',
      'Database Admin & WAF Security': 'डेटाबेस प्रबंधन और WAF सुरक्षा',
      'Rapid Web App Provisioning': 'तेज़ वेब ऐप प्रोविज़निंग',
      'On-Demand Compute Scaling': 'मांग आधारित सर्वर क्षमता विस्तार',
      'Platform Virtualization': 'प्लेटफ़ॉर्म वर्चुअलाइज़ेशन',
      'Data Center & Disaster Recovery Upgrades': 'डेटा सेंटर और आपदा रिकवरी उन्नयन',
      'Private + Public Resource Pooling': 'प्राइवेट और पब्लिक क्लाउड संयोजन',
      'Unified Infrastructure Governance': 'एकीकृत इंफ्रास्ट्रक्चर प्रबंधन',
      'On-Demand Self-Service Portal': 'ऑन-डिमांड सेल्फ-सर्विस पोर्टल',
      'Workload Portability & Performance': 'वर्कलोड पोर्टेबिलिटी और बेहतर प्रदर्शन',
      'Our Technology Benefits': 'हमारी तकनीक के लाभ',
      'Delivering cloud value through resilient infrastructure, strict data protection, and continuous monitoring.': 'मज़बूत इंफ्रास्ट्रक्चर, सख्त डेटा सुरक्षा और निरंतर निगरानी के साथ भरोसेमंद क्लाउड सेवाएं।',
      'High Availability': 'उच्च उपलब्धता',
      'Load-balanced architecture built for peak enrollment, payroll, and portal surges.': 'अधिक ट्रैफ़िक, नामांकन और पेरोल लोड संभालने के लिए लोड-बैलेंस्ड आर्किटेक्चर।',
      'ISO 27001 Hardening': 'ISO 27001 सुरक्षा मानक',
      'Firewall protection, SSL encryption, isolated tenants, and State Data Center compliance.': 'फ़ायरवॉल सुरक्षा, SSL एन्क्रिप्शन और डेटा सेंटर मानकों का पूर्ण पालन।',
      'Backup & Recovery': 'बैकअप और रिकवरी',
      'Automated backups, disaster recovery drills, and 24/7 health monitoring.': 'स्वचालित बैकअप, आपदा रिकवरी और 24/7 सिस्टम निगरानी।',
      'Customized, secure, and high-performance web portals and mobile apps engineered for modern field & executive users.': 'फ़ील्ड कर्मचारियों और अधिकारियों के लिए तेज़, सुरक्षित और कस्टम वेब पोर्टल व मोबाइल ऐप्स।',
      'Connect with our web and mobile engineering leads for portal architecture or Android/iOS rollout planning.': 'वेब पोर्टल आर्किटेक्चर या Android/iOS ऐप विकास के लिए हमारे तकनीकी प्रमुखों से बात करें।',
      'Full-Stack Web & Cross-Platform Mobile Engineering.': 'फुल-स्टैक वेब और क्रॉस-प्लेटफ़ॉर्म मोबाइल डेवलपमेंट।',
      'From offline-ready Progressive Web Apps to GPS-enabled Android/iOS enterprise applications built on proven frameworks.': 'ऑफ़लाइन काम करने वाले PWA से लेकर GPS आधारित Android/iOS एंटरप्राइज़ मोबाइल ऐप्स तक।',
      'Progressive Web Apps (PWA) with Offline Sync': 'ऑफ़लाइन सिंक के साथ प्रोग्रेसिव वेब ऐप्स (PWA)',
      'No-Code & Low-Code Rapid Portals': 'नो-कोड और लो-कोड रैपिड पोर्टल',
      'React, HTML5 & Web3 Responsive UIs': 'React, HTML5 और Web3 रिस्पॉन्सिव इंटरफ़ेस',
      'Flutter, React Native & Native Android/iOS': 'Flutter, React Native और नेटिव Android/iOS',
      'Hardened .NET Core, Laravel & Node.js APIs': 'सुरक्षित .NET Core, Laravel और Node.js API',
      'Web & Mobile Solution Stacks': 'वेब और मोबाइल तकनीक स्टैक',
      'Proven technologies tailored for speed, offline reliability, and clean UX.': 'तेज़ गति, ऑफ़लाइन उपयोग और सहज अनुभव के लिए विश्वसनीय तकनीकें।',
      'Progressive Web Apps (PWA)': 'प्रोग्रेसिव वेब ऐप्स (PWA)',
      'Run Across Devices & Browsers': 'सभी डिवाइस और ब्राउज़र पर संचालन',
      'Native App-Like Experience': 'नेटिव ऐप जैसा अनुभव',
      'Offline Field Capability': 'ऑफ़लाइन फ़ील्ड उपयोग क्षमता',
      'Fast Discovery & Installation': 'त्वरित एक्सेस और आसान इंस्टॉलेशन',
      'Fully Responsive Layouts': 'पूर्णतः रिस्पॉन्सिव डिज़ाइन',
      'No-Code / Low-Code': 'नो-कोड / लो-कोड',
      'Visual Drag-and-Drop Workflows': 'विज़ुअल ड्रैग-एंड-ड्रॉप वर्कफ़्लो',
      'High Component Reusability': 'कॉम्पोनेंट का पुनः उपयोग',
      'Cross-Platform Mobility': 'क्रॉस-प्लेटफ़ॉर्म मोबाइल सुविधा',
      'Workflow Modeling & Rapid Prototyping': 'वर्कफ़्लो मॉडलिंग और तेज़ प्रोटोटाइप',
      'Web 3 & HTML5': 'Web 3 और HTML5',
      'Decentralized & Permissionless Flows': 'विकेंद्रीकृत और सुरक्षित वर्कफ़्लो',
      'Smart Device (IoT) & AI Support': 'स्मार्ट डिवाइस (IoT) और AI सपोर्ट',
      'Blockchain & Smart Contract Integration': 'ब्लॉकचेन और स्मार्ट कॉन्ट्रैक्ट इंटीग्रेशन',
      'Modern HTML5 Multi-Device Portals': 'आधुनिक HTML5 मल्टी-डिवाइस पोर्टल',
      'Cross-Platform Mobile': 'क्रॉस-प्लेटफ़ॉर्म मोबाइल',
      'Flutter Single-Codebase Apps': 'Flutter सिंगल-कोडबेस ऐप्स',
      'React Native Enterprise UI': 'React Native एंटरप्राइज़ UI',
      'Node.js Real-Time Sync Backends': 'Node.js रियल-टाइम सिंक बैकएंड',
      'Back-End Frameworks': 'बैक-एंड फ्रेमवर्क',
      'ASP.NET Core Microservices': 'ASP.NET Core माइक्रोसर्विसेज़',
      'Laravel & CakePHP': 'Laravel और CakePHP',
      'Ruby on Rails & Meteor': 'Ruby on Rails और Meteor',
      'Front-End Frameworks': 'फ्रंट-एंड फ्रेमवर्क',
      'React & TypeScript': 'React और TypeScript',
      'Angular Enterprise Apps': 'Angular एंटरप्राइज़ ऐप्स',
      'Modern CSS & Bootstrap 5': 'आधुनिक CSS और Bootstrap 5',
      'App Speed & Cross-Device Quality': 'ऐप गति और क्रॉस-डिवाइस गुणवत्ता',
      'Engineered for mobile field workers, fast page loads, and hardened API authentication.': 'फ़ील्ड कर्मचारियों, तेज़ लोडिंग और सुरक्षित API प्रमाणीकरण के लिए डिज़ाइन किया गया।',
      'Offline-Ready Speed': 'ऑफ़लाइन-तैयार तेज़ गति',
      'Progressive caching keeps field attendance, surveys, and inspections working anywhere.': 'प्रोग्रेसिव कैशिंग से फ़ील्ड उपस्थिति, सर्वेक्षण और निरीक्षण बिना इंटरनेट के भी चलते हैं।',
      'Unified Web & Mobile Apps': 'एकीकृत वेब और मोबाइल ऐप्स',
      'Consistent Android, iOS, and responsive web UI with faster feature updates.': 'तेज़ अपडेट के साथ एकसमान Android, iOS और रिस्पॉन्सिव वेब इंटरफ़ेस।',
      'Secure App & API Protection': 'सुरक्षित ऐप और API सुरक्षा',
      'Role-based access, OTP & two-step verification, and encrypted data exchange.': 'भूमिका-आधारित एक्सेस, OTP व दो-चरणीय सत्यापन और एन्क्रिप्टेड डेटा आदान-प्रदान।',
      'AI-driven Business Intelligence capabilities to unify data silos, visualize KPIs, and forecast operational outcomes.': 'डेटा को एकीकृत करने, KPI देखने और भविष्य के रुझानों का अनुमान लगाने के लिए AI-संचालित बिज़नेस इंटेलिजेंस।',
      'Connect with our BI & AI specialists to build executive command dashboards and predictive reports.': 'एग्ज़ीक्यूटिव डैशबोर्ड और प्रेडिक्टिव रिपोर्ट बनाने के लिए हमारे BI व AI विशेषज्ञों से संपर्क करें।',
      'Actionable Decisions Powered by AI & BI Tools.': 'AI और BI टूल्स से सटीक और त्वरित निर्णय।',
      'Transform raw departmental records into live leadership dashboards, future forecasts, and instant alerts for unusual activity.': 'कच्चे विभागीय डेटा को लाइव डैशबोर्ड, भविष्य के अनुमान और असामान्य गतिविधि के तुरंत अलर्ट में बदलें।',
      'Data Mining & Statistical Modelling': 'डेटा माइनिंग और सांख्यिकीय मॉडलिंग',
      'Enterprise Data Warehousing': 'एंटरप्राइज़ डेटा वेयरहाउसिंग',
      'Real-Time Executive Dashboards': 'रियल-टाइम एग्ज़ीक्यूटिव डैशबोर्ड',
      'Interactive Visual Exploration (PowerBI / Tableau)': 'इंटरैक्टिव विज़ुअल विश्लेषण (PowerBI / Tableau)',
      'Connect Data Across Apps & Databases': 'विभिन्न ऐप्स और डेटाबेस का डेटा जोड़ना',
      'Core BI Capabilities': 'मुख्य BI क्षमताएँ',
      'Turning scattered departmental data into clear forecasts and actionable insights.': 'बिखरे हुए विभागीय डेटा को स्पष्ट पूर्वानुमान और उपयोगी जानकारी में बदलना।',
      'Data Mining': 'डेटा माइनिंग',
      'Cluster & Cohort Analysis': 'क्लस्टर और समूह विश्लेषण',
      'Association Rule Mining': 'एसोसिएशन नियम विश्लेषण',
      'Regression Modelling': 'रिग्रेशन मॉडलिंग',
      'Predictive & Pattern Recognition': 'प्रेडिक्टिव और पैटर्न पहचान',
      'Advanced Analytics': 'उन्नत एनालिटिक्स',
      'Predictive & Forecasting Models': 'प्रेडिक्टिव और पूर्वानुमान मॉडल',
      'Augmented Self-Service BI': 'ऑगमेंटेड सेल्फ-सर्विस BI',
      'Sentiment & Feedback Analysis': 'भावना और फीडबैक विश्लेषण',
      'Network & Graph Analytics': 'नेटवर्क और ग्राफ़ एनालिटिक्स',
      'Reporting & Governance': 'रिपोर्टिंग और प्रबंधन',
      'Role-Based Report Architecture': 'भूमिका-आधारित रिपोर्ट सिस्टम',
      'Centralized Metadata Management': 'केंद्रीकृत मेटाडेटा प्रबंधन',
      'Interactive Visual Exploration': 'इंटरैक्टिव विज़ुअल विश्लेषण',
      'Embedded Portal Analytics': 'पोर्टल एम्बेडेड एनालिटिक्स',
      'Data Integration': 'डेटा इंटीग्रेशन',
      'Uniform Access Integration': 'एकीकृत डेटा एक्सेस',
      'Cross-Application Data Sync Bridges': 'क्रॉस-एप्लिकेशन डेटा सिंक ब्रिज',
      'Real-Time App Data Connectors': 'रियल-टाइम ऐप डेटा कनेक्टर',
      'Live Central Data Sync': 'लाइव सेंट्रल डेटा सिंक',
      'Analytics Accuracy & Data Readiness': 'एनालिटिक्स सटीकता और डेटा तैयारी',
      'Unified KPI governance across ERPs, legacy databases, and streaming operational reports.': 'ERP, पुराने डेटाबेस और लाइव रिपोर्ट के बीच एकीकृत KPI निगरानी।',
      'Executive Command': 'एग्ज़ीक्यूटिव कमांड',
      'Live drill-down dashboards across schemes, departments, campuses, and financials.': 'योजनाओं, विभागों, परिसरों और वित्त के लाइव ड्रिल-डाउन डैशबोर्ड।',
      'Warehouse Integrity': 'डेटा वेयरहाउस एकरूपता',
      'Automated data sync connecting multiple ERP tables without manual CSV work.': 'मैनुअल CSV के बिना कई ERP टेबल को जोड़ने वाला स्वचालित डेटा सिंक।',
      'Predictive Alerts': 'प्रेडिक्टिव अलर्ट',
      'Early variance notifications for duplicate bills, budget thresholds, and payroll checks.': 'डुप्लिकेट बिल, बजट सीमा और पेरोल जांच के लिए समय से पहले चेतावनी।',
      'Business Intelligence & AI Analytics': 'बिज़नेस इंटेलिजेंस और AI एनालिटिक्स',
      'Hybrid Cloud': 'हाइब्रिड क्लाउड',
      'Web & Mobile App Development': 'वेब और मोबाइल ऐप डेवलपमेंट'
    },
    de: {
      'Email:': 'E-Mail:',
      'Language': 'Sprache',
      'MENU': 'MENÜ',
      'Home': 'Startseite',
      'About Us': 'Über uns',
      'About SFA': 'Über SFA',
      'Our Management': 'Unser Management',
      'Core Team': 'Kernteam',
      'Gallery': 'Galerie',
      'Services': 'Leistungen',
      'Services Overview': 'Leistungsübersicht',
      'System Integration': 'Systemintegration',
      'ERP Solutions': 'ERP-Lösungen',
      'Block Chain': 'Blockchain',
      'Blockchain': 'Blockchain',
      'Block Chain Solutions': 'Blockchain-Lösungen',
      'Cloud Solutions': 'Cloud-Lösungen',
      'Web & Mobile': 'Web & Mobile',
      'Web & Mobile Apps': 'Web- & Mobile-Apps',
      'Business Intelligence': 'Business Intelligence',
      'Business Intelligence & AI': 'Business Intelligence & KI',
      'Products': 'Produkte',
      'Careers': 'Karriere',
      'Contact Us': 'Kontakt',
      'Privacy Policy': 'Datenschutz',
      "Let's Talk": 'Kontakt aufnehmen',
      'Company': 'Unternehmen',
      'Product Suites': 'Produkt-Suiten',
      'School Management System': 'Schulverwaltungssystem',
      'University Management (IUMS)': 'Hochschulverwaltung (IUMS)',
      'Budget & Finance System': 'Budget- und Finanzsystem',
      'HR Bridge & Payroll': 'HR Bridge & Gehaltsabrechnung',
      'View All Products': 'Alle Produkte ansehen',
      'We Build Technologies That Reach': 'Wir entwickeln Technologien für',
      'Worldwide Scale': 'weltweite Skalierung',
      'SFA Technologies delivers end-to-end IT solutions, custom enterprise software, and digital transformation—partnering with businesses and government organizations across India and globally.': 'SFA Technologies bietet End-to-End-IT-Lösungen, maßgeschneiderte Unternehmenssoftware und digitale Transformation – als Partner für Unternehmen und öffentliche Einrichtungen in Indien und weltweit.',
      'Explore Our Products': 'Produkte entdecken',
      'Our Services': 'Unsere Leistungen',
      'Projects Delivered': 'Abgeschlossene Projekte',
      'Core Products': 'Kernprodukte',
      'Level Certified': 'Stufe Zertifiziert',
      'SFA Corporate Office': 'SFA Unternehmenssitz',
      'SFA Technologies Pvt. Ltd.': 'SFA Technologies Pvt. Ltd.',
      '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal · Madhya Pradesh, India': '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal · Madhya Pradesh, Indien',
      '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal - 462023, India': '28-Sector A, Kasturba Nagar, Chetak Bridge, Bhopal - 462023, Indien',
      'SFA Technologies Pvt. Ltd., 28-Sector A, Kasturba Nagar,': 'SFA Technologies Pvt. Ltd., 28-Sector A, Kasturba Nagar,',
      'Chetak Bridge, Bhopal - 462023, India': 'Chetak Bridge, Bhopal - 462023, Indien',
      'Sector Empowerment': 'Branchenstärkung',
      'Information Technology sector growing in India with the vision of “Make in India”.': 'Wachsender IT-Sektor in Indien mit der Vision von „Make in India“.',
      'Force for Digital Nation': 'Antrieb für digitale Infrastruktur',
      'Empowering technology force to build modern governance and institutional infrastructure.': 'Starke Technologiekompetenz für moderne Verwaltung und institutionelle Infrastruktur.',
      'Automation Champion': 'Vorreiter für Automatisierung',
      'Unique customer-oriented engineering culture delivering measurable enterprise outcomes.': 'Kundenorientierte Engineering-Kultur für messbare Unternehmensergebnisse.',
      'Who We Are & What We Build': 'Wer wir sind & was wir entwickeln',
      'About SFA & Core Capabilities': 'Über SFA & Kernkompetenzen',
      'Read Full Story': 'Mehr erfahren',
      'About SFA Technologies': 'Über SFA Technologies',
      'SFA Vision': 'SFA Vision',
      'Who We Are': 'Wer wir sind',
      'Established in 2015, SFA Technologies is driven by a vision to deliver industry-focused solutions using modern technologies. We help businesses and public institutions embrace digital transformation through customized software solutions, consulting services, and professional training.': 'SFA Technologies wurde 2015 gegründet und verfolgt das Ziel, mit modernen Technologien Lösungen zu entwickeln, die auf die Anforderungen verschiedener Branchen zugeschnitten sind. Wir unterstützen Unternehmen und öffentliche Einrichtungen bei der digitalen Transformation – mit maßgeschneiderter Software, Beratungsleistungen und professionellen Schulungsangeboten.',
      'With an experienced team and an end-to-end delivery approach, we simplify everyday operations and develop reliable technology solutions that adapt to the evolving needs of our clients.': 'Mit unserem erfahrenen Team und einem ganzheitlichen Projektansatz vereinfachen wir tägliche Arbeitsabläufe und entwickeln zuverlässige Technologielösungen, die sich an die sich wandelnden Anforderungen unserer Kunden anpassen.',
      'Explore Our Story': 'Unsere Geschichte entdecken',
      'Our Vision': 'Unsere Vision',
      'We continuously strive for excellence in solution development and IT service delivery through process optimization, innovation, and continuous skill enhancement.': 'Wir streben kontinuierlich nach Spitzenleistungen in der Lösungsentwicklung und IT-Dienstleistung – durch Prozessoptimierung, Innovation und die stetige Weiterentwicklung unserer Kompetenzen.',
      'To become a leading provider of e-governance, software, and IT solutions by simplifying customer operations through continuous technological advancements and creating sustainable value for our stakeholders.': 'Unser Ziel ist es, ein führender Anbieter von E-Government-, Software- und IT-Lösungen zu werden. Durch kontinuierliche technologische Weiterentwicklung möchten wir die Abläufe unserer Kunden vereinfachen und nachhaltigen Mehrwert für alle Beteiligten schaffen.',
      'Core Capabilities': 'Unsere Kernkompetenzen',
      'End-to-end project delivery through PPP (Public–Private Partnership), Turnkey, and BOOT (Build–Own–Operate–Transfer) models.': 'Ganzheitliche Projektumsetzung durch PPP-Modelle (öffentlich-private Partnerschaften), schlüsselfertige Projekte und BOOT-Modelle (Build–Own–Operate–Transfer).',
      'Enterprise Resource Planning (ERP)': 'Enterprise Resource Planning (ERP)',
      'Integrated software for Finance, HR, Payroll, Inventory, Projects, and Procurement.': 'Integrierte Softwarelösungen für Finanzen, Personalwesen, Gehaltsabrechnung, Lagerverwaltung, Projektmanagement und Beschaffung.',
      'Secure digital records, smart contracts, and reliable audit trails.': 'Manipulationssichere digitale Datensätze, Smart Contracts und nachvollziehbare Prüfprotokolle.',
      'Managed cloud hosting, virtual desktops, and hybrid server infrastructure (SaaS, PaaS, IaaS).': 'Managed Cloud Hosting, virtuelle Desktops und hybride Serverinfrastrukturen (SaaS, PaaS, IaaS).',
      'Web & Mobile Applications': 'Web- und Mobile-Anwendungen',
      'Custom web portals and Android and iOS applications built using technologies such as .NET, Java, React, and Flutter.': 'Individuelle Webportale sowie Android- und iOS-Apps auf Basis von Technologien wie .NET, Java, React und Flutter.',
      'Real-time executive dashboards, AI-powered insights, and data reporting using tools such as Power BI and Tableau.': 'Echtzeit-Dashboards für Führungskräfte, KI-gestützte Erkenntnisse und Datenanalysen mit Tools wie Power BI und Tableau.',
      'See What We Do': 'Unsere Arbeitsweise',
      'How We': 'Wie wir',
      'Every project follows a structured process—from understanding your requirements and designing the right solution to development, testing, and a successful launch.': 'Jedes Projekt folgt einem klaren Ablauf – von der Analyse Ihrer Anforderungen über Design, Entwicklung und Prüfung bis hin zum erfolgreichen Go-live.',
      'Go-Live': 'Livegang',
      '01 · Plan': '01 · Planung',
      'Requirements & Workflow Analysis': 'Anforderungs- und Prozessanalyse',
      'Understanding your business goals, everyday operations, and areas for improvement.': 'Wir verstehen Ihre Geschäftsziele, täglichen Arbeitsabläufe und Bereiche mit Verbesserungspotenzial.',
      '02 · Design': '02 · Design',
      'UI/UX & System Architecture': 'UI/UX & Systemarchitektur',
      'Creating user-friendly interfaces, interactive prototypes, and scalable system architectures.': 'Benutzerfreundliche Oberflächen, interaktive Prototypen und eine skalierbare Systemarchitektur.',
      '03 · Build': '03 · Entwicklung',
      'Custom Software Development': 'Individuelle Softwareentwicklung',
      'Secure coding, third-party API integration, and thorough quality testing.': 'Sichere Programmierung, Integration von Drittanbieter-APIs und umfassende Qualitätstests.',
      '04 · Launch': '04 · Launch',
      'Deployment, Cloud & Support': 'Bereitstellung, Cloud & Support',
      'Smooth deployment, cloud hosting setup, staff training, and ongoing technical support.': 'Reibungsloser Go-live, Einrichtung des Cloud-Hostings, Schulung Ihrer Mitarbeitenden und kontinuierlicher technischer Support.',
      'Our Solutions · Our Strength': 'Unsere Lösungen · Unsere Stärke',
      'Digital Solutions Across Key Sectors': 'Digitale Lösungen für zentrale Branchen',
      'Built for universities, public institutions, and enterprise operations, our solutions support scalability, transparency, and efficient day-to-day management.': 'Unsere Lösungen sind auf die Anforderungen von Universitäten, öffentlichen Einrichtungen und Unternehmen zugeschnitten. Sie unterstützen skalierbare Abläufe, transparente Prozesse und eine effiziente tägliche Verwaltung.',
      'View All': 'Alle ansehen',
      'Industries & Enterprise Platforms': 'Branchen & Enterprise-Plattformen',
      'Solutions Across Sectors': 'Branchenübergreifende Lösungen',
      'Technology & Innovation Stack': 'Technologie- & Innovationsstack',
      'Technology Ecosystem': 'Technologie-Ökosystem',
      'The Technologies We Use in Our Software': 'Die Technologien hinter unserer Software',
      'We use modern technologies like AI, Cloud, Blockchain, Analytics, and Web & Mobile Frameworks to build software that is reliable, secure, high-performing, and easy to integrate.': 'Wir nutzen moderne Technologien wie KI, Cloud, Blockchain, Analytics sowie Web- und Mobile-Frameworks, um zuverlässige, sichere und leistungsstarke Software zu entwickeln, die sich problemlos in andere Systeme integrieren lässt.',
      'All (24)': 'Alle (24)',
      'Technologies We Master': 'Unsere Technologien',
      'Why Choose Us': 'Warum SFA',
      'Why You Should Choose SFA Technologies': 'Warum Sie sich für SFA Technologies entscheiden sollten',
      'Get In Touch': 'Kontakt aufnehmen',
      "Let's talk about your project": 'Sprechen wir über Ihr Projekt',
      "Let's talk about": 'Sprechen wir über',
      'your project': 'Ihr Projekt',
      'Tell us about your requirements across ERP, System Integration, Cloud, Blockchain or Enterprise Products.': 'Teilen Sie uns Ihre Anforderungen in den Bereichen ERP, Systemintegration, Cloud, Blockchain oder Enterprise-Produkte mit.',
      'We’ve been waiting for you !': 'Wir freuen uns auf Ihre Anfrage!',
      'Full Name': 'Vollständiger Name',
      'Full Name *': 'Vollständiger Name *',
      'Work Email *': 'Geschäftliche E-Mail *',
      'Mobile Number': 'Mobilnummer',
      'Mobile Number *': 'Mobilnummer *',
      'Company / Organization *': 'Unternehmen / Organisation *',
      'Service / Product Interest': 'Gewünschter Bereich',
      'Project Details *': 'Projektdetails *',
      'Submit Inquiry': 'Anfrage senden',
      'Thank you! Your inquiry has been received. Our team will connect with you shortly.': 'Vielen Dank! Ihre Anfrage ist eingegangen. Unser Team meldet sich in Kürze bei Ihnen.',
      'Phone': 'Telefon',
      'Email': 'E-Mail',
      'Corporate Office': 'Unternehmenssitz',
      'Explore Our Services': 'Unsere Leistungen ansehen',
      'How SFA Technologies Pvt. Ltd. handles, safeguards, and respects your information.': 'Erfahren Sie, wie SFA Technologies Pvt. Ltd. mit Ihren Daten umgeht, diese schützt und Ihre Privatsphäre respektiert.',
      'Privacy Notice Overview': 'Datenschutzhinweis im Überblick',
      'This privacy notice from SFA Technologies Pvt. Ltd. (SFA) explains how and why we collect, store, use, and share your information when you use our services—such as when you:': 'Dieser Datenschutzhinweis der SFA Technologies Pvt. Ltd. (nachfolgend „SFA“) erläutert, wie und warum wir Ihre personenbezogenen Daten erfassen, speichern, verwenden und weitergeben, wenn Sie unsere Dienste nutzen – beispielsweise, wenn Sie:',
      'Visit our websites at https://sfatechnologies.com or https://sfatechgroup.com, or any linked SFA portal.': 'unsere Websites unter https://sfatechnologies.com oder https://sfatechgroup.com oder ein damit verknüpftes SFA-Portal besuchen.',
      'Connect with us for project inquiries, product demos, job applications, sales, marketing, or events.': 'für Projektanfragen, Produktvorführungen, Bewerbungen, Vertrieb, Marketing oder Veranstaltungen mit uns in Kontakt treten.',
      'Reading this notice helps you understand your privacy rights and choices. If you do not agree with our policies and practices, please do not use our services.': 'Wenn Sie diesen Datenschutzhinweis lesen, erfahren Sie mehr über Ihre Datenschutzrechte und die Möglichkeiten, die Ihnen zur Verfügung stehen. Wenn Sie mit unseren Datenschutzrichtlinien und Vorgehensweisen nicht einverstanden sind, nutzen Sie bitte unsere Dienste nicht.',
      'Questions or concerns? Please contact us at': 'Haben Sie Fragen oder Bedenken? Kontaktieren Sie uns gerne unter',
      'Summary of Key Points': 'Wichtige Punkte im Überblick',
      'How We Protect & Process Information': 'Wie wir Ihre Daten schützen und verarbeiten',
      'What personal information do we process?': 'Welche persönlichen Daten erfassen wir?',
      'When you visit, use, or navigate our Services, we may process personal information depending on how you interact with us and the Services, the choices you make, and the products and features you use—primarily personal details you voluntarily disclose through contact or career inquiry forms.': 'Wenn Sie unsere Website nutzen oder unser Kontakt- bzw. Bewerbungsformular ausfüllen, erfassen wir nur die Angaben, die Sie uns dabei freiwillig mitteilen.',
      'Do we process any sensitive personal information?': 'Verarbeiten wir besonders sensible persönliche Daten?',
      'We do not process sensitive personal information.': 'Nein, wir verarbeiten keine besonders sensiblen persönlichen Daten.',
      'Do we receive any information from third parties?': 'Erhalten wir Informationen über Sie von Dritten?',
      'We do not receive any information from third parties.': 'Nein, wir erhalten keine Daten über Sie von Dritten.',
      'How do we process your information?': 'Wofür nutzen wir Ihre Informationen?',
      'We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law. We may also process your information for other purposes with your consent, and only when we have a valid legal reason to do so.': 'Wir nutzen Ihre Angaben, um unsere Dienste bereitzustellen und zu verbessern, mit Ihnen zu kommunizieren, Betrug und Sicherheitsrisiken zu verhindern und gesetzliche Vorgaben einzuhalten. Für weitere Zwecke nutzen wir Ihre Daten nur mit Ihrer Zustimmung.',
      'In what situations do we share your personal information, and with whom?': 'Wann geben wir Ihre personenbezogenen Daten weiter und an wen?',
      'We share your personal information only when necessary to provide our services or meet legal and regulatory requirements. When needed, we share it only with trusted and authorized third parties.': 'Wir geben Ihre personenbezogenen Daten nur dann weiter, wenn dies für die Bereitstellung unserer Dienstleistungen oder zur Erfüllung gesetzlicher und behördlicher Anforderungen erforderlich ist. Dabei arbeiten wir ausschließlich mit vertrauenswürdigen und autorisierten Dritten zusammen.',
      'How do we keep your information safe?': 'Wie schützen wir Ihre Daten?',
      'We have organizational and technical processes and procedures in place (guided by ISO 27001:2013 practices) to protect your personal information. However, no electronic transmission over the internet or information storage technology can be guaranteed to be 100% secure, so we cannot promise or guarantee that hackers, cybercriminals, or unauthorized third parties will not be able to defeat security and improperly access your information.': 'Wir schützen Ihre Daten durch technische und organisatorische Maßnahmen nach ISO 27001:2013. Da jedoch keine Datenübertragung im Internet zu 100 % sicher ist, können wir keinen absoluten Schutz vor unbefugtem Zugriff garantieren.',
      'What are your rights?': 'Welche Rechte haben Sie?',
      'Depending on where you are located geographically, applicable privacy law may mean you have certain rights regarding your personal information, including the right to review, update, or request deletion of stored contact details.': 'Je nach geltendem Recht an Ihrem Standort können Sie Auskunft über Ihre gespeicherten Kontaktdaten verlangen sowie deren Berichtigung oder Löschung anfordern.',
      'How do you exercise your rights?': 'Wie können Sie Ihre Rechte wahrnehmen?',
      'The easiest way to exercise your rights is by submitting a data subject access request or by contacting us directly at info@sfatechgroup.com or 0755-4279933. We will consider and act upon any request in accordance with applicable data protection laws.': 'Am einfachsten erreichen Sie uns direkt per E-Mail an info@sfatechgroup.com oder telefonisch unter 0755-4279933. Wir prüfen und bearbeiten jedes Anliegen gemäß den geltenden Datenschutzgesetzen.',
      'We Don’t Just Talk Technology. We Prove It With Results.': 'Wir reden nicht nur über Technologie. Wir beweisen sie mit Ergebnissen.',
      'Behind every delivery is our team of engineers, architects, and consultants—meeting ISO 9001:2008, ISO 27001:2013, and CMMI Level 3 standards to solve complex IT challenges across India and globally.': 'Hinter jedem Projekt steht unser Team aus Ingenieuren, Architekten und Beratern – nach ISO 9001:2008, ISO 27001:2013 und CMMI Level 3 zertifiziert, um komplexe IT-Aufgaben in Indien und weltweit zu lösen.',
      'Our Mission -': 'Unsere Mission –',
      'To deliver practical, cost-effective digital solutions that accelerate your organization’s growth—powered by our experienced software engineers, proven products, and industry-standard platforms.': 'Praxisnahe und wirtschaftliche digitale Lösungen bereitzustellen, die das Wachstum Ihrer Organisation beschleunigen – getragen von erfahrenen Software-Ingenieuren, bewährten Produkten und modernen Plattformen.',
      'As a trusted IT partner to leading enterprises and government institutions, we build technology that simplifies operations and drives inclusive digital progress.': 'Als verlässlicher IT-Partner führender Unternehmen und öffentlicher Einrichtungen entwickeln wir Technologien, die Abläufe vereinfachen und nachhaltigen digitalen Fortschritt fördern.',
      'We create practical value by combining ready-to-deploy software platforms with tailored engineering—helping organizations modernize legacy workflows, lower long-term IT costs, and achieve measurable results without unnecessary complexity.': 'Wir schaffen messbaren Mehrwert durch die Kombination aus sofort einsetzbaren Softwareplattformen und individueller Entwicklung – so modernisieren Organisationen bestehende Abläufe, senken langfristige IT-Kosten und erzielen klare Ergebnisse ohne unnötige Komplexität.',
      'From day one, our dedicated account teams stay closely involved well beyond go-live—guiding staff onboarding, gathering real user feedback, rolling out regular enhancements, and supporting your organization’s long-term digital growth.': 'Vom ersten Tag an begleiten unsere engagierten Teams Ihr Projekt weit über den Go-live hinaus – bei der Einarbeitung der Mitarbeitenden, der Aufnahme von Nutzerfeedback, regelmäßigen Weiterentwicklungen und dem langfristigen digitalen Wachstum Ihrer Organisation.',
      'Our Journey': 'Unser Weg',
      'Founded in Bhopal': 'Gründung in Bhopal',
      'Established SFA Technologies Pvt. Ltd. to build custom web portals, enterprise software, and IT consulting services.': 'Gründung der SFA Technologies Pvt. Ltd. zur Entwicklung maßgeschneiderter Webportale, Unternehmenssoftware und IT-Beratungsleistungen.',
      'ISO Quality & Security Standards': 'ISO-Qualitäts- & Sicherheitsstandards',
      'Adopted ISO 9001:2008 quality management and ISO 27001:2013 data security practices across every software project.': 'Einführung von Qualitätsmanagement nach ISO 9001:2008 und Datensicherheitsstandards nach ISO 27001:2013 in jedem Softwareprojekt.',
      'Custom ERPs Across Industries': 'Maßgeschneiderte ERPs für viele Branchen',
      'Expanded custom ERP and system integration projects across universities, agriculture, forestry, cooperative dairy, and finance.': 'Ausbau individueller ERP- und Systemintegrationsprojekte für Universitäten, Landwirtschaft, Forstwirtschaft, Molkereigenossenschaften und das Finanzwesen.',
      'CMMI Level 3 & STQC Certified': 'CMMI Level 3 & STQC zertifiziert',
      'Earned CMMI Level 3 appraisal for disciplined software delivery and STQC (Standardisation Testing and Quality Certification) for our Legal Case Monitoring System.': 'Auszeichnung mit CMMI Level 3 für strukturierte Softwareentwicklung sowie STQC-Zertifizierung (Standardisation Testing and Quality Certification) für unser Legal Case Monitoring System.',
      'AI Innovation & Expanded Office': 'KI-Innovation & erweiterter Standort',
      'Launched 4 core software products, hosted internal AI Hackathons, sponsored WordCamp Bhopal, and opened our new office wing.': 'Markteinführung von 4 Kern-Softwareprodukten, interne KI-Hackathons, Sponsoring des WordCamp Bhopal und Eröffnung unseres neuen Bürotrakts.',
      'Life & Infrastructure at SFA': 'Kultur & Infrastruktur bei SFA',
      'Inside SFA Technologies': 'Einblicke bei SFA Technologies',
      'View Full Gallery': 'Alle Fotos ansehen',
      'Partner With SFA': 'Partnerschaft mit SFA',
      'Enterprises · Universities · Cooperatives · Public Sector': 'Unternehmen · Universitäten · Genossenschaften · Öffentlicher Sektor',
      'Start a Conversation': 'Gespräch starten',
      'Explore Product Suites': 'Produktsuiten entdecken',
      'Technology should simplify work, not complicate it. Since 2015, our focus has been building reliable, easy-to-adopt software that organizations and their teams trust every single day.': 'Technologie soll Arbeit vereinfachen, nicht verkomplizieren. Seit 2015 liegt unser Fokus auf verlässlicher, intuitiver Software, der Organisationen und ihre Teams jeden Tag vertrauen.',
      'Directors’ Desk': 'Aus Sicht der Geschäftsleitung',
      'SFA Technologies Pvt. Ltd. · Since 2015': 'SFA Technologies Pvt. Ltd. · Seit 2015',
      'ISO 9001:2008 & ISO 27001:2013 Certified · Est. 2015': 'Zertifiziert nach ISO 9001:2008 & ISO 27001:2013 · Seit 2015',
      'School Software': 'Schulsoftware',
      'School Education Management': 'Schulverwaltungssoftware',
      'Finance & Accounting': 'Finanzen & Rechnungswesen',
      'Finance Management System': 'Finanzmanagementsystem',
      'Higher Education ERP': 'Hochschul-ERP',
      'Workforce & Payroll': 'Personal & Gehalt',
      'HRMS & Payroll Solutions': 'HRMS- & Gehaltslösungen',
      'Environment & Forestry': 'Umwelt & Forstwirtschaft',
      'Forest ERP': 'Forst-ERP',
      'Dairy & Cooperatives': 'Molkerei & Genossenschaften',
      'Cooperative Dairy ERP': 'Molkereigenossenschafts-ERP',
      'Horticulture & Nursery': 'Gartenbau & Baumschule',
      'e-Nursery Management': 'e-Baumschulverwaltung',
      'Seed Supply & Tracking': 'Saatgut-Rückverfolgung',
      'Seedtrace Management': 'Seedtrace-Management',
      'Agriculture & Farming': 'Landwirtschaft & Agrar',
      'Agriculture ERP': 'Agrar-ERP',
      'Assets & Infrastructure': 'Anlagen & Infrastruktur',
      'Asset Management System': 'Anlagenmanagementsystem',
      'Safety & Compliance': 'Sicherheit & Compliance',
      'e-Work Permit System': 'e-Arbeitsgenehmigungssystem',
      'Sports & Tournaments': 'Sport & Turniere',
      'Sports Management System': 'Sportmanagementsystem',
      'Legal & Case Tracking': 'Recht & Fallverfolgung',
      'Legal Cases Monitoring': 'Rechtsfall-Überwachung',
      'Banking & Operations': 'Bankwesen & Betrieb',
      'Bankers Management System': 'Bankbetriebssystem',
      'AI & ML': 'KI & ML',
      'Cloud': 'Cloud',
      'Hybrid Cloud': 'Hybrid Cloud',
      'Business Intelligence & AI Analytics': 'Business Intelligence & KI-Analysen',
      'Web & Mobile App Development': 'Web- & Mobile-App-Entwicklung',
      'Connect with our engineering & advisory team.': 'Sprechen Sie mit unserem Engineering- und Beratungsteam.',
      'Have an institutional tender (RFP — Request for Proposal), ERP rollout, System Integration project, or product demo request? Reach out directly.': 'Planen Sie eine Ausschreibung (RFP), eine ERP-Einführung, ein Systemintegrationsprojekt oder eine Produktdemo? Kontaktieren Sie uns direkt.',
      'Have a project or demo in mind? Share your requirements below and our team will connect with you.': 'Sie planen ein Projekt oder wünschen eine Demo? Teilen Sie uns Ihre Anforderungen unten mit – wir melden uns bei Ihnen.',
      'Address': 'Adresse',
      'Leadership & Visionary Promoters': 'Geschäftsführung & Gründerteam',
      'Decades of combined e-Governance, global corporate delivery, and operational leadership guiding SFA Technologies.': 'Jahrzehntelange Erfahrung in E-Government, internationaler Projektabwicklung und operativer Führung leitet SFA Technologies.',
      'Founder Director & CEO': 'Gründungsdirektor & CEO',
      'Himanshu Trivedi': 'Himanshu Trivedi',
      'Himanshu Trivedi is the Founder Director & CEO and one of the core promoters of SFA Technologies. Holding Masters and PhD degrees in Computer Science, he brings over 25 years of experience in e-Governance—spearheading transformative IT deployments across dairy cooperatives, education boards, forestry, agriculture, and state government departments.': 'Himanshu Trivedi ist Gründungsdirektor und CEO von SFA Technologies. Mit Master- und Doktortitel in Informatik verfügt er über mehr als 25 Jahre Erfahrung im E-Government und leitete wegweisende IT-Projekte für Molkereigenossenschaften, Bildungsbehörden, Forstwirtschaft, Landwirtschaft und öffentliche Einrichtungen.',
      'Experience & Highlights': 'Erfahrung & Schwerpunkte',
      'Founder & Director of SFA Technologies Pvt. Ltd.': 'Gründer und Direktor von SFA Technologies Pvt. Ltd.',
      '25+ years experience leading large-scale e-Governance IT implementations': 'Über 25 Jahre Erfahrung in groß angelegten E-Government-IT-Projekten',
      'Involved in 50+ mission-critical projects across Education, Forestry, Dairy, Healthcare & Agriculture': 'Beteiligt an über 50 geschäftskritischen Projekten in Bildung, Forstwirtschaft, Molkerei, Gesundheit & Agrar',
      'Chief mentor driving quality delivery and operational administration': 'Zentraler Mentor für Qualitätslieferung und operative Unternehmensführung',
      'Director & Founder Member': 'Direktorin & Gründungsmitglied',
      'Richa Khanna': 'Richa Khanna',
      'Richa Khanna is Director & Founder Member of SFA Technologies. Beginning her career at HCL Technologies, she brings deep expertise in solution re-engineering, global client delivery, and technology diversification across enterprise software and services.': 'Richa Khanna ist Direktorin und Gründungsmitglied von SFA Technologies. Nach ihrem Karrierestart bei HCL Technologies bringt sie umfassende Expertise in Solution Re-Engineering, internationaler Projektsteuerung und technologischer Diversifizierung mit.',
      'Founder Member & Director with Masters in Project & Operations Management': 'Gründungsmitglied & Direktorin mit Masterabschluss in Projekt- & Operations-Management',
      '15+ years leading domestic and international corporate enterprise engagements': 'Über 15 Jahre Führungserfahrung in nationalen und internationalen Enterprise-Projekten',
      'Former engineering & solution re-engineering background with HCL Technologies': 'Frühere Tätigkeit im Engineering und Solution Re-Engineering bei HCL Technologies',
      'Champions emerging technology adoption and strategic diversification': 'Treibt die Einführung neuer Technologien und strategische Weiterentwicklung voran',
      'Core Technical & Delivery Leadership': 'Technisches & operatives Kernteam',
      'Experienced technology architects, operations directors, and e-Governance delivery heads turning complex roadmaps into reliable software.': 'Erfahrene Technologie-Architekten, Operations-Leiter und Projektleiter setzen komplexe Vorhaben in verlässliche Software um.',
      'General Manager — Operations': 'General Manager — Operations',
      'Mridula Sinha': 'Mridula Sinha',
      'Mridula Sinha serves as General Manager (Operations) at SFA Technologies, bringing more than two decades of IT operational mastery—aligning project teams, client stakeholders, and SLA execution across enterprise engagements.': 'Mridula Sinha ist General Manager (Operations) bei SFA Technologies und bringt über zwei Jahrzehnte Erfahrung im IT-Betrieb ein – mit präzisem Zusammenspiel von Projektteams, Kunden und SLA-Einhaltung.',
      'General Manager (Operations) with Masters Degree in Management': 'General Manager (Operations) mit Masterabschluss in Management',
      '20+ years of comprehensive leadership across the IT services domain': 'Über 20 Jahre umfassende Führungserfahrung im Bereich IT-Dienstleistungen',
      'Specializes in client relationship management, team motivation, and precision delivery': 'Spezialisiert auf Kundenbetreuung, Teamführung und termingerechte Umsetzung',
      'Chief Technology Officer (CTO)': 'Chief Technology Officer (CTO)',
      'Dr. Utkarsh Seetha': 'Dr. Utkarsh Seetha',
      'Dr. Utkarsh Seetha leads technical strategy and architecture as CTO at SFA Technologies. Having worked across global leaders including Microsoft, HCL, and Infosys, he architects secure, high-availability SI and ERP platforms.': 'Dr. Utkarsh Seetha leitet als CTO die technische Strategie und Architektur bei SFA Technologies. Nach Stationen bei Microsoft, HCL und Infosys entwirft er sichere, hochverfügbare SI- und ERP-Plattformen.',
      'PhD in Information Technology (2004) with 20+ years technical experience': 'Promotion in Informationstechnologie (2004) mit über 20 Jahren Technologieerfahrung',
      'Prior enterprise architecture roles across Microsoft, HCL, and Infosys': 'Frühere Enterprise-Architektur-Rollen bei Microsoft, HCL und Infosys',
      'Proven specialist in large-scale e-Governance System Integration projects': 'Ausgewiesener Spezialist für groß angelegte E-Government-Systemintegrationen',
      'Head — Projects Department': 'Leitung — Projektmanagement',
      'Sambhav Jain': 'Sambhav Jain',
      'Sambhav Jain heads project delivery at SFA Technologies. Combining B.Tech (IT) and MBA foundations, he has successfully stewarded 20+ e-Governance platforms from requirements discovery through statewide go-live.': 'Sambhav Jain leitet die Projektumsetzung bei SFA Technologies. Mit B.Tech (IT) und MBA begleitete er bereits über 20 E-Government-Plattformen von der Anforderungsanalyse bis zum erfolgreichen Go-live.',
      'Head of Projects Department holding B.Tech (IT) and MBA degrees': 'Leiter der Projektabteilung mit Abschlüssen in B.Tech (IT) und MBA',
      'Delivered 20+ full-lifecycle e-Governance and institutional projects': 'Über 20 E-Government- und Institutionsprojekte über den gesamten Lebenszyklus umgesetzt',
      'Dedicated to on-time project milestones, customer satisfaction, and team mentorship': 'Fokussiert auf Termintreue, Kundenzufriedenheit und Team-Mentoring',
      'Grow your career the way you feel.': 'Gestalten Sie Ihre Karriere nach Ihren Stärken.',
      'Be a part of the SFA Family—work on impactful statewide digital platforms, enterprise ERP suites, and modern cloud/AI systems.': 'Werden Sie Teil des SFA-Teams – arbeiten Sie an wirkungsvollen digitalen Plattformen, Enterprise-ERP-Lösungen und modernen Cloud-/KI-Systemen.',
      'View Open Positions': 'Offene Stellen ansehen',
      'Open Positions': 'Offene Stellen',
      'Current Hiring Openings': 'Aktuelle Stellenangebote',
      'Click any role below to inspect responsibilities and submit your application.': 'Klicken Sie unten auf eine Position, um Aufgaben einzusehen und sich direkt zu bewerben.',
      'Senior .NET Core Developer': 'Senior .NET Core Entwickler (m/w/d)',
      '4+ Years Experience · Bhopal (On-Site)': '4+ Jahre Erfahrung · Bhopal (Vor Ort)',
      '(03 Open Roles)': '(03 offene Stellen)',
      'Lead architecture and backend engineering for high-volume e-Governance portals and enterprise ERP microservices built on .NET Core, C#, REST APIs, and SQL Server / PostgreSQL.': 'Leitung von Architektur und Backend-Entwicklung für leistungsstarke Portale und ERP-Microservices auf Basis von .NET Core, C#, REST-APIs und SQL Server / PostgreSQL.',
      'Apply for This Role': 'Für diese Stelle bewerben',
      'Junior .NET Core Developer': 'Junior .NET Core Entwickler (m/w/d)',
      '1–3 Years Experience · Bhopal (On-Site)': '1–3 Jahre Erfahrung · Bhopal (Vor Ort)',
      '(02 Open Roles)': '(02 offene Stellen)',
      'Build clean, maintainable modules, database stored procedures, and API endpoints alongside senior architects across Education, Finance, and HRMS suites.': 'Entwicklung sauberer Module, Datenbankprozeduren und API-Endpunkte gemeinsam mit Senior-Architekten für Bildungs-, Finanz- und HR-Systeme.',
      'Senior Business Analyst': 'Senior Business Analyst (m/w/d)',
      '4+ Years Experience · Government / Enterprise Domain': '4+ Jahre Erfahrung · Öffentlicher Sektor / Enterprise',
      'Lead SRS documentation, department requirement gathering, process re-engineering workshops, UAT coordination, and stakeholder sign-offs for enterprise projects.': 'Erstellung von Lastenheften (SRS), Anforderungserhebung, Prozessworkshops, UAT-Koordination und Abnahmen für Enterprise-Projekte.',
      'Web Designer': 'Webdesigner / UI-UX Designer (m/w/d)',
      '2+ Years Experience · UI/UX, HTML5, CSS3 & Modern Systems': '2+ Jahre Erfahrung · UI/UX, HTML5, CSS3 & moderne Systeme',
      '(01 Open Role)': '(01 offene Stelle)',
      'Craft responsive, accessible dashboards, institutional portals, and intuitive workflows with modern HTML, CSS, Figma, and design-system discipline.': 'Gestaltung responsiver, barrierefreier Dashboards, Portale und intuitiver Nutzerführung mit modernem HTML, CSS, Figma und klaren Design-Systemen.',
      'QA / QC Engineer': 'QA / Test-Ingenieur (m/w/d)',
      '2+ Years Experience · Manual + Automation Testing': '2+ Jahre Erfahrung · Manuelle & automatisierte Tests',
      'Own functional verification, security regression checks, performance QA, and release sign-off across web applications and Android mobile suites.': 'Verantwortung für Funktionstests, Sicherheits- und Regressionstests, Performance-QA und Release-Freigaben über Web- und Android-Apps.',
      'Culture & Values': 'Kultur & Werte',
      'What lets us thrive together': 'Was uns gemeinsam stark macht',
      'Employee Friendly Work Culture': 'Mitarbeiterfreundliche Arbeitskultur',
      'We foster trust, cooperation, safety, risk-taking support, accountability, and shared purpose across every engineering and project team.': 'Wir fördern Vertrauen, Zusammenarbeit, Sicherheit, Eigenverantwortung und gemeinsame Ziele in jedem Entwicklungs- und Projektteam.',
      'Transparency': 'Transparenz',
      'Open, honest communication between engineers, managers, and leadership—sharing clear expectations, feedback, and wins together.': 'Offene und ehrliche Kommunikation zwischen Entwicklern, Projektleitung und Management – mit klaren Erwartungen und gemeinsamem Erfolg.',
      'Continuous Support': 'Kontinuierliche Förderung',
      'We empower every team member with structured training, constructive feedback, and collaborative problem-solving on challenging missions.': 'Wir unterstützen jedes Teammitglied durch strukturierte Weiterbildungen, konstruktives Feedback und gemeinsame Problemlösung.',
      'Skill & Leadership Growth': 'Kompetenz- & Führungswachstum',
      'We encourage continuous growth in communication, problem-solving, ownership, integrity, time management, and technical mastery.': 'Wir fördern gezielt Kommunikation, Problemlösungskompetenz, Eigenverantwortung, Integrität, Zeitmanagement und technisches Können.',
      'Apply at SFA Technologies': 'Bewerbung bei SFA Technologies',
      'Role': 'Position',
      'Email *': 'E-Mail *',
      'Resume / LinkedIn / Portfolio Link': 'Lebenslauf / LinkedIn / Portfolio-Link',
      'Application submitted! Our HR team will reach out soon.': 'Bewerbung eingereicht! Unser HR-Team meldet sich in Kürze bei Ihnen.',
      'Submit Application': 'Bewerbung absenden',
      'Events & Happenings': 'Veranstaltungen & Einblicke',
      'Celebrating milestones, annual awards, cultural festivities, and everyday engineering culture inside SFA Technologies Pvt. Ltd.': 'Meilensteine, jährliche Auszeichnungen, kulturelle Feste und Teamalltag bei SFA Technologies Pvt. Ltd.',
      'Join Our Team': 'Teil des Teams werden',
      'Life at SFA Bhopal': 'Arbeitsalltag bei SFA Bhopal',
      'Moments, Milestones & Celebrations': 'Momente, Meilensteine & Feiern',
      'All (27)': 'Alle (27)',
      'Office': 'Büro',
      'Team': 'Team',
      'Celebrations': 'Feiern',
      'Awards': 'Auszeichnungen',
      'Annual Award @ 2023': 'Jahresauszeichnung @ 2023',
      'Annual Award Ceremony @ SFA Technologies': 'Jährliche Preisverleihung @ SFA Technologies',
      'Diwali 2023 Celebration @ SFA Technologies': 'Diwali-Feier 2023 @ SFA Technologies',
      'Diwali Festival Lights @ SFA Technologies': 'Diwali-Lichterfest @ SFA Technologies',
      'HOLI 2023 Celebration @ SFA Technologies': 'Holi-Feier 2023 @ SFA Technologies',
      'Diwali Team Gathering @ SFA Technologies': 'Diwali-Teamtreffen @ SFA Technologies',
      'Diwali Cultural Evening @ SFA Technologies': 'Kultureller Diwali-Abend @ SFA Technologies',
      'Chandrayaan-3 Moon Landing Celebration @ SFA Technologies': 'Feier zur Chandrayaan-3-Mondlandung @ SFA Technologies',
      'Independence Day (15th Aug) @ SFA Technologies': 'Unabhängigkeitstag (15. Aug.) @ SFA Technologies',
      'Leadership & Engineering Team @ SFA Technologies': 'Führungs- und Engineering-Team @ SFA Technologies',
      'SFA Delivery Squad @ SFA Bhopal': 'SFA-Projektteam @ Bhopal',
      'Strategy & Operations Collaboration @ SFA Technologies': 'Zusammenarbeit Strategie & Betrieb @ SFA Technologies',
      'Departmental Engineering Floor @ SFA Technologies': 'Entwicklungsabteilung @ SFA Technologies',
      'Project Presentation & Review Hall @ SFA Technologies': 'Präsentations- & Review-Raum @ SFA Technologies',
      'SFA Corporate Building — Kasturba Nagar, Bhopal': 'SFA-Unternehmensgebäude — Kasturba Nagar, Bhopal',
      'Engineering & Product Floor @ SFA Technologies': 'Engineering- & Produktbereich @ SFA Technologies',
      'Team Celebration & All-Hands Gathering @ SFA Technologies': 'Teamfeier & gemeinsames Treffen @ SFA Technologies',
      'New Office Wing Inauguration @ SFA Technologies': 'Eröffnung des neuen Bürotrakts @ SFA Technologies',
      'Leadership Address in Modern Office Wing @ SFA Technologies': 'Ansprache der Geschäftsleitung im neuen Bürotrakt',
      'Management & Engineering Leads @ SFA Technologies': 'Management & technische Leitung @ SFA Technologies',
      'e-Governance & CMMI-3 Exhibition Showcase': 'E-Government- & CMMI-3-Messeauftritt',
      'Solution Architecture Consultation @ Tech Expo': 'Architekturberatung auf der Tech Expo',
      'WordCamp Bhopal 2025 Panel Discussion': 'WordCamp Bhopal 2025 Podiumsdiskussion',
      'WordCamp Bhopal 2025 — SFA Sponsors': 'WordCamp Bhopal 2025 — SFA als Sponsor',
      'Speaker Felicitation @ WordCamp Bhopal 2025': 'Referentenehrung @ WordCamp Bhopal 2025',
      'STQC Certification Milestone for LCMS': 'STQC-Zertifizierungsmeilenstein für LCMS',
      'AI Hackathon — Innovate & Elevate': 'KI-Hackathon — Innovate & Elevate',
      'SFA Technologies Photo': 'Foto von SFA Technologies',
      'System Integration, ERP, Custom Software & Cloud Solutions.': 'Systemintegration, ERP, individuelle Software & Cloud-Lösungen.',
      'Empower your organization with end-to-end technology solutions by SFA Technologies—from architecture ideation to scalable production support.': 'Stärken Sie Ihre Organisation mit End-to-End-Technologielösungen von SFA Technologies – von der Architektur bis zum verlässlichen Produktivbetrieb.',
      "Let's Connect & Discuss": 'Kontakt aufnehmen & beraten lassen',
      'About Capabilities': 'Über unsere Kompetenzen',
      'From turnkey system integration and custom ERPs to cloud infrastructure and AI analytics, SFA engineers software built for everyday reliability.': 'Von schlüsselfertiger Systemintegration und individuellen ERPs bis zu Cloud-Infrastruktur und KI-Analysen entwickelt SFA Software für den täglichen Einsatz.',
      'Discuss Your Project': 'Projekt besprechen',
      'Turnkey, PPP (Public–Private Partnership), and BOOT (Build–Own–Operate–Transfer) models connecting legacy software, Enterprise Application Integration (EAI), and third-party APIs.': 'Turnkey-, PPP- und BOOT-Modelle zur Verbindung von Altsystemen, Enterprise Application Integration (EAI) und Drittanbieter-APIs.',
      'Learn More': 'Mehr erfahren',
      'Finance, Accounting, HRMS, Payroll, Dairy, Forestry, Education & Asset ERPs built for multi-department teams.': 'ERP-Lösungen für Finanzen, Buchhaltung, HR, Gehaltsabrechnung, Molkerei, Forstwirtschaft, Bildung & Anlagenverwaltung.',
      'Secure digital record systems where certificates, land records, and transactions stay verifiable, transparent, and protected from tampering.': 'Manipulationssichere digitale Registersysteme, in denen Zertifikate, Grundbuchdaten und Transaktionen nachvollziehbar bleiben.',
      'Reliable public, private, and hybrid State Data Center cloud hosting (SaaS, PaaS & IaaS) built for high uptime and security.': 'Zuverlässiges Public-, Private- und Hybrid-Cloud-Hosting (SaaS, PaaS & IaaS) für höchste Verfügbarkeit und Sicherheit.',
      'Fast responsive React web portals, offline-ready web apps, and Android/iOS field apps built with Flutter and React Native.': 'Schnelle responsive React-Webportale, offlinefähige Web-Apps sowie Android-/iOS-Apps mit Flutter und React Native.',
      'Central data warehouses, automated data sync, executive dashboards, and predictive analytics for real-time decisions.': 'Zentrale Data Warehouses, automatisierte Datensynchronisation, Management-Dashboards und prädiktive Analysen.',
      'Process & Quality Standards': 'Prozess- & Qualitätsstandards',
      'CMMI Level 3': 'CMMI Level 3',
      'STQC Certified': 'STQC-zertifiziert',
      'How We Work': 'Unsere Arbeitsweise',
      'Trusted execution across enterprises, universities, cooperatives, and government bodies.': 'Verlässliche Umsetzung für Unternehmen, Universitäten, Genossenschaften und öffentliche Einrichtungen.',
      'Step 01': 'Schritt 01',
      'Requirement Analysis': 'Anforderungsanalyse',
      'Map departmental workflows, compliance needs, and system architecture goals clearly from day one.': 'Abteilungsabläufe, Compliance-Vorgaben und Architekturziele vom ersten Tag an klar strukturieren.',
      'Step 02': 'Schritt 02',
      'Modular Engineering': 'Modulare Entwicklung',
      'Combine ready platforms with tailored code, secure APIs, and unified database design.': 'Bewährte Plattformen mit maßgeschneidertem Code, sicheren APIs und einheitlichem Datenbankdesign verbinden.',
      'Step 03': 'Schritt 03',
      'Quality & Security Audits': 'Qualitäts- & Sicherheitsaudits',
      'Verify performance, role governance, and audit compliance under CMMI Level 3 & ISO standards.': 'Prüfung von Performance, Rollenkonzepten und Revisionssicherheit nach CMMI Level 3 & ISO-Standards.',
      'Step 04': 'Schritt 04',
      'Rollout & Ongoing Support': 'Rollout & laufender Support',
      'Complete data migration, staff onboarding, and continuous support from our account teams.': 'Sichere Datenmigration, Mitarbeiterschulung und kontinuierliche Betreuung durch unsere Teams.',
      'System Integration on PPP & BOOT Models': 'Systemintegration nach PPP- & BOOT-Modellen',
      'End-to-end Turnkey, PPP (Public–Private Partnership), and BOOT (Build–Own–Operate–Transfer) project design, development, and maintenance unifying enterprise and e-Governance systems.': 'Durchgängige Konzeption, Entwicklung und Wartung schlüsselfertiger sowie PPP- und BOOT-Projekte zur Integration von Unternehmens- und E-Government-Systemen.',
      'All Services': 'Alle Leistungen',
      'Need a Custom Rollout?': 'Individuelle Einführung geplant?',
      'Connect with our solution architects for PPP/BOOT project scoping and multi-system integration.': 'Sprechen Sie mit unseren Lösungsarchitekten über PPP-/BOOT-Konzepte und Multi-System-Integration.',
      'Schedule Consultation': 'Beratung vereinbaren',
      'Capabilities': 'Kompetenzen',
      'Transform your operations using System Integration.': 'Abläufe modernisieren durch Systemintegration.',
      'Designed, developed, and delivered enterprise and public-sector System Integration platforms across diverse industries and organizations.': 'Konzeption und Umsetzung von Systemintegrationsplattformen für Unternehmen und den öffentlichen Sektor über viele Branchen hinweg.',
      'Legacy Old System Integration & Modernization': 'Integration & Modernisierung bestehender Altsysteme',
      'Enterprise Application Integration (EAI)': 'Enterprise Application Integration (EAI)',
      'Third-Party System & Tool Integration': 'Anbindung von Drittsystemen & Tools',
      'Business-to-Business (B2B) Automation': 'Business-to-Business (B2B)-Automatisierung',
      'Turnkey, Public–Private Partnership (PPP) & Build–Own–Operate–Transfer (BOOT)': 'Turnkey-, PPP- (ÖPP) & BOOT-Modelle',
      'Service Architecture': 'Service-Architektur',
      'Core System Integration Solutions': 'Zentrale Lösungen zur Systemintegration',
      'Clean API connections and smooth data exchange across multiple software vendors.': 'Saubere API-Schnittstellen und reibungsloser Datenaustausch zwischen verschiedenen Systemanbietern.',
      'Legacy Old System Integration': 'Integration von Altsystemen',
      'Integration of modern applications into existing outdated systems by establishing resilient communication channels and real-time sync bridges.': 'Anbindung moderner Anwendungen an bestehende Altsysteme über stabile Kommunikationskanäle und Echtzeit-Synchronisation.',
      'Unification of separate subsystems inside one business environment—connecting workflows and automating real-time data exchange.': 'Zusammenführung getrennter Teilsysteme in einer Umgebung – für vernetzte Abläufe und automatisierten Echtzeit-Datenaustausch.',
      'Third-Party System Integration': 'Drittanbieter-Systemintegration',
      'Extending platform capability rapidly with certified external gateways, biometric hardware, payment rails, and verification APIs.': 'Schnelle Funktionserweiterung durch zertifizierte Zahlungs-Gateways, biometrische Hardware und Prüf-APIs.',
      'Business-to-Business (B2B) Integration': 'Business-to-Business (B2B)-Integration',
      'Connecting digital systems across departments, suppliers, partners, and regulatory portals for paperless transaction exchange.': 'Digitale Vernetzung von Abteilungen, Lieferanten, Partnern und Behördenportalen für beleglosen Datenaustausch.',
      'Integration & Uptime Assurance': 'Integrations- & Verfügbarkeitsgarantie',
      'Reliable system connections, smooth hardware compatibility, and guaranteed service-level governance.': 'Stabile Schnittstellen, reibungslose Hardware-Anbindung und verlässliche Service-Level-Steuerung.',
      'Cross-Platform Sync': 'Plattformübergreifender Sync',
      'Real-time bridges linking legacy databases, field hardware, and central portals cleanly.': 'Echtzeit-Brücken zwischen Altdatenbanken, Außendienst-Hardware und zentralen Portalen.',
      'API Bridge Security': 'Sichere API-Schnittstellen',
      'Encrypted token-based exchange across payment rails, biometric devices, and gateways.': 'Verschlüsselter, tokenbasierter Datenaustausch über Zahlungswege, Biometrie-Geräte und Gateways.',
      'Turnkey & Ongoing Support': 'Turnkey & laufende Betreuung',
      'Structured rollout milestones, staff onboarding, and guaranteed ongoing maintenance.': 'Strukturierte Rollout-Meilensteine, Mitarbeiterschulung und garantierte laufende Wartung.',
      'ERP Services': 'ERP-Leistungen',
      'Comprehensive suite covering Finance, Accounting, Billing, HR, Payroll, Inventory, Assets, Sales, Operations & Warehouse Management.': 'Umfassende Suite für Finanzen, Buchhaltung, Abrechnung, HR, Gehalt, Lager, Anlagen, Vertrieb und Betriebsmanagement.',
      'Connect with our solution architects for module scoping, deployment timelines, and compliance needs.': 'Sprechen Sie mit unseren Lösungsarchitekten über Modulauswahl, Zeitpläne und Compliance-Anforderungen.',
      'Custom ERPs Built for Daily Operations.': 'Maßgeschneiderte ERPs für den täglichen Betrieb.',
      'Over 60 specialized ERP modules and systems successfully deployed across 20+ government departments, universities, and 10+ corporate organizations.': 'Über 60 spezialisierte ERP-Module erfolgreich eingeführt bei mehr als 20 öffentlichen Einrichtungen, Universitäten und über 10 Unternehmen.',
      'Finance, Accounting & Scheme Budget Monitoring': 'Finanzen, Buchhaltung & Budgetüberwachung',
      'HRMS & Automated Payroll': 'HRMS & automatisierte Gehaltsabrechnung',
      'Dairy Cow-to-Consumer, Agriculture & SeedTrace ERP': 'Molkerei-, Agrar- & SeedTrace-ERP',
      'Forest Procurement & e-Nursery Monitoring': 'Forstbeschaffung & e-Baumschul-Monitoring',
      'Warehouse, Inventory, Asset & e-Work Permit': 'Lager-, Bestands-, Anlagen- & e-Arbeitsgenehmigungs-ERP',
      'Explore Live Enterprise Products': 'Live-Enterprise-Produkte entdecken',
      'Core ERP Functional Modules': 'Zentrale ERP-Funktionsmodule',
      'Flexible ERP modules with role-based access and complete audit-ready tracking.': 'Flexible ERP-Module mit rollenbasierten Zugriffsrechten und vollständiger Revisionssicherheit.',
      'General Ledger': 'Hauptbuchhaltung',
      'Accounts Payable & Receivable': 'Kreditoren & Debitoren',
      'Asset & Cash Management': 'Anlagen- & Liquiditätsmanagement',
      'Banking & Vendor Management': 'Banking- & Lieferantenmanagement',
      'Profit Tracking & Reporting': 'Ergebnisverfolgung & Reporting',
      'HRMS Module': 'HRMS-Modul',
      'HR Database & Service Books': 'Personalakte & Stammdatenbank',
      'Recruitment & Onboarding': 'Recruiting & Onboarding',
      'Performance & Benefits': 'Leistungsbeurteilung & Benefits',
      'Time, Attendance & Leave': 'Arbeitszeit, Anwesenheit & Urlaub',
      'Transfers, Promotions & Employee Self-Service': 'Versetzungen, Beförderungen & Employee Self-Service',
      'Payroll Module': 'Gehaltsabrechnungs-Modul',
      'Time Tracking Integration': 'Zeiterfassungs-Integration',
      'Expense & Compensation Management': 'Spesen- & Vergütungsmanagement',
      'Tax & Statutory Filing': 'Steuer- & Meldewesen',
      'Payroll Analytics & Direct Deposit': 'Gehaltsanalysen & Direktüberweisung',
      'Deputation & Provident Fund (PF / EPF)': 'Abordnung & Vorsorgekassen (PF / EPF)',
      'Inventory Module': 'Lager- & Bestandsmodul',
      'Inventory Adjustment & Valuation': 'Bestandsanpassung & Bewertung',
      'Optimization & Stock Alerts': 'Bestandsoptimierung & Warnmeldungen',
      'Barcoding & Tagging / Scanning': 'Barcoding, Etikettierung & Scanning',
      'Product Categorization & Tracing': 'Produktkategorisierung & Rückverfolgung',
      'Vendor Managed Inventory': 'Lieferantengesteuerter Bestand (VMI)',
      'Projects Module': 'Projekt-Modul',
      'Plan, Schedule & Forecast': 'Planung, Terminierung & Prognose',
      'Resource Supply & Utilization': 'Ressourcenplanung & Auslastung',
      'Cost Management & Control': 'Kostenmanagement & Controlling',
      'Billing & Revenue Recognition': 'Abrechnung & Umsatzrealisierung',
      'Grant & Project Asset Management': 'Fördermittel- & Projektanlagenverwaltung',
      'Procurement Module': 'Beschaffungsmodul',
      'Supplier Management & Portal': 'Lieferantenmanagement & Portal',
      'Sourcing & Tendering Contracts': 'Ausschreibung & Vertragsvergabe',
      'Self-Service Procurement': 'Self-Service-Beschaffung',
      'Purchasing & Payables': 'Einkauf & Verbindlichkeiten',
      'Procurement Analytics': 'Beschaffungsanalysen',
      'Delivery & Governance Assurance': 'Liefer- & Governance-Sicherheit',
      'Engineered under CMMI Level 3, ISO 9001:2008, and ISO 27001:2013 practices for multi-department dependability.': 'Entwickelt nach CMMI Level 3, ISO 9001:2008 und ISO 27001:2013 für abteilungsübergreifende Zuverlässigkeit.',
      'Unified Workflows': 'Einheitliche Abläufe',
      'Single database linking Finance, HR, Payroll, Procurement, and Inventory seamlessly.': 'Eine gemeinsame Datenbank verbindet Finanzen, HR, Gehalt, Einkauf und Lager nahtlos.',
      'Statutory & Audit Trails': 'Compliance & Prüfprotokolle',
      'Built-in GST, TDS, GFR governance, approval logs, and tamper-ready reporting.': 'Integrierte Steuer-, Budget- und Genehmigungsprotokolle sowie prüffähige Berichte.',
      'Rollout & Guaranteed Support': 'Rollout & verlässlicher Support',
      'Structured data migration, staff training, and dedicated key account teams.': 'Strukturierte Datenmigration, Mitarbeiterschulung und feste Ansprechpartner.',
      'Secure mission-critical records with distributed, decentralized, and tamper-proof ledger infrastructure.': 'Schützen Sie geschäftskritische Datensätze mit verteilter, dezentraler und manipulationssicherer Ledger-Technologie.',
      'Connect with our blockchain architects to design verifiable credentials and tamper-proof ledgers.': 'Sprechen Sie mit unseren Blockchain-Architekten über prüffähige Nachweise und manipulationssichere Register.',
      'Tamper-Proof Digital Records Across Industries.': 'Manipulationssichere digitale Datensätze für jede Branche.',
      'Build secure, verifiable digital record systems for finance, banking, healthcare, IoT, supply chains, manufacturing, education certificates, and land records.': 'Sichere, prüfbare Registersysteme für Finanzen, Banken, Gesundheit, IoT, Lieferketten, Fertigung, Bildungszertifikate und Grundbücher.',
      'Shared, Tamper-Proof Record Systems': 'Gemeinsame, manipulationssichere Register',
      'End-to-End Encrypted Transactions': 'Ende-zu-Ende-verschlüsselte Transaktionen',
      'Permanent, Unchangeable Records': 'Dauerhafte, unveränderliche Datensätze',
      'Digital Certificates & Asset Tracking': 'Digitale Zertifikate & Asset-Tracking',
      'Secure Digital Identity Verification': 'Sichere digitale Identitätsprüfung',
      'Blockchain Platforms We Deliver': 'Unsere Blockchain-Plattformen',
      'Permissioned and public ledger frameworks matched to enterprise compliance.': 'Permissioned- und Public-Ledger-Frameworks passend zu Unternehmensrichtlinien.',
      'Permissioned Membership Identity Service': 'Berechtigungsbasierter Identitätsdienst',
      'Channel Privacy & Confidentiality': 'Kanalbezogene Vertraulichkeit & Datenschutz',
      'High-Throughput Efficient Processing': 'Hoher Durchsatz & effiziente Verarbeitung',
      'Modular Smart Chaincode Functionality': 'Modulare Smart-Chaincode-Funktionen',
      'Censorship-Resistant Smart Contracts': 'Zensurresistente Smart Contracts',
      'Transparent & Immutable Audit Trails': 'Transparente & unveränderliche Prüfpfade',
      'Decentralized Public Ledger Verification': 'Dezentrale Public-Ledger-Verifizierung',
      'Privacy-Preserving Transacting Parties': 'Datenschutzkonforme Transaktionspartner',
      'IBM Blockchain': 'IBM Blockchain',
      'Enterprise-Ready Managed Deployment': 'Enterprise-fähiges Managed Deployment',
      'Verifiable Trust Through Transparency': 'Nachprüfbares Vertrauen durch Transparenz',
      'Network-Isolated Data Privacy': 'Netzwerkisolierte Datensicherheit',
      'Built on Hyperledger Fabric 2.4': 'Auf Basis von Hyperledger Fabric 2.4',
      'Flexible Deployment Options': 'Flexible Bereitstellungsoptionen',
      'Record Security & Audit Trust': 'Datensicherheit & Revisionsvertrauen',
      'Encrypted verification, role-based access, and permanent record trails built for easy audits.': 'Verschlüsselte Verifizierung, rollenbasierter Zugriff und lückenlose Protokolle für einfache Audits.',
      'Permanent Records': 'Dauerhafte Datensätze',
      'Encrypted entries protect certificates, land records, and transactions from alteration.': 'Verschlüsselte Einträge schützen Zertifikate, Grundbuchdaten und Transaktionen vor Manipulation.',
      'Automated Rule Checks': 'Automatisierte Regelprüfung',
      'Built-in workflow rules with strict member permissions and verified access controls.': 'Integrierte Geschäftsregeln mit strengen Berechtigungen und verifizierten Zugriffskontrollen.',
      'Instant Verification': 'Sofortige Prüfung',
      'Tamper-evident audit histories ready for regulatory inspections and public trust.': 'Prüffähige Historien jederzeit bereit für Kontrollen und Transparenz.',
      'SaaS, PaaS, IaaS & Hybrid Cloud architectures built for resilience, elasticity, and institutional compliance.': 'SaaS-, PaaS-, IaaS- und Hybrid-Cloud-Architekturen für Ausfallsicherheit, Skalierbarkeit und Compliance.',
      'Connect with our cloud engineers to size SaaS, State Data Center, or Hybrid Cloud infrastructure.': 'Planen Sie gemeinsam mit unseren Cloud-Ingenieuren Ihre SaaS-, Rechenzentrums- oder Hybrid-Cloud-Infrastruktur.',
      'Public, Private & Hybrid Cloud Engineering.': 'Public-, Private- & Hybrid-Cloud-Engineering.',
      'Modernize legacy hosting with rapid elasticity, high availability, and hardened multi-tier security.': 'Modernisieren Sie bestehendes Hosting durch hohe Elastizität, Ausfallsicherheit und mehrstufige Sicherheit.',
      'Hardened Security & Automated Provisioning': 'Gehärtete Sicherheit & automatische Bereitstellung',
      'Resource Pooling & Multi-Region Resilience': 'Ressourcenbündelung & Multi-Region-Resilienz',
      'Rapid Elasticity & On-Demand Scaling': 'Schnelle Elastizität & Skalierung nach Bedarf',
      'Efficient Cost Governance & Quality Control': 'Effiziente Kostensteuerung & Qualitätskontrolle',
      'Access Securely from Anywhere': 'Sicherer Zugriff von überall',
      'Cloud Delivery Models': 'Cloud-Bereitstellungsmodelle',
      'Right-sized cloud topologies for corporate workloads and state data centers.': 'Passgenaue Cloud-Topologien für Unternehmens-Workloads und Rechenzentren.',
      'Subscription-Based Billing': 'Abo-basierte Abrechnung',
      'Automated Tenant Provisioning': 'Automatisierte Mandanten-Einrichtung',
      'Enterprise Data Isolation & Security': 'Strikt isolierte Mandantensicherheit',
      'Seamless Elasticity': 'Nahtlose Skalierbarkeit',
      'Big Data Analytics Pipelines': 'Big-Data-Analysepipelines',
      'Content & System Management': 'Content- & Systemmanagement',
      'Managed Middleware Services': 'Managed Middleware Services',
      'Database Admin & WAF Security': 'Datenbank-Admin & WAF-Schutz',
      'Rapid Web App Provisioning': 'Schnelle Web-App-Bereitstellung',
      'On-Demand Compute Scaling': 'Skalierbare Rechenleistung auf Abruf',
      'Platform Virtualization': 'Plattform-Virtualisierung',
      'Data Center & Disaster Recovery Upgrades': 'Rechenzentrums- & Notfallwiederherstellungs-Upgrades',
      'Private + Public Resource Pooling': 'Kombiniertes Private- & Public-Pooling',
      'Unified Infrastructure Governance': 'Einheitliche Infrastruktur-Steuerung',
      'On-Demand Self-Service Portal': 'Self-Service-Portal auf Abruf',
      'Workload Portability & Performance': 'Workload-Portabilität & Leistung',
      'Our Technology Benefits': 'Ihre Vorteile unserer Technologie',
      'Delivering cloud value through resilient infrastructure, strict data protection, and continuous monitoring.': 'Zuverlässiger Cloud-Mehrwert durch robuste Infrastruktur, strengen Datenschutz und 24/7-Überwachung.',
      'High Availability': 'Hohe Verfügbarkeit',
      'Load-balanced architecture built for peak enrollment, payroll, and portal surges.': 'Lastverteilte Architektur für Lastspitzen bei Portalen, Einschreibungen und Abrechnungen.',
      'ISO 27001 Hardening': 'ISO 27001 Härtung',
      'Firewall protection, SSL encryption, isolated tenants, and State Data Center compliance.': 'Firewall-Schutz, SSL-Verschlüsselung, Mandantentrennung und Rechenzentrums-Compliance.',
      'Backup & Recovery': 'Backup & Wiederherstellung',
      'Automated backups, disaster recovery drills, and 24/7 health monitoring.': 'Automatisierte Backups, Disaster-Recovery-Tests und Systemüberwachung rund um die Uhr.',
      'Customized, secure, and high-performance web portals and mobile apps engineered for modern field & executive users.': 'Maßgeschneiderte, sichere und performante Webportale sowie mobile Apps für Außendienst und Management.',
      'Connect with our web and mobile engineering leads for portal architecture or Android/iOS rollout planning.': 'Sprechen Sie mit unseren Web- und Mobile-Leads über Portal-Architektur oder Android-/iOS-Rollouts.',
      'Full-Stack Web & Cross-Platform Mobile Engineering.': 'Full-Stack-Web- & plattformübergreifende Mobile-Entwicklung.',
      'From offline-ready Progressive Web Apps to GPS-enabled Android/iOS enterprise applications built on proven frameworks.': 'Von offlinefähigen Progressive Web Apps bis zu GPS-gestützten Android-/iOS-Unternehmensanwendungen.',
      'Progressive Web Apps (PWA) with Offline Sync': 'Progressive Web Apps (PWA) mit Offline-Sync',
      'No-Code & Low-Code Rapid Portals': 'Schnelle No-Code- & Low-Code-Portale',
      'React, HTML5 & Web3 Responsive UIs': 'Responsive React-, HTML5- & Web3-Oberflächen',
      'Flutter, React Native & Native Android/iOS': 'Flutter, React Native & natives Android/iOS',
      'Hardened .NET Core, Laravel & Node.js APIs': 'Abgesicherte .NET Core-, Laravel- & Node.js-APIs',
      'Web & Mobile Solution Stacks': 'Web- & Mobile-Technologiestacks',
      'Proven technologies tailored for speed, offline reliability, and clean UX.': 'Bewährte Technologien für Tempo, Offline-Zuverlässigkeit und klare Nutzerführung.',
      'Progressive Web Apps (PWA)': 'Progressive Web Apps (PWA)',
      'Run Across Devices & Browsers': 'Lauffähig auf allen Geräten & Browsern',
      'Native App-Like Experience': 'Natives App-Erlebnis im Browser',
      'Offline Field Capability': 'Offline-Nutzung im Außendienst',
      'Fast Discovery & Installation': 'Schnell auffindbar & einfach installierbar',
      'Fully Responsive Layouts': 'Vollständig responsive Layouts',
      'No-Code / Low-Code': 'No-Code / Low-Code',
      'Visual Drag-and-Drop Workflows': 'Visuelle Drag-and-Drop-Workflows',
      'High Component Reusability': 'Hohe Wiederverwendbarkeit von Modulen',
      'Cross-Platform Mobility': 'Plattformübergreifende Mobilität',
      'Workflow Modeling & Rapid Prototyping': 'Workflow-Modellierung & schnelles Prototyping',
      'Web 3 & HTML5': 'Web 3 & HTML5',
      'Decentralized & Permissionless Flows': 'Dezentrale & offene Abläufe',
      'Smart Device (IoT) & AI Support': 'IoT-Geräte- & KI-Unterstützung',
      'Blockchain & Smart Contract Integration': 'Blockchain- & Smart-Contract-Integration',
      'Modern HTML5 Multi-Device Portals': 'Moderne HTML5-Multi-Device-Portale',
      'Cross-Platform Mobile': 'Plattformübergreifende Mobile-Apps',
      'Flutter Single-Codebase Apps': 'Flutter-Apps aus einer Codebasis',
      'React Native Enterprise UI': 'React Native Enterprise-UI',
      'Node.js Real-Time Sync Backends': 'Node.js Echtzeit-Sync-Backends',
      'Back-End Frameworks': 'Backend-Frameworks',
      'ASP.NET Core Microservices': 'ASP.NET Core Microservices',
      'Laravel & CakePHP': 'Laravel & CakePHP',
      'Ruby on Rails & Meteor': 'Ruby on Rails & Meteor',
      'Front-End Frameworks': 'Frontend-Frameworks',
      'React & TypeScript': 'React & TypeScript',
      'Angular Enterprise Apps': 'Angular Enterprise-Apps',
      'Modern CSS & Bootstrap 5': 'Modernes CSS & Bootstrap 5',
      'App Speed & Cross-Device Quality': 'App-Geschwindigkeit & Gerätequalität',
      'Engineered for mobile field workers, fast page loads, and hardened API authentication.': 'Entwickelt für mobile Einsatzteams, kurze Ladezeiten und sichere API-Authentifizierung.',
      'Offline-Ready Speed': 'Offlinefähige Geschwindigkeit',
      'Progressive caching keeps field attendance, surveys, and inspections working anywhere.': 'Intelligentes Caching hält Erfassungen, Umfragen und Inspektionen überall funktionsfähig.',
      'Unified Web & Mobile Apps': 'Einheitliche Web- & Mobile-Apps',
      'Consistent Android, iOS, and responsive web UI with faster feature updates.': 'Konsistente Oberflächen auf Android, iOS und im Web mit schnellen Feature-Updates.',
      'Secure App & API Protection': 'Sicherer App- & API-Schutz',
      'Role-based access, OTP & two-step verification, and encrypted data exchange.': 'Rollenbasierter Zugriff, OTP-/Zwei-Faktor-Prüfung und verschlüsselter Datenaustausch.',
      'AI-driven Business Intelligence capabilities to unify data silos, visualize KPIs, and forecast operational outcomes.': 'KI-gestützte Business-Intelligence-Lösungen zur Vereinheitlichung von Datensilos, KPI-Visualisierung und Prognose.',
      'Connect with our BI & AI specialists to build executive command dashboards and predictive reports.': 'Sprechen Sie mit unseren BI- & KI-Spezialisten über Management-Dashboards und prädiktive Berichte.',
      'Actionable Decisions Powered by AI & BI Tools.': 'Fundierte Entscheidungen durch KI- & BI-Tools.',
      'Transform raw departmental records into live leadership dashboards, future forecasts, and instant alerts for unusual activity.': 'Verwandeln Sie Rohdaten in Live-Dashboards, Zukunftsprognosen und sofortige Warnungen bei Auffälligkeiten.',
      'Data Mining & Statistical Modelling': 'Data Mining & statistische Modellierung',
      'Enterprise Data Warehousing': 'Enterprise Data Warehousing',
      'Real-Time Executive Dashboards': 'Echtzeit-Management-Dashboards',
      'Interactive Visual Exploration (PowerBI / Tableau)': 'Interaktive Datenanalyse (PowerBI / Tableau)',
      'Connect Data Across Apps & Databases': 'Daten über Apps & Datenbanken hinweg verbinden',
      'Core BI Capabilities': 'Zentrale BI-Kompetenzen',
      'Turning scattered departmental data into clear forecasts and actionable insights.': 'Verteilte Abteilungsdaten in klare Prognosen und verwertbare Erkenntnisse verwandeln.',
      'Data Mining': 'Data Mining',
      'Cluster & Cohort Analysis': 'Cluster- & Kohortenanalyse',
      'Association Rule Mining': 'Assoziationsregel-Analyse',
      'Regression Modelling': 'Regressionsmodellierung',
      'Predictive & Pattern Recognition': 'Prognose- & Mustererkennung',
      'Advanced Analytics': 'Erweiterte Analysen',
      'Predictive & Forecasting Models': 'Prädiktive Prognosemodelle',
      'Augmented Self-Service BI': 'Erweiterte Self-Service-BI',
      'Sentiment & Feedback Analysis': 'Stimmungs- & Feedback-Analyse',
      'Network & Graph Analytics': 'Netzwerk- & Graph-Analysen',
      'Reporting & Governance': 'Reporting & Governance',
      'Role-Based Report Architecture': 'Rollenbasierte Berichtsarchitektur',
      'Centralized Metadata Management': 'Zentrales Metadaten-Management',
      'Interactive Visual Exploration': 'Interaktive visuelle Exploration',
      'Embedded Portal Analytics': 'Eingebettete Portal-Analysen',
      'Data Integration': 'Datenintegration',
      'Uniform Access Integration': 'Einheitliche Zugriffsintegration',
      'Cross-Application Data Sync Bridges': 'Anwendungsübergreifende Datensynchronisation',
      'Real-Time App Data Connectors': 'Echtzeit-App-Datenkonnektoren',
      'Live Central Data Sync': 'Zentrale Echtzeit-Synchronisation',
      'Analytics Accuracy & Data Readiness': 'Analysegenauigkeit & Datenreife',
      'Unified KPI governance across ERPs, legacy databases, and streaming operational reports.': 'Einheitliche KPI-Steuerung über ERPs, Altdatenbanken und Live-Berichte hinweg.',
      'Executive Command': 'Management-Cockpit',
      'Live drill-down dashboards across schemes, departments, campuses, and financials.': 'Live-Drill-Down-Dashboards über Programme, Abteilungen, Standorte und Finanzen.',
      'Warehouse Integrity': 'Warehouse-Integrität',
      'Automated data sync connecting multiple ERP tables without manual CSV work.': 'Automatisierte Datensynchronisation zwischen ERP-Tabellen ohne manuellen CSV-Export.',
      'Predictive Alerts': 'Prädiktive Warnungen',
      'Early variance notifications for duplicate bills, budget thresholds, and payroll checks.': 'Frühwarnungen bei Doppelbuchungen, Budgetschwellen und Gehaltsprüfungen.'
    }
  };

  var SFA_RICH_I18N = {
    'contact.heading': {
      en: 'Let&rsquo;s talk about <span class="sfa-heading-accent">your project</span>',
      hi: 'आइए <span class="sfa-heading-accent">आपके प्रोजेक्ट</span> पर बात करें',
      de: 'Sprechen wir über <span class="sfa-heading-accent">Ihr Projekt</span>'
    },
    'services.introTitle': {
      en: 'Smart IT solutions for <span class="sfa-heading-accent">growing organizations.</span>',
      hi: 'बढ़ते संगठनों के लिए <span class="sfa-heading-accent">स्मार्ट IT समाधान।</span>',
      de: 'Intelligente IT-Lösungen für <span class="sfa-heading-accent">wachsende Organisationen.</span>'
    },
    'services.capTitle': {
      en: 'Core Technology <span class="sfa-cta-accent">Capabilities</span>',
      hi: 'हमारी मुख्य <span class="sfa-cta-accent">तकनीकी क्षमताएँ</span>',
      de: 'Zentrale <span class="sfa-cta-accent">Technologiekompetenzen</span>'
    },
    'services.howTitle': {
      en: 'How we engineer &amp; <span class="sfa-heading-accent">deliver software</span>',
      hi: 'हम कैसे सॉफ़्टवेयर <span class="sfa-heading-accent">तैयार और डिलीवर करते हैं</span>',
      de: 'So entwickeln und liefern wir <span class="sfa-heading-accent">unsere Software</span>'
    },
    'about.howTitle': {
      en: 'How We <span class="sfa-heading-accent">Work</span>',
      hi: 'हम कैसे <span class="sfa-heading-accent">काम करते हैं</span>',
      de: 'Wie wir <span class="sfa-heading-accent">arbeiten</span>'
    },
    'about.journeyTitle': {
      en: 'A Decade of <span class="sfa-heading-accent">Digital Delivery</span>',
      hi: 'डिजिटल सेवाओं का <span class="sfa-heading-accent">एक दशक</span>',
      de: 'Ein Jahrzehnt <span class="sfa-heading-accent">digitaler Umsetzung</span>'
    },
    'about.ctaTitle': {
      en: 'Let&rsquo;s Work <span class="sfa-cta-accent">Together</span>',
      hi: 'आइए <span class="sfa-cta-accent">साथ मिलकर काम करें</span>',
      de: 'Lassen Sie uns <span class="sfa-cta-accent">gemeinsam starten</span>'
    },
    'home.aboutHeading': {
      en: 'About SFA<br>Technologies',
      hi: 'SFA Technologies<br>के बारे में',
      de: 'Über SFA<br>Technologies'
    },
    'home.zigTitle': {
      en: 'How We <span class="sfa-zig-accent">Build &amp; Deliver</span>',
      hi: 'हमारी <span class="sfa-zig-accent">निर्माण और डिलीवरी</span> प्रक्रिया',
      de: 'So <span class="sfa-zig-accent">entwickeln und liefern</span> wir unsere Lösungen'
    },
    'home.worksTitle': {
      en: 'Digital Solutions <span class="sfa-works-accent">Across Key Sectors</span>',
      hi: '<span class="sfa-works-accent">विभिन्न क्षेत्रों के लिए</span> डिजिटल समाधान',
      de: 'Digitale Lösungen <span class="sfa-works-accent">für zentrale Branchen</span>'
    },
    'privacy.visit': {
      en: 'Visit our websites at <strong class="sfa-privacy-domain">https://sfatechnologies.com</strong> or <strong class="sfa-privacy-domain">https://sfatechgroup.com</strong>, or any linked SFA portal.',
      hi: 'हमारी वेबसाइट <strong class="sfa-privacy-domain">https://sfatechnologies.com</strong> या <strong class="sfa-privacy-domain">https://sfatechgroup.com</strong> पर जाते हैं, या इससे जुड़े किसी भी SFA पोर्टल का इस्तेमाल करते हैं।',
      de: 'unsere Websites unter <strong class="sfa-privacy-domain">https://sfatechnologies.com</strong> oder <strong class="sfa-privacy-domain">https://sfatechgroup.com</strong> oder ein damit verknüpftes SFA-Portal besuchen.'
    },
    'privacy.exercise': {
      en: 'The easiest way to exercise your rights is by submitting a data subject access request or by contacting us directly at <a href="mailto:info@sfatechgroup.com" class="sfa-privacy-mail">info@sfatechgroup.com</a> or <a href="tel:07554279933" class="sfa-privacy-mail">0755-4279933</a>. We will consider and act upon any request in accordance with applicable data protection laws.',
      hi: 'इसका सबसे आसान तरीका है कि आप हमें सीधे <a href="mailto:info@sfatechgroup.com" class="sfa-privacy-mail">info@sfatechgroup.com</a> पर ईमेल करें या <a href="tel:07554279933" class="sfa-privacy-mail">0755-4279933</a> पर कॉल करें। लागू डेटा सुरक्षा नियमों के अनुसार हम आपके हर अनुरोध पर कार्रवाई करेंगे।',
      de: 'Am einfachsten erreichen Sie uns direkt per E-Mail an <a href="mailto:info@sfatechgroup.com" class="sfa-privacy-mail">info@sfatechgroup.com</a> oder telefonisch unter <a href="tel:07554279933" class="sfa-privacy-mail">0755-4279933</a>. Wir prüfen und bearbeiten jedes Anliegen gemäß den geltenden Datenschutzgesetzen.'
    }
  };

  var SFA_REVERSE_EN = {};
  ['hi', 'de'].forEach(function (lc) {
    var map = SFA_I18N[lc] || {};
    Object.keys(map).forEach(function (enKey) {
      SFA_REVERSE_EN[map[enKey]] = enKey;
    });
  });

  function applySfaLanguage(lang) {
    var next = (lang === 'hi' || lang === 'de') ? lang : 'en';
    safeSet(LANG_KEY, next);
    document.documentElement.lang = next;

    var codeEl = document.getElementById('nav-lang-code');
    if (codeEl) codeEl.textContent = next.toUpperCase();

    document.querySelectorAll('[data-lang-option]').forEach(function (opt) {
      var code = opt.getAttribute('data-lang-option');
      var sel = code === next;
      opt.classList.toggle('navbar-lang-option--active', sel);
      opt.setAttribute('aria-selected', sel ? 'true' : 'false');
      var st = opt.querySelector('.navbar-lang-status i');
      if (st) st.className = sel ? 'fa-solid fa-check navbar-lang-check' : 'fa-solid fa-arrow-right navbar-lang-hover-arrow';
    });

    var dict = SFA_I18N[next] || {};
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var tn;
    while ((tn = walker.nextNode())) {
      if (!tn.parentElement) continue;
      if (tn.parentElement.closest('script, style, #nav-lang-menu, [data-i18n-rich], [data-flip-words]')) continue;
      var raw = tn.nodeValue;
      var norm = raw.replace(/\s+/g, ' ').trim();
      if (!norm) continue;
      var enKey = tn._sfaKey || (SFA_I18N.hi[norm] !== undefined || SFA_I18N.de[norm] !== undefined ? norm : SFA_REVERSE_EN[norm]);
      if (!enKey) continue;
      tn._sfaKey = enKey;
      var lead = /^\s+/.test(raw) ? ' ' : '';
      var trail = /\s+$/.test(raw) ? ' ' : '';
      if (next === 'en') {
        tn.nodeValue = lead + enKey + trail;
      } else if (dict[enKey]) {
        tn.nodeValue = lead + dict[enKey] + trail;
      }
    }
    document.querySelectorAll('[data-i18n-rich]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-rich');
      var entry = SFA_RICH_I18N[key];
      if (entry && entry[next]) {
        el.innerHTML = entry[next];
      }
    });
    document.querySelectorAll('[data-flip-words]').forEach(function (el) {
      var attr = next === 'en' ? 'data-flip-words' : ('data-flip-words-' + next);
      var raw = el.getAttribute(attr) || el.getAttribute('data-flip-words') || '';
      var first = raw.split('|')[0];
      if (first) el.textContent = first.trim();
    });
    updateDynamicLastUpdated(next);
  }

  function updateDynamicLastUpdated(lang) {
    var nodes = document.querySelectorAll('[data-sfa-last-updated]');
    if (!nodes.length) return;
    var iso = SFA_SITE_UPDATED_ISO;
    if (document.lastModified) {
      var parsed = new Date(document.lastModified);
      if (!isNaN(parsed.getTime()) && parsed.getFullYear() >= 2025) {
        var modIso = parsed.getFullYear() + '-' + String(parsed.getMonth() + 1).padStart(2, '0') + '-' + String(parsed.getDate()).padStart(2, '0');
        if (modIso > iso) iso = modIso;
      }
    }
    var parts = iso.split('-');
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var locale = lang === 'hi' ? 'hi-IN' : lang === 'de' ? 'de-DE' : 'en-US';
    var prefix = lang === 'hi' ? 'अंतिम अपडेट: ' : lang === 'de' ? 'Zuletzt aktualisiert: ' : 'Last updated ';
    var formatted = iso;
    try {
      formatted = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(dt);
    } catch (_) {}
    nodes.forEach(function (el) {
      el.textContent = prefix + formatted;
    });
  }

  function pulseAnim(node, cls) {
    if (window.SfaAnim && typeof window.SfaAnim.pulse === 'function') {
      window.SfaAnim.pulse(node, cls);
    }
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }

  function safeSet(key, val) {
    try { window.localStorage.setItem(key, val); } catch (_) {}
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    safeSet(THEME_KEY, next);
    var btn = document.getElementById('theme-toggle-btn');
    var icon = document.getElementById('theme-toggle-icon');
    if (btn && icon) {
      var isLight = next === 'light';
      icon.className = 'fa-solid ' + (isLight ? 'fa-moon' : 'fa-sun') + ' navbar-theme-icon';
      btn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      btn.setAttribute('title', isLight ? 'Dark' : 'Light');
    }
  }

  function initSharedChrome() {
    var header = document.getElementById('site-navbar');
    if (!isProductsPage && header) {
      var lastScrolled = null;
      var headerTicking = false;
      var updateHeaderScroll = function () {
        headerTicking = false;
        var scrolled = window.scrollY > 24;
        if (scrolled !== lastScrolled) {
          lastScrolled = scrolled;
          header.classList.toggle('navbar-header--scrolled', scrolled);
        }
      };
      window.addEventListener('scroll', function () {
        if (!headerTicking) {
          headerTicking = true;
          window.requestAnimationFrame(updateHeaderScroll);
        }
      }, { passive: true });
      updateHeaderScroll();
    }

    // Right Slide-Over Drawer (unified across all 16 pages including products.html)
    var menuBtn = document.getElementById('nav-mobile-toggle');
    var drawer = document.getElementById('nav-mobile-drawer');
    var drawerClose = document.getElementById('nav-drawer-close');
    var drawerBackdrop = document.getElementById('nav-drawer-backdrop');

    function setDrawerOpen(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (drawerBackdrop) {
        drawerBackdrop.classList.toggle('is-open', open);
        drawerBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
      }
      if (menuBtn) {
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        setDrawerOpen(!drawer.classList.contains('is-open'));
      });
    }
    if (drawerClose) {
      drawerClose.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          setDrawerOpen(false);
        });
      });

      // Mark active route & auto-open parent accordion
      var pathParts = (window.location.pathname || '').split('/');
      var curFile = (pathParts[pathParts.length - 1] || 'index.html').toLowerCase();
      if (!curFile || curFile === '') curFile = 'index.html';
      drawer.querySelectorAll('[data-nav-route]').forEach(function (link) {
        var route = (link.getAttribute('data-nav-route') || '').toLowerCase();
        if (route === curFile) {
          link.classList.add('is-active');
          var subPanel = link.closest('.sfa-drawer-subpanel');
          if (subPanel && subPanel.id) {
            subPanel.classList.remove('is-hidden');
            var parentBtn = drawer.querySelector('[data-drawer-toggle="' + subPanel.id + '"]');
            if (parentBtn) {
              parentBtn.classList.add('is-open', 'is-active');
              parentBtn.setAttribute('aria-expanded', 'true');
            }
          }
        }
      });
    }

    // Drawer accordions (single-open mutual exclusion)
    var accordionBtns = document.querySelectorAll('[data-drawer-toggle]');
    accordionBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-drawer-toggle');
        var sub = document.getElementById(targetId);
        if (!sub) return;
        var willOpen = sub.classList.contains('is-hidden');

        accordionBtns.forEach(function (otherBtn) {
          var otherId = otherBtn.getAttribute('data-drawer-toggle');
          var otherSub = document.getElementById(otherId);
          if (otherBtn === btn) return;
          if (otherSub) otherSub.classList.add('is-hidden');
          otherBtn.classList.remove('is-open');
          otherBtn.setAttribute('aria-expanded', 'false');
        });

        sub.classList.toggle('is-hidden', !willOpen);
        btn.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        closeApplyModal();
        closeGalleryModal();
      } else if (e.key === 'ArrowLeft') {
        stepGalleryModal(-1);
      } else if (e.key === 'ArrowRight') {
        stepGalleryModal(1);
      }
    });

    // On standalone SFA pages (non-products), manage Language Switcher, Theme Toggle & Scroll-To-Top
    if (!isProductsPage) {
      applyTheme(safeGet(THEME_KEY) === 'dark' ? 'dark' : 'light');

      var savedLang = safeGet(LANG_KEY);
      if (savedLang === 'hi' || savedLang === 'de' || savedLang === 'en') {
        applySfaLanguage(savedLang);
      } else {
        applySfaLanguage('en');
      }

      var langWrap = document.getElementById('nav-lang-wrap');
      var langBtn = document.getElementById('nav-lang-btn');
      var langMenu = document.getElementById('nav-lang-menu');
      var langChevron = langBtn ? langBtn.querySelector('.navbar-lang-chevron') : null;

      function closeSfaLangMenu() {
        if (!langMenu || !langBtn) return;
        langMenu.classList.add('is-hidden');
        langBtn.classList.remove('navbar-lang-trigger--open');
        langBtn.setAttribute('aria-expanded', 'false');
        if (langChevron) langChevron.classList.remove('navbar-lang-chevron--open');
      }

      if (langBtn && langMenu) {
        langBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          var isHidden = langMenu.classList.toggle('is-hidden');
          langBtn.classList.toggle('navbar-lang-trigger--open', !isHidden);
          langBtn.setAttribute('aria-expanded', !isHidden ? 'true' : 'false');
          if (langChevron) langChevron.classList.toggle('navbar-lang-chevron--open', !isHidden);
        });

        langMenu.addEventListener('click', function (e) {
          var opt = e.target.closest('[data-lang-option]');
          if (!opt) return;
          var nextLang = opt.getAttribute('data-lang-option') || 'en';
          closeSfaLangMenu();
          applySfaLanguage(nextLang);
        });

        document.addEventListener('mousedown', function (e) {
          if (langWrap && !langWrap.contains(e.target)) closeSfaLangMenu();
        });

        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape') closeSfaLangMenu();
        });
      }

      var themeBtn = document.getElementById('theme-toggle-btn');
      if (themeBtn) {
        themeBtn.addEventListener('click', function () {
          var current = document.documentElement.getAttribute('data-theme');
          applyTheme(current === 'dark' ? 'light' : 'dark');
        });
      }

      // Scroll-to-Top circular progress + Reveal transitions
      var scrollBtn = document.getElementById('scroll-top-btn');
      var circle = document.getElementById('scroll-top-circle');
      var circumference = 2 * Math.PI * 20;
      if (scrollBtn && circle && scrollBtn.getAttribute('data-scroll-bound') !== '1') {
        scrollBtn.setAttribute('data-scroll-bound', '1');
        circle.style.strokeDasharray = String(circumference);
        var cachedDocH = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        var lastBtnVisible = null;
        var lastOffset = '';
        var scrollTicking = false;
        var measureDocH = function () {
          cachedDocH = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        };
        window.addEventListener('resize', measureDocH, { passive: true });
        window.addEventListener('load', measureDocH, { passive: true });
        var updateScroll = function () {
          scrollTicking = false;
          var y = window.scrollY;
          var visible = y > 260;
          if (visible !== lastBtnVisible) {
            lastBtnVisible = visible;
            scrollBtn.classList.toggle('is-visible', visible);
          }
          var ratio = cachedDocH > 0 ? Math.min(1, Math.max(0, y / cachedDocH)) : 0;
          var nextOffset = (circumference * (1 - ratio)).toFixed(2);
          if (nextOffset !== lastOffset) {
            lastOffset = nextOffset;
            circle.style.strokeDashoffset = nextOffset;
          }
        };
        window.addEventListener('scroll', function () {
          if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateScroll);
          }
        }, { passive: true });
        updateScroll();
        scrollBtn.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }
  }

  /* ── Home: Architectural Technology Mosaic + Rotating Fade ── */
  var SFA_TECH_CATALOG = [
    { name: 'Hyperledger Fabric', role: 'Blockchain', cats: 'blockchain', img: './assets/images/sfa/blog/bc1.png' },
    { name: 'NLP', role: 'AI Engine', cats: 'ai', img: './assets/images/sfa/blog/ai1.png' },
    { name: 'Generative AI', role: 'AI & Automation', cats: 'ai', img: './assets/images/sfa/blog/ai5.png' },
    { name: 'Node.js', role: 'Web & API', cats: 'web', img: './assets/images/sfa/blog/web1.png' },
    { name: 'React & Native', role: 'Web & Mobile UI', cats: 'web', img: './assets/images/sfa/blog/web2.png' },
    { name: '.NET Core', role: 'Enterprise Web', cats: 'web', img: './assets/images/sfa/blog/web3.png' },
    { name: 'Meteor', role: 'Full Stack', cats: 'web', img: './assets/images/sfa/blog/web4.png' },
    { name: 'Flutter', role: 'Cross-Platform', cats: 'web', img: './assets/images/sfa/blog/web5.png' },
    { name: 'Xcode', role: 'iOS Development', cats: 'web', img: './assets/images/sfa/blog/web6.png' },
    { name: 'Android Studio', role: 'Android Development', cats: 'web', img: './assets/images/sfa/blog/web7.png' },
    { name: 'Laravel', role: 'PHP Framework', cats: 'web', img: './assets/images/sfa/blog/web8.png' },
    { name: 'Angular', role: 'TypeScript UI', cats: 'web', img: './assets/images/sfa/blog/web9.png' },
    { name: 'Deep Learning', role: 'AI Technique', cats: 'ai', img: './assets/images/sfa/blog/ai2.png' },
    { name: 'Ethereum', role: 'Ledger Security', cats: 'blockchain', img: './assets/images/sfa/blog/bc2.png' },
    { name: 'Quant Overledger', role: 'Blockchain', cats: 'blockchain', img: './assets/images/sfa/blog/bc3.png' },
    { name: 'OpenAI', role: 'Autonomous AI', cats: 'ai', img: './assets/images/sfa/blog/ai4.png' },
    { name: 'SaaS Cloud', role: 'Cloud Solution', cats: 'cloud', img: './assets/images/sfa/blog/cloud1.png' },
    { name: 'Tableau', role: 'BI Analytics', cats: 'bi', img: './assets/images/sfa/blog/bi1.png' },
    { name: 'IaaS Cloud', role: 'Cloud Infrastructure', cats: 'cloud', img: './assets/images/sfa/blog/cloud2.png' },
    { name: 'PaaS Cloud', role: 'Cloud Platform', cats: 'cloud', img: './assets/images/sfa/blog/cloud3.png' },
    { name: 'Hybrid Cloud', role: 'Cloud Solution', cats: 'cloud', img: './assets/images/sfa/blog/cloud4.png' },
    { name: 'Power BI', role: 'BI Dashboards', cats: 'bi', img: './assets/images/sfa/blog/bi2.png' },
    { name: 'Edge Computing', role: 'Distributed', cats: 'cloud', img: './assets/images/sfa/blog/cloud6.png' },
    { name: 'Serverless', role: 'Backend Cloud', cats: 'cloud', img: './assets/images/sfa/blog/cloud5.png' }
  ];

  function initTechFilter() {
    var mosaic = document.getElementById('sfa-tech-mosaic');
    var btns = document.querySelectorAll('[data-tech-filter]');
    var tiles = Array.prototype.slice.call(document.querySelectorAll('.sfa-tech-tile[data-tech-slot]'));
    if (!mosaic || !tiles.length) return;

    var activeCat = 'all';
    var activePool = SFA_TECH_CATALOG.slice();
    var slotItems = tiles.map(function (_, idx) { return activePool[idx % activePool.length]; });
    var cursor = tiles.length;
    var waveOffset = 0;
    var rotateTimer = null;
    var filterGen = 0;

    tiles.forEach(function (tile) {
      tile.addEventListener('mouseenter', function () { tile._sfaPaused = true; });
      tile.addEventListener('mouseleave', function () { tile._sfaPaused = false; });
      tile.addEventListener('focusin', function () { tile._sfaPaused = true; });
      tile.addEventListener('focusout', function () { tile._sfaPaused = false; });
    });

    function writeTileDom(tile, item) {
      var inner = tile.querySelector('.sfa-tech-tile-inner');
      var img = tile.querySelector('.sfa-tech-icon-box img');
      var nameEl = tile.querySelector('.sfa-tech-name');
      var roleEl = tile.querySelector('.sfa-tech-role');
      tile.setAttribute('data-tech-cat', item.cats);
      if (inner) inner.classList.remove('is-fading');
      if (img) {
        img.src = item.img;
        img.alt = item.name;
      }
      if (nameEl) nameEl.textContent = item.name;
      if (roleEl) roleEl.textContent = item.role;
    }

    function swapSlotFade(slotIdx, item, delayMs) {
      var tile = tiles[slotIdx];
      if (!tile || !item) return;
      var inner = tile.querySelector('.sfa-tech-tile-inner');
      var gen = filterGen;

      if (!inner || prefersReducedMotion) {
        slotItems[slotIdx] = item;
        writeTileDom(tile, item);
        return;
      }

      window.setTimeout(function () {
        if (gen !== filterGen || tile._sfaPaused) return;
        inner.classList.add('is-fading');
        window.setTimeout(function () {
          if (gen !== filterGen) {
            inner.classList.remove('is-fading');
            return;
          }
          slotItems[slotIdx] = item;
          writeTileDom(tile, item);
          inner.classList.remove('is-fading');
        }, 280);
      }, delayMs || 0);
    }

    function pickRandomUnusedItem() {
      var available = activePool.filter(function (cand) {
        for (var i = 0; i < tiles.length; i++) {
          if (!tiles[i].classList.contains('is-hidden') && slotItems[i] && slotItems[i].name === cand.name) {
            return false;
          }
        }
        return true;
      });
      if (!available.length) return activePool[Math.floor(Math.random() * activePool.length)] || null;
      return available[Math.floor(Math.random() * available.length)];
    }

    var lastSwapped = -1;
    function startRotation() {
      if (rotateTimer) window.clearInterval(rotateTimer);
      if (prefersReducedMotion || activePool.length <= tiles.length) return;
      rotateTimer = window.setInterval(function () {
        if (document.hidden) return;
        var eligible = [];
        for (var i = 0; i < tiles.length; i++) {
          if (!tiles[i].classList.contains('is-hidden') && !tiles[i]._sfaPaused && i !== lastSwapped) {
            eligible.push(i);
          }
        }
        if (!eligible.length) return;
        var slotA = eligible[Math.floor(Math.random() * eligible.length)];
        lastSwapped = slotA;
        var nextA = pickRandomUnusedItem();
        if (nextA) swapSlotFade(slotA, nextA, 0);

        // Pick a second random tile from a different row/slot cleanly
        var rest = eligible.filter(function (idx) { return idx !== slotA; });
        if (rest.length) {
          var slotB = rest[Math.floor(Math.random() * rest.length)];
          var delay = 320 + Math.floor(Math.random() * 480);
          var nextB = pickRandomUnusedItem();
          if (nextB && nextB !== nextA) {
            lastSwapped = slotB;
            swapSlotFade(slotB, nextB, delay);
          }
        }
      }, 2200);
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-tech-filter') || 'all';
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        activePool = activeCat === 'all'
          ? SFA_TECH_CATALOG.slice()
          : SFA_TECH_CATALOG.filter(function (it) { return it.cats.split(',').indexOf(activeCat) !== -1; });

        mosaic.setAttribute('data-tech-filtered', activeCat === 'all' ? 'false' : 'true');
        filterGen += 1;
        cursor = tiles.length;
        waveOffset = 0;

        tiles.forEach(function (tile, idx) {
          var item = activePool[idx];
          if (item) {
            tile.classList.remove('is-hidden');
            writeTileDom(tile, item);
            slotItems[idx] = item;
            pulseSoftFade(tile);
          } else {
            tile.classList.add('is-hidden');
          }
        });
        startRotation();
      });
    });

    startRotation();
  }

  /* ── Careers: Accordion & Apply Modal ───────────────────── */
  function closeApplyModal() {
    var modal = document.getElementById('sfa-apply-modal');
    if (modal) {
      modal.classList.add('is-hidden');
      document.body.style.overflow = '';
    }
  }

  function initCareers() {
    document.querySelectorAll('[data-job-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.sfa-job-card');
        if (!card) return;
        var isOpen = card.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    var modal = document.getElementById('sfa-apply-modal');
    var roleInput = document.getElementById('apply-role-input');
    var modalTitle = document.getElementById('apply-modal-title');
    var closeBtn = document.getElementById('apply-modal-close');
    var form = document.getElementById('sfa-apply-form');
    var statusEl = document.getElementById('apply-form-status');

    document.querySelectorAll('[data-apply-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-apply-role') || 'Software Position';
        var lang = document.documentElement.lang || 'en';
        var dict = SFA_I18N[lang] || {};
        var translatedRole = dict[role] || role;
        if (roleInput) roleInput.value = translatedRole;
        if (modalTitle) {
          if (lang === 'hi') modalTitle.textContent = translatedRole + ' के लिए आवेदन करें';
          else if (lang === 'de') modalTitle.textContent = 'Bewerbung: ' + translatedRole;
          else modalTitle.textContent = 'Apply for ' + role;
        }
        if (statusEl) statusEl.classList.add('is-hidden');
        if (form) form.classList.remove('is-hidden');
        if (modal) {
          modal.classList.remove('is-hidden');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeApplyModal);
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) closeApplyModal(); });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (statusEl) statusEl.classList.remove('is-hidden');
        form.reset();
        window.setTimeout(closeApplyModal, 2200);
      });
    }
  }

  /* ── Custom Styled Select Dropdown (Contact Form) ──────── */
  function initCustomSelects() {
    var shells = document.querySelectorAll('.sfa-select-shell');
    if (!shells.length) return;

    var openShells = [];
    function closeAll(except) {
      openShells.forEach(function (s) {
        if (s === except) return;
        s.classList.remove('is-open');
        var btn = s.querySelector('.sfa-dropdown-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    shells.forEach(function (shell) {
      var select = shell.querySelector('select.sfa-select');
      if (!select || shell.classList.contains('is-enhanced')) return;

      openShells.push(shell);
      shell.classList.add('is-enhanced');
      select.setAttribute('tabindex', '-1');
      select.setAttribute('aria-hidden', 'true');

      var trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'sfa-dropdown-trigger';
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');

      var labelSpan = document.createElement('span');
      labelSpan.className = 'sfa-dropdown-text';
      trigger.appendChild(labelSpan);

      var chevron = document.createElement('i');
      chevron.className = 'fa-solid fa-chevron-down sfa-dropdown-chevron';
      chevron.setAttribute('aria-hidden', 'true');
      trigger.appendChild(chevron);

      var menu = document.createElement('div');
      menu.className = 'sfa-dropdown-menu';
      menu.setAttribute('role', 'listbox');

      var optionBtns = [];
      Array.prototype.forEach.call(select.options, function (opt, idx) {
        var optBtn = document.createElement('button');
        optBtn.type = 'button';
        optBtn.className = 'sfa-dropdown-option';
        optBtn.setAttribute('role', 'option');
        optBtn.setAttribute('data-idx', String(idx));

        var txt = document.createElement('span');
        txt.textContent = opt.textContent;
        optBtn.appendChild(txt);

        var chk = document.createElement('i');
        chk.className = 'fa-solid fa-check sfa-dropdown-check';
        chk.setAttribute('aria-hidden', 'true');
        optBtn.appendChild(chk);

        optBtn.addEventListener('click', function () {
          select.selectedIndex = idx;
          select.dispatchEvent(new Event('change', { bubbles: true }));
          syncSelection();
          shell.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        });

        optionBtns.push(optBtn);
        menu.appendChild(optBtn);
      });

      function syncSelection() {
        var idx = select.selectedIndex >= 0 ? select.selectedIndex : 0;
        var activeOpt = select.options[idx];
        labelSpan.textContent = activeOpt ? activeOpt.textContent : '';
        trigger.classList.toggle('has-value', idx > 0);
        optionBtns.forEach(function (btn, i) {
          btn.setAttribute('aria-selected', i === idx ? 'true' : 'false');
        });
      }

      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = !shell.classList.contains('is-open');
        closeAll(willOpen ? shell : null);
        shell.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });

      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          closeAll(shell);
          shell.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          var cur = optionBtns[select.selectedIndex] || optionBtns[0];
          if (cur) cur.focus();
        }
      });

      menu.addEventListener('keydown', function (e) {
        var focused = document.activeElement;
        var curIdx = optionBtns.indexOf(focused);
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          var next = optionBtns[Math.min(optionBtns.length - 1, curIdx + 1)];
          if (next) next.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          var prev = optionBtns[Math.max(0, curIdx - 1)];
          if (prev) prev.focus();
        } else if (e.key === 'Escape') {
          shell.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });

      var parentForm = select.closest('form');
      if (parentForm) {
        parentForm.addEventListener('reset', function () {
          window.setTimeout(syncSelection, 0);
        });
      }

      shell.appendChild(trigger);
      shell.appendChild(menu);
      shell._sfaSyncSelection = syncSelection;
      syncSelection();
    });

    document.addEventListener('click', function (e) {
      openShells.forEach(function (shell) {
        if (!shell.contains(e.target)) {
          shell.classList.remove('is-open');
          var btn = shell.querySelector('.sfa-dropdown-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeAll(null);
    });
  }

  /* ── Shared Reusable Inquiry Form (form.html / contact.html / products.html) ── */
  var SFA_INQUIRY_OPTIONS = [
    { val: 'General Inquiry', label: 'Select Service or Product' },
    { val: 'All 4 Core Products', label: 'All 4 Core Products' },
    { val: 'School Education Management System', label: 'School Education Management System' },
    { val: 'Integrated University Management System (IUMS)', label: 'Integrated University Management System (IUMS)' },
    { val: 'Budget & Finance Management System', label: 'Budget & Finance Management System' },
    { val: 'HR Bridge (HR & Payroll Management)', label: 'HR Bridge (HR & Payroll Management)' },
    { val: 'System Integration', label: 'System Integration (Turnkey / PPP / BOOT)' },
    { val: 'Custom ERP Solutions', label: 'Custom ERP Solutions' },
    { val: 'Block Chain Solutions', label: 'Block Chain Solutions' },
    { val: 'Cloud Solutions', label: 'Cloud Solutions (SaaS / PaaS / IaaS / Hybrid)' },
    { val: 'Web & Mobile App Development', label: 'Web & Mobile App Development' },
    { val: 'Business Intelligence', label: 'Business Intelligence & AI Analytics' }
  ];

  var SFA_INQUIRY_LOCALE = {
    en: {
      title: 'We\u2019ve been waiting for you !',
      nameLabel: 'Full Name *',
      namePh: 'Your Name',
      emailLabel: 'Work Email *',
      emailPh: 'name@organization.com',
      mobileLabel: 'Mobile Number *',
      mobilePh: '+91 98XXXXXXXX',
      companyLabel: 'Company / Organization *',
      companyPh: 'Ex: SFA Technologies Pvt. Ltd.',
      serviceLabel: 'Service / Product Interest',
      defaultOption: 'Select Service or Product',
      allProductsOption: 'All 4 Core Products',
      detailsLabel: 'Project Details *',
      detailsPh: 'Share your project scope, timelines, or demo request...',
      statusText: 'Thank you! Your inquiry has been received. Our team will connect with you shortly.',
      submitText: 'Submit Inquiry'
    },
    hi: {
      title: 'हमें आपका इंतज़ार था!',
      nameLabel: 'पूरा नाम *',
      namePh: 'आपका नाम',
      emailLabel: 'कार्य ईमेल *',
      emailPh: 'name@organization.com',
      mobileLabel: 'मोबाइल नंबर *',
      mobilePh: '+91 98XXXXXXXX',
      companyLabel: 'कंपनी / संगठन *',
      companyPh: 'उदाहरण: SFA Technologies Pvt. Ltd.',
      serviceLabel: 'सेवा / प्रोडक्ट चुनें',
      defaultOption: 'सेवा या प्रोडक्ट चुनें',
      allProductsOption: 'सभी 4 मुख्य प्रोडक्ट्स',
      detailsLabel: 'प्रोजेक्ट विवरण *',
      detailsPh: 'अपनी प्रोजेक्ट आवश्यकताएं, समय-सीमा या डेमो अनुरोध साझा करें...',
      statusText: 'धन्यवाद! आपकी पूछताछ प्राप्त हो गई है। हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
      submitText: 'पूछताछ भेजें'
    },
    de: {
      title: 'Wir freuen uns auf Ihre Anfrage!',
      nameLabel: 'Vollständiger Name *',
      namePh: 'Ihr Name',
      emailLabel: 'Geschäftliche E-Mail *',
      emailPh: 'name@organization.com',
      mobileLabel: 'Mobilnummer *',
      mobilePh: '+91 98XXXXXXXX',
      companyLabel: 'Unternehmen / Organisation *',
      companyPh: 'z. B. SFA Technologies Pvt. Ltd.',
      serviceLabel: 'Gewünschter Bereich',
      defaultOption: 'Leistung oder Produkt wählen',
      allProductsOption: 'Alle 4 Kernprodukte',
      detailsLabel: 'Projektdetails *',
      detailsPh: 'Teilen Sie uns Projektumfang, Zeitplan oder Demo-Wunsch mit...',
      statusText: 'Vielen Dank! Ihre Anfrage ist eingegangen. Unser Team meldet sich in Kürze bei Ihnen.',
      submitText: 'Anfrage senden'
    }
  };

  function setFieldLabelWithRequiredStar(lbl, text) {
    if (!lbl) return;
    var str = String(text || '');
    if (/\*\s*$/.test(str)) {
      lbl.textContent = '';
      lbl.appendChild(document.createTextNode(str.replace(/\s*\*\s*$/, '') + ' '));
      var star = document.createElement('span');
      star.className = 'sfa-required-star';
      star.setAttribute('aria-hidden', 'true');
      star.textContent = '*';
      lbl.appendChild(star);
    } else {
      lbl.textContent = str;
    }
  }

  function makeFormField(labelText, id, name, type, autocomplete, placeholder, required) {
    var wrap = document.createElement('div');
    var lbl = document.createElement('label');
    lbl.className = 'sfa-field-label';
    lbl.setAttribute('for', id);
    setFieldLabelWithRequiredStar(lbl, labelText);

    var input = document.createElement('input');
    input.id = id;
    input.name = name;
    input.type = type;
    if (autocomplete) input.setAttribute('autocomplete', autocomplete);
    if (required) input.required = true;
    input.placeholder = placeholder;
    input.className = 'sfa-input';

    wrap.appendChild(lbl);
    wrap.appendChild(input);
    return wrap;
  }

  function renderSharedInquiryForm() {
    var hosts = document.querySelectorAll('[data-sfa-inquiry-form]');
    if (!hosts.length) return;

    hosts.forEach(function (host, hostIdx) {
      if (host.getAttribute('data-form-mounted') === '1') return;
      host.setAttribute('data-form-mounted', '1');
      var suffix = hostIdx === 0 ? '' : '-' + (hostIdx + 1);

      var card = document.createElement('div');
      card.className = 'sfa-form-card';

      var head = document.createElement('div');
      head.className = 'sfa-form-head';
      var headInner = document.createElement('div');
      var title = document.createElement('h3');
      title.className = 'sfa-form-title font-editorial';
      title.textContent = SFA_INQUIRY_LOCALE.en.title;
      var rule = document.createElement('div');
      rule.className = 'sfa-form-rule';
      rule.setAttribute('aria-hidden', 'true');
      headInner.appendChild(title);
      headInner.appendChild(rule);
      head.appendChild(headInner);

      var form = document.createElement('form');
      form.id = 'sfa-inquiry-form' + suffix;
      form.className = 'sfa-form-stack';

      var row1 = document.createElement('div');
      row1.className = 'sfa-form-row-2';
      row1.appendChild(makeFormField(SFA_INQUIRY_LOCALE.en.nameLabel, 'inq-name' + suffix, 'name', 'text', 'name', SFA_INQUIRY_LOCALE.en.namePh, true));
      row1.appendChild(makeFormField(SFA_INQUIRY_LOCALE.en.emailLabel, 'inq-email' + suffix, 'email', 'email', 'email', SFA_INQUIRY_LOCALE.en.emailPh, true));

      var row2 = document.createElement('div');
      row2.className = 'sfa-form-row-2';
      row2.appendChild(makeFormField(SFA_INQUIRY_LOCALE.en.mobileLabel, 'inq-mobile' + suffix, 'mobile', 'tel', 'tel', SFA_INQUIRY_LOCALE.en.mobilePh, true));
      row2.appendChild(makeFormField(SFA_INQUIRY_LOCALE.en.companyLabel, 'inq-company' + suffix, 'company', 'text', 'organization', SFA_INQUIRY_LOCALE.en.companyPh, true));

      var serviceGroup = document.createElement('div');
      var serviceLbl = document.createElement('label');
      serviceLbl.className = 'sfa-field-label';
      serviceLbl.setAttribute('for', 'inq-service' + suffix);
      serviceLbl.textContent = SFA_INQUIRY_LOCALE.en.serviceLabel;
      var shell = document.createElement('div');
      shell.className = 'sfa-select-shell';
      var select = document.createElement('select');
      select.id = 'inq-service' + suffix;
      select.name = 'service';
      select.className = 'sfa-input sfa-select';
      SFA_INQUIRY_OPTIONS.forEach(function (opt) {
        var o = document.createElement('option');
        o.value = opt.val;
        o.textContent = opt.label;
        select.appendChild(o);
      });
      var arrow = document.createElement('i');
      arrow.className = 'fa-solid fa-chevron-down sfa-select-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      shell.appendChild(select);
      shell.appendChild(arrow);
      serviceGroup.appendChild(serviceLbl);
      serviceGroup.appendChild(shell);

      var msgGroup = document.createElement('div');
      msgGroup.className = 'sfa-form-msg-group';
      var msgLbl = document.createElement('label');
      msgLbl.className = 'sfa-field-label';
      msgLbl.setAttribute('for', 'inq-message' + suffix);
      setFieldLabelWithRequiredStar(msgLbl, SFA_INQUIRY_LOCALE.en.detailsLabel);
      var msgArea = document.createElement('textarea');
      msgArea.id = 'inq-message' + suffix;
      msgArea.name = 'message';
      msgArea.required = true;
      msgArea.placeholder = SFA_INQUIRY_LOCALE.en.detailsPh;
      msgArea.className = 'sfa-input sfa-textarea';
      msgGroup.appendChild(msgLbl);
      msgGroup.appendChild(msgArea);

      var statusBox = document.createElement('div');
      statusBox.id = 'sfa-inquiry-status' + suffix;
      statusBox.className = 'sfa-form-status is-hidden';
      var statusIcon = document.createElement('i');
      statusIcon.className = 'fa-solid fa-circle-check';
      statusIcon.setAttribute('aria-hidden', 'true');
      var statusSpan = document.createElement('span');
      statusSpan.textContent = SFA_INQUIRY_LOCALE.en.statusText;
      statusBox.appendChild(statusIcon);
      statusBox.appendChild(statusSpan);

      var submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.className = 'btn-primary-pill';
      var submitSpan = document.createElement('span');
      submitSpan.textContent = SFA_INQUIRY_LOCALE.en.submitText;
      var submitIcon = document.createElement('i');
      submitIcon.className = 'fa-solid fa-arrow-right';
      submitIcon.setAttribute('aria-hidden', 'true');
      submitBtn.appendChild(submitSpan);
      submitBtn.appendChild(submitIcon);

      form.appendChild(row1);
      form.appendChild(row2);
      form.appendChild(serviceGroup);
      form.appendChild(msgGroup);
      form.appendChild(statusBox);
      form.appendChild(submitBtn);

      card.appendChild(head);
      card.appendChild(form);
      host.textContent = '';
      host.appendChild(card);
    });
  }

  function syncInquiryFormLocale(langCode) {
    var code = (langCode === 'hi' || langCode === 'de') ? langCode : 'en';
    var copy = SFA_INQUIRY_LOCALE[code] || SFA_INQUIRY_LOCALE.en;
    document.querySelectorAll('[data-sfa-inquiry-form]').forEach(function (host) {
      var tEl = host.querySelector('.sfa-form-title');
      if (tEl) tEl.textContent = copy.title;

      var pairs = [
        ['[name="name"]', copy.nameLabel, copy.namePh],
        ['[name="email"]', copy.emailLabel, copy.emailPh],
        ['[name="mobile"]', copy.mobileLabel, copy.mobilePh],
        ['[name="company"]', copy.companyLabel, copy.companyPh],
        ['[name="message"]', copy.detailsLabel, copy.detailsPh]
      ];
      pairs.forEach(function (p) {
        var inp = host.querySelector(p[0]);
        if (!inp) return;
        inp.placeholder = p[2];
        var lbl = host.querySelector('label[for="' + inp.id + '"]');
        if (lbl) setFieldLabelWithRequiredStar(lbl, p[1]);
      });

      var sel = host.querySelector('select[name="service"]');
      if (sel) {
        var svcLbl = host.querySelector('label[for="' + sel.id + '"]');
        if (svcLbl) svcLbl.textContent = copy.serviceLabel;
        if (sel.options[0]) sel.options[0].textContent = copy.defaultOption;
        if (sel.options[1]) sel.options[1].textContent = copy.allProductsOption;

        var shell = sel.closest('.sfa-select-shell');
        if (shell) {
          var menuBtns = shell.querySelectorAll('.sfa-dropdown-option');
          if (menuBtns[0]) {
            var sp0 = menuBtns[0].querySelector('span');
            if (sp0) sp0.textContent = copy.defaultOption;
          }
          if (menuBtns[1]) {
            var sp1 = menuBtns[1].querySelector('span');
            if (sp1) sp1.textContent = copy.allProductsOption;
          }
          if (typeof shell._sfaSyncSelection === 'function') shell._sfaSyncSelection();
        }
      }

      var statusSpan = host.querySelector('.sfa-form-status span');
      if (statusSpan) statusSpan.textContent = copy.statusText;
      var submitSpan = host.querySelector('button[type="submit"] span');
      if (submitSpan) submitSpan.textContent = copy.submitText;
    });
  }

  function setSharedInquiryInterest(keyOrValue) {
    var select = document.getElementById('inq-service');
    if (!select) return;
    var map = {
      'school-erp': 'School Education Management System',
      'iums': 'Integrated University Management System (IUMS)',
      'finance': 'Budget & Finance Management System',
      'hr-bridge': 'HR Bridge (HR & Payroll Management)',
      'all': 'All 4 Core Products',
      'Full Suite': 'All 4 Core Products'
    };
    var targetVal = map[keyOrValue] || keyOrValue || '';
    var matchIdx = -1;
    Array.prototype.forEach.call(select.options, function (opt, i) {
      if (opt.value === targetVal || opt.textContent === targetVal) matchIdx = i;
    });
    if (matchIdx >= 0) {
      select.selectedIndex = matchIdx;
      var shell = select.closest('.sfa-select-shell');
      if (shell && typeof shell._sfaSyncSelection === 'function') shell._sfaSyncSelection();
    }
  }

  /* ── Shared Project Inquiry Form (Contact & Products) ──── */
  function initInquiryForm() {
    var form = document.getElementById('sfa-inquiry-form');
    if (!form) return;
    var status = document.getElementById('sfa-inquiry-status');

    // Sync initial locale & observe <html lang="..."> changes across all pages
    syncInquiryFormLocale(document.documentElement.lang);
    if (window.MutationObserver) {
      var langObserver = new MutationObserver(function () {
        syncInquiryFormLocale(document.documentElement.lang);
      });
      langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }

    // Support URL ?product=... and "Request Demo" product buttons
    try {
      var params = new URLSearchParams(window.location.search);
      var urlProduct = params.get('product');
      if (urlProduct) setSharedInquiryInterest(urlProduct);
    } catch (_) {}

    document.querySelectorAll('[data-request-demo-product]').forEach(function (cta) {
      cta.addEventListener('click', function () {
        var pid = cta.getAttribute('data-request-demo-product');
        if (pid) setSharedInquiryInterest(pid);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.classList.remove('is-hidden');
      form.reset();
      window.setTimeout(function () {
        if (status) status.classList.add('is-hidden');
      }, 5000);
    });
  }

  /* ── Gallery Filter & Lightbox ──────────────────────────── */
  var activeGalleryIdx = -1;

  function getVisibleGalleryCards() {
    return Array.prototype.slice.call(document.querySelectorAll('.sfa-event-card')).filter(function (c) {
      return !c.classList.contains('is-hidden');
    });
  }

  function renderGalleryModalCard(card) {
    if (!card) return;
    var img = document.getElementById('gallery-lightbox-img');
    var cat = document.getElementById('gallery-lightbox-cat');
    var title = document.getElementById('gallery-lightbox-title');
    var cardCat = card.querySelector('.sfa-event-cat');
    var cardTitle = card.querySelector('.sfa-event-title');
    var liveCat = cardCat ? cardCat.textContent.trim() : (card.getAttribute('data-gallery-label') || 'SFA Gallery');
    var liveTitle = cardTitle ? cardTitle.textContent.trim() : (card.getAttribute('data-gallery-title') || '');
    if (img) {
      img.src = card.getAttribute('data-gallery-src') || '';
      img.alt = liveTitle || 'SFA Gallery Photo';
    }
    if (cat) cat.textContent = liveCat;
    if (title) title.textContent = liveTitle;
  }

  function closeGalleryModal() {
    var modal = document.getElementById('sfa-gallery-lightbox');
    if (!modal || modal.classList.contains('is-hidden')) return;
    modal.classList.add('is-hidden');
    document.body.style.overflow = '';
    activeGalleryIdx = -1;
  }

  function stepGalleryModal(delta) {
    var modal = document.getElementById('sfa-gallery-lightbox');
    if (!modal || modal.classList.contains('is-hidden')) return;
    var cards = getVisibleGalleryCards();
    if (!cards.length) return;
    activeGalleryIdx = (activeGalleryIdx + delta + cards.length) % cards.length;
    renderGalleryModalCard(cards[activeGalleryIdx]);
  }

  function initGallery() {
    var filterBtns = document.querySelectorAll('[data-gallery-filter]');
    var cards = document.querySelectorAll('.sfa-event-card');
    if (!cards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-gallery-filter') || 'all';
        filterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var shown = [];
        cards.forEach(function (card) {
          var cardCat = card.getAttribute('data-gallery-cat') || '';
          var match = cat === 'all' || cardCat === cat;
          card.classList.toggle('is-hidden', !match);
          if (match) shown.push(card);
        });
        shown.forEach(function (c) {
          pulseSoftFade(c);
        });
      });
    });

    var modal = document.getElementById('sfa-gallery-lightbox');
    var closeBtn = document.getElementById('gallery-lightbox-close');
    var prevBtn = document.getElementById('gallery-lightbox-prev');
    var nextBtn = document.getElementById('gallery-lightbox-next');

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var visible = getVisibleGalleryCards();
        activeGalleryIdx = Math.max(0, visible.indexOf(card));
        renderGalleryModalCard(card);
        if (modal) {
          modal.classList.remove('is-hidden');
          document.body.style.overflow = 'hidden';
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeGalleryModal);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepGalleryModal(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepGalleryModal(1); });
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeGalleryModal();
      });
    }
  }

  /* ── Home: NEXIN Staircase Showcase (Left Chhoti + Right Badi) */

  /* Home: 4-Card Bright Grid Carousel Showcase */
  function initSolutionsShowcase() {
    var root = document.getElementById('sfa-sol-showcase');
    var viewport = document.getElementById('sfa-sol-carousel-viewport');
    var track = document.getElementById('sfa-sol-carousel-track');
    if (!root || !viewport || !track) return;

    var prevBtn = document.getElementById('sfa-sol-prev');
    var nextBtn = document.getElementById('sfa-sol-next');
    var counterEl = document.getElementById('sfa-works-counter');

    var originals = Array.prototype.slice.call(track.querySelectorAll('.sfa-works-card[data-sol-idx]'));
    var count = originals.length;
    if (count < 4) return;

    var CLONE_COUNT = 4;

    function buildClone(card) {
      var clone = card.cloneNode(true);
      clone.classList.remove('is-active');
      clone.setAttribute('aria-hidden', 'true');
      clone.setAttribute('tabindex', '-1');
      clone.setAttribute('data-works-clone', '1');
      return clone;
    }

    // Prepend trailing clones and append leading clones so all 4 slots stay populated cleanly
    for (var p = CLONE_COUNT; p >= 1; p--) {
      track.insertBefore(buildClone(originals[count - p]), track.firstChild);
    }
    for (var a = 0; a < CLONE_COUNT; a++) {
      track.appendChild(buildClone(originals[a]));
    }

    var allCards = Array.prototype.slice.call(track.querySelectorAll('.sfa-works-card'));
    var activeCanon = 0; // 0 .. count - 1
    var domPos = CLONE_COUNT; // leading visible DOM position in allCards
    var paused = false;
    var wrapTimer = null;

    function padTwo(n) {
      return n < 10 ? '0' + n : String(n);
    }

    function applyPosition(targetDomPos, canonIdx, immediate) {
      var slideEl = allCards[targetDomPos];
      if (!slideEl) return;

      if (immediate) track.classList.add('no-transition');
      else track.classList.remove('no-transition');

      allCards.forEach(function (card, pos) {
        card.classList.toggle('is-active', pos === targetDomPos);
      });

      if (counterEl) {
        counterEl.textContent = padTwo(canonIdx + 1) + ' / ' + padTwo(count);
      }

      var targetX = slideEl.offsetLeft;
      track.style.transform = 'translate3d(' + (-targetX).toFixed(2) + 'px, 0, 0)';

      if (immediate) {
        void track.offsetWidth;
        track.classList.remove('no-transition');
      }
    }

    function stepToDom(nextDomPos) {
      if (wrapTimer) {
        window.clearTimeout(wrapTimer);
        wrapTimer = null;
      }

      domPos = nextDomPos;
      activeCanon = (((domPos - CLONE_COUNT) % count) + count) % count;
      applyPosition(domPos, activeCanon, prefersReducedMotion);

      if (domPos >= CLONE_COUNT + count || domPos < CLONE_COUNT) {
        var settledPos = CLONE_COUNT + activeCanon;
        wrapTimer = window.setTimeout(function () {
          domPos = settledPos;
          applyPosition(domPos, activeCanon, true);
        }, 700);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        paused = true;
        stepToDom(domPos - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        paused = true;
        stepToDom(domPos + 1);
      });
    }

    root.addEventListener('mouseenter', function () { paused = true; });
    root.addEventListener('mouseleave', function () { paused = false; });

    window.addEventListener('resize', function () {
      applyPosition(domPos, activeCanon, true);
    });

    applyPosition(domPos, 0, true);

    if (!prefersReducedMotion) {
      window.setInterval(function () {
        if (paused || document.hidden) return;
        stepToDom(domPos + 1);
      }, 4200);
    }
  }

  function initAboutTabs() {
    var root = document.getElementById('sfa-about-tabs');
    if (!root) return;
    var tabs = root.querySelectorAll('[data-about-tab]');
    var panels = root.querySelectorAll('[data-about-panel]');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-about-tab');
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          var match = p.getAttribute('data-about-panel') === target;
          p.classList.toggle('is-active', match);
          if (match) {
            p.removeAttribute('hidden');
            if (window.SfaAnim && typeof window.SfaAnim.pulse === 'function') {
              window.SfaAnim.pulse(p);
            }
          } else {
            p.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  function initAboutJourney() {
    var rail = document.getElementById('sfa-journey-rail');
    var viewport = document.getElementById('sfa-journey-viewport');
    var prev = document.getElementById('sfa-journey-prev');
    var next = document.getElementById('sfa-journey-next');
    var progress = document.getElementById('sfa-journey-progress');
    var counter = document.getElementById('sfa-journey-counter');
    if (!rail || !viewport) return;

    var cards = Array.prototype.slice.call(rail.querySelectorAll('.sfa-journey-card'));
    if (!cards.length) return;
    var index = 0;

    function getPerView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function update() {
      var perView = getPerView();
      var maxIdx = Math.max(0, cards.length - perView);
      if (index > maxIdx) index = maxIdx;
      if (index < 0) index = 0;

      var cardWidth = cards[0].getBoundingClientRect().width;
      var gap = parseFloat(window.getComputedStyle(rail).columnGap || window.getComputedStyle(rail).gap) || 20;
      rail.style.transform = 'translate3d(' + (-index * (cardWidth + gap)) + 'px, 0, 0)';

      cards.forEach(function (c, i) {
        c.classList.toggle('is-current', i === index);
      });

      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIdx;
      if (counter) {
        var stepStr = String(index + 1).padStart(2, '0');
        var totalStr = String(maxIdx + 1).padStart(2, '0');
        counter.textContent = stepStr + ' / ' + totalStr;
      }
      if (progress) {
        var pct = maxIdx === 0 ? 100 : ((index + 1) / (maxIdx + 1)) * 100;
        progress.style.width = pct + '%';
      }
    }

    if (prev) prev.addEventListener('click', function () { index -= 1; update(); });
    if (next) next.addEventListener('click', function () { index += 1; update(); });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initServiceFaq() {
    var items = document.querySelectorAll('[data-srv-faq-item]');
    if (!items.length) return;
    items.forEach(function (item) {
      var btn = item.querySelector('[data-srv-faq-btn]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var ob = other.querySelector('[data-srv-faq-btn]');
          var oi = ob ? ob.querySelector('i') : null;
          if (ob) ob.setAttribute('aria-expanded', 'false');
          if (oi) oi.className = 'fa-solid fa-plus';
        });
        if (willOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          var icon = btn.querySelector('i');
          if (icon) icon.className = 'fa-solid fa-minus';
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderSharedInquiryForm();
    initSharedChrome();
    initAboutTabs();
    initAboutJourney();
    initSolutionsShowcase();
    initTechFilter();
    initCareers();
    initServiceFaq();
    initCustomSelects();
    initInquiryForm();
    initGallery();
  });
})();
