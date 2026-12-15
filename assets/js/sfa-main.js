/* =========================================================
   SFA TECHNOLOGIES — UNIFIED STANDALONE INTERACTIVE RUNTIME
   Zero external dependencies | Works over file:// & HTTP
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'saral_theme';
  var isProductsPage = document.body.hasAttribute('data-products-page');
  var prefersReducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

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
    window.addEventListener('scroll', function () {
      if (header) header.classList.toggle('navbar-header--scrolled', window.scrollY > 24);
    }, { passive: true });

    // Multi-dropdown Navigation (About, Services, Products)
    var dropdowns = document.querySelectorAll('[data-nav-dropdown]');
    function closeAllDropdowns(except) {
      dropdowns.forEach(function (grp) {
        if (grp === except) return;
        grp.classList.remove('is-open');
        var btn = grp.querySelector('[aria-haspopup="true"]');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    dropdowns.forEach(function (grp) {
      var btn = grp.querySelector('[aria-haspopup="true"]');
      if (!btn) return;
      grp.addEventListener('mouseenter', function () {
        closeAllDropdowns(grp);
        grp.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      });
      grp.addEventListener('mouseleave', function () {
        grp.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var willOpen = !grp.classList.contains('is-open');
        closeAllDropdowns(willOpen ? grp : null);
        grp.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('mousedown', function (e) {
      var inside = false;
      dropdowns.forEach(function (grp) { if (grp.contains(e.target)) inside = true; });
      if (!inside) closeAllDropdowns(null);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
        closeApplyModal();
        closeGalleryModal();
      } else if (e.key === 'ArrowLeft') {
        stepGalleryModal(-1);
      } else if (e.key === 'ArrowRight') {
        stepGalleryModal(1);
      }
    });

    // Mobile drawer accordions
    document.querySelectorAll('[data-drawer-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-drawer-toggle');
        var sub = document.getElementById(targetId);
        if (!sub) return;
        var open = sub.classList.toggle('is-hidden') === false;
        btn.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    // On standalone SFA pages (non-products), manage Mobile Drawer, Theme Toggle & Scroll-To-Top
    if (!isProductsPage) {
      applyTheme(safeGet(THEME_KEY) === 'dark' ? 'dark' : 'light');

      var themeBtn = document.getElementById('theme-toggle-btn');
      if (themeBtn) {
        themeBtn.addEventListener('click', function () {
          var current = document.documentElement.getAttribute('data-theme');
          applyTheme(current === 'dark' ? 'light' : 'dark');
        });
      }

      var menuBtn = document.getElementById('nav-mobile-toggle');
      var drawer = document.getElementById('nav-mobile-drawer');
      if (menuBtn && drawer) {
        menuBtn.addEventListener('click', function () {
          var isClosed = drawer.classList.toggle('is-hidden');
          menuBtn.classList.toggle('navbar-menu-btn--open', !isClosed);
          menuBtn.setAttribute('aria-expanded', !isClosed ? 'true' : 'false');
          var ic = menuBtn.querySelector('i');
          if (ic) ic.className = 'fa-solid ' + (!isClosed ? 'fa-xmark' : 'fa-bars');
        });
        drawer.querySelectorAll('a').forEach(function (a) {
          a.addEventListener('click', function () {
            drawer.classList.add('is-hidden');
            menuBtn.classList.remove('navbar-menu-btn--open');
            menuBtn.setAttribute('aria-expanded', 'false');
            var ic = menuBtn.querySelector('i');
            if (ic) ic.className = 'fa-solid fa-bars';
          });
        });
      }

      // Scroll-to-Top circular progress + Reveal transitions
      var scrollBtn = document.getElementById('scroll-top-btn');
      var circle = document.getElementById('scroll-top-circle');
      var circumference = 2 * Math.PI * 20;
      if (scrollBtn && circle) {
        circle.style.strokeDasharray = String(circumference);
        var updateScroll = function () {
          scrollBtn.classList.toggle('is-visible', window.scrollY > 260);
          var docH = document.documentElement.scrollHeight - window.innerHeight;
          var ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
          circle.style.strokeDashoffset = String(circumference * (1 - ratio));
        };
        window.addEventListener('scroll', updateScroll, { passive: true });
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
    var play = function () {
      var origHtml = headingEl.innerHTML;
      headingEl.style.opacity = '1';
      var chars = splitHeadingNodesForBlur(headingEl);
      if (!chars.length) return;
      window.gsap.fromTo(
        chars,
        { opacity: 0, y: 6, filter: 'blur(8px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.34,
          stagger: 0.014,
          ease: 'power2.out',
          clearProps: 'transform,opacity,filter',
          onComplete: function () {
            headingEl.innerHTML = origHtml;
          }
        }
      );
    };
    if (immediate) {
      play();
      return;
    }
    headingEl.style.opacity = '0';
    window.ScrollTrigger.create({
      trigger: headingEl,
      start: 'top 92%',
      once: true,
      onEnter: play
    });
  }

      if (hasGsap() && typeof window.ScrollTrigger !== 'undefined') {
        window.gsap.registerPlugin(window.ScrollTrigger);
        document.documentElement.classList.add('gsap-ready');

        var homeHero = document.querySelector('.sfa-home-hero');
        if (homeHero) {
          animateHeadingBlurSweep(homeHero.querySelector('h1'), true);
          var htl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
          htl.from('.sfa-home-hero .sfa-hero-badge, .sfa-home-hero p, .sfa-home-hero .sfa-hero-cta-row', {
            y: 22, opacity: 0, duration: 0.52, stagger: 0.08, clearProps: 'transform,opacity'
          }).from('.sfa-hero-photo-frame', {
            scale: 0.96, y: 18, opacity: 0, duration: 0.55, clearProps: 'transform,opacity'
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
            node.classList.contains('sfa-sol-card') ||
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
          '.sfa-sol-card',
          '.sfa-tech-card',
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
          var perItemDelay = sel === '.sfa-tech-card' ? 0.02 : 0.05;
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

  /* ── Home: Filterable Tech Stack ────────────────────────── */
  function initTechFilter() {
    var btns = document.querySelectorAll('[data-tech-filter]');
    var cards = document.querySelectorAll('[data-tech-cat]');
    if (!btns.length || !cards.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-tech-filter') || 'all';
        btns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        var visibleCards = [];
        cards.forEach(function (card) {
          var cardCats = (card.getAttribute('data-tech-cat') || '').split(',');
          var show = cat === 'all' || cardCats.indexOf(cat) !== -1;
          card.classList.toggle('is-hidden', !show);
          if (show) visibleCards.push(card);
        });
        if (hasGsap() && visibleCards.length) {
          window.gsap.fromTo(
            visibleCards,
            { scale: 0.94, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.28, stagger: 0.025, ease: 'power2.out', clearProps: 'transform,opacity' }
          );
        }
      });
    });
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

    var wrap = document.getElementById('sfa-select-wrap');
    var selBtn = document.getElementById('sfa-select-btn');
    var selLabel = document.getElementById('sfa-select-label');
    var selMenu = document.getElementById('sfa-select-menu');
    var selHidden = document.getElementById('inq-service');

    function setServiceVal(val, text) {
      if (selHidden) selHidden.value = val;
      if (selLabel) selLabel.textContent = text;
      if (selBtn) selBtn.classList.toggle('has-value', val !== '');
      if (selMenu) {
        selMenu.querySelectorAll('[data-sfa-opt]').forEach(function (opt) {
          var isSel = (opt.getAttribute('data-sfa-opt') || '') === val;
          opt.setAttribute('data-selected', isSel ? 'true' : 'false');
          opt.setAttribute('aria-selected', isSel ? 'true' : 'false');
          var chk = opt.querySelector('.sfa-select-check');
          if (chk) chk.classList.toggle('is-hidden', !isSel || val === '');
        });
      }
    }

    if (wrap && selBtn && selMenu) {
      selBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = wrap.classList.toggle('is-open');
        selBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      selMenu.addEventListener('click', function (e) {
        var opt = e.target.closest('[data-sfa-opt]');
        if (!opt) return;
        setServiceVal(opt.getAttribute('data-sfa-opt') || '', opt.getAttribute('data-sfa-label') || opt.textContent.trim());
        wrap.classList.remove('is-open');
        selBtn.setAttribute('aria-expanded', 'false');
      });

      document.addEventListener('mousedown', function (e) {
        if (!wrap.contains(e.target)) {
          wrap.classList.remove('is-open');
          selBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
          wrap.classList.remove('is-open');
          selBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.classList.remove('is-hidden');
      form.reset();
      setServiceVal('', 'Select Service or Product Suite');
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

  document.addEventListener('DOMContentLoaded', function () {
    initSharedChrome();
    initTechFilter();
    initCareers();
    initInquiryForm();
    initGallery();
  });
})();
