# Design principles

## 1. Pure black and white

- The palette is a grey ramp from `#FFFFFF` to `#000000` with **zero hue**. No blue, no brand color.
- The only color is **red**, reserved for danger, destructive actions and "recording / live" states: `#EF4444` for the recording dot, `#DC2626` for destructive buttons (white text 4.8:1), `#B91C1C` for danger text in light mode, `#F87171` in dark mode.
- Light mode: background `#FAFAFA`, cards `#FFFFFF`, text `#0D0D0D`, muted `#6B6B6B`, borders `#E5E5E5`, control borders `#858585`.
- Dark mode: background `#0A0A0A`, cards `#141414`, text `#F5F5F5`, muted `#A3A3A3`, borders `#2E2E2E`, control borders `#757575`.
- Primary buttons invert: black on light, near-white on dark (`--d-primary` / `--d-on-primary`, v1 alias `--d-accent-bg` / `--d-accent-fg`).
- Do not tint greys with a hue, and do not use Material dynamic color (turn it off, see `dynamicColor = false` in `tokens/android/Theme.kt`).

Grey ramp (`--d-neutral-*`): 50 `#FAFAFA`, 100 `#F4F4F4`, 200 `#E5E5E5`, 300 `#D4D4D4`, 400 `#A3A3A3`, 500 `#737373`, 600 `#525252`, 700 `#2E2E2E`, 800 `#1A1A1A`, 900 `#0D0D0D`.

## 2. The golden ratio (phi = 1.618)

Everything derives from phi. Consecutive Fibonacci numbers have a ratio that tends to phi, so sizes always relate harmoniously.

| Thing | Rule |
|---|---|
| Spacing | Fibonacci: **3 5 8 13 21 34 55 89 144 233** (377 for rare big gaps). Tokens `--d-f3 … --d-f377` (v1 `--d-space-1..20` kept), `dp`/`px` 1:1 |
| Radii | **5** (small), **13** (buttons, fields), **21** (cards), **34** (large blocks), `9999` for pills |
| Type scale | `1rem x phi^(n/4)`: n=-4 0.618, -2 0.786, -1 0.887, 0 1, 1 1.128, 2 1.272, 3 1.435, 4 1.618, 6 2.058, 8 2.618, 12 4.236. Every 4 steps the size multiplies by phi |
| Line height | **1.618** for running text, tightening as titles grow (1.272, 1.15, 1.05) |
| Layout columns | **1 : phi** (`--d-columns-golden: 1fr 1.618fr`), side menu 233 px, text measure 610 px |
| Breakpoints | **610** (medium) and **987** (expanded, side menu appears), content max 1597 |
| Motion | **89 / 144 / 233 / 377 ms** |
| Size pairs | Pair a size with the next Fibonacci for its container: icon **34** in a main or large control (55 and more); main button **89** with its glyph **55**; 21 text inside a 34 row |

Typical roles: hero 2.618rem (phi squared), section title 1.618rem (phi), card title 1.272rem, body 0.887rem, caption 0.786rem. On Android: 13 / 16 / 21 / 34 sp for text.

Touch targets must still be at least 48 dp: 55 satisfies it. **Icons of bars, lists and row actions are 24**, the platform's own size, in a 55 target: the one size outside the scale, so that every app shows the same icon next to the system's.

## 3. Typography

- **DominiumFraktur** (blackletter) for the **brand title**: the app name on the home or top bar. Always there: home, sign-in (55 sp) and lock screen. Two more places: the **title of the settings page** ("Settings", "Réglages"), 34 sp, and the **user's first name** in a greeting ("Bonjour Camille"), one step (1.128) larger than the words around it. Never for other page titles (Inter 21 sp Bold in an app bar), buttons, labels or body.
- **Inter** (variable, weights 400-800) for all other text.
- Optional mono (`JetBrains Mono`) only for code.
- Fonts and snippets: [`../fonts/README.md`](../fonts/README.md).

## 4. Dark mode

Follow the system by default, with an explicit light / dark / system choice in settings. Never flash white while loading: set a dark window background in the night theme. On the web, `prefers-color-scheme` plus a `.dark` class override; in Compose, `isSystemInDarkTheme()`.

## 5. Motion

Short and quiet, Fibonacci durations: 89 / 144 / 233 / 377 ms, `cubic-bezier(0.4, 0, 0.2, 1)`, no bounce. Respect `prefers-reduced-motion` (`css/base.css` collapses durations to ~0). On Android honor the "remove animations" setting.

## 6. Checklist before shipping a screen

- [ ] No hard-coded color, size or radius: tokens only (`--d-*`, `DominiumLight` / `DominiumDark`, `Dimens`, theme shapes, `Dominium.*` on iOS).
- [ ] Reviewed in **light and dark**.
- [ ] Contrast at least 4.5:1 for text and 3:1 for control borders (`npm run check` verifies every token pair).
- [ ] Red used only for danger or recording.
- [ ] The app name is always in DominiumFraktur; apart from it, only the settings page title and the first name in a greeting use it.
- [ ] The settings page follows the shared model ([app-principles.md](app-principles.md#settings-page)).
- [ ] Spacing and radii are Fibonacci numbers.
- [ ] Reduced-motion and large font scale (200%) tested.
- [ ] Reuse an existing component before creating a new one.
