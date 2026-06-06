/* index.js — CAT ChessAnytime */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initChessboard();
  renderChampions();
});

/* ===== BASIC CHESS RULES VALIDATION ===== */
function isValidMove(pieceVal, startIdx, endIdx, boardState) {
  const startRow = Math.floor(startIdx / 8);
  const startCol = startIdx % 8;
  const endRow = Math.floor(endIdx / 8);
  const endCol = endIdx % 8;

  const dx = endCol - startCol;
  const dy = endRow - startRow;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);

  const isWhite = pieceVal === pieceVal.toLowerCase();
  const pieceType = pieceVal.toLowerCase();

  // Target square rule: cannot capture piece of the same color
  const targetPiece = boardState[endIdx];
  if (targetPiece) {
    const isTargetWhite = targetPiece === targetPiece.toLowerCase();
    if (isWhite === isTargetWhite) return false;
  }

  // 1. Pawn Movement Rules
  if (pieceType === 'p') {
    const direction = isWhite ? -1 : 1; // White moves up (-row), Black moves down (+row)
    const startRank = isWhite ? 6 : 1;

    // Standard single forward step
    if (dx === 0 && dy === direction && !targetPiece) {
      return true;
    }
    // Double step from starting rank
    if (dx === 0 && startRow === startRank && dy === 2 * direction && !targetPiece) {
      // Must not be blocked in intermediate square
      const intermediateIdx = startIdx + 8 * direction;
      if (!boardState[intermediateIdx]) return true;
    }
    // Diagonal Capture step
    if (absDx === 1 && dy === direction && targetPiece) {
      return true;
    }
    return false;
  }

  // 2. Knight Movement Rules
  if (pieceType === 'n') {
    return (absDx === 1 && absDy === 2) || (absDx === 2 && absDy === 1);
  }

  // Path check helper for Rooks, Bishops, and Queens
  function isPathClear(sIdx, eIdx) {
    const sR = Math.floor(sIdx / 8);
    const sC = sIdx % 8;
    const eR = Math.floor(eIdx / 8);
    const eC = eIdx % 8;

    const stepR = Math.sign(eR - sR);
    const stepC = Math.sign(eC - sC);

    let currR = sR + stepR;
    let currC = sC + stepC;

    while (currR !== eR || currC !== eC) {
      const idx = currR * 8 + currC;
      if (boardState[idx]) return false; // Obstructed
      currR += stepR;
      currC += stepC;
    }
    return true;
  }

  // 3. Bishop Movement Rules
  if (pieceType === 'b') {
    if (absDx === absDy) {
      return isPathClear(startIdx, endIdx);
    }
    return false;
  }

  // 4. Rook Movement Rules
  if (pieceType === 'r') {
    if (dx === 0 || dy === 0) {
      return isPathClear(startIdx, endIdx);
    }
    return false;
  }

  // 5. Queen Movement Rules
  if (pieceType === 'q') {
    if (absDx === absDy || dx === 0 || dy === 0) {
      return isPathClear(startIdx, endIdx);
    }
    return false;
  }

  // 6. King Movement Rules
  if (pieceType === 'k') {
    return absDx <= 1 && absDy <= 1;
  }

  return false;
}

