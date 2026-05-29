/* ============================================
   AgriHarvest AI - JavaScript
   ============================================ */

// ============================
// WAVELENGTH WEIGHT BARS
// ============================
function initWWBars() {
  const container = document.getElementById('ww-bars');
  if (!container) return;
  const weights = [0.02,0.05,0.03,0.07,0.04,0.09,0.06,0.05,0.08,0.07,0.06,0.04,0.03,0.05,0.06,0.04,0.03,0.02,0.04,0.03];
  const colors = ['#22c55e','#3b82f6','#ef4444','#f59e0b','#8b5cf6'];
  weights.forEach((w, i) => {
    const bar = document.createElement('div');
    bar.classList.add('ww-bar');
    bar.style.height = (w * 480) + 'px';
    bar.style.background = colors[i % colors.length];
    bar.style.opacity = '0.75';
    container.appendChild(bar);
  });
}
initWWBars();

// ============================
// MAZE VISUALIZATION
// ============================
function initMaze() {
  const canvas = document.getElementById('maze-viz');
  if (!canvas) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 100 60');
  svg.style.cssText = 'width:100%;height:100%;';
  // Draw maze-like pattern
  const cols = 20, rows = 12;
  const cellW = 100/cols, cellH = 60/rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() > 0.35) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg','rect');
        rect.setAttribute('x', c * cellW);
        rect.setAttribute('y', r * cellH);
        rect.setAttribute('width', cellW - 0.5);
        rect.setAttribute('height', cellH - 0.5);
        const v = Math.random();
        const color = v > 0.7 ? '#1e4d8c' : v > 0.4 ? '#0f2d5a' : '#071a38';
        rect.setAttribute('fill', color);
        svg.appendChild(rect);
      }
    }
  }
  // Draw path
  const path = document.createElementNS('http://www.w3.org/2000/svg','polyline');
  path.setAttribute('points','5,55 10,45 15,35 20,40 25,30 30,20 35,25 40,15 45,20 50,10 55,15 60,8 65,12 70,5 75,10 80,8 85,15 90,10 95,5');
  path.setAttribute('fill','none');
  path.setAttribute('stroke','#ef4444');
  path.setAttribute('stroke-width','1.5');
  path.setAttribute('opacity','0.8');
  svg.appendChild(path);
  canvas.appendChild(svg);
}
initMaze();

// ============================
// SCATTER VISUALIZATION
// ============================
function initScatter() {
  const canvas = document.getElementById('scatter-viz');
  if (!canvas) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 100 60');
  svg.style.cssText = 'width:100%;height:100%;';
  for (let i = 0; i < 120; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 60;
    const r = document.createElementNS('http://www.w3.org/2000/svg','rect');
    r.setAttribute('x', x);
    r.setAttribute('y', y);
    r.setAttribute('width', '2');
    r.setAttribute('height', '2');
    const v = Math.random();
    const color = v > 0.7 ? '#3b82f6' : v > 0.4 ? '#1d4ed8' : '#0f172a';
    r.setAttribute('fill', color);
    r.setAttribute('opacity', (0.4 + Math.random() * 0.6).toString());
    svg.appendChild(r);
  }
  canvas.appendChild(svg);
}
initScatter();

// ============================
// NAVBAR SCROLL BEHAVIOR
// ============================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================
// HAMBURGER MOBILE MENU
// ============================
const hamburger = document.getElementById('hamburger');
const body = document.body;
hamburger.addEventListener('click', () => {
  navbar.classList.toggle('mobile-open');
  // toggle hamburger animation
  const spans = hamburger.querySelectorAll('span');
  if (navbar.classList.contains('mobile-open')) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('mobile-open');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ============================
// PARTICLE SYSTEM
// ============================
function createParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const x = Math.random() * 100;
    const duration = Math.random() * 15 + 8;
    const delay = Math.random() * 10;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${x}%;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    container.appendChild(p);
  }
}
createParticles();

