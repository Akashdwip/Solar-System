/* ============================================================
   SOLAR SYSTEM EXPLORER — MAIN APPLICATION LOGIC
   ============================================================ */

// ---- Planet Data ----
const PLANETS = [
  {
    name: 'Mercury', color: '#b1b1b1', size: 8, orbitRadius: 80, orbitDuration: 8, startAngle: 45,
    description: 'Mercury is the closest planet to the Sun and the smallest. It has extreme temperature variations.',
    facts: { 'Distance': '57.9M km', 'Diameter': '4,879 km', 'Day Length': '59 Earth days', 'Year Length': '88 Earth days', 'Moons': '0', 'Temp': '-180 to 430°C' }
  },
  {
    name: 'Venus', color: '#e6c27a', size: 14, orbitRadius: 120, orbitDuration: 14, startAngle: 120,
    description: 'Venus is the hottest planet with a thick toxic atmosphere and slow rotation.',
    facts: { 'Distance': '108.2M km', 'Diameter': '12,104 km', 'Day Length': '243 Earth days', 'Year Length': '225 Earth days', 'Moons': '0', 'Temp': '~465°C' }
  },
  {
    name: 'Earth', color: '#2a75f3', size: 15, orbitRadius: 170, orbitDuration: 20, startAngle: 200,
    description: 'Earth is the only known planet with life, water, and oxygen.',
    facts: { 'Distance': '149.6M km', 'Diameter': '12,756 km', 'Day Length': '24 hours', 'Year Length': '365.25 days', 'Moons': '1', 'Temp': '-89 to 57°C' }
  },
  {
    name: 'Mars', color: '#c1440e', size: 11, orbitRadius: 225, orbitDuration: 28, startAngle: 310,
    description: 'Mars is the Red Planet with a dusty surface and signs of past water.',
    facts: { 'Distance': '227.9M km', 'Diameter': '6,792 km', 'Day Length': '24.6 hours', 'Year Length': '687 Earth days', 'Moons': '2', 'Temp': '-140 to 20°C' }
  },
  {
    name: 'Jupiter', color: '#d9a066', size: 32, orbitRadius: 310, orbitDuration: 48, startAngle: 60,
    description: 'Jupiter is the largest planet with a massive storm called the Great Red Spot.',
    facts: { 'Distance': '778.5M km', 'Diameter': '142,984 km', 'Day Length': '9.9 hours', 'Year Length': '11.86 years', 'Moons': '95', 'Temp': '~-110°C' }
  },
  {
    name: 'Saturn', color: '#e3c565', size: 27, orbitRadius: 400, orbitDuration: 64, startAngle: 170,
    description: 'Saturn is known for its beautiful rings made of ice and rock.',
    facts: { 'Distance': '1.43B km', 'Diameter': '120,536 km', 'Day Length': '10.7 hours', 'Year Length': '29.46 years', 'Moons': '146', 'Temp': '~-140°C' },
    hasRing: true
  },
  {
    name: 'Uranus', color: '#7fdbff', size: 22, orbitRadius: 490, orbitDuration: 82, startAngle: 250,
    description: 'Uranus rotates on its side and appears blue due to methane.',
    facts: { 'Distance': '2.87B km', 'Diameter': '51,118 km', 'Day Length': '17.2 hours', 'Year Length': '84 years', 'Moons': '28', 'Temp': '~-195°C' }
  },
  {
    name: 'Neptune', color: '#3454d1', size: 21, orbitRadius: 570, orbitDuration: 100, startAngle: 330,
    description: 'Neptune is the farthest planet and has extremely fast winds.',
    facts: { 'Distance': '4.5B km', 'Diameter': '49,528 km', 'Day Length': '16.1 hours', 'Year Length': '164.8 years', 'Moons': '16', 'Temp': '~-200°C' }
  }
];

