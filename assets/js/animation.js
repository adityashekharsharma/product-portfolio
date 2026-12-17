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
    '.sfa-pillars-strip',
    '.sfa-services-stack',
    '.sfa-process-grid',
    '.sfa-why-grid',
    '.sfa-service-chapter-list',
    '.sfa-leader-stack',
    '.sfa-modules-grid',
    '.sfa-jobs-list',
    '.sfa-culture-grid',
    '.sfa-events-grid',
    '.sfa-gallery-grid'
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

  function initAnimations() {
    assignStaggers();
    var reasonsCtrl = setupReasonsDeal();

    var targets = Array.prototype.slice.call(
      document.querySelectorAll('.reveal-up, .anim-stagger-item, .anim-mosaic-tile')
    );
    if (!targets.length && !reasonsCtrl) return;

    function revealInOrAboveViewport() {
      var cutoff = window.innerHeight * 1.1;
      targets.forEach(function (node) {
        if (node.classList.contains('is-visible')) return;
        if (node.getBoundingClientRect().top <= cutoff) {
          node.classList.add('is-visible');
        }
      });
      if (reasonsCtrl) {
        var r = reasonsCtrl.triggerEl.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.82) {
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
      { rootMargin: '80px 0px', threshold: 0.01 }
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

    var scrollTick = false;
    window.addEventListener('scroll', function () {
      if (!scrollTick) {
        scrollTick = true;
        window.requestAnimationFrame(function () {
          scrollTick = false;
          revealInOrAboveViewport();
        });
      }
    }, { passive: true });

    window.addEventListener('hashchange', revealInOrAboveViewport, { passive: true });
    window.addEventListener('load', revealInOrAboveViewport, { passive: true });

    // Safety net for regular reveal targets
    window.setTimeout(function () {
      targets.forEach(function (node) { node.classList.add('is-visible'); });
    }, 3000);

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
