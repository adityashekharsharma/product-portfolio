/* =========================================================
   SARAL ENTERPRISE PORTFOLIO — STANDALONE STATIC RUNTIME
   Zero build dependencies | Works over file:// & HTTP servers
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.SARAL_I18N;
  if (!DATA) return;

  var STORAGE_LANG_KEY = 'saral_lang';
  var STORAGE_THEME_KEY = 'saral_theme';

  var CHIP_ICONS = [
    [
      { icon: 'fa-circle-check', color: '#059669' },
      { icon: 'fa-arrows-rotate', color: '#0284c7' },
      { icon: 'fa-key', color: '#4f46e5' }
    ],
    [
      { icon: 'fa-wand-magic-sparkles', color: '#4f46e5' },
      { icon: 'fa-shield-halved', color: '#059669' },
      { icon: 'fa-chart-line', color: '#d97706' }
    ],
    [
      { icon: 'fa-mobile-screen-button', color: '#0284c7' },
      { icon: 'fa-location-dot', color: '#059669' },
      { icon: 'fa-bolt', color: '#d97706' }
    ],
    [
      { icon: 'fa-award', color: '#d97706' },
      { icon: 'fa-lock', color: '#4f46e5' },
      { icon: 'fa-headset', color: '#0284c7' }
    ]
  ];

  var SECTOR_META = [
    { icon: 'fa-graduation-cap', color: '#4f46e5', clusterIdx: 0 },
    { icon: 'fa-building-columns', color: '#d97706', clusterIdx: 0 },
    { icon: 'fa-globe', color: '#059669', clusterIdx: 1 },
    { icon: 'fa-wallet', color: '#0284c7', clusterIdx: 2 },
    { icon: 'fa-users', color: '#7c3aed', clusterIdx: 2 },
    { icon: 'fa-briefcase', color: '#0d9488', clusterIdx: 1 },
    { icon: 'fa-award', color: '#16a34a', clusterIdx: 1 },
    { icon: 'fa-cubes', color: '#2563eb', clusterIdx: 3 },
    { icon: 'fa-shield-halved', color: '#e11d48', clusterIdx: 3 },
    { icon: 'fa-circle-check', color: '#ea580c', clusterIdx: 3 },
    { icon: 'fa-location-dot', color: '#0891b2', clusterIdx: 3 },
    { icon: 'fa-star', color: '#ca8a04', clusterIdx: 0 },
    { icon: 'fa-building', color: '#6366f1', clusterIdx: 3 },
    { icon: 'fa-chart-line', color: '#db2777', clusterIdx: 2 }
  ];

  var SCENE_ROW_META = {
    education: [
      { icon: 'fa-building-columns', color: '#4f46e5' },
      { icon: 'fa-graduation-cap', color: '#d97706' },
      { icon: 'fa-star', color: '#ca8a04' }
    ],
    agri: [
      { icon: 'fa-award', color: '#16a34a' },
      { icon: 'fa-globe', color: '#059669' },
      { icon: 'fa-briefcase', color: '#0d9488' }
    ],
    finance: [
      { icon: 'fa-wallet', color: '#0284c7' },
      { icon: 'fa-shield-halved', color: '#059669' },
      { icon: 'fa-users', color: '#7c3aed' }
    ],
    governance: [
      { icon: 'fa-circle-check', color: '#ea580c' },
      { icon: 'fa-shield-halved', color: '#e11d48' },
      { icon: 'fa-location-dot', color: '#0891b2' }
    ]
  };

  var FILTER_MAP = {
    'school-erp': 'education',
    iums: 'education',
    finance: 'finance',
    'hr-bridge': 'hr'
  };

  var highlightTimer = null;
  var prefersReducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function hasGsap() {
    return !prefersReducedMotion && typeof window.gsap !== 'undefined';
  }

  var state = {
    lang: resolveInitialLang(),
    theme: resolveInitialTheme(),
    headlineIdx: 0,
    chipSteps: [0, 0, 0, 0],
    activeCluster: 0,
    trustPaused: false,
    activeFilter: 'all',
    quoteIdx: 0,
    quotePaused: false,
    openFaq: 0,
    selectedProductInterest: '',
    cardState: {
      'school-erp': { drawerOpen: false, drawerCat: 'all' },
      iums: { drawerOpen: false, drawerCat: 'all' },
      finance: { drawerOpen: false, drawerCat: 'all' },
      'hr-bridge': { drawerOpen: false, drawerCat: 'all' }
    }
  };

  /* ── Safe Storage & Resolution Helpers ──────────────────── */
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  }

  function resolveInitialLang() {
    var raw = (safeStorageGet(STORAGE_LANG_KEY) || 'en').split('-')[0].toLowerCase();
    var valid = DATA.supportedLanguages.some(function (l) { return l.code === raw; });
    return valid ? raw : 'en';
  }

  function resolveInitialTheme() {
    var saved = safeStorageGet(STORAGE_THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  }

  function getLocalePack(lang) {
    return DATA.locales[lang] || DATA.locales.en;
  }

  function lookupKey(obj, dotPath) {
    if (!obj || !dotPath) return undefined;
    var parts = dotPath.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined || typeof cur !== 'object') return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function t(dotPath, vars, ns) {
    var pack = getLocalePack(state.lang);
    var enPack = DATA.locales.en;
    var namespace = ns || 'common';
    if (dotPath.indexOf(':') !== -1) {
      var split = dotPath.split(':');
      namespace = split[0];
      dotPath = split[1];
    }
    var val = lookupKey(pack[namespace], dotPath);
    if (val === undefined) {
      val = lookupKey(enPack[namespace], dotPath);
    }
    if (typeof val === 'string' && vars) {
      Object.keys(vars).forEach(function (k) {
        val = val.replace(new RegExp('\\{\\{' + k + '\\}\\}', 'g'), String(vars[k]));
      });
    }
    return val;
  }

  function getProductMeta(id) {
    for (var i = 0; i < DATA.productMeta.length; i++) {
      if (DATA.productMeta[i].id === id) return DATA.productMeta[i];
    }
    return DATA.productMeta[0];
  }

  function getLocalizedProduct(id) {
    var pack = getLocalePack(state.lang).products.items[id] || DATA.locales.en.products.items[id];
    var meta = getProductMeta(id);
    return Object.assign({}, meta, pack);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function appendBoldInline(container, rawText) {
    container.textContent = '';
    var parts = String(rawText).split(/(\*\*.*?\*\*)/g);
    parts.forEach(function (part) {
      if (part.indexOf('**') === 0 && part.lastIndexOf('**') === part.length - 2 && part.length > 4) {
        var strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        container.appendChild(strong);
      } else {
        container.appendChild(document.createTextNode(part));
      }
    });
  }

  /* ── Theme Toggle ───────────────────────────────────────── */
  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    safeStorageSet(STORAGE_THEME_KEY, state.theme);

    var themeBtn = document.getElementById('theme-toggle-btn');
    var themeIcon = document.getElementById('theme-toggle-icon');
    if (themeBtn && themeIcon) {
      var isLight = state.theme === 'light';
      themeIcon.className = 'fa-solid ' + (isLight ? 'fa-moon' : 'fa-sun') + ' navbar-theme-icon';
      themeBtn.setAttribute('aria-label', isLight ? t('nav.switchToDark') : t('nav.switchToLight'));
      themeBtn.setAttribute('title', isLight ? t('nav.dark') : t('nav.light'));
    }
  }

  /* ── Navbar, Utility Dock & Drawer ──────────────────────── */
  function initNavbar() {
    var header = document.getElementById('site-navbar');
    var productsGroup = document.getElementById('nav-products-group');
    var productsBtn = document.getElementById('nav-products-btn');
    var langWrap = document.getElementById('nav-lang-wrap');
    var langBtn = document.getElementById('nav-lang-btn');
    var langMenu = document.getElementById('nav-lang-menu');
    var themeBtn = document.getElementById('theme-toggle-btn');
    var menuBtn = document.getElementById('nav-mobile-toggle');
    var drawer = document.getElementById('nav-mobile-drawer');

    var lastHeaderScrolled = null;
    var headerTicking = false;
    var updateHeaderScroll = function () {
      headerTicking = false;
      if (!header) return;
      var scrolled = window.scrollY > 24;
      if (scrolled !== lastHeaderScrolled) {
        lastHeaderScrolled = scrolled;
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

    if (productsGroup && productsBtn) {
      productsGroup.addEventListener('mouseenter', function () {
        productsGroup.classList.add('is-open');
        productsBtn.setAttribute('aria-expanded', 'true');
      });
      productsGroup.addEventListener('mouseleave', function () {
        productsGroup.classList.remove('is-open');
        productsBtn.setAttribute('aria-expanded', 'false');
      });
      productsBtn.addEventListener('click', function () {
        var open = productsGroup.classList.toggle('is-open');
        productsBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && langMenu) closeLangMenu();
      });
    }

    function closeLangMenu() {
      if (!langMenu || !langBtn) return;
      langMenu.classList.add('is-hidden');
      langBtn.classList.remove('navbar-lang-trigger--open');
      langBtn.setAttribute('aria-expanded', 'false');
    }

    if (langBtn && langMenu) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isHidden = langMenu.classList.toggle('is-hidden');
        langBtn.classList.toggle('navbar-lang-trigger--open', !isHidden);
        langBtn.setAttribute('aria-expanded', !isHidden ? 'true' : 'false');
        if (!isHidden && productsGroup) productsGroup.classList.remove('is-open');
      });

      langMenu.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-lang-option]');
        if (!opt) return;
        var nextLang = opt.getAttribute('data-lang-option');
        closeLangMenu();
        if (nextLang && nextLang !== state.lang) {
          applyLanguage(nextLang);
        }
      });
    }

    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        applyTheme(state.theme === 'light' ? 'dark' : 'light');
      });
    }

    document.addEventListener('mousedown', function (e) {
      if (langWrap && !langWrap.contains(e.target)) closeLangMenu();
      if (productsGroup && !productsGroup.contains(e.target)) {
        productsGroup.classList.remove('is-open');
        if (productsBtn) productsBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeLangMenu();
        if (productsGroup) productsGroup.classList.remove('is-open');
      }
    });
  }

  /* ── Hero Interactivity ─────────────────────────────────── */
  var heroHasAnimated = false;

  function splitElementIntoChars(targetEl) {
    if (!targetEl) return [];
    var text = targetEl.textContent || '';
    if (!text.trim()) return [];
    var segmenter = (typeof Intl !== 'undefined' && Intl.Segmenter)
      ? new Intl.Segmenter(state.lang || 'en', { granularity: 'grapheme' })
      : null;

    targetEl.textContent = '';
    var chars = [];
    var parts = text.split(/(\s+)/);
    parts.forEach(function (part) {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        targetEl.appendChild(document.createTextNode(part));
        return;
      }
      var wg = document.createElement('span');
      wg.className = 'hero-word-group';
      var units = segmenter
        ? Array.prototype.map.call(Array.from(segmenter.segment(part)), function (s) { return s.segment; })
        : part.split('');
      units.forEach(function (ch) {
        var chSpan = document.createElement('span');
        chSpan.className = 'hero-char';
        chSpan.textContent = ch;
        wg.appendChild(chSpan);
        chars.push(chSpan);
      });
      targetEl.appendChild(wg);
    });
    return chars;
  }

  function animateHeroTextLetters(elements, delay, staggerStep) {
    if (!hasGsap()) return;
    var restoreList = [];
    var allChars = [];
    elements.forEach(function (elNode) {
      if (!elNode || elNode.classList.contains('is-hidden')) return;
      var origText = elNode.textContent || '';
      if (!origText.trim()) return;
      window.gsap.killTweensOf(elNode.querySelectorAll('.hero-char'));
      restoreList.push({ el: elNode, text: origText });
      allChars = allChars.concat(splitElementIntoChars(elNode));
    });
    if (!allChars.length) return;
    window.gsap.fromTo(
      allChars,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        delay: delay || 0,
        stagger: staggerStep || 0.011,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        onComplete: function () {
          restoreList.forEach(function (r) {
            if (r.el.id === 'hero-dynamic-word' && !r.el.querySelector('.hero-char')) return;
            r.el.textContent = r.text;
          });
        }
      }
    );
  }

  function splitHeadingNodesForBlur(rootEl, lang) {
    var segmenter = (typeof Intl !== 'undefined' && Intl.Segmenter)
      ? new Intl.Segmenter(lang || 'en', { granularity: 'grapheme' })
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

  function initHeadingBlurReveals() {
    if (!hasGsap() || typeof window.ScrollTrigger === 'undefined') return;
    document.querySelectorAll('h2.heading').forEach(function (h2) {
      if (h2.closest('.pcard-lightbox-backdrop, .sfa-modal-backdrop')) return;
      var targets = h2.querySelectorAll('.split-heading-line');
      var animTargets = targets.length ? targets : [h2];
      var hasPlayed = false;
      var play = function () {
        if (hasPlayed) return;
        hasPlayed = true;
        h2.style.opacity = '1';
        window.gsap.fromTo(
          animTargets,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            stagger: animTargets.length > 1 ? 0.08 : 0,
            ease: 'power2.out',
            clearProps: 'transform,opacity'
          }
        );
      };
      if (h2.getBoundingClientRect().top <= window.innerHeight * 0.96) {
        play();
        return;
      }
      window.gsap.set(animTargets, { opacity: 0, y: 12 });
      window.ScrollTrigger.create({
        trigger: h2,
        start: 'top 96%',
        once: true,
        onEnter: play,
        onEnterBack: play
      });
    });
  }

  function runHeroEntrance() {
    if (!hasGsap()) return;
    var banner = document.getElementById('hero-banner');
    if (!banner) return;

    var headingSpans = [
      banner.querySelector('[data-i18n="hero.titlePrefix"]'),
      document.getElementById('hero-before-word'),
      document.getElementById('hero-dynamic-word'),
      document.getElementById('hero-title-suffix')
    ];
    animateHeroTextLetters(headingSpans, 0.02, 0.012);

    var tl = window.gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.from('#hero-banner .hero-subtitle', { y: 12, opacity: 0, duration: 0.42, delay: 0.14, clearProps: 'transform,opacity' })
      .from('#hero-banner .hero-cta-wrap', { y: 10, opacity: 0, duration: 0.36, clearProps: 'transform,opacity' }, '-=0.26')
      .from('#hero-banner .hero-floating-chip-inner', { scale: 0.94, opacity: 0, duration: 0.38, stagger: 0.06, clearProps: 'transform,opacity' }, '-=0.3');

    var heroCards = Array.prototype.slice.call(banner.querySelectorAll('.hero-rampay-card'));
    var isDesktop = window.innerWidth >= 1024;
    var cardTilts = [-6, -4.5, -3.5, -2.5];
    heroCards.forEach(function (card, idx) {
      window.gsap.fromTo(
        card,
        {
          x: isDesktop ? -72 : -32,
          y: 22,
          rotation: isDesktop ? cardTilts[idx % cardTilts.length] : -3,
          scale: 0.96,
          opacity: 0
        },
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 0.62,
          delay: 0.14 + idx * 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    });
  }

  function updateHeroHeadlineDisplay(animateChange) {
    var wordEl = document.getElementById('hero-dynamic-word');
    var beforeEl = document.getElementById('hero-before-word');
    var suffixEl = document.getElementById('hero-title-suffix');
    if (beforeEl) beforeEl.classList.toggle('is-hidden', !(beforeEl.textContent || '').trim());
    if (suffixEl) suffixEl.classList.toggle('is-hidden', !(suffixEl.textContent || '').trim());
    if (!wordEl) return;
    var prod = DATA.productMeta[state.headlineIdx % DATA.productMeta.length];
    var word = t('hero.words.' + prod.id) || prod.id;
    wordEl.className = 'hero-dynamic-word hero-word-' + (prod.id === 'school-erp' ? 'school' : prod.id === 'hr-bridge' ? 'hr' : prod.id);
    wordEl.textContent = word;

    if (animateChange && hasGsap()) {
      window.gsap.killTweensOf(wordEl.querySelectorAll('.hero-char'));
      window.gsap.fromTo(
        wordEl,
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }

    document.querySelectorAll('[data-hero-card]').forEach(function (card) {
      var id = card.getAttribute('data-hero-card');
      card.classList.toggle('is-hero-active', id === prod.id);
    });
  }

  function updateHeroChipsDisplay(changedSlot) {
    var chipLabels = t('heroFloatingChips', null, 'catalog') || [];
    for (var s = 0; s < 4; s++) {
      var chipEl = document.getElementById('hero-chip-' + s);
      if (!chipEl) continue;
      var step = state.chipSteps[s] % 3;
      var icons = CHIP_ICONS[s];
      var iconEl = chipEl.querySelector('i');
      var textEl = chipEl.querySelector('.hero-chip-label');
      if (iconEl && icons[step]) {
        iconEl.className = 'fa-solid ' + icons[step].icon + ' hero-chip-icon';
        iconEl.style.color = icons[step].color;
      }
      if (textEl && chipLabels[s] && chipLabels[s][step]) {
        textEl.textContent = chipLabels[s][step];
      }
      if (changedSlot === s && hasGsap()) {
        var inner = chipEl.querySelector('.hero-floating-chip-inner');
        if (inner) {
          window.gsap.fromTo(
            inner,
            { scale: 0.92, opacity: 0.65 },
            { scale: 1, opacity: 1, duration: 0.38, ease: 'back.out(1.7)', clearProps: 'transform,opacity' }
          );
        }
      }
    }
  }

  function initHero() {
    var banner = document.getElementById('hero-banner');
    var spotlight = document.getElementById('hero-spotlight');
    if (!banner) return;

    if (spotlight) {
      banner.addEventListener('mousemove', function (e) {
        var rect = banner.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        spotlight.style.background = 'radial-gradient(460px circle at ' + x + '% ' + y + '%, rgba(255, 255, 255, 0.14), transparent 62%)';
      });
    }

    if ('IntersectionObserver' in window) {
      var heroObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          banner.classList.toggle('hero-banner--paused', !entry.isIntersecting);
        });
      }, { threshold: 0.01 });
      heroObs.observe(banner);
    }

    document.querySelectorAll('[data-hero-card]').forEach(function (card, idx) {
      card.addEventListener('mouseenter', function () {
        var prevIdx = state.headlineIdx;
        state.headlineIdx = idx;
        updateHeroHeadlineDisplay(prevIdx !== idx);
      });
    });

    window.setInterval(function () {
      state.headlineIdx = (state.headlineIdx + 1) % DATA.productMeta.length;
      updateHeroHeadlineDisplay(true);
    }, 3200);

    var cursor = 0;
    window.setInterval(function () {
      var slot = cursor % 4;
      state.chipSteps[slot] = (state.chipSteps[slot] + 1) % 3;
      cursor += 1;
      updateHeroChipsDisplay(slot);
    }, 1800);
  }

  /* ── TrustBar Interactive Clusters & Scene ──────────────── */
  function renderTrustCluster() {
    var clusters = t('trustBar.clusters', null, 'common') || [];
    var sectors = t('trustBar.sectors', null, 'common') || [];
    var cluster = clusters[state.activeCluster] || clusters[0];
    if (!cluster) return;

    var tabButtons = document.querySelectorAll('[data-trust-tab]');
    tabButtons.forEach(function (btn, idx) {
      var active = idx === state.activeCluster;
      btn.classList.toggle('trust-tab-btn--active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    var tabsRow = document.getElementById('trust-tabs-row');
    if (tabsRow && tabsRow.scrollWidth > tabsRow.clientWidth + 4 && tabButtons[state.activeCluster]) {
      var activeBtn = tabButtons[state.activeCluster];
      var targetLeft = activeBtn.offsetLeft - Math.max(0, (tabsRow.clientWidth - activeBtn.offsetWidth) / 2);
      tabsRow.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }

    var titleEl = document.getElementById('trust-spotlight-title');
    var descEl = document.getElementById('trust-spotlight-desc');
    var topbarTitle = document.getElementById('trust-topbar-title');
    var progressBar = document.getElementById('trust-progress-bar');
    var liveBadge = document.getElementById('trust-live-badge');

    if (titleEl) titleEl.textContent = cluster.title;
    if (descEl) descEl.textContent = cluster.description;
    if (topbarTitle) topbarTitle.textContent = cluster.tabLabel;
    if (liveBadge) {
      liveBadge.style.setProperty('--badge-accent', cluster.accent);
      liveBadge.style.setProperty('--badge-bg', cluster.accent + '14');
    }
    if (progressBar) {
      progressBar.style.backgroundColor = cluster.accent;
      progressBar.style.transition = 'none';
      progressBar.style.width = '0%';
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          progressBar.style.transition = state.trustPaused ? 'width 0.2s ease' : 'width 4.8s linear';
          progressBar.style.width = '100%';
        });
      });
    }

    var body = document.getElementById('trust-visual-body');
    if (body) {
      body.textContent = '';
      if (cluster.id === 'education') {
        var edu = t('trustBar.workflowScenes.education') || {};
        var stack = el('div', 'trust-scene-stack');
        var grid = el('div', 'trust-steps-grid');
        var steps = Array.isArray(edu.steps) ? edu.steps : [];
        steps.forEach(function (step, i) {
          var isFinal = i === 2;
          var pill = el('div', 'trust-step-pill' + (isFinal ? ' trust-step-pill--active' : ''));
          if (isFinal) {
            pill.style.setProperty('--step-border', cluster.accent + '55');
            pill.style.setProperty('--step-bg', cluster.accent + '10');
          }
          var dot = el('span', 'trust-step-dot');
          dot.style.backgroundColor = isFinal ? '#10b981' : cluster.accent;
          pill.appendChild(dot);
          pill.appendChild(el('span', 'trust-step-label', step));
          grid.appendChild(pill);
        });
        var rows = el('div', 'trust-row-list');
        (edu.suites || []).forEach(function (s, idx) {
          var meta = SCENE_ROW_META.education[idx] || SCENE_ROW_META.education[0];
          rows.appendChild(buildWorkflowRow(s.title, s.detail, s.badge, meta));
        });
        stack.appendChild(grid);
        stack.appendChild(rows);
        body.appendChild(stack);
      } else {
        var list = el('div', 'trust-row-list');
        var items = t('trustBar.workflowScenes.' + cluster.id) || [];
        var metas = SCENE_ROW_META[cluster.id] || [];
        items.forEach(function (row, idx) {
          var meta = metas[idx] || { icon: 'fa-circle-check', color: cluster.accent };
          list.appendChild(buildWorkflowRow(row.title, row.detail, row.badge, meta));
        });
        body.appendChild(list);
      }
    }

    var footer = document.getElementById('trust-stage-footer');
    if (footer) {
      var activeSectors = [];
      sectors.forEach(function (name, idx) {
        var meta = SECTOR_META[idx % SECTOR_META.length];
        if (meta.clusterIdx === state.activeCluster) activeSectors.push({ name: name, meta: meta });
      });
      var track = el('div', 'trust-footer-track');
      track.style.setProperty('--footer-marquee-duration', Math.max(14, activeSectors.length * 4) + 's');
      for (var copy = 0; copy < 2; copy++) {
        var grp = el('div', copy === 1 ? 'trust-footer-group trust-footer-group--dup' : 'trust-footer-group');
        if (copy === 1) grp.setAttribute('aria-hidden', 'true');
        activeSectors.forEach(function (s) {
          var chip = el('span', 'trust-stage-chip');
          var ic = el('i', 'fa-solid ' + s.meta.icon + ' trust-chip-icon');
          ic.style.color = s.meta.color;
          chip.appendChild(ic);
          chip.appendChild(el('span', '', s.name));
          grp.appendChild(chip);
        });
        track.appendChild(grp);
      }
      footer.textContent = '';
      footer.appendChild(track);
    }

    if (hasGsap() && body) {
      window.gsap.fromTo(
        body.querySelectorAll('.trust-row-card, .trust-step-pill'),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function buildWorkflowRow(title, detail, badgeText, meta) {
    var row = el('div', 'trust-row-card');
    row.style.setProperty('--item-color', meta.color);
    row.style.setProperty('--item-icon-bg', meta.color + '16');
    row.style.setProperty('--item-badge-bg', meta.color + '14');

    var left = el('div', 'trust-row-main');
    var iconBox = el('span', 'trust-row-icon');
    var ic = el('i', 'fa-solid ' + meta.icon);
    ic.setAttribute('aria-hidden', 'true');
    iconBox.appendChild(ic);

    var textWrap = el('div', 'trust-row-text');
    textWrap.appendChild(el('div', 'trust-row-title', title));
    if (detail) textWrap.appendChild(el('div', 'trust-row-subtitle', detail));
    left.appendChild(iconBox);
    left.appendChild(textWrap);

    var badge = el('span', 'trust-row-badge', badgeText);

    row.appendChild(left);
    row.appendChild(badge);
    return row;
  }

  function initTrustBar() {
    var section = document.getElementById('sectors');
    if (!section) return;

    section.addEventListener('mouseenter', function () { state.trustPaused = true; });
    section.addEventListener('mouseleave', function () { state.trustPaused = false; });

    document.querySelectorAll('[data-trust-tab]').forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        state.activeCluster = idx;
        renderTrustCluster();
      });
    });

    var prevBtn = document.getElementById('trust-prev-btn');
    var nextBtn = document.getElementById('trust-next-btn');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.activeCluster = Math.max(0, state.activeCluster - 1);
        renderTrustCluster();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.activeCluster = Math.min(3, state.activeCluster + 1);
        renderTrustCluster();
      });
    }

    window.setInterval(function () {
      if (state.trustPaused) return;
      state.activeCluster = (state.activeCluster + 1) % 4;
      renderTrustCluster();
    }, 4800);

    renderTrustCluster();
  }

  /* ── Single-Page Product Navigation & Highlight ─────────── */
  function setActiveFilter(filterKey) {
    state.activeFilter = filterKey || 'all';
    document.querySelectorAll('[data-filter-key]').forEach(function (b) {
      b.classList.toggle('psection-filter-btn--active', b.getAttribute('data-filter-key') === state.activeFilter);
    });
    var visibleChapters = [];
    document.querySelectorAll('[data-product-chapter]').forEach(function (chapter) {
      var pid = chapter.getAttribute('data-product-chapter');
      var match = state.activeFilter === 'all' || FILTER_MAP[pid] === state.activeFilter;
      chapter.classList.toggle('is-hidden', !match);
      if (match) visibleChapters.push(chapter);
    });
    if (hasGsap() && visibleChapters.length) {
      window.gsap.fromTo(
        visibleChapters,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }
  }

  function initProductAnchors() {
    document.querySelectorAll('[data-scroll-product]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var pid = link.getAttribute('data-scroll-product');
        if (!pid) return;
        e.preventDefault();

        var productsGroup = document.getElementById('nav-products-group');
        var productsBtn = document.getElementById('nav-products-btn');
        if (productsGroup) productsGroup.classList.remove('is-open');
        if (productsBtn) productsBtn.setAttribute('aria-expanded', 'false');

        setActiveFilter('all');

        var anchor = document.getElementById('product-card-' + pid);
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });

        document.querySelectorAll('[data-product-chapter]').forEach(function (ch) {
          ch.classList.toggle('pcard-chapter--highlighted', ch.getAttribute('data-product-chapter') === pid);
        });
        if (highlightTimer) window.clearTimeout(highlightTimer);
        highlightTimer = window.setTimeout(function () {
          document.querySelectorAll('[data-product-chapter]').forEach(function (ch) {
            ch.classList.remove('pcard-chapter--highlighted');
          });
        }, 1700);
      });
    });
  }

  /* ── Products Filtering, Drawers & Video Modal ──────────── */
  function renderDrawerForProduct(productId) {
    var prod = getLocalizedProduct(productId);
    var st = state.cardState[productId];
    var drawer = document.getElementById('drawer-' + productId);
    var toggleBtn = document.getElementById('drawer-toggle-' + productId);
    if (!drawer || !toggleBtn) return;

    var groups = t('moduleCatalog.' + productId, null, 'catalog') || [];
    var allItems = [];
    groups.forEach(function (g) { (g.items || []).forEach(function (it) { allItems.push(it); }); });

    var toggleSpan = toggleBtn.querySelector('.pcard-expand-label');
    var toggleArrow = toggleBtn.querySelector('.pcard-expand-arrow');
    toggleBtn.setAttribute('aria-expanded', st.drawerOpen ? 'true' : 'false');
    if (toggleSpan) {
      toggleSpan.textContent = st.drawerOpen
        ? t('productCard.hideModules')
        : t('productCard.showModulesCount', { count: allItems.length });
    }
    if (toggleArrow) toggleArrow.classList.toggle('is-rotated', st.drawerOpen);

    drawer.classList.toggle('is-hidden', !st.drawerOpen);
    if (!st.drawerOpen) return;

    var titleEl = drawer.querySelector('.pcard-drawer-heading');
    if (titleEl) {
      titleEl.textContent = st.drawerCat === 'all'
        ? t('productCard.completeDirectory', { count: allItems.length })
        : t('productCard.showingOnlyModule', { title: (groups[st.drawerCat] || {}).shortLabel || '' });
    }

    var pillsWrap = drawer.querySelector('.pcard-filter-bar');
    if (pillsWrap) {
      pillsWrap.textContent = '';
      var isAll = st.drawerCat === 'all';
      var allBtn = el('button', 'pcard-filter-chip' + (isAll ? ' pcard-filter-chip--active' : ''));
      allBtn.type = 'button';
      allBtn.setAttribute('role', 'tab');
      allBtn.setAttribute('aria-selected', isAll ? 'true' : 'false');
      if (isAll) allBtn.appendChild(el('span', 'pcard-filter-bg'));
      allBtn.appendChild(el('span', 'pcard-filter-label', t('productCard.allModulesCount', { count: allItems.length })));
      allBtn.addEventListener('click', function () {
        st.drawerCat = 'all';
        renderDrawerForProduct(productId);
        allBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
      });
      pillsWrap.appendChild(allBtn);

      groups.forEach(function (g, gIdx) {
        var active = st.drawerCat === gIdx;
        var gBtn = el('button', 'pcard-filter-chip' + (active ? ' pcard-filter-chip--active' : ''));
        gBtn.type = 'button';
        gBtn.setAttribute('role', 'tab');
        gBtn.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) gBtn.appendChild(el('span', 'pcard-filter-bg'));
        gBtn.appendChild(el('span', 'pcard-filter-label', g.shortLabel + ' (' + g.items.length + ')'));
        gBtn.addEventListener('click', function () {
          st.drawerCat = gIdx;
          renderDrawerForProduct(productId);
          gBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        });
        pillsWrap.appendChild(gBtn);
      });
    }

    var content = drawer.querySelector('.pcard-drawer-grid-mount');
    if (content) {
      content.textContent = '';
      if (st.drawerCat === 'all') {
        var allGrid = el('div', 'pcard-drawer-grid');
        groups.forEach(function (g, gIdx) {
          var card = el('div', 'pcard-drawer-col');
          var head = el('div', 'pcard-drawer-col-head');
          head.style.color = prod.color;
          head.appendChild(el('span', '', '0' + (gIdx + 1)));
          head.appendChild(el('span', '', '·'));
          head.appendChild(el('span', '', g.shortLabel));
          card.appendChild(head);
          var list = el('div', 'pcard-drawer-items');
          g.items.forEach(function (it) {
            var itemWrap = el('div');
            itemWrap.appendChild(el('div', 'pcard-drawer-item-name', it.name));
            itemWrap.appendChild(el('div', 'pcard-drawer-item-brief', it.brief));
            list.appendChild(itemWrap);
          });
          card.appendChild(list);
          allGrid.appendChild(card);
        });
        content.appendChild(allGrid);
      } else {
        var singleGrid = el('div', 'pcard-drawer-single-grid');
        ((groups[st.drawerCat] || {}).items || []).forEach(function (it) {
          var sCard = el('div', 'pcard-drawer-single-card');
          var inner = el('div');
          inner.appendChild(el('div', 'pcard-drawer-item-name', it.name));
          inner.appendChild(el('div', 'pcard-drawer-item-brief', it.brief));
          sCard.appendChild(inner);
          singleGrid.appendChild(sCard);
        });
        content.appendChild(singleGrid);
      }
      if (hasGsap()) {
        window.gsap.fromTo(
          content.querySelectorAll('.pcard-drawer-col, .pcard-drawer-single-card'),
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.34, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }
    }
  }

  function initVideoLightbox() {
    var modal = document.getElementById('video-lightbox-modal');
    if (!modal) return;

    var cardEl = document.getElementById('lightbox-card');
    var titleEl = document.getElementById('lightbox-title');
    var desktopVid = document.getElementById('lightbox-video-desktop');
    var mobileVid = document.getElementById('lightbox-video-mobile');
    var closeBtn = document.getElementById('lightbox-close-btn');

    function closeModal() {
      modal.classList.add('is-hidden');
      document.body.style.overflow = '';
      [desktopVid, mobileVid].forEach(function (v) {
        if (v) {
          v.pause();
          v.removeAttribute('src');
          v.load();
        }
      });
    }

    function openModal(productId, resumeTime) {
      var prod = getLocalizedProduct(productId);
      var vCfg = prod.video || {};
      var hasMobile = Boolean(vCfg.mobileMp4);
      if (titleEl) titleEl.textContent = prod.name;
      if (cardEl) cardEl.classList.toggle('pcard-lightbox-card--mobile-video', hasMobile);

      if (desktopVid) {
        desktopVid.className = 'pcard-lightbox-video' + (hasMobile ? ' pcard-video-variant--desktop' : '');
        if (vCfg.mp4) {
          desktopVid.poster = vCfg.poster || '';
          desktopVid.src = vCfg.mp4;
          desktopVid.currentTime = resumeTime || 0;
          desktopVid.play().catch(function () {});
        }
      }
      if (mobileVid) {
        mobileVid.classList.toggle('is-hidden', !hasMobile);
        if (hasMobile) {
          mobileVid.className = 'pcard-lightbox-video pcard-video-variant--mobile';
          mobileVid.src = vCfg.mobileMp4;
          mobileVid.currentTime = 0;
          mobileVid.play().catch(function () {});
        }
      }

      document.body.style.overflow = 'hidden';
      modal.classList.remove('is-hidden');
    }

    document.querySelectorAll('[data-open-lightbox]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var pid = trigger.getAttribute('data-open-lightbox');
        var chapterCard = trigger.closest('.pcard-native-wrap');
        var resume = 0;
        if (chapterCard) {
          var inlineVid = chapterCard.querySelector('video');
          if (inlineVid && inlineVid.offsetParent !== null) resume = inlineVid.currentTime || 0;
        }
        openModal(pid, resume);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.classList.contains('is-hidden')) closeModal();
    });
  }

  function initVideoViewportPlayback() {
    var videos = Array.prototype.slice.call(document.querySelectorAll('.pcard-video-native'));
    if (!videos.length) return;

    if ('IntersectionObserver' in window) {
      var vObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var vid = entry.target;
          if (entry.isIntersecting && !document.hidden) {
            if (vid.preload === 'none') vid.preload = 'metadata';
            vid.play().catch(function () {});
          } else {
            if (!vid.paused) vid.pause();
          }
        });
      }, { rootMargin: '250px 0px', threshold: 0.01 });

      videos.forEach(function (vid) {
        var rect = vid.getBoundingClientRect();
        var nearView = rect.bottom >= -250 && rect.top <= window.innerHeight + 250;
        if (!nearView && !vid.paused) vid.pause();
        vObs.observe(vid);
      });

      document.addEventListener('visibilitychange', function () {
        videos.forEach(function (vid) {
          if (document.hidden) {
            if (!vid.paused) vid.pause();
          } else {
            var r = vid.getBoundingClientRect();
            if (r.bottom >= -250 && r.top <= window.innerHeight + 250) {
              vid.play().catch(function () {});
            }
          }
        });
      });
    } else {
      videos.forEach(function (vid) { vid.play().catch(function () {}); });
    }
  }

  function initProductsSection() {
    document.querySelectorAll('[data-filter-key]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActiveFilter(btn.getAttribute('data-filter-key') || 'all');
      });
    });

    DATA.productMeta.forEach(function (meta) {
      var pid = meta.id;
      var toggleBtn = document.getElementById('drawer-toggle-' + pid);
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function () {
          var st = state.cardState[pid];
          st.drawerOpen = !st.drawerOpen;
          if (st.drawerOpen) st.drawerCat = 'all';
          renderDrawerForProduct(pid);
        });
      }

      var drawer = document.getElementById('drawer-' + pid);
      if (drawer) {
        var pills = drawer.querySelector('.pcard-filter-bar');
        var prev = drawer.querySelector('.pcard-scroll-prev');
        var next = drawer.querySelector('.pcard-scroll-next');
        if (pills && prev && next) {
          prev.addEventListener('click', function () { pills.scrollBy({ left: -220, behavior: 'smooth' }); });
          next.addEventListener('click', function () { pills.scrollBy({ left: 220, behavior: 'smooth' }); });
        }
      }
    });

    initVideoViewportPlayback();
    initVideoLightbox();
  }

  /* ── Testimonials, FAQ, Contact & Scroll-To-Top ─────────── */
  function renderTestimonial(animateChange) {
    var list = t('about.testimonials') || [];
    var item = list[state.quoteIdx % list.length];
    if (!item) return;

    var quoteEl = document.getElementById('testimonial-quote');
    var avatarEl = document.getElementById('testimonial-avatar');
    var authorEl = document.getElementById('testimonial-author');
    var roleEl = document.getElementById('testimonial-role');

    if (quoteEl) quoteEl.textContent = '“' + item.quote + '”';
    if (avatarEl) {
      avatarEl.textContent = item.author.split(' ').map(function (n) { return n[0]; }).join('');
    }
    if (authorEl) authorEl.textContent = item.author;
    if (roleEl) roleEl.textContent = item.role;

    document.querySelectorAll('[data-quote-dot]').forEach(function (dot, idx) {
      dot.classList.toggle('is-active', idx === state.quoteIdx);
    });

    if (animateChange && hasGsap()) {
      window.gsap.fromTo(
        '#testimonial-quote, #testimonials-stage .testimonial-author-row',
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function initTestimonialsAndFaq() {
    var cardArea = document.getElementById('testimonials-stage');
    var prevBtn = document.getElementById('testimonial-prev');
    var nextBtn = document.getElementById('testimonial-next');
    var count = (t('about.testimonials') || []).length || 3;

    if (cardArea) {
      cardArea.addEventListener('mouseenter', function () { state.quotePaused = true; });
      cardArea.addEventListener('mouseleave', function () { state.quotePaused = false; });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.quoteIdx = (state.quoteIdx - 1 + count) % count;
        renderTestimonial(true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.quoteIdx = (state.quoteIdx + 1) % count;
        renderTestimonial(true);
      });
    }
    document.querySelectorAll('[data-quote-dot]').forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        state.quoteIdx = idx;
        renderTestimonial(true);
      });
    });

    window.setInterval(function () {
      if (state.quotePaused || !document.getElementById('testimonial-quote')) return;
      state.quoteIdx = (state.quoteIdx + 1) % count;
      renderTestimonial(true);
    }, 5000);

    document.querySelectorAll('[data-faq-btn]').forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        state.openFaq = state.openFaq === idx ? -1 : idx;
        document.querySelectorAll('[data-faq-card]').forEach(function (card, cIdx) {
          var isOpen = cIdx === state.openFaq;
          card.classList.toggle('is-open', isOpen);
          var b = card.querySelector('[data-faq-btn]');
          if (b) b.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
      });
    });
  }

  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var wrap = document.getElementById('contact-select-wrap');
    var btn = document.getElementById('contact-select-btn');
    var labelEl = document.getElementById('contact-select-label');
    var menu = document.getElementById('contact-select-menu');
    var successPill = document.getElementById('contact-success-pill');
    var submitBtn = document.getElementById('contact-submit-btn');

    function setInterest(val, text) {
      state.selectedProductInterest = val;
      if (labelEl) labelEl.textContent = text;
      if (btn) btn.classList.toggle('has-value', val !== '');
      if (menu) {
        menu.querySelectorAll('[data-interest-val]').forEach(function (opt) {
          var isSel = opt.getAttribute('data-interest-val') === val;
          opt.setAttribute('data-selected', isSel ? 'true' : 'false');
          opt.setAttribute('aria-selected', isSel ? 'true' : 'false');
          var chk = opt.querySelector('.contact-opt-check');
          if (chk) chk.classList.toggle('is-hidden', !isSel || val === '');
        });
      }
    }

    var params = new URLSearchParams(window.location.search);
    var urlProduct = params.get('product');
    if (urlProduct) setInterest(urlProduct, urlProduct);

    document.querySelectorAll('[data-request-demo-product]').forEach(function (cta) {
      cta.addEventListener('click', function () {
        var pid = cta.getAttribute('data-request-demo-product');
        if (!pid) return;
        var enProdName = DATA.locales.en.products.items[pid] ? DATA.locales.en.products.items[pid].name : pid;
        var locProdName = getLocalizedProduct(pid).name;
        setInterest(enProdName, locProdName);
      });
    });

    if (btn && wrap && menu) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = wrap.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      menu.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-interest-val]');
        if (!opt) return;
        setInterest(opt.getAttribute('data-interest-val') || '', opt.getAttribute('data-interest-label') || opt.textContent.trim());
        wrap.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });

      document.addEventListener('mousedown', function (e) {
        if (!wrap.contains(e.target)) {
          wrap.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('contact-name');
      var emailInput = document.getElementById('contact-email');
      var orgInput = document.getElementById('contact-organization');
      if (!nameInput.value.trim() || !emailInput.value.trim() || !orgInput.value.trim()) return;

      if (submitBtn) submitBtn.classList.add('is-hidden');
      if (successPill) successPill.classList.remove('is-hidden');
      form.reset();
      setInterest('', t('contact.selectInterest'));

      window.setTimeout(function () {
        if (successPill) successPill.classList.add('is-hidden');
        if (submitBtn) submitBtn.classList.remove('is-hidden');
      }, 5000);
    });
  }

  function initScrollProgressAndReveal() {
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
      var updateScrollUI = function () {
        scrollTicking = false;
        var y = window.scrollY;
        var visible = y > 280;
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
          window.requestAnimationFrame(updateScrollUI);
        }
      }, { passive: true });
      updateScrollUI();

      scrollBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
      window.gsap.registerPlugin(window.ScrollTrigger);
      document.documentElement.classList.add('gsap-ready');

      document.querySelectorAll('.reveal-up').forEach(function (node) {
        node.classList.add('is-visible');
        if (node.classList.contains('about-dark-block') || node.classList.contains('pcard-chapter')) return;
        window.gsap.fromTo(
          node,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: node, start: 'top 94%', once: true }
          }
        );
      });

      document.querySelectorAll('[data-product-chapter]').forEach(function (chapter) {
        var highlights = chapter.querySelectorAll('.pcard-highlight-item');
        if (highlights.length) {
          window.gsap.fromTo(
            highlights,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: highlights[0], start: 'top 92%', once: true }
            }
          );
        }
        var statTiles = chapter.querySelectorAll('.pcard-stat-tile');
        if (statTiles.length) {
          window.gsap.fromTo(
            statTiles,
            { scale: 0.94, y: 14, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: statTiles[0], start: 'top 92%', once: true }
            }
          );
        }
      });

      var reasonsBlock = document.querySelector('.about-dark-block');
      var reasons = Array.prototype.slice.call(document.querySelectorAll('.about-reason-card'));
      if (reasons.length) {
        var anchorIdx = reasons.length > 1 ? 1 : 0;
        var hasStartedReasons = false;
        window.gsap.set(reasons, { opacity: 0 });
        window.ScrollTrigger.create({
          trigger: reasonsBlock || reasons[0],
          start: 'top 76%',
          once: true,
          onEnter: function () {
            if (hasStartedReasons) return;
            hasStartedReasons = true;
            var grid3Col = window.innerWidth >= 1024 && reasons.length >= 4;
            var anchorCard = reasons[anchorIdx];
            reasons.forEach(function (card, idx) {
              if (grid3Col && anchorCard) {
                var isAnchor = idx === anchorIdx;
                var dx = isAnchor ? 0 : (anchorCard.offsetLeft - card.offsetLeft);
                var dy = isAnchor ? 0 : (anchorCard.offsetTop - card.offsetTop);
                card.style.zIndex = isAnchor ? '6' : String(5 - Math.abs(idx - anchorIdx));
                window.gsap.fromTo(
                  card,
                  {
                    x: dx,
                    y: dy,
                    scale: isAnchor ? 0.92 : 0.85,
                    opacity: isAnchor ? 0.25 : 0
                  },
                  {
                    x: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                    duration: isAnchor ? 0.45 : 0.92,
                    delay: isAnchor ? 0.02 : 0.14 + (idx < 3 ? 0 : 0.07),
                    ease: 'power3.out',
                    clearProps: 'transform,opacity,zIndex'
                  }
                );
              } else {
                window.gsap.fromTo(
                  card,
                  { y: 20, opacity: 0 },
                  {
                    y: 0,
                    opacity: 1,
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: 'power3.out',
                    clearProps: 'transform,opacity'
                  }
                );
              }
            });
          }
        });
      }

      var faqs = document.querySelectorAll('[data-faq-card]');
      if (faqs.length) {
        window.gsap.fromTo(
          faqs,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: faqs[0], start: 'top 92%', once: true }
          }
        );
      }
    } else if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal-up').forEach(function (node) {
        observer.observe(node);
      });
    } else {
      document.querySelectorAll('.reveal-up').forEach(function (node) {
        node.classList.add('is-visible');
      });
    }
  }

  /* ── Full Page i18n Synchronization ─────────────────────── */
  function applyLanguage(langCode) {
    var valid = DATA.supportedLanguages.some(function (l) { return l.code === langCode; });
    state.lang = valid ? langCode : 'en';
    document.documentElement.lang = state.lang;
    safeStorageSet(STORAGE_LANG_KEY, state.lang);

    // Language switcher indicator
    var meta = DATA.supportedLanguages.find(function (l) { return l.code === state.lang; }) || DATA.supportedLanguages[0];
    var codeEl = document.getElementById('nav-lang-code');
    var langBtn = document.getElementById('nav-lang-btn');
    if (codeEl) codeEl.textContent = meta.shortLabel;
    if (langBtn) {
      langBtn.setAttribute('aria-label', t('nav.changeLanguage'));
      langBtn.setAttribute('title', t('nav.changeLanguage'));
    }

    document.querySelectorAll('[data-lang-option]').forEach(function (opt) {
      var code = opt.getAttribute('data-lang-option');
      var sel = code === state.lang;
      opt.classList.toggle('navbar-lang-option--active', sel);
      opt.setAttribute('aria-selected', sel ? 'true' : 'false');
      var st = opt.querySelector('.navbar-lang-status i');
      if (st) st.className = sel ? 'fa-solid fa-check navbar-lang-check' : 'fa-solid fa-arrow-right navbar-lang-hover-arrow';
    });

    // Generic declarative i18n text, placeholders & aria attributes
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var val = t(node.getAttribute('data-i18n'));
      if (val !== undefined) node.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (node) {
      var val = t(node.getAttribute('data-i18n-placeholder'));
      if (val !== undefined) {
        node.setAttribute('placeholder', val);
        node.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      var val = t(node.getAttribute('data-i18n-aria'));
      if (val !== undefined) node.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (node) {
      var val = t(node.getAttribute('data-i18n-title'));
      if (val !== undefined) node.setAttribute('title', val);
    });

    // Dynamic Product Blocks on Home Page
    updateHeroHeadlineDisplay();
    updateHeroChipsDisplay();

    DATA.productMeta.forEach(function (pMeta) {
      var pid = pMeta.id;

      // Hero Card Modules List
      var heroList = document.getElementById('hero-modules-' + pid);
      if (heroList) {
        var hMods = t('heroCardModules.' + pid, null, 'catalog') || [];
        var loop = hMods.concat(hMods);
        heroList.textContent = '';
        loop.forEach(function (modName, mIdx) {
          var row = el('div', 'hero-module-row' + (mIdx >= hMods.length ? ' hero-module-row--dup' : ''));
          var dot = el('span', 'hero-module-dot');
          dot.style.backgroundColor = pMeta.color;
          row.appendChild(dot);
          row.appendChild(el('span', 'hero-module-text', modName));
          heroList.appendChild(row);
        });
      }

      // Key Highlights in ProductChapter
      var hl = t('keyHighlights.' + pid, null, 'catalog') || [];
      document.querySelectorAll('[data-highlight-card="' + pid + '"]').forEach(function (row, idx) {
        if (!hl[idx]) return;
        var tEl = row.querySelector('.pcard-highlight-title');
        var dEl = row.querySelector('.pcard-highlight-detail');
        if (tEl) tEl.textContent = hl[idx].title;
        if (dEl) dEl.textContent = hl[idx].detail;
      });

      renderDrawerForProduct(pid);
    });

    // Contact Select Dropdown Options
    var selectMenu = document.getElementById('contact-select-menu');
    var selectBtnLabel = document.getElementById('contact-select-label');
    if (selectMenu) {
      var opts = [
        { val: '', label: t('contact.selectInterest') },
        { val: 'Full Suite', label: t('contact.fullSuite') },
        { val: 'School Education Management System', label: getLocalizedProduct('school-erp').name },
        { val: 'Integrated University Management System (IUMS)', label: getLocalizedProduct('iums').name },
        { val: 'Budget & Finance Management System', label: getLocalizedProduct('finance').name },
        { val: 'HR Bridge (HR & Payroll Management)', label: getLocalizedProduct('hr-bridge').name }
      ];
      selectMenu.querySelectorAll('[data-interest-val]').forEach(function (node, idx) {
        if (!opts[idx]) return;
        node.setAttribute('data-interest-label', opts[idx].label);
        var sp = node.querySelector('span');
        if (sp) sp.textContent = opts[idx].label;
      });
      if (selectBtnLabel && !state.selectedProductInterest) {
        selectBtnLabel.textContent = t('contact.selectInterest');
      }
    }

    renderTrustCluster();
    renderTestimonial();

    applyTheme(state.theme);
    if (hasGsap() && window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  /* ── Initialize Everything on DOM Ready ─────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(state.theme);
    initNavbar();
    initHero();
    initTrustBar();
    initProductAnchors();
    initProductsSection();
    initTestimonialsAndFaq();
    initContactForm();
    initScrollProgressAndReveal();

    if (state.lang !== 'en') {
      applyLanguage(state.lang);
    } else {
      applyLanguage('en');
    }

    if (!heroHasAnimated) {
      heroHasAnimated = true;
      runHeroEntrance();
      initHeadingBlurReveals();
    }

    var refreshST = function () {
      if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
        window.ScrollTrigger.refresh();
      }
    };
    window.addEventListener('load', refreshST);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshST);
    }
  });
})();
