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
- `--d-card-bg`, `--d-card-border`, `--d-input-bg`, `--d-input-border`, `--d-muted-fg`, `--d-subtle-bg`, `--d-space-*`, `--d-radius-sm…3xl`, `--d-text-*`, `--d-shadow-sm…xl`, `Dimens.s1…s8`.

### Removed
- `extended` hues, `success` / `warning`, slate-tinted glass, Tailwind 4 px spacing, `--d-primary-*` ramp (v1 files kept in `tokens/legacy/`).
- `preview/index.html`, replaced by the documentation site.

## 1.0.0
- Initial tokens, principles, fonts, Android icons and preview copied from the Dominium project.
