/* Fenêtre de contact : WhatsApp, appel, e-mail. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  var icon = P.icon;

  P.ContactDialog = class ContactDialog {
    constructor(el, config) {
      this.overlay = new P.Overlay(el);
      var digits = config.whatsapp.replace(/\D/g, '');
      P.utils.$('#contact-body', el).innerHTML =
        '<div class="contact-social">' +
        '<a class="is-wa" href="https://wa.me/' + digits + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('wa') + '</a>' +
        '<a href="tel:+' + digits + '" aria-label="Appeler">' + icon('phone') + '</a>' +
        '<a href="mailto:' + config.email + '" aria-label="Envoyer un e-mail">' + icon('mail') + '</a></div>' +
        '<ul class="contact-list"><li>' + icon('phone') + '<span>' + config.phoneText + '</span></li><li>' + icon('mail') + '<span>' + config.email + '</span></li></ul>';
    }
  };
})(window);
