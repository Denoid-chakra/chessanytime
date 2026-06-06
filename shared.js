/* ============================================================
   shared.js — CAT ChessAnytime
   Shared: navbar scroll, hamburger, reveal, counter, toast
   ============================================================ */
'use strict';

/* Navbar scroll */
(function () {
  const nb = document.getElementById('navbar');
  if (!nb) return;
  nb.classList.add('scrolled');
  window.addEventListener('scroll', () => {
    nb.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
})();

/* Hamburger */
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    if (btn.classList.contains('open')) {
      nav.style.display = 'flex';
      requestAnimationFrame(() => nav.classList.add('open'));
    } else {
      nav.classList.remove('open');
      setTimeout(() => { nav.style.display = 'none'; }, 200);
    }
  });
})();

/* Scroll reveal */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

/* Counter animation */
function animateCounters(scope) {
  const els = (scope || document).querySelectorAll('[data-target]');
  els.forEach(el => {
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const dur = 1600;
    const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.floor(eased * target);
      el.textContent = prefix + (val >= 1000 ? val.toLocaleString() : val) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* Trigger counters when visible */
(function () {
  const zones = document.querySelectorAll('[data-target]');
  if (!zones.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounters(e.target.closest('section, .t-stats-grid, .about-stats-grid, .hero-stats'));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  zones.forEach(z => io.observe(z));
})();

/* Toast */
function toast(msg) {
  let wrap = document.getElementById('_toast');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = '_toast';
    Object.assign(wrap.style, {
      position: 'fixed', bottom: '24px', right: '24px',
      zIndex: '9999', display: 'flex', flexDirection: 'column',
      gap: '8px', pointerEvents: 'none'
    });
    document.body.appendChild(wrap);
  }
  const t = document.createElement('div');
  Object.assign(t.style, {
    background: '#1A1A1F',
    border: '1px solid rgba(255,255,255,0.1)',
    color: '#F0F0F5',
    fontFamily: 'Inter, sans-serif',
    fontSize: '0.85rem',
    fontWeight: '500',
    padding: '12px 18px',
    borderRadius: '6px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
    transform: 'translateX(110%)',
    transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1)',
    pointerEvents: 'all',
    maxWidth: '300px',
    lineHeight: '1.5'
  });
  t.textContent = msg;
  wrap.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.style.transform = 'translateX(0)'));
  setTimeout(() => {
    t.style.transform = 'translateX(110%)';
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

/* ===== SHARED HERO PARTICLES (Parrot OS inspired) ===== */
document.addEventListener('DOMContentLoaded', () => {
  initSharedParticles();
});

function initSharedParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;
  let isAnimating = false;

  function resize() {
    const parent = canvas.parentElement;
    width = parent.clientWidth;
    height = parent.clientHeight;
    canvas.width = width;
    canvas.height = height;
    createParticles();
  }

  function createParticles() {
    particles = [];
    const maxParticles = width < 768 ? 35 : 60;
    const count = Math.min(Math.floor((width * height) / 14000), maxParticles);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2.5 + 1.2,
        color: 'rgba(196, 124, 42, 0.65)'
      });
    }
  }

  function animate() {
    if (!isAnimating) return; // Halt loop if off-screen
    ctx.clearRect(0, 0, width, height);

    ctx.lineWidth = 0.6;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < 14400) { // 120 * 120
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / 120) * 0.28;
          ctx.strokeStyle = `rgba(196, 124, 42, ${alpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;
    });

    requestAnimationFrame(animate);
  }

  // Optimize animation: run only when canvas is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const wasAnimating = isAnimating;
      isAnimating = entry.isIntersecting;
      if (isAnimating && !wasAnimating) {
        animate(); // Resume animation loop
      }
    });
  }, { threshold: 0.05 });
  observer.observe(canvas);

  window.addEventListener('resize', resize);
  resize();
}
