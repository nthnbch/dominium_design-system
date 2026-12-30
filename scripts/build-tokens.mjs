#!/usr/bin/env node
// Builds every platform token file from tokens/dominium.tokens.json (W3C DTCG format).
// Zero dependencies. Run: npm run tokens
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = JSON.parse(readFileSync(join(root, 'tokens/dominium.tokens.json'), 'utf8'));
const VERSION = src.$extensions['ch.dominium'].version;
const BANNER = `Dominium design tokens v${VERSION}. GENERATED from tokens/dominium.tokens.json by scripts/build-tokens.mjs: do not edit by hand.`;

// ── resolve references ───────────────────────────────────────────────────────
const get = (path) => path.split('.').reduce((o, k) => o?.[k], src);
const resolve = (v) => {
  if (typeof v === 'string') {
    const m = v.match(/^\{(.+)\}$/);
    if (m) { const t = get(m[1]); if (!t) throw new Error(`Unknown ref ${v}`); return resolve(t.$value); }
    return v;
  }
  if (Array.isArray(v)) return v.map(resolve);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolve(x)]));
  return v;
};
const group = (g) => Object.entries(g).filter(([k]) => !k.startsWith('$'));
const leaf = (g) => group(g).map(([k, t]) => ({
  key: k, value: resolve(t.$value), dark: t.$extensions?.dark !== undefined ? resolve(t.$extensions.dark) : undefined,
  ext: t.$extensions, desc: t.$description,
}));

const neutral = leaf(src.primitive.color.neutral);
const red = leaf(src.primitive.color.red);
const colors = leaf(src.color);
const fib = leaf(src.primitive.fib);
const space = leaf(src.space);
const radius = leaf(src.radius);
const size = leaf(src.size);
const bp = leaf(src.breakpoint);
const fam = leaf(src.font.family);
const steps = leaf(src.font.step);
const weights = leaf(src.font.weight);
const leading = leaf(src.font.leading);
const type = leaf(src.typography);
const shadow = leaf(src.shadow);
const dur = leaf(src.motion.duration);
const ease = leaf(src.motion.easing);
const z = leaf(src.z);
const PHI = src.primitive.phi.$value;

const famCss = (arr) => arr.map((f) => (/\s|^[A-Z]/.test(f) && !['system-ui', 'sans-serif', 'serif', 'monospace', 'ui-monospace'].includes(f) ? `'${f}'` : f)).join(', ');
const bez = (a) => `cubic-bezier(${a.join(', ')})`;
const px = (s) => parseFloat(s);
const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const write = (rel, text) => { const p = join(root, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, text); console.log('  wrote', rel); };

// ── CSS ──────────────────────────────────────────────────────────────────────
const colorVars = (mode) => colors.map((c) => `  --d-${c.key}: ${mode === 'dark' ? c.dark : c.value};`).join('\n');
const shadowVars = (mode) => shadow.map((s) => `  --d-shadow-${s.key}: ${mode === 'dark' ? s.dark : s.value};`).join('\n');
const typeVar = (t) => {
  const v = t.value; const fam2 = famCss(v.fontFamily);
  return `  --d-type-${t.key}: ${v.fontWeight} ${v.fontSize}/${v.lineHeight} ${fam2};\n  --d-tracking-${t.key}: ${v.letterSpacing};`;
};
const legacySpace = { 1: 3, 2: 5, 3: 8, 4: 13, 5: 21, 6: 34, 8: 55, 10: 89, 12: 144, 16: 233, 20: 377 };

