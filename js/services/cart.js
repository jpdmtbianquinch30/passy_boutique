/* Service panier : lignes {id, qty}, totaux, persistance. Pour un tissu, qty = nombre de mètres. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.CartService = class CartService extends P.Emitter {
    constructor(storage, catalog, key) {
      super();
      this._storage = storage; this._catalog = catalog; this._key = key;
      var saved = storage.get(key, []);
      this.items = Array.isArray(saved) ? saved.filter(function (l) {
        return l && typeof l.id === 'string' && l.qty > 0 && catalog.get(l.id);
      }) : [];
    }
    _commit(detail) { this._storage.set(this._key, this.items); this.emit(detail || {}); }
    add(id, qty) {
      qty = qty || 1;
      var line = this.items.filter(function (l) { return l.id === id; })[0];
      if (line) line.qty += qty; else this.items.push({ id: id, qty: qty });
      this._commit({ type: 'add', id: id });
    }
    change(id, delta) {
      var line = this.items.filter(function (l) { return l.id === id; })[0];
      if (!line) return;
      line.qty += delta;
      this.items = this.items.filter(function (l) { return l.qty > 0; });
      this._commit({ type: 'change', id: id });
    }
    clear() { this.items = []; this._commit({ type: 'clear' }); }
    count() { return this.items.length; }
    isEmpty() { return this.items.length === 0; }
    /* lignes enrichies avec le produit */
    lines() {
      return this.items.map((l) => ({ product: this._catalog.get(l.id), qty: l.qty }));
    }
    totals() {
      var total = 0, unpriced = 0;
      this.lines().forEach(function (l) {
        if (l.product.price === null) unpriced++; else total += l.product.price * l.qty;
      });
      return { total: total, unpriced: unpriced };
    }
  };
})(window);
