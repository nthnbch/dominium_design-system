#!/usr/bin/env node
// Static integrity checks for site/: CSP-safe markup, metadata, links, anchors, icon references.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dir = new URL('../site/', import.meta.url).pathname;
const pages = readdirSync(dir).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(pages.map((p) => [p, readFileSync(join(dir, p), 'utf8')]));
const ids = (s) => new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const errors = [];
const err = (p, m) => errors.push(`${p}: ${m}`);

for (const [p, raw] of Object.entries(html)) {
  const pageIds = ids(raw);
  const s = raw.replace(/<pre>[\s\S]*?<\/pre>/g, '');
  if (!/<html lang="fr">/.test(s)) err(p, 'missing lang');
  if (!/<title>[^<]+<\/title>/.test(s)) err(p, 'missing title');
  if (!/<meta name="description" content="[^"]{50,}">/.test(s)) err(p, 'missing/short description');
  if (!/Content-Security-Policy/.test(s)) err(p, 'missing CSP');
  if (/\sstyle="/.test(s)) err(p, 'inline style attribute (blocked by CSP)');
  if (/<style[\s>]/.test(s)) err(p, '<style> element (blocked by CSP)');
  if (/<script(?![^>]*\ssrc=)[^>]*>/.test(s)) err(p, 'inline <script> (blocked by CSP)');
  if (/\son[a-z]+="/.test(s)) err(p, 'inline event handler');
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) err(p, 'must have exactly one <h1>');
  const dup = [...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((v, i, a) => a.indexOf(v) !== i);
  if (dup.length) err(p, `duplicate ids: ${[...new Set(dup)].join(', ')}`);
  for (const [, ref] of s.matchAll(/<use href="#([^"]+)"/g)) if (!pageIds.has(ref)) err(p, `icon #${ref} not in sprite`);
  for (const [, attr] of s.matchAll(/aria-(?:labelledby|describedby|controls)="([^"]+)"/g))
    for (const id of attr.split(' ')) if (!pageIds.has(id)) err(p, `aria reference #${id} missing`);
  for (const [, href] of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) { if (/^https?:/.test(href)) err(p, `external URL ${href}`); continue; }
    const [file, hash] = href.split('#');
    const target = file ? file.split('?')[0] : p;
    if (target && !existsSync(join(dir, target))) err(p, `broken link ${href}`);
    if (hash && html[target] && !ids(html[target]).has(hash)) err(p, `broken anchor ${href}`);
  }
}
if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s).`); process.exit(1); }
console.log(`Site OK: ${pages.length} pages, no inline code, links and anchors resolve.`);