const css = `/*! ${BANNER} */
/*
 * Usage: <link rel="stylesheet" href="tokens.css">
 * Theme: follows prefers-color-scheme. Force with class .light / .dark or [data-theme="light|dark"]
 * on <html> or on any subtree.
 */
@layer dominium-tokens, dominium-base, dominium-components, dominium-utilities;

@layer dominium-tokens {
:root, .light, [data-theme="light"] {
  color-scheme: light;
${colorVars('light')}
${shadowVars('light')}
}

:root {
  /* φ, the golden ratio */
  --d-phi: ${PHI};
  --d-phi-inv: ${(1 / PHI).toFixed(3)};

  /* Primitives: greys (zero hue) and the single red */
${neutral.map((n) => `  --d-neutral-${n.key}: ${n.value};`).join('\n')}
${red.map((n) => `  --d-red-${n.key}: ${n.value};`).join('\n')}

  /* Fibonacci scale: --d-f{n} = n px. The only spacing values allowed. */
${fib.map((f) => `  --d-f${f.key}: ${f.value};`).join('\n')}

  /* Radii */
${radius.map((r) => `  --d-radius-${r.key}: ${r.value};`).join('\n')}

  /* Sizes */
${size.map((s) => `  --d-size-${s.key}: ${s.value};`).join('\n')}

  /* Fonts */
${fam.map((f) => `  --d-font-${f.key}: ${famCss(f.value)};`).join('\n')}

  /* Golden type scale: 1rem × φ^(n/4) */
${steps.map((s) => `  --d-step-${s.key}: ${s.value};`).join('\n')}
${weights.map((w) => `  --d-weight-${w.key}: ${w.value};`).join('\n')}
${leading.map((l) => `  --d-leading-${l.key}: ${l.value};`).join('\n')}

  /* Text roles: font: var(--d-type-title); letter-spacing: var(--d-tracking-title); */
${type.map(typeVar).join('\n')}

  /* Layout */
  --d-columns-golden: 1fr ${PHI.toFixed(3)}fr;
  --d-columns-golden-reverse: ${PHI.toFixed(3)}fr 1fr;

  /* Motion (Fibonacci ms) */
${dur.map((d) => `  --d-duration-${d.key}: ${d.value};`).join('\n')}
${ease.map((e) => `  --d-ease-${e.key}: ${bez(e.value)};`).join('\n')}

  /* Layers */
${z.map((x) => `  --d-z-${x.key}: ${x.value};`).join('\n')}

  /* ── v1 aliases (deprecated, kept so existing apps keep working) ── */
  --d-card-bg: var(--d-surface);
  --d-card-border: var(--d-border);
  --d-input-bg: var(--d-bg);
  --d-input-border: var(--d-border-strong);
  --d-muted-fg: var(--d-fg-muted);
  --d-subtle-bg: var(--d-surface-subtle);
${Object.entries(legacySpace).map(([k, v]) => `  --d-space-${k}: ${v}px;`).join('\n')}
  --d-space-0: 0px;
  --d-radius-sm: 5px; --d-radius-md: 8px; --d-radius-lg: 13px; --d-radius-xl: 13px;
  --d-radius-2xl: 21px; --d-radius-3xl: 34px; --d-radius-full: 9999px;
  --d-text-hero: var(--d-step-8); --d-text-section: var(--d-step-4); --d-text-card: var(--d-step-2);
  --d-text-body: var(--d-step--1); --d-text-label: var(--d-step--1); --d-text-caption: var(--d-step--2);
  --d-leading-title: 1.15;
  --d-weight-hero: 800; --d-weight-section: 800; --d-weight-card: 700;
  --d-weight-body: 400; --d-weight-label: 600; --d-weight-caption: 700;
  --d-sidebar-width: var(--d-size-sidebar);
  --d-shadow-sm: var(--d-shadow-1); --d-shadow-md: var(--d-shadow-2);
  --d-shadow-lg: var(--d-shadow-3); --d-shadow-xl: var(--d-shadow-4);
  --d-duration-moderate: 377ms; --d-duration-lazy: 610ms;
  --d-ease-in: var(--d-ease-exit); --d-ease-out: var(--d-ease-enter); --d-ease-in-out: var(--d-ease-standard);
  --d-accent-bg: var(--d-primary); --d-accent-fg: var(--d-on-primary);
  --d-danger-light: var(--d-red-100); --d-danger-dark: var(--d-red-900); --d-info: var(--d-neutral-600);
  --d-radius-none: 0px; --d-radius-xs: 3px;
${[['2xs', -4], ['xs', -2], ['sm', -1], ['base', 0], ['lg', 1], ['xl', 2], ['2xl', 3], ['3xl', 4], ['4xl', 6], ['5xl', 8], ['6xl', 10], ['7xl', 12]].map(([k, n]) => `  --d-text-${k}: var(--d-step-${n});`).join('\n')}
  --d-text-8xl: 5.388rem;
  --d-leading-none: 1; --d-leading-golden: 1.618;
  --d-z-spotlight: 800;
  --d-glass-bg: color-mix(in srgb, var(--d-bg) 75%, transparent);
  --d-glass-border: color-mix(in srgb, var(--d-fg) 8%, transparent);
}

@media (prefers-color-scheme: dark) {
  :root:not(.light):not([data-theme="light"]) {
    color-scheme: dark;
${colorVars('dark').replace(/^/gm, '  ')}
${shadowVars('dark').replace(/^/gm, '  ')}
  }
}

.dark, [data-theme="dark"] {
  color-scheme: dark;
${colorVars('dark')}
${shadowVars('dark')}
}
}
`;
write('tokens/tokens.css', css);

