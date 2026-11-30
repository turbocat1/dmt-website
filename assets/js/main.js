// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Header shadow after scrolling
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Scroll animations
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sel = 'main h2, .card, .service-block, .svc, .mode, .docs li, .faq details, .fact, .about-link, .value, .aud, .detail, .who li, .prose > p, .page-head .container > *, .cta .container > *';
const items = [...document.querySelectorAll(sel)].filter(el => !(el.matches('h2') && el.closest('.service-block, .svc')));
items.forEach(el => {
  el.classList.add('reveal');
  const sibs = [...el.parentElement.children].filter(n => n.matches(sel));
  el.style.animationDelay = Math.min(sibs.indexOf(el), 6) * 90 + 'ms';
});
const targets = [...document.querySelectorAll('.reveal, .steps')];

if (reduce) {
  document.querySelectorAll('svg.journey, .scene svg').forEach(s => s.pauseAnimations && s.pauseAnimations());
}
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver((entries, o) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });
  targets.forEach(el => io.observe(el));
}
