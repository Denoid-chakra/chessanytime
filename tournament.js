/* tournament.js — CAT ChessAnytime */
'use strict';

const tournamentsData = [
  {
    id: 1,
    name: "ChessAnytime Weekly Open",
    format: "Rapid · 10+5",
    prize: "$500",
    date: "2026-06-07",
    live: true,
    players: "1,247",
    rounds: "Round 4 of 9",
    started: "23m ago",
    desc: "Open to all ratings. Swiss system, 9 rounds. Top 3 players win prizes.",
    image: "images/randy-fath-G1yhU1Ej-9A-unsplash.jpg",
    registered: "847 / 2,000"
  },
  {
    id: 2,
    name: "Blitz Championship Series",
    format: "Blitz · 3+2",
    prize: "$250",
    date: "2026-06-07",
    live: true,
    players: "892",
    rounds: "Round 7 of 11",
    started: "1h 12m ago",
    desc: "Weekly Blitz arena. Fast and furious games.",
    image: "images/florian-cordier-zOTpWmLyxdU-unsplash.jpg",
    registered: "412 / 500"
  },
  {
    id: 3,
    name: "GM Challenge — Open Arena",
    format: "Rapid · 15+10",
    prize: "$1,000",
    date: "2026-06-07",
    live: true,
    players: "340",
    rounds: "Round 3 of 7",
    started: "45m ago",
    desc: "Spectate GMs battle or join to challenge them.",
    image: "images/felix-mittermeier-nAjil1z3eLk-unsplash.jpg",
    registered: "124 / 256"
  },
  {
    id: 4,
    name: "HyperBullet Saturday Bash",
    format: "Bullet · 1+0",
    prize: "$150",
    date: "2026-06-07",
    live: true,
    players: "612",
    rounds: "Round 9 of 11",
    started: "2h ago",
    desc: "Ultra fast 1-minute bullet chess tournament.",
    image: "images/konstantinos-papadopoulos-IMOg9ErOOsU-unsplash.jpg",
    registered: "289 / 512"
  },
  // Upcoming
  {
    id: 5,
    name: "Grand Prix Summer 2026",
    format: "Rapid · 10+5",
    prize: "$5,000",
    date: "2026-06-14",
    live: false,
    players: "0",
    rounds: "Swiss · 9 Rounds",
    time: "18:00 UTC",
    desc: "The biggest monthly open. Top prizes for every rating category. Join thousands of players worldwide.",
    image: "images/jani-kaasinen-7VGzV09YnvA-unsplash.jpg",
    registered: "847 / 2,000"
  },
  {
    id: 6,
    name: "Saturday Blitz Bash",
    format: "Blitz · 3+2",
    prize: "$200",
    date: "2026-06-13",
    live: false,
    players: "0",
    rounds: "Arena · 2 Hours",
    time: "14:00 UTC",
    desc: "Weekend blitz chess arena.",
    image: "images/mitchell-johnson-CZRNxAIYLzI-unsplash.jpg",
    registered: "412 / 500"
  },
  {
    id: 7,
    name: "Monthly Classical Open",
    format: "Classical · 90+30",
    prize: "$2,500",
    date: "2026-06-21",
    live: false,
    players: "0",
    rounds: "Swiss · 5 Rounds",
    time: "10:00 UTC",
    desc: "Classical chess tournament for serious players.",
    image: "images/felix-mittermeier-nAjil1z3eLk-unsplash.jpg",
    registered: "198 / 256"
  },
  {
    id: 8,
    name: "HyperBullet Frenzy",
    format: "Bullet · 1+0",
    prize: "$150",
    date: "2026-06-09",
    live: false,
    players: "0",
    rounds: "Arena · 1 Hour",
    time: "20:00 UTC",
    desc: "Bullet chess madness.",
    image: "images/florian-cordier-zOTpWmLyxdU-unsplash.jpg",
    registered: "289 / 512"
  },
  {
    id: 9,
    name: "Women's Masters Cup",
    format: "Rapid · 15+10",
    prize: "$3,000",
    date: "2026-06-18",
    live: false,
    players: "0",
    rounds: "Swiss · 7 Rounds",
    time: "16:00 UTC",
    desc: "Elite rapid tournament.",
    image: "images/konstantinos-papadopoulos-IMOg9ErOOsU-unsplash.jpg",
    registered: "124 / 256"
  },
  // Past tournament (date < current, should not render because live = false and date <= current)
  {
    id: 10,
    name: "Spring Blitz Open",
    format: "Blitz · 3+2",
    prize: "$100",
    date: "2026-05-15",
    live: false,
    players: "450",
    rounds: "Completed",
    time: "12:00 UTC",
    desc: "Past event",
    image: "images/mitchell-johnson-CZRNxAIYLzI-unsplash.jpg",
    registered: "450 / 500"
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

let globalLeaderboardCache = null;
let teamLeaderboardCache = null;
let globalShowCount = 10;
let teamShowCount = 10;

const staticTeamData = [
  { rank: 1, name: "arshithsubhan_v", title: "", rating: 2017, wins: 45, country: "🇮🇳", countryName: "India" },
  { rank: 2, name: "Adityayadav_varanasi", title: "", rating: 1947, wins: 206, country: "🇮🇳", countryName: "India" },
  { rank: 3, name: "State-Champion01", title: "", rating: 1850, wins: 120, country: "🇺🇸", countryName: "United States" },
  { rank: 4, name: "AgrimSS2012", title: "", rating: 1620, wins: 98, country: "🇮🇳", countryName: "India" },
  { rank: 5, name: "worsshow", title: "", rating: 1540, wins: 56, country: "🇷🇺", countryName: "Russia" },
  { rank: 6, name: "Dodo3420", title: "", rating: 1081, wins: 37, country: "🇹🇷", countryName: "Turkey" },
  { rank: 7, name: "Imsomeonesaccount", title: "", rating: 1020, wins: 15, country: "🇨🇦", countryName: "Canada" }
];

document.addEventListener('DOMContentLoaded', () => {
  renderTournaments();
  initLeaderboard();
  renderLichessTeamEvents();
});

async function renderLichessTeamEvents() {
  const container = document.getElementById('lichess-team-events');
  if (!container) return;

  const teamId = 'chess-anytime';
  
  // Show loading indicator
  container.innerHTML = `
    <div style="text-align: center; padding: 48px; color: var(--t2); font-weight: 500;">
      <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 8px;">⏳</span>
      Connecting to Lichess Club API...
    </div>
  `;

  try {
    // Fetch Swiss and Arena data concurrently
    const [arenaRes, swissRes] = await Promise.all([
      fetch(`https://lichess.org/api/team/${teamId}/arena`).then(r => r.ok ? r.text() : ''),
      fetch(`https://lichess.org/api/team/${teamId}/swiss`).then(r => r.ok ? r.text() : '')
    ]);

    const parseNDJSON = (text) => {
      if (!text) return [];
      return text.trim().split('\n').filter(Boolean).map(line => {
        try { return JSON.parse(line); } catch(e) { return null; }
      }).filter(Boolean);
    };

    const arenas = parseNDJSON(arenaRes).map(t => ({ ...t, type: 'arena' }));
    const swisses = parseNDJSON(swissRes).map(t => ({ ...t, type: 'swiss' }));

    const all = [...arenas, ...swisses];

    if (all.length === 0) {
      renderLichessFallback(container);
      return;
    }

    // Split into upcoming/live and past
    const upcoming = [];
    const past = [];

    all.forEach(t => {
      let isPast = true;
      if (t.type === 'arena') {
        if (t.status === 10 || t.status === 20) {
          isPast = false;
        }
      } else { // swiss
        if (t.status === 'created' || t.status === 'started') {
          isPast = false;
        }
      }

      if (isPast) {
        past.push(t);
      } else {
        upcoming.push(t);
      }
    });

    // Sort upcoming ascending (soonest first)
    upcoming.sort((a, b) => {
      const timeA = typeof a.startsAt === 'number' ? a.startsAt : new Date(a.startsAt).getTime();
      const timeB = typeof b.startsAt === 'number' ? b.startsAt : new Date(b.startsAt).getTime();
      return timeA - timeB;
    });

    // Sort past descending (newest first)
    past.sort((a, b) => {
      const timeA = typeof a.startsAt === 'number' ? a.startsAt : new Date(a.startsAt).getTime();
      const timeB = typeof b.startsAt === 'number' ? b.startsAt : new Date(b.startsAt).getTime();
      return timeB - timeA;
    });

    const createCardHtml = (t, index, limit) => {
      const startsAtMs = typeof t.startsAt === 'number' ? t.startsAt : new Date(t.startsAt).getTime();
      const dateObj = new Date(startsAtMs);
      const formattedDate = dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }) + ' · ' + dateObj.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });

      const limitMin = t.clock ? Math.round(t.clock.limit / 60) : 0;
      const incSec = t.clock ? t.clock.increment : 0;
      const clockText = t.clock ? `${limitMin}+${incSec}` : 'N/A';

      // Status logic
      let displayStatus = 'Completed';
      let statusBadge = `<span class="badge badge-green">Completed</span>`;
      let btnText = 'View Standings ↗';
      let btnClass = 'btn-outline';

      if (t.type === 'arena') {
        if (t.status === 10) { 
          displayStatus = 'Upcoming'; 
          statusBadge = `<span class="badge badge-purple">Upcoming</span>`;
          btnText = 'Register on Lichess ↗';
          btnClass = 'btn-cyan';
        } else if (t.status === 20) { 
          displayStatus = 'Live Now'; 
          statusBadge = `<span class="badge badge-red pulse-badge">🔴 Live Now</span>`;
          btnText = 'Play / Spectate ↗';
          btnClass = 'btn-cyan';
        }
      } else { // swiss
        if (t.status === 'created') { 
          displayStatus = 'Upcoming'; 
          statusBadge = `<span class="badge badge-purple">Upcoming</span>`;
          btnText = 'Register on Lichess ↗';
          btnClass = 'btn-cyan';
        } else if (t.status === 'started') { 
          displayStatus = 'Live Now'; 
          statusBadge = `<span class="badge badge-red pulse-badge">🔴 Live Now</span>`;
          btnText = 'Play / Spectate ↗';
          btnClass = 'btn-cyan';
        }
      }

      const typeBadge = t.type === 'arena' ? 'badge-cyan' : 'badge-orange';
      const typeText = t.type === 'arena' ? 'Lichess Arena' : 'Lichess Swiss';

      const winnerHtml = t.winner ? `
        <div class="l-card-winner">
          🏆 Winner: <strong>${t.winner.name}</strong>
        </div>
      ` : '';

      const linkUrl = t.type === 'arena' ? `https://lichess.org/tournament/${t.id}` : `https://lichess.org/swiss/${t.id}`;
      const hideClass = index >= limit ? 'hide-tourney' : '';

      return `
        <div class="glass-card lichess-card reveal ${hideClass}">
          <div class="l-card-head">
            ${statusBadge}
            <span class="badge ${typeBadge}">${typeText}</span>
          </div>
          <h3 class="l-card-title">${t.fullName || t.name}</h3>
          <div class="l-card-meta">
            <span>⏱ format: <strong>${clockText}</strong></span>
            <span>👥 players: <strong>${t.nbPlayers || 0}</strong></span>
            <span>📅 date: <strong>${formattedDate}</strong></span>
          </div>
          ${winnerHtml}
          <a href="${linkUrl}" target="_blank" rel="noopener noreferrer" class="btn ${btnClass}" style="width:100%; text-align:center; justify-content:center; margin-top:auto;">
            ${btnText}
          </a>
        </div>
      `;
    };

    let upcomingHtml = '';
    if (upcoming.length > 0) {
      const cards = upcoming.map((t, idx) => createCardHtml(t, idx, 3)).join('');
      const btnShowMore = upcoming.length > 3 
        ? `<div class="lichess-more-wrap"><button class="btn btn-outline" id="btn-show-more-upcoming">Show More (${upcoming.length - 3})</button></div>` 
        : '';
      upcomingHtml = `
        <div class="lichess-grid" id="lichess-upcoming-grid">${cards}</div>
        ${btnShowMore}
      `;
    } else {
      upcomingHtml = `
        <div style="padding: 24px; text-align: center; color: var(--t2); background: var(--bg-2); border-radius: var(--r-sm); border: 1px dashed var(--line); font-size: 0.9rem;">
          No upcoming team tournaments scheduled. Join the team to get notified of new events!
        </div>
      `;
    }

    let pastHtml = '';
    if (past.length > 0) {
      const cards = past.map((t, idx) => createCardHtml(t, idx, 6)).join('');
      const btnShowMore = past.length > 6 
        ? `<div class="lichess-more-wrap"><button class="btn btn-outline" id="btn-show-more-past">Show More (${past.length - 6})</button></div>` 
        : '';
      pastHtml = `
        <div class="lichess-grid" id="lichess-past-grid">${cards}</div>
        ${btnShowMore}
      `;
    } else {
      pastHtml = `
        <div style="padding: 24px; text-align: center; color: var(--t2); background: var(--bg-2); border-radius: var(--r-sm); border: 1px dashed var(--line); font-size: 0.9rem;">
          No past tournaments recorded.
        </div>
      `;
    }

    container.innerHTML = `
      <div class="lichess-header-bar reveal">
        <div class="lh-info">
          <span class="lh-badge">Lichess Official</span>
          <span>Lichess Team: <a href="https://lichess.org/team/chess-anytime" target="_blank" rel="noopener noreferrer" style="color:var(--gold); font-weight:700; text-decoration:underline;">chess-anytime</a></span>
        </div>
        <a href="https://lichess.org/team/chess-anytime" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
          Visit Club Channel ↗
        </a>
      </div>
      
      <div class="lichess-sub-section">
        <h3 class="l-sub-title">📅 Upcoming Tournaments</h3>
        ${upcomingHtml}
      </div>

      <div class="lichess-sub-section" style="margin-top: 40px;">
        <h3 class="l-sub-title">🏆 Completed Events</h3>
        ${pastHtml}
      </div>
    `;

    // Hook up Show More click handlers
    const btnMoreUpcoming = container.querySelector('#btn-show-more-upcoming');
    if (btnMoreUpcoming) {
      btnMoreUpcoming.addEventListener('click', () => {
        container.querySelectorAll('#lichess-upcoming-grid .hide-tourney').forEach(el => {
          el.classList.remove('hide-tourney');
          el.classList.add('visible');
        });
        btnMoreUpcoming.parentElement.remove();
      });
    }

    const btnMorePast = container.querySelector('#btn-show-more-past');
    if (btnMorePast) {
      btnMorePast.addEventListener('click', () => {
        container.querySelectorAll('#lichess-past-grid .hide-tourney').forEach(el => {
          el.classList.remove('hide-tourney');
          el.classList.add('visible');
        });
        btnMorePast.parentElement.remove();
      });
    }

    // Trigger reveal animation hooks for initial visible elements
    if (window.innerHeight) {
      const els = container.querySelectorAll('.reveal:not(.hide-tourney)');
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 30);
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.05 });
      els.forEach(el => io.observe(el));
    }

  } catch (err) {
    console.warn('Lichess team fetch failed:', err);
    renderLichessFallback(container);
  }
}

