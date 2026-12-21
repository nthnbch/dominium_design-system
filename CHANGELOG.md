# Changelog

All notable changes. Versions follow [Semantic Versioning](https://semver.org): major = a token or class removed or renamed without alias, minor = additions, patch = fixes.

## 2.0.0 (2026-12-21)

### Added
- Single source of truth `tokens/dominium.tokens.json` (W3C DTCG) and `scripts/build-tokens.mjs`, generating CSS, TypeScript, JSON, Compose, Android XML and SwiftUI.
- Semantic colour tokens: `bg`, `surface`, `surface-subtle`, `fg`, `fg-muted`, `border`, `border-strong`, `primary`, `on-primary`, `danger`, `danger-fill`, `on-danger`, `danger-subtle`, `signal`, `focus`, `scrim`.
- Value-named Fibonacci spacing `--d-f3 … --d-f1597`, radius roles (`tag`, `control`, `card`, `sheet`, `pill`), size tokens, text-role shorthands `--d-type-*`, Fibonacci breakpoints (610, 987, 1597) and durations (89, 144, 233, 377 ms).
- Component library `css/dominium.css`: buttons, fields, checkbox, radio, switch, segmented control, chips, badges, tags, cards, lists, banners, snackbar, progress, dialog, bottom sheet, top bar, bottom navigation, tabs, record button, empty state, table.
- Interface icon sprite (`icons/ui`), stroke φ.
- App-icon system: UnifrakturCook monogram engine (`brand/icon-core.mjs`), glyph outlines, `npm run icon` generating Android adaptive (vector) + legacy PNG, iOS, PWA and favicon.
- Documentation site (`site/`) with live examples, multi-platform preview (desktop / iPhone / Android, light / dark, 100–200 % text) and icon builder. Strict CSP, Lighthouse 100 on every page.
- `npm run check` (WCAG contrast of every token pair, site integrity) and CI with Lighthouse and GitHub Pages deployment.

### Changed
- Light `fg-muted` `#737373` → `#6B6B6B` (was 4.31:1 on `surface-subtle`).
- Control borders `#D4D4D4` / `#404040` → `#858585` / `#757575` (WCAG 1.4.11, ≥ 3:1).
- Destructive fill `#EF4444` → `#DC2626` in light mode (white text was 3.76:1); danger text `#B91C1C` / `#F87171`. `#EF4444` stays the recording dot.
- Durations 100 / 200 / 300 ms → 89 / 144 / 233 / 377 ms.
- `Theme.kt` uses the semantic objects `DominiumLight` / `DominiumDark`.

### Deprecated (aliases kept until 3.0)
- 1.1 names: `--d-accent-bg` / `--d-accent-fg`, `--d-text-2xs … 8xl`, `--d-danger-light` / `-dark`, `--d-glass-*`, Compose `radiusSm…Xl`, `s9`, `s10`, `darkBorder`, `darkMuted`, SwiftUI `DominiumColor`, `Dominium.Space.s*`, `Radius.sm…xl3`, `TextSize`.
- `--d-card-bg`, `--d-card-border`, `--d-input-bg`, `--d-input-border`, `--d-muted-fg`, `--d-subtle-bg`, `--d-space-*`, `--d-radius-sm…3xl`, `--d-text-*`, `--d-shadow-sm…xl`, `Dimens.s1…s8`.

### Removed
- `--d-success`, `--d-warning`, `--d-primary-*` CSS ramp, and the v1 shape of `tokens.ts` (`tokens.colors.*`, `tokens.native`): use `tokens.color.<role>.light|dark`, `tokens.space`, `tokens.radius`. v1 file in `tokens/legacy/`. Primitive `neutral 950` is now `#0A0A0A` (dark background), was `#050505`.
- `extended` hues, `success` / `warning`, slate-tinted glass, Tailwind 4 px spacing, `--d-primary-*` ramp (v1 files kept in `tokens/legacy/`).
- `preview/index.html`, replaced by the documentation site.

## 1.1.0 (PR #1, superseded by 2.0.0; its names are kept as aliases)


### Added
- iOS / SwiftUI tokens: `tokens/ios/DominiumTokens.swift`.
- `tokens/README.md`: how to install each file and a cross-platform name map.
- CSS: `--d-neutral-0`, `-950`, `-1000`, `--d-accent-bg` / `--d-accent-fg` (inverted primary action), `--d-danger-light` / `-dark`, `--d-on-danger`, `--d-radius-none` / `-xs`, the full type scale `--d-text-2xs` ... `--d-text-8xl`, the remaining `--d-leading-*`, `--d-z-spotlight`, and `color-scheme` so native controls and scrollbars follow the theme.
- TS: `f233` / `f377` golden spacing, `native.spacing` 16 / 20 and `native.fontSize['8xl']`, `mono` exported in `tokens.colors`.
- Compose: `Dimens` radii, `s9` / `s10`, `sidebar`; `BrandTitle` text style; `extraLarge` shape; `DominiumColors.darkBorder`, `darkMuted`, `neutral1000`.
- Android: `ic_launcher_round.png` in every density (the docs and the manifest snippet reference `@mipmap/ic_launcher_round`, which only existed for API 26+).
- README banner (light + dark) and its generator `scripts/make-banner.py`.
- `.gitignore`, `.editorconfig`.

### Fixed
- `--d-info` was `#ffffff` in CSS but `#525252` in TS: now `#525252` in both.
- Dark glass background used a slate tint `rgba(15,23,42,...)`; now neutral `rgba(10,10,10,0.75)`. Light glass border was white on a near-white page; now `rgba(0,0,0,0.06)`.
- Misleading comments in `tokens.css` ("Material Blue", "deep navy", `slate-*`).
- Compose: body line height 24 → 26 sp (16 × φ), as the principles state.
- Preview: the theme button added `.dark` and `.light` together on first click, so it did nothing on a dark system. It now flips the theme actually shown. The page also uses tokens instead of hard-coded sizes.
- `Color.kt` pointed at a non-existent `@dominium/ui-kit` package.

## 1.0.0
- Initial tokens, principles, fonts, Android icons and preview copied from the Dominium project.
