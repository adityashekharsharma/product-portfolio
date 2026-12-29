/* =========================================================
   SFA PORTFOLIO — LIGHTWEIGHT SAFARI-SAFE ANIMATION RUNTIME
   Single IntersectionObserver + safe viewport fallback.
   All future custom animation hooks should be added here.
   ========================================================= */
(function () {
  'use strict';

  var prefersReduced = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  var MOSAIC_DIRS = ['top', 'right', 'left', 'bottom'];
  var STAGGER_CONTAINERS = [
    '.ms-grid',
    '.pcard-highlights-list',
    '.faq-list',
    '.sfa-cap-bento',
    '.sfa-zig-grid',
    '.sfa-srv-cards-grid',
    '.sfa-srv-trust-badges',
    '.sfa-srv-steps-grid',
    '.sfa-srv-outcomes-grid',
    '.sfa-modules-grid',
    '.sfa-jobs-list',
    '.sfa-culture-grid',
    '.sfa-events-grid',
    '.sfa-gallery-grid',
    '.footer-sfa-top-grid'
  ];

  function pulse(node, cls) {
    if (!node || prefersReduced) return;
    var className = cls || 'anim-soft-fade';
    node.classList.remove(className);
    void node.offsetWidth;
    node.classList.add(className);
  }

  function assignStaggers() {
    STAGGER_CONTAINERS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (container) {
        var idx = 0;
        Array.prototype.forEach.call(container.children, function (child) {
          if (child.classList.contains('is-hidden')) return;
          child.classList.add('anim-stagger-item');
          child.style.setProperty('--anim-i', String(Math.min(idx, 8)));
          idx += 1;
        });
      });
    });

    var mosaicTiles = document.querySelectorAll('.sfa-tech-tile[data-tech-slot]');
    var mIdx = 0;
    mosaicTiles.forEach(function (tile) {
      tile.classList.add('anim-mosaic-tile');
      tile.setAttribute('data-anim-dir', MOSAIC_DIRS[mIdx % MOSAIC_DIRS.length]);
      tile.style.setProperty('--anim-i', String(Math.min(mIdx, 10)));
      mIdx += 1;
    });
  }

  function replayGroup(nodes) {
    if (!nodes || !nodes.length || prefersReduced) return;
    var idx = 0;
    Array.prototype.forEach.call(nodes, function (node) {
      if (node.classList.contains('is-hidden')) return;
      if (node.classList.contains('anim-mosaic-tile')) {
        node.setAttribute('data-anim-dir', MOSAIC_DIRS[idx % MOSAIC_DIRS.length]);
      }
      node.style.setProperty('--anim-i', String(Math.min(idx, 8)));
      node.classList.remove('is-visible');
      idx += 1;
    });
    void document.body.offsetWidth;
    window.requestAnimationFrame(function () {
      Array.prototype.forEach.call(nodes, function (node) {
        if (!node.classList.contains('is-hidden')) {
          node.classList.add('is-visible');
        }
      });
    });
  }

  function setupReasonsDeal() {
    var grid = document.querySelector('.about-reasons-grid');
    var block = document.querySelector('.about-dark-block');
    var cards = Array.prototype.slice.call(document.querySelectorAll('.about-reason-card'));
    if (!cards.length) return null;

    var anchorIdx = cards.length > 1 ? 1 : 0;
    var anchorCard = cards[anchorIdx];
    var is3Col = window.innerWidth >= 1024 && cards.length >= 4 && anchorCard;

    cards.forEach(function (card, idx) {
      card.classList.add('anim-reason-card');
      if (is3Col) {
        var isAnchor = idx === anchorIdx;
        var dx = isAnchor ? 0 : (anchorCard.offsetLeft - card.offsetLeft);
        var dy = isAnchor ? 0 : (anchorCard.offsetTop - card.offsetTop);
        card.style.setProperty('--deal-x', dx + 'px');
        card.style.setProperty('--deal-y', dy + 'px');
        card.style.setProperty('--deal-scale-from', isAnchor ? '0.92' : '0.84');
        card.style.setProperty('--deal-opacity-from', isAnchor ? '0.25' : '0');
        card.style.setProperty('--deal-z', isAnchor ? '6' : String(5 - Math.abs(idx - anchorIdx)));
        card.style.setProperty('--deal-dur', isAnchor ? '0.55s' : '1.25s');
        card.style.setProperty('--deal-delay', isAnchor ? '0.05s' : (0.22 + (idx < 3 ? 0 : 0.12)).toFixed(2) + 's');
      } else {
        card.style.setProperty('--deal-x', '0px');
        card.style.setProperty('--deal-y', '20px');
        card.style.setProperty('--deal-scale-from', '0.96');
        card.style.setProperty('--deal-opacity-from', '0');
        card.style.setProperty('--deal-z', '1');
        card.style.setProperty('--deal-dur', '0.62s');
        card.style.setProperty('--deal-delay', (idx * 0.09).toFixed(2) + 's');
      }
    });

    var hasDealt = false;
    function triggerDeal() {
      if (hasDealt) return;
      hasDealt = true;
      // Re-measure offsets right before dealing in case fonts/layout shifted
      if (window.innerWidth >= 1024 && cards.length >= 4 && anchorCard) {
        cards.forEach(function (card, idx) {
          if (idx === anchorIdx) return;
          card.style.setProperty('--deal-x', (anchorCard.offsetLeft - card.offsetLeft) + 'px');
          card.style.setProperty('--deal-y', (anchorCard.offsetTop - card.offsetTop) + 'px');
        });
      }
      void document.body.offsetWidth;
      cards.forEach(function (card) {
        card.classList.add('is-visible');
      });
      window.setTimeout(function () {
        cards.forEach(function (card) {
          card.classList.add('is-dealt');
        });
      }, 1750);
    }

    return {
      triggerEl: grid || block || cards[0],
      cards: cards,
      trigger: triggerDeal
    };
  }

  function setupSmoothScroll() {
    if (prefersReduced) return;

    var rafId = null;
    var currentY = window.pageYOffset || window.scrollY || 0;
    var targetY = currentY;
    var lastWrittenY = Math.round(currentY);
    var lastTime = 0;
    var activeDecay = 7.5;

    function maxScrollY() {
      var doc = document.documentElement;
      return Math.max(0, Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight);
    }

    function stopGlide() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    }

    function canScrollInner(target, deltaY) {
      var el = target && target.nodeType === 1 ? target : (target ? target.parentElement : null);
      while (el && el !== document.body && el !== document.documentElement) {
        if (el.classList && el.classList.contains('sfa-modal') && el.classList.contains('is-open')) {
          return true;
        }
        if (el.id === 'nav-drawer' && el.classList.contains('is-open')) {
          return true;
        }
        var style = window.getComputedStyle(el);
        var oy = style.overflowY;
        if ((oy === 'auto' || oy === 'scroll') &&
            el.scrollHeight > el.clientHeight + 16 &&
            el.clientHeight < window.innerHeight * 0.9) {
          if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) return true;
          if (deltaY < 0 && el.scrollTop > 2) return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    function step(now) {
      var dtSec = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.0167;
      lastTime = now;

      var maxY = maxScrollY();
      if (targetY < 0) targetY = 0;
      else if (targetY > maxY) targetY = maxY;

      var diff = targetY - currentY;
      if (Math.abs(diff) <= 0.5) {
        currentY = targetY;
        var finalY = Math.round(targetY);
        if (finalY !== lastWrittenY) {
          lastWrittenY = finalY;
          window.scrollTo(0, finalY);
        }
        stopGlide();
        return;
      }

      var factor = 1 - Math.exp(-activeDecay * dtSec);
      currentY += diff * factor;
      var nextY = Math.round(currentY);
      if (nextY !== lastWrittenY) {
        lastWrittenY = nextY;
        window.scrollTo(0, nextY);
      }
      rafId = window.requestAnimationFrame(step);
    }

    function kickGlide(nextTarget) {
      var maxY = maxScrollY();
      targetY = Math.max(0, Math.min(maxY, nextTarget));
      if (!rafId) {
        currentY = window.pageYOffset || window.scrollY || 0;
        lastWrittenY = Math.round(currentY);
        lastTime = (window.performance ? performance.now() : Date.now()) - 16.67;
        rafId = window.requestAnimationFrame(step);
      }
    }

    window.addEventListener('wheel', function (e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (canScrollInner(e.target, e.deltaY)) return;

      e.preventDefault();
      var delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      var isTrackpad = !e.deltaMode && Math.abs(delta) < 42;
      activeDecay = isTrackpad ? 14 : 7.5;
      if (!isTrackpad) {
        delta = Math.max(-240, Math.min(240, delta));
      }

      if (!rafId) {
        currentY = window.pageYOffset || window.scrollY || 0;
        targetY = currentY;
      }
      kickGlide(targetY + delta);
    }, { passive: false });

    window.addEventListener('touchstart', stopGlide, { passive: true });
    window.addEventListener('mousedown', function (e) {
      if (e.clientX >= document.documentElement.clientWidth) stopGlide();
    }, { passive: true });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'PageUp' ||
          e.key === 'PageDown' || e.key === 'Home' || e.key === 'End' || e.key === ' ') {
        stopGlide();
      }
    }, { passive: true });
    document.addEventListener('click', function (e) {
      var anchor = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (anchor) {
        var href = anchor.getAttribute('href');
        if (href && href.length > 1) {
          var dest = document.getElementById(href.slice(1));
          if (dest) {
            e.preventDefault();
            var rect = dest.getBoundingClientRect();
            var destY = (window.pageYOffset || window.scrollY || 0) + rect.top - 88;
            kickGlide(destY);
            return;
          }
        }
      }
      if (e.target && e.target.closest && e.target.closest('button')) {
        stopGlide();
      }
    });

    window.SfaAnim.scrollTo = kickGlide;
  }

  function setupStatCounters() {
    if (prefersReduced) return;
    var els = document.querySelectorAll('.sfa-hero-stat-val');
    if (!els.length) return;

    els.forEach(function (el) {
      var raw = (el.textContent || '').trim();
      var match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;
      var target = parseInt(match[1], 10);
      var suffix = match[2] || '';
      if (!target || target <= 0) return;

      var duration = 1100;
      var startTime = null;
      el.textContent = '0' + suffix;

      function tick(now) {
        if (!startTime) startTime = now;
        var progress = Math.min((now - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased)) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = target + suffix;
        }
      }

      window.requestAnimationFrame(tick);
    });
  }

  function setupHeroVisibilityPause() {
    if (prefersReduced || !('IntersectionObserver' in window)) return;
    var heroEl = document.querySelector('#hero-banner, .sfa-home-hero, .sfa-inner-hero');
    if (!heroEl) return;

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        heroEl.classList.toggle('hero-banner--paused', !entry.isIntersecting);
      });
    }, { threshold: 0.02 });
    obs.observe(heroEl);
  }

  function setupCalendarFlip() {
    if (prefersReduced) return;
    var els = document.querySelectorAll('[data-flip-words]');
    if (!els.length) return;

    function getWords(el, docLang) {
      var attr = docLang === 'en' ? 'data-flip-words' : ('data-flip-words-' + docLang);
      var raw = el.getAttribute(attr) || el.getAttribute('data-flip-words') || '';
      return raw
        .split('|')
        .map(function (s) { return s.trim(); })
        .filter(Boolean);
    }

    els.forEach(function (el) {
      var idx = 0;
      var lastLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
      var heroContainer = el.closest('.sfa-home-hero, #hero-banner');

      window.setInterval(function () {
        if (document.hidden) return;
        if (heroContainer && heroContainer.classList.contains('hero-banner--paused')) return;
        var docLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
        var list = getWords(el, docLang);
        if (list.length < 2) return;
        if (docLang !== lastLang) {
          lastLang = docLang;
          idx = 0;
        }

        el.classList.remove('is-flip-in');
        el.classList.add('is-flip-out');

        window.setTimeout(function () {
          var activeLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
          var activeList = getWords(el, activeLang);
          if (!activeList.length) return;
          idx = (idx + 1) % activeList.length;
          el.textContent = activeList[idx];
          el.classList.remove('is-flip-out');
          void el.offsetWidth;
          el.classList.add('is-flip-in');
        }, 370);
      }, 3600);
    });
  }

  function initAnimations() {
    assignStaggers();
    setupSmoothScroll();
    setupStatCounters();
    setupHeroVisibilityPause();
    setupCalendarFlip();
    var reasonsCtrl = setupReasonsDeal();

    var targets = Array.prototype.slice.call(
      document.querySelectorAll(
        '.reveal-up, .anim-slide-left, .anim-slide-right, .anim-rule-draw, .anim-stagger-item, .anim-mosaic-tile, .img_reveal, .anim-text-rise'
      )
    );
    if (!targets.length && !reasonsCtrl) return;

    function revealInOrAboveViewport() {
      var vh = window.innerHeight || document.documentElement.clientHeight || 800;
      var scrollTop = window.pageYOffset || window.scrollY || 0;
      var docHeight = Math.max(
        document.documentElement.scrollHeight || 0,
        document.body ? document.body.scrollHeight : 0
      );
      var atBottom = scrollTop + vh >= docHeight - 24;
      var cutoff = atBottom ? vh + 40 : vh * 0.96;

      targets.forEach(function (node) {
        if (node.classList.contains('is-visible')) return;
        var rect = node.getBoundingClientRect();
        if (rect.height === 0 && rect.width === 0) return;
        if (rect.top <= cutoff) {
          node.classList.add('is-visible');
        }
      });
      if (reasonsCtrl) {
        var r = reasonsCtrl.triggerEl.getBoundingClientRect();
        if (r.top <= vh * 0.85) {
          reasonsCtrl.trigger();
        }
      }
    }

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach(function (node) { node.classList.add('is-visible'); });
      if (reasonsCtrl) {
        reasonsCtrl.cards.forEach(function (c) { c.classList.add('is-visible', 'is-dealt'); });
      }
      return;
    }

    revealInOrAboveViewport();
    document.documentElement.classList.add('anim-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -24px 0px', threshold: 0.01 }
    );

    targets.forEach(function (node) {
      if (!node.classList.contains('is-visible')) {
        observer.observe(node);
      }
    });

    if (reasonsCtrl) {
      var reasonsObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              reasonsCtrl.trigger();
              reasonsObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -18% 0px', threshold: 0.15 }
      );
      reasonsObserver.observe(reasonsCtrl.triggerEl);
    }

    var scrollSweepTimer = null;
    window.addEventListener('scroll', function () {
      if (!scrollSweepTimer) {
        scrollSweepTimer = window.setTimeout(function () {
          scrollSweepTimer = null;
          revealInOrAboveViewport();
        }, 120);
      }
    }, { passive: true });

    window.addEventListener('resize', revealInOrAboveViewport, { passive: true });
    window.addEventListener('hashchange', revealInOrAboveViewport, { passive: true });
    window.addEventListener('load', revealInOrAboveViewport, { passive: true });

    window.SfaAnim.revealVisible = revealInOrAboveViewport;
  }

  window.SfaAnim = {
    pulse: pulse,
    replayGroup: replayGroup,
    revealVisible: function () {}
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }
})();
