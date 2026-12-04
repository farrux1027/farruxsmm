// Rejimni sahifa chizilishidan oldin qo'yadi (oq "chaqnash" bo'lmasin).
// Saqlangan tanlov bo'lsa o'sha, bo'lmasa qurilma sozlamasi.
(function () {
  let theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
