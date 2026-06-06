/* index.js — CAT ChessAnytime */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initChessboard();
});

/* ===== HERO PARTICLES (Parrot OS inspired) ===== */
function initParticles() {
  const canvas = document.getElementById('hero-particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let width = 0;
  let height = 0;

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
    const count = Math.min(Math.floor((width * height) / 12000), 85);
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
    ctx.clearRect(0, 0, width, height);

    ctx.lineWidth = 0.6;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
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

  window.addEventListener('resize', resize);
  resize();
  animate();
}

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

          // Append directly to body to escape parent coordinate system clips
          document.body.appendChild(piece);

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
            
            // Remove floating element from body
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
