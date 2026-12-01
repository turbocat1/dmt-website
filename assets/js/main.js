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

// ---------- Quote form ----------
(function () {
  const form = document.getElementById('quote-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const ok = document.getElementById('quote-ok');
  const btn = form.querySelector('.submit');
  const select = document.getElementById('f-service');

  // Pre-select the service from ?service=freight etc.
  const wanted = new URLSearchParams(location.search).get('service');
  if (wanted && select) {
    const opt = [...select.options].find(o => o.dataset.id === wanted);
    if (opt) select.value = opt.value;
  }

  form.addEventListener('input', e => e.target.classList.remove('invalid'));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.textContent = '';
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));

    // Required fields
    const missing = ['f-name', 'f-service', 'f-cargo'].map(id => document.getElementById(id)).filter(el => !el.value.trim());
    const phone = document.getElementById('f-phone');
    const email = document.getElementById('f-email');
    const noContact = !phone.value.trim() && !email.value.trim();
    if (missing.length || noContact) {
      missing.forEach(el => el.classList.add('invalid'));
      if (noContact) { phone.classList.add('invalid'); email.classList.add('invalid'); status.textContent = form.dataset.need; }
      (missing[0] || phone).focus();
      return;
    }
    if (email.value.trim() && !email.checkValidity()) { email.classList.add('invalid'); email.focus(); return; }

    // Not connected yet
    if (form.action.includes('REPLACE_ME')) { status.textContent = form.dataset.notconnected; return; }

    btn.disabled = true;
    btn.textContent = form.dataset.sending;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (res.ok) {
        form.hidden = true;
        ok.hidden = false;
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else { throw new Error('bad response'); }
    } catch (err) {
      status.textContent = form.dataset.failed;
      btn.disabled = false;
      btn.textContent = form.dataset.submit;
    }
  });
})();

// ---------- Phone menu: close on link tap, Escape, or tap outside ----------
(function () {
  const t = document.querySelector('.menu-toggle');
  const n = document.getElementById('main-nav');
  if (!t || !n) return;
  const close = () => { n.classList.remove('open'); t.setAttribute('aria-expanded', 'false'); };
  n.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => { if (!n.contains(e.target) && !t.contains(e.target)) close(); });
})();

// ---------- Pause hero animations while the hero is off-screen ----------
(function () {
  const hero = document.querySelector('.hero');
  if (!hero || !('IntersectionObserver' in window)) return;
  const svgs = [...hero.querySelectorAll('svg')];
  new IntersectionObserver(entries => {
    const on = entries[0].isIntersecting;
    hero.classList.toggle('paused', !on);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    svgs.forEach(s => { try { on ? s.unpauseAnimations() : s.pauseAnimations(); } catch (e) {} });
  }).observe(hero);
})();
