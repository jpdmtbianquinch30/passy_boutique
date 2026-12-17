/* Filtres des tissus : collection, style, couleur. L'état et le rendu ne connaissent que le catalogue.
   Chaque compteur tient compte des deux autres filtres (on n'affiche jamais un choix vide). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var esc = P.utils.esc;

  P.FabricFilters = class FabricFilters {
    constructor(catalog) {
      this._catalog = catalog;
      this.state = { pour: 'all', style: 'all', color: 'all' };
    }
    reset() { this.state = { pour: 'all', style: 'all', color: 'all' }; }
    toggle(key, value) { this.state[key] = (this.state[key] === value && value !== 'all') ? 'all' : value; }
    isActive() { var s = this.state; return s.pour !== 'all' || s.style !== 'all' || s.color !== 'all'; }

    _match(p, s) {
      return (s.pour === 'all' || p.pour === s.pour) && (s.style === 'all' || p.style === s.style) && (s.color === 'all' || p.colors.indexOf(s.color) > -1);
    }
    results() { return this._catalog.fabrics.filter((p) => this._match(p, this.state)); }
    _count(key, value) {
      var s = { pour: this.state.pour, style: this.state.style, color: this.state.color };
      s[key] = value;
      return this._catalog.fabrics.filter((p) => this._match(p, s)).length;
    }

    _chip(key, id, label, extra) {
      var n = this._count(key, id), on = this.state[key] === id;
      return '<button type="button" class="chip" data-action="filter" data-key="' + key + '" data-value="' + id + '" aria-pressed="' + on + '"' +
        (n === 0 && !on ? ' disabled' : '') + '>' + (extra || '') + esc(label) + '<span class="chip__n">' + n + '</span></button>';
    }
    _group(label, key, options, withDot) {
      var chips = [this._chip(key, 'all', 'Tous')].concat(options.map((o) => {
        var dot = withDot ? '<i class="dot' + (o.hex ? '' : ' dot--multi') + '"' + (o.hex ? ' style="--c:' + o.hex + '"' : '') + '></i>' : '';
        return this._chip(key, o.id, o.label, dot);
      })).join('');
      return '<div class="filters__group" role="group" aria-label="' + esc(label) + '"><span class="filters__label">' + esc(label) + '</span><div class="filters__row">' + chips + '</div></div>';
    }

    renderPanel() {
      var pour = [{ id: 'femmes', label: 'Femmes' }, { id: 'hommes', label: 'Hommes' }];
      return '<div class="filters__head"><strong>Affiner votre recherche</strong>' +
        '<button type="button" class="link-btn" data-action="filter-reset"' + (this.isActive() ? '' : ' hidden') + '>Réinitialiser</button></div>' +
        this._group('Collection', 'pour', pour, false) +
        this._group('Style de tissu', 'style', this._catalog.styles, false) +
        this._group('Couleur', 'color', this._catalog.colors, true);
    }
    renderBar(count, price) {
      return '<span>' + count + ' tissu' + (count > 1 ? 's' : '') + ' · ' + P.utils.money(price) + ' le mètre</span>';
    }
  };
})(window);
