#!/usr/bin/env node
// Extracts DominiumFraktur outlines (A-Z, a-z, 0-9) into brand/glyphs.json so icons are drawn
// as real vector paths (no font needed at runtime, works for Android vector drawables).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const font = opentype.loadSync(join(root, 'fonts/DominiumFraktur-Bold.ttf'));
const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&';
const glyphs = {};
for (const ch of chars) {
  const path = font.getPath(ch, 0, 0, font.unitsPerEm); // y down, baseline at 0
  const b = path.getBoundingBox();
  if (!isFinite(b.x1)) continue;
  glyphs[ch] = { d: path.toPathData(1), box: [b.x1, b.y1, b.x2, b.y2].map((v) => Math.round(v * 10) / 10) };
}
const out = { font: 'DominiumFraktur Bold', license: 'SIL OFL 1.1', unitsPerEm: font.unitsPerEm, glyphs };
mkdirSync(join(root, 'brand'), { recursive: true });
writeFileSync(join(root, 'brand/glyphs.json'), JSON.stringify(out));
mkdirSync(join(root, 'site/assets'), { recursive: true });
writeFileSync(join(root, 'site/assets/glyphs.js'), `export default ${JSON.stringify(out)};\n`);
console.log(`  ${Object.keys(glyphs).length} glyphs -> brand/glyphs.json, site/assets/glyphs.js`);
