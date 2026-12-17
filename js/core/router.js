/* Routeur d'actions : chaque bouton porte data-action="nom". Une action = une fonction enregistrée.
   Ajouter un comportement revient à enregistrer une action, sans toucher au reste (ouvert/fermé). */
(function (root) {
  'use strict';
  var P = root.Passy = root.Passy || {};

  P.ActionRouter = class ActionRouter {
    constructor(scope) {
      this._actions = {};
      scope.addEventListener('click', (event) => {
        var el = event.target.closest('[data-action]');
        if (!el) return;
        var action = this._actions[el.dataset.action];
        if (action) action(el, event);
      });
    }
    register(name, handler) { this._actions[name] = handler; return this; }
  };
})(window);
