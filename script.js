const htmlElement = document.documentElement;
const navToggle = document.getElementById('navToggle');
const themeToggle = document.getElementById('themeToggle');
const primaryNav = document.getElementById('primary-nav');

// Navigation toggle for mobile
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  document.body.classList.toggle('nav-open');
});

primaryNav?.addEventListener('click', (e) => {
  const target = e.target;
  if (target instanceof HTMLElement && target.tagName === 'A') {
    if (window.innerWidth <= 760) {
      document.body.classList.remove('nav-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  }
});

// Theme toggle with persistence
const preferred = localStorage.getItem('theme');
if (preferred) htmlElement.setAttribute('data-theme', preferred);

themeToggle?.addEventListener('click', () => {
  const current = htmlElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  htmlElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


