// Bulletstar.nl – Landing page interactions

// ── Nav scroll effect ──────────────────────────────────────
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(201,162,39,.25)'
    : 'rgba(42,42,42,1)';
}, { passive: true });

// ── Smooth reveal on scroll ────────────────────────────────
const revealEls = document.querySelectorAll(
  '.feature-card, .step, .faction-card, .testimonial, .screenshot-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// ── Register form ──────────────────────────────────────────
function handleRegister(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.textContent;

  btn.disabled = true;
  btn.textContent = 'Account aanmaken...';
  btn.style.opacity = '.7';

  // Simulate async – replace with real API call
  setTimeout(() => {
    btn.textContent = '✓ Welkom bij Bulletstar!';
    btn.style.background = '#27ae60';
    btn.style.borderColor = '#27ae60';
    btn.style.opacity = '1';

    e.target.querySelectorAll('input').forEach(input => {
      input.disabled = true;
    });
  }, 1200);
}

// ── Stat counter animation ─────────────────────────────────
const statNums = document.querySelectorAll('.stat__num');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const raw = el.textContent;
    const match = raw.match(/[\d.]+/);
    if (!match) return;

    const target = parseFloat(match[0].replace('.', ''));
    const suffix = raw.replace(/[\d.]+/, '');
    const isK = raw.includes('.');
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      if (isK) {
        el.textContent = (value / 1000).toFixed(1).replace('.', '.') + suffix;
      } else {
        el.textContent = value.toLocaleString('nl-NL') + suffix;
      }

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));
