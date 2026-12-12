/**
 * Dominium Design Tokens — Ultra Edition
 *
 * Single source of truth for all visual decisions across:
 * Web, React Native, iOS (SwiftUI), Android (Compose), macOS, Browser Extensions, watchOS
 *
 * Usage:
 *   import { tokens } from './tokens';   // adjust the path to where you copied it
 *
 * Cross-platform mapping notes:
 *   - CSS:          use tokens.css (--d-* variables)
 *   - React/Web:    use tokens.colors.neutral[500] etc. (avoid the legacy `primary` ramp)
 *   - React Native: use tokens.native.* (px numbers, no rem)
 *   - Android:      export as R.color.d_primary_500 via style-dictionary
 *   - iOS:          export as DominiumColors.primary500 via style-dictionary
 *   - Tailwind:     tailwind.config.js → theme.extend.colors = tokens.colors
 */

// ─── Color Palette ────────────────────────────────────────────────────────────

/**
 * @deprecated Legacy ramp kept for compatibility with existing Dominium code. It is not
 * monotonic (600 #171717 is darker than 800 #262626): use `neutral` in new code.
 */
const primary = {
  50:  '#fafafa',
  100: '#f4f4f4',
  200: '#e5e5e5',
  300: '#d4d4d4',
  400: '#a3a3a3',
  500: '#737373',
  600: '#171717',
  700: '#0a0a0a',
  800: '#262626',
  900: '#1a1a1a',
  950: '#000000',
} as const;

/** Échelle grise pure (zéro teinte) — remplace slate/gray/blue/indigo/sky de Tailwind : le design est noir & blanc.
 *  Same values as `neutral` 50-950, without 0 / 850 / 1000. */
export const mono = {
  50:  '#fafafa',
  100: '#f4f4f4',
  200: '#e5e5e5',
  300: '#d4d4d4',
  400: '#a3a3a3',
  500: '#737373',
  600: '#525252',
  700: '#2e2e2e',
  800: '#1a1a1a',
  900: '#0d0d0d',
  950: '#050505',
} as const;

const neutral = {
  0:   '#ffffff',
  50:  '#fafafa',
  100: '#f4f4f4',
  200: '#e5e5e5',
  300: '#d4d4d4',
  400: '#a3a3a3',
  500: '#737373',
  600: '#525252',
  700: '#2e2e2e',
  800: '#1a1a1a',
  850: '#121212',
  900: '#0d0d0d',
  950: '#050505',
  1000:'#000000',
} as const;

/** Red (`danger`) is the only hue of the system. `success*` / `warning*` are legacy: avoid them in new apps. */
const semantic = {
  success:        '#10b981',
  successLight:   '#d1fae5',
  successDark:    '#064e3b',
  warning:        '#f59e0b',
  warningLight:   '#fef3c7',
  warningDark:    '#78350f',
  danger:         '#ef4444',
  dangerLight:    '#fee2e2',
  dangerDark:     '#7f1d1d',
  info:           '#525252',
  infoLight:      '#f4f4f4',
  infoDark:       '#0d0d0d',
} as const;

/** @deprecated Legacy hues from the Tailwind era. They break the black & white rule: do not use in new apps. */
const extended = {
  violet:  { light: '#ede9fe', DEFAULT: '#7c3aed', dark: '#4c1d95' },
  orange:  { light: '#ffedd5', DEFAULT: '#ea580c', dark: '#7c2d12' },
  emerald: { light: '#d1fae5', DEFAULT: '#059669', dark: '#064e3b' },
  pink:    { light: '#fce7f3', DEFAULT: '#db2777', dark: '#831843' },
  teal:    { light: '#ccfbf1', DEFAULT: '#0d9488', dark: '#134e4a' },
} as const;

// ─── Proportions d'or ─────────────────────────────────────────────────────────
//
// Tout le design system dérive du nombre d'or φ = (1 + √5) / 2 ≈ 1,618 :
//   • typographie : échelle modulaire de raison φ^(1/4) ; tous les 4 crans la taille est multipliée par φ
//   • espacements et rayons : suite de Fibonacci (3 5 8 13 21 34 55 89 144 233), dont le rapport tend vers φ
//   • interlignage du texte courant : φ (1,618), resserré à mesure que les titres grandissent
//   • mise en page : colonnes 1 : φ, bloc d'ouverture de l'accueil, largeur du menu (233 px) en Fibonacci