// ---- Quiz Bank ----
const QUIZ_BANK = [
  { q: 'Which planet is closest to the Sun?', options: ['Venus', 'Mercury', 'Earth', 'Mars'], answer: 1 },
  { q: 'Which planet is the largest in our solar system?', options: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], answer: 2 },
  { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Jupiter', 'Mars', 'Mercury'], answer: 2 },
  { q: 'How many moons does Earth have?', options: ['0', '1', '2', '3'], answer: 1 },
  { q: 'Which planet has the most prominent rings?', options: ['Jupiter', 'Uranus', 'Neptune', 'Saturn'], answer: 3 },
  { q: 'Which planet rotates on its side?', options: ['Uranus', 'Neptune', 'Venus', 'Pluto'], answer: 0 },
  { q: 'Which planet is the hottest?', options: ['Mercury', 'Venus', 'Mars', 'Jupiter'], answer: 1 },
  { q: 'Which planet has the Great Red Spot?', options: ['Mars', 'Saturn', 'Jupiter', 'Neptune'], answer: 2 },
  { q: 'Which planet is farthest from the Sun?', options: ['Uranus', 'Pluto', 'Saturn', 'Neptune'], answer: 3 },
  { q: 'How many planets are in our solar system?', options: ['7', '8', '9', '10'], answer: 1 },
  { q: 'Which planet has the strongest winds?', options: ['Jupiter', 'Neptune', 'Saturn', 'Uranus'], answer: 1 },
  { q: 'Which planet has the shortest day?', options: ['Earth', 'Mars', 'Jupiter', 'Mercury'], answer: 2 },
  { q: 'What is the smallest planet?', options: ['Mars', 'Mercury', 'Venus', 'Pluto'], answer: 1 },
  { q: 'Which planet could float on water?', options: ['Jupiter', 'Uranus', 'Saturn', 'Neptune'], answer: 2 },
  { q: 'Which planet has 95 known moons?', options: ['Saturn', 'Jupiter', 'Uranus', 'Neptune'], answer: 1 },
];

// ---- State ----
let state = {
  paused: false,
  speedMultiplier: 1,
  zoom: 1,
  selectedPlanet: null,
  is3D: false,
  highlightedPlanet: null,
  quizIndex: 0,
  quizScore: 0,
  quizQuestions: [],
  quizAnswered: false,
};

// ---- DOM Cache ----
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  createPlanets();
  initControls();
  initSearch();
  initQuiz();
  initMobileMenu();

  // Loading screen
  setTimeout(() => {
    $('#loading-screen').classList.add('fade-out');
    setTimeout(() => $('#loading-screen').style.display = 'none', 800);
  }, 2200);
});

/* ============================================================
   STARS BACKGROUND
   ============================================================ */
function createStars() {
  const universe = $('#universe');
  const count = 320;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    const sz = Math.random() * 2.5 + 0.5;
    star.style.width = sz + 'px';
    star.style.height = sz + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (Math.random() * 4 + 2) + 's');
    star.style.setProperty('--min-o', (Math.random() * 0.3 + 0.1).toFixed(2));
    star.style.animationDelay = (Math.random() * 5) + 's';
    fragment.appendChild(star);
  }
  universe.appendChild(fragment);
}

/* ============================================================
   CREATE PLANETS (2D)
   ============================================================ */
function createPlanets() {
  const container = $('#solar-container');

  PLANETS.forEach((p, i) => {
    // Orbit ring
    const ring = document.createElement('div');
    ring.classList.add('orbit-ring');
    ring.id = `orbit-${p.name.toLowerCase()}`;
    const d = p.orbitRadius * 2;
    ring.style.width = d + 'px';
    ring.style.height = d + 'px';
    ring.style.marginLeft = (-p.orbitRadius) + 'px';
    ring.style.marginTop = (-p.orbitRadius) + 'px';
    container.appendChild(ring);

    // Orbit wrapper (rotating element)
    const orbitEl = document.createElement('div');
    orbitEl.classList.add('planet-orbit');
    orbitEl.style.width = d + 'px';
    orbitEl.style.height = d + 'px';
    // Remove margin shifts; translate(-50%,-50%) in style handled by transformation
    orbitEl.style.animationDuration = p.orbitDuration + 's';
    orbitEl.style.transform = `translate(-50%,-50%) rotate(${p.startAngle}deg)`;
    orbitEl.style.setProperty('--dur', p.orbitDuration + 's');

    // Planet sphere
    const planet = document.createElement('div');
    planet.classList.add('planet');
    planet.setAttribute('data-name', p.name);
    planet.id = `planet-${p.name.toLowerCase()}`;
    planet.style.width = p.size + 'px';
    planet.style.height = p.size + 'px';
    planet.style.top = '0';
    planet.style.left = '50%';
    planet.style.transform = 'translate(-50%, -50%)';
    planet.style.animationDuration = p.orbitDuration + 's';

    // Gradient for depth
    const lighterColor = lightenColor(p.color, 40);
    planet.style.background = `radial-gradient(circle at 35% 30%, ${lighterColor}, ${p.color} 60%, ${darkenColor(p.color, 30)} 100%)`;
    planet.style.boxShadow = `0 0 ${p.size / 2}px ${p.color}44, inset -${p.size / 4}px -${p.size / 4}px ${p.size / 2}px rgba(0,0,0,0.4)`;

    // Planet label (separate element to stay readable)
    const label = document.createElement('span');
    label.classList.add('planet-label');
    label.textContent = p.name;
    planet.appendChild(label);

    // Saturn ring
    if (p.hasRing) {
      const sRing = document.createElement('div');
      sRing.classList.add('saturn-ring');
      planet.appendChild(sRing);
    }

    // Events
    planet.addEventListener('mouseenter', (e) => showTooltip(e, p));
    planet.addEventListener('mousemove', (e) => moveTooltip(e));
    planet.addEventListener('mouseleave', hideTooltip);
    planet.addEventListener('click', (e) => { e.stopPropagation(); onPlanetClick(p, planet); });
    planet.addEventListener('touchstart', (e) => { e.preventDefault(); onPlanetClick(p, planet); }, { passive: false });

    orbitEl.appendChild(planet);
    container.appendChild(orbitEl);
  });

  // Click on background to deselect
  $('#universe').addEventListener('click', () => {
    closeInfoCard();
    deselectPlanet();
  });
}

