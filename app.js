/* ═══════════════════════════════════════
   STACKLY BANKING SERVICES — app.js
═══════════════════════════════════════ */

// ── STATE ──
let currentRole = { login: 'user', signup: 'user' };
let currentPage = 'home';
let prevPage = null;

// ── SPLASH ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash').classList.add('hide');
    document.getElementById('app').classList.add('ready');
  }, 2200);
});

function reloadSite() {
  document.getElementById('splash').classList.remove('hide');
  document.getElementById('app').classList.remove('ready');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-home').classList.add('active');
  currentPage = 'home';
  window.scrollTo(0, 0);
  updateNavActive('home');
  history.replaceState({ page: 'home' }, '', '#home');
  setTimeout(() => {
    document.getElementById('splash').classList.add('hide');
    document.getElementById('app').classList.add('ready');
  }, 2200);
}

// ── PAGE ROUTING ──
function showPage(name, pushHistory = true) {
  if (name === currentPage) return;
  prevPage = currentPage;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    currentPage = name;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updateNavActive(name);
    if (pushHistory) {
      history.pushState({ page: name }, '', '#' + name);
    }
  }
  closeMobileNav();
}

function show404(pushHistory = true) {
  prevPage = currentPage;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-404').classList.add('active');
  currentPage = '404';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pushHistory) {
    history.pushState({ page: '404' }, '', '#404');
  }
  closeMobileNav();
}

function goBack() {
  if (history.length > 1) {
    history.back();
  } else if (prevPage) {
    showPage(prevPage === '404' ? 'home' : prevPage);
  } else {
    showPage('home');
  }
}

// Browser back / forward
window.addEventListener('popstate', (e) => {
  const state = e.state;
  if (!state) { showPage('home', false); return; }
  const p = state.page;
  if (p === '404') {
    show404(false);
  } else {
    showPage(p, false);
  }
});

// Init history state on first load
history.replaceState({ page: 'home' }, '', '#home');

// ── NAV ACTIVE ──
function setNav(el) {
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
}

function setNavByName(name) {
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.remove('active');
    if (a.dataset.page === name) a.classList.add('active');
  });
}

function updateNavActive(page) {
  document.querySelectorAll('nav a').forEach(a => {
    a.classList.remove('active');
    if (a.dataset.page === page) a.classList.add('active');
  });
}

// ── MOBILE NAV ──
function toggleMobileNav() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  nav.classList.toggle('open');
  btn.classList.toggle('open');
}

function closeMobileNav() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

// Close mobile nav on outside click
document.addEventListener('click', (e) => {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('hamburger');
  if (nav && btn && nav.classList.contains('open') && !nav.contains(e.target) && !btn.contains(e.target)) {
    closeMobileNav();
  }
});

// ── SMOOTH SCROLL TO SECTION ──
function scrollToSection(id) {
  if (currentPage !== 'home') {
    showPage('home');
    setTimeout(() => { scrollToEl(id); }, 350);
  } else {
    scrollToEl(id);
  }
}

function scrollToEl(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

// ── ROLE TOGGLE (login / signup) ──
function setRole(form, role) {
  currentRole[form] = role;
  const userBtn = document.getElementById(form + '-user-btn');
  const adminBtn = document.getElementById(form + '-admin-btn');
  if (userBtn) userBtn.classList.toggle('active', role === 'user');
  if (adminBtn) adminBtn.classList.toggle('active', role === 'admin');
  if (form === 'signup') {
    const adminField = document.getElementById('signup-admin-field');
    if (adminField) adminField.classList.toggle('hidden', role !== 'admin');
  }
}

// ── AUTH ACTIONS ──
function doLogin() {
  if (currentRole.login === 'admin') {
    showPage('admin-dashboard');
  } else {
    showPage('user-dashboard');
  }
}

function doSignup() {
  if (currentRole.signup === 'admin') {
    showPage('admin-dashboard');
  } else {
    showPage('user-dashboard');
  }
}

function doLogout() {
  showPage('home');
}

// ── SCROLL TO TOP BUTTON ──
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  if (btn) btn.classList.toggle('show', window.scrollY > 400);
});