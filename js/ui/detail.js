/* Fiche détail d'un produit (fenêtre centrale). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var esc = P.utils.esc, money = P.utils.money, icon = P.icon;

  P.DetailView = class DetailView {
    constructor(el, catalog, cards, meters) {
      this._el = el; this._catalog = catalog; this._cards = cards; this._meters = meters;
      this._body = P.utils.$('#detail-body', el);
      this.overlay = new P.Overlay(el, () => { this.currentId = null; });
      this.currentId = null;
    }
    open(id, trigger) {
      var p = this._catalog.get(id); if (!p) return;
      this.currentId = id;
      var fabric = p.kind === 'fabric';
      var cat = this._catalog.category(p.cat);
      var feats = p.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
      var meters = fabric ? '<div class="meters"><strong>Nombre de mètres</strong>' + this._cards.stepper(p) + '<span class="total-chip" data-meter-total="' + p.id + '">' + money(p.price * this._meters.get(p.id)) + '</span></div>' : '';
      var note = fabric ? 'Prix au mètre. Disponibilité du métrage et livraison confirmées avec toi sur WhatsApp. La couleur peut varier légèrement selon l’écran.'
        : 'Prix, disponibilité et délai de livraison confirmés avec toi sur WhatsApp.' + (p.sizes ? ' Tu précises ta taille dans le message.' : '');
      this._body.innerHTML =
        '<div class="detail__media"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '"></div>' +
        '<div class="detail__info"><p class="detail__cat">' + esc(cat ? cat.label : '') + (fabric ? ' · ' + (p.pour === 'hommes' ? 'Hommes' : 'Femmes') : '') + '</p>' +
        '<h2 id="detail-title">' + esc(p.name) + '</h2>' +
        '<p class="detail__price">' + this._cards.priceText(p) + '</p>' +
        (fabric ? '<div class="card__meta"><span>' + esc(this._catalog.styleLabel(p.style)) + '</span>' + this._cards.dots(p.colors) + '</div>' : '') +
        '<p class="detail__desc">' + esc(p.desc) + '</p><ul class="feats">' + feats + '</ul>' + meters +
        '<p class="note">' + esc(note) + '</p>' +
        '<div class="detail__actions"><button type="button" class="btn btn--wa btn--block" data-action="order" data-id="' + p.id + '">' + icon('wa') + 'Commander sur WhatsApp</button>' +
        '<button type="button" class="btn btn--block" data-action="add" data-id="' + p.id + '">' + icon('bag') + 'Ajouter au panier</button></div></div>';
      this.overlay.open(trigger);
    }
    close() { this.overlay.close(); }
  };
})(window);