/* ===== PLAYABLE HERO CHESSBOARD ===== */
function initChessboard() {
  const boardGrid = document.getElementById('hero-chessboard');
  const boardContainer = document.getElementById('hero-board-container');
  const expandBtn = document.getElementById('board-expand-btn');
  const backBtn = document.getElementById('board-back-btn');
  const resetBtn = document.getElementById('board-reset-btn');

  if (!boardGrid || !boardContainer) return;

  const initialLayout = [
    'R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R',
    'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P',
    '',  '',  '',  '',  '',  '',  '',  '',
    '',  '',  '',  '',  '',  '',  '',  '',
    '',  '',  '',  '',  '',  '',  '',  '',
    '',  '',  '',  '',  '',  '',  '',  '',
    'p', 'p', 'p', 'p', 'p', 'p', 'p', 'p',
    'r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'
  ];

  const pieceSymbols = {
    'R': '♜', 'N': '♞', 'B': '♝', 'Q': '♛', 'K': '♚', 'P': '♟',
    'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟'
  };

  let boardState = [...initialLayout];

  function renderBoard() {
    boardGrid.innerHTML = '';

    for (let index = 0; index < 64; index++) {
      const square = document.createElement('div');
      const row = Math.floor(index / 8);
      const col = index % 8;

      const isLight = (row + col) % 2 === 0;
      square.className = isLight ? 'sq-light' : 'sq-dark';
      square.dataset.index = index;

      const pieceType = boardState[index];
      if (pieceType) {
        const piece = document.createElement('div');
        const isWhite = pieceType === pieceType.toLowerCase();
        
        piece.className = `chess-piece ${isWhite ? 'white' : 'black'}`;
        piece.textContent = pieceSymbols[pieceType];
        
        // Touch & Desktop pointer drag feedback
        piece.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          piece.releasePointerCapture(e.pointerId);
          
          const startSquare = index;
          const pieceVal = boardState[startSquare];
          
          const origWidth = piece.clientWidth;
          const origHeight = piece.clientHeight;
          piece.style.width = origWidth + 'px';
          piece.style.height = origHeight + 'px';
          piece.style.left = e.clientX + 'px';
          piece.style.top = e.clientY + 'px';
          piece.classList.add('dragging');

          // Under browser native fullscreen, we MUST append to the fullscreened element (boardContainer) to be in the browser's top layer.
          // Under normal flow, appending to document.body avoids boundary clipping.
          const isExpanded = boardContainer.classList.contains('expanded') || 
                            document.fullscreenElement || 
                            document.webkitFullscreenElement;
          const dragParent = isExpanded ? boardContainer : document.body;
          dragParent.appendChild(piece);

          function onPointerMove(moveEvent) {
            piece.style.left = moveEvent.clientX + 'px';
            piece.style.top = moveEvent.clientY + 'px';
          }

          function onPointerUp(upEvent) {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);

            piece.classList.remove('dragging');
            piece.style.width = '';
            piece.style.height = '';
            piece.style.left = '';
            piece.style.top = '';
            
            // Remove floating element
            piece.remove();

            const targetElem = document.elementFromPoint(upEvent.clientX, upEvent.clientY);
            const targetSquare = targetElem ? targetElem.closest('.sq-light, .sq-dark') : null;

            if (targetSquare) {
              const targetIndex = parseInt(targetSquare.dataset.index);
              
              if (targetIndex !== startSquare) {
                // Validate Move
                if (isValidMove(pieceVal, startSquare, targetIndex, boardState)) {
                  boardState[startSquare] = '';
                  boardState[targetIndex] = pieceVal;

                  if (window.toast) {
                    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
                    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
                    window.toast(`${pieceVal.toUpperCase()} moved to ${files[targetIndex % 8]}${ranks[Math.floor(targetIndex / 8)]}`);
                  }
                } else {
                  // Flash target square red to show visual rule check validation
                  targetSquare.classList.add('illegal-flash');
                  setTimeout(() => {
                    targetSquare.classList.remove('illegal-flash');
                  }, 500);

                  if (window.toast) {
                    window.toast('Illegal Chess Move! ✕');
                  }
                }
              }
            }
            renderBoard();
          }

          window.addEventListener('pointermove', onPointerMove);
          window.addEventListener('pointerup', onPointerUp);
        });

        square.appendChild(piece);
      }

      boardGrid.appendChild(square);
    }
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boardState = [...initialLayout];
      renderBoard();
      if (window.toast) window.toast('Board reset successfully! ♔');
    });
  }

  function setFullscreenState(isExpanded) {
    document.body.classList.toggle('board-expanded', isExpanded);
    if (isExpanded) {
      boardContainer.classList.add('expanded');
      if (backBtn) backBtn.style.display = 'flex';
      if (expandBtn) expandBtn.style.display = 'none';
      document.body.style.overflow = 'hidden';
    } else {
      boardContainer.classList.remove('expanded');
      if (backBtn) backBtn.style.display = 'none';
      if (expandBtn) expandBtn.style.display = 'flex';
      document.body.style.overflow = '';
      
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
    renderBoard();
  }

  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      setFullscreenState(true);
      if (boardContainer.requestFullscreen) {
        boardContainer.requestFullscreen().catch(() => {});
      } else if (boardContainer.webkitRequestFullscreen) {
        boardContainer.webkitRequestFullscreen().catch(() => {});
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      setFullscreenState(false);
    });
  }

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && boardContainer.classList.contains('expanded')) {
      setFullscreenState(false);
    }
  });

  renderBoard();
}

