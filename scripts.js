/* ─────────────────────────────────────────────────────────
   SHARED SCRIPTS — Sunshine Produce
   ───────────────────────────────────────────────────────── */

/* ── Scroll reveal ── */
(function () {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });

  // Immediately reveal anything already in view on load
  window.addEventListener('load', function () {
    document.querySelectorAll('.reveal').forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) el.classList.add('visible');
    });
  });
}());

/* Mobile menu disclosure */
(() => {
  const button = document.querySelector('.nav-hamburger');
  const menu = document.getElementById('primary-nav-links');
  const nav = button?.closest('nav');
  if (!nav || !menu) return;
  const mobile = window.matchMedia('(max-width: 900px)');
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';
  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  nav.classList.add('site-nav-ready');
  button.addEventListener('click', () => setOpen(mobile.matches && !isOpen()));
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (isOpen() && !nav.contains(event.target)) setOpen(false);
  });
  nav.addEventListener('focusout', event => {
    if (isOpen() && event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
  });
  if (mobile.addEventListener) mobile.addEventListener('change', () => setOpen(false));
  else mobile.addListener(() => setOpen(false));
})();
