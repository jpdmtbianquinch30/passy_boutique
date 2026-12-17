/* Effets au défilement : apparition des éléments, compteurs, barre de progression, parallaxe, ombre de l'en-tête. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.Reveal = class Reveal {
    constructor() {
      this._reduced = P.utils.prefersReducedMotion();
      this._io = 'IntersectionObserver' in root ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          if (entry.target.dataset.count) this._count(entry.target);
          this._io.unobserve(entry.target);
        });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' }) : null;
    }
    observe(scope) {
      P.utils.$$('[data-reveal]:not(.is-in),[data-count]:not([data-counted])', scope || document).forEach((el) => {
        if (!this._io || this._reduced) { el.classList.add('is-in'); if (el.dataset.count) el.textContent = el.dataset.count; return; }
        this._io.observe(el);
      });
    }
    _count(el) {
      el.dataset.counted = '1';
      var end = parseInt(el.dataset.count, 10), start = performance.now(), dur = 1400;
      (function tick(now) {
        var t = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - t, 3);
        el.textContent = new Intl.NumberFormat('fr-FR').format(Math.round(end * eased)).replace(/[\u00a0\u202f]/g, ' ');
        if (t < 1) requestAnimationFrame(tick);
      })(start);
    }
    /* en-tête, barre de progression et parallaxe de la bannière */
    bindScroll(header, bar, parallaxImg) {
      var ticking = false, reduced = this._reduced;
      function update() {
        var y = root.scrollY, max = document.documentElement.scrollHeight - innerHeight;
        header.classList.toggle('is-scrolled', y > 8);
        bar.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
        if (parallaxImg && !reduced && y < innerHeight * 1.2) parallaxImg.style.transform = 'translateY(' + (-y * 0.06) + 'px)';
        ticking = false;
      }
      root.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    }
  };
})(window);
