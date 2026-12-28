/* =========================================================
   SFA TECHNOLOGIES — UNIFIED STANDALONE INTERACTIVE RUNTIME
   Zero external dependencies | Works over file:// & HTTP
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'saral_theme';
  var LANG_KEY = 'saral_lang';
  var SFA_SITE_UPDATED_ISO = '2026-12-28';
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
      'Our Management': 'हमारा प्रबंधन',
      'Core Team': 'कोर टीम',
      'Gallery': 'गैलरी',
      'Services': 'सेवाएं',
      'Services Overview': 'सेवाओं का अवलोकन',
      'System Integration': 'सिस्टम इंटीग्रेशन',
      'ERP Solutions': 'ERP समाधान',
      'Block Chain': 'ब्लॉकचेन',
      'Cloud Solutions': 'क्लाउड समाधान',
      'Web & Mobile Apps': 'वेब और मोबाइल ऐप्स',
      'Business Intelligence': 'बिजनेस इंटेलिजेंस',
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
      'View All Product Suites': 'सभी प्रोडक्ट सुइट्स देखें',
      'We Build Technologies That Reach': 'हम बनाते हैं ऐसी तकनीक जो पहुँचे',
      'Worldwide Scale': 'वैश्विक स्तर तक',
      'SFA Technologies delivers end-to-end IT solutions, custom enterprise software, and digital transformation—partnering with businesses and government organizations across India and globally.': 'SFA Technologies एंड-टू-एंड IT समाधान, कस्टम एंटरप्राइज़ सॉफ्टवेयर और डिजिटल ट्रांसफॉर्मेशन प्रदान करती है—भारत और विश्व स्तर पर व्यवसायों व सरकारी संगठनों के साथ साझेदारी करते हुए।',
      'Explore Our Products': 'हमारे प्रोडक्ट्स देखें',
      'Our Services': 'हमारी सेवाएं',
      'Projects Delivered': 'सफल प्रोजेक्ट्स',
      'Core Products': 'कोर प्रोडक्ट्स',
      'Level Certified': 'लेवल प्रमाणित',
      'SFA Corporate Office': 'SFA कॉर्पोरेट कार्यालय',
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
      'See What We Do': 'हमारी कार्यप्रणाली',
      'How We': 'हम कैसे',
      'Build & Deliver': 'बनाते और डिलीवर करते हैं',
      'Every project follows a clear roadmap—from understanding your needs to a smooth live launch.': 'हर प्रोजेक्ट एक स्पष्ट रोडमैप का पालन करता है—आपकी ज़रूरतों को समझने से लेकर सहज लाइव लॉन्च तक।',
      'Our Solutions · Our Strength': 'हमारे समाधान · हमारी शक्ति',
      'Digital Solutions Across Core Sectors': 'प्रमुख क्षेत्रों के लिए डिजिटल समाधान',
      'Built across universities, state departments, and enterprise operations for scale, auditability, and daily governance.': 'विश्वविद्यालयों, सरकारी विभागों और एंटरप्राइज़ संचालन के लिए विश्वसनीय, पारदर्शी और स्केलेबल प्लेटफ़ॉर्म।',
      'View All': 'सभी देखें',
      'Industries & Enterprise Platforms': 'उद्योग और एंटरप्राइज़ प्लेटफ़ॉर्म',
      'Solutions Across Sectors': 'विभिन्न क्षेत्रों में हमारे समाधान',
      'Technology & Innovation Stack': 'टेक्नोलॉजी और इनोवेशन स्टैक',
      'Technology Ecosystem': 'टेक्नोलॉजी इकोसिस्टम',
      'Technologies That Shape Our Software': 'वे तकनीकें जो हमारे सॉफ़्टवेयर को आकार देती हैं',
      'Enterprise-grade tools across AI, Cloud, Blockchain, Analytics, and Mobile—chosen for performance, security, and seamless integration.': 'AI, क्लाउड, ब्लॉकचेन, एनालिटिक्स और मोबाइल में एंटरप्राइज़-स्तरीय तकनीकें—बेहतर प्रदर्शन, सुरक्षा और सहज इंटीग्रेशन के लिए चुनी गई।',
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
      'Full Name *': 'पूरा नाम *',
      'Work Email *': 'कार्य ईमेल *',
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
      'The easiest way to exercise your rights is by submitting a data subject access request or by contacting us directly at info@sfatechgroup.com or 0755-4279933. We will consider and act upon any request in accordance with applicable data protection laws.': 'इसका सबसे आसान तरीका है कि आप हमें सीधे info@sfatechgroup.com पर ईमेल करें या 0755-4279933 पर कॉल करें। लागू डेटा सुरक्षा नियमों के अनुसार हम आपके हर अनुरोध पर कार्रवाई करेंगे।'
    },
    de: {
      'Email:': 'E-Mail:',
      'Language': 'Sprache',
      'MENU': 'MENÜ',
      'Home': 'Startseite',
      'About Us': 'Über uns',
      'About SFA': 'Über SFA',
      'Our Management': 'Geschäftsführung',
      'Core Team': 'Kernteam',
      'Gallery': 'Galerie',
      'Services': 'Leistungen',
      'Services Overview': 'Leistungsübersicht',
      'System Integration': 'Systemintegration',
      'ERP Solutions': 'ERP-Lösungen',
      'Block Chain': 'Blockchain',
      'Cloud Solutions': 'Cloud-Lösungen',
      'Web & Mobile Apps': 'Web- & Mobile-Apps',
      'Business Intelligence': 'Business Intelligence',
      'Products': 'Produkte',
      'Careers': 'Karriere',
      'Contact Us': 'Kontakt',
      'Privacy Policy': 'Datenschutz',
      "Let's Talk": 'Kontakt aufnehmen',
      'Company': 'Unternehmen',
      'Product Suites': 'Produkt-Suiten',
      'School Management System': 'Schulverwaltungssystem',
      'University Management (IUMS)': 'Hochschulverwaltung (IUMS)',
      'Budget & Finance System': 'Budget- & Finanzsystem',
      'HR Bridge & Payroll': 'HR Bridge & Gehaltsabrechnung',
      'View All Product Suites': 'Alle Produkt-Suiten ansehen',
      'We Build Technologies That Reach': 'Wir entwickeln Technologien für',
      'Worldwide Scale': 'weltweite Skalierung',
      'SFA Technologies delivers end-to-end IT solutions, custom enterprise software, and digital transformation—partnering with businesses and government organizations across India and globally.': 'SFA Technologies bietet End-to-End-IT-Lösungen, maßgeschneiderte Unternehmenssoftware und digitale Transformation – als Partner für Unternehmen und öffentliche Einrichtungen in Indien und weltweit.',
      'Explore Our Products': 'Produkte entdecken',
      'Our Services': 'Unsere Leistungen',
      'Projects Delivered': 'Abgeschlossene Projekte',
      'Core Products': 'Kernprodukte',
      'Level Certified': 'Stufe Zertifiziert',
      'SFA Corporate Office': 'SFA Unternehmenssitz',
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
      'See What We Do': 'Unsere Arbeitsweise',
      'How We': 'Wie wir',
      'Build & Deliver': 'entwickeln & liefern',
      'Every project follows a clear roadmap—from understanding your needs to a smooth live launch.': 'Jedes Projekt folgt einem klaren Fahrplan – vom Verständnis Ihrer Anforderungen bis zum reibungslosen Livegang.',
      'Our Solutions · Our Strength': 'Unsere Lösungen · Unsere Stärke',
      'Digital Solutions Across Core Sectors': 'Digitale Lösungen für zentrale Branchen',
      'Built across universities, state departments, and enterprise operations for scale, auditability, and daily governance.': 'Entwickelt für Universitäten, Behörden und Unternehmensprozesse mit höchster Skalierbarkeit und Governance.',
      'View All': 'Alle ansehen',
      'Industries & Enterprise Platforms': 'Branchen & Enterprise-Plattformen',
      'Solutions Across Sectors': 'Branchenübergreifende Lösungen',
      'Technology & Innovation Stack': 'Technologie- & Innovationsstack',
      'Technology Ecosystem': 'Technologie-Ökosystem',
      'Technologies That Shape Our Software': 'Technologien, die unsere Software formen',
      'Enterprise-grade tools across AI, Cloud, Blockchain, Analytics, and Mobile—chosen for performance, security, and seamless integration.': 'Enterprise-Technologien für KI, Cloud, Blockchain, Analytics und Mobile – ausgewählt für Leistung, Sicherheit und nahtlose Integration.',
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
      'Full Name *': 'Vollständiger Name *',
      'Work Email *': 'Geschäftliche E-Mail *',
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
      'The easiest way to exercise your rights is by submitting a data subject access request or by contacting us directly at info@sfatechgroup.com or 0755-4279933. We will consider and act upon any request in accordance with applicable data protection laws.': 'Am einfachsten erreichen Sie uns direkt per E-Mail an info@sfatechgroup.com oder telefonisch unter 0755-4279933. Wir prüfen und bearbeiten jedes Anliegen gemäß den geltenden Datenschutzgesetzen.'
    }
  };

  var SFA_RICH_I18N = {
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
      if (tn.parentElement.closest('script, style, #nav-lang-menu, [data-i18n-rich]')) continue;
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
        if (roleInput) roleInput.value = role;
        if (modalTitle) modalTitle.textContent = 'Apply for ' + role;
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

  function makeFormField(labelText, id, name, type, autocomplete, placeholder, required) {
    var wrap = document.createElement('div');
    var lbl = document.createElement('label');
    lbl.className = 'sfa-field-label';
    lbl.setAttribute('for', id);
    lbl.textContent = labelText;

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
      msgLbl.textContent = SFA_INQUIRY_LOCALE.en.detailsLabel;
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
        if (lbl) lbl.textContent = p[1];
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
    if (img) {
      img.src = card.getAttribute('data-gallery-src') || '';
      img.alt = card.getAttribute('data-gallery-title') || 'SFA Gallery Photo';
    }
    if (cat) cat.textContent = card.getAttribute('data-gallery-label') || 'SFA Gallery';
    if (title) title.textContent = card.getAttribute('data-gallery-title') || '';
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
