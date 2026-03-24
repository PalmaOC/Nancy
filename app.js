// Baddie.nl – Landing page interactions

// ── Nav scroll effect ──────────────────────────────────────
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(255, 45, 138, 0.3)'
    : 'rgba(180, 92, 255, 0.2)';
}, { passive: true });

// ── Smooth reveal on scroll ────────────────────────────────
const revealEls = document.querySelectorAll(
  '.feature-card, .step, .baddie-card, .review-card, .mock-card'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.classList.add('reveal-ready');
  observer.observe(el);
});

// ── Register form ──────────────────────────────────────────
function handleRegister(e) {
  e.preventDefault();

  const btn = e.target.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = 'Jouw Baddie wordt aangemaakt... 💅';
  btn.style.opacity = '.75';

  setTimeout(() => {
    btn.textContent = '✨ Welkom bij Baddie.nl! Je glow-up begint nu!';
    btn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
    btn.style.opacity = '1';

    e.target.querySelectorAll('input').forEach(input => {
      input.disabled = true;
    });
  }, 1400);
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

    const numStr = match[0];
    const hasDotThousands = numStr.includes('.') && numStr.split('.')[1].length === 3;
    const target = hasDotThousands
      ? parseInt(numStr.replace('.', ''), 10)
      : parseFloat(numStr);
    const suffix = raw.replace(/[\d.]+/, '');
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);

      el.textContent = hasDotThousands
        ? value.toLocaleString('nl-NL') + suffix
        : value + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => {
  // Skip non-numeric stats (like ∞)
  if (/\d/.test(el.textContent)) {
    countObserver.observe(el);
  }
});
