/* Tiroir du panier : lignes, total, formulaire client et message WhatsApp prêt à envoyer. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var $ = P.utils.$, esc = P.utils.esc, money = P.utils.money;

  P.CartDrawer = class CartDrawer {
    constructor(el, deps) {
      this._el = el; this._cart = deps.cart; this._messages = deps.messages; this._catalog = deps.catalog; this._badge = deps.badge;
      this.overlay = new P.Overlay(el);
      this._lines = $('#cart-lines', el); this._sum = $('#cart-sum', el); this._msg = $('#cart-msg', el); this._send = $('#cart-send', el); this._copy = $('#cart-copy', el);
      $('#cart-form', el).addEventListener('input', () => this._updateMessage());
      this._cart.subscribe(() => this.render());
      this.render();
    }
    customer() {
      var pay = $('input[name="pay"]:checked', this._el);
      return { name: $('#c-name', this._el).value.trim(), phone: $('#c-phone', this._el).value.trim(), address: $('#c-addr', this._el).value.trim(), pay: pay ? pay.value : '', note: $('#c-note', this._el).value.trim() };
    }
    render() {
      var cart = this._cart, n = cart.count();
      this._badge.textContent = n; this._badge.hidden = !n;
      if (cart.isEmpty()) {
        this._lines.innerHTML = '<div class="empty">Ton panier est vide. Ajoute un article depuis sa fiche ou depuis sa carte.</div>';
        this._sum.innerHTML = '';
      } else {
        this._lines.innerHTML = cart.lines().map((l) => {
          var p = l.product, fab = p.kind === 'fabric';
          return '<div class="line"><img src="' + esc(this._catalog.thumbOf(p)) + '" alt="">' +
            '<div><div class="line__name">' + esc(p.name) + (fab ? ' <span class="muted">(' + p.ref + ')</span>' : '') + '</div>' +
            '<div class="line__sub">' + (p.price === null ? 'Prix sur demande' : money(p.price) + (fab ? ' / m' : '')) + (fab ? ' · ' + esc(this._catalog.colorsText(p.colors)) : '') + '</div></div>' +
            '<div class="stepper"><button type="button" data-action="cart-qty" data-dir="dec" data-id="' + p.id + '" aria-label="' + (fab ? 'Retirer un mètre' : 'Retirer un') + '">−</button>' +
            '<output>' + l.qty + (fab ? ' m' : '') + '</output>' +
            '<button type="button" data-action="cart-qty" data-dir="inc" data-id="' + p.id + '" aria-label="' + (fab ? 'Ajouter un mètre' : 'Ajouter un') + '">+</button></div></div>';
        }).join('');
        var t = cart.totals();
        this._sum.innerHTML = '<span>Total</span><span>' + (t.total > 0 ? money(t.total) : 'À confirmer') + (t.total > 0 && t.unpriced ? ' + à confirmer' : '') + '</span>';
      }
      this._updateMessage();
    }
    _updateMessage() {
      var empty = this._cart.isEmpty();
      this._msg.value = empty ? '' : this._messages.forCart(this._cart, this.customer());
      this._send.setAttribute('aria-disabled', String(empty));
      if (empty) this._send.removeAttribute('href'); else this._send.href = this._messages.url(this._msg.value);
      this._copy.disabled = empty;
    }
    message() { return this._msg.value; }
    selectMessage() { this._msg.select(); }
  };
})(window);
