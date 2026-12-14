/* =========================================================
   SFA TECHNOLOGIES — UNIFIED STANDALONE INTERACTIVE RUNTIME
   Zero external dependencies | Works over file:// & HTTP
   ========================================================= */
(function () {
  'use strict';

  var THEME_KEY = 'saral_theme';
  var isProductsPage = document.body.hasAttribute('data-products-page');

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

      if ('IntersectionObserver' in window) {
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
        cards.forEach(function (card) {
          var cardCats = (card.getAttribute('data-tech-cat') || '').split(',');
          var show = cat === 'all' || cardCats.indexOf(cat) !== -1;
          card.classList.toggle('is-hidden', !show);
        });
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
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.classList.remove('is-hidden');
      form.reset();
      window.setTimeout(function () {
        if (status) status.classList.add('is-hidden');
      }, 5000);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSharedChrome();
    initTechFilter();
    initCareers();
    initInquiryForm();
  });
})();