/* ============================================================
   TOOLTIP
   ============================================================ */
function showTooltip(e, planet) {
  const tip = $('#hover-tooltip');
  $('#tooltip-name').textContent = planet.name;
  $('#tooltip-desc').textContent = planet.description;
  tip.classList.remove('hidden');
  moveTooltip(e);
}
function moveTooltip(e) {
  const tip = $('#hover-tooltip');
  tip.style.left = (e.clientX + 16) + 'px';
  tip.style.top = (e.clientY - 10) + 'px';
}
function hideTooltip() {
  $('#hover-tooltip').classList.add('hidden');
}

/* ============================================================
   INFO CARD (click)
   ============================================================ */
function onPlanetClick(planetData, planetEl) {
  hideTooltip();
  playClickSound();
  state.selectedPlanet = planetData;

  if (!state.is3D) {
    // Highlight 2D planet
    $$('.planet').forEach(p => p.classList.remove('active'));
    if (planetEl) planetEl.classList.add('active');

    // Highlight orbit
    $$('.orbit-ring').forEach(r => r.classList.remove('highlight'));
    const orbit = $(`#orbit-${planetData.name.toLowerCase()}`);
    if (orbit) orbit.classList.add('highlight');

    // Position and show info card
    const card = $('#info-card');
    $('#info-card-title').textContent = planetData.name;
    $('#info-card-desc').textContent = planetData.description;
    card.classList.remove('hidden');

    if (planetEl) {
      const rect = planetEl.getBoundingClientRect();
      let cardLeft = rect.right + 16;
      let cardTop = rect.top - 20;

      if (cardLeft + 320 > window.innerWidth) cardLeft = rect.left - 320;
      if (cardTop + 200 > window.innerHeight) cardTop = window.innerHeight - 220;
      if (cardTop < 60) cardTop = 60;

      card.style.left = Math.max(8, cardLeft) + 'px';
      card.style.top = Math.max(8, cardTop) + 'px';
    }
  } else {
    // In 3D mode, we don't show the floating info card (the sidebar is enough)
    // or we can show it in a fixed corner if wanted. 
    // For now, let's just make sure the 2D state is clean.
    closeInfoCard();
  }
}

function closeInfoCard() {
  $('#info-card').classList.add('hidden');
}

function deselectPlanet() {
  $$('.planet').forEach(p => p.classList.remove('active'));
  $$('.orbit-ring').forEach(r => r.classList.remove('highlight'));
  state.selectedPlanet = null;
}

/* ============================================================
   SIDEBAR
   ============================================================ */
