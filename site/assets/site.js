/* Documentation site behaviour: theme switch, mobile menu, copy buttons, live contrast, motion demo. */
(() => {
  const root = document.documentElement;

  // Theme switch (system / light / dark)
  const saved = root.dataset.theme || 'system';
  document.querySelectorAll('input[name="site-theme"]').forEach((r) => {
    r.checked = r.value === saved;
    r.addEventListener('change', () => {
      if (r.value === 'system') { delete root.dataset.theme; try { localStorage.removeItem('d-theme'); } catch (e) {} }
      else { root.dataset.theme = r.value; try { localStorage.setItem('d-theme', r.value); } catch (e) {} }
      document.dispatchEvent(new CustomEvent('d-theme'));
    });
  });

  // Mobile menu
  const btn = document.querySelector('[data-menu]');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    const set = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      if (open) { nav.setAttribute('data-open', ''); nav.querySelector('a')?.focus(); } else nav.removeAttribute('data-open');
    };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.hasAttribute('data-open')) { set(false); btn.focus(); } });
    document.addEventListener('click', (e) => { if (nav.hasAttribute('data-open') && !nav.contains(e.target) && !btn.contains(e.target)) set(false); });
  }

  // Copy buttons on code blocks
  document.querySelectorAll('.code').forEach((block) => {
    const pre = block.querySelector('pre');
    if (!pre || !navigator.clipboard) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'd-btn d-btn--secondary d-btn--sm code__copy';
    b.textContent = 'Copier';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText); b.textContent = 'Copié'; }
      catch (e) { b.textContent = 'Échec'; }
      setTimeout(() => { b.textContent = 'Copier'; }, 1597);
    });
    block.appendChild(b);
  });

  // Live WCAG contrast ratios: <span data-contrast="fg-token bg-token">
  const lum = (rgb) => {
    const [r, g, b] = rgb.match(/\d+(\.\d+)?/g).slice(0, 3).map((v) => {
      v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const probe = document.createElement('i');
  probe.className = 'd-sr-only';
  const resolve = (scope, token) => { scope.appendChild(probe); probe.style.color = `var(--d-${token})`; const c = getComputedStyle(probe).color; probe.remove(); return c; };
  const contrast = () => document.querySelectorAll('[data-contrast]').forEach((el) => {
    const [fg, bg] = el.dataset.contrast.split(' ');
    const scope = el.closest('.light, .dark, [data-theme]') || document.body;
    const a = lum(resolve(scope, fg)); const b = lum(resolve(scope, bg));
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const min = Number(el.dataset.min || 4.5);
    el.textContent = `${ratio.toFixed(2)}:1 ${ratio >= min ? '✓' : '✗'}`;
    el.title = ratio >= min ? `Conforme (minimum ${min}:1)` : `Insuffisant (minimum ${min}:1)`;
  });
  contrast();
  document.addEventListener('d-theme', contrast);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', contrast);

  // Motion demo
  document.querySelectorAll('[data-motion-play]').forEach((b) => b.addEventListener('click', () => {
    const demo = document.getElementById(b.getAttribute('aria-controls'));
    demo.toggleAttribute('data-run');
  }));

  // Simple tabs: [role=tablist] > [role=tab][aria-controls]
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (t) => tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); e.preventDefault(); }
      });
    });
  });

  // Demo dialogs
  document.querySelectorAll('[data-open-dialog]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.openDialog).showModal()));
  document.querySelectorAll('dialog [data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
  document.querySelectorAll('.d-chip[aria-pressed]').forEach((c) => c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'))));
  document.querySelectorAll('.d-fab').forEach((f) => f.addEventListener('click', () => {
    const on = f.getAttribute('aria-pressed') !== 'true';
    f.setAttribute('aria-pressed', String(on));
  }));
})();