function renderLichessFallback(container) {
  container.innerHTML = `
    <div class="glass-card lichess-fallback-card reveal" style="text-align: center; padding: 48px; display: flex; flex-direction: column; align-items: center; gap: 16px; max-width: 650px; margin: 0 auto; border: 1px solid var(--line);">
      <div style="font-size: 3.2rem; filter: drop-shadow(0 0 10px rgba(196,124,42,0.2));">♔</div>
      <h3 style="font-size:1.2rem; font-weight:700;">Join the ChessAnytime Club on Lichess</h3>
      <p style="color: var(--t2); font-size: 0.92rem; line-height: 1.6; max-width: 500px;">
        Participate in official club arenas, weekly Swiss tournaments, and play matches against other members on Lichess.
      </p>
      <a href="https://lichess.org/team/chess-anytime" target="_blank" rel="noopener noreferrer" class="btn btn-cyan" style="padding: 12px 28px;">
        Join Lichess Team ↗
      </a>
    </div>
  `;
}

function renderTournaments() {
  const liveGrid = document.getElementById('live-tournaments-grid');
  const upcomingGrid = document.getElementById('upcoming-tournaments-grid');
  
  // Current Date based on system metadata: Jun 7, 2026
  const currentDate = new Date('2026-06-07T00:00:00');

  // Filter Live
  const liveList = tournamentsData.filter(t => t.live === true);

  // Filter Upcoming (live === false and date > current date)
  const upcomingList = tournamentsData.filter(t => !t.live && new Date(t.date + 'T00:00:00') > currentDate);
  // Sort upcoming by date ascending
  upcomingList.sort((a, b) => new Date(a.date) - new Date(b.date));

  // Render Live Tournaments
  if (liveGrid) {
    if (liveList.length === 0) {
      liveGrid.innerHTML = '<p class="section-desc">No live tournaments right now.</p>';
    } else {
      const main = liveList[0];
      const sideRows = liveList.slice(1);

      const sideHtml = sideRows.map(t => `
        <div class="glass-card live-row reveal">
          <div class="img-frame live-row-frame">
            <img src="${t.image}" alt="${t.name}" />
            <div class="img-frame-corner-br"></div>
          </div>
          <div class="live-row-info">
            <div class="lrow-top">
              <div class="live-pill"><div class="live-dot"></div>Live</div>
              <span class="badge badge-orange">${t.format}</span>
            </div>
            <h4>${t.name}</h4>
            <div class="lrow-meta">
              <span>${t.players} players</span>
              <span class="cyan">${t.prize}</span>
              <span>${t.rounds}</span>
            </div>
            <button class="btn btn-sm btn-outline" onclick="toast('Opening spectator view...')">Spectate</button>
          </div>
        </div>
      `).join('');

      liveGrid.innerHTML = `
        <div class="glass-card live-card main-live reveal">
          <div class="img-frame live-banner-frame">
            <img src="${main.image}" alt="${main.name}" />
            <div class="img-frame-corner-br"></div>
          </div>
          <div class="live-card-body">
            <div class="live-top">
              <div class="live-pill"><div class="live-dot"></div>Live</div>
              <span class="badge badge-cyan">${main.format}</span>
            </div>
            <h3 class="live-name">${main.name}</h3>
            <p class="live-desc">${main.desc}</p>
            <div class="live-meta-grid">
              <div class="lm"><span class="lm-l">Players</span><span class="lm-v">${main.players}</span></div>
              <div class="lm"><span class="lm-l">Round</span><span class="lm-v">${main.rounds}</span></div>
              <div class="lm"><span class="lm-l">Prize</span><span class="lm-v cyan">${main.prize}</span></div>
              <div class="lm"><span class="lm-l">Started</span><span class="lm-v">${main.started}</span></div>
            </div>
            <div class="live-actions">
              <button class="btn btn-cyan" onclick="toast('Joining tournament...')">Join Now</button>
              <button class="btn btn-outline" onclick="toast('Opening spectator view...')">Spectate</button>
            </div>
          </div>
        </div>
        <div class="live-side-list">
          ${sideHtml}
        </div>
      `;
    }
  }

  // Render Upcoming Tournaments
  if (upcomingGrid) {
    if (upcomingList.length === 0) {
      upcomingGrid.innerHTML = '<p class="section-desc">No upcoming tournaments scheduled.</p>';
    } else {
      const main = upcomingList[0];
      const smallCards = upcomingList.slice(1);

      // Calculate progress fill percentage
      const regParts = main.registered.split('/');
      const currentReg = parseInt(regParts[0].trim().replace(',', ''));
      const maxReg = parseInt(regParts[1].trim().replace(',', ''));
      const fillPercent = Math.min(Math.round((currentReg / maxReg) * 100), 100);

      const smallCardsHtml = smallCards.map(t => {
        const typeBadge = t.format.includes('Blitz') ? 'badge-orange' : t.format.includes('Classical') ? 'badge-green' : t.format.includes('Bullet') ? 'badge-red' : 'badge-purple';
        const formattedDate = new Date(t.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

        return `
          <div class="glass-card upc-sm reveal">
            <div class="img-frame upc-frame">
              <img src="${t.image}" alt="${t.name}" />
              <div class="img-frame-corner-br"></div>
            </div>
            <div class="upc-body">
              <div class="upc-head">
                <span class="badge ${typeBadge}">${t.format.split(' ')[0]}</span>
                <span class="upc-prize">${t.prize}</span>
              </div>
              <h4>${t.name}</h4>
              <div class="upc-meta">
                <span>📅 ${formattedDate}</span>
                <span>⏰ ${t.time}</span>
              </div>
              <button class="btn btn-sm btn-outline" style="width:100%;" onclick="toast('Registered for ${t.name.replace(/'/g, "\\'")}')">Register</button>
            </div>
          </div>
        `;
      }).join('');

      const mainFormattedDate = new Date(main.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

      upcomingGrid.innerHTML = `
        <div class="glass-card upcoming-feature reveal">
          <div class="img-frame upcoming-frame">
            <img src="${main.image}" alt="${main.name}" />
            <div class="img-frame-corner-br"></div>
          </div>
          <div class="upcoming-body">
            <div class="ub-top">
              <span class="badge badge-cyan">${main.format}</span>
              <span class="ub-prize">${main.prize}</span>
            </div>
            <h3>${main.name}</h3>
            <p>${main.desc}</p>
            <div class="ub-details">
              <div class="ubd"><span class="ubd-l">Date</span><span class="ubd-v">${mainFormattedDate}</span></div>
              <div class="ubd"><span class="ubd-l">Time</span><span class="ubd-v">${main.time}</span></div>
              <div class="ubd"><span class="ubd-l">Registered</span><span class="ubd-v">${main.registered}</span></div>
              <div class="ubd"><span class="ubd-l">Format</span><span class="ubd-v">${main.rounds}</span></div>
            </div>
            <div class="progress-wrap">
              <div class="prog-label"><span>Registration</span><span>${main.registered}</span></div>
              <div class="prog-bar"><div class="prog-fill" style="width:${fillPercent}%"></div></div>
            </div>
            <button class="btn btn-cyan" style="width:100%;" onclick="toast('Registered for ${main.name.replace(/'/g, "\\'")}')">Register Free</button>
          </div>
        </div>
        <div class="upcoming-small-grid">
          ${smallCardsHtml}
        </div>
      `;
    }
  }

  // Trigger reveal animation hooks
  if (window.innerHeight) {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 40);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    els.forEach(el => io.observe(el));
  }
}

function initLeaderboard() {
  const globalBtn = document.getElementById('lb-toggle-global');
  const teamBtn = document.getElementById('lb-toggle-team');
  
  if (globalBtn && teamBtn) {
    globalBtn.addEventListener('click', () => {
      if (globalBtn.classList.contains('active')) return;
      globalBtn.classList.add('active');
      teamBtn.classList.remove('active');
      const desc = document.getElementById('lb-desc');
      if (desc) desc.textContent = 'Top players ranked by tournament performance and blitz rating.';
      globalShowCount = 10;
      renderGlobalLeaderboard();
    });
    
    teamBtn.addEventListener('click', () => {
      if (teamBtn.classList.contains('active')) return;
      teamBtn.classList.add('active');
      globalBtn.classList.remove('active');
      const desc = document.getElementById('lb-desc');
      if (desc) desc.textContent = 'Active members of the chess-anytime club ranked by blitz rating.';
      teamShowCount = 10;
      renderTeamLeaderboard();
    });
  }
  
  globalShowCount = 10;
  renderGlobalLeaderboard();
}

function renderGlobalLeaderboard() {
  const container = document.getElementById('lb-body');
  if (!container) return;

  if (globalLeaderboardCache) {
    displayLeaderboardRows(container, globalLeaderboardCache, globalShowCount, true);
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 48px; color: var(--t2); font-weight: 500;">
      <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 8px;">⏳</span>
      Fetching Live Leaderboard from Lichess...
    </div>
  `;

  fetch('https://lichess.org/api/player/top/100/blitz')
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.json();
    })
    .then(data => {
      const users = data.users || [];
      if (!users.length) {
        throw new Error('Empty user list');
      }

      globalLeaderboardCache = users;
      displayLeaderboardRows(container, users, globalShowCount, true);
    })
    .catch(error => {
      console.warn('Lichess API fetch failed, falling back to static leaderboard:', error);
      globalLeaderboardCache = leaderboardData;
      displayLeaderboardRows(container, leaderboardData, globalShowCount, true);
    });
}

function renderTeamLeaderboard() {
  const container = document.getElementById('lb-body');
  if (!container) return;

  if (teamLeaderboardCache) {
    displayLeaderboardRows(container, teamLeaderboardCache, teamShowCount, false);
    return;
  }

  container.innerHTML = `
    <div style="text-align: center; padding: 48px; color: var(--t2); font-weight: 500;">
      <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 8px;">⏳</span>
      Fetching Team Leaderboard from Lichess...
    </div>
  `;

  const teamId = 'chess-anytime';
  
  fetch(`https://lichess.org/api/team/${teamId}/users`)
    .then(response => {
      if (!response.ok) throw new Error('Failed to fetch team members');
      return response.text();
    })
    .then(text => {
      const members = text.trim().split('\n').filter(Boolean).map(line => {
        try { return JSON.parse(line); } catch(e) { return null; }
      }).filter(Boolean);

      if (members.length === 0) {
        throw new Error('No team members found');
      }

      const memberIds = members.map(m => m.id).slice(0, 300).join(',');

      return fetch('https://lichess.org/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: memberIds
      });
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to fetch profiles');
      return response.json();
    })
    .then(profiles => {
      profiles.sort((a, b) => {
        const ratingA = a.perfs?.blitz?.rating || 1500;
        const ratingB = b.perfs?.blitz?.rating || 1500;
        return ratingB - ratingA;
      });

      teamLeaderboardCache = profiles;
      displayLeaderboardRows(container, profiles, teamShowCount, false);
    })
    .catch(error => {
      console.warn('Lichess team leaderboard fetch failed, falling back to static list:', error);
      teamLeaderboardCache = staticTeamData;
      displayLeaderboardRows(container, staticTeamData, teamShowCount, false);
    });
}

function displayLeaderboardRows(container, users, limit, isGlobal) {
  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };
  const countryNameMap = {
    'US': 'United States', 'IN': 'India', 'GB': 'United Kingdom', 'FR': 'France', 'DE': 'Germany',
    'RU': 'Russia', 'ES': 'Spain', 'NO': 'Norway', 'CN': 'China', 'NL': 'Netherlands',
    'IT': 'Italy', 'UA': 'Ukraine', 'CA': 'Canada', 'PL': 'Poland', 'TR': 'Turkey',
    'BR': 'Brazil', 'AR': 'Argentina', 'AU': 'Australia', 'ZA': 'South Africa', 'JP': 'Japan',
    'KR': 'South Korea', 'IR': 'Iran', 'AM': 'Armenia', 'AZ': 'Azerbaijan', 'GE': 'Georgia',
    'UZ': 'Uzbekistan', 'KZ': 'Kazakhstan', 'RO': 'Romania', 'HU': 'Hungary', 'SE': 'Sweden',
    'DK': 'Denmark', 'FI': 'Finland', 'IS': 'Iceland', 'CZ': 'Czechia', 'SK': 'Slovakia',
    'BG': 'Bulgaria', 'GR': 'Greece', 'EG': 'Egypt', 'MX': 'Mexico', 'VN': 'Vietnam',
    'PH': 'Philippines', 'ID': 'Indonesia', 'MY': 'Malaysia', 'SG': 'Singapore', 'IL': 'Israel'
  };

  const getFlagEmoji = (flagCode) => {
    if (!flagCode || flagCode.length !== 2) return '';
    try {
      return String.fromCodePoint(...flagCode.toUpperCase().split('').map(c => 127397 + c.charCodeAt(0)));
    } catch (e) {
      return '';
    }
  };

  const visibleUsers = users.slice(0, limit);

  container.innerHTML = visibleUsers.map((p, idx) => {
    const rank = idx + 1;
    const rankClass = rank <= 3 ? `rank-medal-${rank}` : '';
    const rankText = medals[rank] || `#${rank}`;
    
    const username = p.username || p.name;
    const initials = username.slice(0, 2).toUpperCase();
    const titleHtml = p.title ? `<span class="player-title">${p.title}</span>` : '';

    let flag = p.country || '';
    let countryName = p.countryName || 'Unknown';

    if (p.profile?.flag) {
      flag = getFlagEmoji(p.profile.flag);
      countryName = countryNameMap[p.profile.flag.toUpperCase()] || p.profile.flag;
    } else if (!flag) {
      const flags = ['🇺🇸', '🇬🇧', '🇮🇳', '🇫🇷', '🇩🇪', '🇷🇺', '🇪🇸', '🇳🇴', '🇨🇳', '🇳🇱', '🇦🇲', '🇮🇹', '🇺🇦', '🇨🇦', '🇵🇱'];
      const countries = ['United States', 'United Kingdom', 'India', 'France', 'Germany', 'Russia', 'Spain', 'Norway', 'China', 'Netherlands', 'Armenia', 'Italy', 'Ukraine', 'Canada', 'Poland'];
      const countryIdx = (username.charCodeAt(0) + username.charCodeAt(username.length - 1)) % flags.length;
      flag = flags[countryIdx];
      countryName = countries[countryIdx];
    }

    const rating = p.perfs?.blitz?.rating || p.rating || 1500;
    const isProv = p.perfs?.blitz?.prov ? '?' : '';
    const ratingDisplay = `${rating}${isProv}`;

    let wins = p.wins;
    if (wins === undefined) {
      const games = p.perfs?.blitz?.games || 0;
      wins = games > 0 ? Math.floor(games * 0.49) : Math.floor((rating - 1500) * 0.28) + (username.length * 2);
      if (wins < 0) wins = 0;
    }

    const profileUrl = username === p.name ? '#' : `https://lichess.org/@/${username}`;

    return `
      <div class="leaderboard-row reveal">
        <span class="rank-top ${rankClass}">${rankText}</span>
        <div class="player-cell">
          <div class="player-avatar">${initials}</div>
          <div>
            <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="player-name-link" title="Visit Profile">
              <div class="player-name">${username} <span style="font-size:0.7rem;color:var(--gold);opacity:0.8;margin-left:2px;">↗</span></div>
            </a>
            ${titleHtml}
          </div>
        </div>
        <span class="rating-val">${ratingDisplay}</span>
        <span class="wins-val">${wins}</span>
        <span class="country-cell">
          <span class="country-flag">${flag}</span>
          <span class="country-name">${countryName}</span>
        </span>
        <span class="profile-cell">
          <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" class="btn-profile-link" title="Visit Profile">
            <span>View Profile</span> <span style="font-size:0.7rem;margin-left:2px;">↗</span>
          </a>
        </span>
      </div>
    `;
  }).join('');

  // Handle Load More button
  const moreWrap = document.getElementById('lb-more-wrap');
  if (moreWrap) {
    if (users.length > limit) {
      moreWrap.innerHTML = `<button class="btn btn-outline" id="lb-load-more-btn">Load More (${users.length - limit} remaining)</button>`;
      const btn = document.getElementById('lb-load-more-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          if (isGlobal) {
            globalShowCount += 10;
            displayLeaderboardRows(container, users, globalShowCount, isGlobal);
          } else {
            teamShowCount += 10;
            displayLeaderboardRows(container, users, teamShowCount, isGlobal);
          }
        });
      }
    } else {
      moreWrap.innerHTML = '';
    }
  }

  if (window.innerHeight) {
    const rows = container.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 15);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.01 });
    rows.forEach(el => io.observe(el));
  }
}
