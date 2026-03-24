// Nancy – Landing page interactions

// ── Nav scroll + mobile menu ───────────────────────────────
const nav = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(245,166,35,.2)'
    : 'rgba(42,42,42,1)';
}, { passive: true });

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ── Scroll reveal ──────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '[data-reveal], .feature-card, .step, .crew-card, .testimonial, .preview-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealEls.forEach((el, i) => {
  if (!el.hasAttribute('data-reveal')) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity .55s ease ${i * 0.06}s, transform .55s ease ${i * 0.06}s`;
  }
  revealObserver.observe(el);
});

// ── Stat counter animation ─────────────────────────────────
const statNums = document.querySelectorAll('.stat__num');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    if (el.dataset.raw) return; // skip non-numeric like "24/7"

    const target = parseInt(el.dataset.target, 10);
    if (!target) return;

    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString('nl-NL');
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));

// ── Register form ──────────────────────────────────────────
function handleRegister(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Account aanmaken...';
  btn.style.opacity = '.7';

  setTimeout(() => {
    btn.textContent = '✓ Welkom bij Nancy! Check je mail.';
    btn.style.background = '#22c55e';
    btn.style.borderColor = '#22c55e';
    btn.style.opacity = '1';
    e.target.querySelectorAll('input').forEach(input => { input.disabled = true; });
  }, 1200);
}
