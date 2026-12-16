/* Páginas internas: menu do celular, links de WhatsApp e ano do rodapé. */
(function () {
  'use strict';
  var NUM = '5561998693512';
  var msgPadrao = document.body.getAttribute('data-wa') || 'Olá, Matheus! Vi o seu site e quero conversar sobre uma solução para a minha empresa.';
  window.linkWhats = function (msg) {
    return 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(msg || msgPadrao);
  };
  document.querySelectorAll('[data-whatsapp]').forEach(function (a) {
    a.href = window.linkWhats(a.getAttribute('data-wa') || msgPadrao);
  });
  document.querySelectorAll('[data-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });

  var bt = document.querySelector('.nav__toggle');
  var menu = document.getElementById('menu-mobile');
  if (bt && menu) {
    bt.addEventListener('click', function () {
      var aberto = bt.getAttribute('aria-expanded') === 'true';
      bt.setAttribute('aria-expanded', String(!aberto));
      menu.classList.toggle('is-open', !aberto);
      menu.setAttribute('aria-hidden', String(aberto));
      document.body.style.overflow = aberto ? '' : 'hidden';
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        bt.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }
  var nav = document.getElementById('nav');
  if (nav) addEventListener('scroll', function () { nav.classList.toggle('is-scrolled', scrollY > 10); }, { passive: true });
})();
