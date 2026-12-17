/* Rendu des cartes produit. Un rendu par type de produit (garment, care, fabric) : registre extensible. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var esc = P.utils.esc, money = P.utils.money, icon = P.icon;

  P.CardRenderer = class CardRenderer {
    constructor(catalog, meters) {
      this._catalog = catalog; this._meters = meters;
      this._renderers = {
        garment: this._garment.bind(this),
        care: this._care.bind(this),
        fabric: this._fabric.bind(this)
      };
    }
    register(kind, fn) { this._renderers[kind] = fn; }
    render(p, index) { return (this._renderers[p.kind] || this._renderers.garment)(p, index || 0); }

    priceText(p) { return p.price === null ? 'Prix sur demande' : money(p.price) + (p.unit === 'm' ? ' / m' : ''); }

    _shell(p, i, cls, tag, body, actions) {
      return '<article class="card ' + cls + '" id="p-' + p.id + '" data-reveal style="--i:' + (i % 8) + '">' +
        '<button type="button" class="card__media" data-action="detail" data-id="' + p.id + '" aria-label="Voir le détail : ' + esc(p.name) + '">' +
        '<img src="' + esc(this._catalog.thumbOf(p)) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">' + tag + '</button>' +
        '<div class="card__body">' + body + '</div><div class="card__actions">' + actions + '</div></article>';
    }

    _garment(p, i) {
      var tag = p.handmade ? '<span class="card__tag card__tag--gold">Fait main</span>' : '';
      var body = '<h3 class="card__title">' + esc(p.name) + '</h3><p class="card__price">' + this.priceText(p) + '</p>';
      var actions = '<button type="button" class="btn btn--wa btn--block" data-action="order" data-id="' + p.id + '">' + icon('wa') + 'Commander</button>' +
        '<button type="button" class="btn btn--ghost btn--sm btn--block" data-action="detail" data-id="' + p.id + '">' + icon('eye') + 'Voir le détail</button>';
      return this._shell(p, i, '', tag, body, actions);
    }

    _care(p, i) { return this._garment(p, i); }

    _fabric(p, i) {
      var tag = '<span class="card__tag">Réf. ' + p.ref + '</span>';
      var dots = this.dots(p.colors);
      var body = '<h3 class="card__title">' + esc(p.name) + '</h3>' +
        '<div class="card__meta"><span>' + esc(this._catalog.styleLabel(p.style)) + '</span>' + dots + '</div>' +
        '<p class="card__price">' + money(p.price) + ' <small>/ mètre</small></p>';
      var actions = '<div class="card__row">' + this.stepper(p) + '<span class="total-chip" data-meter-total="' + p.id + '">' + money(p.price * this._meters.get(p.id)) + '</span></div>' +
        '<div class="card__row"><button type="button" class="btn btn--wa btn--sm" data-action="order" data-id="' + p.id + '">' + icon('wa') + 'Commander</button>' +
        '<button type="button" class="icon-btn" data-action="add" data-id="' + p.id + '" aria-label="Ajouter au panier : ' + esc(p.name) + '" title="Ajouter au panier">' + icon('bag') + '</button></div>';
      return this._shell(p, i, 'card--fabric', tag, body, actions);
    }

    stepper(p) {
      return '<div class="stepper" role="group" aria-label="Nombre de mètres">' +
        '<button type="button" data-action="meter" data-dir="dec" data-id="' + p.id + '" aria-label="Un mètre de moins">−</button>' +
        '<output data-meter-out="' + p.id + '" aria-live="polite">' + this._meters.get(p.id) + ' m</output>' +
        '<button type="button" data-action="meter" data-dir="inc" data-id="' + p.id + '" aria-label="Un mètre de plus">+</button></div>';
    }

    dots(colorIds) {
      var self = this;
      return '<span class="dots" title="' + esc(this._catalog.colorsText(colorIds)) + '">' + colorIds.map(function (id) {
        var c = self._catalog.colors.filter(function (x) { return x.id === id; })[0];
        return '<i class="dot' + (c && c.hex ? '' : ' dot--multi') + '"' + (c && c.hex ? ' style="--c:' + c.hex + '"' : '') + '></i>';
      }).join('') + '</span>';
    }
  };
})(window);