// ============================
// PHASE TABS
// ============================
const phaseTabs = document.querySelectorAll('.phase-tab');
const phaseContents = document.querySelectorAll('.phase-content');

phaseTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const targetId = tab.dataset.tab;
    phaseTabs.forEach(t => t.classList.remove('active'));
    phaseContents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const target = document.getElementById(targetId);
    if (target) target.classList.add('active');
  });
});

// ============================
// PATHFINDING DEMO (Phase 3)
// ============================
function initPathfinding() {
  const grid = document.getElementById('path-grid');
  if (!grid) return;

  const ROWS = 6, COLS = 8;
  const cells = [];
  // Create cells
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.classList.add('path-cell');
      cell.dataset.r = r;
      cell.dataset.c = c;
      grid.appendChild(cell);
      cells.push(cell);
    }
  }

  // Random fruit positions
  const fruitPositions = [
    [0,2],[0,5],[1,7],[2,1],[2,4],[3,6],[4,0],[4,3],[5,2],[5,5]
  ];
  fruitPositions.forEach(([r,c]) => {
    const cell = grid.querySelector(`[data-r="${r}"][data-c="${c}"]`);
    if (cell) { cell.classList.add('fruit'); cell.textContent = '🍓'; }
  });

  // Animate robot moving
  let robotPos = [5, 0];
  let fruitQueue = [...fruitPositions];
  let currentTarget = null;
  let trail = [];
  let robotCell = null;

  function getCell(r, c) {
    return grid.querySelector(`[data-r="${r}"][data-c="${c}"]`);
  }

  function clearTrail() {
    trail.forEach(([tr, tc]) => {
      const c = getCell(tr, tc);
      if (c && !c.classList.contains('fruit')) {
        c.classList.remove('trail');
      }
    });
    trail = [];
  }

  function moveRobot() {
    if (fruitQueue.length === 0) {
      fruitQueue = [...fruitPositions];
      fruitPositions.forEach(([r, c]) => {
        const cell = getCell(r, c);
        if (cell) { cell.classList.add('fruit'); cell.textContent = '🍓'; }
      });
    }

    if (!currentTarget) {
      currentTarget = fruitQueue.shift();
    }

    const [tr, tc] = currentTarget;
    const [rr, rc] = robotPos;

    // Remove previous robot
    if (robotCell) { robotCell.classList.remove('robot'); robotCell.textContent = ''; }

    // Move toward target
    let nr = rr, nc = rc;
    if (rr !== tr) { nr = rr + (tr > rr ? 1 : -1); }
    else if (rc !== tc) { nc = rc + (tc > rc ? 1 : -1); }

    trail.push([rr, rc]);
    const prevCell = getCell(rr, rc);
    if (prevCell && !prevCell.classList.contains('fruit')) prevCell.classList.add('trail');

    robotPos = [nr, nc];
    robotCell = getCell(nr, nc);
    if (robotCell) { robotCell.classList.add('robot'); robotCell.textContent = '🤖'; }

    if (nr === tr && nc === tc) {
      // Reached target
      if (robotCell) { robotCell.classList.remove('fruit'); robotCell.textContent = '🤖'; }
      setTimeout(() => {
        clearTrail();
        currentTarget = null;
      }, 500);
    }
  }

  setInterval(moveRobot, 500);
}
initPathfinding();

// ============================
// SCROLL REVEAL
// ============================
function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.problem-card, .segment-card, .rev-card, .team-card, .sdg-card, .tl-item, .impact-pillar, .gtm-step'
  );
  elements.forEach(el => el.classList.add('scroll-reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
}
initScrollReveal();

// ============================
// COUNTER ANIMATION
// ============================
function animateCounter(el, target, prefix, suffix, duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const decimals = (target.toString().split('.')[1] || '').length;
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = prefix + start.toFixed(decimals) + suffix;
  }, 16);
}

