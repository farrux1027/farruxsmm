// ===== Kun / Tun rejimi =====
(function () {
  const root = document.documentElement;
  const btn = document.querySelector('.theme-switch');
  if (!btn) return;

  // theme.js yuklanmagan bo'lsa ham rejim aniqlanadi
  if (!root.getAttribute('data-theme')) {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    const sys = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.setAttribute('data-theme', saved === 'dark' || saved === 'light' ? saved : (sys ? 'dark' : 'light'));
  }

  const isDark = () => root.getAttribute('data-theme') === 'dark';
  const sync = () => btn.setAttribute('aria-checked', String(isDark()));

  btn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  sync();
})();

// ===== Mobil menyu =====
(function () {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Menyuni yopiş' : 'Menyuni oçiş');
  });

  // Havola bosilganda menyu yopiladi
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
})();

// ===== Joriy yil =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
