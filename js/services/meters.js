/* Service métrage : mémorise le nombre de mètres choisi par tissu (partagé entre carte et fiche détail). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.MeterService = class MeterService extends P.Emitter {
    constructor(max) { super(); this._max = max; this._values = {}; }
    get(id) { return this._values[id] || 1; }
    change(id, delta) { return this.set(id, this.get(id) + delta); }
    set(id, value) {
      this._values[id] = P.utils.clamp(value, 1, this._max);
      this.emit({ id: id, value: this._values[id] });
      return this._values[id];
    }
  };
})(window);