function openSidebar(planetData) {
  state.viewingPlanet = planetData; // Track which planet is in sidebar
  const sidebar = $('#sidebar');
  const icon = $('#sidebar-icon');
  icon.style.background = `radial-gradient(circle at 35% 30%, ${lightenColor(planetData.color, 40)}, ${planetData.color} 60%, ${darkenColor(planetData.color, 30)} 100%)`;
  icon.style.boxShadow = `0 0 40px ${planetData.color}44`;
  $('#sidebar-title').textContent = planetData.name;
  $('#sidebar-desc').textContent = planetData.description;

  // Stats
  const statsEl = $('#sidebar-stats');
  statsEl.innerHTML = '';
  Object.entries(planetData.facts).forEach(([label, value]) => {
    const card = document.createElement('div');
    card.classList.add('stat-card');
    card.innerHTML = `<div class="stat-label">${label}</div><div class="stat-value">${value}</div>`;
    statsEl.appendChild(card);
  });

  sidebar.classList.add('open');
  closeInfoCard();
}

$('#sidebar-close').addEventListener('click', () => {
  $('#sidebar').classList.remove('open');
});

$('#info-card-close').addEventListener('click', closeInfoCard);
$('#info-card-more').addEventListener('click', () => {
  if (state.selectedPlanet) openSidebar(state.selectedPlanet);
});

$('#sidebar-highlight-btn').addEventListener('click', () => {
  const planet = state.viewingPlanet || state.selectedPlanet;
  if (!planet) return;
  const name = planet.name.toLowerCase();
  const el = $(`#planet-${name}`);

  // Toggle highlight
  if (state.highlightedPlanet === name) {
    el.classList.remove('highlight-glow');
    state.highlightedPlanet = null;
  } else {
    // Remove previous highlight
    if (state.highlightedPlanet) {
      $(`#planet-${state.highlightedPlanet}`)?.classList.remove('highlight-glow');
    }
    el.classList.add('highlight-glow');
    // Ensure animation duration is correct for double animation
    el.style.animationDuration = `${planet.orbitDuration}s, 1.5s`;
    state.highlightedPlanet = name;
  }
});

/* ============================================================
   CONTROLS (Speed, Play/Pause, Zoom)
   ============================================================ */
function initControls() {
  // Play Pause
  $('#play-pause-btn').addEventListener('click', togglePause);

  // Speed slider
  $('#speed-slider').addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    state.speedMultiplier = val / 100;
    $('#speed-value').textContent = state.speedMultiplier.toFixed(1) + '×';
    applySpeed();
  });

  // Zoom
  $('#zoom-in-btn').addEventListener('click', () => setZoom(state.zoom + 0.15));
  $('#zoom-out-btn').addEventListener('click', () => setZoom(state.zoom - 0.15));
  $('#zoom-reset-btn').addEventListener('click', () => setZoom(1));

  // Mouse wheel zoom
  $('#universe').addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.08 : 0.08;
    setZoom(state.zoom + delta);
  }, { passive: false });
}

function togglePause() {
  state.paused = !state.paused;
  $('#pp-icon').textContent = state.paused ? '▶' : '⏸';
  $$('.planet-orbit, .planet').forEach(el => {
    el.style.animationPlayState = state.paused ? 'paused' : 'running';
  });
}

function applySpeed() {
  PLANETS.forEach(p => {
    const name = p.name.toLowerCase();
    const orbitEl = $(`#planet-${name}`).parentElement;
    const planetEl = $(`#planet-${name}`);
    const dur = state.speedMultiplier > 0 ? p.orbitDuration / state.speedMultiplier : 99999;
    
    orbitEl.style.animationDuration = dur + 's';
    
    // Check if it's highlighted to set both durations
    if (state.highlightedPlanet === name) {
      planetEl.style.animationDuration = `${dur}s, 1.5s`;
    } else {
      planetEl.style.animationDuration = dur + 's';
    }
  });
}

function setZoom(z) {
  state.zoom = Math.max(0.3, Math.min(3, z));
  $('#solar-container').style.transform = `scale(${state.zoom})`;
}

/* ============================================================
   SEARCH
   ============================================================ */
