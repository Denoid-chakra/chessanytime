/* ============================================================
   ChessAnytime — app.js
   Navigation, dynamic content, interactions
   ============================================================ */

'use strict';

/* ===== NAVIGATION ===== */
function navigate(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  // Show target
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  const navEl = document.getElementById('nav-' + page);
  if (navEl) navEl.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });
// Always show on load
navbar.classList.add('scrolled');

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  mobileMenu.style.display = mobileMenu.classList.contains('open') ? 'flex' : 'none';
});

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  mobileMenu.style.display = 'none';
}

/* ===== DATA ===== */
const coursesData = [
  {
    id: 1, title: "The Italian Game Masterclass", author: "GM Magnus Fischer",
    category: "openings", level: "beginner", rating: 4.9, lessons: 42,
    students: 18400, icon: "♟", color: "beginner"
  },
  {
    id: 2, title: "Rook Endgames: Complete Guide", author: "GM Viktor Anatoly",
    category: "endgames", level: "intermediate", rating: 4.8, lessons: 67,
    students: 24100, icon: "♜", color: "intermediate", popular: true
  },
  {
    id: 3, title: "Positional Chess Mastery", author: "GM Lena Petrov",
    category: "strategy", level: "advanced", rating: 5.0, lessons: 89,
    students: 12700, icon: "♛", color: "advanced"
  },
  {
    id: 4, title: "Tactics: Pattern Recognition", author: "IM Raj Sharma",
    category: "tactics", level: "beginner", rating: 4.7, lessons: 120,
    students: 31000, icon: "♞", color: "beginner", popular: true
  },
  {
    id: 5, title: "Sicilian Defense: Najdorf", author: "GM Alex Dreev",
    category: "openings", level: "advanced", rating: 4.9, lessons: 58,
    students: 9800, icon: "♟", color: "advanced"
  },
  {
    id: 6, title: "King & Pawn Endgames", author: "FM Sara Chen",
    category: "endgames", level: "beginner", rating: 4.6, lessons: 35,
    students: 22300, icon: "♔", color: "beginner"
  },
  {
    id: 7, title: "Queen's Gambit Declined", author: "GM Irina Volkov",
    category: "openings", level: "intermediate", rating: 4.8, lessons: 74,
    students: 16500, icon: "♟", color: "intermediate", popular: true
  },
  {
    id: 8, title: "Attack & Initiative", author: "GM Mikhail Tal Jr",
    category: "strategy", level: "advanced", rating: 4.9, lessons: 62,
    students: 11200, icon: "♛", color: "advanced"
  },
  {
    id: 9, title: "Fork, Pin & Skewer Tactics", author: "IM David Garcia",
    category: "tactics", level: "intermediate", rating: 4.7, lessons: 98,
    students: 28800, icon: "♞", color: "intermediate"
  }
];

const liveTournaments = [
  {
    name: "ChessAnytime Weekly Open",
    format: "Rapid • 10+5",
    players: "1,247 players",
    prize: "$500",
    time: "Started 23 min ago",
    rounds: "Round 4 of 9",
    status: "live"
  },
  {
    name: "Blitz Championship Series",
    format: "Blitz • 3+2",
    players: "892 players",
    prize: "$250",
    time: "Started 1h 12 min ago",
    rounds: "Round 7 of 11",
    status: "live"
  },
  {
    name: "GM Challenge — Open Arena",
    format: "Rapid • 15+10",
    players: "340 players",
    prize: "$1,000",
    time: "Started 45 min ago",
    rounds: "Round 3 of 7",
    status: "live"
  }
];

const upcomingTournaments = [
  {
    name: "Grand Prix Summer 2026",
    type: "rapid", typeLabel: "Rapid",
    prize: "$5,000",
    date: "Jun 14, 2026",
    time: "18:00 UTC",
    registered: "847 / 2000",
    format: "10+5"
  },
  {
    name: "Saturday Blitz Bash",
    type: "blitz", typeLabel: "Blitz",
    prize: "$200",
    date: "Jun 8, 2026",
    time: "14:00 UTC",
    registered: "412 / 500",
    format: "3+2"
  },
  {
    name: "Monthly Classical Open",
    type: "classical", typeLabel: "Classical",
    prize: "$2,500",
    date: "Jun 21, 2026",
    time: "10:00 UTC",
    registered: "198 / 256",
    format: "90+30"
  },
  {
    name: "HyperBullet Frenzy",
    type: "bullet", typeLabel: "Bullet",
    prize: "$150",
    date: "Jun 9, 2026",
    time: "20:00 UTC",
    registered: "289 / 512",
    format: "1+0"
  },
  {
    name: "Women's Masters Cup",
    type: "rapid", typeLabel: "Rapid",
    prize: "$3,000",
    date: "Jun 18, 2026",
    time: "16:00 UTC",
    registered: "124 / 256",
    format: "15+10"
  },
  {
    name: "Junior Championship",
    type: "rapid", typeLabel: "Rapid",
    prize: "$1,500",
    date: "Jun 28, 2026",
    time: "12:00 UTC",
    registered: "376 / 512",
    format: "10+5"
  }
];

