/* Configuration unique du site : numéro WhatsApp, contacts, prix du mètre, clés de stockage.
   C'est le seul fichier à modifier pour changer ces informations. */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};
  P.config = Object.freeze({
    whatsapp: '221707672792',            // chiffres seulement, avec l'indicatif
    phoneText: '+221 70 767 27 92',
    email: 'passybeauty73@gmail.com',
    pricePerMeter: 1500,                 // FCFA, appliqué à tous les tissus
    maxMeters: 50,
    storage: { cart: 'passy-cart', theme: 'passy-theme', intro: 'passy-intro' }
  });
})(window);
