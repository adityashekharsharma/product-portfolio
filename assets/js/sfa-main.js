/* =========================================================
   SFA TECHNOLOGIES — UNIFIED STANDALONE INTERACTIVE RUNTIME
   Zero external dependencies | Works over file:// & HTTP
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'saral_theme';
  var LANG_KEY = 'saral_lang';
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
      '4 Suites': '4 सुइट्स',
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
      'SFA Technologies is a multi-skilled IT Services, System Integration & Enterprise Software leader partnering with Government departments and corporate enterprises across India and abroad.': 'SFA टेक्नोलॉजीज़ एक बहु-कौशल IT सेवा, सिस्टम इंटीग्रेशन और एंटरप्राइज़ सॉफ्टवेयर अग्रणी कंपनी है जो भारत और विदेश में सरकारी विभागों व कॉर्पोरेट उद्यमों के साथ साझेदारी करती है।',
      'Explore Our Products': 'हमारे प्रोडक्ट्स देखें',
      'Our Services': 'हमारी सेवाएं',
      'Flagship Projects': 'प्रमुख प्रोजेक्ट्स',
      'Custom ERPs': 'कस्टम ERP',
      'Gov Departments': 'सरकारी विभाग',
      'SFA Corporate Headquarters': 'SFA कॉर्पोरेट मुख्यालय',
      'Sector Empowerment': 'सेक्टर सशक्तिकरण',
      'Information Technology sector growing in India with the vision of “Make in India”.': '“मेक इन इंडिया” के विज़न के साथ भारत में तेज़ी से बढ़ता सूचना प्रौद्योगिकी क्षेत्र।',
      'Force for Digital Nation': 'डिजिटल राष्ट्र की शक्ति',
      'Empowering technology force to build modern governance and institutional infrastructure.': 'आधुनिक ई-गवर्नेंस और संस्थागत बुनियादी ढांचे के निर्माण के लिए सशक्त तकनीकी शक्ति।',
      'Automation Champion': 'ऑटोमेशन चैंपियन',
      'Unique customer-oriented engineering culture delivering measurable enterprise outcomes.': 'ग्राहक-केंद्रित इंजीनियरिंग संस्कृति जो ठोस एंटरप्राइज़ परिणाम देती है।',
      'Who We Are & What We Build': 'हम कौन हैं और क्या बनाते हैं',
      'About SFA & Core Capabilities': 'SFA परिचय और मुख्य क्षमताएं',
      'Read Full Story': 'पूरी कहानी पढ़ें',
      'About SFA Technologies': 'SFA टेक्नोलॉजीज़ के बारे में',
      'SFA Vision': 'SFA विज़न',
      'See What We Do': 'हमारी कार्यप्रणाली',
      '4-Stage Execution Lifecycle': '4-चरणीय निष्पादन प्रक्रिया',
      'Structured from discovery to enterprise-wide production rollout.': 'खोज से लेकर एंटरप्राइज़-व्यापी रोलआउट तक सुव्यवस्थित प्रक्रिया।',
      'Our Solutions · Our Strength': 'हमारे समाधान · हमारी शक्ति',
      'Digital Solutions Across Core Sectors': 'प्रमुख क्षेत्रों के लिए डिजिटल समाधान',
      'Built across universities, state departments, and enterprise operations for scale, auditability, and daily governance.': 'विश्वविद्यालयों, सरकारी विभागों और एंटरप्राइज़ संचालन के लिए विश्वसनीय, पारदर्शी और स्केलेबल प्लेटफ़ॉर्म।',
      'View All': 'सभी देखें',
      'Industries & Enterprise Platforms': 'उद्योग और एंटरप्राइज़ प्लेटफ़ॉर्म',
      'Solutions Across Sectors': 'विभिन्न क्षेत्रों में हमारे समाधान',
      'Technology & Innovation Stack': 'टेक्नोलॉजी और इनोवेशन स्टैक',
      'Technology Ecosystem': 'टेक्नोलॉजी इकोसिस्टम',
      'Technologies That Shape Our Software': 'वे तकनीकें जो हमारे सॉफ़्टवेयर को आकार देती हैं',
      'Our 24+ core platforms across AI, Blockchain, Cloud, BI, and Mobile cycle live across this stack.': 'AI, ब्लॉकचेन, क्लाउड, BI और मोबाइल के 24+ प्रमुख प्लेटफ़ॉर्म इस ग्रिड में बारी-बारी प्रदर्शित होते हैं।',
      'All (24)': 'सभी (24)',
      'Technologies We Master': 'हमारी तकनीकी विशेषज्ञता',
      'Why Choose Us': 'हमें क्यों चुनें',
      'Why You Should Choose SFA Technologies': 'आपको SFA टेक्नोलॉजीज़ क्यों चुननी चाहिए',
      'Get In Touch': 'संपर्क करें',
      "Let's talk about your project": 'आइए आपके प्रोजेक्ट पर बात करें',
      'Tell us about your requirements across ERP, System Integration, Cloud, Blockchain or Enterprise Products.': 'ERP, सिस्टम इंटीग्रेशन, क्लाउड, ब्लॉकचेन या एंटरप्राइज़ प्रोडक्ट्स से जुड़ी अपनी आवश्यकताएं साझा करें।',
      'Full Name *': 'पूरा नाम *',
      'Work Email *': 'कार्य ईमेल *',
      'Mobile Number *': 'मोबाइल नंबर *',
      'Company / Department *': 'कंपनी / विभाग *',
      'Service / Product Interest': 'सेवा / प्रोडक्ट चुनें',
      'Project Details *': 'प्रोजेक्ट विवरण *',
      'Submit Inquiry': 'पूछताछ भेजें',
      'Phone': 'फ़ोन',
      'Email': 'ईमेल',
      'Headquarters': 'मुख्यालय'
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
      '4 Suites': '4 Suiten',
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
      'SFA Technologies is a multi-skilled IT Services, System Integration & Enterprise Software leader partnering with Government departments and corporate enterprises across India and abroad.': 'SFA Technologies ist ein führender Anbieter für IT-Services, Systemintegration und Enterprise-Software – als Partner für Behörden und Unternehmen im In- und Ausland.',
      'Explore Our Products': 'Produkte entdecken',
      'Our Services': 'Unsere Leistungen',
      'Flagship Projects': 'Leitprojekte',
      'Custom ERPs': 'Individuelle ERPs',
      'Gov Departments': 'Behörden',
      'SFA Corporate Headquarters': 'SFA Unternehmenszentrale',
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
      '4-Stage Execution Lifecycle': '4-Phasen-Umsetzungsprozess',
      'Structured from discovery to enterprise-wide production rollout.': 'Strukturiert von der Analyse bis zum unternehmensweiten Rollout.',
      'Our Solutions · Our Strength': 'Unsere Lösungen · Unsere Stärke',
      'Digital Solutions Across Core Sectors': 'Digitale Lösungen für zentrale Branchen',
      'Built across universities, state departments, and enterprise operations for scale, auditability, and daily governance.': 'Entwickelt für Universitäten, Behörden und Unternehmensprozesse mit höchster Skalierbarkeit und Governance.',
      'View All': 'Alle ansehen',
      'Industries & Enterprise Platforms': 'Branchen & Enterprise-Plattformen',
      'Solutions Across Sectors': 'Branchenübergreifende Lösungen',
      'Technology & Innovation Stack': 'Technologie- & Innovationsstack',
      'Technology Ecosystem': 'Technologie-Ökosystem',
      'Technologies That Shape Our Software': 'Technologien, die unsere Software formen',
      'Our 24+ core platforms across AI, Blockchain, Cloud, BI, and Mobile cycle live across this stack.': 'Unsere über 24 Kernplattformen aus KI, Blockchain, Cloud, BI und Mobile rotieren live in diesem Stack.',
      'All (24)': 'Alle (24)',
      'Technologies We Master': 'Unsere Technologien',
      'Why Choose Us': 'Warum SFA',
      'Why You Should Choose SFA Technologies': 'Warum Sie sich für SFA Technologies entscheiden sollten',
      'Get In Touch': 'Kontakt aufnehmen',
      "Let's talk about your project": 'Sprechen wir über Ihr Projekt',
      'Tell us about your requirements across ERP, System Integration, Cloud, Blockchain or Enterprise Products.': 'Teilen Sie uns Ihre Anforderungen in den Bereichen ERP, Systemintegration, Cloud, Blockchain oder Enterprise-Produkte mit.',
      'Full Name *': 'Vollständiger Name *',
      'Work Email *': 'Geschäftliche E-Mail *',
      'Mobile Number *': 'Mobilnummer *',
      'Company / Department *': 'Unternehmen / Abteilung *',
      'Service / Product Interest': 'Gewünschter Bereich',
      'Project Details *': 'Projektdetails *',
      'Submit Inquiry': 'Anfrage senden',
      'Phone': 'Telefon',
      'Email': 'E-Mail',
      'Headquarters': 'Hauptsitz'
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
      if (tn.parentElement.closest('script, style, #nav-lang-menu')) continue;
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
  }

  function hasGsap() {
    return !prefersReducedMotion && typeof window.gsap !== 'undefined';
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

  function splitHeadingNodesForBlur(rootEl) {
    var segmenter = (typeof Intl !== 'undefined' && Intl.Segmenter)
      ? new Intl.Segmenter('en', { granularity: 'grapheme' })
      : null;
    var chars = [];
    var textNodes = [];
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    var cur;
    while ((cur = walker.nextNode())) {
      if (cur.parentElement && cur.parentElement.closest('.is-hidden')) continue;
      if (cur.nodeValue && cur.nodeValue.trim()) textNodes.push(cur);
    }
    textNodes.forEach(function (tn) {
      var frag = document.createDocumentFragment();
      var parts = tn.nodeValue.split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(' '));
          return;
        }
        var wg = document.createElement('span');
        wg.className = 'sfa-anim-word';
        var units = segmenter
          ? Array.prototype.map.call(Array.from(segmenter.segment(part)), function (s) { return s.segment; })
          : part.split('');
        units.forEach(function (ch) {
          var cs = document.createElement('span');
          cs.className = 'sfa-anim-char';
          cs.textContent = ch;
          wg.appendChild(cs);
          chars.push(cs);
        });
        frag.appendChild(wg);
      });
      tn.parentNode.replaceChild(frag, tn);
    });
    return chars;
  }

  function animateHeadingBlurSweep(headingEl, immediate) {
    if (!headingEl || !hasGsap()) return;
    if (immediate) {
      var startLang = document.documentElement.lang || 'en';
      var origHtml = headingEl.innerHTML;
      headingEl.style.opacity = '1';
      var chars = splitHeadingNodesForBlur(headingEl);
      if (!chars.length) return;
      window.gsap.fromTo(
        chars,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.01,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          onComplete: function () {
            if ((document.documentElement.lang || 'en') === startLang) {
              headingEl.innerHTML = origHtml;
            }
          }
        }
      );
      return;
    }
    var hasPlayed = false;
    var play = function () {
      if (hasPlayed) return;
      hasPlayed = true;
      window.gsap.fromTo(
        headingEl,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    };
    if (headingEl.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      play();
      return;
    }
    window.gsap.set(headingEl, { opacity: 0, y: 14 });
    window.ScrollTrigger.create({
      trigger: headingEl,
      start: 'top 96%',
      once: true,
      onEnter: play,
      onEnterBack: play
    });
  }

      if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
        window.gsap.registerPlugin(window.ScrollTrigger);
        document.documentElement.classList.add('gsap-ready');

        var homeHero = document.querySelector('.sfa-home-hero');
        if (homeHero) {
          animateHeadingBlurSweep(homeHero.querySelector('h1'), true);
          var htl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
          htl.from('.sfa-home-hero .sfa-badge, .sfa-home-hero .sfa-hero-sub, .sfa-home-hero .sfa-hero-cta-row', {
            y: 22, opacity: 0, duration: 0.52, stagger: 0.08, clearProps: 'transform,opacity'
          }).from('.sfa-hero-stats, .sfa-hero-hq-badge', {
            scale: 0.97, y: 18, opacity: 0, duration: 0.5, stagger: 0.08, clearProps: 'transform,opacity'
          }, '-=0.35').from('.sfa-pillar-card', {
            y: 20, opacity: 0, duration: 0.45, stagger: 0.08, clearProps: 'transform,opacity'
          }, '-=0.25');
        }

        var innerHero = document.querySelector('.sfa-inner-hero');
        if (innerHero) {
          animateHeadingBlurSweep(innerHero.querySelector('h1'), true);
          window.gsap.from('.sfa-inner-hero .sfa-inner-sub, .sfa-inner-hero .sfa-btn-crimson', {
            y: 20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity'
          });
        }

        document.querySelectorAll('h2.heading, h2.sfa-service-title, h2.sfa-leader-name').forEach(function (h2) {
          if (h2.closest('.sfa-modal-backdrop, .is-hidden')) return;
          animateHeadingBlurSweep(h2, false);
        });

        document.querySelectorAll('.reveal-up').forEach(function (node) {
          node.classList.add('is-visible');
          if (
            node.classList.contains('sfa-service-chapter') ||
            node.classList.contains('sfa-mgmt-card') ||
            node.classList.contains('sfa-team-card') ||
            node.classList.contains('sfa-module-card') ||
            node.classList.contains('sfa-job-card')
          ) {
            return;
          }
          window.gsap.fromTo(
            node,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: node, start: 'top 92%', once: true }
            }
          );
        });

        [
          '.sfa-service-row',
          '.sfa-process-step',
          '.sfa-why-card',
          '.sfa-service-chapter',
          '.sfa-mgmt-card',
          '.sfa-team-card',
          '.sfa-module-card',
          '.sfa-job-card',
          '.sfa-event-card'
        ].forEach(function (sel) {
          var items = document.querySelectorAll(sel);
          if (!items.length) return;
          var perItemDelay = sel === '.sfa-tech-tile' ? 0.03 : 0.05;
          window.gsap.fromTo(
            items,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: perItemDelay,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: items[0], start: 'top 92%', once: true }
            }
          );
        });
      } else if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal-up').forEach(function (n) { obs.observe(n); });
      } else {
        document.querySelectorAll('.reveal-up').forEach(function (n) { n.classList.add('is-visible'); });
      }
    }
  }

  /* ── Home: Architectural Technology Mosaic + Rotating Fade ── */
  var SFA_TECH_CATALOG = [
    { name: 'Hyperledger Fabric', role: 'Blockchain', cats: 'blockchain', img: './assets/images/sfa/blog/bc1.png' },
    { name: 'NLP', role: 'AI Engine', cats: 'ai', img: './assets/images/sfa/blog/ai1.png' },
    { name: 'Generative AI', role: 'Content & RAG', cats: 'ai', img: './assets/images/sfa/blog/ai5.png' },
    { name: 'Node.js', role: 'Web & API', cats: 'web', img: './assets/images/sfa/blog/web1.png' },
    { name: 'React Native', role: 'Mobile UI', cats: 'web', img: './assets/images/sfa/blog/web2.png' },
    { name: '.NET Core', role: 'Enterprise Web', cats: 'web', img: './assets/images/sfa/blog/web3.png' },
    { name: 'Meteor', role: 'Full Stack', cats: 'web', img: './assets/images/sfa/blog/web4.png' },
    { name: 'Flutter', role: 'Cross-Platform', cats: 'web', img: './assets/images/sfa/blog/web5.png' },
    { name: 'Xcode', role: 'iOS Suite', cats: 'web', img: './assets/images/sfa/blog/web6.png' },
    { name: 'Android Studio', role: 'Android Suite', cats: 'web', img: './assets/images/sfa/blog/web7.png' },
    { name: 'Laravel', role: 'PHP Framework', cats: 'web', img: './assets/images/sfa/blog/web8.png' },
    { name: 'Angular', role: 'TypeScript UI', cats: 'web', img: './assets/images/sfa/blog/web9.png' },
    { name: 'Deep Learning', role: 'AI Technique', cats: 'ai', img: './assets/images/sfa/blog/ai2.png' },
    { name: 'Ethereum', role: 'Ledger Security', cats: 'blockchain', img: './assets/images/sfa/blog/bc2.png' },
    { name: 'Quant Overledger', role: 'Blockchain', cats: 'blockchain', img: './assets/images/sfa/blog/bc3.png' },
    { name: 'OpenAI', role: 'Autonomous AI', cats: 'ai', img: './assets/images/sfa/blog/ai4.png' },
    { name: 'SaaS Cloud', role: 'Cloud Solution', cats: 'cloud', img: './assets/images/sfa/blog/cloud1.png' },
    { name: 'Tableau', role: 'BI Analytics', cats: 'bi', img: './assets/images/sfa/blog/bi1.png' },
    { name: 'IaaS Cloud', role: 'Cloud Infra', cats: 'cloud', img: './assets/images/sfa/blog/cloud2.png' },
    { name: 'PaaS Cloud', role: 'Cloud Platform', cats: 'cloud', img: './assets/images/sfa/blog/cloud3.png' },
    { name: 'Hybrid Cloud', role: 'Cloud Solution', cats: 'cloud', img: './assets/images/sfa/blog/cloud4.png' },
    { name: 'Power BI', role: 'BI Dashboards', cats: 'bi', img: './assets/images/sfa/blog/bi2.png' },
    { name: 'Edge Computing', role: 'Distributed', cats: 'cloud', img: './assets/images/sfa/blog/cloud6.png' },
    { name: 'Serverless', role: 'Backend Cloud', cats: 'cloud', img: './assets/images/sfa/blog/cloud5.png' }
  ];

  var TECH_ENTRY_DIRS = [
    { x: 0, y: -38 }, // Card 1: Top
    { x: 42, y: 0 },  // Card 2: Right
    { x: -42, y: 0 }, // Card 3: Left
    { x: 0, y: 38 }   // Card 4: Bottom
  ];

  function assembleTechMosaic(tiles, opts) {
    if (!hasGsap() || !tiles || !tiles.length) return;
    var visible = Array.prototype.slice.call(tiles).filter(function (tile) {
      return !tile.classList.contains('is-hidden') && window.getComputedStyle(tile).display !== 'none';
    });
    if (!visible.length) return;

    var cfg = opts || {};
    var duration = cfg.duration || 0.52;
    var stagger = cfg.stagger || 0.085;

    window.gsap.killTweensOf(visible);
    visible.forEach(function (tile, idx) {
      var dir = TECH_ENTRY_DIRS[idx % TECH_ENTRY_DIRS.length];
      window.gsap.set(tile, { x: dir.x, y: dir.y, scale: 0.94, opacity: 0 });
    });

    var tl = window.gsap.timeline(cfg.scrollTrigger ? { scrollTrigger: cfg.scrollTrigger } : {});
    visible.forEach(function (tile, idx) {
      tl.to(
        tile,
        {
          x: 0,
          y: 0,
          scale: 1,
          opacity: 1,
          duration: duration,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        },
        idx * stagger
      );
    });
  }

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

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      assembleTechMosaic(tiles, {
        duration: 0.54,
        stagger: 0.085,
        scrollTrigger: { trigger: mosaic, start: 'top 84%', once: true }
      });
    }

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
          } else {
            tile.classList.add('is-hidden');
          }
        });
        if (hasGsap()) {
          assembleTechMosaic(tiles, { duration: 0.44, stagger: 0.065 });
        }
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

  /* ── Shared Project Inquiry Form (About & Contact) ──────── */
  function initInquiryForm() {
    var form = document.getElementById('sfa-inquiry-form');
    if (!form) return;
    var status = document.getElementById('sfa-inquiry-status');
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
        if (hasGsap() && shown.length) {
          window.gsap.fromTo(
            shown,
            { scale: 0.95, y: 12, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.34, stagger: 0.035, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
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
  function initSolutionsShowcase() {
    var root = document.getElementById('sfa-sol-showcase');
    var listViewport = document.getElementById('sfa-sol-list-viewport');
    var carViewport = document.getElementById('sfa-sol-carousel-viewport');
    var carTrack = document.getElementById('sfa-sol-carousel-track');
    if (!root || !listViewport || !carViewport || !carTrack) return;

    var listItems = Array.prototype.slice.call(root.querySelectorAll('.sfa-sol-list-item[data-sol-idx]'));
    var slides = Array.prototype.slice.call(carTrack.querySelectorAll('.sfa-sol-slide[data-sol-slide]'));
    var count = listItems.length;
    if (!count || slides.length < count * 2) return;

    var activeIdx = 0; // 0 .. count-1, slides smoothly on reversed track R = count*2 - 1 - idx
    var paused = false;
    var wrapResetTimer = null;

    function getStepPx() {
      var refSm = slides[0]; // always compact wSm
      var trackCs = window.getComputedStyle(carTrack);
      var gapPx = parseFloat(trackCs.columnGap || trackCs.gap || '28') || 28;
      var w = refSm ? refSm.getBoundingClientRect().width : 264;
      return w + gapPx;
    }

    function scrollListIntoWindow(idx) {
      var item = listItems[idx];
      if (!item) return;
      var targetTop = item.offsetTop - (listViewport.clientHeight * 0.36);
      var maxScroll = Math.max(0, listViewport.scrollHeight - listViewport.clientHeight);
      var clamped = Math.max(0, Math.min(maxScroll, targetTop));
      listViewport.scrollTo({ top: clamped, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }

    function applyShowcaseStep(idx, immediate, shouldScrollList) {
      var canon = ((idx % count) + count) % count;
      var posRightFeatured = slides.length - 1 - idx; // 27 -> 26 -> ... -> 14 (then wraps back to 27)
      var leftCompactPos = Math.max(0, posRightFeatured - 1);

      if (immediate) carTrack.classList.add('no-transition');
      else carTrack.classList.remove('no-transition');

      slides.forEach(function (slide, pos) {
        slide.classList.toggle('is-featured', pos === posRightFeatured);
        slide.classList.toggle('is-spotlight', pos === posRightFeatured);
      });

      listItems.forEach(function (el) {
        el.classList.toggle('is-active', Number(el.getAttribute('data-sol-idx')) === canon);
      });
      if (shouldScrollList) scrollListIntoWindow(canon);

      var offsetLeft = leftCompactPos * getStepPx();
      carTrack.style.transform = 'translate3d(' + (-offsetLeft).toFixed(2) + 'px, 0, 0)';

      if (immediate) {
        void carTrack.offsetWidth;
        carTrack.classList.remove('no-transition');
      }
    }

    function goToShowcase(nextIdx, shouldScrollList) {
      if (wrapResetTimer) {
        window.clearTimeout(wrapResetTimer);
        wrapResetTimer = null;
      }
      activeIdx = nextIdx;
      applyShowcaseStep(activeIdx, prefersReducedMotion, shouldScrollList);

      if (activeIdx >= count) {
        var wrapped = activeIdx % count;
        wrapResetTimer = window.setTimeout(function () {
          activeIdx = wrapped;
          applyShowcaseStep(activeIdx, true, false);
        }, 880);
      }
    }

    listItems.forEach(function (item) {
      var idx = Number(item.getAttribute('data-sol-idx'));
      item.addEventListener('mouseenter', function () {
        paused = true;
        goToShowcase(idx, false);
      });
      item.addEventListener('focusin', function () {
        paused = true;
        goToShowcase(idx, true);
      });
    });

    slides.forEach(function (slide) {
      slide.addEventListener('mouseenter', function () { paused = true; });
    });

    root.addEventListener('mouseenter', function () { paused = true; });
    root.addEventListener('mouseleave', function () { paused = false; });

    window.addEventListener('resize', function () {
      applyShowcaseStep(activeIdx, true, false);
    });

    applyShowcaseStep(0, true, false);

    if (!prefersReducedMotion) {
      window.setInterval(function () {
        if (paused || document.hidden) return;
        goToShowcase(activeIdx + 1, true);
      }, 3600);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSharedChrome();
    initSolutionsShowcase();
    initTechFilter();
    initCareers();
    initInquiryForm();
    initGallery();
    window.addEventListener('load', function () {
      if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
        window.ScrollTrigger.refresh();
      }
    });
  });
})();