/* ===== LAST TOURNAMENT CHAMPIONS ===== */
const staticChampions = [
  { rank: 1, username: "Shubham-Singh", rating: 2343, score: 12, performance: 1842 },
  { rank: 2, username: "AceRb95", rating: 1604, score: 6, performance: 1841 },
  { rank: 3, username: "sahilchauhan", rating: 1689, score: 6, performance: 1793 },
  { rank: 4, username: "yajiv5", rating: 1825, score: 5, performance: 1948 }
];

function renderChampions() {
  const container = document.getElementById('champions-grid');
  if (!container) return;

  const teamId = 'chess-anytime';

  fetch(`https://lichess.org/api/team/${teamId}/arena`)
    .then(response => {
      if (!response.ok) throw new Error('Failed to fetch team tournaments');
      return response.text();
    })
    .then(text => {
      const data = text.trim().split('\n').filter(Boolean).map(line => {
        try { return JSON.parse(line); } catch(e) { return null; }
      }).filter(Boolean);

      const completed = data.filter(t => t.status === 30);
      if (completed.length === 0) {
        throw new Error('No completed tournaments found');
      }

      // Take the most recent completed tournament
      const lastTournament = completed[0];

      return fetch(`https://lichess.org/api/tournament/${lastTournament.id}/results`);
    })
    .then(response => {
      if (!response.ok) throw new Error('Failed to fetch tournament results');
      return response.text();
    })
    .then(text => {
      const results = text.trim().split('\n').filter(Boolean).map(line => {
        try { return JSON.parse(line); } catch(e) { return null; }
      }).filter(Boolean);

      if (results.length === 0) {
        throw new Error('Empty tournament results');
      }

      // Take top 4 players
      const top4 = results.slice(0, 4);
      displayChampions(container, top4);
    })
    .catch(err => {
      console.warn('Lichess champions fetch failed, falling back to static champions:', err);
      renderStaticChampions(container);
    });
}

function displayChampions(container, champions) {
  const medals = { 1: '🥇 Champion', 2: '🥈 Runner-Up', 3: '🥉 3rd Place', 4: '🏅 4th Place' };
  
  container.innerHTML = champions.map((p, idx) => {
    const rank = idx + 1;
    const title = medals[rank] || `#${rank} Place`;
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${p.username}&backgroundColor=c47c2a&color=fff`;

    return `
      <div class="glass-card champ-card reveal">
        <div class="champ-medal-wrap">
          <img src="${avatarUrl}" alt="${p.username}" class="champ-avatar" />
          <span class="champ-badge">${title}</span>
        </div>
        <h3 class="champ-name">${p.username}</h3>
        <span class="champ-title">FIDE Blitz</span>
        <div class="champ-stat">Rating: <strong>${p.rating}</strong></div>
        <div class="champ-stat">Score: <strong>${p.score} pts</strong></div>
        <div class="champ-stat">Performance: <strong>${p.performance || 'N/A'}</strong></div>
        <a href="https://lichess.org/@/${p.username}" target="_blank" rel="noopener noreferrer" class="champ-link">
          <span>Lichess Profile</span> <span style="font-size:0.7rem;">↗</span>
        </a>
      </div>
    `;
  }).join('');

  if (window.innerHeight) {
    const cards = container.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 60);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05 });
    cards.forEach(el => io.observe(el));
  }
}

function renderStaticChampions(container) {
  displayChampions(container, staticChampions);
}
