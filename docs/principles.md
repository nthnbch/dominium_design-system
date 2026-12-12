# Design principles

## 1. Pure black and white

- The palette is a grey ramp from `#FFFFFF` to `#000000` with **zero hue**. No blue, no brand color.
- The only color is **red `#EF4444`**, reserved for danger, destructive actions and "recording / live" states.
- Light mode: background `#FAFAFA`, cards `#FFFFFF`, text `#0D0D0D`, muted `#737373`, borders `#E5E5E5`.
- Dark mode: background `#0A0A0A`, cards `#141414`, text `#F5F5F5`, muted `#A3A3A3`, borders `#2E2E2E`, input borders `#404040`.
- Primary buttons invert: black on light, near-white on dark (`--d-accent-bg` / `--d-accent-fg`).
- Do not tint greys with a hue, and do not use Material dynamic color (turn it off, see `dynamicColor = false` in `tokens/android/Theme.kt`).

Grey ramp (`--d-neutral-*`): 50 `#FAFAFA`, 100 `#F4F4F4`, 200 `#E5E5E5`, 300 `#D4D4D4`, 400 `#A3A3A3`, 500 `#737373`, 600 `#525252`, 700 `#2E2E2E`, 800 `#1A1A1A`, 900 `#0D0D0D`.

## 2. The golden ratio (phi = 1.618)

Everything derives from phi. Consecutive Fibonacci numbers have a ratio that tends to phi, so sizes always relate harmoniously.

| Thing | Rule |
|---|---|
| Spacing | Fibonacci: **3 5 8 13 21 34 55 89 144 233** (377 for rare big gaps). Tokens `--d-space-1..20`, `dp`/`px` 1:1 |
| Radii | **5** (small), **13** (buttons, fields), **21** (cards), **34** (large blocks), `9999` for pills |
| Type scale | `1rem x phi^(n/4)`: n=-4 0.618, -2 0.786, -1 0.887, 0 1, 1 1.128, 2 1.272, 3 1.435, 4 1.618, 6 2.058, 8 2.618, 12 4.236. Every 4 steps the size multiplies by phi |
| Line height | **1.618** for running text, tightening as titles grow (1.272, 1.15, 1.05) |
| Layout columns | **1 : phi** (`--d-columns-golden: 1fr 1.618fr`), side menu 233 px |
| Size pairs | Pair a size with the next Fibonacci for its container: icon **34** in a touch target **55**; main button **89** with its glyph **55**; 21 text inside a 34 row |

Typical roles: hero 2.618rem (phi squared), section title 1.618rem (phi), card title 1.272rem, body 0.887rem, caption 0.786rem. On Android: 13 / 16 / 21 / 34 sp for text.

Touch targets must still be at least 48 dp: 55 satisfies it, 34 alone does not (put a 55 target around a 34 icon).

## 3. Typography

- **UnifrakturCook** (blackletter) for the **brand title only**: the app name on the home or top bar, never for buttons, labels or body.
- **Inter** (variable, weights 400-800) for all other text.
- Optional mono (`JetBrains Mono`) only for code.
- Fonts and snippets: [`../fonts/README.md`](../fonts/README.md).

## 4. Dark mode

Follow the system by default, with an explicit light / dark / system choice in settings. Never flash white while loading: set a dark window background in the night theme. On the web, `prefers-color-scheme` plus a `.dark` class override; in Compose, `isSystemInDarkTheme()`.

## 5. Motion

Short and quiet: 100-300 ms, `cubic-bezier(0.4, 0, 0.2, 1)`. Respect `prefers-reduced-motion` (tokens.css already collapses durations to ~0). On Android honor the "remove animations" setting.

## 6. Checklist before shipping a screen

- [ ] No hard-coded color, size or radius: tokens only (`--d-*`, `DominiumColors`, `Dimens`, theme shapes, `DominiumColor` / `Dominium.*` on iOS).
- [ ] Reviewed in **light and dark**.
- [ ] Contrast at least 4.5:1 for text (muted `#737373` on `#FAFAFA` passes; do not go lighter for text).
- [ ] Red used only for danger or recording.
- [ ] Only the brand title uses UnifrakturCook.
- [ ] Spacing and radii are Fibonacci numbers.
- [ ] Reduced-motion and large font scale (200%) tested.
- [ ] Reuse an existing component before creating a new one.
