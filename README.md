<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img alt="Dominium design system: pure black and white, proportions from the golden ratio" src="assets/banner-light.png">
</picture>

<p align="center">
  <b>Black. White. φ.</b><br>
  The visual style and app principles behind the Dominium family of apps,<br>
  packaged so any new app (web, Android, iOS) looks like it belongs.
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-0D0D0D?style=flat-square"></a>
  <a href="fonts/README.md"><img alt="Fonts: SIL OFL 1.1" src="https://img.shields.io/badge/fonts-OFL_1.1-525252?style=flat-square"></a>
  <img alt="Platforms: Web, Android, iOS" src="https://img.shields.io/badge/platforms-web_·_android_·_ios-737373?style=flat-square">
  <img alt="Hues: one" src="https://img.shields.io/badge/hues-1_(red)-EF4444?style=flat-square">
</p>

---

# Dominium design system

The visual language of the Dominium family of apps, packaged so any app (web, Android / Compose, iOS / SwiftUI) can reuse it.

**In one sentence:** pure black and white, every proportion from the golden ratio, one blackletter letter per app and a clean sans for everything else.

**Documentation site:** open `site/` (run `npm run dev`, then http://localhost:4173). It shows every foundation and component live, an app-icon generator, and the same demo app on desktop, iPhone and Android side by side. Lighthouse 100 / 100 / 100 / 100 on every page, strict CSP, zero third-party requests.

## What is inside

| Folder | Content |
|---|---|
| [`tokens/`](tokens) | **`dominium.tokens.json`** (W3C DTCG, the only source) → generated `tokens.css`, `tokens.ts`, `tokens.json`, Compose `Color.kt` / `Dimens.kt` (+ hand-written `Theme.kt`), Android XML (`colors`, `colors-night`, `dimens`), SwiftUI `DominiumTokens.swift`. v1 files in `legacy/` |
| [`css/`](css) | `base.css` + `components.css` → `dominium.css` (tokens + base + components, in `@layer`s) |
| [`fonts/`](fonts) | DominiumFraktur Bold, its four alternatives (`library/`) and Inter variable (TTF for apps, subset WOFF2 in `web/`), SIL OFL |
| [`brand/`](brand) | App-icon engine, glyph outlines, the system's own icon |
| [`icons/`](icons) | Interface icon sprite (stroke φ) and the reference Android launcher set |
| [`site/`](site) | Documentation site and demo app (static HTML, no framework) |
| [`docs/`](docs) | [Design principles](docs/principles.md) and [app principles](docs/app-principles.md) (release notes, in-app update, languages, signing, privacy) |
| [`scripts/`](scripts) | Build, checks, local server, Lighthouse |

## Commands

```sh
npm install                          # build tools only; nothing is shipped to apps
npm run build                        # tokens, glyphs, fonts, CSS bundle, site
npm run check                        # WCAG contrast of every token pair + site integrity
npm run dev                          # http://localhost:4173
npm run lighthouse                   # every page, mobile + desktop, fails under 100
npm run icon -- K                    # full app-icon set for the letter K (white on black)
npm run icon -- R --variant light --out ../recordium/icon
```

Edit sources only (`tokens/dominium.tokens.json`, `css/*.css`, `site/*.html`, `brand/icon-core.mjs`); everything else is generated and CI fails if it is out of date.

## Quick start

- **Web:** copy `css/dominium.css` and `fonts/web/`, then `<link rel="stylesheet" href="css/dominium.css">`. Use `.d-*` classes and `--d-*` variables. Dark mode follows the system; force with `data-theme="dark"` / `"light"` on any element.
- **Android / Compose:** copy `tokens/android/*.kt` into `ui/theme` (`SettingsCards.kt`, the settings page, goes into `ui`), fix the package and `R` import, copy the two TTFs to `res/font/` (`inter_variable.ttf`, `dominiumfraktur_bold.ttf`), wrap the app in `AppTheme { }` (dynamic colour off). XML views: copy `tokens/android-xml/` into `values/` and `values-night/`.
- **iOS:** add `tokens/ios/DominiumTokens.swift` and both fonts (`UIAppFonts`), use `Dominium.Colors.*`, `Dominium.Space.f21`…
- **App icon:** `npm run icon -- <letter>` or the generator on `site/marque.html`.

## Rules of thumb

1. No hue: greys only. Red only for danger and recording, always with text or an icon.
2. Every size is a Fibonacci number (3 5 8 13 21 34 55 89 144 233 377) or a power of φ; durations too (89 / 144 / 233 / 377 ms).
3. Never hard-code a colour or size: use a semantic token. Check light and dark.
4. DominiumFraktur for the app name, the settings page title, the first name in a greeting and the app-icon letter only; Inter for all text.
5. Touch targets 55, text contrast ≥ 4.5:1, control borders ≥ 3:1, works at 200 % text.

## En français

Ce dépôt est le design system « Dominium » : noir et blanc pur (rouge uniquement pour le danger ou l’enregistrement), proportions du nombre d’or (espacements de Fibonacci, typographie 1rem × φ^(n/4), interlignage φ, colonnes 1 : φ, durées 89 / 144 / 233 / 377 ms), titre de marque en DominiumFraktur et texte en Inter. Chaque app a pour icône une seule lettre DominiumFraktur, blanche sur noir ou noire sur blanc, générée par `npm run icon -- <lettre>`. Le site de documentation (`site/`, en français) présente principes, fondations, composants, accessibilité, sécurité, gouvernance, et un aperçu instantané sur ordinateur, iPhone et Android. Licence MIT (polices : SIL OFL).

## License

MIT, see [LICENSE](LICENSE). Fonts are SIL OFL 1.1, see [fonts/README.md](fonts/README.md).
