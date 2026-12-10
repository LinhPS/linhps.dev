(function () {
  var root = document.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  var menu = document.querySelector('.menu');
  var nav = document.getElementById('nav');
  var setMenu = function (open) { menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open); };
  menu.addEventListener('click', function () { setMenu(menu.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  // Reveal projects and jobs on scroll
  if (calm || !('IntersectionObserver' in window)) return;
  root.classList.add('js');
  var items = document.querySelectorAll('.proj, .job');
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); seen.unobserve(x.target); } });
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach(function (el) { seen.observe(el); });
  window.addEventListener('beforeprint', function () { items.forEach(function (el) { el.classList.add('is-in'); }); });
})();
