# Changelog

## Unreleased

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

- Initial extraction from the Dominium project: tokens, principles, fonts, icons, app principles, preview.