// ── JSON (resolved, flat) ────────────────────────────────────────────────────
const flat = {
  version: VERSION, phi: PHI,
  color: Object.fromEntries(colors.map((c) => [c.key, { light: c.value, dark: c.dark }])),
  neutral: Object.fromEntries(neutral.map((n) => [n.key, n.value])),
  red: Object.fromEntries(red.map((n) => [n.key, n.value])),
  fibonacci: fib.map((f) => px(f.value)),
  space: Object.fromEntries(space.map((s) => [s.key, px(s.value)])),
  radius: Object.fromEntries(radius.map((r) => [r.key, px(r.value)])),
  size: Object.fromEntries(size.map((s) => [s.key, px(s.value)])),
  breakpoint: Object.fromEntries(bp.map((s) => [s.key, px(s.value)])),
  font: Object.fromEntries(fam.map((f) => [f.key, f.value])),
  step: Object.fromEntries(steps.map((s) => [s.key, s.value])),
  typography: Object.fromEntries(type.map((t) => [t.key, { ...t.value, sp: t.ext.sp }])),
  shadow: Object.fromEntries(shadow.map((s) => [s.key, { light: s.value, dark: s.dark }])),
  duration: Object.fromEntries(dur.map((d) => [d.key, parseInt(d.value, 10)])),
  easing: Object.fromEntries(ease.map((e) => [e.key, e.value])),
  z: Object.fromEntries(z.map((x) => [x.key, x.value])),
  icon: { glyphRatio: src.icon['glyph-ratio'].$value, adaptiveGlyphRatio: src.icon['adaptive-glyph-ratio'].$value, ink: src.icon.ink.$value, paper: src.icon.paper.$value },
};
write('tokens/tokens.json', JSON.stringify(flat, null, 2) + '\n');

// ── TypeScript ───────────────────────────────────────────────────────────────
write('tokens/tokens.ts', `/** ${BANNER} */
export const tokens = ${JSON.stringify(flat, null, 2)} as const;

export const PHI = tokens.phi;
export type Tokens = typeof tokens;
export type ColorToken = keyof typeof tokens.color;
export type Theme = 'light' | 'dark';

/** Golden type size in rem: 1rem × φ^(step/4). */
export const goldenRem = (step: number): string => \`\${Math.round(Math.pow(tokens.phi, step / 4) * 1000) / 1000}rem\`;

/** Resolve a semantic colour for a theme. */
export const color = (name: ColorToken, theme: Theme = 'light'): string => tokens.color[name][theme];

export default tokens;
`);

// ── Android: Compose ─────────────────────────────────────────────────────────
const argb = (hex) => {
  const m = hex.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);
  if (m) { const a = Math.round(parseFloat(m[4]) * 255); return `0x${[a, m[1], m[2], m[3]].map((x) => (+x).toString(16).padStart(2, '0')).join('').toUpperCase()}`; }
  return `0xFF${hex.slice(1).toUpperCase()}`;
};
const pascal = (s) => camel(s).replace(/^\w/, (c) => c.toUpperCase());
write('tokens/android/Color.kt', `package com.example.app.ui.theme

import androidx.compose.ui.graphics.Color

// ${BANNER}

/** Primitive palette: greys with zero hue, one red. Prefer [DominiumLight] / [DominiumDark]. */
object DominiumColors {
${neutral.map((n) => `    val neutral${n.key} = Color(${argb(n.value)})`).join('\n')}
${red.map((n) => `    val red${n.key} = Color(${argb(n.value)})`).join('\n')}

    // v1 names, kept for existing apps
    val primary700 = neutral950
    val darkBg = neutral950
    val darkFg = Color(0xFFF5F5F5)
    val darkCard = neutral850
    val darkInputBorder = Color(0xFF757575)
    val danger = red600
    val dangerLight = red100
    val dangerDark = red900
    val darkBorder = neutral700
    val darkMuted = neutral400
}

/** Semantic colours, light theme. */
object DominiumLight {
${colors.map((c) => `    val ${camel(c.key).replace(/^(\w)/, (x) => x)} = Color(${argb(c.value)})`).join('\n')}
}

/** Semantic colours, dark theme. */
object DominiumDark {
${colors.map((c) => `    val ${camel(c.key)} = Color(${argb(c.dark)})`).join('\n')}
}
`);

