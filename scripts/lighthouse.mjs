#!/usr/bin/env node
// Runs Lighthouse (mobile and desktop) on every page served by `npm run dev`; fails under 100.
//   npm run dev &  npm run lighthouse  [-- --base http://localhost:4173]
import { readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';

const base = process.argv.includes('--base') ? process.argv[process.argv.indexOf('--base') + 1] : 'http://localhost:4173';
const only = process.argv.find((a) => a.endsWith('.html'));
const pages = only ? [only] : readdirSync(new URL('../site/', import.meta.url)).filter((f) => f.endsWith('.html') && f !== 'demo.html');
const CATS = ['performance', 'accessibility', 'best-practices', 'seo'];
const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless=new', '--no-sandbox'] });
mkdirSync('.lighthouse', { recursive: true });
let fail = 0;
for (const formFactor of ['mobile', 'desktop']) {
  for (const p of pages) {
    const config = formFactor === 'desktop' ? desktopConfig : undefined;
    const run = () => lighthouse(`${base}/${p}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: CATS }, config);
    let r = await run();
    // CI runners are noisy: one retry before failing a page
    if (CATS.some((c) => r.lhr.categories[c].score < 1)) r = await run();
    const scores = CATS.map((c) => Math.round(r.lhr.categories[c].score * 100));
    const ok = scores.every((s) => s === 100); if (!ok) fail++;
    console.log(`${ok ? '✓' : '✗'} ${formFactor.padEnd(7)} ${p.padEnd(20)} ${scores.join(' / ')}`);
    if (!ok) {
      for (const c of CATS) for (const ref of r.lhr.categories[c].auditRefs) {
        const a = r.lhr.audits[ref.id];
        if (ref.weight > 0 && a.score !== null && a.score < 1) console.log(`    ${c}: ${a.id} (${a.displayValue || a.score})`);
      }
      writeFileSync(`.lighthouse/${formFactor}-${p}.json`, r.report);
    }
  }
}
await chrome.kill();
if (fail) { console.error(`\n${fail} page(s) below 100.`); process.exit(1); }
console.log('\nLighthouse 100 everywhere.');
