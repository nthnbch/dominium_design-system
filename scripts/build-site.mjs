#!/usr/bin/env node
// Builds the CSS bundle and the documentation site (site/). Zero runtime dependencies.
// Pages are plain HTML files in site/: this script rewrites the regions between
// <!-- @head --> … <!-- /@head -->, @header, @nav, @footer and @sprite markers, so every
// page stays a real, readable HTML file that opens without a server.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import * as I from '../brand/icon-core.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p) => readFileSync(join(root, p), 'utf8');
const wr = (p, s) => { mkdirSync(dirname(join(root, p)), { recursive: true }); writeFileSync(join(root, p), s); };
const VERSION = JSON.parse(rd('tokens/dominium.tokens.json')).$extensions['ch.dominium'].version;

// ── 1. CSS bundle ────────────────────────────────────────────────────────────
const bundle = [rd('tokens/tokens.css'), rd('css/base.css'), rd('css/components.css')].join('\n');
wr('css/dominium.css', bundle.replaceAll("url('fonts/", "url('../fonts/web/"));
wr('site/assets/dominium.css', bundle);
console.log('  css/dominium.css, site/assets/dominium.css');

// ── 2. Icon engine for the browser (classic script, works from file://) ─────
const core = rd('brand/icon-core.mjs');
const names = [...core.matchAll(/export (?:const|function) (\w+)/g)].map((m) => m[1]);
wr('site/assets/icon-core.js', `/* GENERATED from brand/icon-core.mjs */\n(() => {\n${core.replace(/export (const|function)/g, '$1')}\nwindow.DominiumIcon = { ${names.join(', ')} };\n})();\n`);
const glyphs = JSON.parse(rd('brand/glyphs.json'));
wr('site/assets/glyphs.js', `/* GENERATED: DominiumFraktur outlines (SIL OFL 1.1) */\nwindow.DominiumGlyphs = ${JSON.stringify(glyphs)};\n`);

