#!/usr/bin/env node
// Fails if any required colour pair is below its WCAG minimum, in light or dark.
import { readFileSync } from 'node:fs';
const t = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url)));
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
// [foreground, backgrounds[], minimum]
const RULES = [
  ['fg', ['bg', 'surface', 'surface-subtle'], 4.5],
  ['fg-muted', ['bg', 'surface', 'surface-subtle'], 4.5],
  ['danger', ['bg', 'surface', 'surface-subtle', 'danger-subtle'], 4.5],
  ['on-primary', ['primary'], 4.5],
  ['on-danger', ['danger-fill'], 4.5],
  ['primary', ['bg', 'surface'], 3],
  ['border-strong', ['bg', 'surface', 'surface-subtle'], 3],
  ['danger-fill', ['bg', 'surface'], 3],
  ['signal', ['bg', 'surface'], 3],
  ['focus', ['bg', 'surface', 'surface-subtle'], 3],
];
let fail = 0;
for (const mode of ['light', 'dark']) {
  for (const [fg, bgs, min] of RULES) for (const bg of bgs) {
    const r = ratio(t.color[fg][mode], t.color[bg][mode]);
    const ok = r >= min; if (!ok) fail++;
    console.log(`${ok ? '✓' : '✗'} ${mode.padEnd(5)} ${fg.padEnd(14)} on ${bg.padEnd(15)} ${r.toFixed(2).padStart(5)} (min ${min})`);
  }
}
if (fail) { console.error(`\n${fail} contrast failure(s).`); process.exit(1); }
console.log('\nAll contrast pairs pass WCAG 2.2 AA.');