export const PHI = (1 + Math.sqrt(5)) / 2;
const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** Taille en rem au cran n : 1rem × φ^(n/4). Cran 0 = 16 px, cran 4 = 25,9 px (×φ), cran 8 = 41,9 px (×φ²). */
export const goldenRem = (step: number) => `${r3(Math.pow(PHI, step / 4))}rem`;

const golden = {
  phi: PHI,
  invPhi: r3(1 / PHI),
  fibonacci: [3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377] as const,
  /** Largeur du menu latéral desktop (Fibonacci). */
  sidebar: '233px',
  /** Colonnes de mise en page : petite : grande = 1 : φ */
  columns: { golden: `1fr ${r3(PHI)}fr`, goldenReverse: `${r3(PHI)}fr 1fr` },
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────

const typography = {
  fontFamily: {
    display: ["'UnifrakturCook'", "'UnifrakturMaguntia'", 'serif'],
    sans: ["'Inter'", 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    mono: ["'JetBrains Mono'", "'Fira Code'", "'Cascadia Code'", 'monospace'],
  },
  // Échelle d'or : 1rem × φ^(n/4). Les crans « majeurs » (xs, base, xl, 3xl, 4xl…) tombent sur √φ, φ, φ√φ, φ²…
  fontSize: {
    '2xs':  goldenRem(-4),  // 0.618rem ≈ 10px — légende
    xs:     goldenRem(-2),  // 0.786rem ≈ 12.6px
    sm:     goldenRem(-1),  // 0.887rem ≈ 14.2px — texte courant compact
    base:   goldenRem(0),   // 1rem = 16px
    lg:     goldenRem(1),   // 1.128rem ≈ 18px
    xl:     goldenRem(2),   // 1.272rem ≈ 20.4px  (√φ)
    '2xl':  goldenRem(3),   // 1.435rem ≈ 23px
    '3xl':  goldenRem(4),   // 1.618rem ≈ 25.9px  (φ)
    '4xl':  goldenRem(6),   // 2.058rem ≈ 32.9px  (φ√φ)
    '5xl':  goldenRem(8),   // 2.618rem ≈ 41.9px  (φ²)
    '6xl':  goldenRem(10),  // 3.33rem  ≈ 53.3px
    '7xl':  goldenRem(12),  // 4.236rem ≈ 67.8px  (φ³)
    '8xl':  goldenRem(14),  // 5.388rem ≈ 86px
  },
  fontWeight: {
    regular:    '400',
    medium:     '500',
    semibold:   '600',
    bold:       '700',
    extrabold:  '800',
    black:      '900',
  },
  // Interlignage : φ pour le texte courant, qui se resserre quand la taille augmente
  lineHeight: {
    none:    '1',
    display: '1.05',
    tight:   '1.15',
    snug:    '1.272',   // √φ
    normal:  '1.5',
    golden:  '1.618',   // φ
    relaxed: '1.618',
    loose:   '2',
  },
  letterSpacing: {
    tighter: '-0.05em',
    tight:   '-0.025em',
    normal:  '0em',
    wide:    '0.025em',
    wider:   '0.05em',
    widest:  '0.1em',
    ultra:   '0.3em',
  },
} as const;

// ─── Spacing ──────────────────────────────────────────────────────────────────

/**
 * @deprecated Legacy 4px Tailwind grid. New code uses the Fibonacci scale:
 * `spacingGolden` here, `--d-space-*` in CSS, `native.spacing` in React Native.
 */
const spacing = {
  0:    '0px',
  px:   '1px',
  0.5:  '2px',
  1:    '4px',
  1.5:  '6px',
  2:    '8px',
  2.5:  '10px',
  3:    '12px',
  3.5:  '14px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  7:    '28px',
  8:    '32px',
  9:    '36px',
  10:   '40px',
  11:   '44px',
  12:   '48px',
  14:   '56px',
  16:   '64px',
  20:   '80px',
  24:   '96px',
  28:   '112px',
  32:   '128px',
} as const;

/** Espacements de Fibonacci — p-f21, gap-f13, mt-f34… (rapport entre deux termes consécutifs → φ) */
const spacingGolden = {
  f3: '3px', f5: '5px', f8: '8px', f13: '13px', f21: '21px', f34: '34px', f55: '55px', f89: '89px', f144: '144px', f233: '233px', f377: '377px',
} as const;

// ─── Radius ───────────────────────────────────────────────────────────────────

const radius = {
  none: '0px',
  xs:   '3px',
  sm:   '5px',
  md:   '8px',
  lg:   '13px',
  xl:   '13px',   // boutons, champs
  '2xl':'21px',   // cartes
  '3xl':'34px',   // grands blocs
  full: '9999px',
} as const;

// ─── Shadows ──────────────────────────────────────────────────────────────────

const shadows = {
  none:    'none',
  xs:      '0 1px 2px 0 rgba(0,0,0,0.05)',
  sm:      '0 1px 3px 0 rgba(0,0,0,0.1), 0 1px 2px -1px rgba(0,0,0,0.1)',
  md:      '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)',
  lg:      '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)',
  xl:      '0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)',
  '2xl':   '0 25px 50px -12px rgba(0,0,0,0.25)',
  inner:   'inset 0 2px 4px 0 rgba(0,0,0,0.05)',
  primary: '0 10px 15px -3px rgba(0,0,0,0.18), 0 4px 6px -4px rgba(0,0,0,0.12)',
  glass:   '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
} as const;

// ─── Z-Index ──────────────────────────────────────────────────────────────────

const zIndex = {
  base:      0,
  raised:    10,
  dropdown:  100,
  sticky:    200,
  fixed:     300,
  overlay:   400,
  modal:     500,
  toast:     600,
  tooltip:   700,
  spotlight: 800,
  max:       9999,
} as const;

// ─── Motion ───────────────────────────────────────────────────────────────────

const motion = {
  duration: {
    instant:  '0ms',
    fast:     '100ms',
    normal:   '200ms',
    moderate: '300ms',
    slow:     '400ms',
    lazy:     '600ms',
  },
  easing: {
    linear:     'linear',
    ease:       'ease',
    easeIn:     'cubic-bezier(0.4, 0, 1, 1)',
    easeOut:    'cubic-bezier(0, 0, 0.2, 1)',
    easeInOut:  'cubic-bezier(0.4, 0, 0.2, 1)',
    spring:     'cubic-bezier(0.34, 1.56, 0.64, 1)',
    bounce:     'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  },
} as const;

// ─── Breakpoints ─────────────────────────────────────────────────────────────

/** Reference breakpoints — for web (CSS), React Native, etc. */
const breakpoints = {
  xs:   320,   // Small phone
  sm:   480,   // Large phone / small tablet
  md:   768,   // Tablet
  lg:   1024,  // Desktop
  xl:   1280,  // Large desktop
  '2xl':1536,  // Ultra-wide
  // Platform-specific
  watch: 184,  // watchOS (series 7+ 41mm)
  'watch-lg': 198, // watchOS series 7+ 45mm
} as const;

// ─── Opacity ─────────────────────────────────────────────────────────────────

const opacity = {
  0:    '0',
  5:    '0.05',
  10:   '0.1',
  15:   '0.15',
  20:   '0.2',
  25:   '0.25',
  30:   '0.3',
  40:   '0.4',
  50:   '0.5',
  60:   '0.6',
  70:   '0.7',
  75:   '0.75',
  80:   '0.8',
  90:   '0.9',
  95:   '0.95',
  100:  '1',
} as const;

// ─── Native (React Native pixel values) ──────────────────────────────────────

/** Platform-safe numeric values for React Native StyleSheet */
const native = {
  radius: {
    none: 0,
    xs:   3,
    sm:   5,
    md:   8,
    lg:   13,
    xl:   13,
    '2xl': 21,
    '3xl': 34,
    full: 999,
  },
  spacing: {
    // same keys as the CSS --d-space-* variables
    0: 0, 1: 3, 2: 5, 3: 8, 4: 13, 5: 21, 6: 34, 8: 55, 10: 89, 12: 144, 16: 233, 20: 377,
  },
  fontSize: {
    '2xs': 10, xs: 13, sm: 14, base: 16, lg: 18, xl: 20, '2xl': 23, '3xl': 26, '4xl': 33, '5xl': 42, '6xl': 53, '7xl': 68, '8xl': 86,
  },
} as const;

// ─── Token Map ────────────────────────────────────────────────────────────────

export const tokens = {
  colors: {
    primary,
    mono,
    neutral,
    semantic,
    extended,
  },
  typography,
  golden,
  spacing,
  spacingGolden,
  radius,
  shadows,
  zIndex,
  motion,
  breakpoints,
  opacity,
  native,
} as const;

export type Tokens = typeof tokens;
export type PrimaryShade = keyof typeof primary;
export type NeutralShade = keyof typeof neutral;
export type SemanticColor = keyof typeof semantic;
