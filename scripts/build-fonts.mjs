#!/usr/bin/env node
// Subsets the bundled TTFs to Latin WOFF2 for the web (docs site and any web app).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let chars = '';
for (let c = 0x20; c <= 0x7e; c++) chars += String.fromCharCode(c);
for (let c = 0xa0; c <= 0x17f; c++) chars += String.fromCharCode(c); // Latin-1 + Latin Extended-A (fr de it es)
chars += '‘’‚“”„–—…•·′″‹›€→←↑↓↗≈≠≤≥×÷−±√∞φΦπ²³¹½¼¾✓✗⌘⇧';

const jobs = [
  ['fonts/inter_variable.ttf', 'inter-latin.woff2'],
  ['fonts/DominiumFraktur-Bold.ttf', 'dominiumfraktur-bold-latin.woff2'],
  // the rest of the DominiumFraktur library (css/dominiumfraktur.css)
  ['fonts/library/DominiumFraktur-Impact.ttf', 'dominiumfraktur-impact-latin.woff2'],
  ['fonts/library/DominiumFraktur-Slide.ttf', 'dominiumfraktur-slide-latin.woff2'],
  ['fonts/library/DominiumFraktur-Realist.ttf', 'dominiumfraktur-realist-latin.woff2'],
  ['fonts/library/DominiumFraktur-BisVertical.ttf', 'dominiumfraktur-bisvertical-latin.woff2'],
];
for (const dest of ['fonts/web', 'site/assets/fonts']) mkdirSync(join(root, dest), { recursive: true });
for (const [src, name] of jobs) {
  const buf = await subsetFont(readFileSync(join(root, src)), chars, { targetFormat: 'woff2' });
  for (const dest of ['fonts/web', 'site/assets/fonts']) writeFileSync(join(root, dest, name), buf);
  console.log(`  ${name}: ${(buf.length / 1024).toFixed(1)} KB`);
}
