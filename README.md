# Dominium design system

The visual style and app principles behind the Dominium family of apps, packaged so any new app (web, Android/Compose, iOS) can reuse them.

**In one sentence:** pure black and white, proportions from the golden ratio, one blackletter title and a clean sans for everything else.

| Folder | What is inside |
|---|---|
| [`tokens/`](tokens) | `tokens.ts` and `tokens.css` (source of truth), Android Compose `Color.kt` / `Theme.kt` / `Dimens.kt`, XML colors (light + night) |
| [`docs/principles.md`](docs/principles.md) | Palette, golden ratio, type, dark mode, motion, checks |
| [`docs/app-principles.md`](docs/app-principles.md) | Release notes, in-app update, i18n, signing, privacy, accessibility |
| [`fonts/`](fonts) | UnifrakturCook Bold, Inter variable (both OFL) and usage snippets |
| [`icons/`](icons) | App-icon guidelines and the Android launcher set |
| [`preview/index.html`](preview/index.html) | Static page showing palette, type, radii and spacing (open it in a browser) |

## Quick start

- **Web:** import `tokens/tokens.css`, use the `--d-*` variables, add the fonts from [`fonts/README.md`](fonts/README.md). Add class `.dark` (or rely on `prefers-color-scheme`) for dark mode.
- **Android / Compose:** copy `tokens/android/*.kt` into your `ui/theme` package, fix the package name and `R` import, copy the two TTF files to `res/font/` (lowercase names: `inter_variable.ttf`, `unifrakturcook_bold.ttf`).
- **iOS:** generate Swift constants from `tokens.ts` (style-dictionary) or port the values by hand; the palette is only 11 greys plus one red.

## Rules of thumb

1. No hue: black, white, greys. Red (`#EF4444`) only for danger and recording.
2. Every size is a Fibonacci number or a power of the golden ratio.
3. Never hard-code a color or size: use a token. Check light and dark.
4. UnifrakturCook for the brand title only; Inter for all text.

## Known quirks in the source tokens

`tokens.ts`/`tokens.css` are copied verbatim from the Dominium project. They still contain legacy entries that you should not use in a new app: the `extended` hues (violet, orange...), the semantic `success`/`warning` colors, the glass background `rgba(15,23,42,...)` (slate tint), and Tailwind-era 4 px `spacing`. Stick to the grey ramp, `danger`, and the Fibonacci scales described in the docs.

## En français

Ce dépôt documente le style visuel « Dominium » : noir et blanc pur (sans teinte, rouge uniquement pour le danger ou l'enregistrement), proportions du nombre d'or (espacements de Fibonacci 3 5 8 13 21 34 55 89 144 233, rayons 5/13/21/34, typographie 1rem × φ^(n/4), interlignage φ), titre de marque en UnifrakturCook et texte en Inter. Il décrit aussi les principes des applications : notes de version, mise à jour intégrée facultative, cinq langues, APK signés avec une clé stable, aucune télémétrie, fonctionnement hors ligne, accessibilité. Les jetons, polices, icônes et une page d'aperçu sont fournis. Licence MIT (polices : SIL OFL).

## License

MIT, see [LICENSE](LICENSE). Fonts are SIL OFL 1.1, see [fonts/README.md](fonts/README.md).