function initCounters() {
  const numberItems = document.querySelectorAll('.in-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const target = parseFloat(item.dataset.target);
        const prefix = item.dataset.prefix || '';
        const suffix = item.dataset.suffix || '';
        const valEl = item.querySelector('.in-val');
        if (valEl && !item.dataset.animated) {
          item.dataset.animated = 'true';
          animateCounter(valEl, target, prefix, suffix);
        }
        observer.unobserve(item);
      }
    });
  }, { threshold: 0.3 });

  numberItems.forEach(item => observer.observe(item));
}
initCounters();

// ============================
// COST BAR ANIMATION
// ============================
function initCostBars() {
  const bars = document.querySelectorAll('.cb-bar');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 100);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => observer.observe(b));
}
initCostBars();

// ============================
// ACTIVE NAV LINK ON SCROLL
// ============================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollPos = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + section.id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ============================
// FORM SUBMIT
// ============================
function submitForm() {
  const name = document.getElementById('cf-name').value.trim();
  const email = document.getElementById('cf-email').value.trim();
  const message = document.getElementById('cf-message').value.trim();

  if (!name || !email) {
    showToast('⚠️ Vui lòng nhập tên và email!', false);
    return;
  }

  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    showToast('⚠️ Email không hợp lệ!', false);
    return;
  }

  // Simulate submission
  const btn = document.getElementById('cf-submit-btn');
  btn.disabled = true;
  btn.innerHTML = '<span>Đang gửi...</span>';

  setTimeout(() => {
    // Reset form
    document.getElementById('cf-name').value = '';
    document.getElementById('cf-email').value = '';
    document.getElementById('cf-role').value = '';
    document.getElementById('cf-org').value = '';
    document.getElementById('cf-message').value = '';

    btn.disabled = false;
    btn.innerHTML = `<span>Gửi Liên Hệ</span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/></svg>`;

    showToast('✅ Gửi thành công! Chúng tôi sẽ liên hệ sớm.', true);
  }, 1200);
}

function showToast(msg, success) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.style.background = success
    ? 'rgba(22, 163, 74, 0.95)'
    : 'rgba(239, 68, 68, 0.95)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ============================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================
// DETECTION DEMO ANIMATION
// ============================
function initDetectionDemo() {
  const fruits = document.querySelectorAll('.det-fruit');
  if (!fruits.length) return;

  setInterval(() => {
    fruits.forEach(fruit => {
      const r = Math.random();
      fruit.classList.remove('ripe', 'unripe', 'disease');
      const tag = fruit.querySelector('.det-tag');
      if (r < 0.5) {
        fruit.classList.add('ripe');
        if (tag) tag.textContent = 'Chín - Thu hoạch';
      } else if (r < 0.8) {
        fruit.classList.add('unripe');
        if (tag) tag.textContent = 'Chưa chín';
      } else {
        fruit.classList.add('disease');
        if (tag) tag.textContent = 'Sâu bệnh';
      }
    });
  }, 2500);
}
initDetectionDemo();

// ============================
// HERO IMAGE PARALLAX
// ============================
window.addEventListener('scroll', () => {
  const heroImg = document.getElementById('hero-robot-img');
  if (heroImg && window.scrollY < 800) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.05}px)`;
  }
});

// ============================
// ACTIVE NAV LINK STYLE
// ============================
const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--color-text) !important; background: var(--color-surface-2) !important; }`;
document.head.appendChild(style);

// ============================
// PAGE LOAD ANIMATION
// ============================
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  // Stagger hero elements
  const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-stats, .hero-cta-group');
  heroElements.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200 + i * 120);
  });
});

// ============================
// SYSTEM ARCHITECTURE TABS (Phase 1)
// ============================
function initSystemTabs() {
  const menuBtns = document.querySelectorAll('.rd-menu-btn');
  const contents = document.querySelectorAll('.rd-sys-content');
  if (!menuBtns.length) return;

  menuBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const sysId = btn.dataset.system;
      menuBtns.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById('sys-' + sysId);
      if (target) target.classList.add('active');
    });
  });
}
initSystemTabs();
