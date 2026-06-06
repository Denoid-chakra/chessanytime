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
