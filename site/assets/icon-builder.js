/* Live app-icon builder (brand page). Uses DominiumIcon (icon-core.js) and DominiumGlyphs (glyphs.js). */
(() => {
  const I = window.DominiumIcon; const G = window.DominiumGlyphs && window.DominiumGlyphs.glyphs;
  const root = document.querySelector('[data-builder]');
  if (!I || !G || !root) return;
  const $ = (s) => document.querySelector(s);
  const input = $('#b-letter'); const status = $('[data-status]');
  const val = (n) => document.querySelector(`input[name="${n}"]:checked`).value;
  const cls = (svg, c) => svg.replace('<svg ', `<svg class="${c}" aria-hidden="true" focusable="false" `);
  let letter = 'K';

  // Safe-zone diagram uses the real D path
  const sz = document.getElementById('sz-glyph');
  if (sz) { const f = I.fit(G.D, 108, I.ADAPTIVE_RATIO); sz.setAttribute('d', G.D.d); sz.setAttribute('transform', `matrix(${f.k} 0 0 ${f.k} ${f.tx} ${f.ty})`); }

  const home = (theme, label, apps) => `<div><div class="homescreen homescreen--${theme}" aria-hidden="true">${apps}</div><p class="homescreen__label">${label}</p></div>`;
  const filler = '<span class="homescreen__app"><i></i>App</span>';

  function render() {
    const glyph = G[letter]; const variant = val('b-variant'); const shape = val('b-shape');
    const svg = I.iconSVG({ glyph, variant, shape });
    $('[data-sizes]').innerHTML = [192, 96, 48, 32, 16].map((s) => `<figure>${cls(svg, `i-${s}`)}<figcaption>${s === 192 ? 144 : s === 96 ? 89 : s}</figcaption></figure>`).join('');
    const mine = (sh, v) => `<span class="homescreen__app">${cls(I.iconSVG({ glyph, variant: v || variant, shape: sh }), '')}Mon app</span>`;
    const themed = `<span class="homescreen__app">${cls(I.iconSVG({ glyph, variant: 'light', shape: 'circle' }).replace('fill="#FFFFFF"', 'fill="#D4D4D4"').replace('fill="#000000"', 'fill="#2E2E2E"'), '')}Mon app</span>`;
    $('[data-homes]').innerHTML =
      home('light', 'Fond d’écran clair', filler + mine(shape) + filler + filler) +
      home('dark', 'Fond d’écran sombre', filler + mine(shape) + filler + filler) +
      home('themed', 'Android 13+, icônes à thème (monochrome)', filler + themed + filler + filler);
    $('[data-cli]').textContent = `npm run icon -- ${letter} --variant ${variant} --out ../mon-app/icon`;
  }

  input.addEventListener('input', () => {
    const v = input.value.trim();
    if (G[v]) { letter = v; input.removeAttribute('aria-invalid'); status.textContent = ''; render(); }
    else if (v) { input.setAttribute('aria-invalid', 'true'); status.textContent = `« ${v} » n’existe pas dans la police : A–Z, a–z, 0–9, &.`; }
  });
  input.addEventListener('focus', () => input.select());
  document.querySelectorAll('input[name="b-variant"], input[name="b-shape"]').forEach((r) => r.addEventListener('change', render));

  const save = (blob, name) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    status.textContent = `${name} téléchargé.`;
  };
  const toPng = (svg, size, name) => {
    const img = new Image(); const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = c.height = size;
      c.getContext('2d').drawImage(img, 0, 0, size, size); URL.revokeObjectURL(url);
      c.toBlob((b) => save(b, name), 'image/png');
    };
    img.src = url;
  };
  const xml = (s) => new Blob([s], { type: 'application/xml' });
  root.querySelectorAll('[data-dl]').forEach((b) => b.addEventListener('click', () => {
    const glyph = G[letter]; const variant = val('b-variant'); const shape = val('b-shape');
    const base = `icon-${letter}-${variant}`;
    switch (b.dataset.dl) {
      case 'svg': save(new Blob([I.iconSVG({ glyph, variant, shape })], { type: 'image/svg+xml' }), `${base}-${shape}.svg`); break;
      case 'png1024': toPng(I.iconSVG({ glyph, variant, shape: 'square' }), 1024, `${base}-ios-1024.png`); break;
      case 'png512': toPng(I.iconSVG({ glyph, variant, shape: 'square' }), 512, `${base}-store-512.png`); break;
      case 'maskable': toPng(I.maskableSVG(glyph, variant, 512), 512, `${base}-maskable-512.png`); break;
      case 'fg': save(xml(I.vectorDrawable(glyph, I.VARIANTS[variant].fg)), 'ic_launcher_foreground.xml'); break;
      case 'mono': save(xml(I.vectorDrawable(glyph, '#FFFFFF')), 'ic_launcher_monochrome.xml'); break;
      case 'favicon': save(new Blob([I.faviconSVG(glyph)], { type: 'image/svg+xml' }), 'favicon.svg'); break;
    }
  }));

  // Family row
  const fam = document.querySelector('[data-family]');
  if (fam) {
    const apps = [['K', 'Kalendium', 'dark'], ['R', 'Recordium', 'dark'], ['N', 'Notes', 'light'], ['M', 'Météo', 'dark'], ['b', 'budget', 'light'], ['D', 'Dominium', 'dark'], ['C', 'Contacts', 'light'], ['&', 'Liens', 'dark']];
    const row = apps.map(([l, n, v]) => `<span class="homescreen__app">${cls(I.iconSVG({ glyph: G[l], variant: v, shape: 'rounded' }), '')}${n}</span>`).join('');
    fam.innerHTML = home('light', 'Exemple de famille, fond clair', row) + home('dark', 'Exemple de famille, fond sombre', row);
  }
  render();
})();
