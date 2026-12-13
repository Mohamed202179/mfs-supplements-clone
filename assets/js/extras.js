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
    var closeTimer = null;
    function open() { clearTimeout(closeTimer); panel.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); }
    function later() { closeTimer = setTimeout(function () { panel.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); }, 220); }
    trigger.addEventListener('mouseenter', open);
    trigger.addEventListener('focus', open);
    panel.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    panel.addEventListener('mouseleave', later);
    trigger.addEventListener('mouseleave', later);
  }
})();