const leaderboardData = [
  { rank: 1, name: "Magnus Andreev", title: "GM", rating: 2847, wins: 412, country: "🇷🇺", countryName: "Russia" },
  { rank: 2, name: "Hiroshi Nakamura", title: "GM", rating: 2794, wins: 387, country: "🇯🇵", countryName: "Japan" },
  { rank: 3, name: "Ana Poliakova", title: "WGM", rating: 2762, wins: 341, country: "🇺🇦", countryName: "Ukraine" },
  { rank: 4, name: "Carlos Fuentes", title: "GM", rating: 2748, wins: 298, country: "🇪🇸", countryName: "Spain" },
  { rank: 5, name: "Arjun Erigaisi", title: "GM", rating: 2721, wins: 276, country: "🇮🇳", countryName: "India" },
  { rank: 6, name: "Felix Wagner", title: "IM", rating: 2698, wins: 251, country: "🇩🇪", countryName: "Germany" },
  { rank: 7, name: "Priya Sharma", title: "WIM", rating: 2675, wins: 234, country: "🇮🇳", countryName: "India" },
  { rank: 8, name: "Lucas Bernard", title: "FM", rating: 2641, wins: 218, country: "🇫🇷", countryName: "France" },
  { rank: 9, name: "Nina Kowalski", title: "WFM", rating: 2618, wins: 197, country: "🇵🇱", countryName: "Poland" },
  { rank: 10, name: "Ahmed Al-Rashid", title: "IM", rating: 2594, wins: 183, country: "🇦🇪", countryName: "UAE" }
];

/* ===== RENDER COURSES ===== */
function renderCourses(data) {
  const grid = document.getElementById('courses-grid');
  if (!grid) return;

  grid.innerHTML = data.map(c => `
    <div class="course-card" data-category="${c.category}" data-level="${c.level}">
      <div class="course-thumb">
        <img src="assets/chess_board.png" alt="${c.title}" loading="lazy" />
        <span class="course-level ${c.color}">${capitalize(c.level)}</span>
        ${c.popular ? '<span class="course-popular">🔥 Popular</span>' : ''}
      </div>
      <div class="course-body">
        <div class="course-meta">
          <span>${c.icon} ${capitalize(c.category)}</span>
          <span>⭐ ${c.rating}</span>
        </div>
        <h3 class="course-title">${c.title}</h3>
        <p class="course-author">by ${c.author}</p>
        <div class="course-footer">
          <span class="course-lessons">${c.lessons} lessons · ${formatNum(c.students)} students</span>
          <button class="btn-sm" onclick="enrollCourse(${c.id})">Enroll</button>
        </div>
      </div>
    </div>
  `).join('');
}

function enrollCourse(id) {
  const c = coursesData.find(x => x.id === id);
  showToast(`Enrolled in "${c.title}"! 🎉`);
}

/* ===== FILTER COURSES ===== */
let activeCategory = 'all';
let activeLevel = 'all';

function applyFilters() {
  let filtered = coursesData;
  if (activeCategory !== 'all') filtered = filtered.filter(c => c.category === activeCategory);
  if (activeLevel !== 'all') filtered = filtered.filter(c => c.level === activeLevel);
  renderCourses(filtered);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.filter;
    applyFilters();
  });
});

document.getElementById('level-select')?.addEventListener('change', e => {
  activeLevel = e.target.value;
  applyFilters();
});

/* ===== RENDER LIVE TOURNAMENTS ===== */
function renderLiveTournaments() {
  const container = document.getElementById('live-tournaments');
  if (!container) return;

  container.innerHTML = liveTournaments.map(t => `
    <div class="tournament-row">
      <div class="t-row-info">
        <div class="t-row-name">
          <div class="live-dot"></div>
          ${t.name}
        </div>
        <div class="t-row-sub">${t.format} · ${t.rounds}</div>
      </div>
      <div>
        <div class="t-row-label">Players</div>
        <div class="t-row-val">${t.players}</div>
      </div>
      <div>
        <div class="t-row-label">Prize</div>
        <div class="t-row-val highlight">${t.prize}</div>
      </div>
      <div>
        <div class="t-row-label">Status</div>
        <div class="t-row-val">${t.time}</div>
      </div>
      <button class="btn-primary" onclick="joinTournament('${t.name}')">Spectate</button>
    </div>
  `).join('');
}