// ── 3. The design system's own icon: S (one letter per app, D is Dominium) ──────────────────────
const S = glyphs.glyphs.S;
const png = (svg, s) => new Resvg(svg, { fitTo: { mode: 'width', value: s } }).render().asPng();
writeFileSync(join(root, 'site/assets/favicon.svg'), I.faviconSVG(S));
writeFileSync(join(root, 'site/assets/apple-touch-icon.png'), png(I.iconSVG({ glyph: S, shape: 'square' }), 180));
writeFileSync(join(root, 'site/assets/icon-192.png'), png(I.iconSVG({ glyph: S }), 192));
writeFileSync(join(root, 'site/assets/icon-512.png'), png(I.iconSVG({ glyph: S }), 512));
writeFileSync(join(root, 'site/assets/maskable-512.png'), png(I.maskableSVG(S), 512));
writeFileSync(join(root, 'site/assets/og.png'), png(I.iconSVG({ glyph: S, shape: 'square' }), 1200));
wr('site/manifest.webmanifest', JSON.stringify({
  name: 'Dominium Design System', short_name: 'Dominium', lang: 'fr', start_url: './', display: 'standalone',
  background_color: '#0A0A0A', theme_color: '#0A0A0A',
  icons: [
    { src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'assets/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2) + '\n');
for (const dir of ['brand/dominium']) {
  mkdirSync(join(root, dir), { recursive: true });
  writeFileSync(join(root, dir, 'icon-dark.svg'), I.iconSVG({ glyph: S, variant: 'dark', title: 'Dominium design system' }));
  writeFileSync(join(root, dir, 'icon-light.svg'), I.iconSVG({ glyph: S, variant: 'light', title: 'Dominium design system' }));
  writeFileSync(join(root, dir, 'favicon.svg'), I.faviconSVG(S));
}

// ── 4. Pages ─────────────────────────────────────────────────────────────────
export const NAV = [
  { group: 'Démarrer', pages: [
    ['index', 'Vue d’ensemble', 'Le design system de la famille d’apps Dominium : noir et blanc pur, nombre d’or, DominiumFraktur et Inter. Jetons, composants, icônes et règles pour web, Android et iOS.'],
    ['principes', 'Principes clefs', 'Les huit principes qui guident chaque décision de design Dominium : noir et blanc, nombre d’or, une seule voix typographique, accessibilité, vie privée, hors-ligne.'],
    ['ressources', 'Ressources', 'Télécharger les jetons, polices, composants CSS, thèmes Android Compose et SwiftUI, et générer les icônes d’app Dominium.'],
  ] },
  { group: 'Fondations', pages: [
    ['couleurs', 'Couleurs', 'Palette Dominium : gris sans teinte, un seul rouge, jetons sémantiques clair et sombre avec contrastes WCAG vérifiés.'],
    ['typographie', 'Typographie', 'DominiumFraktur pour le titre de marque, Inter pour tout le reste, échelle typographique 1rem × φ^(n/4) et interlignage φ.'],
    ['proportions', 'Nombre d’or', 'Le nombre d’or φ dans Dominium : espacements de Fibonacci, rayons, tailles, grille 1 : φ, points de rupture et durées d’animation.'],
    ['iconographie', 'Iconographie', 'Les icônes d’interface Dominium : grille 24, trait φ, extrémités arrondies, sans remplissage, tailles 21 et 34.'],
  ] },
  { group: 'Marque', pages: [
    ['marque', 'Marque et icônes d’app', 'Le monogramme DominiumFraktur des apps Dominium : une lettre noire sur blanc ou blanche sur noir, avec générateur d’icônes Android, iOS et web.'],
  ] },
  { group: 'Composants', pages: [
    ['composants', 'Composants', 'Boutons, champs, interrupteurs, cartes, listes, bannières, dialogues et barres de navigation Dominium, avec états, code et règles d’accessibilité.'],
    ['apercu', 'Aperçu multi-plateforme', 'Voir instantanément les composants Dominium sur ordinateur, iPhone et Android, en clair ou en sombre, et à 200 % de taille de texte.'],
  ] },
  { group: 'Qualité', pages: [
    ['accessibilite', 'Accessibilité', 'Les engagements d’accessibilité Dominium : WCAG 2.2 AA, contrastes, clavier, lecteurs d’écran, cibles tactiles, mouvement réduit, Lighthouse 100.'],
    ['securite', 'Sécurité et vie privée', 'Sécurité et vie privée Dominium : aucune télémétrie, CSP stricte, zéro tiers, signature des APK, permissions minimales et hors-ligne d’abord.'],
    ['contenu', 'Rédaction et langues', 'Ton, voix et règles de rédaction Dominium, cinq langues, formats de dates et nombres, notes de version.'],
  ] },
  { group: 'Gouvernance', pages: [
    ['gouvernance', 'Gouvernance', 'Versions sémantiques, cycle de vie des composants, processus de contribution, définition de « terminé » et journal des modifications Dominium.'],
  ] },
];
const PAGES = NAV.flatMap((g) => g.pages.map(([id, title, desc]) => ({ id, title, desc, group: g.group })));
const EXTRA = { marque: ['glyphs.js', 'icon-core.js', 'icon-builder.js'], apercu: ['preview.js'] };

const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data: blob:",
  "font-src 'self'", "connect-src 'self'", "frame-src 'self'", "manifest-src 'self'",
  "object-src 'none'", "base-uri 'none'", "form-action 'none'",
].join('; ');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const head = (p) => `
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="no-referrer">
<title>${p.id === 'index' ? 'Dominium Design System' : `${esc(p.title)} · Dominium Design System`}</title>
<meta name="description" content="${esc(p.desc)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#FAFAFA">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0A0A0A">
<meta property="og:title" content="${esc(p.title)} · Dominium Design System">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:image" content="assets/og.png">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="manifest" href="manifest.webmanifest">
<link rel="preload" href="assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/dominium.css">
<link rel="stylesheet" href="assets/site.css">
<script src="assets/theme.js"></script>
<script src="assets/site.js" defer></script>
${(EXTRA[p.id] || []).map((f) => `<script src="assets/${f}" defer></script>`).join('\n')}
`;

const icon = (id, cls = 'd-icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

const header = () => `
<a class="d-skip-link" href="#main">Aller au contenu</a>
<header class="site-header">
  <button class="d-btn d-btn--ghost d-btn--icon site-menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-menu>
    ${icon('menu')}<span class="d-sr-only">Menu</span>
  </button>
  <a class="site-logo" href="index.html" aria-label="Dominium Design System, accueil">
    <span class="d-brand" aria-hidden="true">Dominium</span>
    <span class="site-logo__ds" aria-hidden="true">Design System</span>
  </a>
  <span class="d-tag site-version">v${VERSION}</span>
  <div class="site-theme d-segmented" role="radiogroup" aria-label="Thème">
    <label><input type="radio" name="site-theme" value="system" checked><span>${icon('monitor')}<span class="d-sr-only">Système</span></span></label>
    <label><input type="radio" name="site-theme" value="light"><span>${icon('sun')}<span class="d-sr-only">Clair</span></span></label>
    <label><input type="radio" name="site-theme" value="dark"><span>${icon('moon')}<span class="d-sr-only">Sombre</span></span></label>
  </div>
</header>
`;

const nav = (p) => `
<nav class="site-nav" id="site-nav" aria-label="Sections">
${NAV.map((g) => `  <p class="site-nav__group">${g.group}</p>
  <ul>
${g.pages.map(([id, title]) => `    <li><a href="${id}.html"${id === p.id ? ' aria-current="page"' : ''}>${title}</a></li>`).join('\n')}
  </ul>`).join('\n')}
</nav>
`;

const idx = (id) => PAGES.findIndex((x) => x.id === id);
const footer = (p) => {
  const i = idx(p.id); const prev = PAGES[i - 1]; const next = PAGES[i + 1];
  return `
<nav class="site-pager" aria-label="Pages précédente et suivante">
  ${prev ? `<a class="d-card" href="${prev.id}.html"><span class="d-card__meta">Précédent</span><span class="site-pager__t">${prev.title}</span></a>` : '<span></span>'}
  ${next ? `<a class="d-card site-pager__next" href="${next.id}.html"><span class="d-card__meta">Suivant</span><span class="site-pager__t">${next.title}</span></a>` : '<span></span>'}
</nav>
<footer class="site-footer">
  <p><span class="d-brand">Dominium</span> Design System v${VERSION}. Code MIT, polices SIL OFL 1.1.</p>
  <p class="d-muted">Aucun cookie, aucun traceur, aucune requête tierce. Cette page fonctionne hors-ligne.</p>
</footer>
`;
};
const sprite = () => '\n' + rd('icons/ui/dominium-icons.svg').trim() + '\n';

const region = (html, name, content) => {
  const re = new RegExp(`(<!-- @${name} -->)[\\s\\S]*?(<!-- /@${name} -->)`);
  if (!re.test(html)) return html;
  return html.replace(re, `$1${content}$2`);
};

let count = 0;
for (const file of readdirSync(join(root, 'site')).filter((f) => f.endsWith('.html'))) {
  const id = file.replace('.html', '');
  let html = rd(`site/${file}`);
  const p = PAGES.find((x) => x.id === id);
  if (p) {
    html = region(html, 'head', head(p));
    html = region(html, 'header', header());
    html = region(html, 'nav', nav(p));
    html = region(html, 'footer', footer(p));
  }
  html = region(html, 'sprite', sprite());
  wr(`site/${file}`, html);
  count++;
}
console.log(`  ${count} pages built (site/).`);
