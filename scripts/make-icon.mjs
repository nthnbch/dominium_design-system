#!/usr/bin/env node
// Generates a complete app-icon set from one DominiumFraktur letter.
//   npm run icon -- K                     # white K on black (default), output in out/icons/K-dark
//   npm run icon -- k --variant light     # black k on white
//   npm run icon -- R --out ../recordium/icons
// Output: Android adaptive icon (vector foreground + monochrome, legacy PNGs), iOS 1024, PWA set, SVG sources.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import * as I from '../brand/icon-core.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : def; };
const letter = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const variant = opt('variant', 'dark');
const { glyphs } = JSON.parse(readFileSync(join(root, 'brand/glyphs.json'), 'utf8'));

if (!letter || !glyphs[letter] || !I.VARIANTS[variant]) {
  console.error(`Usage: npm run icon -- <letter> [--variant dark|light] [--out dir]\nLetters: ${Object.keys(glyphs).join('')}`);
  process.exit(1);
}
const glyph = glyphs[letter];
const out = resolve(opt('out', join(root, 'out/icons', `${letter}${letter === letter.toLowerCase() && letter !== letter.toUpperCase() ? '-lower' : ''}-${variant}`)));
const put = (rel, data) => { const p = join(out, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, data); };
const png = (svg, size) => new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();

// SVG sources
const svg = {
  rounded: I.iconSVG({ glyph, variant, shape: 'rounded' }),
  square: I.iconSVG({ glyph, variant, shape: 'square' }),
  circle: I.iconSVG({ glyph, variant, shape: 'circle' }),
  maskable: I.maskableSVG(glyph, variant, 1024),
};
for (const [k, v] of Object.entries(svg)) put(`svg/icon-${k}.svg`, v);
put('web/favicon.svg', I.faviconSVG(glyph));

// Android
const res = 'android/res';
put(`${res}/mipmap-anydpi-v26/ic_launcher.xml`, I.adaptiveIconXML);
put(`${res}/mipmap-anydpi-v26/ic_launcher_round.xml`, I.adaptiveIconXML);
put(`${res}/drawable/ic_launcher_foreground.xml`, I.vectorDrawable(glyph, I.VARIANTS[variant].fg));
put(`${res}/drawable/ic_launcher_monochrome.xml`, I.vectorDrawable(glyph, '#FFFFFF'));
put(`${res}/values/ic_launcher_background.xml`, I.backgroundColorXML(variant));
for (const [d, s] of Object.entries(I.ANDROID_DENSITIES)) {
  put(`${res}/mipmap-${d}/ic_launcher.png`, png(svg.rounded, s));
  put(`${res}/mipmap-${d}/ic_launcher_round.png`, png(svg.circle, s));
}
put('android/play-store-512.png', png(svg.square, 512));

// iOS: one 1024 square, no transparency, no pre-rounded corners
put('ios/AppIcon-1024.png', png(svg.square, 1024));

// Web / PWA
for (const [name, s] of Object.entries(I.WEB_SIZES)) put(`web/${name}`, png(name === 'apple-touch-icon.png' ? svg.square : svg.rounded, s));
put('web/maskable-512.png', png(svg.maskable, 512));
put('web/maskable-192.png', png(svg.maskable, 192));
// favicon.ico with PNG entries 16, 32, 48
{
  const imgs = [16, 32, 48].map((s) => [s, png(svg.rounded, s)]);
  const head = Buffer.alloc(6 + 16 * imgs.length); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let off = head.length;
  imgs.forEach(([s, b], i) => { const o = 6 + 16 * i; head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(b.length, o + 8); head.writeUInt32LE(off, o + 12); off += b.length; });
  put('web/favicon.ico', Buffer.concat([head, ...imgs.map(([, b]) => b)]));
}
put('web/manifest-icons.json', JSON.stringify([
  { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
  { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  { src: 'maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
  { src: 'maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
], null, 2));

// macOS: .iconset (+ .icns with iconutil on macOS), Dock-style PNG, menu-bar template
const mac = I.macosSVG(glyph, variant, 1024);
put('svg/icon-macos.svg', mac);
for (const s of I.MACOS_ICONSET) {
  put(`macos/AppIcon.iconset/icon_${s}x${s}.png`, png(mac, s));
  put(`macos/AppIcon.iconset/icon_${s}x${s}@2x.png`, png(mac, s * 2));
}
put('macos/AppIcon-1024.png', png(mac, 1024));
put('macos/MenuBarTemplate.png', png(I.templateSVG(glyph, 22), 22));
put('macos/MenuBarTemplate@2x.png', png(I.templateSVG(glyph, 44), 44));
if (process.platform === 'darwin') {
  const { execFileSync } = await import('node:child_process');
  try { execFileSync('iconutil', ['-c', 'icns', join(out, 'macos/AppIcon.iconset'), '-o', join(out, 'macos/AppIcon.icns')]); } catch (e) { console.warn('iconutil failed:', e.message); }
}

console.log(`Icon "${letter}" (${I.VARIANTS[variant].label}) -> ${out}`);
