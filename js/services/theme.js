/* Service thème : clair / sombre. Choix mémorisé, sinon préférence du système.
   Le changement utilise l'API View Transitions (cercle qui s'étend) quand le navigateur la propose. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var COLORS = { light: '#FBF7EE', dark: '#0A130F' };

  P.ThemeService = class ThemeService extends P.Emitter {
    constructor(storage, key) {
      super();
      this._storage = storage; this._key = key;
      this._media = root.matchMedia('(prefers-color-scheme: dark)');
      this._apply(this.current());
      this._media.addEventListener('change', () => { if (!this._storage.get(this._key, null)) this._apply(this.current()); });
    }
    current() {
      var saved = this._storage.get(this._key, null);
      if (saved === 'light' || saved === 'dark') return saved;
      return this._media.matches ? 'dark' : 'light';
    }
    _apply(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', COLORS[theme]);
      this.emit(theme);
    }
    toggle(origin) {
      var next = this.current() === 'dark' ? 'light' : 'dark';
      this._storage.set(this._key, next);
      var swap = () => this._apply(next);
      if (!document.startViewTransition || P.utils.prefersReducedMotion()) { swap(); return; }
      var x = origin ? origin.x : innerWidth / 2, y = origin ? origin.y : 0;
      var radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(swap).ready.then(function () {
        document.documentElement.animate(
          { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'] },
          { duration: 650, easing: 'cubic-bezier(.2,.8,.2,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function () {});
    }
  };
})(window);
