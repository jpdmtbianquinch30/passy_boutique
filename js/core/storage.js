/* Accès sécurisé au localStorage (le site continue de fonctionner s'il est bloqué). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.Storage = class Storage {
    get(key, fallback) {
      try {
        var raw = root.localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    }
    set(key, value) {
      try { root.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* stockage indisponible */ }
    }
  };
})(window);
