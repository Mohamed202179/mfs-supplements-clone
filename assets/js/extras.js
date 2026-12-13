/* Mega menu toggle + floating WhatsApp helper */
(function () {
  'use strict';
  var trigger = document.querySelector('[data-mega-trigger]');
  var panel = document.getElementById('mega-menu');
  if (trigger && panel) {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      panel.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', panel.classList.contains('is-open') ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!panel.contains(e.target) && !trigger.contains(e.target)) panel.classList.remove('is-open');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') panel.classList.remove('is-open'); });
  }
})();
