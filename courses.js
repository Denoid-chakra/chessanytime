/* courses.js — CAT ChessAnytime */
'use strict';

const coursesData = [
  {
    id: 1, title: "The Italian Game Masterclass", author: "GM Aakash",
    category: "openings", level: "beginner", rating: 4.9, lessons: 42,
    students: 18400, icon: "♟", color: "beginner",
    image: "images/felix-mittermeier-nAjil1z3eLk-unsplash.jpg"
  },
  {
    id: 2, title: "Rook Endgames: Complete Guide", author: "GM Shubham",
    category: "endgames", level: "intermediate", rating: 4.8, lessons: 67,
    students: 24100, icon: "♜", color: "intermediate", popular: true,
    image: "images/florian-cordier-zOTpWmLyxdU-unsplash.jpg"
  },
  {
    id: 3, title: "Positional Chess Mastery", author: "GM Lena Petrov",
    category: "strategy", level: "advanced", rating: 5.0, lessons: 89,
    students: 12700, icon: "♛", color: "advanced",
    image: "images/konstantinos-papadopoulos-IMOg9ErOOsU-unsplash.jpg"
  },
  {
    id: 4, title: "Tactics: Pattern Recognition", author: "IM Priya Sharma",
    category: "tactics", level: "beginner", rating: 4.7, lessons: 120,
    students: 31000, icon: "♞", color: "beginner", popular: true,
    image: "images/mitchell-johnson-CZRNxAIYLzI-unsplash.jpg"
  },
  {
    id: 5, title: "Sicilian Defense: Najdorf", author: "GM Aakash",
    category: "openings", level: "advanced", rating: 4.9, lessons: 58,
    students: 9800, icon: "♟", color: "advanced",
    image: "images/randy-fath-G1yhU1Ej-9A-unsplash.jpg"
  },
  {
    id: 6, title: "King & Pawn Endgames", author: "FM Shubham",
    category: "endgames", level: "beginner", rating: 4.6, lessons: 35,
    students: 22300, icon: "♔", color: "beginner",
    image: "images/jani-kaasinen-7VGzV09YnvA-unsplash.jpg"
  },
  {
    id: 7, title: "Queen's Gambit Declined", author: "GM Irina Volkov",
    category: "openings", level: "intermediate", rating: 4.8, lessons: 74,
    students: 16500, icon: "♟", color: "intermediate", popular: true,
    image: "images/felix-mittermeier-nAjil1z3eLk-unsplash.jpg"
  },
  {
    id: 8, title: "Attack & Initiative", author: "GM Shubham",
    category: "strategy", level: "advanced", rating: 4.9, lessons: 62,
    students: 11200, icon: "♛", color: "advanced",
    image: "images/jeshoots-com-fzOITuS1DIQ-unsplash.jpg"
  },
  {
    id: 9, title: "Fork, Pin & Skewer Tactics", author: "IM David Garcia",
    category: "tactics", level: "intermediate", rating: 4.7, lessons: 98,
    students: 28800, icon: "♞", color: "intermediate",
    image: "images/konstantinos-papadopoulos-IMOg9ErOOsU-unsplash.jpg"
  }
];

let currentCategory = 'all';
let currentLevel = 'all';
let currentSort = 'popular';
let isGridView = true;

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  applyFiltersAndRender();
});

function initFilters() {
  const tabs = document.querySelectorAll('.ftab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.cat;
      applyFiltersAndRender();
    });
  });

  const levelSel = document.getElementById('level-sel');
  if (levelSel) {
    levelSel.addEventListener('change', (e) => {
      currentLevel = e.target.value;
      applyFiltersAndRender();
    });
  }

  const sortSel = document.getElementById('sort-sel');
  if (sortSel) {
    sortSel.addEventListener('change', (e) => {
      currentSort = e.target.value;
      applyFiltersAndRender();
    });
  }

  const gridBtn = document.getElementById('vgrid');
  const listBtn = document.getElementById('vlist');
  const grid = document.getElementById('courses-grid');

  if (gridBtn && listBtn && grid) {
    gridBtn.addEventListener('click', () => {
      gridBtn.classList.add('active');
      listBtn.classList.remove('active');
      grid.classList.remove('list-view');
      isGridView = true;
      applyFiltersAndRender();
    });

    listBtn.addEventListener('click', () => {
      listBtn.classList.add('active');
      gridBtn.classList.remove('active');
      grid.classList.add('list-view');
      isGridView = false;
      applyFiltersAndRender();
    });
  }

  const filterBar = document.getElementById('filter-bar');
  if (filterBar) {
    window.addEventListener('scroll', () => {
      filterBar.closest('.filter-bar-wrap').classList.toggle('scrolled', window.scrollY > 120);
    }, { passive: true });
  }
}

function applyFiltersAndRender() {
  let filtered = coursesData.filter(c => {
    const matchCat = currentCategory === 'all' || c.category === currentCategory;
    const matchLvl = currentLevel === 'all' || c.level === currentLevel;
    return matchCat && matchLvl;
  });

  if (currentSort === 'popular') {
    filtered.sort((a, b) => b.students - a.students);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'newest') {
    filtered.sort((a, b) => b.id - a.id);
  }

  const grid = document.getElementById('courses-grid');
  const noResults = document.getElementById('no-results');
  const countSpan = document.getElementById('results-count');

  if (!grid) return;

  if (countSpan) {
    countSpan.textContent = `Showing ${filtered.length} course${filtered.length === 1 ? '' : 's'}`;
  }

  if (filtered.length === 0) {
    grid.style.display = 'none';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  grid.style.display = isGridView ? 'grid' : 'block';
  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = filtered.map(c => `
    <div class="course-card reveal">
      <div class="course-img">
        <div class="img-frame" style="height:${isGridView ? '180px' : '200px'};">
          <img src="${c.image}" alt="${c.title}" />
          <div class="img-frame-corner-br"></div>
        </div>
        <span class="course-level ${c.color}">${c.level.charAt(0).toUpperCase() + c.level.slice(1)}</span>
        ${c.popular ? '<span class="course-popular">🔥 Popular</span>' : ''}
      </div>
      <div class="course-body">
        <div class="course-meta">
          <span>${c.icon} ${c.category.toUpperCase()}</span>
          <span>⭐ ${c.rating}</span>
        </div>
        <h3 class="course-title">${c.title}</h3>
        <p class="course-author">by ${c.author}</p>
        <div class="course-footer">
          <span class="course-lessons">${c.lessons} lessons · ${(c.students/1000).toFixed(1)}K students</span>
          <button class="btn btn-cyan" onclick="enrollCourse(${c.id}, '${c.title.replace(/'/g, "\\'")}')">Enroll</button>
        </div>
      </div>
    </div>
  `).join('');

  if (window.innerHeight) {
    const els = grid.querySelectorAll('.reveal');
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

window.enrollCourse = function(id, title) {
  if (window.toast) {
    window.toast(`Enrolled in "${title}"! 🎉`);
  } else {
    alert(`Enrolled in "${title}"!`);
  }
};
