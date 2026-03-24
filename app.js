// Baddie.nl – Landing page interactions

// ── Nav scroll effect ──────────────────────────────────────
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
  nav.style.borderBottomColor = window.scrollY > 10
    ? 'rgba(255, 45, 138, 0.25)'
    : 'rgba(180, 92, 255, 0.2)';
}, { passive: true });

// ── Smooth reveal on scroll ────────────────────────────────
const revealEls = document.querySelectorAll(
  '.feature-card, .step, .slot-card, .vip-card, .review-card'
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
  btn.textContent = 'Account aanmaken...';
  btn.style.opacity = '.7';

  // Simulate async – replace with real API call
  setTimeout(() => {
    btn.textContent = '✓ Welkom bij Baddie.nl! 💅';
    btn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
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
    // Match digits and optional dot (e.g. "94.800" or "2.4")
    const match = raw.match(/[\d,.]+/);
    if (!match) return;

    const numStr = match[0].replace(',', '.');
    const target = parseFloat(numStr.replace(/\./g, numStr.split('.').length > 2 ? '' : '.'));
    const suffix = raw.replace(/[\d,.]+/, '');
    const hasDecimal = numStr.split('.').length === 2 && numStr.split('.')[1].length <= 1;
    const hasDotThousands = numStr.includes('.') && numStr.split('.')[1].length === 3;
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      let value;
      if (hasDecimal && !hasDotThousands) {
        value = (eased * target).toFixed(1);
      } else if (hasDotThousands) {
        value = Math.floor(eased * parseFloat(numStr.replace('.', ''))).toLocaleString('nl-NL');
      } else {
        value = Math.floor(eased * target).toLocaleString('nl-NL');
      }

      el.textContent = value + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => countObserver.observe(el));

// ── Slot reel shimmer on hover ─────────────────────────────
document.querySelectorAll('.slot-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    const reels = card.querySelectorAll('.reel');
    reels.forEach((reel, i) => {
      setTimeout(() => {
        reel.style.transition = 'background .2s';
        reel.style.background = 'rgba(255, 45, 138, 0.12)';
        setTimeout(() => {
          reel.style.background = '';
        }, 300);
      }, i * 80);
    });
  });
});
