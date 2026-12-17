/* Vue boutique : onglets de catégories, groupes de produits, section tissus avec filtres. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var $ = P.utils.$, esc = P.utils.esc, icon = P.icon;

  P.ShopView = class ShopView {
    constructor(opts) {
      this._catalog = opts.catalog; this._cards = opts.cards; this._filters = opts.filters; this._reveal = opts.reveal;
      this._config = opts.config;
      this._tabs = opts.tabsEl; this._list = opts.listEl;
      this.category = 'all';
    }

    setCategory(id) { this.category = id; this.render(); }

    render() {
      this._renderTabs();
      var html = this.category === 'tissus' ? this._fabricSection() : this._groups();
      this._list.innerHTML = html;
      this._list.dataset.view = this.category;
      if (this.category === 'tissus') this._renderFabricParts();
      this._reveal.observe(this._list);
    }

    _renderTabs() {
      var total = this._catalog.products.length;
      var all = [{ id: 'all', label: 'Tout', n: total }].concat(this._catalog.categories.map((c) => ({ id: c.id, label: c.label, n: this._catalog.inCategory(c.id).length })));
      this._tabs.innerHTML = all.map((c) =>
        '<button type="button" class="chip" data-action="category" data-id="' + c.id + '" aria-pressed="' + (this.category === c.id) + '">' + esc(c.label) + '<span class="chip__n">' + c.n + '</span></button>'
      ).join('');
    }

    _head(c) {
      return '<header class="group__head" data-reveal><h2 id="g-' + c.id + '">' + esc(c.title || c.label) + '</h2>' + (c.note ? '<p>' + esc(c.note) + '</p>' : '') + '</header>';
    }

    _groups() {
      var html = this._catalog.categories.filter((c) => c.id !== 'tissus' && (this.category === 'all' || this.category === c.id)).map((c) => {
        var items = this._catalog.inCategory(c.id);
        return '<section class="group" aria-labelledby="g-' + c.id + '">' + this._head(c) +
          '<div class="grid">' + items.map((p, i) => this._cards.render(p, i)).join('') + '</div></section>';
      }).join('');
      return this.category === 'all' ? html + this._teaser() : html;
    }

    _teaser() {
      var f = this._catalog.fabrics, picks = [0, 9, 20, 31, 45, 58].map(function (i) { return f[i]; }).filter(Boolean).slice(0, 4);
      var c = this._catalog.category('tissus');
      return '<section class="group" aria-labelledby="g-tissus">' + this._head(c) +
        '<div class="teaser" data-reveal><div class="teaser__mosaic">' +
        picks.map((p) => '<img src="' + esc(this._catalog.thumbOf(p)) + '" alt="" loading="lazy" decoding="async">').join('') + '</div>' +
        '<div class="teaser__text"><h3>' + f.length + ' tissus pour femmes et hommes</h3>' +
        '<p class="muted">À ' + P.utils.money(this._config.pricePerMeter) + ' le mètre. Filtre par style (dentelle, satiné, fleuri, rayé…) et par couleur, puis choisis ton métrage.</p>' +
        '<button type="button" class="btn btn--primary" data-action="category" data-id="tissus" data-scroll="1">Voir tous les tissus ' + icon('arrow') + '</button></div></div></section>';
    }

    _fabricSection() {
      var c = this._catalog.category('tissus');
      return '<section class="group is-in" aria-labelledby="g-tissus">' + this._head(c) +
        '<div class="filters" id="fabric-filters"></div><div class="results-bar" id="fabric-bar" role="status" aria-live="polite"></div><div class="grid" id="fabric-grid"></div></section>';
    }

    _renderFabricParts() {
      var items = this._filters.results();
      $('#fabric-filters', this._list).innerHTML = this._filters.renderPanel();
      $('#fabric-bar', this._list).innerHTML = this._filters.renderBar(items.length, this._config.pricePerMeter);
      var grid = $('#fabric-grid', this._list);
      grid.innerHTML = items.length ? items.map((p, i) => this._cards.render(p, i)).join('') :
        '<div class="empty" style="grid-column:1/-1">Aucun tissu pour cette sélection. Essaie une autre couleur ou un autre style.</div>';
      this._reveal.observe(grid);
    }

    /* mise à jour partielle (filtres) : la page ne saute pas et le focus est conservé */
    refreshFabrics(focusKey, focusValue) {
      if (this.category !== 'tissus') return;
      this._renderFabricParts();
      if (focusKey) {
        var el = $('[data-action="filter"][data-key="' + focusKey + '"][data-value="' + focusValue + '"]', this._list);
        if (el) el.focus({ preventScroll: true });
      }
    }
  };
})(window);