write('tokens/android/Dimens.kt', `package com.example.app.ui.theme

import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

// ${BANNER}

/** Fibonacci spacing and sizes: each step is ~φ times the previous one. */
object Dimens {
${space.map((s) => `    val f${s.key} = ${px(s.value)}.dp`).join('\n')}

    // Radii
${radius.filter((r) => r.key !== 'pill').map((r) => `    val radius${pascal(r.key)} = ${px(r.value)}.dp`).join('\n')}

    // Sizes
${size.map((s) => `    val ${s.key === 'icon' ? 'iconInline' : s.key === 'icon-lg' ? 'icon' : camel(s.key)} = ${px(s.value)}.dp`).join('\n')}

    // v1 names
    val s1 = f3; val s2 = f5; val s3 = f8; val s4 = f13; val s5 = f21; val s6 = f34; val s7 = f55; val s8 = f89
    val s9 = f144; val s10 = f233
    val radiusSm = radiusTag; val radiusMd = radiusControl; val radiusLg = radiusCard; val radiusXl = radiusSheet
    val iconTarget = control; val fabMain = controlXl; val fabMainIcon = f55
}

/** Text sizes (sp) of each typography role. */
object TypeScale {
${type.map((t) => `    val ${camel(t.key)} = ${t.ext.sp}.sp`).join('\n')}
}

/** Motion durations (ms), Fibonacci. */
object Motion {
${dur.map((d) => `    const val ${camel(d.key)} = ${parseInt(d.value, 10)}`).join('\n')}
}
`);

// ── Android: XML resources ───────────────────────────────────────────────────
const xmlColors = (mode) => `<?xml version="1.0" encoding="utf-8"?>
<!-- ${BANNER} -->
<resources>
${colors.filter((c) => c.key !== 'scrim').map((c) => `    <color name="d_${c.key.replace(/-/g, '_')}">${(mode === 'dark' ? c.dark : c.value).toUpperCase()}</color>`).join('\n')}

    <!-- Widget aliases (v1) -->
    <color name="widget_background">@color/d_surface</color>
    <color name="widget_text_primary">@color/d_fg</color>
    <color name="widget_text_secondary">@color/d_fg_muted</color>
    <color name="widget_accent">${mode === 'dark' ? '#2E2E2E' : '#0A0A0A'}</color>
    <color name="widget_secondary">${mode === 'dark' ? '#404040' : '#525252'}</color>
    <color name="widget_recording">@color/d_signal</color>
</resources>
`;
write('tokens/android-xml/colors.xml', xmlColors('light'));
write('tokens/android-xml/colors-night.xml', xmlColors('dark'));
write('tokens/android-xml/dimens.xml', `<?xml version="1.0" encoding="utf-8"?>
<!-- ${BANNER} -->
<resources>
${space.map((s) => `    <dimen name="d_f${s.key}">${px(s.value)}dp</dimen>`).join('\n')}
${radius.filter((r) => r.key !== 'pill').map((r) => `    <dimen name="d_radius_${r.key}">${px(r.value)}dp</dimen>`).join('\n')}
${size.map((s) => `    <dimen name="d_size_${s.key.replace(/-/g, '_')}">${px(s.value)}dp</dimen>`).join('\n')}
${type.map((t) => `    <dimen name="d_text_${t.key.replace(/-/g, '_')}">${t.ext.sp}sp</dimen>`).join('\n')}
</resources>
`);