function initSearch() {
  const toggle = $('#search-toggle-btn');
  const input = $('#search-input');
  const results = $('#search-results');

  toggle.addEventListener('click', () => {
    input.classList.toggle('open');
    if (input.classList.contains('open')) {
      input.focus();
    } else {
      input.value = '';
      results.classList.remove('show');
    }
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove('show'); return; }
    const matches = PLANETS.filter(p => p.name.toLowerCase().includes(q));
    results.innerHTML = '';
    if (matches.length === 0) {
      results.classList.remove('show');
      return;
    }
    matches.forEach(p => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="sr-dot" style="background:${p.color}"></span><span class="sr-name">${p.name}</span>`;
      li.addEventListener('click', () => {
        selectPlanetByName(p.name);
        input.value = '';
        input.classList.remove('open');
        results.classList.remove('show');
      });
      results.appendChild(li);
    });
    results.classList.add('show');
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-wrapper')) {
      results.classList.remove('show');
    }
  });
}

function selectPlanetByName(name) {
  const p = PLANETS.find(pl => pl.name === name);
  if (!p) return;
  const el = $(`#planet-${name.toLowerCase()}`);
  onPlanetClick(p, el);
  openSidebar(p);
}

/* ============================================================
   QUIZ
   ============================================================ */
function initQuiz() {
  $('#quiz-btn').addEventListener('click', openQuiz);
  $('#quiz-close').addEventListener('click', closeQuiz);
  $('#quiz-next').addEventListener('click', nextQuestion);
  $('#quiz-restart').addEventListener('click', restartQuiz);
}

function openQuiz() {
  state.quizIndex = 0;
  state.quizScore = 0;
  state.quizAnswered = false;
  // Shuffle and pick 10
  state.quizQuestions = shuffleArray([...QUIZ_BANK]).slice(0, 10);
  $('#quiz-body').style.display = '';
  $('#quiz-footer').style.display = '';
  $('#quiz-result').classList.add('quiz-hidden');
  $('#quiz-modal').classList.remove('hidden');
  renderQuestion();
}

function closeQuiz() {
  $('#quiz-modal').classList.add('hidden');
}

function renderQuestion() {
  const q = state.quizQuestions[state.quizIndex];
  $('#quiz-question').textContent = q.q;
  const optionsEl = $('#quiz-options');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.classList.add('quiz-option');
    btn.textContent = opt;
    btn.addEventListener('click', () => answerQuestion(i, btn));
    optionsEl.appendChild(btn);
  });
  $('#quiz-progress').textContent = `${state.quizIndex + 1} / ${state.quizQuestions.length}`;
  $('#quiz-next').disabled = true;
  state.quizAnswered = false;
}

function answerQuestion(index, btn) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;
  const q = state.quizQuestions[state.quizIndex];
  const allBtns = $$('.quiz-option');

  if (index === q.answer) {
    btn.classList.add('correct');
    state.quizScore++;
  } else {
    btn.classList.add('wrong');
    allBtns[q.answer].classList.add('correct');
  }
  $('#quiz-next').disabled = false;
}

function nextQuestion() {
  state.quizIndex++;
  if (state.quizIndex >= state.quizQuestions.length) {
    showQuizResults();
    return;
  }
  renderQuestion();
}

function showQuizResults() {
  $('#quiz-body').style.display = 'none';
  $('#quiz-footer').style.display = 'none';
  $('#quiz-result').classList.remove('quiz-hidden');

  const total = state.quizQuestions.length;
  const score = state.quizScore;
  const pct = score / total;

  $('#score-text').textContent = `${score}/${total}`;
  const circ = 2 * Math.PI * 52; // ~326.73
  const offset = circ * (1 - pct);
  setTimeout(() => {
    $('#score-ring').style.strokeDashoffset = offset;
  }, 100);

  let msg = '';
  if (pct === 1) msg = '🌟 Perfect! You\'re a true astronomer!';
  else if (pct >= 0.7) msg = '🚀 Great job! You know your planets!';
  else if (pct >= 0.4) msg = '🌙 Not bad! Keep exploring!';
  else msg = '💫 Keep learning about our solar system!';
  $('#quiz-message').textContent = msg;
}

function restartQuiz() {
  // Reset ring
  $('#score-ring').style.strokeDashoffset = 326.73;
  setTimeout(openQuiz, 100);
}



/* ============================================================
   MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  $('#mobile-menu-btn').addEventListener('click', () => {
    $('#mobile-menu').classList.remove('hidden');
  });
  $('#mobile-close-btn').addEventListener('click', () => {
    $('#mobile-menu').classList.add('hidden');
  });
  $$('.mobile-nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.action;
      $('#mobile-menu').classList.add('hidden');
      if (action === 'search') {
        $('#search-input').classList.add('open');
        setTimeout(() => $('#search-input').focus(), 300);
      } else if (action === 'quiz') {
        openQuiz();
      } else if (action === '3d') {
        toggle3DMode();
      }
    });
  });
}

/* ============================================================
   3D MODE (Three.js)
   ============================================================ */
