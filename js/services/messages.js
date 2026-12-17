/* Service messages WhatsApp. Un "rédacteur" par type de produit (garment, care, fabric) :
   pour un nouveau type de produit, on ajoute un rédacteur sans modifier le reste. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var LINE = '━━━━━━━━━━━━━━━━';

  P.MessageService = class MessageService {
    constructor(config, catalog, meters) {
      this._config = config; this._catalog = catalog; this._meters = meters;
      var money = P.utils.money, self = this;

      this._writers = {
        garment: {
          single: function (p) {
            var L = ['🛍️ *' + p.name + '*', '📂 ' + self._catLabel(p), '💰 Prix : ' + money(p.price)];
            if (p.sizes) L.push('📏 ' + (p.sizeLabel || 'Taille souhaitée') + ' : ');
            L.push('🔢 Quantité : 1');
            return L;
          },
          line: function (p, qty) { return ['🛍️ *' + qty + ' × ' + p.name + '* : ' + money(p.price * qty)]; }
        },
        care: {
          single: function (p) { return ['🛍️ *' + p.name + '*', '📂 ' + self._catLabel(p), '💰 Prix : ' + money(p.price), '🔢 Quantité : 1']; },
          line: function (p, qty) { return ['🛍️ *' + qty + ' × ' + p.name + '* : ' + money(p.price * qty)]; }
        },
        fabric: {
          single: function (p) {
            var n = self._meters.get(p.id);
            return ['🧵 *' + p.name + '* (Réf. ' + p.ref + ')', '📂 ' + self._catLabel(p),
              '🎨 Style : ' + catalog.styleLabel(p.style) + ' · Couleur : ' + catalog.colorsText(p.colors),
              '📏 Métrage : ' + n + ' m × ' + money(p.price), '💰 *Total : ' + money(p.price * n) + '*'];
          },
          line: function (p, qty) {
            return ['🧵 *' + qty + ' m × ' + p.name + ' (Réf. ' + p.ref + ')* : ' + money(p.price * qty),
              '   ↳ ' + catalog.styleLabel(p.style) + ' · ' + catalog.colorsText(p.colors)];
          }
        }
      };
    }

    _catLabel(p) { var c = this._catalog.category(p.cat); return c ? c.title : ''; }
    _writer(p) { return this._writers[p.kind] || this._writers.garment; }

    /* message pour un seul produit */
    forProduct(p) {
      var intro = p.kind === 'fabric' ? 'Ce tissu m’a séduit(e), je souhaite le commander :' : 'Cet article m’a séduit(e), je souhaite le commander :';
      return ['✨ *PASSY BOUTIQUE* ✨', LINE, '', 'Bonjour 👋', intro, ''].concat(
        this._writer(p).single(p),
        ['', LINE, 'Pouvez-vous me confirmer la disponibilité, le délai et la livraison ? 🙏', 'Merci beaucoup, belle journée 🌹']
      ).join('\n');
    }

    /* message pour le panier ; customer = {name, phone, address, pay, note} */
    forCart(cart, customer) {
      var money = P.utils.money, L = ['✨ *PASSY BOUTIQUE* ✨', LINE, '', 'Bonjour 👋', 'Je souhaite passer commande :', ''];
      cart.lines().forEach((l) => { L = L.concat(this._writer(l.product).line(l.product, l.qty)); });
      var t = cart.totals();
      L.push('', LINE);
      L.push(t.total > 0 ? '💰 *Total : ' + money(t.total) + '*' + (t.unpriced ? ' + ' + t.unpriced + ' article(s) au prix à confirmer' : '') : '💰 Prix : à confirmer');
      var info = [];
      if (customer.name) info.push('👤 Nom : ' + customer.name);
      if (customer.phone) info.push('📞 Téléphone : ' + customer.phone);
      if (customer.address) info.push('📍 Adresse : ' + customer.address);
      if (customer.pay) info.push('💳 Paiement : ' + customer.pay);
      if (customer.note) info.push('📝 Précisions : ' + customer.note);
      if (info.length) L = L.concat([''], info);
      L.push('', LINE, 'Merci de me confirmer la disponibilité et la livraison 🙏', 'Belle journée 🌹');
      return L.join('\n');
    }

    url(message) { return 'https://wa.me/' + this._config.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(message); }
    open(message) {
      var a = document.createElement('a');
      a.href = this.url(message); a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
    }
  };
})(window);
