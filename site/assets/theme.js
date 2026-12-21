/* Applies the saved theme before first paint (no flash). Stored only in this browser. */
(() => {
  try {
    const t = localStorage.getItem('d-theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) { /* storage blocked: follow the system */ }
})();
