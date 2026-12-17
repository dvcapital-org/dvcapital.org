(function () {
  var nav = document.querySelector('.nav');
  var hero = document.querySelector('.hero, .phead');
  var toggle = document.querySelector('.nav .toggle');
  var items = document.querySelectorAll('.reveal');
  var i;

  if (nav && toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  function showAll() { for (i = 0; i < items.length; i++) items[i].classList.add('in'); }
  if (!('IntersectionObserver' in window)) { showAll(); return; }

  if (nav && hero) {
    var ticking = false;
    var setNav = function () { nav.classList.toggle('solid', window.scrollY > 24); ticking = false; };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(setNav); }
    }, { passive: true });
    setNav();
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
  for (i = 0; i < items.length; i++) io.observe(items[i]);
  // Never leave content hidden if the observer does not fire.
  setTimeout(showAll, 2500);
})();