let threeScene, threeCamera, threeRenderer, threeControls;
let threePlanets = [];
let threeAnim;
let threeInitialized = false;
let threeSunFlares = [];

$('#toggle-3d-btn').addEventListener('click', toggle3DMode);

function toggle3DMode() {
  state.is3D = !state.is3D;
  if (state.is3D) {
    $('#solar-system-2d').classList.add('hidden');
    $('#solar-system-3d').classList.remove('hidden');
    $('#control-panel').classList.add('in-3d');
    $('#toggle-3d-btn').textContent = '🌐 2D Mode';
    if (!threeInitialized) init3D();
    animate3D();
  } else {
    $('#solar-system-2d').classList.remove('hidden');
    $('#solar-system-3d').classList.add('hidden');
    $('#control-panel').classList.remove('in-3d');
    $('#toggle-3d-btn').textContent = '🌐 3D Mode';
    if (threeAnim) cancelAnimationFrame(threeAnim);
  }
}

function init3D() {
  threeInitialized = true;
  const canvas = $('#three-canvas');

  threeScene = new THREE.Scene();
  threeScene.background = new THREE.Color(0x030310);

  threeCamera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 5000);
  threeCamera.position.set(0, 180, 420);

  threeRenderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  threeRenderer.setSize(window.innerWidth, window.innerHeight);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  threeControls = new THREE.OrbitControls(threeCamera, threeRenderer.domElement);
  threeControls.enableDamping = true;
  threeControls.dampingFactor = 0.08;
  threeControls.minDistance = 50;
  threeControls.maxDistance = 1500;

  // Lights
  const pointLight = new THREE.PointLight(0xffd56b, 2.5, 1200);
  pointLight.position.set(0, 0, 0);
  threeScene.add(pointLight);

  const ambientLight = new THREE.AmbientLight(0x222244, 0.4);
  threeScene.add(ambientLight);

  // Sun
  const sunGeo = new THREE.SphereGeometry(18, 64, 64);
  const sunMat = new THREE.MeshBasicMaterial({ color: 0xffd56b });
  const sunMesh = new THREE.Mesh(sunGeo, sunMat);
  threeScene.add(sunMesh);

  // Sun glow sprite
  const spriteMat = new THREE.SpriteMaterial({
    map: createGlowTexture(),
    blending: THREE.AdditiveBlending,
    transparent: true,
    opacity: 0.6,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(90, 90, 1);
  threeScene.add(sprite);

  // Add "CSS Style" 3D Flares (Blobby and Rotating)
  threeSunFlares = [];
  const flareSpeeds = [0.005, -0.003, 0.004];
  const flareSizes = [130, 150, 120];
  const flareColors = [0xffd56b, 0xff8c00, 0xffaa00];

  for (let i = 0; i < 3; i++) {
    const flareMat = new THREE.SpriteMaterial({
      map: createFlareTexture(),
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.35,
      color: flareColors[i],
      rotation: Math.random() * Math.PI
    });
    const flare = new THREE.Sprite(flareMat);
    flare.scale.set(flareSizes[i], flareSizes[i], 1);
    threeScene.add(flare);
    threeSunFlares.push({
      sprite: flare,
      rotSpeed: flareSpeeds[i],
      baseSize: flareSizes[i]
    });
  }

  // Stars
  const starsGeo = new THREE.BufferGeometry();
  const starsPositions = [];
  for (let i = 0; i < 6000; i++) {
    starsPositions.push((Math.random() - 0.5) * 4000);
    starsPositions.push((Math.random() - 0.5) * 4000);
    starsPositions.push((Math.random() - 0.5) * 4000);
  }
  starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starsPositions, 3));
  const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, sizeAttenuation: true });
  const starField = new THREE.Points(starsGeo, starsMat);
  threeScene.add(starField);

  // Planets
  PLANETS.forEach(p => {
    const radius3D = p.size * 0.5;
    const orbit3D = p.orbitRadius * 0.55;
    const speed3D = (2 * Math.PI) / (p.orbitDuration * 4);

    // Orbit line
    const orbitCurve = new THREE.EllipseCurve(0, 0, orbit3D, orbit3D, 0, 2 * Math.PI, false, 0);
    const points = orbitCurve.getPoints(128);
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(points.map(pt => new THREE.Vector3(pt.x, 0, pt.y)));
    const orbitLine = new THREE.Line(orbitGeo, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 }));
    threeScene.add(orbitLine);

    // Planet mesh
    const geo = new THREE.SphereGeometry(radius3D, 48, 48);
    const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(p.color), roughness: 0.7, metalness: 0.1 });
    const mesh = new THREE.Mesh(geo, mat);
    threeScene.add(mesh);

    // Saturn ring
    if (p.hasRing) {
      const ringGeo = new THREE.RingGeometry(radius3D * 1.4, radius3D * 2.2, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xe3c565, side: THREE.DoubleSide, transparent: true, opacity: 0.5 });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.5;
      mesh.add(ringMesh);
    }

    threePlanets.push({ mesh, orbit: orbit3D, speed: speed3D, angle: (p.startAngle * Math.PI) / 180, data: p });
  });

  // Raycaster for hover
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const tooltip = $('#threejs-tooltip');

  canvas.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, threeCamera);
    const meshes = threePlanets.map(p => p.mesh);
    const intersects = raycaster.intersectObjects(meshes);
    if (intersects.length > 0) {
      const hit = threePlanets.find(p => p.mesh === intersects[0].object);
      if (hit) {
        tooltip.textContent = hit.data.name;
        tooltip.classList.remove('hidden');
        tooltip.style.left = (e.clientX + 14) + 'px';
        tooltip.style.top = (e.clientY - 6) + 'px';
      }
    } else {
      tooltip.classList.add('hidden');
    }
  });

  canvas.addEventListener('click', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, threeCamera);
    const meshes = threePlanets.map(p => p.mesh);
    const intersects = raycaster.intersectObjects(meshes);
    if (intersects.length > 0) {
      const hit = threePlanets.find(p => p.mesh === intersects[0].object);
      if (hit) openSidebar(hit.data);
    }
  });

  window.addEventListener('resize', () => {
    if (!state.is3D) return;
    threeCamera.aspect = window.innerWidth / window.innerHeight;
    threeCamera.updateProjectionMatrix();
    threeRenderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function animate3D() {
  threeAnim = requestAnimationFrame(animate3D);
  const speed = state.paused ? 0 : state.speedMultiplier;
  threePlanets.forEach(p => {
    p.angle += p.speed * 0.016 * speed;
    p.mesh.position.x = Math.cos(p.angle) * p.orbit;
    p.mesh.position.z = Math.sin(p.angle) * p.orbit;
    p.mesh.rotation.y += 0.01 * speed;
  });

  // Animate Sun Fire (Flarie style)
  threeSunFlares.forEach(f => {
    f.sprite.material.rotation += f.rotSpeed * (speed || 1);
    const pulse = Math.sin(Date.now() * 0.002) * 0.05;
    f.sprite.scale.set(f.baseSize * (1 + pulse), f.baseSize * (1 + pulse), 1);
  });

  threeControls.update();
  threeRenderer.render(threeScene, threeCamera);
}

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 213, 107, 1)');
  gradient.addColorStop(0.2, 'rgba(255, 140, 0, 0.6)');
  gradient.addColorStop(0.5, 'rgba(255, 100, 0, 0.15)');
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function createFlareTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  ctx.translate(size/2, size/2);
  ctx.beginPath();
  const points = 8;
  for(let i=0; i<points; i++) {
    const angle = (i / points) * Math.PI * 2;
    // Irregular points to create the "wobble"
    const r = size * 0.35 * (0.85 + Math.random() * 0.3);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if(i===0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
  
  const grad = ctx.createRadialGradient(0,0,0, 0,0,size*0.45);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
  grad.addColorStop(0.4, 'rgba(255, 213, 107, 0.3)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  
  ctx.fillStyle = grad;
  ctx.filter = 'blur(25px)';
  ctx.fill();
  
  return new THREE.CanvasTexture(canvas);
}

/* ============================================================
   SOUND
   ============================================================ */
function playClickSound() {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 0.15);
  } catch (e) { /* silent fail */ }
}

/* ============================================================
   UTILITIES
   ============================================================ */
function lightenColor(hex, amount) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.min(255, r + amount);
  g = Math.min(255, g + amount);
  b = Math.min(255, b + amount);
  return `rgb(${r},${g},${b})`;
}

function darkenColor(hex, amount) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.max(0, r - amount);
  g = Math.max(0, g - amount);
  b = Math.max(0, b - amount);
  return `rgb(${r},${g},${b})`;
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
