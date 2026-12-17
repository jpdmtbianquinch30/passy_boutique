/* Petit bus d'événements : les services notifient, les vues s'abonnent (aucun couplage direct). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.Emitter = class Emitter {
    constructor() { this._handlers = []; }
    subscribe(handler) {
      this._handlers.push(handler);
      return () => { this._handlers = this._handlers.filter(function (h) { return h !== handler; }); };
    }
    emit(payload) { this._handlers.slice().forEach(function (h) { h(payload); }); }
  };
})(window);
