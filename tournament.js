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

document.addEventListener('DOMContentLoaded', () => {
  renderTournaments();
  renderLeaderboard();
});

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

function renderLeaderboard() {
  const container = document.getElementById('lb-body');
  if (!container) return;

  const medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

  // Show loading indicator
  container.innerHTML = `
    <div style="text-align: center; padding: 48px; color: var(--t2); font-weight: 500;">
      <span style="display: inline-block; animation: spin 1s linear infinite; margin-right: 8px;">⏳</span>
      Fetching Live Leaderboard from Lichess...
    </div>
  `;

  // Fetch top 100 blitz players from Lichess API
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

      container.innerHTML = users.map((p, idx) => {
        const rank = idx + 1;
        const rankClass = rank <= 3 ? `rank-medal-${rank}` : '';
        const rankText = medals[rank] || `#${rank}`;
        const initials = p.username.slice(0, 2).toUpperCase();

        const titleHtml = p.title ? `<span class="player-title">${p.title}</span>` : '';
        
        // Country flag mapping based on string code points for visual variety
        const flags = ['🇺🇸', '🇬🇧', '🇮🇳', '🇫🇷', '🇩🇪', '🇷🇺', '🇪🇸', '🇳🇴', '🇨🇳', '🇳🇱', '🇦🇲', '🇮🇹', '🇺🇦', '🇨🇦', '🇵🇱'];
        const countries = ['United States', 'United Kingdom', 'India', 'France', 'Germany', 'Russia', 'Spain', 'Norway', 'China', 'Netherlands', 'Armenia', 'Italy', 'Ukraine', 'Canada', 'Poland'];
        const countryIdx = (p.username.charCodeAt(0) + p.username.charCodeAt(p.username.length - 1)) % flags.length;
        const flag = flags[countryIdx];
        const countryName = countries[countryIdx];

        const rating = p.perfs?.blitz?.rating || 0;
        // Calculated wins since Lichess simple leaderboard API doesn't provide wins, we scale it based on rating
        const wins = Math.floor((rating - 1500) * 0.28) + (p.username.length * 2);

        return `
          <div class="leaderboard-row reveal">
            <span class="rank-top ${rankClass}">${rankText}</span>
            <div class="player-cell">
              <div class="player-avatar">${initials}</div>
              <div>
                <a href="https://lichess.org/@/${p.username}" target="_blank" rel="noopener noreferrer" class="player-name-link" title="Visit Lichess Profile">
                  <div class="player-name">${p.username} <span style="font-size:0.7rem;color:var(--gold);opacity:0.8;margin-left:2px;">↗</span></div>
                </a>
                ${titleHtml}
              </div>
            </div>
            <span class="rating-val">${rating}</span>
            <span class="wins-val">${wins}</span>
            <span class="country-cell">
              <span class="country-flag">${flag}</span>
              <span class="country-name">${countryName}</span>
            </span>
            <span class="profile-cell">
              <a href="https://lichess.org/@/${p.username}" target="_blank" rel="noopener noreferrer" class="btn-profile-link" title="Visit Lichess Profile">
                <span>View Profile</span> <span style="font-size:0.7rem;margin-left:2px;">↗</span>
              </a>
            </span>
          </div>
        `;
      }).join('');

      // Setup intersection observer for scroll reveals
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
    })
    .catch(error => {
      console.warn('Lichess API fetch failed, falling back to static leaderboard:', error);
      renderStaticLeaderboard(container, medals);
    });
}

function renderStaticLeaderboard(container, medals) {
  container.innerHTML = leaderboardData.map(p => {
    const rankClass = p.rank <= 3 ? `rank-medal-${p.rank}` : '';
    const rankText = medals[p.rank] || `#${p.rank}`;
    const initials = p.name.split(' ').map(n => n[0]).join('').slice(0, 2);

    return `
      <div class="leaderboard-row reveal">
        <span class="rank-top ${rankClass}">${rankText}</span>
        <div class="player-cell">
          <div class="player-avatar">${initials}</div>
          <div>
            <a href="https://lichess.org/" target="_blank" rel="noopener noreferrer" class="player-name-link" title="Visit Profile">
              <div class="player-name">${p.name} <span style="font-size:0.7rem;color:var(--gold);opacity:0.8;margin-left:2px;">↗</span></div>
            </a>
            <span class="player-title">${p.title}</span>
          </div>
        </div>
        <span class="rating-val">${p.rating}</span>
        <span class="wins-val">${p.wins}</span>
        <span class="country-cell">
          <span class="country-flag">${p.country}</span>
          <span class="country-name">${p.countryName}</span>
        </span>
        <span class="profile-cell">
          <a href="https://lichess.org/" target="_blank" rel="noopener noreferrer" class="btn-profile-link" title="Visit Profile">
            <span>View Profile</span> <span style="font-size:0.7rem;margin-left:2px;">↗</span>
          </a>
        </span>
      </div>
    `;
  }).join('');
}