// ── iOS: SwiftUI ─────────────────────────────────────────────────────────────
const rgb = (hex) => {
  const m = hex.match(/^rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)$/);
  const [r, g, b, a] = m ? [m[1], m[2], m[3], m[4]].map(Number) : [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).concat(1);
  return `red: ${(r / 255).toFixed(3)}, green: ${(g / 255).toFixed(3)}, blue: ${(b / 255).toFixed(3)}, opacity: ${a}`;
};
write('tokens/ios/DominiumTokens.swift', `// ${BANNER}
import SwiftUI

public enum Dominium {
    public static let phi: CGFloat = ${PHI}

    /// Semantic colours. Each adapts to light / dark automatically.
    public enum Colors {
${colors.map((c) => `        public static let ${camel(c.key)} = adaptive(light: Color(${rgb(c.value)}), dark: Color(${rgb(c.dark)}))`).join('\n')}
    }

    /// Fibonacci spacing (pt).
    public enum Space {
${space.map((s) => `        public static let f${s.key}: CGFloat = ${px(s.value)}`).join('\n')}
        // v1 names
        public static let s1 = f3, s2 = f5, s3 = f8, s4 = f13, s5 = f21, s6 = f34, s8 = f55, s10 = f89, s12 = f144, s16 = f233, s20 = f377
    }

    public enum Radius {
${radius.map((r) => `        public static let ${camel(r.key)}: CGFloat = ${r.key === 'pill' ? 9999 : px(r.value)}`).join('\n')}
        // v1 names
        public static let sm: CGFloat = tag, lg: CGFloat = control, xl2: CGFloat = card, xl3: CGFloat = sheet, full: CGFloat = pill
    }

    public enum Size {
${size.map((s) => `        public static let ${camel(s.key)}: CGFloat = ${px(s.value)}`).join('\n')}
    }

    /// Text sizes (pt) of each typography role. Use with .custom("Inter", size:, relativeTo:) for Dynamic Type.
    public enum TypeScale {
${type.map((t) => `        public static let ${camel(t.key)}: CGFloat = ${t.ext.sp}`).join('\n')}
    }

    /// Durations in seconds (Fibonacci ms).
    public enum Motion {
${dur.map((d) => `        public static let ${camel(d.key)}: Double = ${parseInt(d.value, 10) / 1000}`).join('\n')}
        public static let moderate: Double = slow
        /// cubic-bezier(0.4, 0, 0.2, 1)
        public static let easeInOut = Animation.timingCurve(0.4, 0, 0.2, 1, duration: normal)
    }

    /// Golden type sizes (pt). 16 × φ^(step/4).
    public enum TextSize {
        public static func golden(_ step: Int) -> CGFloat { 16 * pow(phi, CGFloat(step) / 4) }
        public static let caption: CGFloat = 12.6, body: CGFloat = 14.2, base: CGFloat = 16
        public static let card: CGFloat = 20.4, section: CGFloat = 25.9, hero: CGFloat = 41.9
    }

    public enum Font {
        /// The app name, the settings page title and the first name in a greeting only. Never for buttons, labels or body.
        public static func brand(size: CGFloat = TypeScale.brand) -> SwiftUI.Font { .custom("DominiumFraktur-Bold", size: size) }
        /// Everything else, weights 400-800, scales with Dynamic Type.
        public static func sans(size: CGFloat = TextSize.base, relativeTo style: SwiftUI.Font.TextStyle = .body) -> SwiftUI.Font {
            .custom("Inter", size: size, relativeTo: style)
        }
    }

    fileprivate static func adaptive(light: Color, dark: Color) -> Color {
        #if canImport(UIKit)
        return Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(dark) : UIColor(light) })
        #elseif canImport(AppKit)
        return Color(NSColor(name: nil) { $0.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? NSColor(dark) : NSColor(light) })
        #else
        return light
        #endif
    }
}

/// v1 colour names (1.x API), mapped to the v2 semantic colours.
public enum DominiumColor {
${neutral.map((n) => `    public static let neutral${n.key} = Color(${rgb(n.value)})`).join('\n')}
    public static let bg = Dominium.Colors.bg, fg = Dominium.Colors.fg
    public static let cardBg = Dominium.Colors.surface, cardBorder = Dominium.Colors.border, border = Dominium.Colors.border
    public static let inputBg = Dominium.Colors.bg, inputBorder = Dominium.Colors.borderStrong
    public static let mutedFg = Dominium.Colors.fgMuted, subtleBg = Dominium.Colors.surfaceSubtle
    public static let accentBg = Dominium.Colors.primary, accentFg = Dominium.Colors.onPrimary
    public static let danger = Dominium.Colors.dangerFill, onDanger = Dominium.Colors.onDanger
    public static let dangerLight = Color(${rgb('#FEE2E2')}), dangerDark = Color(${rgb('#7F1D1D')})
}
`);

console.log(`Tokens v${VERSION} built.`);
