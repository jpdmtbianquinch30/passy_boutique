/* Retours visuels : notification (toast) et petit point doré qui "vole" vers le panier. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.Toast = class Toast {
    constructor(el) { this._el = el; this._timer = null; }
    show(text) {
      this._el.textContent = text; this._el.classList.add('is-on');
      clearTimeout(this._timer);
      this._timer = setTimeout(() => this._el.classList.remove('is-on'), 2600);
    }
  };

  P.flyTo = function (fromEl, toEl, done) {
    if (!fromEl || !toEl || !toEl.animate || P.utils.prefersReducedMotion()) { if (done) done(); return; }
    var a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    var x1 = a.left + a.width / 2 - 11, y1 = a.top + a.height / 2 - 11;
    var x2 = b.left + b.width / 2 - 11, y2 = b.top + b.height / 2 - 11;
    var dot = document.createElement('span'); dot.className = 'fly-dot'; document.body.appendChild(dot);
    var anim = dot.animate([
      { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(1)', opacity: 1 },
      { transform: 'translate(' + ((x1 + x2) / 2) + 'px,' + (Math.min(y1, y2) - 90) + 'px) scale(1.15)', opacity: 1, offset: .5 },
      { transform: 'translate(' + x2 + 'px,' + y2 + 'px) scale(.35)', opacity: .8 }
    ], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim.onfinish = function () { dot.remove(); if (done) done(); };
  };
})(window);
