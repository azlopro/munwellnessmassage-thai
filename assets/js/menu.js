document.addEventListener('DOMContentLoaded', function () {
  var knap = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (!knap || !menu) return;
  function saet(aaben) {
    menu.classList.toggle('open', aaben);
    knap.setAttribute('aria-expanded', aaben ? 'true' : 'false');
    knap.textContent = aaben ? '✕' : '☰';
  }
  knap.addEventListener('click', function () {
    saet(!menu.classList.contains('open'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') saet(false);
  });
});