function joinTournament(name) {
  showToast(`Joining "${name}"... 🏆`);
}

/* ===== RENDER UPCOMING TOURNAMENTS ===== */
function renderUpcomingTournaments() {
  const container = document.getElementById('upcoming-tournaments');
  if (!container) return;

  container.innerHTML = upcomingTournaments.map(t => `
    <div class="upcoming-card">
      <div class="upcoming-header">
        <span class="upcoming-type type-${t.type}">${t.typeLabel}</span>
        <span class="upcoming-prize">${t.prize}</span>
      </div>
      <div class="upcoming-title">${t.name}</div>
      <div class="upcoming-details">
        <div class="upcoming-detail">
          <span class="ud-label">Date</span>
          <span class="ud-val">${t.date}</span>
        </div>
        <div class="upcoming-detail">
          <span class="ud-label">Time</span>
          <span class="ud-val">${t.time}</span>
        </div>
        <div class="upcoming-detail">
          <span class="ud-label">Format</span>
          <span class="ud-val">${t.format}</span>
        </div>
        <div class="upcoming-detail">
          <span class="ud-label">Registered</span>
          <span class="ud-val">${t.registered}</span>
        </div>
      </div>
      <button class="btn-outline" style="width:100%;" onclick="registerTournament('${t.name}')">Register Free</button>
    </div>
  `).join('');
}

function registerTournament(name) {
  showToast(`Registered for "${name}"! See you there 📅`);
}

/* ===== RENDER LEADERBOARD ===== */
function renderLeaderboard() {
  const container = document.getElementById('leaderboard-rows');
  if (!container) return;

  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

  container.innerHTML = leaderboardData.map(p => `
    <div class="leaderboard-row">
      <span class="rank-top ${p.rank <= 3 ? 'rank-medal-' + p.rank : ''}">
        ${medals[p.rank] || '#' + p.rank}
      </span>
      <div class="player-cell">
        <div class="player-avatar">${p.name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
        <div>
          <div class="player-name">${p.name}</div>
          <div class="player-title">${p.title}</div>
        </div>
      </div>
      <span class="rating-val">${p.rating}</span>
      <span class="wins-val">${p.wins}</span>
      <span class="country-cell"><span class="country-flag">${p.country}</span><span class="country-name">${p.countryName}</span></span>
    </div>
  `).join('');
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(message) {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = `
      position: fixed; bottom: 24px; right: 24px; z-index: 9999;
      display: flex; flex-direction: column; gap: 10px; pointer-events: none;
    `;
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.style.cssText = `
    background: #1c1c28;
    border: 1px solid rgba(201,168,76,0.3);
    color: #f0ede8;
    font-family: 'Inter', sans-serif;
    font-size: 0.875rem;
    font-weight: 500;
    padding: 14px 20px;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    transform: translateX(120%);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: all;
    max-width: 320px;
  `;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => { toast.style.transform = 'translateX(0)'; });
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ===== HELPERS ===== */
function capitalize(str) { return str.charAt(0).toUpperCase() + str.slice(1); }
function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace('.0', '') + 'K';
  return n.toString();
}

/* ===== INTERSECTION OBSERVER (animate cards on scroll) ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function observeCards() {
  document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .upcoming-card, .tournament-row').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.25s ease, box-shadow 0.25s ease';
    observer.observe(el);
  });
}

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num, .t-stat-num');
  counters.forEach(counter => {
    const text = counter.textContent;
    const hasPlus = text.includes('+');
    const hasDollar = text.includes('$');
    const hasComma = text.includes(',');
    const numStr = text.replace(/[^0-9.]/g, '');
    const target = parseFloat(numStr);
    if (isNaN(target)) return;

    let start = 0;
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      let display = current.toString();
      if (hasComma && current >= 1000) {
        display = current.toLocaleString();
      }
      if (hasDollar) display = '$' + display.toLocaleString();
      if (hasPlus) display = display + '+';
      counter.textContent = display;

      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* ===== INIT ===== */
function init() {
  renderCourses(coursesData);
  renderLiveTournaments();
  renderUpcomingTournaments();
  renderLeaderboard();
  observeCards();

  // Counter animation on scroll into view
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const statEl = document.querySelector('.hero-stats, .t-stats-grid');
  if (statEl) statObserver.observe(statEl);
}

document.addEventListener('DOMContentLoaded', init);
