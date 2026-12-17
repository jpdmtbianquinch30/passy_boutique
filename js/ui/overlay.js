/* Fenêtre superposée accessible (fiche, panier, contact) : ouverture animée, Échap, piège à focus, retour du focus. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

  P.Overlay = class Overlay {
    constructor(el, onClose) {
      this.el = el; this._onClose = onClose || function () {}; this._trigger = null; this._timer = null;
      this._keydown = this._keydown.bind(this);
      var scrim = el.querySelector('.overlay__scrim');
      if (scrim) scrim.addEventListener('click', () => this.close());
    }
    get isOpen() { return this.el.classList.contains('is-open'); }
    open(trigger) {
      clearTimeout(this._timer);
      this._trigger = trigger || document.activeElement;
      this.el.hidden = false;
      this.el.classList.add('is-visible');
      void this.el.offsetWidth;                       // force le calcul avant l'animation
      this.el.classList.add('is-open');
      document.body.classList.add('is-locked');
      document.addEventListener('keydown', this._keydown);
      var target = this.el.querySelector('[data-autofocus]') || this.el.querySelector(FOCUSABLE);
      if (target) setTimeout(function () { target.focus({ preventScroll: true }); }, 60);
    }
    close() {
      if (!this.isOpen) return;
      this.el.classList.remove('is-open');
      document.removeEventListener('keydown', this._keydown);
      document.body.classList.remove('is-locked');
      this._timer = setTimeout(() => { this.el.classList.remove('is-visible'); this.el.hidden = true; }, 450);
      if (this._trigger && this._trigger.focus) this._trigger.focus({ preventScroll: true });
      this._onClose();
    }
    _keydown(e) {
      if (e.key === 'Escape') { e.stopPropagation(); this.close(); return; }
      if (e.key !== 'Tab') return;
      var items = Array.prototype.slice.call(this.el.querySelectorAll(FOCUSABLE)).filter(function (n) { return n.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
})(window);
