/* Service catalogue : assemble les produits (dont les tissus) et répond aux recherches.
   Il ne connaît ni le DOM ni le panier. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.CatalogService = class CatalogService {
    constructor(data, config) {
      this.categories = data.categories;
      this.styles = data.fabricStyles;
      this.colors = data.fabricColors;
      this._config = config;
      this.fabrics = data.fabrics.map(this._toFabricProduct, this);
      this.products = data.products.concat(this.fabrics);
      this._byId = {};
      this.products.forEach((p) => { this._byId[p.id] = p; });
    }

    _toFabricProduct(row) {
      var ref = row[0], pour = row[1], file = row[2], style = row[4], colors = row[5];
      var folder = pour === 'hommes' ? 'homme' : 'femme';
      return {
        id: 'tissu-' + ref.toLowerCase(), kind: 'fabric', cat: 'tissus', ref: ref, pour: pour,
        name: row[3], desc: row[6], style: style, colors: colors,
        photo: 'tissus/' + folder + '/' + file,
        thumb: 'tissus/' + folder + '/min/' + file,
        price: this._config.pricePerMeter, unit: 'm',
        feats: ['Vendu au mètre', 'Style : ' + this.styleLabel(style), 'Couleur : ' + this.colorsText(colors), 'Collection ' + pour, 'Réf. ' + ref]
      };
    }

    get(id) { return this._byId[id] || null; }
    inCategory(catId) { return this.products.filter(function (p) { return p.cat === catId; }); }
    category(id) { return this.categories.filter(function (c) { return c.id === id; })[0] || null; }
    styleLabel(id) { var s = this.styles.filter(function (x) { return x.id === id; })[0]; return s ? s.label : ''; }
    colorLabel(id) { var c = this.colors.filter(function (x) { return x.id === id; })[0]; return c ? c.label : ''; }
    colorsText(ids) { return ids.map(this.colorLabel, this).join(', '); }
    thumbOf(p) { return p.thumb || p.photo; }
  };
})(window);
