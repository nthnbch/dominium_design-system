/* Demo app: reads ?platform=&theme=&screen=&scale= (set by the preview page). */
(() => {
  const q = new URLSearchParams(location.search);
  const root = document.documentElement;
  const pick = (v, ok, d) => (ok.includes(v) ? v : d);
  root.dataset.platform = pick(q.get('platform'), ['desktop', 'ios', 'android'], 'desktop');
  const theme = q.get('theme');
  if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  const scale = Number(q.get('scale'));
  if (scale >= 1 && scale <= 2) root.style.fontSize = `${scale * 100}%`;
  const TITLES = { home: 'Kalendium', form: 'Nouvel événement', settings: 'Réglages', empty: 'Recherche', dialog: 'Réglages' };

  document.addEventListener('DOMContentLoaded', () => {
    const title = document.querySelector('[data-title]');
    const show = (name) => {
      const screen = name === 'dialog' ? 'settings' : name;
      root.dataset.screen = screen;
      document.querySelectorAll('[data-screen]').forEach((s) => { s.hidden = s.dataset.screen !== screen; });
      title.textContent = TITLES[name] || 'Kalendium';
      title.classList.toggle('d-brand', screen === 'home' || screen === 'settings');
      document.querySelectorAll('[data-go]').forEach((a) => {
        if (a.tagName === 'A') a.toggleAttribute('aria-current', a.dataset.go === screen) || a.removeAttribute('aria-current');
        if (a.tagName === 'A' && a.dataset.go === screen) a.setAttribute('aria-current', 'page');
      });
      document.querySelector('.app-content').scrollTop = 0;
      if (name === 'dialog') setTimeout(() => document.getElementById('dlg').showModal(), 233);
    };
    document.querySelectorAll('[data-go]').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      const wasForm = root.dataset.screen === 'form' && el.textContent.trim() === 'Enregistrer';
      show(el.dataset.go);
      if (wasForm) { const s = document.querySelector('[data-snack]'); s.hidden = false; setTimeout(() => { s.hidden = true; }, 4181); }
    }));
    document.querySelector('[data-close-snack]').addEventListener('click', () => { document.querySelector('[data-snack]').hidden = true; });
    document.querySelectorAll('[data-open-dialog]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.openDialog).showModal()));
    document.querySelectorAll('dialog [data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
    document.querySelectorAll('.d-chip[aria-pressed]').forEach((c) => c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))));
    document.querySelectorAll('.d-fab').forEach((f) => f.addEventListener('click', () => f.setAttribute('aria-pressed', String(f.getAttribute('aria-pressed') !== 'true'))));

    // Update check states: Idle -> Checking -> Available -> Downloading -> Ready
    const check = document.querySelector('[data-check]');
    const status = document.querySelector('[data-check-status]');
    const bar = document.querySelector('[data-check-progress]');
    let state = 'idle';
    check.addEventListener('click', () => {
      if (state === 'idle') {
        state = 'checking'; check.setAttribute('aria-busy', 'true'); status.textContent = 'Recherche…';
        setTimeout(() => { state = 'available'; check.removeAttribute('aria-busy'); status.textContent = 'Version 3.5 disponible · toucher pour installer'; }, 987);
      } else if (state === 'available') {
        state = 'downloading'; bar.hidden = false; let v = 0; status.textContent = 'Téléchargement…';
        const t = setInterval(() => { v += 8; bar.value = v; if (v >= 100) { clearInterval(t); state = 'idle'; bar.hidden = true; status.textContent = 'Prête : Android demande confirmation'; } }, 89);
      }
    });
    show(pick(q.get('screen'), Object.keys(TITLES), 'home'));
  });
})();
