/* Point d'entrée : assemble les services et les vues, puis relie les actions de l'interface.
   Aucune logique métier ici : uniquement de la composition. */
(function (root) {
  'use strict';
  var P = root.Passy, $ = P.utils.$, cfg = P.config;

  var storage = new P.Storage();
  var catalog = new P.CatalogService(P.data, cfg);
  var meters = new P.MeterService(cfg.maxMeters);
  var cart = new P.CartService(storage, catalog, cfg.storage.cart);
  var messages = new P.MessageService(cfg, catalog, meters);
  var theme = new P.ThemeService(storage, cfg.storage.theme);
  var toast = new P.Toast($('#toast'));
  var reveal = new P.Reveal();
  var cards = new P.CardRenderer(catalog, meters);
  var filters = new P.FabricFilters(catalog);

  var shop = new P.ShopView({ catalog: catalog, cards: cards, filters: filters, reveal: reveal, config: cfg, tabsEl: $('#tabs-row'), listEl: $('#catalogue') });
  var detail = new P.DetailView($('#detail'), catalog, cards, meters);
  var drawer = new P.CartDrawer($('#cart'), { cart: cart, messages: messages, catalog: catalog, badge: $('#cart-count') });
  var contact = new P.ContactDialog($('#contact'), cfg);

  /* ---- actions ---- */
  var router = new P.ActionRouter(document);

  router.register('theme', function (el, e) { theme.toggle({ x: e.clientX || el.getBoundingClientRect().left, y: e.clientY || el.getBoundingClientRect().top }); });

  router.register('category', function (el) {
    shop.setCategory(el.dataset.id);
    if (el.dataset.scroll === '1') $('#boutique').scrollIntoView({ behavior: P.utils.prefersReducedMotion() ? 'auto' : 'smooth' });
  });
  router.register('filter', function (el) {
    filters.toggle(el.dataset.key, el.dataset.value);
    shop.refreshFabrics(el.dataset.key, filters.state[el.dataset.key]);
  });
  router.register('filter-reset', function () { filters.reset(); shop.refreshFabrics(); });

  router.register('detail', function (el) { detail.open(el.dataset.id, el); });
  router.register('detail-close', function () { detail.close(); });

  router.register('order', function (el) {
    var p = catalog.get(el.dataset.id); if (!p) return;
    messages.open(messages.forProduct(p));
    toast.show('Ouverture de WhatsApp…');
  });
  router.register('add', function (el) {
    var p = catalog.get(el.dataset.id); if (!p) return;
    var qty = p.kind === 'fabric' ? meters.get(p.id) : 1;
    P.flyTo(el, $('#open-cart'), function () {
      cart.add(p.id, qty);
      var b = $('#cart-count'); b.classList.remove('is-pop'); void b.offsetWidth; b.classList.add('is-pop');
      var c = $('#open-cart'); c.classList.remove('is-wiggle'); void c.offsetWidth; c.classList.add('is-wiggle');
    });
    toast.show(p.kind === 'fabric' ? 'Ajouté au panier · ' + qty + ' m' : 'Ajouté au panier');
  });
  router.register('meter', function (el) {
    meters.change(el.dataset.id, el.dataset.dir === 'inc' ? 1 : -1);
  });
  meters.subscribe(function (e) {
    var p = catalog.get(e.id);
    P.utils.$$('[data-meter-out="' + e.id + '"]').forEach(function (n) { n.textContent = e.value + ' m'; });
    P.utils.$$('[data-meter-total="' + e.id + '"]').forEach(function (n) { n.textContent = P.utils.money(p.price * e.value); });
  });

  router.register('cart-open', function (el) { drawer.overlay.open(el); });
  router.register('cart-close', function () { drawer.overlay.close(); });
  router.register('cart-qty', function (el) { cart.change(el.dataset.id, el.dataset.dir === 'inc' ? 1 : -1); });
  router.register('cart-clear', function () { cart.clear(); });
  router.register('cart-copy', function () {
    var text = drawer.message();
    var fallback = function () { drawer.selectMessage(); toast.show('Message sélectionné, copie-le'); };
    if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(text).then(function () { toast.show('Message copié'); }, fallback); else fallback();
  });
  $('#cart-send').addEventListener('click', function (e) {
    if (this.getAttribute('aria-disabled') === 'true') { e.preventDefault(); toast.show('Ajoute un article au panier'); }
  });

  router.register('contact-open', function (el) { contact.overlay.open(el); });
  router.register('contact-close', function () { contact.overlay.close(); });

  /* ---- démarrage ---- */
  shop.render();
  reveal.observe(document);
  reveal.bindScroll($('#site-header'), $('#progress'), $('#hero-img'));

  /* écran d'ouverture : une fois par session */
  var intro = $('#intro');
  var seen = false;
  try { seen = root.sessionStorage.getItem(cfg.storage.intro) === '1'; root.sessionStorage.setItem(cfg.storage.intro, '1'); } catch (e) { /* ignoré */ }
  if (intro) {
    if (seen || P.utils.prefersReducedMotion()) { intro.remove(); }
    else { setTimeout(function () { intro.classList.add('is-done'); setTimeout(function () { intro.remove(); }, 700); }, 1700); }
  }
  root.Passy.app = { catalog: catalog, cart: cart, shop: shop };
})(window);
