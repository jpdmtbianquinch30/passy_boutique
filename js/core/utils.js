/* Outils génériques : sélection DOM, échappement HTML, format de prix, bornes. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.utils = {
    $: function (selector, scope) { return (scope || document).querySelector(selector); },
    $$: function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); },
    esc: function (value) {
      return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    /* 35000 -> "35 000 FCFA" */
    money: function (n) {
      return new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/[\u00a0\u202f]/g, ' ') + ' FCFA';
    },
    clamp: function (n, min, max) { return Math.max(min, Math.min(max, n)); },
    prefersReducedMotion: function () {
      return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  };
})(window);
